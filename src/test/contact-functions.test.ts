import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ upsert: vi.fn(), notifyOwner: vi.fn() }));
vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: { from: () => ({ upsert: mocks.upsert }) },
}));
vi.mock("@lovable.dev/email-js", () => ({ notifyOwner: mocks.notifyOwner }));
vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({
    inputValidator: (validate: (input: unknown) => unknown) => ({
      handler:
        (handle: (input: { data: unknown }) => Promise<unknown>) =>
        async (input: { data: unknown }) =>
          handle({ data: validate(input.data) }),
    }),
  }),
}));
import { sendContact } from "@/lib/contact.functions";

const data = {
  name: "Тест",
  company: "Тестовая компания",
  position: "",
  phone: "+998 90 370-65-95",
  email: "audit@example.com",
  interest: "it-infrastructure",
  message: "Тестовое обращение для проверки сайта",
  request_key: "43c28f18-178f-4f78-9a5f-f33e7aac2f38",
  website: "",
};
beforeEach(() => {
  vi.clearAllMocks();
  mocks.upsert.mockResolvedValue({ error: null });
  mocks.notifyOwner.mockResolvedValue({ sent: true });
});
describe("Contact storage and owner notification", () => {
  it("uses the same storage and email keys on retries", async () => {
    await sendContact({ data });
    await sendContact({ data });
    expect(mocks.upsert).toHaveBeenCalledWith(
      expect.objectContaining({ request_key: data.request_key }),
      { onConflict: "request_key", ignoreDuplicates: true },
    );
    expect(mocks.notifyOwner).toHaveBeenCalledTimes(2);
    const keys = mocks.notifyOwner.mock.calls.map((call) => call[1].idempotencyKey);
    expect(keys).toEqual([
      `nostromo-contact-${data.request_key}`,
      `nostromo-contact-${data.request_key}`,
    ]);
  });
  it("does not notify when storage fails", async () => {
    mocks.upsert.mockResolvedValue({ error: { message: "unavailable" } });
    await expect(sendContact({ data })).rejects.toThrow();
    expect(mocks.notifyOwner).not.toHaveBeenCalled();
  });
  it("keeps a saved request successful if email cannot send", async () => {
    mocks.notifyOwner.mockResolvedValue({ sent: false, reason: "rate_limited" });
    await expect(sendContact({ data })).resolves.toEqual({ success: true });
    expect(mocks.upsert).toHaveBeenCalledTimes(1);
  });
  it("rejects the honeypot before storing or emailing", async () => {
    await expect(sendContact({ data: { ...data, website: "spam" } })).rejects.toThrow();
    expect(mocks.upsert).not.toHaveBeenCalled();
    expect(mocks.notifyOwner).not.toHaveBeenCalled();
  });
});

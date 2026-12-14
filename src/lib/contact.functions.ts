import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";
import { notifyOwner } from "@lovable.dev/email-js";
export const sendContact = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { website: _website, ...submission } = data;
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .upsert(submission, { onConflict: "request_key", ignoreDuplicates: true });
    if (error) throw new Error("Не удалось сохранить запрос. Попробуйте ещё раз.");
    await notifyOwner(
      {
        subject: "Новое обращение с сайта NOSTROMO",
        text: `Имя: ${data.name}\nКомпания: ${data.company}\nДолжность: ${data.position}\nТелефон: ${data.phone}\nEmail: ${data.email}\nНаправление: ${data.interest}\n\n${data.message}`,
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `nostromo-contact-${data.request_key}`,
      },
    );
    return { success: true };
  });

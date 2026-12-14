import { z } from "zod";
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(200),
  position: z.string().trim().max(150),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(40)
    .regex(/^[+\d\s()-]+$/),
  email: z.email().max(254),
  interest: z.string().trim().min(1).max(100),
  message: z.string().trim().min(10).max(5000),
  request_key: z.uuid(),
  website: z.string().max(0),
});

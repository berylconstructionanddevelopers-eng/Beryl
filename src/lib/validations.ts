import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .regex(/^[+]?[\d\s-]{10,}$/, "Please enter a valid phone number"),
  service: z.enum(["construction", "real-estate", "both"], {
    message: "Please select a service",
  }),
  message: z.string().optional(),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .regex(/^[+]?[\d\s-]{10,}$/, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  service: z.enum(["construction", "real-estate", "both"], {
    message: "Please select a service",
  }),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type EnquiryFormData = z.infer<typeof enquirySchema>;
export type ContactFormData = z.infer<typeof contactSchema>;

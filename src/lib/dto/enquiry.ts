import { z } from "zod";

export const PRODUCT_INTERESTS = [
  "Turbochargers",
  "Turbo Parts",
  "Custom Turbo Solution",
  "Turbo Repair with Shipping",
  "Others",
] as const;

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(200),
  phone: z.string().trim().min(7, "Enter a phone number").max(30),
  productInterest: z.enum(PRODUCT_INTERESTS, { message: "Choose a product" }),
  details: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(4000),
});

/** Contact form payload for `POST /api/enquiries`. */
export type EnquiryDto = z.infer<typeof enquirySchema>;

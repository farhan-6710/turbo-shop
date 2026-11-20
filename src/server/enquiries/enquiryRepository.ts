import "server-only";
import { db } from "@/db/client";
import { enquiries } from "@/db/schema";
import { EnquiryDto } from "@/lib/dto/enquiry";

/** Saves a contact enquiry; `userId` is null for guests. */
export const createEnquiry = async (enquiry: EnquiryDto, userId: string | null): Promise<void> => {
  await db.insert(enquiries).values({ ...enquiry, userId });
};

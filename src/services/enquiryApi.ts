import { EnquiryDto } from "@/lib/dto/enquiry";

/** Sends a contact enquiry; true when it was saved. */
export const submitEnquiry = async (enquiry: EnquiryDto): Promise<boolean> => {
  const response = await fetch("/api/enquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(enquiry),
  }).catch(() => null);
  return Boolean(response?.ok);
};

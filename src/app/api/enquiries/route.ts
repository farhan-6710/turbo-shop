import { enquirySchema } from "@/lib/dto/enquiry";
import { createEnquiry } from "@/server/enquiries/enquiryRepository";
import { fail, getUserId, ok, parseBody, serverError } from "@/server/http";

/** Saves a contact enquiry from a guest or a signed-in user. */
export async function POST(request: Request) {
  const enquiry = await parseBody(request, enquirySchema);
  if (!enquiry) return fail("Please check the form and try again.", 400);
  try {
    await createEnquiry(enquiry, await getUserId());
    return ok({ ok: true }, 201);
  } catch (error) {
    return serverError("POST /api/enquiries", error);
  }
}

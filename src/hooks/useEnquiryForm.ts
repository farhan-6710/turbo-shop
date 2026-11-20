"use client";

import { FormEvent, useState } from "react";
import { enquirySchema } from "@/lib/dto/enquiry";
import { submitEnquiry } from "@/services/enquiryApi";
import { useToast } from "./useToast";

export type EnquiryErrors = Partial<Record<string, string>>;

const readForm = (form: HTMLFormElement) => Object.fromEntries(new FormData(form).entries());

const firstErrors = (issues: { path: PropertyKey[]; message: string }[]): EnquiryErrors =>
  Object.fromEntries(issues.map((issue) => [String(issue.path[0]), issue.message]));

/** Validates and sends the contact form, with inline errors and a toast for the result. */
export const useEnquiryForm = () => {
  const toast = useToast();
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sending, setSending] = useState(false);

  const send = async (form: HTMLFormElement) => {
    const parsed = enquirySchema.safeParse(readForm(form));
    if (!parsed.success) return setErrors(firstErrors(parsed.error.issues));
    setErrors({});
    setSending(true);
    const id = toast({ type: "pending", title: "Sending your enquiry…" });
    const saved = await submitEnquiry(parsed.data);
    setSending(false);
    if (!saved) return toast({ id, type: "failure", title: "Couldn't send your enquiry", description: "Please try again or call us." });
    form.reset();
    toast({ id, type: "success", title: "Enquiry sent", description: `Thanks ${parsed.data.fullName}, we'll get back to you about ${parsed.data.productInterest.toLowerCase()}.` });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void send(event.currentTarget);
  };

  return { errors, sending, onSubmit };
};

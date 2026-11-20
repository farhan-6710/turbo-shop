"use client";

import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PRODUCT_INTERESTS } from "@/lib/dto/enquiry";
import { useEnquiryForm } from "@/hooks/useEnquiryForm";

const FIELDS = [
  { id: "fullName", label: "Full name", type: "text", autoComplete: "name", placeholder: "Your name" },
  { id: "email", label: "Email address", type: "email", autoComplete: "email", placeholder: "you@example.com" },
  { id: "phone", label: "Phone number", type: "tel", autoComplete: "tel", placeholder: "Best number to reach you" },
] as const;

const FIELD = "h-12 rounded-xl bg-background font-sans text-base";
const LABEL = "font-sans text-sm font-semibold uppercase tracking-wider text-muted-foreground";

const Required = () => <span className="text-primary">*</span>;

const FieldError = ({ message }: { message?: string }) =>
  message ? <p className="font-sans text-sm text-destructive">{message}</p> : null;

/** Quote / enquiry form, saved to the `enquiries` table. */
const FormComponent = () => {
  const { errors, sending, onSubmit } = useEnquiryForm();

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {FIELDS.map((field) => (
        <div key={field.id} className="space-y-2">
          <Label htmlFor={field.id} className={LABEL}>
            {field.label} <Required />
          </Label>
          <Input id={field.id} name={field.id} type={field.type} autoComplete={field.autoComplete} placeholder={field.placeholder} aria-invalid={Boolean(errors[field.id])} className={FIELD} />
          <FieldError message={errors[field.id]} />
        </div>
      ))}

      <div className="space-y-2">
        <Label htmlFor="productInterest" className={LABEL}>
          Product of interest <Required />
        </Label>
        <Select name="productInterest">
          <SelectTrigger id="productInterest" aria-invalid={Boolean(errors.productInterest)} className="h-12 rounded-xl font-sans text-base">
            <SelectValue placeholder="Select a product" />
          </SelectTrigger>
          <SelectContent>
            {PRODUCT_INTERESTS.map((interest) => (
              <SelectItem key={interest} value={interest}>
                {interest}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldError message={errors.productInterest} />
      </div>

      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor="details" className={LABEL}>
          Details or enquiry <Required />
        </Label>
        <Textarea
          id="details"
          name="details"
          rows={5}
          aria-invalid={Boolean(errors.details)}
          placeholder="Vehicle, engine code or OEM part number, and what you need"
          className="rounded-xl bg-background font-sans text-base"
        />
        <FieldError message={errors.details} />
      </div>

      <Button type="submit" size="lg" disabled={sending} className="h-12 gap-2 font-sans text-base sm:col-span-2 sm:w-fit sm:px-10">
        {sending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
        {sending ? "Sending…" : "Send enquiry"}
      </Button>
    </form>
  );
};

export default FormComponent;

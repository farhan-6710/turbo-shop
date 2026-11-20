"use client";

import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const PRODUCT_INTERESTS = [
  "Turbochargers",
  "Turbo Parts",
  "Custom Turbo Solution",
  "Turbo Repair with Shipping",
  "Others",
] as const;

const FIELDS = [
  { id: "fullName", label: "Full name", type: "text", autoComplete: "name", placeholder: "Your name" },
  { id: "email", label: "Email address", type: "email", autoComplete: "email", placeholder: "you@example.com" },
  { id: "phone", label: "Phone number", type: "tel", autoComplete: "tel", placeholder: "Best number to reach you" },
] as const;

const FIELD = "h-12 rounded-xl bg-background font-sans text-base";
const LABEL = "font-sans text-sm font-semibold uppercase tracking-wider text-muted-foreground";

const Required = () => <span className="text-primary">*</span>;

/** Quote / enquiry form. It has no submit handler yet (see TASKS). */
const FormComponent = () => (
  <form className="grid gap-5 sm:grid-cols-2">
    {FIELDS.map((field) => (
      <div key={field.id} className="space-y-2">
        <Label htmlFor={field.id} className={LABEL}>
          {field.label} <Required />
        </Label>
        <Input id={field.id} name={field.id} type={field.type} autoComplete={field.autoComplete} placeholder={field.placeholder} required className={FIELD} />
      </div>
    ))}

    <div className="space-y-2">
      <Label htmlFor="product" className={LABEL}>
        Product of interest <Required />
      </Label>
      <Select name="product">
        <SelectTrigger id="product" className={FIELD}>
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
    </div>

    <div className="space-y-2 sm:col-span-2">
      <Label htmlFor="details" className={LABEL}>
        Details or enquiry <Required />
      </Label>
      <Textarea
        id="details"
        name="details"
        rows={5}
        required
        placeholder="Vehicle, engine code or OEM part number, and what you need"
        className="rounded-xl bg-background font-sans text-base"
      />
    </div>

    <Button type="submit" size="lg" className="h-12 gap-2 font-sans text-base sm:col-span-2 sm:w-fit sm:px-10">
      <Send aria-hidden="true" />
      Send enquiry
    </Button>
  </form>
);

export default FormComponent;

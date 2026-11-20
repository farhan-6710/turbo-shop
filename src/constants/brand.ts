import manifest from "../../brandManifest.json";

/** Brand copy. The single source is `brandManifest.json` at the repo root. */
export const brand = manifest;

export const telHref = `tel:${brand.contact.phone.replace(/\D/g, "")}`;
export const mailtoHref = `mailto:${brand.contact.email}`;

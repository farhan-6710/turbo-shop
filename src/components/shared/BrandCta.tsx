import CtaBanner from "@/components/shared/CtaBanner";
import { brand } from "@/constants/brand";

/** Brand call to action shown just before the footer on the home and about pages. */
const BrandCta = () => (
  <CtaBanner
    eyebrow={`${brand.name} specialists`}
    title="Rebuild, replace or upgrade."
    highlight="Talk to a turbo specialist."
    description={`${brand.about} Tell us your vehicle and engine, and we'll recommend the right cartridge, rebuild or new turbo.`}
  />
);

export default BrandCta;

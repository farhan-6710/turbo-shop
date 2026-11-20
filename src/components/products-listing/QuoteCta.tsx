import CtaBanner from "@/components/shared/CtaBanner";

interface QuoteCtaProps {
  makeName: string;
}

/** Closing call to action on make pages. */
const QuoteCta = ({ makeName }: QuoteCtaProps) => (
  <CtaBanner
    eyebrow="Can't find your turbo?"
    title="Send us your part number."
    highlight="We'll quote it."
    description={`Not every ${makeName} turbo is listed here. Call or send us the OEM part number or engine code and we'll quote a rebuild or replacement.`}
  />
);

export default QuoteCta;

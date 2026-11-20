"use client";

import { useState } from "react";
import { PackageSearch } from "lucide-react";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import Phantom from "@/components/shared/Phantom";
import { UniversalPart } from "@/data/universalParts";
import { IMAGES } from "@/constants/images";
import TabsHeader from "./TabsHeader";
import TabsContent from "./TabsContent";
import { useUniversalParts } from "./useUniversalParts";

const PLACEHOLDER_PART: UniversalPart = {
  id: 0,
  name: "Part family",
  imgPath: IMAGES.products.placeholder,
  summary: "A short description of this part family, what it does and why it matters for a turbocharged engine.",
  points: ["A first point", "A second point", "A third point"],
};
const PLACEHOLDER_PARTS = [1, 2, 3, 4].map((id) => ({ ...PLACEHOLDER_PART, id }));

const Tabs = ({ parts }: { parts: UniversalPart[] }) => {
  const [activeTab, setActiveTab] = useState(0);
  const active = parts[activeTab] ?? parts[0];

  return (
    <div className="bg-whiteOne dark:bg-blackOne">
      <TabsHeader parts={parts} activeTab={activeTab} onSelect={setActiveTab} />
      <TabsContent part={active} />
    </div>
  );
};

/** Universal part families: skeleton while loading, error with retry, empty state, or the tabs. */
const UniversalProductsBody = () => {
  const { state, reload } = useUniversalParts();

  if (state.status === "loading") {
    return (
      <Phantom>
        <Tabs parts={PLACEHOLDER_PARTS} />
      </Phantom>
    );
  }
  if (state.status === "error") {
    return <ErrorState title="Universal parts didn't load" description="Check your connection and try again." onRetry={reload} />;
  }
  if (state.parts.length === 0) {
    return (
      <EmptyState
        icon={PackageSearch}
        title="No universal parts listed yet"
        description="Call or send us a quote request and we'll find the part for you."
      />
    );
  }
  return <Tabs parts={state.parts} />;
};

const UniversalProducts = () => (
  <section className="bg-whiteTwo py-10 dark:bg-blackTwo">
    <h2 className="mb-6 px-6 text-center text-2xl font-bold md:text-4xl">UNIVERSAL PRODUCTS WE PROVIDE</h2>
    <div className="container mx-auto px-4">
      <UniversalProductsBody />
    </div>
  </section>
);

export default UniversalProducts;

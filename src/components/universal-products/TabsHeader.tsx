import type { UniversalPart } from "@/data/universalParts";

interface TabsHeaderProps {
  parts: UniversalPart[];
  activeTab: number;
  onSelect: (index: number) => void;
}

const TabsHeader = ({ parts, activeTab, onSelect }: TabsHeaderProps) => (
  <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" role="tablist">
    {parts.map((part, index) => (
      <button
        key={part.id}
        type="button"
        role="tab"
        aria-selected={activeTab === index}
        onClick={() => onSelect(index)}
        className={`border px-4 py-5 text-lg font-semibold uppercase transition-colors hover:bg-primary hover:text-whiteOne ${
          activeTab === index ? "border-transparent bg-primary text-whiteOne" : "text-blackOne dark:text-whiteOne"
        }`}
      >
        {part.name}
      </button>
    ))}
  </div>
);

export default TabsHeader;

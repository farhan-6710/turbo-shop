"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { UniversalPart } from "@/data/universalParts";

interface TabsContentProps {
  part: UniversalPart;
}

const BLUR_IN = {
  initial: { opacity: 0, filter: "blur(10px)" },
  animate: { opacity: 1, filter: "blur(0px)" },
  transition: { duration: 0.5 },
};

/** The selected part family: name, summary, points and its image. */
const TabsContent = ({ part }: TabsContentProps) => (
  <div className="border border-t-0" role="tabpanel">
    <div className="flex flex-col gap-2 lg:flex-row lg:gap-6">
      <motion.div key={part.id} {...BLUR_IN} className="w-full space-y-4 p-10 pb-0 lg:w-1/2 lg:space-y-6 lg:pb-10">
        <h3 className="text-3xl font-bold uppercase">{part.name}</h3>
        <p className="text-base leading-relaxed">{part.summary}</p>
        {part.points.length > 0 && (
          <ul className="list-inside list-disc space-y-1">
            {part.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
      </motion.div>
      <div className="flex w-full items-center justify-center lg:w-1/2">
        <motion.div key={part.id} {...BLUR_IN} className="w-2/3 py-6">
          <Image src={part.imgPath} alt={part.name} width={400} height={400} className="h-full w-full object-cover" priority />
        </motion.div>
      </div>
    </div>
  </div>
);

export default TabsContent;

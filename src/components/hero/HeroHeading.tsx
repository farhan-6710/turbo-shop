"use client";

import { motion } from "framer-motion";
import { brand } from "@/constants/brand";

const HEADING_DELAY = 0.75;
const LETTER_STAGGER = 0.02;

interface Word {
  text: string;
  isHighlight: boolean;
  firstLetterIndex: number;
}

/** Splits the tagline into words, marking the brand highlight word and keeping a running letter index for the stagger. */
const toWords = (text: string, highlight: string): Word[] => {
  let letterIndex = 0;
  return text.split(" ").map((word) => {
    const entry = {
      text: word,
      isHighlight: word.toLowerCase() === highlight.toLowerCase(),
      firstLetterIndex: letterIndex,
    };
    letterIndex += word.length + 1;
    return entry;
  });
};

/** Hero h1: letters rise one by one; the highlight word glows orange. */
const HeroHeading = () => {
  const words = toWords(brand.tagline, brand.taglineHighlight);

  return (
    <h1 className="text-5xl sm:text-6xl xl:text-7xl 2xl:text-8xl font-extrabold leading-[1.05] text-soft-glow">
      {words.map(({ text, isHighlight, firstLetterIndex }, wordIndex) => (
        <span key={wordIndex}>
          <span className={`inline-block whitespace-nowrap ${isHighlight ? "text-glow" : ""}`}>
            {text.split("").map((char, charIndex) => (
              <motion.span
                key={charIndex}
                className="inline-block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { delay: HEADING_DELAY + (firstLetterIndex + charIndex) * LETTER_STAGGER },
                }}
                viewport={{ once: true }}
              >
                {char}
              </motion.span>
            ))}
          </span>
          {wordIndex < words.length - 1 && " "}
        </span>
      ))}
    </h1>
  );
};

export default HeroHeading;

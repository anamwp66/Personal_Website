import React, { createContext, useContext, useRef } from "react";
import { useScroll, useTransform, motion, MotionValue } from "motion/react";
import { cn } from "../../lib/utils";

type TextOpacityEnum = "none" | "soft" | "medium";
type ViewTypeEnum = "word" | "letter";

type TextGradientScrollType = {
  text: string;
  type?: ViewTypeEnum;
  className?: string;
  textOpacity?: TextOpacityEnum;
  showLines?: boolean;
  highlightLast?: boolean;
};

type LetterType = {
  children: React.ReactNode | string;
  progress: MotionValue<number>;
  range: number[];
  key?: React.Key;
};

type WordType = {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: number[];
  key?: React.Key;
};

type CharType = {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: number[];
  key?: React.Key;
};

type TextGradientScrollContextType = {
  textOpacity?: TextOpacityEnum;
  type?: ViewTypeEnum;
};

const TextGradientScrollContext = createContext<TextGradientScrollContextType>(
  {}
);

function useGradientScroll() {
  const context = useContext(TextGradientScrollContext);
  return context;
}

function TextGradientScroll({
  text,
  className,
  type = "letter",
  textOpacity = "soft",
  showLines = false,
  highlightLast = true,
}: TextGradientScrollType) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 50%"],
  });

  // Split text into paragraphs
  const paragraphs = text.split("\n\n");
  
  // Distribute global word indices to have a single continuous scroll progress
  let globalWordIndex = 0;
  const paragraphsWithWords = paragraphs.map((para) => {
    const words = para.trim().split(/\s+/);
    const wordsWithIndices = words.map((word) => {
      const idx = globalWordIndex;
      globalWordIndex++;
      return { word, globalIndex: idx };
    });
    return wordsWithIndices;
  });

  const totalWords = globalWordIndex;

  return (
    <TextGradientScrollContext.Provider value={{ textOpacity, type }}>
      <div ref={ref} className={cn("flex flex-col items-start justify-start w-full space-y-0", className)}>
        {paragraphsWithWords.map((paraWords, pIdx) => {
          const isLastParagraph = pIdx === paragraphs.length - 1;
          const isHighlighted = isLastParagraph && highlightLast;
          return (
            <React.Fragment key={pIdx}>
              <p 
                className={cn(
                  "relative flex m-0 flex-wrap select-none md:leading-relaxed text-left",
                  isHighlighted ? "font-light text-[#FF2222]/90" : "font-light text-white"
                )}
              >
                {paraWords.map(({ word, globalIndex }) => {
                  const start = globalIndex / totalWords;
                  const end = Math.min(1, start + 1.5 / totalWords); // Gentle overlapping range
                  return type === "word" ? (
                    <Word key={globalIndex} progress={scrollYProgress} range={[start, end]}>
                      {word}
                    </Word>
                  ) : (
                    <Letter key={globalIndex} progress={scrollYProgress} range={[start, end]}>
                      {word}
                    </Letter>
                  );
                })}
              </p>
              {showLines && !isLastParagraph && (
                <div className="w-[1.2px] h-20 bg-white/[0.22] my-10 md:my-12 ml-0 shrink-0 self-start" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </TextGradientScrollContext.Provider>
  );
}

export { TextGradientScroll };

const Word = ({ children, progress, range }: WordType) => {
  const opacity = useTransform(progress, range, [0, 1]);

  return (
    <span className="relative me-2 mt-2 select-none cursor-default">
      <span style={{ position: "absolute", opacity: 0.15 }} className="text-zinc-800">
        {children}
      </span>
      <motion.span 
        style={{ opacity: opacity }}
        className="relative z-10 block"
      >
        {children}
      </motion.span>
    </span>
  );
};

const Letter = ({ children, progress, range }: LetterType) => {
  if (typeof children === "string") {
    const amount = range[1] - range[0];
    const step = amount / children.length;

    return (
      <span className="relative me-2 mt-2 inline-flex">
        {children.split("").map((char: string, i: number) => {
          const start = range[0] + i * step;
          const end = Math.min(1, range[0] + (i + 1.2) * step);
          return (
            <Char key={`c_${i}`} progress={progress} range={[start, end]}>
              {char}
            </Char>
          );
        })}
      </span>
    );
  }
};

const Char = ({ children, progress, range }: CharType) => {
  const opacity = useTransform(progress, range, [0, 1]);
  const { textOpacity } = useGradientScroll();

  return (
    <span className="relative cursor-default inline-block select-none">
      <span
        className={cn("absolute text-white/[0.12] select-none", {
          "opacity-0": textOpacity == "none",
          "opacity-100": textOpacity == "soft" || textOpacity == "medium",
        })}
      >
        {children}
      </span>
      <motion.span
        style={{
          opacity: opacity,
        }}
        className="relative z-10 inline-block text-white"
      >
        {children}
      </motion.span>
    </span>
  );
};

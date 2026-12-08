"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Word-by-word masked reveal. Keeps the full string for screen readers.
 * Wrap words that should glow in *asterisks*.
 */
export function TextReveal({
  text,
  className,
  delay = 0,
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const plain = text.replaceAll("*", "");

  return (
    <Tag className={cn(className)} aria-label={plain}>
      <motion.span
        aria-hidden
        className="inline"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ staggerChildren: 0.06, delayChildren: delay }}
      >
        {words.map((word, i) => {
          const accent = word.startsWith("*") && word.endsWith("*");
          const clean = word.replaceAll("*", "");
          return (
            <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                className={cn("inline-block", accent && "text-gradient-animated")}
                variants={{
                  hidden: reduce ? { opacity: 0 } : { y: "110%", rotate: 4, opacity: 0 },
                  show: {
                    y: "0%",
                    rotate: 0,
                    opacity: 1,
                    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              >
                {clean}
              </motion.span>
              {i < words.length - 1 && " "}
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
}

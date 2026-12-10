"use client";

import { useEffect, useState } from "react";

/** Types, pauses, deletes, cycles. Screen readers get the full list once. */
export function Typewriter({ words, className }: { words: string[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const word = words[index % words.length];
    let delay = deleting ? 34 : 68;
    if (!deleting && text === word) delay = 2000;
    if (deleting && text === "") delay = 280;

    const id = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(id);
  }, [text, deleting, index, words]);

  return (
    <span className={className}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden>
        {text}
        <span className="ml-1 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] animate-pulse bg-accent shadow-[0_0_10px_#00cfff]" />
      </span>
    </span>
  );
}

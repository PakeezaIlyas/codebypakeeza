"use client";

import { motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/data/portfolio";

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Pakeeza on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="group fixed bottom-5 right-5 z-[60] md:bottom-7 md:right-7"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-success/30 [animation-duration:2.4s]" aria-hidden />
      <span className="relative grid h-14 w-14 place-items-center rounded-full border border-success/40 bg-ink-900/80 text-success shadow-[0_10px_40px_-6px_rgba(46,229,157,0.55)] backdrop-blur-xl transition-colors duration-300 group-hover:bg-success group-hover:text-ink-950">
        <FaWhatsapp className="h-7 w-7" aria-hidden />
      </span>
      <span className="pointer-events-none absolute right-[4.25rem] top-1/2 hidden -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full border border-line-strong bg-ink-900/90 px-4 py-2 font-ui text-sm text-fg opacity-0 backdrop-blur-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">
        Chat on WhatsApp
      </span>
    </motion.a>
  );
}

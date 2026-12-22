import React from "react";
import { motion } from "framer-motion";

// Open/close panel whose text always stays in the page HTML, so search engines and
// AI crawlers can read it. While closed it is hidden from view, Tab and screen readers.
export default function Collapse({ open, children }) {
  return (
    <motion.div
      initial={false}
      animate={
        open
          ? { height: "auto", opacity: 1, visibility: "visible" }
          : { height: 0, opacity: 0, transitionEnd: { visibility: "hidden" } }
      }
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], visibility: { duration: 0 } }}
      className="overflow-hidden"
    >
      {children}
    </motion.div>
  );
}

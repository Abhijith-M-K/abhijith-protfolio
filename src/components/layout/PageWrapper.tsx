"use client";

import { motion } from "framer-motion";

export default function PageWrapper({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`page-content ${className}`}
      style={{ padding: "8rem 2rem 4rem", maxWidth: "1200px", margin: "0 auto", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center" }}
    >
      {children}
    </motion.div>
  );
}

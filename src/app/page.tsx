"use client";

import PageWrapper from "@/components/layout/PageWrapper";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <PageWrapper>
      <div style={{ maxWidth: "800px" }}>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          style={{ color: "var(--accent)", fontWeight: 600, letterSpacing: "2px", marginBottom: "1rem", textTransform: "uppercase" }}
        >
          Welcome to my universe
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="text-fluid-h1"
          style={{ marginBottom: "1rem" }}
        >
          Hi, I&apos;m <span className="heading-gradient">Abhijith M K.</span>
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="text-fluid-h3"
          style={{ color: "rgba(255,255,255,0.8)", marginBottom: "2rem" }}
        >
          A Full-Stack Developer creating digital experiences with a focus on motion, design, and scalability.
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
        >
          <Link href="/work" className="button-primary">
            View Work
          </Link>
          <Link href="/about" className="button-primary" style={{ background: "transparent", borderColor: "rgba(255,255,255,0.2)", color: "white" }}>
            About Me
          </Link>
        </motion.div>
      </div>
    </PageWrapper>
  );
}

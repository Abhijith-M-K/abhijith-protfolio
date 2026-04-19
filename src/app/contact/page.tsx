"use client";

import PageWrapper from "@/components/layout/PageWrapper";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <PageWrapper>
      <div className="grid-responsive-2">
        
        {/* Contact Info */}
        <motion.div>
          <h2 className="heading-gradient text-fluid-h1" style={{ marginBottom: "1rem" }}>
            LET&apos;S BUILD <br/> SOMETHING <br/> EXTRAORDINARY.
          </h2>
          
          <div style={{ marginTop: "3rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="glass-panel" style={{ padding: "1.5rem" }}>
              <h4 style={{ color: "var(--accent)", marginBottom: "0.5rem" }}>Email</h4>
              <a href="mailto:abhijithj331@gmail.com" style={{ fontSize: "1.2rem", fontWeight: 500 }}>
                abhijithj331@gmail.com
              </a>
            </div>
            <div className="glass-panel" style={{ padding: "1.5rem" }}>
              <h4 style={{ color: "var(--accent)", marginBottom: "0.5rem" }}>Phone</h4>
              <p style={{ fontSize: "1.2rem" }}>+91 9072711213</p>
            </div>
            <div className="glass-panel" style={{ padding: "1.5rem" }}>
              <h4 style={{ color: "var(--accent)", marginBottom: "0.5rem" }}>Location</h4>
              <p style={{ fontSize: "1.2rem" }}>Kozhikode, Kerala, India</p>
            </div>
          </div>
        </motion.div>

        {/* Achievements / Form */}
        <motion.div>
          <div className="glass-panel" style={{ background: "rgba(255, 255, 255, 0.03)" }}>
            <h3 className="text-fluid-h2" style={{ marginBottom: "1.5rem", color: "#fff" }}>My Achievements</h3>
            <div style={{ borderLeft: "2px solid var(--accent)", paddingLeft: "1.5rem" }}>
              <h4 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>Typography Portrait Record Holder</h4>
              <p style={{ fontSize: "0.9rem", color: "var(--accent)", marginBottom: "1rem" }}>Confirmed on January 2, 2021</p>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.6 }}>
                Appreciated for making a typography portrait of the first Indian woman PM Mrs. Indira Gandhi. 
                I created the portrait (measuring 26 cm × 18 cm) on an A4 size sheet by writing her name 
                &apos;Indira Gandhi&apos; 839 times using a black pen and pencil.
              </p>
            </div>
          </div>

          <div style={{ marginTop: "4rem", textAlign: "center" }}>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem" }}>
              © 2026 Abhijith Mk. All rights reserved.
            </p>
          </div>
        </motion.div>

      </div>
    </PageWrapper>
  );
}

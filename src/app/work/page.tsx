"use client";

import PageWrapper from "@/components/layout/PageWrapper";
import { motion } from "framer-motion";

export default function Work() {
  const experiences = [
    {
      company: "Thapovan Info Systems",
      role: "Programmer Analyst",
      desc: "Designing and developing scalable full-stack applications with a focus on performance and maintainability. Leading frontend development using modern Next.js architecture, implementing server-side optimizations, and building robust backend services to support high-traffic enterprise applications."
    },
    {
      company: "Packapeer Pvt Ltd",
      role: "Full Stack Developer",
      desc: "Developed a full-stack social media application single-handedly within a short span and successfully deployed it. Implemented real-time chat functionality and optimized database queries for high-traffic dashboards."
    }
  ];

  const projects = [
    {
      title: "Driving School Management",
      desc: "A comprehensive management system for driving schools featuring student enrollment, fee tracking, and vehicle management."
    },
    {
      title: "Loan Management System",
      desc: "An Integrated Loan Management System combines loan administration with financial accounting in a single platform."
    },
    {
      title: "Casagrand",
      desc: "Customer Delight Application with a powerful admin dashboard to streamline customer engagement and service tracking."
    },
    {
      title: "Digital Raffle",
      desc: "An event-based raffle application built for the Consulate General of India in Germany to manage digital draws."
    },
    {
      title: "Freelancer Photographer Portfolio",
      desc: "A modern, visually striking portfolio app for photographers to showcase their work, client reviews, and contact info."
    }
  ];

  return (
    <PageWrapper>
      <div style={{ display: "flex", flexDirection: "column", gap: "4rem" }}>
        
        <section>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h2 className="heading-gradient text-fluid-h2">Experience</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: "800px", margin: "0 auto" }}>
            {experiences.map((exp, i) => (
              <motion.div key={i} className="glass-panel"
                style={{ padding: "2rem" }}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
                  <h3 style={{ fontSize: "1.8rem" }}>{exp.company}</h3>
                  <span style={{ color: "var(--accent)", fontWeight: "bold" }}>{exp.role}</span>
                </div>
                <p>{exp.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h2 className="heading-gradient text-fluid-h2">Selected Works</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
            {projects.map((proj, i) => (
              <motion.div key={i} className="glass-panel"
                style={{ display: "flex", flexDirection: "column", padding: "2rem", height: "100%" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div style={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem", color: "#fff", minHeight: "3.5rem" }}>{proj.title}</h3>
                  <p style={{ fontSize: "0.95rem", flexGrow: 1 }}>{proj.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </PageWrapper>
  );
}

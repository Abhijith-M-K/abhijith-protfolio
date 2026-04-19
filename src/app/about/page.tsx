"use client";

import PageWrapper from "@/components/layout/PageWrapper";
import { motion } from "framer-motion";

export default function About() {
  const skills = [
    "JavaScript", "TypeScript", "React.js", "Next.js", "Vue.js",
    "Node.js", "Express.js", "MySQL", "MongoDB", "Tailwind CSS",
    "Git", "GitHub", "Vercel"
  ];

  const services = [
    { title: "UI/UX Design", desc: "Creating intuitive, user-friendly interfaces with responsive and modern design principles." },
    { title: "Frontend Development", desc: "Building interactive, high-performance web apps using React.js, Vue.js, and Next.js." },
    { title: "Backend Development", desc: "Developing robust and scalable server-side logic with Node.js and Express.js." },
    { title: "Database Management", desc: "Designing and managing efficient databases using MySQL and MongoDB." },
    { title: "API Integration", desc: "Creating and integrating RESTful APIs to connect frontend with backend systems seamlessly." }
  ];

  return (
    <PageWrapper>
      <div className="grid-responsive-2">
        
        {/* About Left */}
        <motion.div>
          <h2 className="heading-gradient text-fluid-h2" style={{ marginBottom: "1rem" }}>A glimpse into my world</h2>
          <div className="glass-panel" style={{ marginBottom: "2rem" }}>
            <h3 className="text-fluid-h3" style={{ marginBottom: "1rem" }}>Who I Am</h3>
            <p className="text-fluid-p">
              I am a passionate Full-Stack Developer with a knack for building modern, scalable, and user-centric web applications. 
              I bridge the gap between complex logic and beautiful design. Based in Kozhikode, Kerala.
            </p>
          </div>

          <div className="glass-panel">
            <h3 className="text-fluid-h3" style={{ marginBottom: "1rem", color: "var(--accent)" }}>The Arsenal</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem" }}>
              {skills.map((skill, i) => (
                <span key={i} style={{ padding: "0.5rem 1rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "999px", fontSize: "0.9rem" }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Services Right */}
        <motion.div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <h3 className="text-fluid-h2" style={{ marginBottom: "0.5rem" }}>Services</h3>
          {services.map((svc, i) => (
             <div key={i} className="glass-panel" style={{ padding: "1.5rem" }}>
               <h4 style={{ color: "var(--accent)", fontSize: "1.2rem", marginBottom: "0.5rem" }}>{svc.title}</h4>
               <p style={{ fontSize: "0.95rem" }}>{svc.desc}</p>
             </div>
          ))}
        </motion.div>

      </div>
    </PageWrapper>
  );
}

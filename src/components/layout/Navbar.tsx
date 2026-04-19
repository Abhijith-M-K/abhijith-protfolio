"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Work", path: "/work" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="nav-container glass-panel" style={{ padding: "0.5rem", borderRadius: "999px", display: "flex", gap: "0.5rem" }}>
      {navLinks.map((link) => {
        const isActive = pathname === link.path;
        return (
          <Link
            key={link.name}
            href={link.path}
            className={`nav-link ${isActive ? "active" : ""}`}
            style={{ padding: "0.5rem 1.5rem", borderRadius: "999px", fontWeight: isActive ? 600 : 400 }}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}

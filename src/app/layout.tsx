import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import SceneCanvas from "@/components/canvas/SceneCanvas";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abhijith M K | Full-Stack Developer",
  description: "Modern 3D portfolio of Abhijith M K - Specializing in React, Vue, and Full-Stack Development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <div id="canvas-container">
          <SceneCanvas />
        </div>
        <Navbar />
        <main className="page-container">
          {children}
        </main>
      </body>
    </html>
  );
}

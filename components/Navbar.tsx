"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const NAV_LINKS = ["Projects", "Skills", "Experience", "Education"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0c0c14]/80 backdrop-blur-xl border-b border-white/[0.06]"
          : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-black text-xl tracking-tight">
          <span className="text-violet-400">H</span>
          <span className="text-cyan-400">P</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-slate-400 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
          <Link
            href="/resume"
            className="text-slate-400 hover:text-white transition-colors"
          >
            Resume
          </Link>
          <a
            href="mailto:parkhyunjun1128@gmail.com"
            className="px-5 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-white transition-colors"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

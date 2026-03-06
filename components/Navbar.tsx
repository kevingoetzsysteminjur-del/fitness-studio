"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Start" },
  { href: "/kurse", label: "Kurse" },
  { href: "/trainer", label: "Trainer" },
  { href: "/preise", label: "Preise" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? "py-3 bg-[#080808]/95 backdrop-blur-xl border-b border-[#ff4d00]/15"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 bg-gradient-to-br from-[#ff4d00] to-[#ff8c00] rounded-lg flex items-center justify-center font-black text-lg text-white shadow-lg shadow-[#ff4d00]/30 group-hover:shadow-[#ff4d00]/50 transition-shadow">
            IP
          </div>
          <span className="font-black text-xl tracking-wider uppercase">
            IRON<span className="text-[#ff4d00]">PEAK</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`text-xs font-bold tracking-widest uppercase transition-colors relative group ${
                  pathname === href ? "text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-[#ff4d00] transition-all duration-300 ${
                    pathname === href ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-4">
          <Link
            href="/preise"
            className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-[#ff4d00] to-[#ff8c00] text-white text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded shadow-lg shadow-[#ff4d00]/25 hover:shadow-[#ff4d00]/50 hover:-translate-y-0.5 transition-all"
          >
            Jetzt starten
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-1.5 p-1"
            aria-label="Menu"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#080808]/98 backdrop-blur-xl border-t border-[#ff4d00]/10 px-6 py-4 flex flex-col gap-4">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-bold tracking-widest uppercase py-2 border-b border-white/5 ${
                pathname === href ? "text-[#ff4d00]" : "text-gray-300"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/preise"
            className="mt-2 text-center bg-gradient-to-r from-[#ff4d00] to-[#ff8c00] text-white text-sm font-bold tracking-widest uppercase px-5 py-3 rounded"
          >
            Jetzt starten
          </Link>
        </div>
      )}
    </nav>
  );
}

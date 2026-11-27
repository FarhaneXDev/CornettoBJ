"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "ACCUEIL", href: "#home" },
  { label: "À PROPOS", href: "#about" },
  { label: "MENU", href: "#flavors" },
  { label: "CONTACT", href: "#contact" },
];

export default function Header() {
  const [active, setActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 150;
      const order = ["home", "about", "flavors", "contact"];
      let idx = 0;
      order.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) idx = i;
      });
      setActive(idx);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 p-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <a href="#home" className="text-2xl font-display font-bold text-ink">
          Cornetto
        </a>

        {/* Central Pill Nav */}
        <nav aria-label="Main" className="flex items-center gap-1 rounded-full bg-white/90 px-1.5 py-1.5 shadow-md backdrop-blur-sm">
          {links.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              className={`rounded-full px-6 py-2 text-[10px] font-bold tracking-widest transition-all ${
                active === i
                  ? "bg-black text-white"
                  : "text-black/60 hover:text-black"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Icons right */}
        <div className="flex items-center gap-4">
          {/* Account icon */}
          <button aria-label="Compte" className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-lg shadow-ink/8 transition-transform hover:scale-105">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>
          <button aria-label="Panier" className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-lg shadow-ink/8 transition-transform hover:scale-105">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-green-dark)] text-[10px] font-bold text-white">
              0
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
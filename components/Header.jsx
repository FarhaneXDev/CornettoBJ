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
      const y = window.scrollY + 180;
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
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-3.5 sm:p-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="rounded-full bg-white/85 px-4 py-1.5 text-xl sm:text-2xl font-display font-bold text-ink shadow-sm backdrop-blur-md md:bg-transparent md:px-0 md:py-0 md:shadow-none md:backdrop-blur-none"
        >
          Cornetto
        </a>

        {/* Central Pill Nav (Desktop / Tablet) */}
        <nav
          aria-label="Main"
          className="hidden md:flex items-center gap-1 rounded-full bg-white/90 px-1.5 py-1.5 shadow-md backdrop-blur-sm"
        >
          {links.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              className={`rounded-full px-5 lg:px-6 py-2 text-[10px] font-bold tracking-widest transition-all ${
                active === i
                  ? "bg-black text-white"
                  : "text-black/60 hover:text-black"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions droite + Bouton Hamburger sur Mobile */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Account icon */}
          <button
            type="button"
            aria-label="Compte"
            className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-lg shadow-ink/8 transition-transform hover:scale-105"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>

          {/* Panier / Commande rapide */}
          <a
            href="#flavors"
            aria-label="Panier"
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-lg shadow-ink/8 transition-transform hover:scale-105"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-green-dark)] text-[10px] font-bold text-white">
              5
            </span>
          </a>

          {/* Bouton Hamburger Mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="flex md:hidden h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-lg transition-transform active:scale-95"
          >
            <div className="relative flex h-4 w-5 flex-col justify-between">
              <span
                className={`h-0.5 w-full rounded-full bg-ink transition-all duration-300 ${
                  mobileOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full rounded-full bg-ink transition-all duration-300 ${
                  mobileOpen ? "opacity-0 scale-x-0" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full rounded-full bg-ink transition-all duration-300 ${
                  mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Menu Mobile Déroulant avec animation douce */}
      <div
        className={`md:hidden fixed inset-x-4 top-18 z-50 origin-top rounded-3xl bg-white/95 p-5 shadow-2xl backdrop-blur-xl border border-black/5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen
            ? "pointer-events-auto opacity-100 translate-y-0 scale-100"
            : "pointer-events-none opacity-0 -translate-y-4 scale-95"
        }`}
      >
        <nav aria-label="Menu mobile" className="flex flex-col gap-2">
          {links.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{
                transitionDelay: mobileOpen ? `${i * 60}ms` : "0ms",
              }}
              className={`flex items-center justify-between rounded-2xl px-5 py-3.5 text-xs font-bold tracking-widest transition-all duration-300 ${
                active === i
                  ? "bg-ink text-white shadow-md"
                  : "text-ink/75 hover:bg-cream/60"
              }`}
            >
              <span>{link.label}</span>
              <span className="text-sm opacity-60">→</span>
            </a>
          ))}
          <a
            href="https://wa.me/22900000000?text=Bonjour%20Cornetto"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-2 flex items-center justify-center rounded-2xl bg-green py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-md transition-transform active:scale-95"
          >
            Commander sur WhatsApp
          </a>
        </nav>
      </div>

      {/* Fond sombre clic-dehors quand le menu mobile est ouvert */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 -z-10 bg-black/25 backdrop-blur-xs md:hidden animate-fadeIn"
        />
      )}
    </header>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const questions = [
  {
    emoji: "🍦",
    q: "Qu'est-ce qui rend vos glaces différentes ?",
    a: "Nos glaces sont artisanales, préparées chaque jour à Cotonou avec des fruits frais du Bénin et sans conservateurs.",
  },
  {
    emoji: "🛵",
    q: "Livrez-vous à domicile ?",
    a: "Oui, nous livrons à Cotonou, Calavi, Porto-Novo et les environs proches. Frais de livraison selon la zone.",
  },
  {
    emoji: "🌱",
    q: "Vos glaces sont-elles véganes / sans lait ?",
    a: "Nous proposons plusieurs parfums à base de lait végétal (coco, amande) sur demande. Contactez-nous.",
  },
  {
    emoji: "📦",
    q: "Peut-on commander en gros pour un événement ?",
    a: "Oui, nous prenons les commandes en gros pour anniversaires, mariages et événements d'entreprise.",
  },
];

function WhatsAppIcon({ className = "h-5 w-5" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

function InstagramIcon({ className = "h-5 w-5" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ className = "h-5 w-5" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const socials = [
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: "https://wa.me/22900000000",
      Icon: WhatsAppIcon,
    },
    { id: "instagram", label: "Instagram", href: "#", Icon: InstagramIcon },
    { id: "tiktok", label: "TikTok", href: "#", Icon: TikTokIcon },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-green py-20 px-5 sm:py-28 sm:px-6 md:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 opacity-40">
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
        >
          <path
            d="M0,120 C360,200 720,40 1080,120 C1440,200 1440,120 1440,120 L1440,200 L0,200 Z"
            fill="var(--color-green-dark)"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div
          className={`text-center lg:text-left transition-all duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible
              ? "opacity-100 translate-x-0"
              : "opacity-0 -translate-x-10"
          }`}
        >
          <h2 className="text-[42px] sm:text-[56px] font-display font-bold text-white leading-[1.05]">
            FAQ&apos;s
          </h2>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg font-medium text-white/90 leading-relaxed md:text-xl max-w-xl mx-auto lg:mx-0">
            Vous avez des questions sur nos glaces, la livraison ou les
            commandes en gros ? Retrouvez ici les réponses aux questions les
            plus fréquentes.
          </p>
          <div className="mt-7 sm:mt-10 flex justify-center lg:justify-start gap-3">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-all hover:bg-white/30 hover:scale-105"
              >
                <s.Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-3 sm:space-y-3.5">
          {questions.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={i}
                className={`group relative transition-all duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVisible
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-12"
                }`}
                style={{
                  transitionDelay: isVisible ? `${200 + i * 180}ms` : "0ms",
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl sm:rounded-full bg-white px-5 sm:px-6 py-3.5 sm:py-4 shadow-lg shadow-green-dark/20 transition-all duration-300 hover:shadow-green-dark/30"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg sm:text-xl font-display font-bold text-green-dark shrink-0">
                      {item.emoji}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-green-dark text-left leading-snug">
                      {item.q}
                    </span>
                  </div>
                  <span
                    className={`w-7 h-7 sm:w-8 sm:h-8 shrink-0 rounded-full flex items-center justify-center bg-white border border-green-dark/30 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 text-green-dark"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`faq-answer-${i}`}
                    className="mt-2 rounded-2xl bg-white px-5 sm:px-6 py-4 text-xs sm:text-sm text-brown-dark leading-relaxed shadow-lg shadow-green-dark/10 border border-green-dark/20"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

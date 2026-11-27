"use client";

import { useEffect, useRef, useState } from "react";
import IceCreamPot from "./IceCreamPot";
import Wave from "./Wave";

const SAVEURS = [
  { key: "vanille", name: "Coco–vanille", price: "1 500 FCFA" },
  { key: "cookies", name: "Cacao–chocolat", price: "1 500 FCFA" },
  { key: "menthe", name: "Citron vert–menthe", price: "2 000 FCFA" },
  { key: "fraise", name: "Bissap–fraise", price: "2 500 FCFA" },
  { key: "pomme", name: "Mangue–gingembre", price: "2 000 FCFA" },
];

export default function Flavors() {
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
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="flavors"
      ref={sectionRef}
      className="relative bg-brown pt-32 pb-20 px-5 sm:pt-44 sm:pb-24 sm:px-6 md:pt-52 md:pb-32 overflow-hidden"
    >
      {/* Vague de crème en haut de Nos Saveurs */}
      <div className="pointer-events-none absolute top-0 left-0 w-full z-10">
        <Wave
          fill="var(--color-cream)"
          flip
          height={150}
          className="h-[110px] sm:h-[150px] md:h-[170px]"
        />
      </div>

      <div className="mx-auto max-w-7xl relative z-20">
        {/* En-tête avec animation douce gauche / droite */}
        <div className="mb-12 sm:mb-16 flex flex-col sm:flex-row sm:flex-wrap items-center sm:items-end justify-between gap-4 text-center sm:text-left">
          <div
            className={`transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <h2 className="text-[38px] sm:text-[44px] font-display font-bold leading-tight text-white md:text-[56px]">
              Nos
              <br className="hidden sm:block" /> Saveurs
            </h2>
          </div>
          <p
            className={`max-w-sm text-white/90 text-sm leading-relaxed md:text-base transition-all duration-[1400ms] delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            Découvrez toutes nos glaces artisanales aux fruits du Bénin,
            préparées chaque jour à Cotonou.
          </p>
        </div>

        {/* Grille responsive présentant toutes les 5 saveurs */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 max-w-md sm:max-w-none mx-auto">
          {SAVEURS.map((s, i) => (
            <article
              key={s.key}
              className={`flex flex-col items-center justify-between rounded-[2rem] bg-white px-5 pt-7 pb-6 shadow-xl shadow-ink/10 relative group transition-all duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 ${
                isVisible
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-16 scale-90"
              }`}
              style={{
                transitionDelay: isVisible ? `${150 + i * 160}ms` : "0ms",
              }}
            >
              <div className="flex w-full items-center justify-center py-2 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2">
                <IceCreamPot flavor={s.key} size="card" />
              </div>
              <div className="mt-6 flex flex-col items-center">
                <p className="text-[19px] font-bold text-ink">{s.price}</p>
                <p className="mt-1.5 text-sm font-semibold text-brown-dark text-center leading-snug">
                  {s.name}
                </p>
              </div>
              <a
                href={`https://wa.me/22900000000?text=${encodeURIComponent(
                  `Bonjour Cornetto ! Je souhaite commander le pot ${s.name} (${s.price}).`
                )}`}
                className="mt-5 w-full rounded-full bg-ink py-3 text-center text-xs font-bold uppercase tracking-wider text-white transition-transform duration-200 active:scale-95 hover:scale-105"
                target="_blank"
                rel="noopener noreferrer"
              >
                COMMANDER
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

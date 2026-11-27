"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { MessageCircle, Music2 } from "lucide-react";
import IceCreamPot from "./IceCreamPot";
import Wave from "./Wave";

const FLAVORS = [
  { key: "vanille", name: "Coco–vanille", main: "#3089B5", amb: "#60BCE7" },
  { key: "cookies", name: "Cacao–chocolat", main: "#AA5837", amb: "#E88E6A" },
  { key: "menthe", name: "Citron vert–menthe", main: "#42905A", amb: "#6ECA8C" },
  { key: "fraise", name: "Bissap–fraise", main: "#DB6742", amb: "#FB9B7D" },
  { key: "pomme", name: "Mangue–gingembre", main: "#BA7E55", amb: "#E7A778" },
];

const WEIGHTS = ["250ml", "500ml", "1L"];

function InstagramIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const SOCIALS = [
  {
    label: "WhatsApp",
    href: "https://wa.me/22900000000?text=Bonjour%20Cornetto",
    Icon: MessageCircle,
  },
  {
    label: "Instagram",
    href: "#",
    Icon: InstagramIcon,
  },
  {
    label: "TikTok",
    href: "#",
    Icon: Music2,
  },
];

/**
 * Calcule le style de chaque pot selon son décalage cyclique `offset`
 * par rapport à l'index actif :
 * - offset 0 : Pot principal au premier plan (grand, net)
 * - offset 1 : Pot suivant en arrière-plan moyen (moyen, léger flou)
 * - offset 2 : Pot +2 au fond à droite (petit, flou plus marqué)
 * - offset n-1 : Pot précédent qui plonge vers le bas avec une rotation circulaire
 * - autres : Cachés en bas à droite prêt à entrer dans la file
 */
function getPotSlotStyle(offset, total) {
  if (offset === 0) {
    return {
      transform: "translate3d(-115px, 10px, 0) scale(1) rotate(0deg)",
      filter: "blur(0px)",
      opacity: 1,
      zIndex: 30,
    };
  }
  if (offset === 1) {
    return {
      transform: "translate3d(110px, 30px, 0) scale(0.64) rotate(2deg)",
      filter: "blur(3.5px)",
      opacity: 0.9,
      zIndex: 20,
    };
  }
  if (offset === 2) {
    return {
      transform: "translate3d(255px, 55px, 0) scale(0.36) rotate(4deg)",
      filter: "blur(5.5px)",
      opacity: 0.78,
      zIndex: 10,
    };
  }
  if (offset === total - 1) {
    return {
      transform: "translate3d(-240px, 420px, 0) scale(0.75) rotate(-38deg)",
      filter: "blur(6px)",
      opacity: 0,
      zIndex: 35,
    };
  }
  return {
    transform: "translate3d(340px, 110px, 0) scale(0.22) rotate(12deg)",
    filter: "blur(8px)",
    opacity: 0,
    zIndex: 5,
  };
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [selectedWeight, setSelectedWeight] = useState("500ml");
  const [mounted, setMounted] = useState(false);
  const intervalRef = useRef(null);

  const n = FLAVORS.length;
  const main = FLAVORS[index];

  useEffect(() => {
    setMounted(true);
  }, []);

  const resetTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % n);
    }, 4500);
  }, [n]);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % n);
    resetTimer();
  }, [n, resetTimer]);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + n) % n);
    resetTimer();
  }, [n, resetTimer]);

  useEffect(() => {
    resetTimer();
    return () => clearInterval(intervalRef.current);
  }, [resetTimer]);

  const bg = `radial-gradient(650px circle at 58% 38%, ${main.amb}, ${main.main})`;

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden transition-colors duration-700"
      style={{ background: bg }}
    >
      {/* Halos lumineux flottants */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[6%] top-[22%] h-24 w-24 rounded-full bg-white/15 blur-xl animate-float" />
        <div className="absolute right-[8%] top-[30%] h-20 w-20 rounded-full bg-white/15 blur-xl animate-float2" />
        <div className="absolute bottom-[25%] left-[35%] h-14 w-14 rounded-full bg-white/15 blur-xl animate-float3" />
        <div className="absolute bottom-[12%] right-[20%] h-16 w-16 rounded-full bg-white/15 blur-xl animate-float2" />
      </div>

      {/* Contenu principal Hero */}
      <div className="relative z-20 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 px-6 pt-28 pb-36 lg:grid-cols-12">
        {/* Colonne gauche : Texte + CTA avec animation douce à l'entrée */}
        <div
          className={`lg:col-span-5 max-w-xl transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mounted
              ? "opacity-100 translate-x-0 blur-0"
              : "opacity-0 -translate-x-12 blur-sm"
          }`}
        >
          <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm">
            Saveur : {main.name}
          </span>
          <h1 className="mt-4 text-[46px] font-display font-bold leading-[1.03] tracking-tight text-white md:text-[62px] lg:text-[68px]">
            Le bonheur
            <br />
            à chaque cuillère
          </h1>
          <p className="mt-5 text-sm font-medium text-white/85 leading-relaxed md:text-base max-w-md">
            Des glaces artisanales aux fruits du Bénin, préparées chaque jour à
            Cotonou pour rafraîchir vos plus beaux moments.
          </p>

          <div className="mt-9 flex flex-wrap gap-3.5">
            <a
              href={`https://wa.me/22900000000?text=${encodeURIComponent(
                `Bonjour Cornetto ! Je souhaite commander un pot de ${main.name} (${selectedWeight}).`
              )}`}
              className="rounded-full bg-cream px-8 py-3.5 text-[13px] font-bold tracking-wider text-ink shadow-[0_4px_0_#111111] transition-all hover:scale-105 active:translate-y-0.5"
              target="_blank"
              rel="noopener noreferrer"
            >
              COMMANDER
            </a>
            <a
              href="#flavors"
              className="rounded-full border border-white/30 bg-black/25 px-8 py-3.5 text-[13px] font-bold tracking-wider text-white backdrop-blur transition-all hover:bg-black/40"
            >
              VOIR LE MENU
            </a>
          </div>
        </div>

        {/* Colonne droite : Scène des 3 pots avec animation circulaire */}
        <div
          className={`lg:col-span-7 relative flex items-center justify-center min-h-[420px] md:min-h-[520px] transition-all duration-[1500ms] delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Pastilles de format en haut à droite */}
          <div className="absolute right-2 top-0 z-40 flex items-center gap-2.5">
            {WEIGHTS.map((w) => {
              const active = selectedWeight === w;
              return (
                <button
                  key={w}
                  type="button"
                  onClick={() => setSelectedWeight(w)}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border text-[11px] font-bold transition-all ${
                    active
                      ? "border-white bg-white text-ink shadow-md scale-105"
                      : "border-white/30 bg-white/15 text-white backdrop-blur hover:bg-white/25"
                  }`}
                >
                  {w}
                </button>
              );
            })}
          </div>

          {/* Scène animée contenant les 5 pots positionnés dynamiquement */}
          <div className="relative flex h-[430px] w-full max-w-[640px] items-center justify-center">
            {FLAVORS.map((flavorItem, i) => {
              const offset = (i - index + n) % n;
              const slotStyle = getPotSlotStyle(offset, n);
              return (
                <div
                  key={flavorItem.key}
                  onClick={() => {
                    if (offset === 1 || offset === 2) {
                      setIndex(i);
                      resetTimer();
                    }
                  }}
                  className={`absolute flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    offset === 1 || offset === 2 ? "cursor-pointer" : ""
                  }`}
                  style={{
                    ...slotStyle,
                    transformOrigin: "50% 85%",
                  }}
                >
                  <IceCreamPot flavor={flavorItem.key} size="lg" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Vague crème en bas du Hero */}
      <div className="absolute bottom-0 left-0 w-full z-30 pointer-events-none">
        <Wave fill="var(--color-cream)" height={170} />
      </div>

      {/* Barre inférieure par-dessus la vague crème (Avis à gauche, Flèches au centre, Réseaux à droite) */}
      <div className="relative z-40 mx-auto flex w-full max-w-7xl items-center justify-between px-6 pb-5">
        {/* Badge Avis clients en bas à gauche */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="flex -space-x-2.5">
            {["AD", "KE", "YA"].map((initials, idx) => (
              <span
                key={initials}
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-cream bg-brown-dark text-[11px] font-bold text-white shadow-sm"
                style={{ zIndex: 3 - idx }}
              >
                {initials}
              </span>
            ))}
          </div>
          <div className="leading-tight">
            <p className="text-xs font-extrabold text-ink">+2 500 Clients</p>
            <p className="text-[11px] font-medium text-brown-dark/80">
              Satisfaits à Cotonou
            </p>
          </div>
        </div>

        {/* Flèches Précédent / Suivant au centre */}
        <div className="mx-auto sm:mx-0 flex items-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Saveur précédente"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow-md transition-transform hover:scale-110 active:scale-95"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Saveur suivante"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow-md transition-transform hover:scale-110 active:scale-95"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M5 12h14" />
              <path d="M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Icônes Réseaux sociaux (WhatsApp, Instagram, TikTok uniquement) */}
        <div className="flex items-center gap-2.5">
          {SOCIALS.map((s) => {
            const IconComp = s.Icon;
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white shadow-sm transition-transform hover:scale-110 hover:bg-brown-dark"
              >
                <IconComp className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const testimonials = [
  {
    name: "Ada",
    role: "Étudiante, Cotonou",
    text: "La glace bissap–fraise est incroyable, livraison rapide !",
    initials: "AD",
    finalRot: -3,
  },
  {
    name: "Kémi",
    role: "Commerçante, Calavi",
    text: "Je commande en gros pour ma boutique, mes clients adorent.",
    initials: "KE",
    finalRot: -1,
  },
  {
    name: "Yaya",
    role: "Papa, Porto-Novo",
    text: "Mes enfants réclament la coco–vanille tous les week-ends.",
    initials: "YA",
    finalRot: 3,
  },
];

export default function Testimonials() {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const headerRef = useRef(null);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTriggered) {
            setHasTriggered(true);
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.25,
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasTriggered]);

  useEffect(() => {
    if (!hasTriggered) return;

    // Animation douce du titre
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 35 },
        { opacity: 1, y: 0, duration: 1.4, ease: "power3.out" }
      );
    }

    // Animation en arc de demi-cercle (180 degrés) quittant la droite
    // pour venir s'aligner à leur position finale
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const progress = { t: 0 };
      const startX = 520 + i * 90; // part de la droite
      const arcRadiusY = 175 + i * 25; // hauteur du demi-cercle (180°)
      const finalRot = testimonials[i].finalRot;

      gsap.set(card, {
        opacity: 0,
        x: startX,
        y: 0,
        rotation: 180,
        scale: 0.82,
      });

      gsap.to(progress, {
        t: 1,
        duration: 2.1, // douce et un peu lente pour bien voir la trajectoire en demi-cercle
        delay: 0.25 + i * 0.32,
        ease: "power2.out",
        onUpdate: () => {
          const p = progress.t;
          // Angle qui parcourt 180° (de PI à 0 radians)
          const angle = (1 - p) * Math.PI;
          // X glisse de la droite (startX) jusqu'à 0 (alignement final)
          const x = (1 - p) * startX;
          // Y décrit une arche de demi-cercle (sin(angle) vaut 0 au départ à droite, culmine à 90°, et revient à 0 à l'arrivée)
          const y = -Math.sin(angle) * arcRadiusY;
          // Rotation de 180° vers l'inclinaison finale de la carte
          const rot = (1 - p) * 180 + p * finalRot;
          const sc = 0.82 + 0.18 * p;
          const op = Math.min(1, p * 2.2);

          gsap.set(card, {
            x,
            y,
            rotation: rot,
            scale: sc,
            opacity: op,
          });
        },
      });
    });
  }, [hasTriggered]);

  return (
    <section
      id="testimonials"
      className="relative bg-cream py-28 px-6 md:py-40 overflow-hidden"
      ref={containerRef}
    >
      <div className="mx-auto max-w-5xl text-center">
        <div ref={headerRef} className="opacity-0">
          <h2 className="text-[44px] font-display font-bold text-brown-dark leading-[1.05] md:text-[56px]">
            Ils ne s&rsquo;en lassent pas
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-lg font-medium text-brown-dark/80 leading-relaxed">
            Découvrez ce que nos clients disent de leurs glaces préférées.
          </p>

          <div className="mt-14 flex items-center justify-center gap-6 flex-wrap">
            <span className="text-4xl text-green animate-wiggle">✦</span>
            <span
              className="text-4xl text-green/50 animate-wiggle"
              style={{ animationDelay: "0.8s" }}
            >
              ∼
            </span>
            <span
              className="text-4xl text-green animate-wiggle"
              style={{ animationDelay: "1.6s" }}
            >
              ✦
            </span>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap justify-center gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <article
              key={t.name}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              style={{ opacity: 0 }}
              className="relative w-72 rounded-2xl bg-white p-8 text-left shadow-2xl shadow-green-dark/15 border border-green/20 will-change-transform"
            >
              <div className="absolute -top-4 left-4 text-4xl text-green-light opacity-60">
                “
              </div>
              <p className="text-lg font-medium text-ink leading-relaxed mb-6">
                {t.text}
              </p>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-light text-green-dark font-bold text-lg">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">{t.name}</p>
                  <p className="text-xs font-medium text-green-dark italic">
                    {t.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

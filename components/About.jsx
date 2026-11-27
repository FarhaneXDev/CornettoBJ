"use client";

import { useEffect, useRef, useState } from "react";

export default function About() {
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
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-cream pt-16 pb-12 px-5 sm:pt-24 sm:pb-16 sm:px-6 md:pt-32 md:pb-24 overflow-hidden"
    >
      <div className="mx-auto max-w-4xl text-center">
        {/* Titre principal traduit en français sans mention d'été */}
        <h2
          className={`text-sticker text-[28px] sm:text-[38px] font-display font-bold leading-[1.15] text-brown-dark md:text-[54px] transition-all duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible
              ? "opacity-100 translate-y-0 scale-100 blur-0"
              : "opacity-0 translate-y-10 scale-95 blur-xs"
          }`}
        >
          Nous croyons qu&rsquo;il faut capturer la joie et la fraîcheur de nos
          tropiques dans chaque boule.
        </h2>

        <p
          className={`mt-5 sm:mt-8 max-w-2xl mx-auto text-base sm:text-lg md:text-xl font-medium text-brown-dark/90 leading-relaxed transition-all duration-[1600ms] delay-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          Nos glaces sont préparées avec les meilleurs ingrédients et de vrais
          fruits frais du Bénin.
        </p>

        {/* Boules de glace décoratives floutées autour du texte */}
        <div className="relative mt-10 sm:mt-16 flex justify-center gap-4 md:mt-20">
          {[
            { c: "#F7F1E3", t: -40, s: 22 },
            { c: "#E3F2DC", t: 20, s: 18 },
            { c: "#FAD3CC", t: -10, s: 20 },
            { c: "#C79A7D", t: 30, s: 16 },
            { c: "#F5D9C2", t: -25, s: 14 },
          ].map((b, i) => (
            <div
              key={i}
              className="absolute rounded-full blur-2xl opacity-70 animate-float"
              style={{
                background: b.c,
                width: `${b.s}px`,
                height: `${b.s}px`,
                top: `calc(50% + ${b.t}px)`,
                left: `${10 + i * 18}%`,
                animationDelay: `${i * 0.8}s`,
              }}
            />
          ))}
        </div>

        <div
          className={`mx-auto mt-8 sm:mt-10 h-1.5 rounded-full bg-brown/40 transition-all duration-[1600ms] delay-500 ease-out ${
            isVisible ? "w-28 sm:w-32 opacity-100" : "w-0 opacity-0"
          }`}
        />
      </div>
    </section>
  );
}

/**
 * Pot de glace Cornetto — Image WebP Lossless (100% qualité originale, 2x plus rapide)
 * avec chargement prioritaire (eager + sync decoding) pour un affichage instantané.
 */
const FLAVOR_META = {
  vanille: {
    webp: "/pots/vanille.webp",
    png: "/pots/vanille.png",
    alt: "Pot de glace Coco–vanille",
  },
  cookies: {
    webp: "/pots/cookies.webp",
    png: "/pots/cookies.png",
    alt: "Pot de glace Cacao–chocolat",
  },
  menthe: {
    webp: "/pots/menthe.webp",
    png: "/pots/menthe.png",
    alt: "Pot de glace Citron vert–menthe",
  },
  fraise: {
    webp: "/pots/fraise.webp",
    png: "/pots/fraise.png",
    alt: "Pot de glace Bissap–fraise",
  },
  pomme: {
    webp: "/pots/pomme.webp",
    png: "/pots/pomme.png",
    alt: "Pot de glace Mangue–gingembre",
  },
};

const SIZES = {
  sm: "w-24 sm:w-28 md:w-36",
  md: "w-36 sm:w-44 md:w-56",
  lg: "w-48 sm:w-64 md:w-76 lg:w-[330px]",
  card: "w-36 sm:w-40",
};

export default function IceCreamPot({
  flavor = "vanille",
  size = "md",
  priority = false,
  className = "",
  style,
}) {
  const f = FLAVOR_META[flavor] ?? FLAVOR_META.vanille;
  const sizeClass = SIZES[size] ?? SIZES.md;

  return (
    <div
      className={`relative select-none pointer-events-none ${sizeClass} ${className}`}
      style={style}
    >
      <picture>
        <source srcSet={f.webp} type="image/webp" />
        <img
          src={f.png}
          alt={f.alt}
          width={388}
          height={745}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : "auto"}
          draggable={false}
          className="w-full h-auto block drop-shadow-[0_20px_30px_rgba(0,0,0,0.28)]"
        />
      </picture>
    </div>
  );
}

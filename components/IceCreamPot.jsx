/**
 * Pot de glace Cornetto — Image PNG détourée haute qualité (sans fond blanc).
 */
const FLAVOR_META = {
  vanille: { src: "/pots/vanille.png", alt: "Pot de glace Coco–vanille" },
  cookies: { src: "/pots/cookies.png", alt: "Pot de glace Cacao–chocolat" },
  menthe:  { src: "/pots/menthe.png",  alt: "Pot de glace Citron vert–menthe" },
  fraise:  { src: "/pots/fraise.png",  alt: "Pot de glace Bissap–fraise" },
  pomme:   { src: "/pots/pomme.png",   alt: "Pot de glace Mangue–gingembre" },
};

const SIZES = {
  sm: "w-28 md:w-36",
  md: "w-44 md:w-56",
  lg: "w-64 md:w-80 lg:w-[340px]",
  card: "w-36 md:w-40",
};

export default function IceCreamPot({
  flavor = "vanille",
  size = "md",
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
      <img
        src={f.src}
        alt={f.alt}
        draggable={false}
        className="w-full h-auto block drop-shadow-[0_24px_35px_rgba(0,0,0,0.28)]"
      />
    </div>
  );
}

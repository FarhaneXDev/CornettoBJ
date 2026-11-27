/**
 * Pot de glace Cornetto — 100% CSS/SVG, sans image.
 * Chaque variante a sa propre couleur de "scoop".
 */
const flavors = {
  vanilla: { base: "#f5e3c8", scoop: "#fdf0d8", chip: "#e6cf9f", label: "Swedish Vanilj" },
  choco: { base: "#5c3a2e", scoop: "#6b4437", chip: "#4a2e24", label: "Choco Brownie" },
  strawberry: { base: "#c9684e", scoop: "#e07a5f", chip: "#b8553d", label: "Strawberry Dream" },
  mint: { base: "#7fb98f", scoop: "#93cba2", chip: "#6da87d", label: "Mint Choco" },
  blue: { base: "#68a4d4", scoop: "#7fb3dd", chip: "#548fbf", label: "Blueberry Sorbet" },
};

export default function IceCreamCup({
  flavor = "vanilla",
  size = "md",
  className = "",
}) {
  const f = flavors[flavor] ?? flavors.vanilla;

  const sizes = {
    sm: { width: "w-16", height: "h-24", text: "text-[7px]" },
    md: { width: "w-24", height: "h-36", text: "text-[9px]" },
    lg: { width: "w-32", height: "h-48", text: "text-[11px]" },
  }[size];

  return (
    <div
      className={`relative flex flex-col items-center ${sizes.width} ${className}`}
    >
      {/* Scoop */}
      <div
        className="relative z-10 -mb-6 h-1/2 w-[88%] rounded-[50%]"
        style={{ background: f.scoop }}
      >
        <div
          className="absolute inset-0 rounded-[50%] opacity-40"
          style={{
            background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,.8), transparent 55%)`,
          }}
        />
        <div
          className="absolute -bottom-2 left-1/2 h-4 w-[120%] -translate-x-1/2 rounded-[50%]"
          style={{ background: f.chip }}
        />
        {/* Chips */}
        <span className="absolute left-4 top-4 h-2 w-2 rounded-full bg-white/60" />
        <span className="absolute right-5 top-8 h-2 w-2 rounded-full bg-white/40" />
        <span className="absolute left-8 top-10 h-1.5 w-1.5 rounded-full bg-white/50" />
      </div>

      {/* Cup */}
      <div
        className="relative z-0 flex h-1/2 w-full flex-col items-center justify-start overflow-hidden rounded-b-[1.2rem] rounded-t-md pt-4 shadow-lg"
        style={{
          background: `linear-gradient(160deg, ${f.base}, ${f.chip})`,
        }}
      >
        {/* Label */}
        <div className="flex flex-col items-center rounded-full bg-white/90 px-3 py-1.5 shadow-sm">
          <span className={`font-bold uppercase tracking-wide text-ink ${sizes.text}`}>
            NICK&apos;S
          </span>
          <span className={`text-[8px] font-medium text-ink/60 ${sizes.text}`}>
            {f.label}
          </span>
        </div>
      </div>
    </div>
  );
}

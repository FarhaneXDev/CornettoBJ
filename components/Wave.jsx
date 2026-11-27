export default function Wave({
  fill = "var(--color-cream)",
  flip = false,
  className = "",
  height = 120,
}) {
  // Une "coulée" de glace est faite de courbes en U de profondeurs différentes
  // On définit des points de passage pour créer cet effet de "gouttes"
  const d = flip 
    ? "M0,0 L1440,0 L1440,20 C1300,80 1200,10 1100,50 C1000,90 900,120 800,40 C700,-10 600,100 500,60 C400,20 300,110 150,40 C50,0 0,60 0,20 Z"
    : "M0,120 L1440,120 L1440,100 C1300,40 1200,110 1100,70 C1000,30 900,0 800,80 C700,130 600,20 500,60 C400,100 300,10 150,80 C50,120 0,60 0,100 Z";

  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full ${className}`}
      style={{ height: `${height}px` }}
    >
      <path d={d} fill={fill} />
    </svg>
  );
}

import "./globals.css";

export const metadata = {
  title: "Cornetto — Le bonheur à chaque cuillère",
  description:
    "Glaces artisanales aux fruits du Bénin, préparées chaque jour à Cotonou.",
};

const POT_PRELOADS = [
  "/pots/vanille.webp",
  "/pots/cookies.webp",
  "/pots/menthe.webp",
  "/pots/fraise.webp",
  "/pots/pomme.webp",
];

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Outfit:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Préchargement haute priorité des 5 pots WebP lossless dès l'ouverture du document */}
        {POT_PRELOADS.map((href, idx) => (
          <link
            key={href}
            rel="preload"
            as="image"
            href={href}
            type="image/webp"
            fetchPriority={idx < 3 ? "high" : "low"}
          />
        ))}
      </head>
      <body className="antialiased selection:bg-green selection:text-white">
        <a
          href="#main-content"
          className="skip-link sr-only focus:not:sr-only"
        >
          Passer au contenu
        </a>
        {children}
      </body>
    </html>
  );
}

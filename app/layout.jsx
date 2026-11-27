import "./globals.css";

export const metadata = {
  title: "Cornetto — Le bonheur à chaque cuillère",
  description: "Glaces artisanales aux fruits du Bénin, préparées chaque jour à Cotonou.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased selection:bg-green selection:text-white">
        <a href="#main-content" className="skip-link sr-only focus:not:sr-only">
          Passer au contenu
        </a>
        {children}
      </body>
    </html>
  );
}

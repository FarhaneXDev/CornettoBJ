import Wave from "./Wave";

export default function Footer() {
  return (
    <footer id="footer" className="relative bg-green-dark py-20 px-6 overflow-hidden">
      {/* Vague verte en haut du footer (§4.6) */}
      <div className="absolute top-0 left-0 w-full">
        <Wave fill="var(--color-green-dark)" height={160} />
      </div>

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="mb-12 flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          {/* Logo blanc gros */}
          <div className="flex flex-col items-center md:items-start">
            <span className="text-[48px] font-display font-bold text-white drop-shadow-lg">Cornetto</span>
            <p className="mt-2 text-sm font-medium text-white/60 text-center md:text-left">
              Glaces artisanales du Bénin
            </p>
          </div>

          {/* 4 colonnes (§4.6) */}
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-sm font-medium text-white/80">
            <div>
              <p className="text-white font-bold mb-4">Adresse</p>
              <p className="leading-relaxed">Rue des Glaces, Cotonou, Bénin</p>
              <p className="leading-relaxed">01 BP 1234, Cotonou</p>
            </div>
            <div>
              <p className="text-white font-bold mb-4">Horaires</p>
              <p className="leading-relaxed">Lun – Sam : 10h – 20h</p>
              <p className="leading-relaxed">Dimanche : 14h – 19h</p>
            </div>
            <div>
              <p className="text-white font-bold mb-4">Liens rapides</p>
              <p className="leading-relaxed"><a href="#flavors" className="hover:text-white">Nos saveurs</a></p>
              <p className="leading-relaxed"><a href="https://wa.me/22900000000?text=Bonjour%20Cornetto" target="_blank" rel="noopener noreferrer" className="hover:text-white">Commander</a></p>
              <p className="leading-relaxed"><a href="#contact" className="hover:text-white">Livraison</a></p>
            </div>
            <div>
              <p className="text-white font-bold mb-4">Réseaux</p>
              <p className="leading-relaxed"><a href="https://wa.me/22900000000?text=Bonjour%20Cornetto" target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a></p>
              <p className="leading-relaxed"><a href="#" className="hover:text-white">Instagram</a></p>
              <p className="leading-relaxed"><a href="#" className="hover:text-white">TikTok</a></p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <p className="text-xs font-medium text-white/50">
            © 2026 Cornetto. Tous droits réservés.
          </p>
          <p className="text-sm font-medium text-white/50">
            Le bonheur au bout de la langue !
          </p>
        </div>
      </div>
    </footer>
  );
}

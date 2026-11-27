import IceCreamCup from "./IceCreamCup";
import Wave from "./Wave";

const products = [
  { flavor: "blue", name: "Swedish Blueberry", price: "$12.00" },
  { flavor: "mint", name: "Mint Choco Delight", price: "$14.00" },
  { flavor: "strawberry", name: "Strawberry Dream", price: "$10.00" },
  { flavor: "choco", name: "Choco Brownie Bliss", price: "$12.00" },
];

export default function ProductsSection() {
  return (
    <section id="flavors" className="relative bg-peach pb-20">
      <div className="mx-auto max-w-7xl px-6 pt-20">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">
            Explore Our
            <br />
            Delicious Taste
          </h2>
          <p className="max-w-sm text-sm font-medium text-white/80">
            Indulge in a world of flavors crafted to delight your taste buds.
            From classic vanilla to exotic fruits, there is a scoop for everyone.
          </p>
        </div>

        {/* Grille de cartes */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <article
              key={p.name}
              className="group flex flex-col items-center rounded-[1.75rem] bg-white p-6 pb-5 shadow-xl shadow-ink/10 transition-transform duration-300 hover:-translate-y-2"
            >
              <div className="mb-4 mt-2 flex h-36 items-center justify-center">
                <IceCreamCup flavor={p.flavor} size="md" />
              </div>
              <p className="text-2xl font-bold text-ink">{p.price}</p>
              <p className="mt-1 text-sm font-medium text-ink/60">{p.name}</p>
              <button
                type="button"
                className="mt-5 w-full rounded-full bg-ink py-3 text-sm font-semibold text-white transition-transform group-hover:scale-[1.02]"
              >
                BUY NOW
              </button>
            </article>
          ))}
        </div>

        {/* Flèches de carrousel */}
        <div className="mt-10 flex justify-center gap-3">
          <button
            type="button"
            aria-label="Previous"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow transition-transform hover:scale-105"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow transition-transform hover:scale-105"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <Wave fill="var(--color-cream)" />
    </section>
  );
}

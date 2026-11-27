import Wave from "./Wave";

export default function StorySection() {
  return (
    <section id="about" className="relative bg-cream">
      <div className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
        {/* Mini icônes flottantes */}
        <div className="pointer-events-none absolute inset-x-0 top-10 mx-auto flex max-w-4xl justify-between px-6 text-2xl opacity-20">
          <span>🍦</span>
          <span>🍓</span>
          <span>🍫</span>
        </div>

        <p className="text-xl font-semibold leading-relaxed text-choco md:text-3xl">
          We believe in capturing the joy of summer in every scoop. Our ice
          creams are made with the finest ingredients and real fruits.
        </p>

        <div className="mx-auto mt-8 h-1 w-24 rounded-full bg-peach/40" />
      </div>

      <Wave fill="var(--color-peach)" flip />
    </section>
  );
}

import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Flavors from "../components/Flavors";
import FAQ from "../components/FAQ";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="relative overflow-hidden">
      <Header />
      <Hero />
      <About />
      <Flavors />
      <FAQ />
      <Testimonials />
      <Footer />
    </main>
  );
}

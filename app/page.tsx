import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Products from "@/components/products";
import Benefits from "@/components/benefits";
import About from "@/components/about";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import FloatingWhatsapp from "@/components/floatingWhatsapp";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Products />
      <Benefits />
      <About />
      <Contact />
      <Footer />
      <FloatingWhatsapp />
    </main>
  );
}

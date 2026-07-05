import { About } from "@/components/About";
import { ContactCTA } from "@/components/ContactCTA";
import { FeaturedServices } from "@/components/FeaturedServices";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <FeaturedServices />
        <About />
        <Gallery />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}

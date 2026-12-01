import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import Process from "@/components/Process";
import Transformations from "@/components/Transformations";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>

      {/* NAVIGATION */}

      <Navbar />

      {/* FOUR IMAGE HERO CAROUSEL */}

      <Hero />

      {/* INTRODUCTION SECTION */}

      <Introduction />

      {/* PROCESS SECTION */}

      <Process />

      {/* PROCESS SECTION */}

      <Transformations />
      <ContactSection />
      <Footer />
      
    </main>
  );
}
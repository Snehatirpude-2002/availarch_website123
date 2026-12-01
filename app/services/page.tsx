import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import ServicesHero from "@/components/services/ServicesHero";
import ServicesOverview from "@/components/services/ServicesOverview";
import ServiceDetails from "@/components/services/ServiceDetails";

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main>
        <ServicesHero />

        <ServicesOverview />

        <ServiceDetails />
      </main>

      <Footer />
    </>
  );
}
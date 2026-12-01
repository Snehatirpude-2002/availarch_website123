import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ContactForm from "../../components/ContactForm";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E8]">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="bg-[#44352B] px-6 pb-6 pt-24 text-center text-[#F5F0E8] md:pb-8 md:pt-28">

        <h1 className="font-heading text-3xl leading-tight md:text-4xl">
          Let's design your space
        </h1>

        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-white/70 md:text-base">
          Tell us about your project and we will get back to you
          to discuss your ideas and requirements.
        </p>

      </section>

      {/* CONTACT FORM */}
      <ContactForm />

      {/* FOOTER */}
      <Footer />

    </main>
  );
}
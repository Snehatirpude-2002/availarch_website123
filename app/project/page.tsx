import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import ProjectHero from "@/components/project/ProjectHero";
import FeaturedProject from "@/components/project/FeaturedProject";
import ProjectGallery from "@/components/project/ProjectGallery";


export default function ProjectPage() {
  return (
    <>
      <Navbar />

      <main>
        <ProjectHero />
        <FeaturedProject />
        <ProjectGallery />
      </main>

      <Footer />
    </>
  );
}
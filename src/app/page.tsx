import AboutSection from "../components/AboutSection";
import ProjectsSection from "../components/ProjectsSection";
import ContactSection from "../components/ContactSection";

import HeroSection from "../components/HeroSection";

export default function Home() {

  return (
    <main className="flex flex-col min-h-screen w-full bg-background">
      {/* Hero Section stands out at the top, but doesn't overwhelm */}
      <HeroSection />
      {/* Placeholder for next sections: About, Projects, Contact */}
      <section className="container mx-auto px-4 py-16 max-w-4xl flex flex-col gap-16">
        {/* About Section */}
        <AboutSection lang="en" />
        {/* Projects Section */}
        <ProjectsSection lang="en" />
        {/* Contact Section */}
        <ContactSection lang="en" />
      </section>
    </main>
  );
}

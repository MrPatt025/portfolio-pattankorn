import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import ClientSections from "./sections.client";

export default function Home() {
  return (
    <>
      {/* ARIA live region for accessibility announcements */}
      <div aria-live="polite" aria-atomic="true" id="aria-live-region" className="sr-only" />
      <main id="main-content" tabIndex={-1} className="flex flex-col min-h-screen w-full bg-background">
        <ClientSections />
        <section className="container mx-auto px-4 py-16 max-w-4xl flex flex-col gap-16">
          {/* About Section */}
          <AboutSection lang="en" />
          {/* Projects Section */}
          {/* (moved to ClientSections for dynamic import) */}
          {/* Contact Section */}
          <ContactSection lang="en" />
        </section>
      </main>
    </>
  );
}

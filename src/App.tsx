import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeatureBridge } from "@/components/FeatureBridge";
import { Bio } from "@/components/Bio";
import { Experience } from "@/components/Experience";
import { Certifications } from "@/components/Certifications";
import { Education } from "@/components/Education";
import { Skills } from "@/components/Skills";
import { TechStack } from "@/components/TechStack";
import { Closing, Contact } from "@/components/Contact";
import { profile } from "@/data/profile";

function Footer() {
  return (
    <footer className="border-t border-border px-4 py-8 text-center text-sm text-muted-foreground">
      <p>
        © {new Date().getFullYear()} {profile.name}. Built with React & Aceternity UI.
      </p>
    </footer>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <FeatureBridge />
        <Bio />
        <Experience />
        <Certifications />
        <Education />
        <Skills />
        <TechStack />
        <Closing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

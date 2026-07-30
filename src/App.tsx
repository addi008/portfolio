import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactForm } from "@/components/sections/ContactForm";
import { useThemeStore } from "@/store/useThemeStore";

export default function App() {
  const { theme } = useThemeStore();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <TrustStrip />
        <ProjectsSection />
        <AboutSection />
        <ContactForm />
      </main>

      <Footer />

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#0e1016",
            color: "#eef0f4",
            border: "1px solid rgba(255,255,255,0.08)",
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.9rem",
          },
        }}
      />
    </>
  );
}

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Education from "@/components/sections/Education";
import About from "@/components/About";
import TechStack from "@/components/sections/TechStack";
import Projects from "@/components/Projects";
import GitHubStats from "@/components/sections/GitHubStats";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/effects/CursorGlow";
import ScrollProgress from "@/components/effects/ScrollProgress";
import BackToTop from "@/components/ui/BackToTop";

export default function Home() {
  return (
    <>
     <CursorGlow />
      <ScrollProgress />

      <Navbar />

      <main>
        <Hero />
        <Education />
        <About />
        <TechStack />
        <Projects />
        <GitHubStats />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      <BackToTop />
    </>
  );
}
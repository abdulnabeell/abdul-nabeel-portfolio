import About from "@/components/About";
import BackToTop from "@/components/BackToTop";
import Contact from "@/components/Contact";
import CoverPanel from "@/components/CoverPanel";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HoldBack from "@/components/HoldBack";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import ScrollProgress from "@/components/ScrollProgress";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <HoldBack>
          <Education />
        </HoldBack>
        <CoverPanel>
          <Contact />
        </CoverPanel>
      </main>
      <Footer />
      <BackToTop />
      <ScrollProgress />
    </>
  );
}

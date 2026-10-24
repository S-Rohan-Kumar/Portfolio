import ScrollProgress from "../components/ScrollProgress";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TechStack from "../components/TechStack";
import Projects from "../components/Projects";
import Education from "../components/Education";
import Contact from "../components/Contact";
import NavigationDock from "../components/NavigationDock";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-foreground selection:bg-white/20 selection:text-white">
      <ScrollProgress />
      <Navbar />
      <main id="about">
        <Hero />
        <TechStack />
        <Projects />
        <Education />
        <Contact />
      </main>
      <NavigationDock />
    </div>
  );
};

export default Index;

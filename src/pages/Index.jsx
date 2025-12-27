import Hero from "../components/Hero";
import TechStack from "../components/TechStack";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import NavigationDock from "../components/NavigationDock";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <TechStack />
      <Projects />
      <Contact />
      <NavigationDock />
    </div>
  );
};

export default Index;

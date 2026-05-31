import { useEffect } from "react";
import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import Skills from "./Skills";
import Contact from "./Contact";
import "./App.css";

const sectionIds = ["home", "projects", "skills", "about", "contact"];

function App() {
  useEffect(() => {
    const scrollToRoute = () => {
      const hashRoute = window.location.hash.replace("#", "");
      const pathRoute = window.location.pathname.replace("/", "");
      const route = hashRoute || pathRoute || "home";

      if (!sectionIds.includes(route)) {
        return;
      }

      document.getElementById(route)?.scrollIntoView({ behavior: "smooth" });
    };

    window.setTimeout(scrollToRoute, 80);
    window.addEventListener("hashchange", scrollToRoute);

    return () => window.removeEventListener("hashchange", scrollToRoute);
  }, []);

  return (
    <main className="portfolio-shell">
      <Home />
      <Projects />
      <Skills />
      <About />
      <Contact />
    </main>
  );
}

export default App;

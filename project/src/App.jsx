import "./App.css";
import Navbar from "./navbar";
import Hero from "./hero";
import About from "./about";
import Skills from "./skills";
import Projects from "./projects";
import Contact from "./contact";
import Footer from "./footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
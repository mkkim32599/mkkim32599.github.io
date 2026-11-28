import About from "./components/About";
import Contact from "./components/Contact";
import Figures from "./components/Figures";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Nav from "./components/Nav";
import Pipeline from "./components/Pipeline";
import Publications from "./components/Publications";
import Research from "./components/Research";
import Statement from "./components/Statement";
import Toolkit from "./components/Toolkit";

export default function App() {
  return (
    <>
      <a
        href="#research"
        className="fixed left-4 top-4 z-50 -translate-y-24 rounded-full bg-brand px-5 py-3 font-semibold text-white focus:translate-y-0"
      >
        Skip to content
      </a>

      <Nav />

      <main>
        <Hero />
        <Statement />
        <About />
        <Research />
        <Figures />
        <Pipeline />
        <Journey />
        <Toolkit />
        <Publications />
        <Contact />
      </main>
    </>
  );
}

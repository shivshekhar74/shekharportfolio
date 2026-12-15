import { Navbar, Footer } from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import { Background, Process } from "./components/sections/Background";
import Projects from "./components/sections/Projects";
import { Contact } from "./components/sections/Contact";
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Background />
        <Projects />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

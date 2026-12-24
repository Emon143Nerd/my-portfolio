import Scene from "@/components/Scene";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Replay from "@/components/Replay";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Scene />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Replay />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </>
  );
}

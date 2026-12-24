import Scene from "@/components/Scene";
import Icons3D from "@/components/Icons3D";
import Lights from "@/components/Lights";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Replay from "@/components/Replay";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Lights />
      <Scene />
      <Nav />
      <main>
        <Hero />
        <Skills />
        <Replay />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Icons3D />
    </>
  );
}

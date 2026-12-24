import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="about" data-shape="field" data-tone="#130a4a">
      <div className="wrap about-grid">
        <Image src="/emon.jpeg" alt="Emon Bepari" width={640} height={640} sizes="(max-width: 900px) 60vw, 340px" className="portrait" />
        <div>
          <h2>I started with an Arduino and ended up building AI agents.</h2>
          <p>
            In 2023 my team won the university electronics show with a shuttle service that ran on a single Arduino Uno. Since
            then I have put a camera and a voice on a wheelchair, trained a model that finds fractures in X-rays, and built an AI
            receptionist that books appointments without ever being trusted to decide anything on its own.
          </p>
          <p>
            I now work as a software engineer at Millennium Information Solution Ltd. (MISL). Outside work I keep building AI
            automation, and I make 3D games with agentic AI assistance.
          </p>
        </div>
      </div>
    </section>
  );
}

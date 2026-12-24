import Image from "next/image";
import { jobs, schooling } from "@/data/profile";
import Tilt from "./Tilt";

export default function Experience() {
  return (
    <section id="experience" className="experience" data-shape="field" data-tone="#2a0a5c">
      <div className="wrap">
        <h2>Experience</h2>
        <ol className="jobs">
          {jobs.map((j) => (
            <li key={j.role} className={j.current ? "now" : undefined}>
              <p className="when">{j.period}</p>
              <div>
                <h3>{j.role}</h3>
                <p className="what">{j.org}</p>
                {j.text && <p>{j.text}</p>}
                {j.link && <p className="links"><a href={j.link} target="_blank" rel="noopener">Lab repository</a></p>}
              </div>
            </li>
          ))}
        </ol>

        <h2>Awards</h2>
        <div className="awards">
          <figure className="big">
            <Tilt><Image src="/award-electronics-2023.webp" alt="Emon and four teammates holding trophies in front of the CSE Project Show screen" width={1051} height={711} sizes="(max-width: 900px) 92vw, 640px" /></Tilt>
            <figcaption>
              <h3>Champion, Electronics Lab</h3>
              <p>CSE Project Show, summer 2023. An automated shuttle service that ran entirely on one Arduino Uno.</p>
            </figcaption>
          </figure>
          <figure>
            <Tilt><Image src="/award-microprocessors-2024.webp" alt="The PhysioSmart team receiving their award on stage with university faculty" width={822} height={570} sizes="(max-width: 900px) 92vw, 460px" /></Tilt>
            <figcaption>
              <h3>First runner-up, Microprocessors Lab</h3>
              <p>Project Show, October 2024. PhysioSmart, the smart wheelchair with medicine detection.</p>
            </figcaption>
          </figure>
        </div>

        <h2>Education</h2>
        <ul className="school">
          {schooling.map((s) => (
            <li key={s.what}>
              <h3>{s.what}</h3>
              <p>{s.where}, {s.when}</p>
              <b>{s.grade}</b>
            </li>
          ))}
        </ul>
        <p className="quiet">Merit scholarship at UIU: full tuition waiver in most trimesters and half in the rest.</p>
      </div>
    </section>
  );
}

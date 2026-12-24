import Image from "next/image";
import { jobs, schooling } from "@/data/profile";
import { Icon3D } from "./Icons3D";

const awards = [
  { src: "/award-electronics-2023.webp", w: 1051, h: 711, alt: "Emon and four teammates holding trophies in front of the CSE Project Show screen", title: "Champion, Electronics Lab", text: "CSE Project Show, summer 2023. An automated shuttle service that ran entirely on one Arduino Uno." },
  { src: "/award-microprocessors-2024.webp", w: 822, h: 570, alt: "The PhysioSmart team receiving their award on stage with university faculty", title: "First runner-up, Microprocessors Lab", text: "Project Show, October 2024. PhysioSmart, the smart wheelchair." },
];

export default function Experience() {
  return (
    <section id="experience" className="experience" data-shape="field" data-tone="#0e0e3a">
      <div className="wrap">
        <h2>Experience and education</h2>
        <div className="bento lit">
          <div className="card jobs">
            <ol>
              {jobs.map((j) => (
                <li key={j.role}>
                  <p className="when">{j.period}</p>
                  <h3>{j.role}</h3>
                  <p className="soft">{j.org}</p>
                  <p>{j.text}{j.link && <> <a className="inline" href={j.link} target="_blank" rel="noopener">See the lab repository</a></>}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="card school">
            <ul>
              {schooling.map((s) => (
                <li key={s.what}>
                  <div><h3>{s.what}</h3><p className="soft">{s.where}</p></div>
                  <p className="grade"><b>{s.grade}</b> {s.of}</p>
                </li>
              ))}
            </ul>
            <p className="soft">Merit scholarship at UIU: full tuition waiver in most trimesters and half in the rest.</p>
          </div>
          {awards.map((a) => (
            <figure key={a.src} className="card award half">
              <Image src={a.src} alt={a.alt} width={a.w} height={a.h} sizes="(max-width: 999px) 92vw, 580px" />
              <figcaption>
                <Icon3D name="trophy" />
                <div><h3>{a.title}</h3><p>{a.text}</p></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

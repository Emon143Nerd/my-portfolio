import Image from "next/image";
import { profile } from "@/data/profile";
import CvMenu from "./CvMenu";
import { Icon3D } from "./Icons3D";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="hero lit" data-shape="orbit" data-tone="#060a1f">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1>Emon Bepari</h1>
          <p className="hero-line">I build AI that understands people, and the software that decides what it is allowed to do.</p>
          <p className="soft">
            Software engineer in Dhaka. I started with an award-winning Arduino project, trained a model that finds fractures in
            X-rays, and now build AI agents, full-stack products, IoT devices and 3D games.
          </p>
          <div className="row">
            <a href="#projects" className="btn btn-fill">See my projects</a>
            <CvMenu />
            <span className="social">
              <a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub"><GitHubIcon /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedInIcon /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
            </span>
          </div>
        </div>
        <div className="hero-stage" data-stage>
          <div className="card photo">
            <Image src="/emon.jpeg" alt="Emon Bepari" width={720} height={720} preload sizes="(max-width: 999px) 60vw, 340px" />
          </div>
          <Icon3D name="agent" className="sat s1" />
          <Icon3D name="code" className="sat s2" />
          <Icon3D name="chip" className="sat s3" />
          <Icon3D name="pad" className="sat s4" />
          <Icon3D name="cap" className="sat s5" />
        </div>
      </div>
    </section>
  );
}

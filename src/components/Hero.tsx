import { profile } from "@/data/profile";
import CvMenu from "./CvMenu";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="hero" data-shape="network" data-tone="#0f0838">
      <div className="wrap">
        <h1>Emon<br />Bepari</h1>
        <p className="hero-line">I build AI that understands people, and the software that decides what it is allowed to do.</p>
        <p className="hero-role">Software engineer in Dhaka, Bangladesh</p>
        <div className="row">
          <a href="#projects" className="btn btn-fill">See my projects</a>
          <CvMenu />
        </div>
        <div className="row social">
          <a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub"><GitHubIcon /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
        </div>
      </div>
    </section>
  );
}

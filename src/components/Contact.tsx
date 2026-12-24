import { profile } from "@/data/profile";
import CvMenu from "./CvMenu";
import { GitHubIcon, LinkedInIcon, PhoneIcon } from "./Icons";

export default function Contact() {
  return (
    <section id="contact" className="contact" data-shape="network" data-tone="#0f0838">
      <div className="wrap">
        <h2>Have something worth building?</h2>
        <p className="lead">AI systems, research, teaching or a strange hardware idea. Email is the quickest way to reach me.</p>
        <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="row">
          <a className="btn btn-line" href={profile.whatsapp} target="_blank" rel="noopener"><PhoneIcon /> WhatsApp</a>
          <a className="btn btn-line" href={profile.linkedin} target="_blank" rel="noopener"><LinkedInIcon /> LinkedIn</a>
          <a className="btn btn-line" href={profile.github} target="_blank" rel="noopener"><GitHubIcon /> GitHub</a>
          <CvMenu up />
        </div>
      </div>
    </section>
  );
}

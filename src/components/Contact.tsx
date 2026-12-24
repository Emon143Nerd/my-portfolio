import { profile } from "@/data/profile";
import CvMenu from "./CvMenu";
import { GitHubIcon, LinkedInIcon, PhoneIcon } from "./Icons";

export default function Contact() {
  return (
    <section id="contact" className="contact" data-shape="network" data-tone="#060a1f">
      <div className="wrap hero-grid">
        <div>
          <h2>Have something worth building?</h2>
          <p>AI systems, research, teaching or a strange hardware idea. Email reaches me fastest.</p>
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="row">
            <a className="btn btn-line" href={profile.whatsapp} target="_blank" rel="noopener"><PhoneIcon /> WhatsApp</a>
            <a className="btn btn-line" href={profile.linkedin} target="_blank" rel="noopener"><LinkedInIcon /> LinkedIn</a>
            <a className="btn btn-line" href={profile.github} target="_blank" rel="noopener"><GitHubIcon /> GitHub</a>
            <CvMenu up />
          </div>
        </div>
        <div className="contact-stage" data-stage />
      </div>
    </section>
  );
}

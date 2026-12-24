import Image from "next/image";
import FitCheck from "./FitCheck";
import { Icon3D, type IconName } from "./Icons3D";

const Links = ({ to }: { to: [string, string][] }) => (
  <p className="links">{to.map(([t, h]) => <a key={h} href={h} target="_blank" rel="noopener">{t}</a>)}</p>
);
const Title = ({ icon, name, what }: { icon: IconName; name: string; what: string }) => (
  <header>
    <Icon3D name={icon} />
    <div><h3>{name}</h3><p className="soft">{what}</p></div>
  </header>
);

export default function Projects() {
  return (
    <section id="projects" className="projects" data-shape="field" data-tone="#07162f">
      <div className="wrap">
        <h2>Projects</h2>
        <div className="bento lit">
          <article className="card proj half">
            <div className="shot"><Image src="/shot-shasthoai.webp" alt="ShasthoAI home page" width={1520} height={642} sizes="(max-width: 999px) 92vw, 580px" /></div>
            <Title icon="bone" name="ShasthoAI" what="Finds bone fractures in X-rays. Thesis project, 2026" />
            <p>
              I fine-tuned YOLOv8 on more than 20,000 clinical images from the GRAZPEDWRI-DX dataset. The model runs as its own
              FastAPI service, so it can be retrained and redeployed without touching the web app.
            </p>
            <div className="score" role="img" aria-label="Mean average precision rose from 0.64 to 0.75">
              <span>Baseline mAP</span><i style={{ width: "64%" }} /><b>0.64</b>
              <span>Fine-tuned</span><i className="up" style={{ width: "75%" }} /><b>0.75</b>
            </div>
            <p className="soft">YOLOv8, OpenCV, FastAPI, React, Express.js, MongoDB Atlas</p>
            <Links to={[["Open the app", "https://shastho-ai-fracture-detection-clien.vercel.app/"], ["Web app code", "https://github.com/JamilurRahmanKhan/Shastho-AI-fracture-detection"], ["Model code", "https://github.com/Emon143Nerd/grazpedwri_project"]]} />
          </article>

          <article className="card proj half">
            <div className="shot"><Image src="/shot-edoctor.webp" alt="E-Doctor home page" width={1520} height={605} sizes="(max-width: 999px) 92vw, 580px" /></div>
            <Title icon="heart" name="E-Doctor" what="Healthcare platform for patients, doctors and admins, 2026" />
            <p>
              Appointments, payments and role-based access, with an assistant that answers from medical content using retrieval.
              Redis caches embeddings and frequent queries, which keeps retrieval under 200 ms. Cron jobs handle appointment
              upkeep and Stripe webhooks confirm payments.
            </p>
            <p className="soft">Next.js, TypeScript, Express.js, PostgreSQL, Prisma, Better-Auth, Stripe, Redis, RAG</p>
            <Links to={[["Open the app", "https://e-doctor-frontend-git-main-emon-beparis-projects.vercel.app/"], ["Frontend code", "https://github.com/Emon143Nerd/e-doctor-frontend"], ["Backend code", "https://github.com/Emon143Nerd/healthcare-backend"]]} />
          </article>

          <article className="card proj wide">
            <Title icon="car" name="ParkSim" what="Will this car fit my garage? Android game, in development" />
            <p>
              Enter real car and garage sizes, then try to park with realistic steering in first or third person. Made in Godot 4
              with agentic AI. Try the core question here.
            </p>
            <FitCheck />
          </article>

          <div className="column">
            <article className="card proj">
              <Title icon="aim" name="Zombie-Kill" what="3D lane shooter for Android, in development" />
              <p>Short, replayable runs with a semi-realistic look, made in Godot 4 with agentic AI and being prepared for Google Play.</p>
            </article>
            <article className="card proj">
              <Title icon="pill" name="PhysioSmart" what="A wheelchair that reads medicine aloud, 2024" />
              <p>I led the team. A Raspberry Pi camera reads the label with OCR, checks it against the prescription and says when to take it.</p>
              <Links to={[["Code", "https://github.com/Emon143Nerd/TechNerds_Micro_lab"]]} />
            </article>
            <article className="card proj">
              <Title icon="bolt" name="AI Front Desk" what="WhatsApp automation in modules, 2026" />
              <p>Nine n8n workflows for consent, replies, booking and escalation, with SQL views that report response time and lead source.</p>
              <Links to={[["Code", "https://github.com/Emon143Nerd/Automation-Plans"]]} />
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

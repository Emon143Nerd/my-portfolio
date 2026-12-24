import Image from "next/image";
import FitCheck from "./FitCheck";
import Tilt from "./Tilt";

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener">{children}</a>
);

export default function Projects() {
  return (
    <section id="projects" className="projects" data-shape="field" data-tone="#0a1450">
      <div className="wrap">
        <h2>Projects</h2>

        <article className="feature">
          <Tilt><Image src="/shot-shasthoai.webp" alt="ShasthoAI home page" width={1520} height={642} sizes="(max-width: 900px) 92vw, 620px" /></Tilt>
          <div>
            <h3>ShasthoAI</h3>
            <p className="what">Finds bone fractures in X-rays. My final-year thesis, 2026.</p>
            <p>
              I fine-tuned YOLOv8 on more than 20,000 clinical images from the GRAZPEDWRI-DX dataset. The model runs as its own
              FastAPI service, so it can be retrained and redeployed without touching the web app.
            </p>
            <div className="score" role="img" aria-label="Mean average precision rose from 0.64 to 0.75">
              <div><span>Baseline</span><i style={{ width: "64%" }} /><b>0.64</b></div>
              <div className="up"><span>Fine-tuned</span><i style={{ width: "75%" }} /><b>0.75</b></div>
              <p>Mean average precision (mAP), out of 1</p>
            </div>
            <p className="stack">YOLOv8, Python, OpenCV, FastAPI, React, Express.js, MongoDB Atlas</p>
            <p className="links">
              <A href="https://shastho-ai-fracture-detection-clien.vercel.app/">Open the app</A>
              <A href="https://github.com/JamilurRahmanKhan/Shastho-AI-fracture-detection">Web app code</A>
              <A href="https://github.com/Emon143Nerd/grazpedwri_project">Model code</A>
            </p>
          </div>
        </article>

        <article className="feature flip">
          <Tilt><Image src="/shot-edoctor.webp" alt="E-Doctor home page" width={1520} height={605} sizes="(max-width: 900px) 92vw, 620px" /></Tilt>
          <div>
            <h3>E-Doctor</h3>
            <p className="what">A healthcare platform for patients, doctors and admins, 2026.</p>
            <p>
              Appointments, payments and role-based access, with an assistant that answers from medical content using retrieval
              (RAG). Redis caches embeddings and frequent queries, which keeps retrieval under 200 ms.
            </p>
            <p className="stack">Next.js, TypeScript, Express.js, PostgreSQL, Prisma, Better-Auth, Stripe, Redis</p>
            <p className="links">
              <A href="https://e-doctor-frontend-git-main-emon-beparis-projects.vercel.app/">Open the app</A>
              <A href="https://github.com/Emon143Nerd/e-doctor-frontend">Frontend code</A>
              <A href="https://github.com/Emon143Nerd/healthcare-backend">Backend code</A>
            </p>
          </div>
        </article>

        <article className="park">
          <div className="park-text">
            <h3>ParkSim</h3>
            <p className="what">Will this car fit my garage? An Android game that answers properly. In development.</p>
            <p>
              You enter real car and garage sizes, then try to park, with realistic steering and first and third-person cameras.
              Built in Godot 4 with agentic AI assistance. Here is the core question in two dimensions.
            </p>
            <p className="stack">Godot 4, GDScript, 3D physics, Android</p>
          </div>
          <FitCheck />
        </article>

        <div className="trio">
          <article>
            <h3>PhysioSmart</h3>
            <p className="what">A wheelchair that reads your medicine out loud, 2024.</p>
            <p>
              I led the team. A Raspberry Pi camera reads the medicine label with OCR, checks it against the prescription and says
              what it is and when to take it. First runner-up in the Microprocessors Lab.
            </p>
            <p className="stack">Python, Raspberry Pi, Pi Camera, OCR, text to speech</p>
            <p className="links"><A href="https://github.com/Emon143Nerd/TechNerds_Micro_lab">Code</A></p>
          </article>
          <article>
            <h3>Zombie-Kill</h3>
            <p className="what">A 3D lane shooter for phones. In development.</p>
            <p>
              Short, replayable runs with a semi-realistic look, directed by me and built with agentic AI assistance in Godot 4.
              Being prepared for Google Play.
            </p>
            <p className="stack">Godot 4, GDScript, Android</p>
          </article>
          <article>
            <h3>AI Front Desk</h3>
            <p className="what">WhatsApp automation a small business can switch on in parts, 2026.</p>
            <p>
              Nine n8n workflows cover consent, AI replies, booking, escalation and errors. SQL views report response time and
              where each lead came from.
            </p>
            <p className="stack">n8n, PostgreSQL, Docker, WhatsApp</p>
            <p className="links"><A href="https://github.com/Emon143Nerd/Automation-Plans">Code</A></p>
          </article>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { replays, stages } from "@/data/profile";
import { Icon3D } from "./Icons3D";

const word = { ok: "Passed", stop: "Stopped here", skip: "Skipped" };

export default function Replay() {
  const [n, setN] = useState(0);
  const r = replays[n];
  return (
    <section id="salesfixr" className="replay" data-shape="field" data-tone="#0b0f38">
      <div className="wrap">
        <div className="head">
          <Icon3D name="chat" className="lg" />
          <div>
            <h2>SalesFixr, an AI receptionist that cannot overstep</h2>
            <p>
              Patients message a dental clinic on Facebook or Instagram. SalesFixr understands them, checks real availability, books
              the visit and alerts the owner. The model only reads. Fixed rules make every decision.
            </p>
          </div>
        </div>

        <div className="picker" role="group" aria-label="Choose a message">
          {replays.map((x, i) => (
            <button key={x.message} aria-pressed={i === n} onClick={() => setN(i)}>{x.message}</button>
          ))}
        </div>

        <ol key={n} className="track lit" aria-live="polite">
          {r.steps.map((s, i) => (
            <li key={stages[i]} className={`card gate ${s.state}`} style={{ "--i": i } as React.CSSProperties}>
              <h3>{stages[i]}</h3>
              <p>{s.note}</p>
              <b>{i === 4 ? (n === 0 ? "Saved" : "Logged") : word[s.state]}</b>
            </li>
          ))}
        </ol>

        <div key={`r${n}`} className="answer">
          <p className="bubble">{r.reply}</p>
          <p>{r.takeaway}</p>
        </div>

        <div className="built soft">
          <p>
            A simplified replay, not the live system. The real one is 16 n8n workflows with Gemini, PostgreSQL, Docker, the Meta
            Graph API, Google Calendar and Telegram. Chat booking, changes, cancellations and reminders are tested on a local stack.
            Voice calls and the owner dashboard are being finished.
          </p>
          <a className="btn btn-line" href="https://github.com/Emon143Nerd/Automation-MVP" target="_blank" rel="noopener">Read the code and docs</a>
        </div>
      </div>
    </section>
  );
}

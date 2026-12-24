"use client";

import { useState } from "react";
import { replays } from "@/data/profile";

const word = { ok: "Passed", stop: "Stopped here", skip: "Skipped" };

export default function Replay() {
  const [n, setN] = useState(0);
  const r = replays[n];
  return (
    <section id="salesfixr" className="replay" data-shape="field" data-tone="#170a66">
      <div className="wrap">
        <div className="split-head">
          <h2>SalesFixr, an AI receptionist that cannot overstep</h2>
          <div>
            <p>
              Patients message a dental clinic on Facebook or Instagram. SalesFixr understands them, checks real availability,
              books the visit and alerts the owner. The model only reads. Fixed rules make every decision.
            </p>
            <p className="quiet">Pick a message and follow it through. This is a simplified replay, not the live system.</p>
          </div>
        </div>

        <div className="picker" role="group" aria-label="Choose a message">
          {replays.map((x, i) => (
            <button key={x.message} aria-pressed={i === n} onClick={() => setN(i)}>{x.message}</button>
          ))}
        </div>

        <div className="track-stage">
          <ol key={n} className="track" aria-live="polite">
            {r.steps.map((s, i) => (
              <li key={s.stage} className={`gate ${s.state}`} style={{ "--i": i } as React.CSSProperties}>
                <h3>{s.stage}</h3>
                <p>{s.note}</p>
                <span>{i === 4 ? (n === 0 ? "Saved" : "Logged") : word[s.state]}</span>
              </li>
            ))}
          </ol>
        </div>

        <div key={`r${n}`} className="answer">
          <p className="bubble">{r.reply}</p>
          <p className="takeaway">{r.takeaway}</p>
        </div>

        <div className="built">
          <p>
            Built with n8n, Gemini, PostgreSQL, Docker, the Meta Graph API, Google Calendar and Telegram. Chat booking, changes,
            cancellations and reminders are built and tested on a local Docker stack. Voice calls and the owner dashboard are being finished.
          </p>
          <a className="btn btn-line" href="https://github.com/Emon143Nerd/Automation-MVP" target="_blank" rel="noopener">Read the code and docs</a>
        </div>
      </div>
    </section>
  );
}

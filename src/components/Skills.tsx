import { disciplines } from "@/data/profile";

export default function Skills() {
  return (
    <div id="skills">
      {disciplines.map((d) => (
        <section key={d.id} id={d.id} className="panel" data-shape={d.shape} data-tone={d.tone}>
          <div className="wrap">
            <div className="panel-text">
              <h2>{d.title}</h2>
              <p className="lead">{d.lead}</p>
              <dl>
                {d.groups.map((g) => (
                  <div key={g.name}>
                    <dt>{g.name}</dt>
                    <dd>{g.items.map((i) => <span key={i}>{i}</span>)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

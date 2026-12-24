import { disciplines } from "@/data/profile";
import { Icon3D } from "./Icons3D";

export default function Skills() {
  return (
    <section id="skills" className="skills" data-tone="#081231">
      <div className="wrap skills-grid">
        <div className="skills-side">
          <h2>What I work with</h2>
          <p className="soft">Hover a card and watch the shape change.</p>
          <div className="skills-stage" data-stage />
        </div>
        <div className="lit stack-cards">
          {disciplines.map((d) => (
            <article key={d.id} id={d.id} className="card skill" data-shape={d.shape}>
              <header>
                <Icon3D name={d.icon} />
                <div>
                  <h3>{d.title}</h3>
                  <p>{d.lead}</p>
                </div>
              </header>
              <dl>
                {d.groups.map(([name, items]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{items.map((i) => <span key={i}>{i}</span>)}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

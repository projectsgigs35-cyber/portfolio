import { projects } from "../data/portfolio.js";

export default function Projects() {
  return (
    <section id="work">
      <div className="wrap">
        <p className="eyebrow">Selected work</p>
        <h2 className="section-heading">Projects</h2>

        <div className="projects-list">
          {projects.map((p) => (
            <article className="project" key={p.id}>
              <div className="project__meta">
                <span className="project__tag">{p.tag}</span>
                {p.team && <span className="project__team">{p.team}</span>}
              </div>

              <h3 className="project__name">{p.name}</h3>
              <p className="project__desc">{p.description}</p>

              <ul className="project__highlights">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="project__footer">
                <div className="project__stack">
                  {p.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                {p.github ? (
                  <a
                    className="project__link"
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View source ↗
                  </a>
                ) : (
                  <span className="project__link project__link--pending">
                    Source link coming soon
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

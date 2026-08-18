import { experience, certifications } from "../data/portfolio.js";

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap experience">
        <div className="experience__col">
          <p className="eyebrow">Career so far</p>
          <h2 className="section-heading">Experience</h2>
          <div className="timeline">
            {experience.map((e) => (
              <div className="timeline__item" key={e.role + e.org}>
                <div className="timeline__marker" />
                <div className="timeline__content">
                  <span className="timeline__period">{e.period}</span>
                  <h3>{e.role}</h3>
                  <span className="timeline__org">
                    {e.org} · {e.location}
                  </span>
                  <ul>
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="experience__col experience__col--certs">
          <p className="eyebrow">Certifications</p>
          <h2 className="section-heading">Credentials</h2>
          <div className="certs">
            {certifications.map((c) => (
              <div className="cert" key={c.name}>
                <h3>{c.name}</h3>
                <span>
                  {c.issuer} · {c.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

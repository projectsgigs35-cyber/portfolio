import AgentGraph from "./AgentGraph.jsx";
import { profile } from "../data/portfolio.js";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <AgentGraph />
      <div className="wrap hero__inner">
        <p className="eyebrow">Software Engineer — Karachi, Pakistan</p>
        <h1 className="hero__title">
          I build the systems <br />
          behind intelligent <span>agents</span>.
        </h1>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__actions">
          <a href="#work" className="btn btn--primary">
            View projects
          </a>
          <a href={`mailto:${profile.email}`} className="btn btn--ghost">
            {profile.email}
          </a>
        </div>
        <div className="hero__stats">
          <div>
            <span className="hero__stat-num">7+</span>
            <span className="hero__stat-label">shipped projects</span>
          </div>
          <div>
            <span className="hero__stat-num">4</span>
            <span className="hero__stat-label">professional roles</span>
          </div>
          <div>
            <span className="hero__stat-num">2026</span>
            <span className="hero__stat-label">BS Software Engineering</span>
          </div>
        </div>
      </div>
      <div className="hero__scroll" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}

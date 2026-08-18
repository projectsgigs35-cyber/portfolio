import { profile } from "../data/portfolio.js";

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap contact">
        <p className="eyebrow">Get in touch</p>
        <h2 className="contact__heading">
          Building something that <br />needs a systems engineer?
        </h2>
        <p className="contact__sub">
          I'm graduating in 2026 and looking for full-stack or applied-AI
          engineering roles. Reach out — I reply fast.
        </p>
        <div className="contact__links">
          <a href={`mailto:${profile.email}`} className="btn btn--primary">
            {profile.email}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn--ghost">
            LinkedIn ↗
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn--ghost">
            GitHub ↗
          </a>
        </div>
        <span className="contact__phone">{profile.phone}</span>
      </div>
    </section>
  );
}

import { profile } from "../data/portfolio.js";
import profilePhoto from "../assets/portfolio.jpg";

export default function About() {
  return (
    <section id="about">
      <div className="wrap about">
        <div className="about__label">
          <p className="eyebrow">About</p>
          <h2 className="about__heading">
            Systems-minded, <br />shipping-obsessed.
          </h2>
          <div className="about__photo">
            <img src={profilePhoto} alt={profile.name} />
          </div>
        </div>
        <div className="about__body">
          <p>{profile.summary}</p>
          <div className="about__facts">
            <div>
              <span className="about__fact-label">Education</span>
              {profile.education.map((edu, idx) => (
                <div key={idx}>
                  <span className="about__fact-value">
                    {edu.degree}, {edu.school}
                  </span>
                  <span className="about__fact-sub">
                    {edu.cgpa ? `CGPA ${edu.cgpa} · ` : ""}{edu.years}
                  </span>
                </div>
              ))}
            </div>
            <div>
              <span className="about__fact-label">Focus areas</span>
              <span className="about__fact-value">
                RAG systems, multi-agent orchestration, full-stack web
              </span>
              <span className="about__fact-sub">
                MCP · vector retrieval · computer vision
              </span>
            </div>
            <div>
              <span className="about__fact-label">Based in</span>
              <span className="about__fact-value">{profile.location}</span>
              <span className="about__fact-sub">Open to remote & onsite roles</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
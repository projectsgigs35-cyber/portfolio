import { skillGroups } from "../data/portfolio.js";
import FloatingShapes from "./FloatingShapes.jsx";

export default function Skills() {
  return (
    <section id="skills">
      <div className="skills-3d-bg">
        <FloatingShapes />
      </div>
      <div className="wrap">
        <p className="eyebrow">Toolbox</p>
        <h2 className="section-heading">Working stack</h2>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skills-card" key={group.label}>
              <h3>{group.label}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

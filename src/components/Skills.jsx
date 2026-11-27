import { coursework, skillGroups } from "../content.js";

export default function Skills() {
  return (
    <section className="section section--tint" id="skills">
      <div className="shell">
        <div className="section-head">
          <p className="kicker">Skills and coursework</p>
          <h2>What I work with</h2>
        </div>

        <div className="skills">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.name}>
              <h3>{group.name}</h3>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="courses">
          <h3>Relevant coursework</h3>
          <ul className="chips">
            {coursework.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import SectionTitle from "./SectionTitle"
import { bar } from "@/lib/format"

export default function About({ profile }) {
  return (
    <section id="about" className="section wrap">
      <SectionTitle index="01" title="ABOUT" note="who is this guy" />

      <div className="about-grid">
        <div className="about-copy">
          <p className="comment">// bio.txt</p>
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <p className="comment">// stack</p>
          <ul className="tags">
            {profile.stack.map((item) => (
              <li key={item}>[{item}]</li>
            ))}
          </ul>
        </div>

        <div className="about-side">
          <p className="comment">// skills.dat</p>
          <ul className="skills">
            {profile.skills.map((skill) => (
              <li key={skill.name}>
                <span className="skill-name">{skill.name}</span>
                <span className="skill-bar" aria-hidden="true">
                  [<span className="bar-fill">{bar(skill.value)}</span>]
                </span>
                <span className="skill-val">{skill.value}%</span>
              </li>
            ))}
          </ul>

          <div className="now">
            <p className="comment">// now</p>
            <dl>
              {profile.now.map((item) => (
                <div key={item.k}>
                  <dt>{item.k}</dt>
                  <dd>{item.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

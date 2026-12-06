import SectionTitle from "./SectionTitle"

export default function Work({ projects }) {
  return (
    <section id="work" className="section wrap">
      <SectionTitle index="02" title="SELECTED WORK" note="things i built" />

      <div className="work-grid">
        {projects.map((project, index) => (
          <article className="panel project" key={project.id}>
            <div className="panel-head">
              <span className="dim">[{String(index + 1).padStart(2, "0")}]</span>
              <span className="panel-title">{project.title}</span>
              <span className="panel-sub">{project.subtitle}</span>
            </div>

            <p className="project-desc">{project.description}</p>

            <ul className="tags">
              {project.tags.map((tag) => (
                <li key={tag}>[{tag}]</li>
              ))}
            </ul>

            <div className="project-links">
              {project.link ? (
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  [ live ]
                </a>
              ) : null}
              {project.repo ? (
                <a href={project.repo} target="_blank" rel="noopener noreferrer">
                  [ source ]
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

import SectionTitle from "./SectionTitle"
import { formatMonth, shortLang } from "@/lib/format"

export default function Repos({ repos, username, generatedAt, live }) {
  const visible = repos.slice(0, 8)

  return (
    <section id="repos" className="section wrap">
      <SectionTitle
        index="03"
        title="GITHUB REPOS"
        note={live ? "live from api" : "cached snapshot"}
      />

      <div className="repo-toolbar">
        <p className="comment">// github.com/{username}</p>
        <a
          className="btn btn-sm"
          href={`https://github.com/${username}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
        >
          [ ALL REPOS ]
        </a>
      </div>

      <div className="repo-head" aria-hidden="true">
        <span>REPO</span>
        <span className="repo-head-meta">
          <span>LANG</span>
          <span>STARS</span>
          <span>UPDATED</span>
        </span>
      </div>

      <ul className="repo-list">
        {visible.map((repo) => (
          <li className="repo-row" key={repo.name}>
            <div className="repo-main">
              <a
                className="repo-name"
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="dim">&gt;</span> {repo.name}
              </a>
              {repo.homepage ? (
                <a
                  className="repo-demo"
                  href={repo.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  [demo]
                </a>
              ) : null}
              <p className="repo-desc">
                {repo.description || <span className="dim">no description.</span>}
              </p>
            </div>

            <div className="repo-meta">
              <span>[{shortLang(repo.language)}]</span>
              <span>*{repo.stars}</span>
              <span>{formatMonth(repo.pushed_at)}</span>
            </div>
          </li>
        ))}
      </ul>

      {visible.length === 0 ? <p className="repo-desc dim">no repos found.</p> : null}

      <p className="repo-foot">
        // synced {generatedAt} // {repos.length} public repos // cached hourly
      </p>
    </section>
  )
}

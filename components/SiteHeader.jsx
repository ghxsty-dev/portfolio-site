const LINKS = [
  ["01", "about", "#about"],
  ["02", "work", "#work"],
  ["03", "repos", "#repos"],
  ["04", "shell", "#shell"],
  ["05", "contact", "#contact"]
]

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top" aria-label="ghxsty, back to top">
          <span className="prompt">ghxsty@portfolio:~$</span>
          <span className="brand-cursor" aria-hidden="true">_</span>
        </a>
        <nav aria-label="Sections">
          <ul className="nav-list">
            {LINKS.map(([index, label, href]) => (
              <li key={label}>
                <a href={href}>
                  <span className="dim">{index}</span> {label.toUpperCase()}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

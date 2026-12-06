import Banner from "./Banner"

function SystemCard({ profile }) {
  const width = 20
  const rows = [
    ["user", profile.name],
    ["role", "designer / dev"],
    ["org", profile.company],
    ["loc", profile.location],
    ["status", `[*] ${profile.status}`],
    ["audio", "untrust us"]
  ]
  const top = `+--[ SYSTEM ]${"-".repeat(18)}+`
  const bottom = `+${"-".repeat(30)}+`
  const body = rows.map(([label, value]) => {
    const safe = String(value).slice(0, width)
    return `| ${label.padEnd(8)}${safe.padEnd(width)} |`
  })
  return (
    <pre className="syscard" aria-label="System information">
      {[top, ...body, bottom].join("\n")}
    </pre>
  )
}

export default function Hero({ profile }) {
  return (
    <section id="top" className="hero wrap">
      <div className="hero-topline">
        <span className="dim">// PORTFOLIO v2.0 - ASCII EDITION</span>
        <span className="dim">[ no images / no colors ]</span>
      </div>

      <Banner />

      <h1 className="sr-only">ghxsty - graphic designer and front-end developer</h1>

      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-line">
            <span className="prompt">ghxsty@portfolio:~$</span> whoami
          </p>
          <p className="hero-name">ghxsty</p>
          <p className="hero-role">{profile.role.toUpperCase()}</p>
          <p className="hero-bio">{profile.shortBio}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#repos">[ VIEW REPOS ]</a>
            <a className="btn" href="#contact">[ CONTACT ]</a>
            <a className="btn" href="#shell">[ OPEN SHELL ]</a>
          </div>

          <p className="hero-meta">
            <span className="dim">loc</span> {profile.location}
            <span className="sep">/</span>
            <span className="dim">status</span>{" "}
            <span className="online">[*] {profile.status}</span>
          </p>
        </div>

        <SystemCard profile={profile} />
      </div>

      <div className="bootlog" aria-hidden="true">
        <p>[ OK ] ascii kernel loaded</p>
        <p>[ OK ] monochrome display mounted</p>
        <p>[ OK ] audio stream: crystal castles - untrust us</p>
        <p className="dim">// scroll down or type a command in the shell.</p>
      </div>
    </section>
  )
}

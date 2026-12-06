import SectionTitle from "./SectionTitle"
import CopyButton from "./CopyButton"

function plain(value) {
  return String(value || "").replace(/^https?:\/\//, "").replace(/\/$/, "")
}

export default function Contact({ profile }) {
  const social = profile.social
  const rows = [
    {
      key: "mail",
      value: social.email,
      href: `mailto:${social.email}`,
      copy: true
    },
    {
      key: "discord",
      value: social.discord,
      href: null,
      copy: true
    },
    {
      key: "github",
      value: plain(social.github),
      href: social.github,
      copy: false
    },
    {
      key: "instagram",
      value: plain(social.instagram),
      href: social.instagram,
      copy: false
    }
  ]

  return (
    <section id="contact" className="section wrap">
      <SectionTitle index="05" title="CONTACT" note="say hello" />

      <div className="contact-grid">
        <div>
          <p className="comment">// social.txt</p>
          <ul className="social-list">
            {rows.map((row) => (
              <li className="social-row" key={row.key}>
                <span className="social-key">{row.key}</span>
                <span className="social-val">
                  {row.href ? (
                    <a href={row.href} target="_blank" rel="noopener noreferrer">
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </span>
                <span className="social-copy">
                  {row.copy ? <CopyButton value={row.value} label="copy" /> : null}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="contact-note">
          <p className="comment">// contact.msg</p>
          <p>
            Freelance isler, is birlikleri ve garip fikirler icin acigim. En hizli yol:
            mail veya discord.
          </p>
          <p className="dim">
            no forms. no newsletters. just a terminal and an inbox.
          </p>
          <div className="contact-actions">
            <a className="btn btn-primary" href={`mailto:${social.email}`}>
              [ SEND MAIL ]
            </a>
            <CopyButton value={social.email} label="copy mail" />
          </div>
        </div>
      </div>
    </section>
  )
}

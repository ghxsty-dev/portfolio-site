import { useEffect, useRef, useState } from "react"
import SectionTitle from "./SectionTitle"
import { BANNER } from "./Banner"
import { bar, formatDateTime } from "@/lib/format"

const PROMPT = "ghxsty@portfolio:~$"

function line(type, text, href) {
  return { type, text, href }
}

function isExternal(href) {
  return /^https?:\/\//.test(href || "")
}

function Line({ item }) {
  if (item.type === "raw") {
    return <pre className="term-raw">{item.text}</pre>
  }
  if (item.type === "cmd") {
    return (
      <div className="term-line term-cmd">
        <span className="term-prompt">{PROMPT}</span> {item.text}
      </div>
    )
  }
  if (item.type === "link") {
    return (
      <div className="term-line term-link-line">
        <span className="dim">-&gt;</span>{" "}
        <a
          className="term-link"
          href={item.href}
          target={isExternal(item.href) ? "_blank" : undefined}
          rel={isExternal(item.href) ? "noopener noreferrer" : undefined}
        >
          {item.text}
        </a>
      </div>
    )
  }
  return <div className={`term-line term-${item.type}`}>{item.text}</div>
}

export default function Terminal({ profile, projects, repos, username }) {
  const [lines, setLines] = useState([
    line("ok", "ghxsty shell v2.0 - type 'help' to begin."),
    line("out", "// try: whoami, repos, social, music"),
    line("out", "//"),
    line("out", "// whoami  -> identity"),
    line("out", "// repos   -> github"),
    line("out", "// music   -> toggle soundtrack")
  ])
  const [value, setValue] = useState("")
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const draft = useRef("")
  const bodyRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [lines])

  const execute = (raw) => {
    const input = raw.trim()
    if (!input) return

    const parts = input.split(/\s+/)
    const command = parts[0].toLowerCase()
    const arg = parts.slice(1).join(" ").toLowerCase()

    setHistory((prev) => [...prev, input])
    setHistoryIndex(-1)
    draft.current = ""

    if (command === "clear") {
      setLines([])
      return
    }

    let output = []

    switch (command) {
      case "help":
        output = [
          line("out", "available commands:"),
          line("out", "  help      this list"),
          line("out", "  whoami    identity"),
          line("out", "  about     bio"),
          line("out", "  skills    skill bars"),
          line("out", "  work      selected projects"),
          line("out", "  repos     github repos"),
          line("out", "  social    contact links"),
          line("out", "  music     toggle soundtrack"),
          line("out", "  now       local time"),
          line("out", "  banner    print banner"),
          line("out", "  ls        sections"),
          line("out", "  credits   credits"),
          line("out", "  clear     clear screen"),
          line("out", "  sudo      nice try"),
          line("out", "  exit      there is no exit")
        ]
        break

      case "whoami":
        output = [
          line("ok", profile.name),
          line("out", profile.role),
          line("out", `${profile.location} // ${profile.company}`)
        ]
        break

      case "about":
        output = profile.bio.map((paragraph) => line("out", paragraph))
        break

      case "skills":
        output = profile.skills.map((skill) =>
          line("out", `${skill.name.padEnd(18)} [${bar(skill.value)}] ${skill.value}%`)
        )
        break

      case "work":
        output = projects.flatMap((project) => {
          const rows = [line("ok", project.title), line("out", project.description)]
          if (project.link) rows.push(line("link", project.link, project.link))
          if (project.repo) rows.push(line("link", project.repo, project.repo))
          return rows
        })
        break

      case "repos":
        output = repos.slice(0, 8).flatMap((repo) => [
          line("link", repo.name, repo.html_url),
          line("out", `   [${repo.language || "--"}] *${repo.stars}`)
        ])
        break

      case "social":
        output = [
          line("link", profile.social.email, `mailto:${profile.social.email}`),
          line("out", `   discord: ${profile.social.discord}`),
          line("link", profile.social.github, profile.social.github),
          line("link", profile.social.instagram, profile.social.instagram)
        ]
        break

      case "music": {
        const action = arg === "on" || arg === "off" || arg === "mute" ? arg : "toggle"
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("ghxsty:music", { detail: { action } }))
        }
        output =
          action === "toggle"
            ? [line("ok", "audio: toggled. check the status bar.")]
            : [line("ok", `audio: ${action}.`)]
        break
      }

      case "now":
      case "date":
        output = [line("ok", formatDateTime(new Date()))]
        break

      case "banner":
        output = [line("raw", BANNER)]
        break

      case "ls":
        output = [
          line("out", "about/   work/   repos/   shell/   contact/"),
          line("out", "// use the nav above or scroll.")
        ]
        break

      case "credits":
        output = [
          line("out", "design + code: ghxsty"),
          line("out", "audio: crystal castles - untrust us"),
          line("out", "stack: next.js + react + plain css"),
          line("out", "no images. no colors. no mercy.")
        ]
        break

      case "pwd":
        output = [line("out", "/home/ghxsty/portfolio")]
        break

      case "echo":
        output = [line("out", parts.slice(1).join(" "))]
        break

      case "sudo":
        output = [
          line("err", "ghxsty is not in the sudoers file."),
          line("err", "this incident will be reported.")
        ]
        break

      case "rm":
        output = [line("err", "nice try.")]
        break

      case "exit":
        output = [line("out", "there is no exit. only scroll.")]
        break

      case "theme":
        output = [line("out", "monochrome. forever.")]
        break

      case "untrust":
        output = [
          line("ok", "now playing: crystal castles - untrust us"),
          line("out", "// the soundtrack is already in the status bar.")
        ]
        break

      case "cat":
        output = [line("err", "cat: permission denied. try 'about'.")]
        break

      case "cd":
        output = [line("out", "there is no place like ~")]
        break

      default:
        output = [
          line("err", `command not found: ${parts[0]}`),
          line("out", "type 'help' for available commands.")
        ]
    }

    setLines((prev) => [...prev, line("cmd", input), ...output])
  }

  const onSubmit = (event) => {
    event.preventDefault()
    execute(value)
    setValue("")
  }

  const onKeyDown = (event) => {
    if (event.key === "ArrowUp") {
      event.preventDefault()
      if (history.length === 0) return
      if (historyIndex === -1) draft.current = value
      const next = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(next)
      setValue(history[next])
      return
    }

    if (event.key === "ArrowDown") {
      event.preventDefault()
      if (historyIndex === -1) return
      const next = historyIndex + 1
      if (next >= history.length) {
        setHistoryIndex(-1)
        setValue(draft.current)
      } else {
        setHistoryIndex(next)
        setValue(history[next])
      }
    }
  }

  const runChip = (command) => {
    execute(command)
    if (inputRef.current) inputRef.current.focus()
  }

  return (
    <section id="shell" className="section wrap">
      <SectionTitle index="04" title="SHELL" note="type help" />

      <div className="term">
        <div className="term-head">
          <span>ghxsty@portfolio: ~/shell</span>
          <span className="dim">shell v2.0 // ascii</span>
        </div>

        <div
          className="term-body"
          ref={bodyRef}
          aria-live="polite"
          aria-label="Terminal output"
        >
          {lines.map((item, index) => (
            <Line key={`${item.type}-${index}`} item={item} />
          ))}
        </div>

        <form className="term-form" onSubmit={onSubmit}>
          <label htmlFor="term-input">
            <span className="prompt-full">{PROMPT}</span>
            <span className="prompt-short">$</span>
          </label>
          <input
            id="term-input"
            ref={inputRef}
            className="term-input"
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="type a command..."
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            aria-label="Terminal command"
          />
          <span className="term-cursor" aria-hidden="true">_</span>
          <button type="submit" className="term-send">[ run ]</button>
        </form>

        <div className="term-hint">
          <span className="dim">quick:</span>
          {["help", "whoami", "repos", "social", "music", "banner"].map((command) => (
            <button
              key={command}
              type="button"
              className="term-chip"
              onClick={() => runChip(command)}
            >
              {command}
            </button>
          ))}
        </div>
      </div>

      <p className="term-foot dim">
        // this is a real terminal. it just does not do much.
      </p>
    </section>
  )
}

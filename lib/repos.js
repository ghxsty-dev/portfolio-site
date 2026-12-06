import { oneLine } from "./ascii"

const NOTES = {
  "portfolio-site": "this site. ascii only, black and white, no images.",
  "sb-musteri-sistemi": "skyblue customer management system.",
  "skyblue-bot-panel": "skyblue discord bot control panel.",
  "animecix-party-discord": "animecix watch party bridge for discord.",
  "ghxsty.lol": "personal site and experiments.",
  "glitch-player": "windows video player.",
  "glitch-site": "glitch promotion site."
}

export function normalizeRepo(repo) {
  const name = oneLine(repo.name || "")
  const description = oneLine(repo.description || "") || NOTES[name] || ""
  return {
    name,
    description,
    language: oneLine(repo.language || ""),
    stars: Number(repo.stars ?? repo.stargazers_count ?? 0) || 0,
    pushed_at: repo.pushed_at || null,
    html_url: oneLine(repo.html_url || ""),
    homepage: repo.homepage ? oneLine(repo.homepage) : null
  }
}

export function normalizeRepos(repos) {
  return (Array.isArray(repos) ? repos : [])
    .map(normalizeRepo)
    .filter((repo) => repo.name && repo.html_url)
}

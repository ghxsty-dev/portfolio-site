const LANGUAGES = {
  JavaScript: "js",
  TypeScript: "ts",
  Rust: "rs",
  HTML: "html",
  CSS: "css",
  Python: "py",
  Shell: "sh",
  "C++": "cpp",
  C: "c",
  Go: "go",
  Java: "java",
  Ruby: "rb",
  PHP: "php"
}

export function shortLang(language) {
  if (!language) return "--"
  return LANGUAGES[language] || language.toLowerCase().replace(/[^a-z0-9+#]/g, "").slice(0, 4) || "--"
}

export function formatDate(iso) {
  if (!iso) return "--------"
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return "--------"
  return date.toISOString().slice(0, 10)
}

export function formatMonth(iso) {
  if (!iso) return "--------"
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return "--------"
  return date.toISOString().slice(0, 7)
}

export function bar(value, width = 20) {
  const safe = Math.max(0, Math.min(100, Number(value) || 0))
  const filled = Math.round((safe / 100) * width)
  return "#".repeat(filled) + "-".repeat(Math.max(0, width - filled))
}

export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00"
  const minutes = Math.floor(seconds / 60)
  const rest = Math.floor(seconds % 60)
  return `${minutes}:${String(rest).padStart(2, "0")}`
}

export function formatDateTime(date = new Date()) {
  const pad = (n) => String(n).padStart(2, "0")
  return [
    date.getFullYear(),
    "-",
    pad(date.getMonth() + 1),
    "-",
    pad(date.getDate()),
    " ",
    pad(date.getHours()),
    ":",
    pad(date.getMinutes()),
    ":",
    pad(date.getSeconds())
  ].join("")
}

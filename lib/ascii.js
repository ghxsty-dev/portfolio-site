const TURKISH = {
  "\u0131": "i",
  "\u0130": "I",
  "\u015f": "s",
  "\u015e": "S",
  "\u011f": "g",
  "\u011e": "G",
  "\u00fc": "u",
  "\u00dc": "U",
  "\u00f6": "o",
  "\u00d6": "O",
  "\u00e7": "c",
  "\u00c7": "C",
  "\u00e2": "a",
  "\u00ee": "i",
  "\u00fb": "u"
}

const EXTRA = {
  "\u2018": "'",
  "\u2019": "'",
  "\u201c": '"',
  "\u201d": '"',
  "\u2013": "-",
  "\u2014": "-",
  "\u2026": "...",
  "\u00a0": " "
}

export function toAscii(value = "") {
  return String(value)
    .replace(/[\u0131\u0130\u015f\u015e\u011f\u011e\u00fc\u00dc\u00f6\u00d6\u00e7\u00c7\u00e2\u00ee\u00fb]/g, (c) => TURKISH[c] || c)
    .replace(/[\u2018\u2019\u201c\u201d\u2013\u2014\u2026\u00a0]/g, (c) => EXTRA[c] || c)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x09\x0a\x0d\x20-\x7e]/g, "")
}

export function oneLine(value = "") {
  return toAscii(value).replace(/\s+/g, " ").trim()
}

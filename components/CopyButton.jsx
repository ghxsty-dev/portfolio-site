import { useEffect, useRef, useState } from "react"

export default function CopyButton({ value, label = "copy" }) {
  const [state, setState] = useState("idle")
  const timer = useRef(null)

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  const resetLater = () => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setState("idle"), 1600)
  }

  const copy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value)
      } else {
        const field = document.createElement("textarea")
        field.value = value
        field.setAttribute("readonly", "")
        field.style.position = "fixed"
        field.style.opacity = "0"
        document.body.appendChild(field)
        field.select()
        document.execCommand("copy")
        document.body.removeChild(field)
      }
      setState("ok")
    } catch (error) {
      setState("err")
    }
    resetLater()
  }

  return (
    <button
      type="button"
      className="copy-btn"
      onClick={copy}
      aria-label={`Copy ${label}`}
      title={`Copy ${label}`}
    >
      {state === "ok" ? "[ copied ]" : state === "err" ? "[ failed ]" : `[ ${label} ]`}
    </button>
  )
}

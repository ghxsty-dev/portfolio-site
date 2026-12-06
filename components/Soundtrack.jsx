import { useCallback, useEffect, useRef, useState } from "react"
import Banner from "./Banner"
import { formatTime } from "@/lib/format"

const TRACK = {
  artist: "crystal castles",
  title: "untrust us",
  page: "https://archive.org/details/untrust-us",
  sources: [
    "https://archive.org/download/untrust-us/Untrust%20Us.mp3",
    "https://archive.org/download/untrustuscrystal/Untrust%20Us/01%20Untrust%20Us.mp3"
  ],
  volume: 0.35
}

export default function Soundtrack() {
  const audioRef = useRef(null)
  const [booted, setBooted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const playAudio = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = TRACK.volume
    audio.muted = false
    setMuted(false)
    setError(false)
    const request = audio.play()
    if (request && typeof request.then === "function") {
      request
        .then(() => {
          setPlaying(true)
          setLoading(false)
        })
        .catch(() => {
          setPlaying(false)
          setLoading(false)
          setError(true)
        })
    }
  }, [])

  const pauseAudio = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.pause()
    setPlaying(false)
  }, [])

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      playAudio()
    } else {
      pauseAudio()
    }
  }, [playAudio, pauseAudio])

  const toggleMute = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    const next = !audio.muted
    audio.muted = next
    setMuted(next)
  }, [])

  const boot = useCallback(
    (withSound) => {
      setBooted(true)
      if (withSound) {
        playAudio()
      } else {
        const audio = audioRef.current
        if (audio) {
          audio.pause()
          audio.muted = true
        }
        setMuted(true)
        setPlaying(false)
      }
      window.setTimeout(() => {
        const main = document.getElementById("main")
        if (main) main.focus({ preventScroll: true })
      }, 60)
    },
    [playAudio]
  )

  useEffect(() => {
    const shell = document.getElementById("site-shell")
    if (!shell) return
    if (!booted) {
      shell.setAttribute("inert", "")
      shell.setAttribute("aria-hidden", "true")
    } else {
      shell.removeAttribute("inert")
      shell.removeAttribute("aria-hidden")
    }
  }, [booted])

  useEffect(() => {
    if (booted) return
    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault()
        boot(false)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [booted, boot])

  useEffect(() => {
    if (!booted) return
    const onKey = (event) => {
      const target = event.target
      const tag = target && target.tagName
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (target && target.isContentEditable)) {
        return
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const key = event.key.toLowerCase()
      if (key === "m") {
        event.preventDefault()
        toggleMute()
      } else if (key === "p") {
        event.preventDefault()
        togglePlay()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [booted, toggleMute, togglePlay])

  useEffect(() => {
    if (!booted) return
    const onMusic = (event) => {
      const action = (event.detail && event.detail.action) || "toggle"
      if (action === "on") playAudio()
      else if (action === "off") pauseAudio()
      else if (action === "mute") toggleMute()
      else togglePlay()
    }
    window.addEventListener("ghxsty:music", onMusic)
    return () => window.removeEventListener("ghxsty:music", onMusic)
  }, [booted, playAudio, pauseAudio, toggleMute, togglePlay])

  const onTimeUpdate = () => {
    const audio = audioRef.current
    if (audio) setTime(audio.currentTime || 0)
  }

  const onLoadedMetadata = () => {
    const audio = audioRef.current
    if (audio) setDuration(audio.duration || 0)
  }

  const onPlay = () => {
    setPlaying(true)
    setError(false)
    setLoading(false)
  }

  const onPause = () => setPlaying(false)
  const onWaiting = () => setLoading(true)
  const onCanPlay = () => setLoading(false)
  const onError = () => {
    setError(true)
    setPlaying(false)
    setLoading(false)
  }

  const width = 18
  const ratio = duration > 0 ? Math.min(1, time / duration) : 0
  const filled = Math.round(ratio * width)
  const progress = "#".repeat(filled) + "-".repeat(width - filled)

  const stateLabel = error
    ? "STREAM OFFLINE"
    : loading
      ? "LOADING"
      : playing
        ? muted
          ? "PLAYING / MUTED"
          : "PLAYING"
        : muted
          ? "PAUSED / MUTED"
          : "PAUSED"

  return (
    <>
      <audio
        ref={audioRef}
        loop
        preload="none"
        playsInline
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onDurationChange={onLoadedMetadata}
        onPlay={onPlay}
        onPause={onPause}
        onWaiting={onWaiting}
        onCanPlay={onCanPlay}
        onError={onError}
      >
        {TRACK.sources.map((source) => (
          <source key={source} src={source} type="audio/mpeg" />
        ))}
      </audio>

      {!booted ? (
        <div
          className="boot-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="boot-title"
          aria-describedby="boot-desc"
        >
          <div className="boot-panel">
            <p className="boot-kicker">// ghxsty portfolio v2.0</p>

            <Banner className="boot-banner" />

            <h2 id="boot-title" className="sr-only">
              Boot screen
            </h2>

            <ul className="boot-log" id="boot-desc">
              <li>[ OK ] ascii kernel</li>
              <li>[ OK ] monochrome display</li>
              <li>[ OK ] audio stream: crystal castles - untrust us</li>
              <li>
                [ OK ] waiting for input<span className="term-cursor" aria-hidden="true">_</span>
              </li>
            </ul>

            <p className="boot-note">
              // this site has sound. one click, then it stays in the background.
            </p>

            <div className="boot-actions">
              <button type="button" className="btn btn-primary" onClick={() => boot(true)} autoFocus>
                [ ENTER ] BOOT WITH SOUND
              </button>
              <button type="button" className="btn" onClick={() => boot(false)}>
                [ ESC ] BOOT MUTED
              </button>
            </div>

            <p className="boot-credit">
              audio: crystal castles - untrust us // streamed from{" "}
              <a href={TRACK.page} target="_blank" rel="noopener noreferrer">
                archive.org
              </a>
              . all rights belong to the artists.
            </p>
          </div>
        </div>
      ) : null}

      {booted ? (
        <div className="player" role="region" aria-label="Soundtrack player">
          <div className="wrap player-inner">
            <span className="player-tag">[ MUSIC ]</span>
            <span className="player-state" aria-live="polite">{stateLabel}</span>
            <span className="player-track">
              {TRACK.artist} - {TRACK.title}
            </span>
            <span className="player-time">{formatTime(time)}</span>
            <span className="player-bar" aria-hidden="true">
              [<span className="fill">{"#".repeat(filled)}</span>
              {"-".repeat(width - filled)}]
            </span>
            <span className="player-time">{formatTime(duration)}</span>
            <span className="sr-only">
              {formatTime(time)} of {formatTime(duration)}
            </span>
            <button type="button" className="player-btn" onClick={togglePlay}>
              {playing ? "[ pause ]" : "[ play ]"}
            </button>
            <button type="button" className="player-btn" onClick={toggleMute}>
              {muted ? "[ unmute ]" : "[ mute ]"}
            </button>
            {error ? (
              <a
                className="player-btn"
                href={TRACK.page}
                target="_blank"
                rel="noopener noreferrer"
              >
                [ source ]
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  )
}

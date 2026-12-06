export const BANNER = String.raw`  _____ _    ___   __ _____ _________     __
 / ____| |  | \ \ / // ____|__   __\ \   / /
| |  __| |__| |\ V /| (___    | |   \ \_/ / 
| | |_ |  __  | > <  \___ \   | |    \   /  
| |__| | |  | |/ . \ ____) |  | |     | |   
 \_____|_|  |_/_/ \_\_____/   |_|     |_|   `

export default function Banner({ className = "" }) {
  return (
    <pre className={["banner", className].filter(Boolean).join(" ")} aria-hidden="true">
      {BANNER}
    </pre>
  )
}

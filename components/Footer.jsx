export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer wrap">
      <div className="footer-top">
        <span className="dim">// EOF</span>
        <span className="dim">[ {year} ]</span>
      </div>
      <p>(c) {year} ghxsty // all rights reserved.</p>
      <p className="dim">
        built with next.js // no images // no colors // no mercy.
      </p>
      <p className="dim">
        audio: crystal castles - untrust us // streamed from archive.org.
        all rights belong to the artists.
      </p>
      <p className="footer-links">
        <a href="#top">[ back to top ]</a>
        <a href="https://github.com/ghxsty-dev/portfolio-site" target="_blank" rel="noopener noreferrer">
          [ source ]
        </a>
        <a href="https://archive.org/details/untrust-us" target="_blank" rel="noopener noreferrer">
          [ track ]
        </a>
      </p>
    </footer>
  )
}

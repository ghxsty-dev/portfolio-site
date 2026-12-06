import Head from "next/head"
import Link from "next/link"
import Banner from "@/components/Banner"

export default function Custom404() {
  return (
    <>
      <Head>
        <title>404 // ghxsty</title>
        <meta name="description" content="page not found." />
      </Head>

      <main className="notfound wrap">
        <p className="comment">// error.log</p>
        <Banner />
        <pre className="notfound-box">{`+--[ 404 ]--------------------------------+
| page not found.                         |
| the file you requested does not exist.  |
+-----------------------------------------+`}</pre>
        <p className="hero-line">
          <span className="prompt">ghxsty@portfolio:~$</span> cat /requested-page
        </p>
        <p className="dim">cat: no such file or directory.</p>
        <p className="notfound-actions">
          <Link className="btn btn-primary" href="/">
            [ CD /HOME ]
          </Link>
          <a className="btn" href="https://github.com/ghxsty-dev/portfolio-site">
            [ SOURCE ]
          </a>
        </p>
      </main>
    </>
  )
}

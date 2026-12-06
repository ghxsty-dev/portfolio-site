import Head from "next/head"
import Soundtrack from "@/components/Soundtrack"
import SiteHeader from "@/components/SiteHeader"
import Ticker from "@/components/Ticker"
import Hero from "@/components/Hero"
import About from "@/components/About"
import Work from "@/components/Work"
import Repos from "@/components/Repos"
import Terminal from "@/components/Terminal"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import profile from "@/data/profile.json"
import projects from "@/data/projects.json"
import fallbackRepos from "@/data/repos.json"
import { normalizeRepos } from "@/lib/repos"

const USERNAME = "ghxsty-dev"

export async function getStaticProps() {
  let repos = normalizeRepos(fallbackRepos)
  let live = false

  try {
    const response = await fetch(
      `https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=100`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "ghxsty-portfolio"
        }
      }
    )

    if (response.ok) {
      const data = await response.json()
      const cleaned = normalizeRepos(
        data.filter((repo) => !repo.fork && repo.name !== USERNAME)
      )
      if (cleaned.length > 0) {
        repos = cleaned
        live = true
      }
    }
  } catch (error) {
    // keep the cached snapshot when the api is unavailable
  }

  return {
    props: {
      repos,
      live,
      generatedAt: new Date().toISOString().slice(0, 10)
    },
    revalidate: 3600
  }
}

export default function Home({ repos, live, generatedAt }) {
  return (
    <>
      <Head>
        <title>ghxsty // portfolio</title>
        <meta
          name="description"
          content="ghxsty - graphic designer and front-end developer. ascii portfolio, black and white, no images. istanbul, tr."
        />
        <meta name="theme-color" content="#000000" />
        <meta name="color-scheme" content="dark" />
        <meta property="og:title" content="ghxsty // portfolio" />
        <meta
          property="og:description"
          content="ascii portfolio. black and white. no images. no colors. no mercy."
        />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
      </Head>

      <Soundtrack />

      <div id="site-shell">
        <a className="skip-link" href="#main">
          [ skip to content ]
        </a>

        <SiteHeader />
        <Ticker />

        <main id="main" tabIndex={-1}>
          <Hero profile={profile} />
          <About profile={profile} />
          <Work projects={projects} />
          <Repos
            repos={repos}
            username={USERNAME}
            generatedAt={generatedAt}
            live={live}
          />
          <Terminal
            profile={profile}
            projects={projects}
            repos={repos}
            username={USERNAME}
          />
          <Contact profile={profile} />
        </main>

        <Footer />
      </div>
    </>
  )
}

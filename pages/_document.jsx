import { Html, Head, Main, NextScript } from "next/document"

export default function Document() {
  return (
    <Html lang="tr">
      <Head>
        <noscript
          dangerouslySetInnerHTML={{
            __html: "<style>.boot-overlay{display:none!important}</style>"
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}

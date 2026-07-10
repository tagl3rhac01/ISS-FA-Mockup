import { Html, Head, Main, NextScript } from 'next/document';

const tailwindConfig = `
  tailwind.config = {
    theme: { extend: {
      fontFamily: {
        sans: ['Nunito Sans','-apple-system','Segoe UI','Roboto','sans-serif'],
        mono: ['JetBrains Mono','ui-monospace','Consolas','monospace'],
      },
      colors: {
        navy: 'var(--navy)', info: 'var(--info)', success: 'var(--success)',
        warn: 'var(--warn)', danger: 'var(--danger)',
      },
    }},
  };
`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="theme-color" content="#000033" />
        <link rel="icon" href="/ISS_LOGO.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap"
          rel="stylesheet"
        />
        <script src="https://cdn.tailwindcss.com" />
        <script dangerouslySetInnerHTML={{ __html: tailwindConfig }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

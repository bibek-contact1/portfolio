import { Html, Head, Main, NextScript } from 'next/document';

// Apply the saved or system theme before first paint so dark-mode visitors never see a light flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function Document() {
  return (
    <Html lang='en-NP'>
      <Head>
        <meta name='theme-color' content='#f6f5f1' />
        <link rel='icon' type='image/png' href='/bibek.png' />
        <link rel='apple-touch-icon' href='/bibek.png' />
        <link rel='manifest' href='/site.webmanifest' />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

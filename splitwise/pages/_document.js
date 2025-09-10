import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body className="antialiased bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
        <script dangerouslySetInnerHTML={{ __html: `
          (function(){
            try {
              var stored = localStorage.getItem('theme');
              var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
              var theme = stored === 'light' || stored === 'dark' ? stored : (prefersDark ? 'dark' : 'light');
              var apply = theme === 'dark';
              var root = document.documentElement;
              var body = document.body;
              root.classList.toggle('dark', apply);
              body.classList.toggle('dark', apply);
            } catch (e) {}
          })();
        ` }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

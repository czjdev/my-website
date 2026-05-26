const GITHUB_URL = 'https://github.com/czjdev';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full border-t border-slate-200/80 bg-slate-50 py-8 text-center text-sm text-slate-500 dark:border-slate-800/60 dark:bg-[#0a0814] dark:text-slate-400">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p>
          © {year} CZJ ·{' '}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-violet-700 transition-colors hover:text-violet-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:text-violet-300 dark:hover:text-violet-200"
          >
            GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}

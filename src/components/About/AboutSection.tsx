import { aboutContent } from './About.types';
import { Avatar } from './Avatar';

export function AboutSection() {
  return (
    <section
      id="about"
      className="w-full bg-white py-20 text-slate-900 dark:bg-slate-950 dark:text-slate-100"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-12 text-3xl font-semibold tracking-tight sm:text-4xl">
          {aboutContent.heading}
        </h2>

        <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:gap-12">
          <div className="flex w-full justify-center md:w-auto md:flex-shrink-0">
            <Avatar initial={aboutContent.initial} />
          </div>

          <div className="flex w-full flex-col gap-4 text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
            {aboutContent.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <span className="inline-flex items-center rounded-full border border-violet-200 bg-violet-50/50 px-4 py-1.5 text-xs uppercase tracking-widest text-violet-700 dark:border-violet-800/40 dark:bg-violet-950/40 dark:text-violet-300">
            {aboutContent.brandText}
          </span>
        </div>
      </div>
    </section>
  );
}

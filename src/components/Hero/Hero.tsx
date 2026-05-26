import { heroContent } from './Hero.types';
import { ParticleBackground } from './ParticleBackground';

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen min-h-[100svh] w-full overflow-hidden bg-gradient-to-br from-violet-50 via-indigo-50 to-sky-100 dark:from-[#0b0a14] dark:via-[#13112a] dark:to-[#0a1430]"
    >
      <ParticleBackground />
      <div className="relative z-10 flex min-h-screen min-h-[100svh] flex-col items-center justify-center px-6 text-center">
        <h1 className="text-5xl font-semibold tracking-tight text-slate-900 sm:text-6xl md:text-7xl dark:text-slate-50">
          {heroContent.name}
        </h1>
        <p className="mt-4 text-lg font-medium text-violet-700 sm:text-xl dark:text-violet-300">
          {heroContent.title}
        </p>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
          {heroContent.tagline}
        </p>
        <a
          href="#projects"
          className="mt-8 inline-flex items-center rounded-full bg-violet-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:bg-violet-500 dark:hover:bg-violet-400 dark:hover:text-slate-900 sm:text-base"
        >
          查看项目
        </a>
      </div>
    </section>
  );
}

import type { Project } from './Projects.types';

const gradientPalettes = [
  'from-violet-500 via-fuchsia-500 to-indigo-600',
  'from-sky-500 via-cyan-500 to-blue-600',
  'from-emerald-500 via-teal-500 to-cyan-600',
  'from-amber-500 via-orange-500 to-rose-600',
];

function pickGradient(id: string): string {
  const code = id.charCodeAt(0) || 0;
  return gradientPalettes[code % gradientPalettes.length];
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const gradient = pickGradient(project.id);
  const initial = project.name.charAt(0).toUpperCase();

  return (
    <a
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm transition-[transform,box-shadow,border-color] duration-200 hover:shadow-xl focus-visible:shadow-xl motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-slate-800/60 dark:bg-slate-900 dark:hover:border-slate-700 dark:focus-visible:border-slate-700"
    >
      <div
        aria-hidden="true"
        className={`relative aspect-video overflow-hidden bg-gradient-to-br ${gradient}`}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative flex h-full items-center justify-center transition-transform duration-200 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105">
          <span className="text-6xl font-bold tracking-tight text-white drop-shadow sm:text-7xl">
            {initial}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          {project.name}
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {project.description}
        </p>
        <span className="mt-2 text-sm font-medium text-violet-700 dark:text-violet-300">
          GitHub →
        </span>
      </div>
    </a>
  );
}

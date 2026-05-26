import { ProjectCard } from './ProjectCard';
import { projects } from './Projects.types';

export function ProjectSection() {
  return (
    <section
      id="projects"
      className="w-full bg-slate-50 py-20 text-slate-900 dark:bg-[#0a0814] dark:text-slate-100"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-12 text-3xl font-semibold tracking-tight sm:text-4xl">
          项目
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

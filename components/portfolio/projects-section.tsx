import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { projects } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section className="section-shell scroll-mt-28" id="projects">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          description="Selected concepts that reflect the kind of polished interfaces, scalable architecture, and product thinking I bring to client work."
          eyebrow="Featured Work"
          title="Modern Products Designed For Real Users"
        />
        <div className="mt-12 grid gap-6 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal className="h-full" delay={index * 0.05} key={project.title}>
              <article className="project-card group flex h-full flex-col rounded-[2rem] border border-white/10 bg-slate-950/55 p-6 sm:p-8">
                <div className="mb-6 h-1.5 w-20 rounded-full bg-gradient-to-r from-violet-500 to-sky-500" />
                <div className="flex flex-1 flex-col">
                  <h3 className="text-2xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-7 text-slate-300">
                    {project.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

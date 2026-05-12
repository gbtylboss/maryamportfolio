import { PortfolioIcon } from "@/components/portfolio/icons";
import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { skills } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section className="section-shell scroll-mt-28" id="skills">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          description="A focused stack for creating high-quality interfaces, mobile experiences, backend workflows, and production-ready integrations."
          eyebrow="Core Skills"
          title="Technologies I Use To Build Reliable Products"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {skills.map((skill, index) => (
            <Reveal className="h-full" delay={index * 0.04} key={skill.name}>
              <article className="glass-panel h-full rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-300/25 hover:bg-white/8">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-sky-500/20 text-white">
                  <PortfolioIcon className="h-7 w-7" name={skill.icon} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {skill.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {skill.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { services } from "@/data/portfolio";

export function ServicesSection() {
  return (
    <section className="section-shell" id="services">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          description="Practical development services for startups, founders, and businesses that need dependable execution and a clean final product."
          eyebrow="Services"
          title="How I Help Bring Product Ideas To Life"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <Reveal className="h-full" delay={index * 0.05} key={service.title}>
              <article className="glass-panel h-full rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-300/25">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-sky-500/20 text-sm font-semibold text-white">
                  0{index + 1}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {service.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

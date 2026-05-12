import { Reveal } from "@/components/portfolio/reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
      <span className="mb-4 inline-flex rounded-full border border-white/12 bg-white/6 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-sky-200">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
        {description}
      </p>
    </Reveal>
  );
}

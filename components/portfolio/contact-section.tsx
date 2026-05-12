"use client";

import { useMemo, useState } from "react";

import { PortfolioIcon } from "@/components/portfolio/icons";
import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { contactDetails } from "@/data/portfolio";

type FormState = {
  name: string;
  email: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  message: "",
};

export function ContactSection() {
  const [formState, setFormState] = useState<FormState>(initialState);

  const mailtoLink = useMemo(() => {
    const subject = `Project Inquiry from ${formState.name || "Portfolio Visitor"}`;
    const body = [
      `Name: ${formState.name || "-"}`,
      `Email: ${formState.email || "-"}`,
      "",
      formState.message || "Hello Maryam, I would like to discuss a project.",
    ].join("\n");

    return `mailto:gbtylboss@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [formState]);

  return (
    <section className="section-shell scroll-mt-28 pb-24" id="contact">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          description="If you need a clean, modern, and dependable product experience for your business or freelance project, let’s connect."
          eyebrow="Contact"
          title="Let’s Build Something Professional Together"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="glass-panel h-full rounded-[2rem] p-6 sm:p-8">
              <h3 className="text-2xl font-semibold text-white">
                Maryam Ashfaq
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Software &amp; App Developer focused on modern web apps, mobile
                experiences, and scalable frontend systems.
              </p>
              <div className="mt-8 space-y-4">
                {contactDetails.map((item) => (
                  <a
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 transition hover:border-sky-300/30 hover:bg-white/10"
                    href={item.href}
                    key={item.label}
                    rel="noreferrer"
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-sky-500/20 text-white">
                      <PortfolioIcon className="h-5 w-5" name={item.icon} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">{item.label}</p>
                      <p className="text-sm font-medium text-white">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="glass-panel rounded-[2rem] p-6 sm:p-8">
              <form className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-200">
                      Name
                    </span>
                    <input
                      className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400/50"
                      name="name"
                      onChange={(event) =>
                        setFormState((current) => ({
                          ...current,
                          name: event.target.value,
                        }))
                      }
                      placeholder="Your name"
                      type="text"
                      value={formState.name}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-200">
                      Email
                    </span>
                    <input
                      className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400/50"
                      name="email"
                      onChange={(event) =>
                        setFormState((current) => ({
                          ...current,
                          email: event.target.value,
                        }))
                      }
                      placeholder="your@email.com"
                      type="email"
                      value={formState.email}
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-200">
                    Message
                  </span>
                  <textarea
                    className="min-h-36 w-full rounded-[1.5rem] border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400/50"
                    name="message"
                    onChange={(event) =>
                      setFormState((current) => ({
                        ...current,
                        message: event.target.value,
                      }))
                    }
                    placeholder="Tell me about your website, app, or product idea."
                    value={formState.message}
                  />
                </label>
                <a
                  className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(99,102,241,0.32)] transition hover:-translate-y-0.5"
                  href={mailtoLink}
                >
                  Send Message
                </a>
              </form>
              <p className="mt-4 text-sm text-slate-400">
                Direct email:{" "}
                <a className="text-sky-300" href="mailto:gbtylboss@gmail.com">
                  gbtylboss@gmail.com
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

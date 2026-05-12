"use client";

import { motion } from "framer-motion";

import { heroStats } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 sm:pt-36"
      id="home"
    >
      <div className="absolute inset-0 -z-20">
        <div className="absolute left-1/2 top-0 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-violet-600/25 blur-3xl" />
        <div className="absolute right-[8%] top-24 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute bottom-12 left-[6%] h-56 w-56 rounded-full bg-fuchsia-500/15 blur-3xl" />
      </div>
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="relative"
          initial={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="mb-6 inline-flex items-center rounded-full border border-white/12 bg-white/6 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-sky-200">
            Software & App Developer
          </div>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Maryam Ashfaq
          </h1>
          <p className="mt-4 max-w-2xl text-lg font-medium text-violet-100 sm:text-xl">
            Software &amp; App Developer
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            I build modern web applications, mobile apps, and scalable digital
            experiences.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(99,102,241,0.35)] transition hover:-translate-y-0.5"
              href="#projects"
            >
              View Projects
            </a>
            <a
              className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/6 px-6 py-3 text-sm font-semibold text-white transition hover:border-sky-300/40 hover:bg-white/10"
              href="#contact"
            >
              Contact Me
            </a>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {heroStats.map((item, index) => (
              <motion.div
                key={item.label}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel rounded-3xl p-5"
                initial={{ opacity: 0, y: 18 }}
                transition={{ delay: 0.15 + index * 0.08, duration: 0.55 }}
              >
                <p className="text-2xl font-semibold text-white">{item.value}</p>
                <p className="mt-2 text-sm text-slate-300">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div
          animate={{ opacity: 1, scale: 1 }}
          className="relative mx-auto w-full max-w-xl"
          initial={{ opacity: 0, scale: 0.94 }}
          transition={{ delay: 0.1, duration: 0.75, ease: "easeOut" }}
        >
          <div className="absolute -left-4 top-8 h-28 w-28 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="absolute -right-2 bottom-10 h-24 w-24 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-5 sm:p-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.18),_transparent_38%),linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0))]" />
            <div className="relative rounded-[1.5rem] border border-white/10 bg-slate-950/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-300" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                        Current Focus
                      </p>
                      <p className="mt-2 text-lg font-semibold text-white">
                        Premium Digital Products
                      </p>
                    </div>
                    <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-violet-500 to-sky-500 p-[1px]">
                      <div className="flex h-full w-full items-center justify-center rounded-2xl bg-slate-950 text-sm font-semibold text-white">
                        MA
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                      Frontend
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-200">
                      Next.js, React, Tailwind CSS, Framer Motion
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                      Mobile &amp; Backend
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-200">
                      Flutter, Firebase, Node.js, MongoDB, APIs
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-violet-500/20 to-sky-500/20 p-4">
                  <p className="text-sm font-medium text-white">
                    Building modern solutions with a clean UI, strong performance,
                    and a professional client-ready finish.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

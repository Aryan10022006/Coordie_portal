"use client"

import { motion } from "framer-motion"
import { Globe2, Sparkles, Trophy, Users } from "lucide-react"

const reasons = [
  {
    icon: Trophy,
    title: "Annual student-led festival",
    text: "Techfest is IIT Bombay's annual science and technology festival, run by students with year-round activity.",
  },
  {
    icon: Users,
    title: "Organized under Gymkhana",
    text: "The organizing ecosystem is linked to Students' Gymkhana, which fosters leadership and structured student activity.",
  },
  {
    icon: Globe2,
    title: "Global participation spirit",
    text: "Competitions, workshops, lectures and exhibitions draw teams and audiences across India and beyond.",
  },
]

const departments = [
  "Computer Science and Engineering",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Aerospace Engineering",
  "Chemical Engineering",
  "Civil Engineering",
]

export function WhyTechfestSection() {
  return (
    <section id="why-techfest" className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:px-12">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1800&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,212,255,0.16),transparent_24%),radial-gradient(circle_at_80%_0%,rgba(233,30,140,0.12),transparent_20%),linear-gradient(180deg,rgba(5,8,22,0.92),rgba(8,12,28,0.96))]" />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.95fr] lg:gap-12 lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-xs uppercase tracking-[0.4em] text-cyan-200/75">
            Why Techfest
          </div>
          <h2 className="mt-4 max-w-2xl text-2xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Coordinating a festival that runs like an institution.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-6 text-white/75 sm:text-base">
            Techfest is the annual science and technology festival of IIT Bombay, organized by students and shaped by strong inter-team systems. CATM is where those systems align.
          </p>

          <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/45 p-5 text-sm leading-6 text-white/70 sm:p-6">
            <p>
              Working context: IIT Bombay, Powai, Mumbai. Student operations are anchored through the Students' Gymkhana ecosystem, with tech, outreach, and execution teams collaborating across departments.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur-xl"
              >
                <reason.icon className="h-5 w-5 text-cyan-300" />
                <h3 className="mt-4 text-lg font-semibold text-white">{reason.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{reason.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8">
            <h3 className="text-xs uppercase tracking-[0.34em] text-fuchsia-100/80">Associated academic departments</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {departments.map((dept) => (
                <span
                  key={dept}
                  className="rounded-full border border-white/15 bg-white/8 px-3 py-1.5 text-xs text-white/80"
                >
                  {dept}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, rotateX: 10 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-[520px]"
          style={{ perspective: 1200 }}
        >
          <motion.div
            animate={{ rotateX: [8, -6, 8], rotateY: [-10, 12, -10] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="relative rounded-[1.5rem] border border-white/10 bg-slate-950/55 p-4 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:rounded-[2rem] sm:p-6"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute inset-0 rounded-[1.5rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.1),transparent_38%)] sm:rounded-[2rem]" />

            <div className="relative mx-auto flex aspect-square max-w-[420px] items-center justify-center overflow-hidden rounded-[1.5rem] bg-[radial-gradient(circle_at_center,rgba(12,18,40,1)_0%,rgba(6,10,22,1)_65%,rgba(3,5,12,1)_100%)] sm:rounded-[2rem]">
              <motion.div
                className="absolute h-56 w-56 rounded-full border border-cyan-300/20 sm:h-72 sm:w-72"
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute h-40 w-40 rounded-full border border-fuchsia-300/25 sm:h-52 sm:w-52"
                animate={{ rotate: -360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              />

              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 h-28 w-28 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(143,224,255,0.95),rgba(14,76,125,0.95)_35%,rgba(5,17,37,1)_70%)] shadow-[0_0_60px_rgba(0,212,255,0.22)] sm:h-36 sm:w-36"
              >
                <div className="absolute inset-4 rounded-full border border-white/10" />
                <div className="absolute left-[-24px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(0,212,255,0.9)] sm:left-[-34px] sm:h-3 sm:w-3" />
              </motion.div>

              <div className="absolute bottom-3 left-3 max-w-[70%] rounded-2xl border border-white/10 bg-white/8 px-3 py-2 text-left backdrop-blur-md sm:bottom-8 sm:left-8 sm:px-4 sm:py-3">
                <div className="text-[10px] uppercase tracking-[0.35em] text-cyan-200/80">3D space cue</div>
                <div className="mt-1 text-xs text-white/80 sm:text-sm">Orbit, glow, and depth without extra clutter.</div>
              </div>

              <motion.div
                className="absolute right-4 top-6 h-10 w-10 rounded-full bg-fuchsia-400/25 blur-xl sm:right-8 sm:top-10 sm:h-14 sm:w-14"
                animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              <Sparkles className="absolute right-10 top-12 h-4 w-4 text-fuchsia-200" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
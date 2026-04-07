"use client"

import { motion } from "framer-motion"
import { BadgeCheck, CalendarDays, Cog, Megaphone, Palette, Shield } from "lucide-react"

const verticals = [
  {
    icon: CalendarDays,
    title: "Events",
    text: "Program flow, coordination timing, and on-ground event delivery.",
  },
  {
    icon: Shield,
    title: "Hospitality",
    text: "Guest handling, check-ins, support, and smooth experience management.",
  },
  {
    icon: Cog,
    title: "Logistics",
    text: "Movement planning, venue readiness, and operational support.",
  },
  {
    icon: Megaphone,
    title: "Marketing",
    text: "Outreach, promotion, registrations, and visibility across channels.",
  },
  {
    icon: Palette,
    title: "Design",
    text: "Visual identity, presentations, on-site assets, and polish.",
  },
  {
    icon: BadgeCheck,
    title: "Technology",
    text: "Tools, forms, dashboards, and technical support during execution.",
  },
]

export function VerticalsSection() {
  return (
    <section id="verticals" className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03),transparent_40%),linear-gradient(180deg,rgba(4,6,13,0.98),rgba(5,8,18,0.98))]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <div className="text-xs uppercase tracking-[0.4em] text-cyan-200/75">
            Verticals
          </div>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
            Clear teams, clear ownership.
          </h2>
          <p className="mt-4 text-sm leading-6 text-white/65 sm:text-base">
            The portal should make it obvious where a coordinator fits, without forcing them through a noisy presentation.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 xl:grid-cols-3">
          {verticals.map((vertical, index) => (
            <motion.div
              key={vertical.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-white/10 bg-white/6 p-6 backdrop-blur-xl"
            >
              <vertical.icon className="h-5 w-5 text-cyan-300" />
              <h3 className="mt-4 text-lg font-semibold text-white">{vertical.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/60">{vertical.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
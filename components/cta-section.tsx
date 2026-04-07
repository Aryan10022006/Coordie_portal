"use client"

import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const fields = [
  { label: "Full name", name: "fullName", type: "text", placeholder: "Your name" },
  { label: "Email address", name: "email", type: "email", placeholder: "name@college.edu" },
  { label: "Phone number", name: "phone", type: "tel", placeholder: "+91 98765 43210" },
  { label: "College / Institute", name: "college", type: "text", placeholder: "College name" },
]

const verticalOptions = [
  "Events",
  "Hospitality",
  "Logistics",
  "Marketing",
  "Design",
  "Technology",
]

export function CTASection() {
  return (
    <section id="registration" className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,212,255,0.12),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(233,30,140,0.12),transparent_26%),linear-gradient(180deg,rgba(6,10,22,0.98),rgba(7,12,28,0.98))]" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[1.6rem] border border-white/10 bg-white/6 p-5 backdrop-blur-xl sm:rounded-[2rem] sm:p-10"
        >
          <div className="mb-6 text-xs uppercase tracking-[0.4em] text-cyan-200/75">
            Coordinator registration
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-4xl">
            Register the details needed to onboard each coordinator cleanly.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 sm:text-base">
            Keep this form lean and practical so the team can sort coordinators by vertical and contact them quickly.
          </p>

          <form
            className="mt-8 grid gap-4 sm:grid-cols-2"
            onSubmit={(event) => event.preventDefault()}
          >
            {fields.map((field) => (
              <label key={field.name}>
                <span className="mb-2 block text-sm font-medium text-white/80">{field.label}</span>
                <input
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  required
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/20"
                />
              </label>
            ))}

            <label>
              <span className="mb-2 block text-sm font-medium text-white/80">Preferred vertical</span>
              <select
                name="vertical"
                required
                className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/20"
                defaultValue=""
              >
                <option value="" disabled>
                  Choose a vertical
                </option>
                {verticalOptions.map((vertical) => (
                  <option key={vertical} value={vertical}>
                    {vertical}
                  </option>
                ))}
              </select>
            </label>

            <label className="sm:col-span-2">
              <span className="mb-2 block text-sm font-medium text-white/80">Relevant experience or responsibilities</span>
              <textarea
                name="experience"
                rows={4}
                placeholder="Tell us about prior coordination, event, or leadership experience"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/20"
              />
            </label>

            <label>
              <span className="mb-2 block text-sm font-medium text-white/80">Availability</span>
              <select
                name="availability"
                required
                className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/20"
                defaultValue=""
              >
                <option value="" disabled>
                  Select availability
                </option>
                <option value="full">Full time</option>
                <option value="partial">Part time</option>
                <option value="weekends">Weekends only</option>
              </select>
            </label>

            <div className="sm:col-span-2 mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3 text-sm text-white/55">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-cyan-300" />
                <span>Use this to sort coordinators quickly before routing them into the right team.</span>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold tracking-[0.18em] text-white shadow-[0_12px_40px_rgba(0,0,0,0.25)]"
              >
                Submit registration
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>
          </form>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="rounded-[1.6rem] border border-white/10 bg-slate-950/45 p-5 backdrop-blur-xl sm:rounded-[2rem] sm:p-10"
        >
          <div className="text-xs uppercase tracking-[0.4em] text-fuchsia-200/75">
            What we capture
          </div>
          <ul className="mt-6 space-y-4 text-sm leading-6 text-white/70">
            <li>• Identity and contact details</li>
            <li>• College and department</li>
            <li>• Vertical preference</li>
            <li>• Availability and experience</li>
          </ul>

          <div className="mt-8 rounded-3xl border border-cyan-300/15 bg-cyan-300/8 p-5 text-sm text-white/72">
            Keep the form concise. The landing page should guide the user to the right coordinator path without clutter.
          </div>
        </motion.aside>
      </div>
    </section>
  )
}

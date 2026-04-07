"use client"

import { motion } from "framer-motion"

export function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 px-4 py-8 sm:px-6 sm:py-10 lg:px-12">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mx-auto flex max-w-6xl flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left"
      >
        <div>
          <div className="text-sm font-semibold tracking-[0.3em] text-white/85">CATM</div>
          <p className="mt-2 text-sm text-white/45">Techfest IIT Bombay coordinator portal</p>
        </div>

        <div className="text-sm text-white/45">Made with love by Techfest :)</div>
      </motion.div>
    </footer>
  )
}

"use client"

import { useEffect, useState } from "react"
import { motion, useSpring, useMotionValue } from "framer-motion"

export function CursorGlow() {
  const [isVisible, setIsVisible] = useState(false)
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  
  const springConfig = { damping: 25, stiffness: 200 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setIsVisible(true)
    }

    const hideCursor = () => setIsVisible(false)

    window.addEventListener("mousemove", moveCursor)
    window.addEventListener("mouseleave", hideCursor)

    return () => {
      window.removeEventListener("mousemove", moveCursor)
      window.removeEventListener("mouseleave", hideCursor)
    }
  }, [cursorX, cursorY])

  return (
    <>
      {/* Main glow effect */}
      <motion.div
        className="fixed pointer-events-none z-50 mix-blend-screen"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            opacity: isVisible ? 1 : 0,
            scale: isVisible ? 1 : 0.5,
          }}
          transition={{ duration: 0.2 }}
          className="relative"
        >
          {/* Outer glow */}
          <div className="absolute -inset-16 bg-[#e91e8c]/20 rounded-full blur-3xl" />
          {/* Middle glow */}
          <div className="absolute -inset-8 bg-[#e91e8c]/30 rounded-full blur-xl" />
          {/* Inner core */}
          <div className="w-4 h-4 bg-[#e91e8c] rounded-full blur-sm" />
        </motion.div>
      </motion.div>

      {/* Trail particles */}
      <motion.div
        className="fixed pointer-events-none z-40"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            opacity: isVisible ? 0.5 : 0,
          }}
          className="w-32 h-32 bg-[#6b21a8]/20 rounded-full blur-2xl"
        />
      </motion.div>
    </>
  )
}

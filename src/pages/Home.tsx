import { motion } from "framer-motion"
import { Hero } from "../components/sections/Hero"

export function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen"
    >
      <Hero />
    </motion.main>
  )
}
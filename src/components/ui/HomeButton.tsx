import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { HiHome } from "react-icons/hi"

export function HomeButton() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-6 right-6 z-50"
    >
      <Link
        to="/"
        className="flex items-center gap-2 px-5 py-2 rounded-xl 
        bg-slate-900/70 backdrop-blur-xl 
        border border-slate-700 
        text-slate-300 
        hover:text-white 
        hover:border-purple-500 
        hover:shadow-lg 
        hover:shadow-purple-500/20
        transition duration-300"
      >
        <HiHome size={18} />
        Home
      </Link>
    </motion.div>
  )
}
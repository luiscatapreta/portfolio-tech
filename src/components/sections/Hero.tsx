import { motion } from "framer-motion"
import { TechGlobe } from "../ui/TechGlobe"
import { Link } from "react-router-dom"
import { Navbar } from "../layout/Navbar"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">

      <Navbar />

      <TechGlobe />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/80 via-[#020617]/60 to-[#020617] pointer-events-none" />

      <div className="relative z-10 max-w-5xl text-center pt-24">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          Transformando ideias em{" "}
          <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
            produtos digitais escaláveis
          </span>{" "}
          com código de alto nível
        </motion.h1>
          
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-6 text-slate-400 text-lg md:text-xl"
        >
          Desenvolvedor Front-End especializado em React e TypeScript, focado em performance,
          arquitetura limpa e experiências que convertem.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-10 flex flex-col md:flex-row gap-4 justify-center"
        >
          <Link
            to="/projects"
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:scale-105 transition font-semibold inline-block"
          >
            Ver Projetos
          </Link>
          
          <Link
            to="/ethical-hacker"
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:scale-105 transition font-semibold inline-block"
          >
            Ethical Hacker
          </Link>

          <Link
            to="/contact"
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:scale-105 transition font-semibold inline-block"
          >
            Contato
          </Link>
        </motion.div>

      </div>

      {/* Nebulosa inferior */}
      <div className="absolute bottom-0 left-0 w-full h-[40vh] pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-[#030b1f] via-[#060f2b]/70 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(124,58,237,0.25),transparent_70%)] blur-3xl opacity-60" />
      </div>

    </section>
  )
}
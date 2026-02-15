import { motion } from "framer-motion"
import { FaGithub } from "react-icons/fa"
import { DeepSpace } from "../components/ui/DeepSpace"
import { HomeButton } from "../components/ui/HomeButton"


export function Projects() {
  const projects = [
    {
      title: "FacilitAgenda",
      description:
        "Sistema de agendamento de locações desenvolvido em Flutter + Firebase.",
      repo: "https://github.com/luiscatapreta/facilitaagenda",
      image: "/projects/facilitagenda.png",
      tech: ["Flutter", "Firebase", "Google Auth"],
    },
    {
      title: "Sistema de Frotas",
      description:
        "Aplicação Flutter para gerenciamento e contratos de veículos.",
      repo: "https://github.com/luiscatapreta/sistemafrotas",
      image: "/projects/frotas.png",
      tech: ["Flutter", "Firebase"],
    },
  ]

  return (
    <motion.main
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen w-full overflow-hidden"
    >
      <HomeButton />

      {/* 🌌 Fundo espacial */}
      <DeepSpace />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-40">

        {/* Título */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-20">
          Projetos em Destaque
        </h2>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition duration-300"
            >
              {/* Screenshot */}
              <div className="h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-110 transition duration-700 ease-out"
                />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-semibold mb-4 text-white">
                  {project.title}
                </h3>

                <p className="text-slate-400 mb-6">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* GitHub */}
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:scale-105 transition duration-300 font-semibold"
                >
                  <FaGithub />
                  Ver Repositório
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.main>
  )
}
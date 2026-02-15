import { motion } from "framer-motion"
import { MatrixBackground } from "../components/ui/MatrixBackground"
import { HomeButton } from "../components/ui/HomeButton"

<h1 style={{ color: "red" }}>TESTE</h1>
export function EthicalHacker() {
  const reports = [
    {
      company: "Riot Games",
      type: "Access Control Vulnerability",
      severity: "High",
      status: "Reportado e Corrigido",
      year: "2025",
      description:
        "Falha de controle de acesso identificada e reportada oficialmente via Responsible Disclosure.",
    },
    {
      company: "Progeo Geotecnia",
      type: "IDOR",
      severity: "Medium",
      status: "Reportado e Corrigido",
      year: "2021",
      description:
        "Acesso indevido a registros internos por manipulação de parâmetros. Mitigado após comunicação oficial.",
    },
    {
      company: "Big Bet Platform",
      type: "Authentication Logic Flaw",
      severity: "High",
      status: "Reportado e Corrigido",
      year: "2026",
      description:
        "Falha na lógica de autenticação permitindo potencial bypass. Corrigido após análise técnica.",
    },
  ]

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen text-white"
    >
    <HomeButton />

      {/* Fundo Matrix */}
      <MatrixBackground />

      {/* Overlay leve para melhorar leitura */}
      <div className="fixed inset-0 bg-black/70 -z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-center mb-6"
        >
          Ethical Hacker
        </motion.h1>

        <p className="text-center text-green-400 max-w-2xl mx-auto mb-20">
          Vulnerabilidades identificadas, reportadas oficialmente e corrigidas.
          Responsible Disclosure aplicada em todos os casos.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {reports.map((report, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className="bg-black/60 backdrop-blur-xl border border-green-500/20 rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-semibold mb-3 text-green-400">
                {report.company}
              </h3>

              <div className="flex flex-wrap gap-3 mb-4 text-sm">
                <span className="px-3 py-1 border border-green-500 rounded-full">
                  {report.type}
                </span>

                <span className="px-3 py-1 border border-red-500 rounded-full">
                  {report.severity}
                </span>

                <span className="px-3 py-1 border border-emerald-500 rounded-full">
                  {report.status}
                </span>

                <span className="px-3 py-1 border border-slate-600 rounded-full">
                  {report.year}
                </span>
              </div>

              <p className="text-slate-300">
                {report.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.main>
  )
}
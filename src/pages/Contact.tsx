import { useState, useRef, useEffect } from "react"

export default function Contact() {
  return (
    <div
      className="relative w-screen h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/xp.png')" }}
    >
      {/* Terminal Window */}
      <XPWindow />

      {/* Taskbar */}
      <XPTaskbar />
    </div>
  )
}

function XPWindow() {
  const initialBoot = [
    "MicroLuis Portifolio XP [Version 5.1.2600]",
    "Type help for more information.",
    "",
  ]

  const [history, setHistory] = useState<string[]>([])
  const [input, setInput] = useState("")
  const [booted, setBooted] = useState(false)
  const terminalRef = useRef<HTMLDivElement>(null)

  // 🔹 BOOT COM TIMER
  useEffect(() => {
    let i = 0

    const interval = setInterval(() => {
      setHistory(prev => [...prev, initialBoot[i]])
      i++

      if (i >= initialBoot.length) {
        clearInterval(interval)
        setBooted(true)
      }
    }, 600)

    return () => clearInterval(interval)
  }, [])

  // 🔹 AUTO SCROLL
  useEffect(() => {
    terminalRef.current?.scrollTo({
      top: terminalRef.current.scrollHeight,
      behavior: "smooth"
    })
  }, [history])

  const handleCommand = (command: string) => {
    const cmd = command.trim().toLowerCase()
    let output: string[] = []

    switch (cmd) {
      case "help":
        output = [
          "",
          "CLS        Limpar o cmd.",
          "DIR        Mostra todos os arquivos e pastas.",
          "EMAIL      Ver email.",
          "PHONE      Abrir WhatsApp.",
          "LINKEDIN   Abrir o perfil do LinkedIn.",
          "GITHUB     Abrir o perfil do GitHub.",
          "EXIT       Retornar para a página inicial.",
        ]
        break

      case "cls":
        setHistory(initialBoot)
        return

      case "dir":
        output = [
          "",
          " Directory of C:\\Documents and Settings\\Luis",
          "",
          "02/15/1987  10:00 AM    <DIR>          Projects",
          "02/15/1987  10:00 AM    <DIR>          Contact",
          "02/15/1987  10:00 AM               420 resume.txt",
        ]
        break

      case "email":
        output = ["", "luiscattapre@gmail.com"]
        break

      case "phone":
        output = ["", "Opening WhatsApp..."]
        setTimeout(() => {
          window.open("https://wa.me/5524999920632", "_blank")
        }, 1000)
        break

      case "linkedin":
        output = ["", "Opening LinkedIn..."]
        setTimeout(() => {
          window.open("https://linkedin.com/in/luis-catapreta-97b668229", "_blank")
        }, 1000)
        break

      case "github":
        output = ["", "Opening GitHub..."]
        setTimeout(() => {
          window.open("https://github.com/luiscatapreta", "_blank")
        }, 1000)
        break

      case "sudo hire luis":
        output = ["", "Access granted.", "Welcome to the team."]
        break

      case "exit":
        output = ["", "Exiting..."]
        setTimeout(() => {
          window.location.href = "/"
        }, 1000)
        break

      default:
        output = [
          "",
          `'${command}' is not recognized as an internal or external command,`,
          "operable program or batch file."
        ]
    }

    setHistory(prev => [
      ...prev,
      `C:\\Documents and Settings\\Luis> ${command}`,
      ...output,
    ])
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input)
      setInput("")
    }
  }

  return (
    <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[720px] border border-black shadow-2xl">

      {/* 🔵 XP TITLE BAR REALISTA */}
      <div className="bg-gradient-to-b from-[#5a8df8] to-[#245edb]
      text-white px-3 py-1 flex justify-between items-center text-sm
      border-b border-black">

        <span>C:\WINDOWS\system32\cmd.exe</span>

        <div className="flex gap-[2px]">
          <button className="w-[20px] h-[20px] bg-[#ece9d8] border border-black text-black text-xs">_</button>
          <button className="w-[20px] h-[20px] bg-[#ece9d8] border border-black text-black text-xs">□</button>
          <button className="w-[20px] h-[20px] bg-[#e81123] border border-black text-white text-xs">X</button>
        </div>
      </div>

      {/* ⚫ TERMINAL */}
      <div
        ref={terminalRef}
        className="bg-black text-[#00ff00] font-mono p-3 h-[420px] overflow-y-auto text-[14px]"
      >
        {history.map((line, index) => (
          <div key={index}>{line}</div>
        ))}

        {booted && (
          <div className="flex items-center">
            <span>C:\Documents and Settings\Luis&gt;</span>
            <input
              className="bg-black text-[#00ff00] outline-none ml-1 flex-1 caret-transparent"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
            />
            {/* CURSOR BLOCO XP */}
            <span className="ml-[2px] w-[8px] h-[16px] bg-[#00ff00] animate-pulse" />
          </div>
        )}
      </div>
    </div>
  )
}

function XPTaskbar() {
  const [time, setTime] = useState(new Date())
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {open && <StartMenu close={() => setOpen(false)} />}

      <div className="absolute bottom-0 w-full h-[30px] bg-gradient-to-t from-[#245edb] via-[#3a6be0] to-[#5b8df5] flex items-center px-1 shadow-inner">

        {/* START BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="h-[26px] px-6 rounded-r-full text-white font-bold text-sm
          bg-gradient-to-b from-[#3edb3e] via-[#2fa72f] to-[#1c7f1c]
          border border-black shadow-inner active:translate-y-[1px]"
        >
          start
        </button>

        {/* Active Tab */}
        <div className="ml-2 h-[24px] px-4 text-black text-sm flex items-center
        bg-gradient-to-b from-[#f6faff] to-[#bcd3ff]
        border border-[#4a6cc3] shadow-inner">
          cmd.exe
        </div>

        {/* CLOCK */}
        <div className="ml-auto text-white text-sm pr-4">
          {time.toLocaleTimeString()}
        </div>
      </div>
    </>
  )
}

function StartMenu({ close }: { close: () => void }) {
  const openLink = (url: string) => {
    window.open(url, "_blank")
    close()
  }

  return (
    <div className="absolute bottom-[30px] left-0 w-[380px] h-[420px]
    border border-black shadow-2xl flex">

      {/* LEFT BLUE PANEL */}
      <div className="w-[120px] bg-gradient-to-b from-[#245edb] to-[#0c2d83] text-white p-3 flex flex-col justify-between">
        <div>
          <p className="font-bold text-lg">Luis</p>
        </div>

        <div className="text-sm opacity-80">
          Windows XP
        </div>
      </div>

      {/* RIGHT WHITE PANEL */}
      <div className="flex-1 bg-[#000000] p-2 text-sm">

        <XPItem icon="📧" text="Email" onClick={() => openLink("mailto:luiscattapre@gmail.com")} />
        <XPItem icon="📱" text="Telefone" onClick={() => openLink("https://wa.me/5524999920632")} />
        <XPItem icon="🔗" text="LinkedIn" onClick={() => openLink("https://linkedin.com/in/luis-catapreta-97b668229")} />
        <XPItem icon="💻" text="GitHub" onClick={() => openLink("https://github.com/luiscatapreta")} />

        <div className="border-t mt-4 pt-2">
          <XPItem icon="🚪" text="Home" onClick={() => window.location.href = "/"} />
        </div>
      </div>
    </div>
  )
}

function XPItem({
  icon,
  text,
  onClick
}: {
  icon: string
  text: string
  onClick: () => void
}) {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-3 px-2 py-1 hover:bg-[#316ac5] hover:text-white cursor-pointer"
    >
      <span>{icon}</span>
      <span>{text}</span>
    </div>
  )
}


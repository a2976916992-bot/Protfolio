import { ArrowUpRight, Download, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { BrandLogo } from './BrandLogo'
import { GeometricBackground } from './GeometricBackground'

const tags = ['3D 建模', '视觉设计', '电商渲染', 'AI Agent', 'Vibe Coding']

export function Hero() {
  return (
    <section id="hero" className="relative flex min-h-dvh items-center overflow-hidden px-5 pt-28 md:px-8">
      <GeometricBackground />
      <div className="relative mx-auto grid w-full max-w-7xl gap-12 py-20 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
        <motion.div
          className="min-w-0"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-7 inline-flex max-w-full items-center gap-2 border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-[10px] uppercase leading-5 tracking-[0.12em] text-cyan-200 sm:text-xs sm:tracking-[0.2em]">
            <Sparkles size={15} aria-hidden="true" />
            <span className="min-w-0">ZHOU ZHIPENG / AI AGENT WORKFLOW EXPLORER</span>
          </div>
          <h1 className="hero-title max-w-5xl text-white">
            <span className="block text-[clamp(2.55rem,10.6vw,2.9rem)] leading-[0.82] md:text-[clamp(4.2rem,8.8vw,8.9rem)]">ModelScience</span>
            <span className="mt-4 block max-w-4xl text-[clamp(2.25rem,9.5vw,2.75rem)] leading-[0.88] text-zinc-500 md:text-[clamp(3.1rem,6.5vw,6.7rem)]">
              AI agent
              <span className="block">vibe coding.</span>
            </span>
          </h1>
          <p className="mt-7 max-w-full break-words text-lg leading-9 text-zinc-300 md:max-w-2xl">
            我从 3D 建模、产品渲染和电商视觉做起，现在把 Codex、Claude、Gemini、Google Flow、可灵 AI 与 Seedance 2.0 放进设计流程，用它们辅助网页界面、作品集系统和视频概念落地。
          </p>
          <div className="mt-8 flex max-w-full flex-wrap gap-3">
            {tags.map((tag) => (
              <span key={tag} className="border border-white/10 bg-white/[0.035] px-4 py-2 text-sm text-zinc-300">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#works"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-cyan-300/60 bg-[#06242d] px-6 py-3 text-sm font-bold text-cyan-50 shadow-[0_0_30px_rgba(34,211,238,0.18)] transition hover:border-white/70 hover:bg-white hover:text-black"
            >
              查看作品
              <ArrowUpRight size={18} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-violet-300/60 hover:bg-violet-400/10"
            >
              <Download size={18} aria-hidden="true" />
              联系我
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative isolate"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative min-h-[430px] overflow-hidden border border-white/10 bg-white/[0.018]">
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.12),transparent_34%),radial-gradient(circle_at_34%_68%,rgba(139,92,246,0.12),transparent_32%)]" />
            <svg className="absolute inset-0 z-0 h-full w-full opacity-70" viewBox="0 0 620 430" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <path d="M66 212C162 176 218 276 310 212S458 144 548 188" fill="none" stroke="rgba(103,232,249,0.28)" strokeWidth="1.2" />
              <path d="M86 320C188 250 228 138 340 170S464 310 560 242" fill="none" stroke="rgba(196,181,253,0.22)" strokeWidth="1" />
              <path d="M142 88C244 142 340 80 444 130" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              <circle cx="130" cy="214" r="4" fill="#67e8f9" />
              <circle cx="310" cy="212" r="5" fill="#f8fafc" />
              <circle cx="494" cy="183" r="4" fill="#c4b5fd" />
              <circle cx="210" cy="290" r="3.5" fill="#c4b5fd" />
              <circle cx="444" cy="292" r="3.5" fill="#67e8f9" />
            </svg>
            <div className="absolute inset-x-12 top-1/2 z-0 h-px bg-gradient-to-r from-transparent via-cyan-100/20 to-transparent" />
            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <BrandLogo variant="hero" />
            </div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
            <div className="border border-cyan-300/40 bg-[#061c22] p-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-200">Modeling</p>
              <p className="mt-3 text-lg font-semibold leading-7 text-white">角色建模 / 产品建模 / 材质灯光 / 渲染表现</p>
            </div>
            <div className="border border-white/10 bg-black/35 p-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">Visual Design</p>
              <p className="mt-3 text-lg font-semibold leading-7 text-zinc-200">Amazon 产品图 / 详情页节奏 / 卖点拆解 / 版式整理</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

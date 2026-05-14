import { useState } from 'react'
import { motion } from 'framer-motion'
import { skillGroups } from '../data/skills'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  const [active, setActive] = useState(0)
  const selected = skillGroups[active]

  return (
    <section id="skills" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills"
          title="软件能力不只是一串工具名，重点是它们能接到具体项目里。"
          description="建模、渲染、电商视觉、视频包装和 AI 辅助创作都在同一条工作线上：先把画面做对，再把表达做清楚。"
        />
        <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="grid gap-3">
            {skillGroups.map((group, index) => (
              <button
                key={group.title}
                type="button"
                onClick={() => setActive(index)}
                className={`min-h-16 border px-5 py-4 text-left transition ${
                  active === index
                    ? 'border-cyan-300/60 bg-[#06242d] text-white'
                    : 'border-white/10 bg-white/[0.025] text-zinc-400 hover:border-white/25 hover:text-white'
                }`}
                aria-pressed={active === index}
              >
                <span className="font-mono text-xs uppercase tracking-[0.18em]">0{index + 1}</span>
                <span className="ml-4 text-base font-semibold">{group.title}</span>
              </button>
            ))}
          </div>
          <motion.div
            key={selected.title}
            className="relative overflow-hidden border border-white/10 bg-white/[0.035] p-7 md:p-9"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="absolute right-8 top-8 h-28 w-28 rotate-45 border border-violet-300/20" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">核心能力</p>
            <h3 className="mt-4 text-3xl font-semibold text-white">{selected.title}</h3>
            <p className="mt-5 max-w-2xl leading-8 text-zinc-400">{selected.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {selected.skills.map((skill) => (
                <span key={skill} className="border border-white/10 bg-black/30 px-4 py-2 text-sm text-zinc-200">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

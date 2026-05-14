import { motion } from 'framer-motion'
import { experiences } from '../data/experience'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Experience"
          title="从角色建模、电商视觉，到 AI Agent 交互研发。"
          description="早期做游戏角色模型和虚拟形象，后来做工艺图稿、Amazon 产品视觉。现在我把 AI Agent 放进设计流程里，用它辅助网页搭建、交互推演和视觉方案整理。"
        />
        <div className="relative border-l border-white/10 pl-6 md:pl-10">
          {experiences.map((item, index) => (
            <motion.article
              key={`${item.period}-${item.role}`}
              className="relative pb-12 last:pb-0"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="absolute -left-[31px] top-1 h-4 w-4 border border-cyan-300 bg-black md:-left-[47px]" />
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">{item.period}</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">{item.role}</h3>
              <p className="mt-1 text-sm text-zinc-500">{item.company}</p>
              <p className="mt-5 max-w-3xl leading-8 text-zinc-400">{item.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.outcomes.map((outcome) => (
                  <span key={outcome} className="border border-white/10 bg-white/[0.025] px-3 py-1.5 text-sm text-zinc-300">
                    {outcome}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

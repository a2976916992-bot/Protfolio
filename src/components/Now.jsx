import { Bot, Clapperboard, Workflow } from 'lucide-react'
import { motion } from 'framer-motion'
import { SectionHeading } from './SectionHeading'

const nowItems = [
  {
    icon: Bot,
    title: 'Codex / Claude',
    text: '使用 AI 编码 Agent 进行需求规划、组件搭建、UI 迭代、代码重构，并把粗略想法推进成可运行的网页。',
  },
  {
    icon: Workflow,
    title: 'Vibe Coding',
    text: '探索更流动的创意开发方式：先描述意图，再查看结果、批注界面、快速修改，并持续迭代体验。',
  },
  {
    icon: Clapperboard,
    title: 'AI 视频工具',
    text: '测试 Google Flow、可灵 AI 和 Seedance 2.0，用于镜头概念、场景方向、视觉参考和视频生成实验。',
  },
]

export function Now() {
  return (
    <section id="now" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Now" title="最近的关注点：用 AI Agent 把创意、代码、视觉和视频生成连接成一套工作流。" />
        <div className="grid gap-5 md:grid-cols-3">
          {nowItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.title}
                className="border border-white/10 bg-zinc-950/80 p-6"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <Icon className="text-cyan-200" size={24} aria-hidden="true" />
                <h3 className="mt-8 text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 leading-8 text-zinc-400">{item.text}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

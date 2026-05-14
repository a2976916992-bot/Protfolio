import { Bot, Code2, Film, MapPin, Palette, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'
import { SectionHeading } from './SectionHeading'

const cards = [
  {
    icon: Bot,
    title: '建模与角色设计',
    text: '从游戏低模、角色手绘和 3D 建模开始，长期围绕角色比例、造型结构、灰模细节和画面呈现做练习。',
  },
  {
    icon: Code2,
    title: '电商视觉设计',
    text: '做过 Amazon 产品图、A+ 页面、平板保护壳等 3C 配件视觉，熟悉卖点拆解、长图节奏和产品材质表达。',
  },
  {
    icon: Film,
    title: 'AI 辅助创作',
    text: '正在把 ChatGPT、Gemini、ComfyUI、MJ、可灵和视频生成工具接入自己的设计流程，用 AI 提高构思和落地速度。',
  },
]

const learningStages = [
  {
    period: '2020 - 2022',
    title: '建模与角色基础',
    description: '从低模、角色比例和服饰结构开始，练习把二维设定转成可看的三维模型。',
    points: ['3ds Max / Maya', 'ZBrush 雕刻', 'SP / Arnold'],
  },
  {
    period: '2023 - 2025',
    title: '产品渲染与电商视觉',
    description: '把建模能力放到产品表达里，处理材质、灯光、卖点拆解和详情页节奏。',
    points: ['C4D / Blender', 'Amazon 产品图', '长图 / A+ 页面'],
  },
  {
    period: '2026 - 现在',
    title: 'AI Agent 交互应用',
    description: '用 AI 辅助整理需求、搭建页面和推进设计方案，让工作流程更快也更清楚。',
    points: ['Codex / Claude', 'Vibe coding', '交互原型'],
  },
]

export function About() {
  return (
    <section id="about" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About Me"
          title="我是周志鹏，视觉传达专业出身，主要做视觉设计与 AI Agent 交互。"
          description="我住在广东省江门市蓬江区，毕业于广东东软学院。早期做角色和产品建模，后来进入电商产品渲染，也做过 AI 辅助创作。现在开始通过 AI 提升自己各方面的能力，并把它应用在工作当中。"
        />
        <div className="mb-6 grid gap-5 lg:grid-cols-[0.72fr_1.28fr]">
          <motion.article
            className="border border-white/10 bg-white/[0.035] p-7"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55 }}
          >
            <div className="mb-8 flex h-12 w-12 items-center justify-center border border-cyan-300/30 text-cyan-200">
              <MapPin size={22} aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-semibold text-white">个人信息</h3>
            <div className="mt-5 space-y-3 text-sm leading-7 text-zinc-400">
              <p>广东佛山 / 视觉传达设计</p>
              <p>广东东软学院 / 2024 届</p>
              <p>手机：+86 13376664720</p>
              <p>微信：a2976916992</p>
            </div>
          </motion.article>
          <motion.article
            className="relative overflow-hidden border border-white/10 bg-white/[0.035] p-7"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold text-white">能力进阶路线</h3>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-500">
                  把学习和工作经历拆成三个阶段：先打建模基础，再进入产品视觉，最后把 AI Agent 放进日常设计流程。
                </p>
              </div>
              <div className="hidden h-12 w-12 items-center justify-center border border-cyan-300/30 text-cyan-200 md:flex">
                <TrendingUp size={22} aria-hidden="true" />
              </div>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {learningStages.map((stage, index) => (
                <div key={stage.period} className="relative border border-white/10 bg-black/25 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-xs tracking-[0.2em] text-cyan-300">{stage.period}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-cyan-300/30 font-mono text-xs text-cyan-200">
                      0{index + 1}
                    </span>
                  </div>
                  <h4 className="mt-5 text-lg font-semibold leading-7 text-white">{stage.title}</h4>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{stage.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {stage.points.map((point) => (
                      <span key={point} className="border border-white/10 bg-white/[0.035] px-2.5 py-1.5 text-xs text-zinc-300">
                        {point}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1fr]">
              <div className="border border-cyan-300/20 bg-cyan-300/[0.04] p-5">
                <div className="flex items-center gap-3 text-cyan-200">
                  <Bot size={20} aria-hidden="true" />
                  <h4 className="font-semibold text-white">建模能力</h4>
                </div>
                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  角色、产品和场景建模，能从造型结构、比例、材质到渲染表现一路推进。
                </p>
              </div>
              <div className="border border-cyan-300/20 bg-cyan-300/[0.04] p-5">
                <div className="flex items-center gap-3 text-cyan-200">
                  <Palette size={20} aria-hidden="true" />
                  <h4 className="font-semibold text-white">视觉设计能力</h4>
                </div>
                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  关注产品卖点、页面节奏和画面信息层级，适合电商图、详情页和作品集表达。
                </p>
              </div>
            </div>
          </motion.article>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon
            return (
              <motion.article
                key={card.title}
                className="group relative overflow-hidden border border-white/10 bg-white/[0.035] p-7"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rotate-45 border border-white/10 transition group-hover:border-cyan-300/40" />
                <div className="mb-10 flex h-12 w-12 items-center justify-center border border-cyan-300/30 text-cyan-200">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-semibold text-white">{card.title}</h3>
                <p className="mt-5 leading-8 text-zinc-400">{card.text}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

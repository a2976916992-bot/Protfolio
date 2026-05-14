import { Bot, Mail, MessageSquare, Send } from 'lucide-react'
import { motion } from 'framer-motion'

const links = [
  { label: 'QQ Email', value: '2976916992@qq.com', href: 'mailto:2976916992@qq.com', icon: Mail },
  { label: 'Google mail', value: 'a2976916992@gmail.com', href: 'mailto:a2976916992@gmail.com', icon: Mail },
  { label: 'Phone', value: '+86 13376664720', href: 'tel:+8613376664720', icon: Bot },
  { label: 'WeChat', value: 'a2976916992', href: 'mailto:a2976916992@gmail.com', icon: MessageSquare },
]

export function Contact() {
  return (
    <footer id="contact" className="px-5 pb-10 pt-24 md:px-8 md:pt-32">
      <motion.div
        className="mx-auto max-w-7xl overflow-hidden border border-white/10 bg-white/[0.035] p-7 md:p-12"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55 }}
      >
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">Contact</p>
            <h2 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight text-white md:text-6xl">
              欢迎交流建模、电商视觉和 AI 辅助创作。
            </h2>
            <p className="mt-6 max-w-2xl leading-8 text-zinc-400">
              我可以参与 3D 角色与产品建模、Amazon 产品图和详情页视觉，也愿意继续探索 AI 工具在设计流程里的实际用法。
            </p>
          </div>
          <div className="grid gap-3">
            {links.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="group flex min-h-16 items-center justify-between border border-white/10 bg-black/25 px-5 py-4 transition hover:border-cyan-300/45 hover:bg-cyan-300/10"
                >
                  <span className="flex items-center gap-4">
                    <Icon size={20} className="text-cyan-200" aria-hidden="true" />
                    <span>
                      <span className="block text-sm font-semibold text-white">{link.label}</span>
                      <span className="block text-sm text-zinc-500">{link.value}</span>
                    </span>
                  </span>
                  <Send size={17} className="text-zinc-500 transition group-hover:text-cyan-200" aria-hidden="true" />
                </a>
              )
            })}
          </div>
        </div>
        <div className="mt-14 border-t border-white/10 pt-6 text-sm text-zinc-500">
          ModelScience / 周志鹏 / 视觉传达设计
        </div>
      </motion.div>
    </footer>
  )
}

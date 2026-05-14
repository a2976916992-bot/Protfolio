import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Layers3, ScanSearch, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { works } from '../data/works'
import { SectionHeading } from './SectionHeading'

export function Works() {
  const [selectedWork, setSelectedWork] = useState(null)

  return (
    <section id="works" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Selected Works"
          title="建模能力与 Amazon 电商视觉设计作品"
          description="前半部分展示角色建模、CG 角色设定和同人风格创作；后半部分展示 Amazon 场景下的产品长图、卖点表达和详情页视觉设计。"
        />

        <motion.div
          className="mb-9 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-3"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
        >
          {[
            ['8', 'Assets works'],
            ['100%', 'Source matched'],
            ['Modal', 'Full detail view'],
          ].map(([value, label]) => (
            <div key={label} className="bg-black/80 p-5">
              <p className="font-mono text-2xl text-white">{value}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">{label}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {works.map((work, index) => (
            <motion.button
              key={work.title}
              type="button"
              onClick={() => setSelectedWork(work)}
              className="group relative cursor-pointer overflow-hidden border border-white/10 bg-zinc-950/80 text-left transition duration-300 hover:-translate-y-2 hover:border-cyan-300/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.04 }}
              aria-label={`查看作品详情：${work.title}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden border-b border-white/10 bg-black">
                <img
                  src={work.cover}
                  alt={`${work.title} preview`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute left-4 top-4 flex items-center gap-2 border border-white/10 bg-black/55 px-3 py-2 text-xs text-zinc-200 backdrop-blur">
                  <ScanSearch size={14} aria-hidden="true" />
                  {work.page}
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="border border-white/10 bg-black/55 px-3 py-1.5 text-xs text-white backdrop-blur">
                    {work.category}
                  </span>
                  <span className="grid h-10 w-10 place-items-center border border-cyan-200/25 bg-cyan-300/10 text-cyan-100 backdrop-blur transition group-hover:border-cyan-200/60 group-hover:bg-cyan-300/20">
                    <Layers3 size={18} aria-hidden="true" />
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-cyan-300">{work.year} / Assets</p>
                    <h3 className="mt-3 text-xl font-semibold leading-snug text-white">{work.title}</h3>
                  </div>
                  <ArrowUpRight className="mt-1 shrink-0 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-200" size={22} aria-hidden="true" />
                </div>
                <p className="mt-4 leading-7 text-zinc-400">{work.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {work.tags.map((tag) => (
                    <span key={tag} className="border border-white/10 px-3 py-1.5 text-xs text-zinc-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
      <WorkDetailModal work={selectedWork} onClose={() => setSelectedWork(null)} />
    </section>
  )
}

function WorkDetailModal({ work, onClose }) {
  const mobileCloseButtonRef = useRef(null)
  const desktopCloseButtonRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!work) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => {
      const closeButton = window.matchMedia('(min-width: 1024px)').matches
        ? desktopCloseButtonRef.current
        : mobileCloseButtonRef.current
      closeButton?.focus()
    })

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [work, onClose])

  const modalTransition = reducedMotion
    ? { duration: 0.01 }
    : { type: 'spring', stiffness: 170, damping: 24, mass: 0.8 }

  return (
    <AnimatePresence>
      {work ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/78 px-3 py-3 backdrop-blur-md sm:items-center sm:px-6 sm:py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.22 }}
          onClick={onClose}
        >
          <motion.div
            className="relative grid max-h-[92dvh] w-full max-w-6xl overflow-hidden border border-white/15 bg-[#050607]/95 shadow-[0_32px_120px_rgba(0,0,0,0.72)] lg:grid-cols-[minmax(0,1.35fr)_minmax(330px,0.65fr)]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-detail-title"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 34, scale: 0.96 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
            transition={modalTransition}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative min-h-0 overflow-y-auto bg-black lg:max-h-[92dvh]">
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-black/75 px-4 py-3 backdrop-blur md:hidden">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-200">{work.page}</span>
                <button
                  ref={mobileCloseButtonRef}
                  type="button"
                  onClick={onClose}
                  className="grid min-h-11 min-w-11 place-items-center border border-white/10 bg-white/[0.04] text-white transition hover:border-cyan-200/50 hover:bg-cyan-300/10"
                  aria-label="关闭作品详情"
                >
                  <X size={19} aria-hidden="true" />
                </button>
              </div>
              <motion.img
                src={work.detailImage || work.cover}
                alt={`${work.title} 项目大图`}
                className="block h-auto w-full bg-zinc-950"
                decoding="async"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <aside className="relative flex min-h-0 flex-col border-t border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_34%),#07080a] p-6 lg:max-h-[92dvh] lg:overflow-y-auto lg:border-l lg:border-t-0 lg:p-8">
              <button
                ref={desktopCloseButtonRef}
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 hidden min-h-11 min-w-11 place-items-center border border-white/10 bg-white/[0.04] text-white transition hover:border-cyan-200/50 hover:bg-cyan-300/10 lg:grid"
                aria-label="关闭作品详情"
              >
                <X size={19} aria-hidden="true" />
              </button>

              <div className="pr-0 lg:pr-14">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
                  {work.page} / {work.year}
                </p>
                <h3 id="work-detail-title" className="mt-4 text-2xl font-semibold leading-tight text-white md:text-4xl">
                  {work.title}
                </h3>
                <p className="mt-5 leading-8 text-zinc-300">{work.description}</p>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="border border-white/10 bg-black/28 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">Category</p>
                  <p className="mt-2 text-sm font-semibold text-white">{work.category}</p>
                </div>
                <div className="border border-white/10 bg-black/28 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">Asset</p>
                  <p className="mt-2 text-sm font-semibold text-white">Detail View</p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {work.tags.map((tag) => (
                  <span key={tag} className="border border-cyan-100/15 bg-cyan-300/[0.04] px-3 py-1.5 text-xs text-cyan-50">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">Interaction</p>
                <p className="mt-3 leading-7 text-zinc-400">
                  滚动查看完整长图，按 Esc、点击遮罩或右上角按钮都可以关闭。
                </p>
              </div>
            </aside>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

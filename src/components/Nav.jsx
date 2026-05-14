import { BrandLogo } from './BrandLogo'

const navItems = [
  { label: '关于我', href: '#about' },
  { label: '作品集', href: '#works' },
  { label: '经历', href: '#experience' },
  { label: '能力', href: '#skills' },
  { label: '近况', href: '#now' },
  { label: '联系', href: '#contact' },
]

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/55 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8" aria-label="Primary">
        <a
          href="#hero"
          className="inline-flex items-center text-white transition hover:opacity-85"
          aria-label="ModelScience Home"
        >
          <BrandLogo variant="nav" />
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-zinc-300 transition hover:text-white">
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="mailto:a2976916992@gmail.com"
          className="min-h-11 rounded-full border border-cyan-300/40 px-5 py-2.5 text-sm font-medium text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/10"
        >
          联系合作
        </a>
      </nav>
    </header>
  )
}

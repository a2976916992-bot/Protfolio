const logoSize = {
  nav: 'h-12 w-12 md:h-14 md:w-14',
  hero: 'h-72 w-72 sm:h-80 sm:w-80 lg:h-[360px] lg:w-[360px]',
  panel: 'h-24 w-24 md:h-32 md:w-32',
}

export function BrandLogo({ variant = 'hero' }) {
  return (
    <img
      src="/modelscience-logo.png"
      alt="ModelScience"
      className={`${logoSize[variant]} object-contain`}
      loading="eager"
    />
  )
}

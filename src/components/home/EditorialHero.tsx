import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { m, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { heroConcepts, heroProjects } from '@/data/projects'

const navigation = [['Karya', '#karya'], ['Profil', '#profil'], ['Layanan', '#layanan'], ['Kontak', '#kontak']]
const ease = [0.16, 1, 0.3, 1] as const

type EditorialHeroProps = { menuOpen: boolean; onMenuToggle: () => void; onNavigate: () => void }

export function EditorialHero({ menuOpen, onMenuToggle, onNavigate }: EditorialHeroProps) {
  const reduceMotion = useReducedMotion()
  const opened = false
  const splashDone = false
  const [projectIndex, setProjectIndex] = useState(0)
  const [conceptIndex, setConceptIndex] = useState(0)
  const [outlineDone, setOutlineDone] = useState(false)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const springX = useSpring(pointerX, { stiffness: 55, damping: 18 })
  const springY = useSpring(pointerY, { stiffness: 55, damping: 18 })
  const nameX = useTransform(springX, (value) => value * -10)
  const nameY = useTransform(springY, (value) => value * -4)
  const projectX = useTransform(springX, (value) => value * 16)
  const project = heroProjects[projectIndex]
  const transition = reduceMotion ? { duration: 0 } : { duration: 0.8, ease }
  const splashDelay = 0
  const splashDuration = 1
  const splashEase = [0.42, 0, 0.58, 1] as const
  const splashHidden = { clipPath: 'inset(0 100% 0 0)' }
  const splashVisible = { clipPath: 'inset(0 0% 0 0)' }
  const splashTransition = (delay: number) => (reduceMotion ? { duration: 0 } : { delay, duration: splashDuration, ease: splashEase })
  const splashSvgClass =
    "col-start-1 row-start-1 block h-auto w-[min(90vw,172svh,800px)] fill-[var(--off-white)] font-['Inter_Variable',Arial,sans-serif] text-[190px] font-black tracking-[-12px]"

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(() => setConceptIndex((index) => (index + 1) % heroConcepts.length), 3200)
    return () => window.clearInterval(timer)
  }, [reduceMotion])

  const moveProject = (direction: number) => setProjectIndex((index) => (index + direction + heroProjects.length) % heroProjects.length)
  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || window.matchMedia('(hover: hover) and (pointer: fine)').matches === false) return
    pointerX.set((event.clientX / window.innerWidth) * 2 - 1)
    pointerY.set((event.clientY / window.innerHeight) * 2 - 1)
  }

  return (
    <section id="utama" className="editorial-hero" aria-labelledby="hero-title" onPointerMove={handlePointerMove}>
      {!splashDone && (
        <div
          className="fixed inset-0 z-30 grid place-items-center overflow-hidden bg-[#E5E4E2] motion-reduce:hidden"
          aria-label="Selda Salma"
        >
          <motion.svg
            className={splashSvgClass}
            viewBox="0 0 800 380"
            role="img"
            aria-label="Selda Salma"
            initial={reduceMotion ? false : splashHidden}
            animate={splashVisible}
            transition={splashTransition(splashDelay)}
            onAnimationComplete={() => setOutlineDone(true)}
          >
            <defs>
              <filter id="splash-ink-outline" colorInterpolationFilters="sRGB">
                <feMorphology in="SourceAlpha" operator="erode" radius="2" result="inside" />
                <feComposite in="SourceGraphic" in2="inside" operator="out" />
              </filter>
              <filter id="splash-ink-outline-selda" colorInterpolationFilters="sRGB">
                <feMorphology in="SourceAlpha" operator="erode" radius="2" result="inside" />
                <feComposite in="SourceAlpha" in2="inside" operator="out" result="ring" />
                <feFlood floodColor="#ff6b1a" result="accent" />
                <feComposite in="accent" in2="ring" operator="in" />
              </filter>
            </defs>
            <g filter="url(#splash-ink-outline)">
              <text x="50%" y="168" textAnchor="middle" fill="#252525" letterSpacing="8">SELDA</text>
            </g>
            <g filter="url(#splash-ink-outline)">
              <text x="50%" y="250" textAnchor="middle" fill="#ff6b1a" className="fill-[var(--splash-accent)]" fontSize="99" letterSpacing="2">PORTOFOLIO</text>
            </g>
          </motion.svg>
          <motion.svg
            className={splashSvgClass}
            viewBox="0 0 800 380"
            aria-hidden="true"
            initial={reduceMotion ? false : splashHidden}
            animate={outlineDone ? splashVisible : splashHidden}
            transition={splashTransition(0)}
          >
            <text x="50%" y="168" textAnchor="middle" fill="#252525" letterSpacing="8">SELDA</text>
            <text x="50%" y="250" textAnchor="middle" fill="#ff6b1a" className="fill-[var(--splash-accent)]" fontSize="99" letterSpacing="2">PORTOFOLIO</text>
          </motion.svg>
        </div>
      )}
      <header className="editorial-header">
        <a className="wordmark" href="#utama" onClick={onNavigate}>SELDA<span>SALMA</span></a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={onMenuToggle}>{menuOpen ? 'Tutup' : 'Menu'}</button>
        <nav id="main-navigation" className={menuOpen ? 'is-open' : ''} aria-label="Navigasi utama">
          {navigation.map(([label, href]) => <a key={href} href={href} onClick={onNavigate}>{label}</a>)}
        </nav>
      </header>
      <div className="editorial-stage">
        <m.div className="editorial-name" aria-hidden="true" style={{ x: nameX, y: nameY }}>
          <span>SELDA</span><span>SALMA</span>
        </m.div>
        <m.div className="editorial-intro" initial={{ opacity: 0, y: 18 }} animate={opened ? { opacity: 1, y: 0 } : undefined} transition={{ ...transition, delay: reduceMotion ? 0 : 0.18 }}>
          <p className="kicker">Portfolio arsitektur</p><h1 id="hero-title">Ruang yang dibentuk untuk cara hidup yang nyata.</h1>
          <p>Selda Architecture menyusun ruang, material, dan cahaya menjadi pengalaman yang dapat dihuni.</p>
          <div className="hero-actions"><a className="button button-primary" href="#karya">Lihat karya terpilih</a><a className="text-link" href="#kontak">Diskusikan proyek Anda</a></div>
        </m.div>
        <m.article className="editorial-project" initial={{ opacity: 0, x: 28 }} animate={opened ? { opacity: 1, x: 0 } : undefined} transition={{ ...transition, delay: reduceMotion ? 0 : 0.3 }} style={{ x: projectX }} aria-live="polite">
          <div className="editorial-project-image placeholder-image" role="img" aria-label="Placeholder visual proyek contoh"><span>Visual proyek</span><small>Aset produksi diperlukan</small></div>
          <p>{project.label}</p><h2>{project.title}</h2><strong>{project.discipline}</strong><span>{project.description}</span>
          <div className="hero-carousel-controls"><button type="button" aria-label="Studi proyek sebelumnya" onClick={() => moveProject(-1)}><ChevronLeft aria-hidden /></button><span>{projectIndex + 1} / {heroProjects.length}</span><button type="button" aria-label="Studi proyek berikutnya" onClick={() => moveProject(1)}><ChevronRight aria-hidden /></button></div>
        </m.article>
        <m.aside className="hero-concept" initial={{ opacity: 0, y: 14 }} animate={opened ? { opacity: 1, y: 0 } : undefined} transition={{ ...transition, delay: reduceMotion ? 0 : 0.42 }}><p className="kicker">Catatan konsep</p><p>{heroConcepts[conceptIndex]}</p></m.aside>
      </div>
    </section>
  )
}

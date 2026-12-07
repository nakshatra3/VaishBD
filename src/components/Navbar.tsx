import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navigation, site } from '../data/birthdayContent'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section currently on screen.
  useEffect(() => {
    const sections = navigation
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.body.classList.add('locked')
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    // wait for the mobile menu to release the scroll lock
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }))
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 transition-all duration-500 ${open ? 'z-[75]' : 'z-50'} ${
        scrolled ? 'bg-ivory/85 shadow-[0_1px_0_rgb(179_143_85/0.25)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8" aria-label="Sections">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="flex items-center gap-2.5"
          aria-label="Back to the top"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/60 font-serif text-xl italic text-burgundy">
            {site.monogram}
          </span>
          <span className="hidden font-serif text-lg italic text-wine sm:inline">{site.name}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navigation.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  go(n.id)
                }}
                aria-current={active === n.id ? 'true' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-[0.9rem] transition-colors ${
                  active === n.id ? 'text-burgundy' : 'text-ink/70 hover:text-burgundy'
                }`}
              >
                {n.label}
                {active === n.id && <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-gold" />}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full text-wine lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <Menu size={22} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            className="paper fixed inset-0 z-[70] flex flex-col lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex h-16 items-center justify-between px-5">
              <span className="font-serif text-xl italic text-wine">For {site.name}</span>
              <button
                type="button"
                className="grid h-11 w-11 place-items-center rounded-full text-wine"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                autoFocus
              >
                <X size={22} />
              </button>
            </div>
            <ul className="flex flex-1 flex-col justify-center gap-1 px-8 pb-16">
              {navigation.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.4 }}
                >
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      go(n.id)
                    }}
                    className="block py-2 font-serif text-[2rem] text-wine"
                  >
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

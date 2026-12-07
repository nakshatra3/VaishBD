import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { reveal } from '../data/birthdayContent'
import PhotoFrame from '../components/PhotoFrame'
import Text from '../components/Text'
import { softBurst } from '../lib/confetti'

const ease = [0.22, 1, 0.36, 1] as const

/** Section 2 — the cinematic birthday reveal. */
export default function Reveal() {
  useEffect(() => {
    const t = window.setTimeout(softBurst, 1500)
    return () => clearTimeout(t)
  }, [])

  const letters = Array.from(reveal.name)

  return (
    <section id="top" className="relative overflow-hidden bg-ivory pt-24 pb-16 md:pt-28 md:pb-24" aria-label="Happy birthday">
      {/* background wash */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-blush/70 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-champagne/80 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <motion.p
            className="font-hand text-2xl text-gold md:text-3xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9, ease }}
          >
            {reveal.kicker}
          </motion.p>

          <h1 className="mt-2 text-wine">
            <motion.span
              className="block font-serif text-[clamp(2.2rem,5.5vw,3.6rem)] font-normal italic"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1, ease }}
            >
              {reveal.greeting}
            </motion.span>
            <span className="mt-1 block font-serif text-[clamp(3.6rem,12vw,8.5rem)] leading-[0.95] font-medium tracking-tight text-burgundy" aria-label={reveal.name}>
              {letters.map((ch, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  className="inline-block"
                  initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.8 + i * 0.07, duration: 1, ease }}
                >
                  {ch === ' ' ? ' ' : ch}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 1, ease }}
          >
            <div className="ornament mx-auto mt-7 w-48 lg:mx-0" aria-hidden="true">
              <span className="text-xs">✦</span>
            </div>
            <p className="mx-auto mt-6 max-w-md text-lg text-ink/75 lg:mx-0">{reveal.subtitle}</p>
            <p className="mt-2 font-serif text-lg italic text-gold">
              <Text>{reveal.date}</Text>
            </p>
            <a
              href="#meet"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('meet')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="group mt-9 inline-flex items-center gap-3 rounded-full border border-burgundy/30 px-6 py-3 text-[0.95rem] text-burgundy transition hover:bg-burgundy hover:text-ivory"
            >
              {reveal.scrollCue}
              <ArrowDown size={16} className="transition group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        {/* hero photograph in an arch, revealed like a curtain lifting */}
        <motion.div
          className="relative mx-auto w-full max-w-[26rem] lg:max-w-none"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1.2, ease }}
        >
          <div aria-hidden="true" className="absolute -inset-3 translate-x-4 translate-y-4 rounded-t-full border border-gold/50 md:-inset-4" />
          <motion.div
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ delay: 0.5, duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
            className="relative overflow-hidden rounded-t-full shadow-[0_40px_80px_-40px_rgb(90_31_42/0.55)]"
          >
            <motion.div initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ delay: 0.5, duration: 2.4, ease }}>
              <PhotoFrame photo={reveal.heroPhoto} eager className="aspect-[4/5]" />
            </motion.div>
          </motion.div>
          <motion.p
            className="absolute -bottom-6 -left-2 rotate-[-4deg] rounded-sm bg-ivory px-4 py-1.5 font-hand text-2xl text-burgundy shadow-md md:-left-8"
            initial={{ opacity: 0, rotate: -12 }}
            animate={{ opacity: 1, rotate: -4 }}
            transition={{ delay: 2.1, duration: 0.8, ease }}
          >
            {reveal.photoNote}
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

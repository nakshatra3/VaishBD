import { useState } from 'react'
import { motion } from 'framer-motion'
import { RotateCcw, Sparkles } from 'lucide-react'
import { reasons } from '../data/birthdayContent'
import SectionHeading from '../components/SectionHeading'
import Text from '../components/Text'

/** Section 6 — twelve interactive flip cards. */
export default function Reasons() {
  const [flipped, setFlipped] = useState<boolean[]>(() => reasons.cards.map(() => false))
  const allOpen = flipped.every(Boolean)

  const toggle = (i: number) => setFlipped((f) => f.map((v, j) => (j === i ? !v : v)))

  return (
    <section id="reasons" className="relative bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading kicker={reasons.kicker} title={reasons.title} intro={reasons.intro} />

        <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {reasons.cards.map((c, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: (i % 4) * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-pressed={flipped[i]}
                aria-label={flipped[i] ? `${c.front}: ${c.back.replace(/[[\]]/g, '')}` : `Turn over card ${i + 1}: ${c.front}`}
                data-flipped={flipped[i]}
                className="flip block aspect-[4/5] w-full text-center"
              >
                <span className="flip-inner block">
                  {/* front */}
                  <span className="flip-face paper flex flex-col items-center justify-between rounded-2xl border border-gold/30 p-4 shadow-[0_14px_30px_-22px_rgb(90_31_42/0.5)] sm:p-6">
                    <span className="font-serif text-sm text-gold italic">No. {i + 1}</span>
                    <span>
                      <Sparkles size={20} className="mx-auto text-rose" aria-hidden="true" />
                      <span className="mt-3 block font-serif text-[1.55rem] leading-tight text-wine sm:text-[1.9rem]">{c.front}</span>
                    </span>
                    <span className="text-xs text-muted">Tap to turn</span>
                  </span>
                  {/* back */}
                  <span className="flip-face flip-back flex flex-col items-center justify-center rounded-2xl bg-burgundy p-4 text-ivory shadow-[0_14px_30px_-18px_rgb(90_31_42/0.7)] sm:p-6">
                    <span className="absolute inset-2 rounded-xl border border-gold-soft/40" aria-hidden="true" />
                    <span className="font-hand text-lg text-gold-soft">{c.front}</span>
                    <span className="mt-2 font-serif text-[1.15rem] leading-snug sm:text-[1.35rem] [&_.placeholder-text]:text-ivory/75">
                      <Text>{c.back}</Text>
                    </span>
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setFlipped(reasons.cards.map(() => !allOpen))}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-burgundy/25 px-6 text-[0.95rem] text-burgundy transition hover:bg-burgundy hover:text-ivory"
          >
            <RotateCcw size={16} />
            {allOpen ? 'Turn them all back' : 'Turn them all over'}
          </button>
        </div>
      </div>
    </section>
  )
}

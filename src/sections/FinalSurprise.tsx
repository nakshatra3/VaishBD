import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { finale } from '../data/birthdayContent'
import PhotoFrame from '../components/PhotoFrame'
import Text from '../components/Text'
import { celebration } from '../lib/confetti'

const ease = [0.22, 1, 0.36, 1] as const

/** Section 10 — the gift box and the closing message. */
export default function FinalSurprise({ onReplay }: { onReplay: () => void }) {
  const [opened, setOpened] = useState(false)
  const card = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!opened) return
    celebration()
    const t = window.setTimeout(() => card.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 900)
    return () => clearTimeout(t)
  }, [opened])

  return (
    <section id="surprise" className="relative overflow-hidden bg-wine py-24 text-ivory md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(217_191_140/0.25),transparent_60%)]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <p className="font-hand text-2xl text-gold-soft md:text-[1.7rem]">{finale.kicker}</p>
        <h2 className="mt-1 text-[2.6rem] font-medium md:text-[3.6rem]">{finale.title}</h2>
        <p className="mt-4 text-ivory/75">{opened ? ' ' : finale.prompt}</p>

        {/* the gift box */}
        <div className="mt-12 flex justify-center">
          <motion.button
            type="button"
            onClick={() => setOpened(true)}
            disabled={opened}
            aria-label={opened ? 'The gift is open' : 'Open the gift'}
            className="relative h-56 w-56 disabled:cursor-default md:h-64 md:w-64"
            animate={opened ? { y: 0 } : { y: [0, -8, 0] }}
            transition={opened ? { duration: 0.3 } : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={opened ? undefined : { scale: 1.04 }}
            whileTap={opened ? undefined : { scale: 0.97 }}
          >
            {/* glow when opened */}
            <motion.span
              aria-hidden="true"
              className="absolute top-[28%] left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-soft blur-3xl"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={opened ? { opacity: 0.85, scale: 1.6 } : { opacity: 0, scale: 0.4 }}
              transition={{ duration: 1.2, ease }}
            />
            {/* box */}
            <span className="absolute inset-x-[8%] top-[34%] bottom-0 rounded-b-lg bg-gradient-to-br from-[#9b3c4b] to-[#6b2531] shadow-[0_30px_50px_-20px_rgb(0_0_0/0.55)]">
              <span className="absolute inset-y-0 left-1/2 w-[14%] -translate-x-1/2 bg-gradient-to-r from-[#c9a86c] via-[#e8d3a6] to-[#b38f55]" />
            </span>
            {/* lid */}
            <motion.span
              className="absolute inset-x-[3%] top-[22%] h-[16%] origin-bottom-left"
              animate={opened ? { y: -150, x: 40, rotate: -24, opacity: 0 } : { y: 0, x: 0, rotate: 0, opacity: 1 }}
              transition={{ duration: 1.1, ease }}
            >
              <span className="absolute inset-0 rounded-md bg-gradient-to-br from-[#a8475a] to-[#7a2e3a] shadow-lg" />
              <span className="absolute inset-y-0 left-1/2 w-[13%] -translate-x-1/2 bg-gradient-to-r from-[#c9a86c] via-[#ecd9b0] to-[#b38f55]" />
              {/* bow */}
              <span className="absolute bottom-full left-1/2 h-12 w-24 -translate-x-1/2">
                <span className="absolute bottom-0 left-0 h-11 w-12 origin-bottom-right rotate-[-18deg] rounded-[60%_10%_60%_40%] border-[6px] border-[#d9bf8c]" />
                <span className="absolute right-0 bottom-0 h-11 w-12 origin-bottom-left rotate-[18deg] rounded-[10%_60%_40%_60%] border-[6px] border-[#d9bf8c]" />
                <span className="absolute bottom-0 left-1/2 h-4 w-5 -translate-x-1/2 translate-y-1 rounded-full bg-[#e8d3a6]" />
              </span>
            </motion.span>
          </motion.button>
        </div>

        <AnimatePresence>
          {opened && (
            <motion.div
              ref={card}
              key="final-card"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.6, duration: 1.1, ease }}
              className="paper mx-auto mt-6 max-w-2xl rounded-3xl p-6 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] md:p-10"
            >
              <PhotoFrame photo={finale.photo} className="mx-auto aspect-[4/5] max-w-xs rounded-t-full" />
              <p className="mt-8 font-serif text-[clamp(1.35rem,2.6vw,1.7rem)] leading-snug">
                <Text>{finale.message}</Text>
              </p>
              <div className="ornament mx-auto my-8 w-40" aria-hidden="true">
                <span className="text-xs">✦</span>
              </div>
              <p className="font-hand text-2xl text-muted">{finale.signatureLead}</p>
              <p className="mt-1 font-hand text-[1.8rem] leading-tight text-burgundy sm:text-[2.1rem]">
                {finale.signatures.map((name, i) => (
                  <span key={name} className="inline-block whitespace-nowrap">
                    {i > 0 && <span className="mx-1.5 text-[1.1rem] sm:mx-2 sm:text-[1.4rem]">❤️</span>}
                    {name}
                  </span>
                ))}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {opened && (
            <motion.div
              key="closing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 1.1, ease }}
            >
              <p className="mx-auto mt-16 max-w-3xl font-serif text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.15] text-ivory italic">
                {finale.closing}
              </p>
              <button
                type="button"
                onClick={onReplay}
                className="mt-12 inline-flex min-h-12 items-center gap-2 rounded-full border border-gold-soft/50 px-7 text-[0.95rem] text-gold-soft transition hover:bg-gold-soft hover:text-wine"
              >
                <RotateCcw size={16} /> {finale.replay}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { invitation, site } from '../data/birthdayContent'

interface Props {
  /** Called the moment the visitor clicks — starts the music. */
  onStart: () => void
  /** Called once the envelope animation has finished. */
  onOpened: () => void
}

type Phase = 'idle' | 'opening'

/** Section 1 — the animated envelope that opens the experience. */
export default function Invitation({ onStart, onOpened }: Props) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [flapBehind, setFlapBehind] = useState(false)
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const open = () => {
    if (phase !== 'idle') return
    onStart()
    setPhase('opening')
    timers.current.push(window.setTimeout(() => setFlapBehind(true), 420))
    timers.current.push(window.setTimeout(onOpened, 2300))
  }

  const opening = phase === 'opening'

  return (
    <motion.div
      key="invitation"
      className="paper fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto px-6 py-10"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-modal="true"
      aria-label="A birthday invitation"
    >
      {/* soft glow behind the envelope */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(242_217_211/0.8),transparent_65%)]"
      />

      <div className="relative flex w-full max-w-lg flex-col items-center text-center">
        <motion.p
          className="font-hand text-2xl text-gold"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          You have received a letter
        </motion.p>

        {/* ---------- the envelope ---------- */}
        <motion.div
          className="relative mt-6 mb-10 aspect-[3/2] w-[min(84vw,430px)]"
          style={{ perspective: 1200 }}
          initial={{ opacity: 0, y: 30, scale: 0.94 }}
          animate={opening ? { opacity: 1, y: 40, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: opening ? 1.2 : 1, delay: opening ? 0.5 : 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* back of the envelope */}
          <div className="absolute inset-0 rounded-md bg-[#e8d2b4] shadow-[0_30px_60px_-25px_rgb(90_31_42/0.45)]" />

          {/* the letter inside */}
          <motion.div
            className="paper absolute inset-x-[6%] top-[6%] bottom-[5%] z-10 flex flex-col items-center justify-center rounded-sm border border-gold/25 px-4 shadow-sm"
            initial={{ y: 0 }}
            animate={opening ? { y: '-62%' } : { y: 0 }}
            transition={{ delay: 0.75, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-hand text-[clamp(1.6rem,6vw,2.2rem)] leading-none text-burgundy">Happy Birthday</span>
            <span className="mt-1 font-serif text-[clamp(1.1rem,4vw,1.4rem)] italic text-wine">{site.name}</span>
          </motion.div>

          {/* front pocket */}
          <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="absolute inset-0 z-20 h-full w-full" aria-hidden="true">
            <polygon points="0,0 152,114 0,200" fill="#f1e1c9" />
            <polygon points="300,0 148,114 300,200" fill="#efdcc2" />
            <polygon points="0,200 150,98 300,200" fill="#f5e8d4" />
            <path d="M0,200 L150,98 L300,200" fill="none" stroke="#b38f55" strokeOpacity=".35" strokeWidth=".8" />
          </svg>
          <span className="absolute inset-x-0 bottom-[9%] z-20 font-hand text-[clamp(1.2rem,4.5vw,1.6rem)] text-wine/80">
            {invitation.addressedTo}
          </span>

          {/* flap */}
          <motion.div
            className="absolute inset-x-0 top-0 h-[58%] origin-top"
            style={{ zIndex: flapBehind ? 5 : 30, transformStyle: 'preserve-3d' }}
            initial={{ rotateX: 0 }}
            animate={{ rotateX: opening ? 180 : 0 }}
            transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
          >
            <svg viewBox="0 0 300 116" preserveAspectRatio="none" className="h-full w-full drop-shadow-[0_4px_6px_rgb(90_31_42/0.12)]" aria-hidden="true">
              <polygon points="0,0 300,0 150,116" fill={flapBehind ? '#e2c9a6' : '#f3e4cd'} />
              <path d="M0,0 L150,116 L300,0" fill="none" stroke="#b38f55" strokeOpacity=".35" strokeWidth=".8" />
            </svg>
            {/* wax seal */}
            <motion.span
              className="absolute top-full left-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#9b3c4b,#6b2531_70%)] font-serif text-2xl text-gold-soft italic shadow-[0_4px_10px_rgb(90_31_42/0.45)]"
              animate={{ opacity: opening ? 0 : 1, scale: opening ? 0.6 : 1 }}
              transition={{ duration: 0.3 }}
            >
              {site.monogram}
            </motion.span>
          </motion.div>
        </motion.div>

        <motion.p
          className="max-w-md font-serif text-[clamp(1.6rem,5vw,2.2rem)] leading-tight text-wine italic"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: opening ? 0 : 1, y: 0 }}
          transition={{ delay: opening ? 0 : 0.7, duration: 0.8 }}
        >
          {invitation.message}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: opening ? 0 : 1, y: 0 }}
          transition={{ delay: opening ? 0 : 1.05, duration: 0.8 }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <button
            type="button"
            onClick={open}
            disabled={opening}
            className="group relative overflow-hidden rounded-full bg-burgundy px-9 py-4 text-[0.95rem] font-medium tracking-wide text-ivory shadow-[0_14px_30px_-12px_rgb(122_46_58/0.7)] transition hover:bg-wine disabled:cursor-default"
          >
            <span className="relative z-10">{invitation.button}</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
          </button>
          <span className="text-sm text-muted">{invitation.hint}</span>
        </motion.div>
      </div>
    </motion.div>
  )
}

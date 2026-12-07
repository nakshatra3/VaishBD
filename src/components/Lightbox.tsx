import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react'
import type { Photo } from '../data/birthdayContent'
import { asset } from '../lib/asset'
import Text from './Text'

export interface LightboxItem extends Photo {
  category: string
}

interface Props {
  items: LightboxItem[]
  index: number
  autoplay: boolean
  seconds: number
  onIndex: (i: number) => void
  onClose: () => void
}

/** Full-screen photo viewer with slideshow, keyboard and swipe support. */
export default function Lightbox({ items, index, autoplay, seconds, onIndex, onClose }: Props) {
  const [playing, setPlaying] = useState(autoplay)
  const [direction, setDirection] = useState(1)
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const item = items[index]

  const go = useCallback(
    (step: number) => {
      setDirection(step)
      onIndex((index + step + items.length) % items.length)
    },
    [index, items.length, onIndex],
  )

  // focus, scroll lock and restore focus on close
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.classList.add('locked')
    return () => {
      document.body.classList.remove('locked')
      previous?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === ' ' && (e.target as HTMLElement).tagName !== 'BUTTON') {
        e.preventDefault()
        setPlaying((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose])

  // slideshow timer
  useEffect(() => {
    if (!playing) return
    const t = window.setTimeout(() => go(1), seconds * 1000)
    return () => clearTimeout(t)
  }, [playing, index, seconds, go])

  if (!item) return null

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col bg-[#1d1416]/95 text-ivory backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      {/* top bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-6">
        <p className="text-sm text-ivory/70" aria-live="polite">
          <span className="font-serif text-lg text-gold-soft italic">{item.category}</span>
          <span className="mx-2">·</span>
          {index + 1} of {items.length}
        </p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm transition hover:bg-white/10"
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
          >
            {playing ? <Pause size={17} /> : <Play size={17} />}
            <span className="hidden sm:inline">{playing ? 'Pause' : 'Slideshow'}</span>
          </button>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid h-11 w-11 place-items-center rounded-full transition hover:bg-white/10"
            aria-label="Close photo viewer"
          >
            <X size={22} />
          </button>
        </div>
      </div>

      {/* slideshow progress */}
      <div className="h-px bg-white/10">
        {playing && (
          <motion.div
            key={`p-${index}`}
            className="h-full origin-left bg-gold-soft"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: seconds, ease: 'linear' }}
          />
        )}
      </div>

      {/* image */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-4 md:px-20">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={index}
            className="flex max-h-full flex-col items-center"
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={asset(item.src)}
              alt={item.alt}
              className="max-h-[calc(100svh-13rem)] w-auto max-w-full rounded-md object-contain shadow-2xl"
            />
            {item.caption && (
              <figcaption className="mt-4 max-w-xl text-center font-serif text-xl text-ivory/90 italic [&_.placeholder-text]:text-ivory/60">
                <Text>{item.caption}</Text>
              </figcaption>
            )}
          </motion.figure>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => go(-1)}
          className="absolute top-1/2 left-2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 transition hover:bg-white/20 md:left-6"
          aria-label="Previous photo"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          className="absolute top-1/2 right-2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 transition hover:bg-white/20 md:right-6"
          aria-label="Next photo"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* thumbnails */}
      <div className="scroll-row flex gap-2 px-4 pb-4 md:justify-center">
        {items.map((p, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              setDirection(i > index ? 1 : -1)
              onIndex(i)
            }}
            className={`h-14 w-14 shrink-0 overflow-hidden rounded-md border-2 transition ${
              i === index ? 'border-gold-soft opacity-100' : 'border-transparent opacity-45 hover:opacity-80'
            }`}
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === index ? 'true' : undefined}
          >
            <img src={asset(p.src)} alt="" className="h-full w-full object-cover" loading="lazy" />
          </button>
        ))}
      </div>
    </motion.div>
  )
}

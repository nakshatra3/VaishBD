import { useState } from 'react'
import { motion } from 'framer-motion'
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useMusic } from '../context/MusicContext'

/** Floating music control: play/pause, mute and volume. */
export default function MusicPlayer() {
  const m = useMusic()
  const [showVolume, setShowVolume] = useState(false)
  if (m.unavailable) return null

  const vol = Math.round((m.muted ? 0 : m.volume) * 100)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      className="fixed right-4 bottom-4 z-50 flex items-center gap-1 rounded-full border border-gold/30 bg-ivory/90 p-1.5 shadow-[0_10px_30px_-12px_rgb(90_31_42/0.35)] backdrop-blur-md md:right-6 md:bottom-6"
      onMouseEnter={() => setShowVolume(true)}
      onMouseLeave={() => setShowVolume(false)}
    >
      <button
        type="button"
        onClick={m.toggle}
        aria-label={m.playing ? 'Pause music' : 'Play music'}
        className="grid h-11 w-11 place-items-center rounded-full bg-burgundy text-ivory transition hover:bg-wine"
      >
        {m.playing ? <Pause size={18} /> : <Play size={18} className="translate-x-px" />}
      </button>

      <div className="hidden items-center gap-2 pr-1 pl-2 sm:flex" aria-live="polite">
        <Music size={14} className={`text-gold ${m.playing ? 'animate-pulse' : ''}`} aria-hidden="true" />
        <span className="max-w-36 truncate text-[0.8rem] text-ink/75">{m.trackTitle}</span>
      </div>

      <button
        type="button"
        onClick={m.toggleMute}
        aria-label={m.muted ? 'Unmute music' : 'Mute music'}
        aria-pressed={m.muted}
        className="grid h-11 w-11 place-items-center rounded-full text-wine transition hover:bg-blush/60"
      >
        {m.muted || m.volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>

      <button
        type="button"
        onClick={() => setShowVolume((s) => !s)}
        aria-label="Show volume control"
        aria-expanded={showVolume}
        className="grid h-11 w-8 place-items-center rounded-full text-[0.7rem] text-muted sm:hidden"
      >
        {vol}
      </button>

      <label
        className={`items-center overflow-hidden transition-all duration-300 ${
          showVolume ? 'flex w-28 pr-3 pl-1 opacity-100' : 'flex w-0 opacity-0'
        }`}
      >
        <span className="sr-only">Volume</span>
        <input
          type="range"
          min={0}
          max={100}
          value={vol}
          onChange={(e) => m.setVolume(Number(e.target.value) / 100)}
          className="range w-full"
          style={{ ['--fill' as string]: `${vol}%` }}
          onFocus={() => setShowVolume(true)}
        />
      </label>
    </motion.div>
  )
}

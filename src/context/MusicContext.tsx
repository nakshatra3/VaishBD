import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { music } from '../data/birthdayContent'
import { asset } from '../lib/asset'

interface MusicState {
  playing: boolean
  muted: boolean
  volume: number
  trackTitle: string
  unavailable: boolean
  /** Start from the visitor's first interaction (the envelope button). */
  start: () => void
  toggle: () => void
  toggleMute: () => void
  setVolume: (v: number) => void
  /** Stop and rewind — used by "Replay the experience". */
  reset: () => void
}

const MusicContext = createContext<MusicState | null>(null)

/**
 * Owns exactly one <audio> element for the whole site, so tracks can never overlap.
 */
export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolumeState] = useState(music.startVolume)
  const [unavailable, setUnavailable] = useState(music.tracks.length === 0)

  // Create the single audio element once.
  useEffect(() => {
    if (music.tracks.length === 0) return
    const audio = new Audio()
    audio.preload = 'auto'
    audio.volume = music.startVolume
    audio.loop = music.tracks.length === 1
    audio.src = asset(music.tracks[0].src)
    audioRef.current = audio
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onError = () => {
      setUnavailable(true)
      setPlaying(false)
    }
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)
    return () => {
      audio.pause()
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      audioRef.current = null
    }
  }, [])

  // Move to the next track when one ends (playlists of 2+ tracks).
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || music.tracks.length < 2) return
    const onEnded = () => {
      const next = (index + 1) % music.tracks.length
      setIndex(next)
      audio.src = asset(music.tracks[next].src)
      audio.play().catch(() => setPlaying(false))
    }
    audio.addEventListener('ended', onEnded)
    return () => audio.removeEventListener('ended', onEnded)
  }, [index])

  const play = useCallback(() => {
    const audio = audioRef.current
    if (!audio || unavailable) return
    audio.play().catch(() => setPlaying(false))
  }, [unavailable])

  const start = useCallback(() => {
    if (!playing) play()
  }, [playing, play])

  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) play()
    else audio.pause()
  }, [play])

  const toggleMute = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.muted = !audio.muted
    setMuted(audio.muted)
  }, [])

  const setVolume = useCallback((v: number) => {
    const audio = audioRef.current
    const value = Math.min(1, Math.max(0, v))
    setVolumeState(value)
    if (!audio) return
    audio.volume = value
    if (value > 0 && audio.muted) {
      audio.muted = false
      setMuted(false)
    }
  }, [])

  const reset = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.pause()
    if (index !== 0) {
      setIndex(0)
      audio.src = asset(music.tracks[0].src)
    }
    audio.currentTime = 0
  }, [index])

  const value = useMemo<MusicState>(
    () => ({
      playing,
      muted,
      volume,
      unavailable,
      trackTitle: music.tracks[index]?.title ?? '',
      start,
      toggle,
      toggleMute,
      setVolume,
      reset,
    }),
    [playing, muted, volume, unavailable, index, start, toggle, toggleMute, setVolume, reset],
  )

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMusic() {
  const ctx = useContext(MusicContext)
  if (!ctx) throw new Error('useMusic must be used inside <MusicProvider>')
  return ctx
}

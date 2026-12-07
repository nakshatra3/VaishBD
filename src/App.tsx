import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { useMusic } from './context/MusicContext'
import MusicPlayer from './components/MusicPlayer'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import Invitation from './sections/Invitation'
import Reveal from './sections/Reveal'
import MeetVaishnavi from './sections/MeetVaishnavi'
import Journey from './sections/Journey'
import Gallery from './sections/Gallery'
import Reasons from './sections/Reasons'
import FromMayur from './sections/FromMayur'
import FromSiblings from './sections/FromSiblings'
import Wishes from './sections/Wishes'
import FinalSurprise from './sections/FinalSurprise'
import Footer from './sections/Footer'

export default function App() {
  const music = useMusic()
  const [opened, setOpened] = useState(false)
  // bumping this remounts the whole site, so every animation and card resets on replay
  const [visit, setVisit] = useState(0)

  useEffect(() => {
    document.body.classList.toggle('locked', !opened)
  }, [opened])

  const handleOpened = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setOpened(true)
  }, [])

  const handleReplay = useCallback(() => {
    music.reset()
    window.scrollTo({ top: 0, behavior: 'instant' })
    setOpened(false)
    setVisit((v) => v + 1)
  }, [music])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {!opened && <Invitation key={`invite-${visit}`} onStart={music.start} onOpened={handleOpened} />}
      </AnimatePresence>

      {opened && (
        <div key={`site-${visit}`}>
          <ScrollProgress />
          <Navbar />
          <main>
            <Reveal />
            <MeetVaishnavi />
            <Journey />
            <Gallery />
            <Reasons />
            <FromMayur />
            <FromSiblings />
            <Wishes />
            <FinalSurprise onReplay={handleReplay} />
          </main>
          <Footer />
          <MusicPlayer />
        </div>
      )}
    </MotionConfig>
  )
}

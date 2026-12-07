import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MusicProvider } from './context/MusicContext'
import { site } from './data/birthdayContent'
import App from './App'
import './index.css'

document.title = site.pageTitle

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MusicProvider>
      <App />
    </MusicProvider>
  </StrictMode>,
)

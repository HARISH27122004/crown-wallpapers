
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Brochures from './components/Brochures.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import BackToTop from './components/BackToTop.jsx'
import Clients from './components/Clients.jsx'
import ImageCredits from './components/ImageCredits.jsx'

export default function App() {
  const [showImageCredits, setShowImageCredits] = useState(
    window.location.pathname === '/image-credits'
  )

  useEffect(() => {
    const handleNavigation = () => {
      setShowImageCredits(window.location.pathname === '/image-credits')
      window.scrollTo(0, 0)
    }

    window.addEventListener('popstate', handleNavigation)

    return () => window.removeEventListener('popstate', handleNavigation)
  }, [])

  useEffect(() => {
    const start = () => {
      const run = () => {
        import('./components/PdfViewer.jsx')
        import('./components/brochureCache.js').then((m) =>
          m.preloadBrochures()
        )
      }

      if ('requestIdleCallback' in window) {
        requestIdleCallback(run, { timeout: 3000 })
      } else {
        setTimeout(run, 1500)
      }
    }

    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })

    return () => window.removeEventListener('load', start)
  }, [])

  const openImageCredits = (e) => {
    if (
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) return

    e.preventDefault()
    window.history.pushState({}, '', '/image-credits')
    setShowImageCredits(true)
    window.scrollTo(0, 0)
  }

  const backToHome = (e) => {
    if (
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) return

    e.preventDefault()
    window.history.pushState({}, '', '/')
    setShowImageCredits(false)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <Navbar />

      {showImageCredits ? (
        <div onClickCapture={(e) => {
          if (e.target.closest('.image-credits-back')) {
            backToHome(e)
          }
        }}>
          <ImageCredits />
        </div>
      ) : (
        <>
          <main>
            <Home />
            <About />
            <Services />
            <Brochures />
            <Clients />
            <Contact />
          </main>

          <Footer onImageCreditsClick={openImageCredits} />
          <BackToTop />
          <WhatsAppButton />
        </>
      )}
    </>
  )
}

import { useEffect } from 'react'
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

export default function App() {
  // Once the site has loaded, quietly get the brochures ready in the background
  useEffect(() => {
    const start = () => {
      const run = () => {
        import('./components/PdfViewer.jsx') // viewer code
        import('./components/brochureCache.js').then((m) => m.preloadBrochures()) // the PDFs
      }
      if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 3000 })
      else setTimeout(run, 1500)
    }

    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => window.removeEventListener('load', start)
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Services />
        <Brochures />
        <Clients/>
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </>
  )
}
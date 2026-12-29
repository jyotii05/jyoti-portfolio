import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import BeyondCode from './components/BeyondCode'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Terminal from './components/Terminal'
import EasterEggs from './components/EasterEggs'
import Effects from './components/Effects'

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Testimonials />
        <Education />
        <BeyondCode />
        <Contact />
      </main>
      <Footer />
      <Terminal />
      <EasterEggs />
      <Effects />
    </>
  )
}

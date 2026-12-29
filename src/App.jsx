import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import BeyondCode from './components/BeyondCode'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Terminal from './components/Terminal'
import ResumeViewer from './components/ResumeViewer'
import EasterEggs from './components/EasterEggs'
import Effects from './components/Effects'
import Intro from './components/Intro'
import Cosmos from './components/Cosmos'

export default function App() {
  return (
    <>
      <Intro />
      <Cosmos />
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <BeyondCode />
        <Contact />
      </main>
      <Footer />
      <ResumeViewer />
      <Terminal />
      <EasterEggs />
      <Effects />
    </>
  )
}

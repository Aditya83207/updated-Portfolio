import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Education from './components/Education.jsx'
import Work from './components/Work.jsx'
import Stack from './components/Stack.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-paper font-body text-ink antialiased">
      <Nav />
      <main>
        <Hero />
        <Education />
        <Work />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

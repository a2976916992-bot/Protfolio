import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Now } from './components/Now'
import { Skills } from './components/Skills'
import { Works } from './components/Works'

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-black text-zinc-100">
      <Nav />
      <main>
        <Hero />
        <About />
        <Works />
        <Experience />
        <Skills />
        <Now />
      </main>
      <Contact />
    </div>
  )
}

export default App

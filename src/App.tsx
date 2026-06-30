import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Speakers } from './components/sections/Speakers'
import { Materials } from './components/sections/Materials'
import { Timeline } from './components/sections/Timeline'
import { Registration } from './components/sections/Registration'
import { FAQ } from './components/sections/FAQ'
import { Contact } from './components/sections/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Speakers />
        <Materials />
        <Timeline />
        <Registration />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

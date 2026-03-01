import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import AboutMe from './components/AboutMe'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main">
        <Hero />
        <Services />
        <AboutMe />
        <Portfolio />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}

export default App

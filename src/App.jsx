import { useState } from 'react'
import './App.css'
import { Navbar } from './components/Navbar'
import { Home } from './components/Sections/Home'
import { About } from './components/Sections/About'
import { Projects } from './components/Sections/Projects'
import { Contact } from './components/Sections/Contact'
import { LoadingScreen } from './components/LoadingScreen'
import { MobileMenu } from './components/Sections/MobileMenu'
import './index.css'

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
    {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}
      <div className={`min-h-screen transition-opacity duration-700 ${
        isLoaded ? "opacity-100" : "opacity-0"
        } bg-black text-gray-100`}
        >
          <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
          <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
          <Home />
          <About />
          <Projects />
          <Contact />
      </div>
    </>
  ); 
}

export default App

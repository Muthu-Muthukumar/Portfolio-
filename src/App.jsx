import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './components/Home'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Certificate from './components/Certificate'

const App = () => {
  return (
    <div className='bg-gray-900 text-white'>
      <Navbar/>
      <Home/>
      <About/>
      <Skills/>
      <Certificate/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App

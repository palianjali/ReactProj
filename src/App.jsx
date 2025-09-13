import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Hero from './components/Hero'
import About from './components/About'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <About/>
    </div>
  )
}

export default App

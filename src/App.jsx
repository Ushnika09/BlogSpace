import './App.css'
import React from 'react'
import Nav from './Components/Nav'
import Hero from './Components/Hero'
import Posts from './Components/Posts'
import Footer from './Components/Footer'
import Contact from './Components/Contact'

function App() {
  return (
    <div>
      <Nav/>
      <Hero/>
      <Posts/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App

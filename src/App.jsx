import React, { useEffect } from 'react'
import Navbar from './components/navbar/navbar'
import Hero from './components/hero/hero'
import AOS from 'aos'
import "aos/dist/aos.css"
const App = () => {
  useEffect(()=>{
    AOS.init({
      offset: 200,
      duration: 600,
      easing: "ease-in-sine",
      delay: 100,
    });
  })
  return (
    <>
    <Navbar/>
    <Hero/>
    </>
  )
}

export default App

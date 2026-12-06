import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Home from './pages/Home'
import ProjectDetails from './pages/ProjectDetails'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <div>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/project/:id' element={<ProjectDetails />} />
        </Routes>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
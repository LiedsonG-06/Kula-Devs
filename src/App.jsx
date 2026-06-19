import React, { useEffect, useState } from 'react'
import{BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom'
import Home from './pages/Home'
import Email from './pages/Email'
import Contacto from './pages/Contacto'
import Projectos from './pages/Projectos'
import Sobre from './pages/Sobre'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PremiumLayout from './components/PremiumLayout'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [loading, setLoading] = useState(true)
  const [exiting, setExiting] = useState(false)

  useEffect(()=>{
    const min = 1500
    const max = 2500
    const duration = Math.floor(Math.random() * (max - min + 1)) + min

    const t1 = setTimeout(()=> setExiting(true), duration)
    const t2 = setTimeout(()=> setLoading(false), duration + 420)

    return ()=>{
      clearTimeout(t1)
      clearTimeout(t2)
    }
  },[])

  return(
    // Navbar
    <Router>
     <PremiumLayout>
       {loading && <LoadingScreen exiting={exiting} />}
       <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Sobre" element={<Sobre />} />
          <Route path="/Projectos" element={<Projectos />} />
          <Route path="/Contacto" element={<Contacto />} />
          <Route path="/Email" element={<Email />} />
        </Routes>

        <Footer />
     </PremiumLayout>
    </Router>
  )
}

export default App
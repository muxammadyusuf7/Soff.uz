import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Nav from './components/Nav'
import Home from './pages/Home'
import WorksCatalog from './pages/WorksCatalog'
import Footer from './components/Footer'
import Category3D from './pages/Category3D'
import Deteil from './pages/Deteil'

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/WorksCatalog" element={<WorksCatalog />} />
        <Route path="/3DCatalog" element={<Category3D />} />
        <Route path="/Deteil" element={<Deteil />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
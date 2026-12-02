import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Nav from './components/Nav'
import Home from './pages/Home'
import WorksCatalog from './pages/WorksCatalog'
import Footer from './components/Footer'
import Category3D from './pages/Category3D'
import Deteil from './pages/Deteil'
import DizaynSH from './pages/DizaynSH'
import VebS from './pages/VebS'
import Shablon from './pages/Shablon'
import Video_lesson from './pages/Video_lesson'

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/WorksCatalog" element={<WorksCatalog />} />
        <Route path="/3DCatalog" element={<Category3D />} />
        <Route path="/Deteil" element={<Deteil />} />
        <Route path="/DizaynSH" element={<DizaynSH />} />
        <Route path="/VebS" element={<VebS />} />
        <Route path="/Shablon" element={<Shablon />} />
        <Route path="/Video_lesson" element={<Video_lesson />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
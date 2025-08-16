import Header from "./components/Header";
import Home from './components/Home'
import LandingPage from './pages/LandingPage'
import Footer from './components/Footer'
import Services from './pages/Services'
import { BrowserRouter, Routes, Route } from "react-router-dom"

export default function App() {
  return (
    <BrowserRouter>
    <section className="flex flex-col min-h-screen">
      <Header />

      <Routes>

        
        <Route path="/home" element={<Home />} />

        <Route path="/" element={<LandingPage />} />

        <Route path="/services" element={<Services />} />
        
      </Routes>

    </section>

      <Footer />
    </BrowserRouter>
  );
}
import React from "react"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  return (
    <>
      <Navbar />
      <WhatsAppButton />
      <Home />
      <About />
      <Portfolio />
      <Services />
      <Contact />
      <Footer />
    </>
  )
}

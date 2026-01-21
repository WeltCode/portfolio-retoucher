import React, { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"

const navLinks = [
  { href: "#home", label: "Inicio" },
  { href: "#about", label: "Sobre Mí" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#services", label: "Servicios" },
  { href: "#contact", label: "Contacto" },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (href) => {
    setIsMobileMenuOpen(false)
    const element = document.querySelector(href)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 md:px- flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick("#home")
          }}
          className="text-2xl font-bold tracking-tight hover:text-primary transition-colors group"
        >
          <span className="text-primary group-hover:text-primary transition-colors">K</span>
          <span className="text-slate-900 group-hover:text-primary transition-colors">rys</span>
          <span className="text-primary group-hover:text-primary transition-colors">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-bold">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                handleNavClick(link.href)
              }}
              className="text-m font-semibold text-muted-foreground hover:text-primary transition-colors relative group"

            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          {/* CTA */}
          <button
            onClick={() => handleNavClick("#contact")}
            className="ml-2 px-5 py-2 rounded-full bg-primary text-white text-sm hover:bg-pink-600 transition"
          >
            Hablemos
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl shadow-lg transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col items-center gap-4 py-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                handleNavClick(link.href)
              }}
              className="text-lg font-semibold text-foreground hover:text-primary transition-colors"

            >
              {link.label}
            </a>
          ))}

          <button
            onClick={() => handleNavClick("#contact")}
            className="mt-2 px-8 py-3 rounded-full bg-primary text-white hover:bg-pink-600 transition"
          >
            Hablemos
          </button>
        </nav>
      </div>
    </header>
  )
}

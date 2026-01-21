import { ArrowDown, Sparkles } from "lucide-react"
import heroBg from "../assets/images/hero-bg.jpg"
import React from "react"

const Hero = () => {
  const scrollToPortfolio = () => {
    document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 md:pt-0"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-white/70 to-transparent" />
      </div>

      {/* Decorative shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center flex-1 flex flex-col justify-center">
        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-slate-200 animate-fade-in w-fit mx-auto">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-slate-00">
            Disponible para proyectos freelance
          </span>
        </div>

        <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold text-slate-950 mb-6 leading-tight tracking-tight">
          <span className="block opacity-0 animate-[fadeSlideUp_0.8s_ease-out_0.2s_forwards]">
            Retocadora Digital
          </span>
          <span className="block text-primary opacity-0 animate-[fadeSlideUp_0.8s_ease-out_0.4s_forwards]">
            & Diseñadora Gráfica
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-900 max-w-2xl mx-auto mb-10 opacity-0 animate-[fadeSlideUp_0.8s_ease-out_0.6s_forwards]">
          Freelancer en Barcelona especializada en retoque fotográfico de alta gama, identidad de marca y diseño creativo con Photoshop. Transformando visiones en visuales impactantes que cautivan e inspiran.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-[fadeSlideUp_0.8s_ease-out_0.8s_forwards] mb-12 md:mb-0">
          <button
            onClick={scrollToPortfolio}
            className="px-8 py-4 rounded-full bg-primary text-white font-medium hover:bg-pink-600 transition"
          >
            Ver mi trabajo
          </button>

          <button
            onClick={scrollToContact}
            className="px-8 py-4 rounded-full border border-primary text-primary font-medium hover:bg-primary hover:text-white transition"
          >
            Contáctame
          </button>
        </div>

        {/* Scroll - Mobile Only */}
        <button
          onClick={scrollToPortfolio}
          className="md:hidden flex flex-col items-center gap-2 text-slate-500 hover:text-primary transition animate-bounce"
          aria-label="Scroll"
        >
          <span className="text-xs font-medium uppercase tracking-widest">
            Scroll
          </span>
          <ArrowDown className="w-5 h-5" />
        </button>
      </div>

      {/* Scroll - Desktop */}
      <button
        onClick={scrollToPortfolio}
        className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-slate-500 hover:text-primary transition animate-bounce"
        aria-label="Scroll"
      >
        <span className="text-xs font-medium uppercase tracking-widest">
          Scroll
        </span>
        <ArrowDown className="w-5 h-5" />
      </button>

      {/* Animations */}
      <style>{`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeSlideUp 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  )
}

export default Hero

import React, { useState } from "react";
import { Camera, Palette, PenTool, Sparkles, Target, Wand2, ChevronLeft, ChevronRight } from "lucide-react";

const services = [
  {
    icon: Camera,
    title: "Retoque Fotográfico",
    description:
      "Retoque de belleza y moda de alta gama que realza sin perder autenticidad. Piel perfecta, iluminación equilibrada y resultados impecables.",
    features: ["Retoque de piel", "Corrección de color", "Edición de fondo"],
  },
  {
    icon: Palette,
    title: "Identidad de Marca",
    description:
      "Sistemas completos de identidad visual que cuentan la historia de tu marca y crean experiencias coherentes y memorables.",
    features: ["Diseño de logo", "Guías de marca", "Sistemas visuales"],
  },
  {
    icon: PenTool,
    title: "Diseño Gráfico",
    description:
      "Diseño creativo para medios digitales e impresos. Piezas visuales que comunican, impactan y conectan.",
    features: ["Diseño impreso", "Redes sociales", "Material publicitario"],
  },
  {
    icon: Wand2,
    title: "Fotomontaje",
    description:
      "Composición avanzada y arte digital para crear escenas visuales únicas, surrealistas y altamente expresivas.",
    features: ["Composición", "Arte digital", "Efectos creativos"],
  },
  {
    icon: Target,
    title: "Fotografía de Producto",
    description:
      "Retoque optimizado para e-commerce y catálogos. Imágenes limpias, profesionales y orientadas a conversión.",
    features: ["E-commerce", "Catálogo", "Fotos lifestyle"],
  },
  {
    icon: Sparkles,
    title: "Dirección Creativa",
    description:
      "Visión estratégica y estética para campañas visuales. Acompañamiento creativo desde la idea hasta la ejecución.",
    features: ["Dirección de arte", "Concepto creativo", "Estrategia visual"],
  },
];

const Services = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? services.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === services.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="services"
      className="relative py-24 bg-card overflow-hidden bg-white"
    >
      {/* Decorative background */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-accent/40 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-wide text-sm">
            Servicios Especializados
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mt-2 mb-6">
            Servicios de Retoque Digital y Diseño Gráfico
            <span className="text-primary">.</span>
          </h2>

          <p className="text-foreground font-semibold text-lg max-w-2xl mx-auto">
            Servicios especializados de retoque fotográfico con Photoshop, diseño gráfico e identidad visual para freelancers y empresas en Barcelona y toda España.
          </p>
        </div>

        {/* Services Grid - Desktop */}
        <div className="hidden lg:grid grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="
                  group relative bg-background rounded-2xl p-8 border border-border
                  transition-all duration-500
                  hover:-translate-y-2 hover:shadow-2xl hover:border-primary
                "
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div
                  className="
                    w-14 h-14 rounded-2xl flex items-center justify-center mb-6
                    bg-primary/10 text-primary
                    transition-all duration-500
                    group-hover:bg-primary group-hover:text-primary-foreground
                  "
                >
                  <Icon className="w-7 h-7" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-extrabold text-foreground mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-foreground/80 font-medium leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm font-semibold text-foreground/70"
                    >
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Glow hover effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition pointer-events-none">
                  <div className="absolute inset-0 bg-primary/5 blur-xl" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Services Carousel - Mobile */}
        <div className="lg:hidden">
          <div className="relative">
            {/* Carousel Container */}
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${currentIndex * 100}%)`,
                }}
              >
                {services.map((service) => {
                  const Icon = service.icon;

                  return (
                    <div
                      key={service.title}
                      className="min-w-full px-4"
                    >
                      <div
                        className="
                          group relative bg-background rounded-2xl p-8 border border-border
                          transition-all duration-500
                        "
                      >
                        {/* Icon */}
                        <div
                          className="
                            w-14 h-14 rounded-2xl flex items-center justify-center mb-6
                            bg-primary/10 text-primary
                            transition-all duration-500
                            group-hover:bg-primary group-hover:text-primary-foreground
                          "
                        >
                          <Icon className="w-7 h-7" />
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-extrabold text-foreground mb-3">
                          {service.title}
                        </h3>

                        {/* Description */}
                        <p className="text-foreground/80 font-medium leading-relaxed mb-6">
                          {service.description}
                        </p>

                        {/* Features */}
                        <ul className="space-y-2">
                          {service.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-center gap-2 text-sm font-semibold text-foreground/70"
                            >
                              <span className="w-2 h-2 rounded-full bg-primary" />
                              {feature}
                            </li>
                          ))}
                        </ul>

                        {/* Glow hover effect */}
                        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition pointer-events-none">
                          <div className="absolute inset-0 bg-primary/5 blur-xl" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {services.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-primary w-6"
                      : "bg-primary/30 hover:bg-primary/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 p-2 text-primary hover:text-primary/80 transition"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 p-2 text-primary hover:text-primary/80 transition"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <p className="text-foreground font-semibold mb-6">
            ¿Tienes un proyecto en mente? Hagámoslo realidad juntos.
          </p>

          <button
            onClick={scrollToContact}
            className="
              inline-flex items-center justify-center
              px-8 py-4 rounded-full
              bg-primary text-primary-foreground
              font-bold tracking-wide
              hover:opacity-90 transition
            "
          >
            Iniciar Proyecto
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;

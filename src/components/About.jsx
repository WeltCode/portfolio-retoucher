import React from "react";
import { Award, Briefcase, Heart, Palette } from "lucide-react";
import profileImage from "../assets/images/profile.png";

const stats = [
  { icon: Briefcase, value: "8+", label: "Años de Experiencia" },
  { icon: Award, value: "150+", label: "Proyectos Completados" },
  { icon: Heart, value: "50+", label: "Clientes Felices" },
  { icon: Palette, value: "15", label: "Premios de Diseño" },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 bg-white"
    >
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/40 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative flex justify-center lg:justify-start">
            <div className="relative z-10">
              <img
                src={profileImage}
                alt="Krys - Retocadora Digital & Diseñadora Gráfica"
                className="
                  w-full max-w-md mx-auto
                  rounded-3xl
                  shadow-2xl
                  object-cover
                  aspect-square
                "
              />

              {/* Decorative Frames */}
              <div className="absolute -inset-4 border-2 border-primary/30 rounded-3xl -z-10" />
              <div className="absolute -inset-8 border border-primary/10 rounded-3xl -z-20" />
            </div>

            {/* Floating Badge */}
            <div
              className="
                absolute -bottom-6 -right-6 lg:right-0
                bg-primary
                text-primary-foreground
                px-6 py-4
                rounded-2xl
                shadow-xl
                z-30
              "
            >
              <p className="text-3xl font-bold">8+</p>
              <p className="text-sm opacity-90">Años de Excelencia</p>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-8">
            <div className="text-center lg:text-left">
              <span className="text-primary font-bold tracking-wide uppercase text-sm">
                Sobre Mí
              </span>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-6">
                Creando Historias Visuales
                <span className="text-primary">.</span>
              </h2>

              <p className="text-foreground/80 text-base md:text-lg font-semibold leading-relaxed">
                ¡Hola, soy Krys! Soy una apasionada Retocadora Digital y Diseñadora
                Gráfica ubicada en Barcelona. Con más de 8 años de experiencia en
                la industria creativa, me especializo en dar vida a las marcas a
                través de visuales impactantes y una atención meticulosa al
                detalle.
              </p>

              <p className="text-foreground/80 text-base md:text-lg font-semibold leading-relaxed mt-4">
                Mi trabajo abarca moda, belleza, fotografía de producto e
                identidad de marca. Creo que cada píxel cuenta una historia, y
                estoy aquí para ayudarte a contar la tuya de la manera más
                cautivadora posible.
              </p>
            </div>

            {/* Skills */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground text-center lg:text-left">
                Expertise Principal
              </h3>

              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                {[
                  "Retoque Fotográfico",
                  "Corrección de Color",
                  "Diseño de Marca",
                  "Identidad Visual",
                  "Adobe Suite",
                  "Restauración de imágenes",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="
                      px-4 py-2
                      rounded-full
                      text-sm
                      font-medium
                      bg-background
                      text-foreground
                      border border-border
                      hover:border-primary
                      hover:text-primary
                      transition-colors
                      cursor-default
                    "
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-16 border-t border-border">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="text-center group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className="
                    inline-flex items-center justify-center
                    w-16 h-16
                    bg-primary/10
                    rounded-2xl
                    mb-4
                    group-hover:bg-primary/20
                    transition-colors
                  "
                >
                  <Icon className="w-7 h-7 text-primary" />
                </div>

                <p className="text-4xl font-bold text-foreground mb-1">
                  {stat.value}
                </p>
                <p className="text-foreground/60 text-sm">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;

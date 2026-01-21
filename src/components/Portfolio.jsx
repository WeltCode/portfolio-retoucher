import React from "react";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { portfolioItems, categories } from "../data/portfolioData";

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [hoveredItem, setHoveredItem] = useState(null);

  const filteredItems = portfolioItems.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wide uppercase text-sm">
            Portfolio
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mt-2 mb-6">
            Trabajos Seleccionados
            <span className="text-primary">.</span>
          </h2>

          <p className="text-foreground font-semibold text-lg max-w-2xl mx-auto">
            Una colección curada de mis mejores proyectos en retoque, diseño
            gráfico e identidad de marca. Cada pieza cuenta una historia visual
            única.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300
                ${
                  activeCategory === category.value
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-card text-foreground/70 border border-border hover:bg-muted hover:text-foreground"
                }
              `}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl bg-card shadow-lg cursor-pointer transform transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={item.image}
                  alt={`${item.title} - Proyecto de retoque y diseño digital por Krys Barcelona`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent
                  transition-opacity duration-300 flex flex-col justify-end p-6
                  ${hoveredItem === item.id ? "opacity-100" : "opacity-0"}
                `}
              >
                <span className="inline-block w-fit px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full mb-3 capitalize">
                  {item.category === "retouching"
                    ? "Retoque"
                    : item.category === "design"
                    ? "Diseño"
                    : "Branding"}
                </span>

                <h3 className="text-xl font-extrabold text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-white/80 text-sm font-medium mb-3">
                  {item.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-xs font-medium">
                    {item.client} • {item.year}
                  </span>

                  <button className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:opacity-90 transition">
                    <ExternalLink className="w-4 h-4 text-primary-foreground" />
                  </button>
                </div>
              </div>

              {/* Always visible bar */}
              <div
                className={`absolute bottom-0 left-0 right-0 bg-white p-4 transition-opacity duration-300 
                    ${hoveredItem === item.id ? "opacity-0" : "opacity-100"}
                 `}
>

                <h3 className="font-bold text-foreground">{item.title}</h3>
                <span className="text-sm font-medium text-foreground/60 capitalize">
                  {item.category === "retouching"
                    ? "Retoque"
                    : item.category === "design"
                    ? "Diseño"
                    : "Branding"}
                </span>
              </div>
            </div>
          ))}   
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

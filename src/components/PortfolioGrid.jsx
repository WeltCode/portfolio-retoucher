import React from "react"
import { portfolioItems } from "../data/portfolioData"

export default function PortfolioGrid() {
  return (
    <section className="px-8 py-32">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-14">
        {portfolioItems.map(project => (
          <div
            key={project.id}
            className="group relative overflow-hidden rounded-3xl cursor-pointer"
          >
            <img
              src={project.image}
              alt={`${project.title} - Retoque digital ${project.category.toLowerCase()} por Krys`}
              className="w-full h-[420px] object-cover group-hover:scale-110 transition duration-700"
              loading="lazy"
            />

            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end p-6">
              <div>
                <p className="text-white text-sm uppercase tracking-wider">
                  {project.category}
                </p>
                <h3 className="text-white text-xl font-display">
                  {project.title}
                </h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

"use client"

import { useScrollAnimation } from "../hooks/use-scroll-animation"
import { Badge } from "../components/ui/badge"
import Image from "next/image"

export function CreativeCollage() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 })

  const collageItems = [
    { image: "/modern-web-design-mockup.png", title: "Web Design", size: "large", delay: 0 },
    { image: "/mobile-app-interface.png", title: "Mobile Apps", size: "medium", delay: 200 },
    { image: "/brand-identity-design.png", title: "Branding", size: "square", delay: 400 },
    { image: "/ui-ux-design-process.png", title: "UI/UX", size: "small", delay: 600 },
    { image: "/Screenshot 2025-08-20 080437.png", title: "E-commerce", size: "tall", delay: 800 },
    { image: "/dashboard-analytics-design.png", title: "Dashboards", size: "medium", delay: 1000 },
    { image: "/creative-digital-art.png", title: "Digital Art", size: "square", delay: 1200 },
    { image: "/placeholder-rn8rp.png", title: "Logos", size: "small", delay: 1400 },
  ]

  const getSizeClasses = (size: string) => {
    switch (size) {
      case "large":
        return "md:col-span-2 md:row-span-2 h-80 md:h-96"
      case "tall":
        return "md:row-span-2 h-80"
      case "medium":
        return "h-48"
      case "square":
        return "h-60"
      case "small":
        return "h-40"
      default:
        return "h-48"
    }
  }

  return (
    <section
      ref={ref}
      id="collage"
      className="py-20 bg-gradient-to-br from-slate-50 via-purple-50/30 to-yellow-50/30 relative overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-yellow-200/20 rounded-full animate-float"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-purple-200/20 rounded-full animate-float" style={{ animationDelay: "2s" }}></div>
        <div className="absolute bottom-32 left-1/3 w-20 h-20 bg-yellow-200/20 rounded-full animate-float" style={{ animationDelay: "4s" }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}
        >
          <Badge className="bg-gradient-to-r from-purple-600 to-yellow-500 text-white mb-4">Creative Showcase</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Design
            <span className="block bg-gradient-to-r from-purple-600 to-yellow-500 bg-clip-text text-transparent">
              Gallery
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            A creative collection of our design work spanning web development, mobile apps, branding, and digital
            artistry. Each piece tells a story of innovation and craftsmanship.
          </p>
        </div>

        {/* Collage Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 auto-rows-min">
          {collageItems.map((item) => (
            <div
              key={item.title}
              className={`group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 cursor-pointer transform hover:-translate-y-2 hover:scale-105 ${getSizeClasses(item.size)} ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
              }`}
              style={{ transitionDelay: `${item.delay}ms` }}
            >
              <Image
                src={item.image || "/placeholder.svg"}
                alt={item.title}
                width={500}
                height={300}
                className="w-full h-full object-cover transition-transform duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-70 transition-opacity duration-500"></div>

              {/* Title */}
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <h3 className="text-white text-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {item.title}
                </h3>
              </div>

              {/* Gradient Border */}
              <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-gradient-to-r group-hover:from-purple-600 group-hover:to-yellow-500 transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div
          className={`text-center mt-16 transition-all duration-1000 delay-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}
        >
          <button className="bg-gradient-to-r from-purple-600 to-yellow-500 text-white px-8 py-3 rounded-full font-semibold hover:from-purple-700 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  )
}

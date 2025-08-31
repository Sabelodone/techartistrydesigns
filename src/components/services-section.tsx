"use client"

import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { ArrowRight, Code, Smartphone, Palette } from "lucide-react"
import { useScrollAnimation } from "../hooks/use-scroll-animation"
import Image from "next/image"

interface ServicesSectionProps {
  onSectionClick: (sectionId: string) => void
}

export function ServicesSection({ onSectionClick }: ServicesSectionProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 })

  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Modern, responsive websites built with cutting-edge technologies.",
      gradient: "from-yellow-500 to-purple-600",
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Native and cross-platform applications for iOS and Android.",
      gradient: "from-purple-600 to-yellow-500",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Beautiful interfaces that provide exceptional user experiences.",
      gradient: "from-yellow-500 to-purple-600",
    },
  ]

  return (
    <section ref={ref} id="services" className="py-20 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-50 to-transparent rounded-full -translate-y-48 translate-x-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-yellow-50 to-transparent rounded-full translate-y-48 -translate-x-48"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-20 opacity-0"
            }`}
          >
            <div className="space-y-4">
              <Badge className="bg-gradient-to-r from-yellow-500/10 to-purple-600/10 text-purple-600 border-purple-200">
                OUR SERVICES
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                Custom IT Solutions
                <span className="block text-purple-600">for your business.</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Every client and business is unique, and we provide solutions that are tailored to your specific needs.
                From web development to mobile apps, we craft digital experiences that drive results.
              </p>
            </div>

            <div className="space-y-6">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className={`flex items-start space-x-4 group transition-all duration-500 ${
                    isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div
                    className={`w-12 h-12 bg-gradient-to-r ${service.gradient} rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}
                  >
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="transition-all duration-300 group-hover:translate-x-2">
                    <h3 className="text-xl font-semibold text-slate-900 mb-2 group-hover:text-purple-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button
              className="bg-gradient-to-r from-yellow-500 to-purple-600 text-white hover:from-yellow-600 hover:to-purple-700 px-8 py-3 transition-all duration-300 transform hover:scale-105 hover:shadow-lg group"
              onClick={() => onSectionClick("contact")}
            >
              See How We Work
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Right Content - Team Image */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible ? "translate-x-0 opacity-100" : "translate-x-20 opacity-0"
            }`}
          >
            <div className="relative bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-all duration-500 group">
              <Image
                src="/IMG_0100.jpg"
                alt="Diverse development team collaborating on project"
                width={800}
                height={600}
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent"></div>
            </div>

            {/* Geometric Accents */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-br from-yellow-500/20 to-purple-600/20 rounded-2xl transform rotate-12 transition-all duration-500 hover:rotate-6"></div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-purple-600/30 to-yellow-500/30 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import Image from 'next/image'

const heroSlides = [
  { image: '/Hero_section_images/Prestige Falcon City.jpg', name: 'Prestige Falcon City' },
  { image: '/Hero_section_images/Provident Park Square.jpg', name: 'Provident Park Square' },
  { image: '/Hero_section_images/Assets Canvas and Cove.jpg', name: 'Assets Canvas and Cove' },
  { image: '/Hero_section_images/Nandi Citadel.jpg', name: 'Nandi Citadel' },
  { image: '/Hero_section_images/Sattva Misty Charm.jpg', name: 'Sattva Misty Charm' },
  { image: '/Hero_section_images/Sobha Arena.jpg', name: 'Sobha Arena' },
]

export function Hero() {
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-accent/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block rounded-full bg-secondary px-4 py-2"
            >
              <p className="text-sm font-medium text-foreground">Real estate services for Bengaluru</p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance"
            >
              <span className="block">Real estate support for</span>
              <span className="mt-2 block text-primary">Bengaluru owners and tenants</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-foreground/70 leading-relaxed text-balance max-w-xl"
            >
              Dream Realty helps people find homes, owners rent or manage property, and buyers and sellers move through their next decision. Our team also supports interiors, home loans, and new project launches.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <motion.a
                href="/listings"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
              >
                View available listings
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#services"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors"
              >
                Explore our services
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Premium Properties Image Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] md:h-[500px] lg:h-[600px]"
          >
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative w-full h-full"
            >
              <motion.div
                key={heroSlides[currentImage].image}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 overflow-hidden rounded-2xl"
              >
                <div className="relative h-full w-full border border-white/20 shadow-2xl">
                  <Image
                    src={heroSlides[currentImage].image}
                    alt={`${heroSlides[currentImage].name} property in Bengaluru`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    quality={75}
                    priority={currentImage === 0}
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <p className="text-lg font-semibold">
                      {heroSlides[currentImage].name}
                    </p>
                    <p className="text-sm text-white/80">Bengaluru community</p>
                  </div>
                </div>
              </motion.div>

              {/* Carousel Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {heroSlides.map((_, index) => (
                  <motion.button
                    key={index}
                    type="button"
                    onClick={() => setCurrentImage(index)}
                    aria-label={`Show ${heroSlides[index].name}`}
                    aria-current={currentImage === index ? 'true' : undefined}
                    className={`w-2 h-2 rounded-full transition-all ${
                      currentImage === index ? 'bg-primary w-8' : 'bg-foreground/30'
                    }`}
                    whileHover={{ scale: 1.2 }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

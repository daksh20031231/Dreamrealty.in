'use client'

import { motion } from 'framer-motion'

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center space-y-6">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 bg-primary/10 rounded-full"
            >
              <p className="text-sm font-medium text-primary">About Us</p>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl font-bold text-balance"
            >
              Dream Realty - Trusted Real Estate Excellence
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-6 text-foreground/70 text-lg"
            >
              <p>
                Dream Realty is a Bengaluru real estate consultancy serving tenants, property owners, buyers, and sellers. For rentals, we help owners find tenants and manage properties while helping tenants find a home that fits.
              </p>

              <p>
                Rental support includes painting, deep cleaning, rental agreements, tenant onboarding, and packers and movers partnerships. For buyers and sellers, we offer property marketing, interior design, real estate consultation, and assistance with Khata applications, property mutation, and BESCOM transfers.
              </p>

              <p>
                We guide clients through each step with clear communication and practical support, and also assist with home loans and new project launches.
              </p>

              <p>
                We believe in building long-term relationships with our clients based on trust, integrity, and exceptional service delivery.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

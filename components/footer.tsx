'use client'

import { motion } from 'framer-motion'
import { Facebook, Instagram, Linkedin } from 'lucide-react'

export function Footer() {
  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com/marketplace/profile/100015125535638/', label: 'Facebook' },
    { icon: Instagram, href: 'https://www.instagram.com/dreamrealtyservices/', label: 'Instagram' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/dream-realty-services-llp-5b7036429/', label: 'LinkedIn' },
  ]

  return (
    <footer className="bg-foreground/5 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center leading-tight w-fit">
              <span className="font-bold text-lg text-foreground">Dream Realty</span>
            </div>
            <p className="text-foreground/60 text-sm">
              Property services for Bengaluru owners, tenants, buyers, and sellers.
            </p>
          </motion.div>

          {/* Services Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h4 className="font-semibold">Services</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <p className="mb-1 font-semibold text-foreground">Rent</p>
                <a href="/#services" className="text-foreground/60 hover:text-primary transition-colors">Tenant matching, management, painting, cleaning, agreements, onboarding, and moving support</a>
              </li>
              <li>
                <p className="mb-1 font-semibold text-foreground">Buy or sell</p>
                <a href="/#services" className="text-foreground/60 hover:text-primary transition-colors">Property marketing, interiors, consultation, Khata, mutation, and BESCOM support</a>
              </li>
            </ul>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h4 className="font-semibold">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/#about" className="text-foreground/60 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="/#regions" className="text-foreground/60 hover:text-primary transition-colors">Areas We Serve</a></li>
              <li><a href="/listings" className="text-foreground/60 hover:text-primary transition-colors">Available Listings</a></li>
              <li><a href="/#join-us" className="text-foreground/60 hover:text-primary transition-colors">Join Our Team</a></li>
              <li><a href="/#contact" className="text-foreground/60 hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <h4 className="font-semibold">Follow Us</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                const isExternal = social.href.startsWith('http')
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-foreground/60 hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          {/* Copyright */}
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-sm text-foreground/60">
              © 2026 Dream Realty. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0 text-sm">
              <a href="/#contact" className="text-foreground/60 hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FileCheck2,
  FileText,
  Home,
  Lightbulb,
  Megaphone,
  Paintbrush,
  Truck,
  type LucideIcon,
} from 'lucide-react'

type Service = {
  icon: LucideIcon
  title: string
  ownerLabel: string
  ownerDescription: string
  customerLabel: string
  customerDescription: string
}

const serviceJourneys: Record<'rent' | 'sale', { title: string; description: string; services: Service[] }> = {
  rent: {
    title: 'Rent and manage a property',
    description:
      'We help property owners prepare and manage their homes, while helping tenants find a place that fits.',
    services: [
      {
        icon: Home,
        title: 'Find the right match',
        ownerLabel: 'For property owners',
        ownerDescription: 'Connect your property with people looking to rent in Bengaluru.',
        customerLabel: 'For tenants',
        customerDescription: 'Get help finding a home that suits your needs and preferred area.',
      },
      {
        icon: Paintbrush,
        title: 'Painting and deep cleaning',
        ownerLabel: 'For property owners',
        ownerDescription: 'Get your property refreshed and cleaned before it is rented or handed over.',
        customerLabel: 'For tenants',
        customerDescription: 'Move into a clean home, with painting and deep cleaning coordinated when needed.',
      },
      {
        icon: Megaphone,
        title: 'Property marketing and management',
        ownerLabel: 'For property owners',
        ownerDescription: 'Promote your property and get help coordinating rental management.',
        customerLabel: 'For tenants',
        customerDescription: 'Get a clear contact for property details, rental coordination, and support.',
      },
      {
        icon: FileText,
        title: 'Agreement and tenant onboarding',
        ownerLabel: 'For property owners',
        ownerDescription: 'Get support preparing rental agreements and coordinating tenant move-in.',
        customerLabel: 'For tenants',
        customerDescription: 'Understand the agreement and complete the steps needed for move-in.',
      },
      {
        icon: Truck,
        title: 'Packers and movers partnerships',
        ownerLabel: 'For property owners',
        ownerDescription: 'Coordinate the move-out and handover when a tenant changes.',
        customerLabel: 'For tenants',
        customerDescription: 'Get connected with our packers and movers partners for your move.',
      },
    ],
  },
  sale: {
    title: 'Buy or sell a property',
    description:
      'From presenting a property to planning your purchase, get practical support on both sides of a sale.',
    services: [
      {
        icon: Megaphone,
        title: 'Property marketing',
        ownerLabel: 'For sellers',
        ownerDescription: 'Present and promote your property to people looking to buy in Bengaluru.',
        customerLabel: 'For buyers',
        customerDescription: 'Explore properties that match your location and purchase requirements.',
      },
      {
        icon: Paintbrush,
        title: 'Interior design',
        ownerLabel: 'For sellers',
        ownerDescription: 'Refresh or prepare your property so it is ready to present to buyers.',
        customerLabel: 'For buyers',
        customerDescription: 'Plan interiors for a home you are considering or have purchased.',
      },
      {
        icon: Lightbulb,
        title: 'Real estate consultation',
        ownerLabel: 'For sellers',
        ownerDescription: 'Talk through your sale, property presentation, and next steps.',
        customerLabel: 'For buyers',
        customerDescription: 'Get guidance as you compare properties, locations, and purchase options.',
      },
      {
        icon: FileCheck2,
        title: 'Khata, mutation and BESCOM support',
        ownerLabel: 'For sellers',
        ownerDescription: 'Get help coordinating property records and utility handover information.',
        customerLabel: 'For buyers',
        customerDescription: 'Get assistance with Khata applications, mutation, and BESCOM transfer steps.',
      },
    ],
  },
}

type Journey = keyof typeof serviceJourneys

export function Services() {
  const [activeJourney, setActiveJourney] = useState<Journey>('rent')
  const journey = serviceJourneys[activeJourney]

  return (
    <section id="services" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            How we help
          </p>
          <h2 className="mb-4 text-3xl font-bold text-balance sm:text-4xl md:text-5xl">
            Services for every property journey
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose rentals or buying and selling to see how we support everyone involved.
          </p>
        </div>

        <div
          className="mx-auto mb-10 grid max-w-3xl grid-cols-2 gap-3 rounded-2xl border border-border bg-secondary/50 p-2"
          role="group"
          aria-label="Choose a service category"
        >
          <button
            type="button"
            onClick={() => setActiveJourney('rent')}
            aria-pressed={activeJourney === 'rent'}
            className={`rounded-xl px-4 py-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:px-5 ${
              activeJourney === 'rent'
                ? 'bg-card text-foreground shadow-sm ring-1 ring-border'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <span className="block text-sm font-semibold sm:text-base">Rent</span>
            <span className="mt-1 block text-xs sm:text-sm">Owners and tenants</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveJourney('sale')}
            aria-pressed={activeJourney === 'sale'}
            className={`rounded-xl px-4 py-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:px-5 ${
              activeJourney === 'sale'
                ? 'bg-card text-foreground shadow-sm ring-1 ring-border'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <span className="block text-sm font-semibold sm:text-base">Buy or sell</span>
            <span className="mt-1 block text-xs sm:text-sm">Buyers and sellers</span>
          </button>
        </div>

        <motion.div
          key={activeJourney}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          aria-live="polite"
        >
          <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="text-2xl font-bold sm:text-3xl">{journey.title}</h3>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-right sm:text-base">
              {journey.description}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {journey.services.map((service, index) => {
              const Icon = service.icon

              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.25 }}
                  className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7"
                >
                  <span className="mb-5 grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <h4 className="mb-5 text-xl font-bold">{service.title}</h4>
                  <div className="grid flex-1 gap-3">
                    <div className="rounded-xl bg-secondary/65 p-4">
                      <p className="mb-1 text-xs font-bold uppercase tracking-wide text-primary">
                        {service.ownerLabel}
                      </p>
                      <p className="text-sm leading-relaxed text-foreground/75">
                        {service.ownerDescription}
                      </p>
                    </div>
                    <div className="rounded-xl bg-secondary/65 p-4">
                      <p className="mb-1 text-xs font-bold uppercase tracking-wide text-primary">
                        {service.customerLabel}
                      </p>
                      <p className="text-sm leading-relaxed text-foreground/75">
                        {service.customerDescription}
                      </p>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </motion.div>

        <div className="mt-10 text-center">
          <a
            href="/#contact"
            className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Talk to our team
          </a>
        </div>
      </div>
    </section>
  )
}

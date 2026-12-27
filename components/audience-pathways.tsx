'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Building2, KeyRound, Handshake } from 'lucide-react'

const pathways = [
  {
    icon: KeyRound,
    title: 'Looking for a home?',
    description: 'Browse available rentals and homes for sale across Bengaluru.',
    label: 'View available listings',
    href: '/listings',
  },
  {
    icon: Building2,
    title: 'Own a property?',
    description: 'Get help finding tenants, selling your property, or managing it.',
    label: 'Talk to our property team',
    href: '/#contact',
  },
  {
    icon: Handshake,
    title: 'Planning to buy or sell?',
    description: 'Get practical support through your next real estate decision.',
    label: 'Discuss your plans',
    href: '/#contact',
  },
]

export function AudiencePathways() {
  return (
    <section className="py-16 md:py-20" aria-labelledby="audience-pathways-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              How can we help?
            </p>
            <h2 id="audience-pathways-title" className="text-3xl font-bold text-balance sm:text-4xl">
              Start with what you need
            </h2>
          </div>
          <p className="max-w-xl text-muted-foreground">
            Support for tenants, property owners, buyers, and sellers—all in one place.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {pathways.map((pathway, index) => {
            const Icon = pathway.icon

            return (
              <motion.article
                key={pathway.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7"
              >
                <span className="mb-5 grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </span>
                <h3 className="mb-2 text-xl font-semibold">{pathway.title}</h3>
                <p className="mb-6 flex-1 leading-relaxed text-muted-foreground">
                  {pathway.description}
                </p>
                <a
                  href={pathway.href}
                  className="inline-flex w-fit items-center gap-2 font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
                >
                  {pathway.label}
                  <ArrowRight className="size-4" />
                </a>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

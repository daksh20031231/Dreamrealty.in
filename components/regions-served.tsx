'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'

const regions = [
  {
    name: 'North Bengaluru',
    description: 'Homes and investment opportunities across the north',
    areas: ['Whitefield', 'Marathahalli', 'Yelahanka', 'Hebbal'],
  },
  {
    name: 'South Bengaluru',
    description: 'Established communities and new developments',
    areas: ['Kanakapura Road', 'JP Nagar', 'Jayanagar', 'Bannerghatta Road'],
  },
  {
    name: 'East Bengaluru',
    description: 'Residential hubs near Bengaluru’s technology corridor',
    areas: ['Bellandur', 'Sarjapur', 'Varthur', 'Hoodi'],
  },
  {
    name: 'West Bengaluru',
    description: 'Connected neighbourhoods with a growing residential market',
    areas: ['Yeshwanthpur', 'Rajajinagar', 'Malleshwaram', 'Nagarbhavi'],
  },
  {
    name: 'Central Bengaluru',
    description: 'City-centre homes, offices, and commercial spaces',
    areas: ['MG Road', 'Shivajinagar', 'Indiranagar', 'Commercial Street'],
  },
  {
    name: 'Outer Ring Road',
    description: 'Popular residential and employment destinations',
    areas: ['Mahadevapura', 'Varthur', 'Rachenahalli', 'Budigere'],
  },
]

export function RegionsServed() {
  return (
    <section id="regions" className="bg-secondary/30 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            Local knowledge, Bengaluru wide
          </p>
          <h2 className="mb-4 text-3xl font-bold text-balance sm:text-4xl md:text-5xl">
            Real estate support across the city
          </h2>
          <p className="text-lg text-muted-foreground">
            From finding a rental to managing or selling a property, our team works across Bengaluru’s key neighbourhoods.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {regions.map((region, index) => (
            <motion.article
              key={region.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                  <MapPin className="size-5" />
                </span>
                <h3 className="text-xl font-semibold">{region.name}</h3>
              </div>
              <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                {region.description}
              </p>
              <ul className="flex flex-wrap gap-2" aria-label={`Areas in ${region.name}`}>
                {region.areas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-foreground/75"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/listings"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Check Active Listings
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

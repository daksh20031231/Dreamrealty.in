import type { Metadata } from 'next'
import { ArrowLeft, Building2 } from 'lucide-react'
import { ChannelPartnerProjects } from '@/components/channel-partner-projects'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { ListingsDirectory } from '@/components/listings-directory'
import { Navbar } from '@/components/navbar'

export const metadata: Metadata = {
  title: 'Available Properties in Bengaluru',
  description:
    'Browse available homes for rent and sale in Bengaluru. Search Dream Realty listings by property, neighbourhood, and availability.',
  alternates: { canonical: '/listings' },
}

export default function ListingsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <section className="border-b border-border bg-secondary/30 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <a
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <ArrowLeft className="size-4" />
              Company home
            </a>
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                <Building2 className="size-4" />
                Dream Realty listings
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
                Find your next home in Bengaluru
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Browse homes currently available for rent and sale. Filter by availability or search a property and neighbourhood.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16" aria-label="Available properties">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ListingsDirectory />
          </div>
        </section>

        <ChannelPartnerProjects />

        <section className="pb-14 md:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-primary px-6 py-8 text-primary-foreground sm:flex-row sm:items-center sm:px-9">
              <div>
                <h2 className="text-2xl font-bold">Have a property to list?</h2>
                <p className="mt-2 max-w-2xl text-primary-foreground/80">
                  Talk with Dream Realty about renting, selling, or managing your property.
                </p>
              </div>
              <a
                href="#contact"
                className="shrink-0 rounded-xl bg-background px-5 py-3 font-semibold text-foreground transition hover:bg-background/90"
              >
                Contact our team
              </a>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </div>
  )
}

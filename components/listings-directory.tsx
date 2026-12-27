'use client'

import { useMemo, useState } from 'react'
import { Bath, Bed, MapPin, Search, Square } from 'lucide-react'
import { propertyListings, type PropertyListing } from '@/lib/listings'
import { PropertyImageGallery } from '@/components/property-image-gallery'

const statusFilters = ['All properties', 'For Rent', 'For Sale'] as const
type StatusFilter = (typeof statusFilters)[number]

function ListingCard({ listing }: { listing: PropertyListing }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative h-64 overflow-hidden">
        <PropertyImageGallery
          images={listing.images}
          alt={`${listing.name} at ${listing.location}`}
          className="h-full w-full"
        />
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-semibold text-white shadow ${
            listing.status === 'For Sale' ? 'bg-emerald-700' : 'bg-sky-700'
          }`}
        >
          {listing.status}
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-black/65 px-3 py-1.5 text-xs font-medium text-white">
          {listing.region}
        </span>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        <div>
          <h2 className="text-xl font-bold leading-snug">{listing.name}</h2>
          <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
            {listing.location}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3">
          <p className="text-2xl font-bold text-primary">{listing.price}</p>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground/75">
            {listing.type}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 border-y border-border py-4 text-center">
          <div>
            <Bed aria-hidden="true" className="mx-auto mb-1 size-5 text-primary" />
            <p className="text-sm font-semibold">{listing.beds}</p>
            <span className="text-xs text-muted-foreground">Beds</span>
          </div>
          <div>
            <Bath aria-hidden="true" className="mx-auto mb-1 size-5 text-primary" />
            <p className="text-sm font-semibold">{listing.baths}</p>
            <span className="text-xs text-muted-foreground">Baths</span>
          </div>
          <div>
            <Square aria-hidden="true" className="mx-auto mb-1 size-5 text-primary" />
            <p className="text-sm font-semibold">{listing.sqft.toLocaleString('en-IN')}</p>
            <span className="text-xs text-muted-foreground">Sq. ft.</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-muted-foreground">Furnishing</span>
          <span className="text-right font-medium">{listing.furnishType}</span>
        </div>

        <a
          href="#contact"
          className="block rounded-xl bg-primary px-4 py-3 text-center font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Ask about this property
        </a>
      </div>
    </article>
  )
}

export function ListingsDirectory() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All properties')
  const [search, setSearch] = useState('')

  const filteredListings = useMemo(() => {
    const searchTerm = search.trim().toLowerCase()

    return propertyListings.filter((listing) => {
      const matchesStatus = statusFilter === 'All properties' || listing.status === statusFilter
      const matchesSearch =
        searchTerm.length === 0 ||
        `${listing.name} ${listing.location} ${listing.region} ${listing.type}`
          .toLowerCase()
          .includes(searchTerm)

      return matchesStatus && matchesSearch
    })
  }, [search, statusFilter])

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex flex-wrap gap-2" aria-label="Filter listings by availability">
          {statusFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setStatusFilter(filter)}
              aria-pressed={statusFilter === filter}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                statusFilter === filter
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-foreground/75 hover:text-foreground'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <label className="relative block w-full sm:max-w-xs">
          <span className="sr-only">Search properties by name or area</span>
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by property or area"
            className="h-11 w-full rounded-xl border border-input bg-background pl-10 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
      </div>

      <p className="mb-5 text-sm text-muted-foreground" aria-live="polite">
        Showing {filteredListings.length} {filteredListings.length === 1 ? 'property' : 'properties'}
      </p>

      {filteredListings.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredListings.map((listing) => (
            <ListingCard key={listing.slug} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
          <h2 className="text-xl font-semibold">No matching properties</h2>
          <p className="mt-2 text-muted-foreground">Try another search or choose a different availability filter.</p>
          <button
            type="button"
            onClick={() => {
              setSearch('')
              setStatusFilter('All properties')
            }}
            className="mt-5 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}

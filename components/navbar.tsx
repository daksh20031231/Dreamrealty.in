'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { motion } from 'framer-motion'

const sectionLinks = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'regions', label: 'Areas' },
  { id: 'channel-partner-projects', label: 'Projects' },
  { id: 'join-us', label: 'Join Us' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar() {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)
  const homeSectionHref = (id: string) => {
    if (pathname === '/' || (pathname === '/listings' && id === 'contact')) return `#${id}`
    return `/#${id}`
  }
  const linkHref = (id: string) =>
    id === 'channel-partner-projects' ? '/listings#channel-partner-projects' : homeSectionHref(id)

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-x-0 top-3 z-50 mx-auto w-[calc(100%-1rem)] max-w-7xl"
        aria-label="Main navigation"
      >
        <div
          className={`border border-border/70 bg-background/55 px-3 shadow-lg shadow-foreground/10 backdrop-blur-2xl transition-[border-radius] sm:px-5 lg:px-7 ${
            mobileOpen ? 'rounded-3xl' : 'rounded-full'
          }`}
        >
          <div className="flex h-14 items-center justify-between lg:h-16">
            <a href="/" className="flex items-center leading-tight" aria-label="Dream Realty home">
              <span className="text-lg font-bold text-foreground">Dream Realty</span>
            </a>

            <div className="hidden items-center gap-6 lg:flex">
              {sectionLinks.map((link) => (
                <a
                  key={link.id}
                  href={linkHref(link.id)}
                  className="text-sm font-medium text-foreground/75 transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/listings"
                className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
              >
                View Listings
              </a>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                className="rounded-lg p-2 transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {resolvedTheme === 'dark' ? (
                  <Sun className="size-5 text-primary" />
                ) : (
                  <Moon className="size-5 text-primary" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((open) => !open)}
                className="rounded-lg p-2 transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
              >
                {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div id="mobile-navigation" className="border-t border-border py-3 lg:hidden">
              <div className="flex flex-col gap-1">
                {sectionLinks.map((link) => (
                  <a
                    key={link.id}
                    href={linkHref(link.id)}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-secondary hover:text-primary"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="/listings"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
                >
                  View Listings
                </a>
              </div>
            </div>
          )}
        </div>
      </motion.nav>
      <div aria-hidden="true" className="h-20" />
    </>
  )
}

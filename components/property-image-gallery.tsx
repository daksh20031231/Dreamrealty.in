'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type PropertyImageGalleryProps = {
  images: string[]
  alt: string
  className: string
}

export function PropertyImageGallery({ images, alt, className }: PropertyImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = images[activeIndex]

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + images.length) % images.length)
  }

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % images.length)
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {activeImage.startsWith('linear-gradient') ? (
        <div className="h-full w-full" style={{ background: activeImage }} />
      ) : (
        <Image
          src={activeImage}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 500px"
          quality={75}
          className="object-cover"
          loading="lazy"
        />
      )}

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={showPrevious}
            aria-label={`Previous photo of ${alt}`}
            className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white shadow transition hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label={`Next photo of ${alt}`}
            className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white shadow transition hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronRight className="size-5" />
          </button>
          <span
            aria-live="polite"
            className="absolute bottom-3 right-3 rounded-full bg-black/65 px-2.5 py-1 text-xs font-medium text-white"
          >
            {activeIndex + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  )
}

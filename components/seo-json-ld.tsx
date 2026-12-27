const siteUrl = 'https://dreamrealty.in'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'RealEstateAgent',
      '@id': `${siteUrl}/#real-estate-agent`,
      name: 'Dream Realty',
      url: siteUrl,
      image: `${siteUrl}/Hero_section_images/Provident Park Square.jpg`,
      description:
        'Dream Realty supports Bengaluru owners and tenants with rentals, property management, painting, deep cleaning, rental agreements, tenant onboarding, and moving partnerships. Buyers and sellers can get property marketing, interiors, consultation, Khata, mutation, and BESCOM transfer assistance.',
      telephone: ['+918971187951', '+917597526065'],
      priceRange: '₹₹',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Opposite Provident Park Square, Judicial Layout, Thalaghattpura',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        postalCode: '560109',
        addressCountry: 'IN',
      },
      areaServed: [
        'Bengaluru',
        'South Bengaluru',
        'North Bengaluru',
        'East Bengaluru',
        'West Bengaluru',
        'Central Bengaluru',
        'Kanakapura Road',
        'Bannerghatta Road',
      ],
      sameAs: [
        'https://www.instagram.com/dreamrealtyservices/',
        'https://www.linkedin.com/in/dream-realty-services-llp-5b7036429/',
      ],
      makesOffer: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Property Rentals in Bengaluru',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Property Buying and Selling in Bengaluru',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Property Management in Bengaluru',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Rental Property Preparation and Tenant Onboarding in Bengaluru',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Painting and Deep Cleaning in Bengaluru',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Khata, Mutation, and BESCOM Transfer Assistance in Bengaluru',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Interior Design and Real Estate Consultation in Bengaluru',
          },
        },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Dream Realty',
      publisher: {
        '@id': `${siteUrl}/#real-estate-agent`,
      },
      inLanguage: 'en-IN',
    },
  ],
}

export function SeoJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
      }}
    />
  )
}

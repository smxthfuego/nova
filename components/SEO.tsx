import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'product';
  productSchema?: {
    name: string;
    image: string;
    description: string;
    brand: string;
    category?: string;
    offers?: {
      availability: string;
      url: string;
    };
  };
}

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage = '/og-image.jpg',
  ogType = 'website',
  productSchema,
}) => {
  const siteUrl = 'https://novadecorative.com';
  const fullTitle = title.includes('Nova Decorative') ? title : `${title} | Nova Decorative`;
  const fullCanonicalUrl = canonicalUrl ? `${siteUrl}${canonicalUrl}` : siteUrl;
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`;

  // Generate JSON-LD structured data for products
  const productJsonLd = productSchema ? {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: productSchema.name,
    image: productSchema.image.startsWith('http') ? productSchema.image : `${siteUrl}${productSchema.image}`,
    description: productSchema.description,
    brand: {
      '@type': 'Brand',
      name: productSchema.brand,
    },
    ...(productSchema.category && { category: productSchema.category }),
    ...(productSchema.offers && {
      offers: {
        '@type': 'Offer',
        availability: `https://schema.org/${productSchema.offers.availability}`,
        url: productSchema.offers.url.startsWith('http') ? productSchema.offers.url : `${siteUrl}${productSchema.offers.url}`,
        priceCurrency: 'INR',
      },
    }),
  } : null;

  // Organization JSON-LD
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Nova Decorative',
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description: 'Premium decorative wall panels, ceiling tiles, and 3D wall panels for luxury interiors',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-9558011107',
      contactType: 'Customer Service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
    sameAs: [
      'https://www.facebook.com/novadecorativepanels',
      'https://www.instagram.com/novadecorativepanels',
    ],
  };

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={fullCanonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullOgImage} />
      <meta property="og:site_name" content="Nova Decorative" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullCanonicalUrl} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={fullOgImage} />

      {/* Additional SEO Tags */}
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="googlebot" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <meta name="author" content="Nova Decorative" />

      {/* Geo Tags for Local SEO */}
      <meta name="geo.region" content="IN" />
      <meta name="geo.placename" content="India" />

      {/* JSON-LD Structured Data */}
      {productJsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(productJsonLd)}
        </script>
      )}
      <script type="application/ld+json">
        {JSON.stringify(organizationJsonLd)}
      </script>
    </Helmet>
  );
};

export default SEO;

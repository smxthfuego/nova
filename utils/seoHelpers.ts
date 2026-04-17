// SEO Helper Functions for Nova Decorative

interface ProductSEOData {
  title: string;
  description: string;
  keywords: string;
}

interface CategorySEOData {
  title: string;
  description: string;
  keywords: string;
  h1: string;
}

// Generate product-specific SEO based on category and product details
export const generateProductSEO = (
  productName: string,
  category: string,
  colorName: string,
  material: string,
  finish: string,
  size: string
): ProductSEOData => {
  const categoryKeywords: Record<string, string[]> = {
    '3d-wall-panels': [
      '3D wall panels',
      'textured wall panels',
      'dimensional wall decor',
      '3D wall covering',
      'sculptured wall panels India',
      'modern wall panels',
      'decorative 3D panels'
    ],
    'self-adhesive': [
      'self adhesive wall panels',
      'peel and stick wall panels',
      'DIY wall panels',
      'easy install wall decor',
      'stick on wall panels India',
      'removable wall panels',
      'adhesive decorative panels'
    ],
    '2x2-ceiling-tiles': [
      '2x2 ceiling tiles',
      'decorative ceiling tiles',
      'drop ceiling tiles',
      'suspended ceiling panels',
      'false ceiling tiles India',
      'designer ceiling tiles',
      'acoustic ceiling tiles'
    ],
    'decorative-wall-panels': [
      'decorative wall panels',
      '2x2 wall panels',
      'designer wall panels',
      'luxury wall panels India',
      'premium wall covering',
      'architectural wall panels',
      'interior wall panels'
    ],
    'large-format': [
      '20x40 wall panels',
      'large format wall panels',
      'oversized wall panels',
      'commercial wall panels',
      'large decorative panels India',
      'big wall panels',
      'extra large wall decor'
    ],
    'jharukha': [
      'jharokha panels',
      'traditional Indian wall panels',
      'ethnic wall decor',
      'heritage wall panels India',
      'rajasthani jharokha design',
      'cultural wall art',
      'Indian architectural panels'
    ],
    'ganesh-decor': [
      'ganesh wall panels',
      'pooja room panels',
      'religious wall decor',
      'spiritual wall art India',
      'ganesh ji wall panels',
      'temple wall decor',
      'devotional wall panels'
    ],
    'accessories': [
      'wall panel accessories',
      'panel installation accessories',
      'wall decor accessories India',
      'panel mounting hardware',
      'decorative panel accessories',
      'wall panel trims',
      'panel finishing accessories'
    ]
  };

  const categoryNames: Record<string, string> = {
    '3d-wall-panels': '3D Wall Panels',
    'self-adhesive': 'Self Adhesive Wall Panels',
    '2x2-ceiling-tiles': '2x2 Ceiling Tiles',
    'decorative-wall-panels': 'Decorative Wall Panels',
    'large-format': '20x40 Inch Large Format Panels',
    'jharukha': 'Jharokha Decorative Panels',
    'ganesh-decor': 'Ganesh Decor Panels',
    'accessories': 'Wall Panel Accessories'
  };

  const categoryName = categoryNames[category] || 'Decorative Panels';
  const keywords = categoryKeywords[category] || [];
  
  // Build targeted title
  const title = `${productName} ${colorName !== 'Default' ? `in ${colorName}` : ''} | ${categoryName} | Buy Online India`;
  
  // Build conversion-focused description
  const description = `Buy ${productName} ${colorName !== 'Default' ? `in ${colorName} color` : ''} online. Premium ${material} ${categoryName.toLowerCase()} with ${finish} finish. ${size} size. Water-resistant, fire-rated, easy installation. Free shipping across India. Best prices guaranteed.`;
  
  // Build comprehensive keywords
  const keywordsList = [
    productName,
    colorName !== 'Default' ? colorName : '',
    `${productName} online`,
    `buy ${categoryName.toLowerCase()}`,
    `${categoryName} India`,
    `${material} wall panels`,
    `${finish} finish panels`,
    `${size} panels`,
    ...keywords,
    'Nova Decorative',
    'wall panels online India',
    'decorative panels manufacturer',
    'premium wall decor',
    'luxury interior panels',
    'home decor panels',
    'office wall panels',
    'commercial wall panels',
    'residential wall panels'
  ].filter(Boolean);

  return {
    title: title.substring(0, 60), // Keep under 60 chars
    description: description.substring(0, 160), // Keep under 160 chars
    keywords: keywordsList.join(', ')
  };
};

// Generate category-specific SEO
export const generateCategorySEO = (
  categoryId: string,
  productCount: number,
  variantCount: number
): CategorySEOData => {
  const categoryData: Record<string, CategorySEOData> = {
    '3d-wall-panels': {
      title: '3D Wall Panels Online India | Buy Textured Wall Panels | Nova Decorative',
      description: `Shop ${productCount}+ premium 3D wall panels with ${variantCount}+ designs. Textured, dimensional wall decor for homes & offices. Water-resistant, fire-rated. Free shipping across India. Best prices on 3D wall covering.`,
      keywords: '3D wall panels India, buy 3D wall panels online, textured wall panels, dimensional wall decor, 3D wall covering, sculptured wall panels, modern wall panels, decorative 3D panels, wall panels online India, 3D wall panels price, 3D wall panels for home, 3D wall panels for office',
      h1: 'Premium 3D Wall Panels - Transform Your Space with Textured Elegance'
    },
    'self-adhesive': {
      title: 'Self Adhesive Wall Panels | Peel and Stick Wall Decor | Buy Online India',
      description: `${productCount}+ self adhesive wall panels, ${variantCount}+ designs. Easy DIY installation, no tools needed. Peel & stick wall panels for home, office. Water-resistant, removable. Free shipping India. Best prices guaranteed.`,
      keywords: 'self adhesive wall panels, peel and stick wall panels, DIY wall panels, easy install wall decor, stick on wall panels India, removable wall panels, adhesive decorative panels, self stick wall panels, peel and stick wall decor, DIY home decor panels',
      h1: 'Self Adhesive Wall Panels - Easy DIY Installation, No Tools Required'
    },
    '2x2-ceiling-tiles': {
      title: '2x2 Ceiling Tiles India | Decorative Drop Ceiling Tiles | Buy Online',
      description: `${productCount}+ designer 2x2 ceiling tiles, ${variantCount}+ patterns. Premium drop ceiling tiles for false ceiling. Fire-rated, acoustic, water-resistant. Perfect for homes, offices, commercial spaces. Free shipping India.`,
      keywords: '2x2 ceiling tiles, decorative ceiling tiles India, drop ceiling tiles, suspended ceiling panels, false ceiling tiles, designer ceiling tiles, acoustic ceiling tiles, 2x2 ceiling tiles price, ceiling tiles online India, commercial ceiling tiles',
      h1: '2x2 Decorative Ceiling Tiles - Premium False Ceiling Solutions'
    },
    'decorative-wall-panels': {
      title: 'Decorative Wall Panels India | 2x2 Designer Wall Panels | Buy Online',
      description: `${productCount}+ luxury decorative wall panels, ${variantCount}+ designs. Premium 2x2 designer wall panels for homes & offices. Water-resistant, fire-rated, easy installation. Free shipping across India. Best prices on wall panels.`,
      keywords: 'decorative wall panels India, 2x2 wall panels, designer wall panels, luxury wall panels, premium wall covering, architectural wall panels, interior wall panels, wall panels online India, decorative wall panels price, wall panels for home',
      h1: 'Decorative Wall Panels - Luxury Designer Panels for Modern Interiors'
    },
    'large-format': {
      title: '20x40 Inch Wall Panels | Large Format Decorative Panels | Buy Online India',
      description: `${productCount}+ large format 20x40 inch wall panels, ${variantCount}+ designs. Oversized self-adhesive panels for commercial & residential spaces. Water-resistant, easy installation. Free shipping India. Best prices guaranteed.`,
      keywords: '20x40 wall panels, large format wall panels, oversized wall panels, commercial wall panels, large decorative panels India, big wall panels, extra large wall decor, 20x40 inch panels, large format panels online',
      h1: '20x40 Inch Large Format Wall Panels - Perfect for Commercial Spaces'
    },
    'jharukha': {
      title: 'Jharokha Wall Panels India | Traditional Rajasthani Design | Buy Online',
      description: `${productCount}+ authentic jharokha wall panels, ${variantCount}+ designs. Traditional Indian heritage panels for ethnic home decor. Premium quality, intricate designs. Free shipping across India. Best prices on jharokha panels.`,
      keywords: 'jharokha panels India, traditional Indian wall panels, ethnic wall decor, heritage wall panels, rajasthani jharokha design, cultural wall art, Indian architectural panels, jharokha wall decor, traditional wall panels online',
      h1: 'Jharokha Wall Panels - Authentic Traditional Indian Heritage Design'
    },
    'ganesh-decor': {
      title: 'Ganesh Wall Panels | Pooja Room Decor Panels | Buy Online India',
      description: `${productCount}+ Ganesh wall panels, ${variantCount}+ designs. Premium pooja room decorative panels, spiritual wall art. Perfect for temples, prayer rooms. High-quality craftsmanship. Free shipping India. Best prices guaranteed.`,
      keywords: 'ganesh wall panels, pooja room panels, religious wall decor, spiritual wall art India, ganesh ji wall panels, temple wall decor, devotional wall panels, pooja room wall panels, ganesh decor online India',
      h1: 'Ganesh Decorative Panels - Premium Pooja Room Wall Decor'
    },
    'accessories': {
      title: 'Wall Panel Accessories India | Installation Hardware | Buy Online',
      description: `Complete range of wall panel accessories & installation hardware. Mounting brackets, trims, adhesives, finishing accessories. Premium quality, easy installation. Free shipping across India. Best prices on panel accessories.`,
      keywords: 'wall panel accessories, panel installation accessories, wall decor accessories India, panel mounting hardware, decorative panel accessories, wall panel trims, panel finishing accessories, installation hardware online',
      h1: 'Wall Panel Accessories - Complete Installation & Finishing Solutions'
    }
  };

  return categoryData[categoryId] || {
    title: `Premium Decorative Panels | Buy Online India | Nova Decorative`,
    description: `Shop ${productCount}+ premium decorative panels with ${variantCount}+ designs. Water-resistant, fire-rated, easy installation. Free shipping across India. Best prices guaranteed.`,
    keywords: 'decorative panels India, wall panels online, ceiling tiles, interior decor panels, premium wall panels, buy panels online India',
    h1: 'Premium Decorative Panels - Transform Your Space'
  };
};

// Generate location-based SEO (for future expansion)
export const generateLocationSEO = (
  productName: string,
  city: string = 'India'
): ProductSEOData => {
  return {
    title: `${productName} in ${city} | Buy Wall Panels ${city} | Nova Decorative`,
    description: `Buy ${productName} in ${city}. Premium wall panels & ceiling tiles available in ${city}. Free delivery, professional installation support. Best prices in ${city}. Call +91-9558011107.`,
    keywords: `${productName} ${city}, wall panels ${city}, ceiling tiles ${city}, decorative panels ${city}, buy wall panels ${city}, ${city} wall panels dealer, ${city} interior decor`
  };
};

// Generate application-based SEO
export const generateApplicationSEO = (application: string): string[] => {
  const applicationKeywords: Record<string, string[]> = {
    'Living Room': [
      'living room wall panels',
      'living room decor panels',
      'living room wall decor',
      'modern living room panels',
      'luxury living room walls'
    ],
    'Bedroom': [
      'bedroom wall panels',
      'bedroom decor panels',
      'bedroom wall decor',
      'modern bedroom panels',
      'luxury bedroom walls'
    ],
    'Office': [
      'office wall panels',
      'commercial wall panels',
      'office interior panels',
      'corporate wall decor',
      'professional office panels'
    ],
    'Restaurant': [
      'restaurant wall panels',
      'cafe wall decor',
      'restaurant interior panels',
      'commercial restaurant panels',
      'hospitality wall panels'
    ],
    'Hotel': [
      'hotel wall panels',
      'hotel interior panels',
      'luxury hotel decor',
      'hospitality wall panels',
      'hotel lobby panels'
    ],
    'Retail': [
      'retail wall panels',
      'shop wall decor',
      'retail interior panels',
      'store wall panels',
      'commercial retail panels'
    ]
  };

  return applicationKeywords[application] || [];
};

// Generate FAQ schema for products
export const generateProductFAQ = (productName: string, category: string) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `What is the price of ${productName}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `The price of ${productName} varies based on quantity and color selection. Contact us at +91-9558011107 for the best quote and bulk discounts.`
        }
      },
      {
        '@type': 'Question',
        name: `Is ${productName} water-resistant?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes, ${productName} features advanced water-resistant coating, making it perfect for high-humidity areas like bathrooms and kitchens.`
        }
      },
      {
        '@type': 'Question',
        name: `How to install ${productName}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${productName} features an easy interlocking system for quick installation. Professional installation guides are available. Contact us for installation support.`
        }
      },
      {
        '@type': 'Question',
        name: `Do you ship ${productName} across India?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes, we provide free shipping of ${productName} across India. Delivery typically takes 5-7 business days depending on your location.`
        }
      }
    ]
  };
};

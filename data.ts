import { Product, Category, Testimonial, Project } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'ceiling-tiles',
    title: 'Ceiling Tiles',
    description: 'Transform overhead spaces with our premium PVC and mineral fiber ceiling tiles.',
    image: 'https://picsum.photos/id/16/800/600',
  },
  {
    id: '3d-wall-panels',
    title: '3D Wall Panels',
    description: 'Add depth and architectural character with our signature 3D wall panels.',
    image: 'https://picsum.photos/id/42/800/600',
  },
  {
    id: 'self-adhesive',
    title: 'Self-Adhesive Panels',
    description: 'DIY-friendly luxury. Peel, stick, and transform your space in minutes.',
    image: 'https://picsum.photos/id/56/800/600',
  },
  {
    id: 'large-format',
    title: '20x40 Inch Panels',
    description: 'Grand scale panels for commercial lobbies and expansive feature walls.',
    image: 'https://picsum.photos/id/24/800/600',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Geometric Wave 3D',
    category: '3d-wall-panels',
    priceRange: '₹₹',
    image: 'https://picsum.photos/id/11/600/600',
    description: 'A flowing, rhythmic pattern that creates a sense of movement on any wall.',
    features: ['Waterproof', 'Fire Resistant', 'Paintable'],
    specs: {
      size: '500mm x 500mm',
      thickness: '1.5mm',
      material: 'PVC',
      finish: 'Matte White',
      weight: '300g/tile',
    },
    applications: ['Living Room', 'Office Reception', 'Hotel Lobby'],
  },
  {
    id: '2',
    name: 'Royal Coffered Ceiling',
    category: 'ceiling-tiles',
    priceRange: '₹₹₹',
    image: 'https://picsum.photos/id/20/600/600',
    description: 'Classic elegance redefined. Adds instant sophistication to any room.',
    features: ['Lightweight', 'Moisture Proof', 'Easy Drop-in'],
    specs: {
      size: '2ft x 2ft',
      thickness: '0.5mm',
      material: 'PVC',
      finish: 'Antique Gold',
      weight: '200g/tile',
    },
    applications: ['Banquet Hall', 'Luxury Home', 'Restaurant'],
  },
  {
    id: '3',
    name: 'Modern Brick Self-Stick',
    category: 'self-adhesive',
    priceRange: '₹',
    image: 'https://picsum.photos/id/33/600/600',
    description: 'The industrial look without the hassle of masonry. Soft touch foam.',
    features: ['Sound Absorption', 'Self-Adhesive', 'Impact Resistant'],
    specs: {
      size: '70cm x 77cm',
      thickness: '8mm',
      material: 'XPE Foam',
      finish: 'Textured White',
      weight: '150g/sheet',
    },
    applications: ['Bedroom', 'Kids Room', 'Studio'],
  },
  {
    id: '4',
    name: 'Titan Large Format',
    category: 'large-format',
    priceRange: '₹₹₹₹',
    image: 'https://picsum.photos/id/48/600/600',
    description: 'Seamless coverage for large walls with minimal join lines.',
    features: ['High Impact', 'Seamless Look', 'Commercial Grade'],
    specs: {
      size: '20in x 40in',
      thickness: '2mm',
      material: 'Reinforced PVC',
      finish: 'Gloss White',
      weight: '600g/panel',
    },
    applications: ['Mall', 'Airport', 'Corporate Office'],
  },
  {
    id: '5',
    name: 'Hexagon Hive',
    category: '3d-wall-panels',
    priceRange: '₹₹',
    image: 'https://picsum.photos/id/59/600/600',
    description: 'Modern geometric honeycomb design for a tech-inspired look.',
    features: ['Waterproof', 'Paintable', 'Eco-friendly'],
    specs: {
      size: '500mm x 500mm',
      thickness: '1mm',
      material: 'Plant Fiber',
      finish: 'Raw',
      weight: '250g/tile',
    },
    applications: ['Gaming Room', 'Startups', 'Retail'],
  },
  {
    id: '6',
    name: 'Victorian Floral',
    category: 'ceiling-tiles',
    priceRange: '₹₹',
    image: 'https://picsum.photos/id/66/600/600',
    description: 'Intricate floral patterns reminiscent of the Victorian era.',
    features: ['Washable', 'Mold Free', 'Termite Proof'],
    specs: {
      size: '2ft x 2ft',
      thickness: '0.4mm',
      material: 'PVC',
      finish: 'Pearl White',
      weight: '180g/tile',
    },
    applications: ['Heritage Home', 'Tea Room', 'Boutique'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Grand Hyatt Lobby',
    location: 'Mumbai',
    image: 'https://picsum.photos/id/122/800/600',
    category: 'Hospitality',
    images: [
      'https://picsum.photos/id/122/800/600',
      'https://picsum.photos/id/123/800/600',
      'https://picsum.photos/id/124/800/600',
    ],
  },
  {
    id: 2,
    title: 'TechPark Conference Center',
    location: 'Bangalore',
    image: 'https://picsum.photos/id/133/800/600',
    category: 'Corporate',
    images: [
      'https://picsum.photos/id/133/800/600',
      'https://picsum.photos/id/134/800/600',
      'https://picsum.photos/id/135/800/600',
    ],
  },
  {
    id: 3,
    title: 'Skyline Penthouse',
    location: 'Dubai',
    image: 'https://picsum.photos/id/155/800/600',
    category: 'Residential',
    images: [
      'https://picsum.photos/id/155/800/600',
      'https://picsum.photos/id/156/800/600',
      'https://picsum.photos/id/157/800/600',
    ],
  },
  {
    id: 4,
    title: 'Private Residence',
    location: 'New Delhi',
    image: 'https://picsum.photos/id/158/800/600',
    category: 'Residential',
    images: [
      'https://picsum.photos/id/158/800/600',
      'https://picsum.photos/id/159/800/600',
      'https://picsum.photos/id/161/800/600',
    ],
  },
  {
    id: 5,
    title: 'Cineplex Gold',
    location: 'Pune',
    image: 'https://picsum.photos/id/160/800/600',
    category: 'Commercial',
    images: [
      'https://picsum.photos/id/160/800/600',
      'https://picsum.photos/id/162/800/600',
      'https://picsum.photos/id/163/800/600',
    ],
  },
  {
    id: 6,
    title: 'Boutique Hotel',
    location: 'Goa',
    image: 'https://picsum.photos/id/164/800/600',
    category: 'Hospitality',
    images: [
      'https://picsum.photos/id/164/800/600',
      'https://picsum.photos/id/165/800/600',
      'https://picsum.photos/id/166/800/600',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Ar. Rajesh Malhotra',
    role: 'Principal Architect',
    company: 'Design Studio 9',
    text: 'Nova Decorative products are a game-changer for our projects. The precision and finish are unmatched in the market.',
  },
  {
    id: 2,
    name: 'Sarah Jenkins',
    role: 'Interior Designer',
    company: 'Freelance',
    text: 'My clients love the 3D wall panels. They add such a premium feel without the massive cost of custom millwork.',
  },
  {
    id: 3,
    name: 'Vikram Singh',
    role: 'Procurement Manager',
    company: 'BuildCon Group',
    text: 'Reliable supply chain and consistent quality. Nova is our go-to partner for all large-scale commercial fit-outs.',
  },
];

export const INSTALLATION_STEPS = [
  {
    id: 1,
    title: 'Surface Preparation',
    description: 'Ensure the wall or ceiling surface is clean, dry, and flat. Remove any loose paint or debris.',
  },
  {
    id: 2,
    title: 'Measurement & Layout',
    description: 'Find the center of the area and mark your guidelines. Plan your layout to balance cut tiles at the edges.',
  },
  {
    id: 3,
    title: 'Adhesive Application',
    description: 'Apply construction adhesive to the back of the panel on the flat spots that contact the wall.',
  },
  {
    id: 4,
    title: 'Placement',
    description: 'Press the panel firmly against the surface. Use a level to ensure alignment.',
  },
  {
    id: 5,
    title: 'Finishing',
    description: 'Caulk any seams if required. For paintable panels, prime and paint after adhesive has fully cured.',
  },
];
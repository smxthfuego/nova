import { Product, Category, Testimonial, Project } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'ceiling-tiles',
    title: 'Decorative Ceiling Tiles',
    description: 'Transform overhead spaces with our premium PVC and mineral fiber ceiling tiles. Acoustic precision meets aesthetic brilliance.',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'wall-panels',
    title: 'Decorative Wall Panels',
    description: 'Elegant wall panels that add texture and depth to any room. Perfect for accent walls and feature areas.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: '3d-wall-panels',
    title: '3D Wall Panels',
    description: 'Add depth and architectural character with our signature 3D wall panels. Create stunning feature walls that demand attention.',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'self-adhesive',
    title: 'Self-Adhesive Panels',
    description: 'DIY-friendly luxury. Peel, stick, and transform your space in minutes with our realistic textures and durable finishes.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'large-format',
    title: '20x40 Inch Panels',
    description: 'Grand scale panels for commercial lobbies and expansive feature walls. Seamless elegance for high-impact interiors.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'jharukha',
    title: 'Jharukha Panels',
    description: 'Traditional Indian jharukha-inspired decorative panels. Bring heritage elegance to modern spaces.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'ganesh-decor',
    title: 'Ganesh Decor Panels',
    description: 'Beautifully crafted Ganesh-themed decorative panels for pooja rooms, entryways, and spiritual spaces.',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'wall-art',
    title: 'Wall Art & Accessories',
    description: 'Curated collection of wall art and decorative accessories to complement your interior design vision.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop',
    category: 'Hospitality',
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590490360182-f33efe29a795?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: 2,
    title: 'TechPark Conference Center',
    location: 'Bangalore',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800&auto=format&fit=crop',
    category: 'Corporate',
    images: [
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: 3,
    title: 'Skyline Penthouse',
    location: 'Dubai',
    image: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=800&auto=format&fit=crop',
    category: 'Residential',
    images: [
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: 4,
    title: 'Private Residence',
    location: 'New Delhi',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop',
    category: 'Residential',
    images: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616137466211-f939a420be84?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: 5,
    title: 'Cineplex Gold',
    location: 'Pune',
    image: 'https://images.unsplash.com/photo-1517604931442-71053e3e2c3c?q=80&w=800&auto=format&fit=crop',
    category: 'Commercial',
    images: [
      'https://images.unsplash.com/photo-1517604931442-71053e3e2c3c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1444653614773-995cb1ef902c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: 6,
    title: 'Boutique Hotel',
    location: 'Goa',
    image: 'https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?q=80&w=800&auto=format&fit=crop',
    category: 'Hospitality',
    images: [
      'https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=800&auto=format&fit=crop',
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
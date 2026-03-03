import { Product, Category, Testimonial, Project } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'ceiling-tiles',
    title: 'Decorative Ceiling Tiles',
    description: 'Transform overhead spaces with our premium PVC and mineral fiber ceiling tiles. Acoustic precision meets aesthetic brilliance.',
    image: '/categoriesimg/DecorativeCeiling.png',
  },
  {
    id: 'wall-panels',
    title: 'Decorative Wall Panels',
    description: 'Elegant wall panels that add texture and depth to any room. Perfect for accent walls and feature areas.',
    image: '/categoriesimg/DecorativeWall.png',
  },
  {
    id: '3d-wall-panels',
    title: '3D Wall Panels',
    description: 'Add depth and architectural character with our signature 3D wall panels. Create stunning feature walls that demand attention.',
    image: '/categoriesimg/3DWallPanels.png',
  },
  {
    id: 'self-adhesive',
    title: 'Self-Adhesive Panels',
    description: 'DIY-friendly luxury. Peel, stick, and transform your space in minutes with our realistic textures and durable finishes.',
    image: '/categoriesimg/Self-adhesive3DWallPAnels.png',
  },
  {
    id: 'large-format',
    title: '20x40 Inch Panels',
    description: 'Grand scale panels for commercial lobbies and expansive feature walls. Seamless elegance for high-impact interiors.',
    image: '/categoriesimg/20x40.png',
  },
  {
    id: 'jharukha',
    title: 'Jharukha Panels',
    description: 'Traditional Indian jharukha-inspired decorative panels. Bring heritage elegance to modern spaces.',
    image: '/categoriesimg/jharukhapanels.png',
  },
  {
    id: 'ganesh-decor',
    title: 'Ganesh Decor Panels',
    description: 'Beautifully crafted Ganesh-themed decorative panels for pooja rooms, entryways, and spiritual spaces.',
    image: '/categoriesimg/ganeshdecorpanels.png',
  },
  {
    id: 'charcoal-louvers',
    title: 'WPC & Charcoal Louvers',
    description: 'Structural louvered panels designed for superior depth, acoustic precision, and architectural elegance in modern interiors.',
    image: '/categoriesimg/wallartdecor.png',
  },
];

import wallPanels3d from './src/data/categories/3d-wall-panels.json';
import wallPanels from './src/data/categories/wall-panels.json';
import ceilingTiles from './src/data/categories/ceiling-tiles.json';
import largeFormat from './src/data/categories/large-format.json';
import selfAdhesive from './src/data/categories/self-adhesive.json';
import jharukha from './src/data/categories/jharukha.json';
import ganeshDecor from './src/data/categories/ganesh-decor.json';
import charcoalLouvers from './src/data/categories/fire-rated-ribbon.json';

const createSlug = (name: string) => name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

export const PRODUCTS: Product[] = [
  ...wallPanels3d,
  ...wallPanels,
  ...ceilingTiles,
  ...largeFormat,
  ...selfAdhesive,
  ...jharukha,
  ...ganeshDecor,
  ...charcoalLouvers
].map((p: any) => ({
  ...p,
  slug: createSlug(p.name)
})) as Product[];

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
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop',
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
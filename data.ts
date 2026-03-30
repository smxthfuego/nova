import { Product, Category, Testimonial, Project } from './types';
// Data reload trigger

export const CATEGORIES: Category[] = [
  {
    id: '2x2-ceiling-tiles',
    title: 'Decorative Ceiling Tiles',
    description: 'Modern, high-precision tiles designed for professional grid systems and contemporary residential interiors.',
    image: '/categoriesimg/2x2-ceiling-tiles.png',
  },
  {
    id: 'decorative-wall-panels',
    title: 'Decorative Wall Panels',
    description: 'Elegant, high-precision panels designed for professional installations and contemporary residential interiors.',
    image: '/categoriesimg/DecorativeWall.png',
  },
  {
    id: 'wall-panels',
    title: 'Decorative Wall Panels',
    description: 'Elegant wall panels that add texture and depth to any room. Perfect for accent walls and feature areas.',
    image: '/categoriesimg/DecorativeWall.png',
    hideFromSidebar: true,
  },
  {
    id: '3d-wall-panels',
    title: '3D Wall Panels',
    description: 'Add depth and architectural character with our signature 3D wall panels. Create stunning feature walls that demand attention.',
    image: '/categoriesimg/3DWallPanels.png',
  },
  {
    id: 'self-adhesive',
    title: 'Self Adhesive 3D Wall Panels',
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
    title: 'Accessories',
    description: 'Structural louvered panels designed for superior depth, acoustic precision, and architectural elegance in modern interiors.',
    image: '/categoriesimg/wallartdecor.png',
    hideFromHome: true,
  },
];

import wallPanels3d from './src/data/categories/3d-wall-panels.json';
import wallPanels from './src/data/categories/wall-panels.json';
import largeFormat from './src/data/categories/large-format.json';
import selfAdhesive from './src/data/categories/self-adhesive.json';
import jharukha from './src/data/categories/jharukha.json';
import ganeshDecor from './src/data/categories/ganesh-decor.json';
import charcoalLouvers from './src/data/categories/fire-rated-ribbon.json';
import ceilingTiles2x2 from './src/data/categories/2x2-ceiling-tiles.json';

const createSlug = (name: string) => name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

export const PRODUCTS: Product[] = [
  ...wallPanels3d,
  ...wallPanels,
  ...largeFormat,
  ...selfAdhesive,
  ...jharukha,
  ...ganeshDecor,
  ...charcoalLouvers,
  ...ceilingTiles2x2,
  ...ceilingTiles2x2.map((p: any) => ({ 
    ...p, 
    id: `${p.id}-wall`, 
    name: p.name.replace(/2x2 Ceiling Tile|Ceiling Tile|Tile/gi, 'Wall Panel'),
    category: 'decorative-wall-panels' 
  })),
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
    name: 'Rohit Mehta',
    role: 'Interior Designer',
    company: 'Mumbai',
    text: 'I used their ceiling tiles for a residential project and the finish came out really premium. Installation was smooth and hassle-free. My client was very happy with the final look.'
  },
  {
    id: 2,
    name: 'Jessica Williams',
    role: 'Homeowner',
    company: 'USA',
    text: 'I ordered the 3D wall panels for my living room makeover. They were super easy to install and instantly upgraded the space. Really impressed with the quality.'
  },
  {
    id: 3,
    name: 'Amit Patel',
    role: 'Architect',
    company: 'Ahmedabad',
    text: 'These panels are a great solution for quick renovations. The self-adhesive feature saves a lot of time on site. Definitely a reliable product for modern interiors.'
  },
  {
    id: 4,
    name: 'Sarah Khan',
    role: 'Event Planner',
    company: 'Dubai',
    text: 'We used their panels for a wedding backdrop and the result was stunning. It gave a luxurious and elegant feel to the entire setup. Will definitely order again.'
  },
  {
    id: 5,
    name: 'Neha Shah',
    role: 'Homeowner',
    company: 'Rajkot',
    text: 'Installed ceiling tiles in my drawing room and it looks amazing now. The design is very elegant and easy to maintain. Worth every rupee.'
  },
  {
    id: 6,
    name: 'Daniel Lee',
    role: 'Restaurant Owner',
    company: 'Singapore',
    text: 'We installed 3D wall panels in our restaurant and customers keep complimenting the interiors. The texture adds a unique character. Great product overall.'
  },
  {
    id: 7,
    name: 'Karan Verma',
    role: 'Contractor',
    company: 'Delhi',
    text: 'Very easy to handle and install. My team completed the work much faster than usual. Good quality and strong adhesive.'
  },
  {
    id: 8,
    name: 'Priya Nair',
    role: 'Interior Stylist',
    company: 'Bangalore',
    text: 'I love the variety of designs they offer. It fits well with both modern and classic themes. Clients always appreciate the finish.'
  },
  {
    id: 9,
    name: 'Mohammed Ali',
    role: 'Event Company Owner',
    company: 'UAE',
    text: 'Perfect for event setups as it is lightweight and reusable. We used it for multiple functions and it performed really well. Good investment for our business.'
  },
  {
    id: 10,
    name: 'Emily Johnson',
    role: 'Home Decor Enthusiast',
    company: 'Australia',
    text: 'The panels completely transformed my wall into a feature element. Installation was simple and the quality feels durable. Highly recommended.'
  },
  {
    id: 11,
    name: 'Vikram Joshi',
    role: 'Architect',
    company: 'Pune',
    text: 'Used these panels in a commercial office project. The outcome was very professional and modern. Easy to recommend to clients.'
  },
  {
    id: 12,
    name: 'Jason Brown',
    role: 'Builder',
    company: 'USA',
    text: 'Great product for quick interior upgrades. No need for heavy construction work. Saves both time and cost.'
  },
  {
    id: 13,
    name: 'Rakesh Singh',
    role: 'Temple Committee Member',
    company: 'Varanasi',
    text: 'We used these panels for temple decoration and the finish looks divine. Everyone appreciated the elegant design. Very satisfied.'
  },
  {
    id: 14,
    name: 'Anita Desai',
    role: 'Homeowner',
    company: 'Surat',
    text: 'Very good quality and nice designs. My living room now looks completely different. Installation was very easy.'
  },
  {
    id: 15,
    name: 'Farhan Sheikh',
    role: 'Event Decorator',
    company: 'Mumbai',
    text: 'Jharukha design was a highlight in our wedding decor. It gave a royal and traditional touch. Clients were extremely happy.'
  },
  {
    id: 16,
    name: 'Chris Evans',
    role: 'Interior Contractor',
    company: 'UK',
    text: 'Panels are lightweight but strong. Installation was quick and clean. Perfect for modern projects.'
  },
  {
    id: 17,
    name: 'Pooja Gupta',
    role: 'Homeowner',
    company: 'Delhi',
    text: 'Loved the 3D effect on my wall. It looks stylish and unique. Very easy to clean as well.'
  },
  {
    id: 18,
    name: 'Ahmed Hassan',
    role: 'Hotel Owner',
    company: 'Dubai',
    text: 'We used these panels in hotel interiors and the feedback has been excellent. Looks premium and durable. Good value for money.'
  },
  {
    id: 19,
    name: 'Nikhil Shah',
    role: 'Architect',
    company: 'Rajkot',
    text: 'Great option for feature walls. The detailing is neat and precise. Works well in both homes and offices.'
  },
  {
    id: 20,
    name: 'Sophia Chen',
    role: 'Cafe Owner',
    company: 'Malaysia',
    text: 'Installed panels in my café and customers love clicking photos there. It adds a great aesthetic vibe. Totally satisfied.'
  },
  {
    id: 21,
    name: 'Manoj Kumar',
    role: 'Contractor',
    company: 'Jaipur',
    text: 'Self-adhesive feature is very useful. Saves labor cost and time. Quality is also very good.'
  },
  {
    id: 22,
    name: 'Olivia Martin',
    role: 'Homeowner',
    company: 'USA',
    text: 'I was looking for an easy DIY solution and these panels were perfect. The result exceeded my expectations. Looks amazing.'
  },
  {
    id: 23,
    name: 'Harsh Patel',
    role: 'Interior Designer',
    company: 'Ahmedabad',
    text: 'Used for multiple residential projects. Always consistent quality and finishing. Reliable supplier.'
  },
  {
    id: 24,
    name: 'Zaid Khan',
    role: 'Event Planner',
    company: 'Abu Dhabi',
    text: 'We use these panels regularly for events. Easy to install and gives a luxury look. Clients are always impressed.'
  },
  {
    id: 25,
    name: 'Kavita Sharma',
    role: 'Homeowner',
    company: 'Chandigarh',
    text: 'Very stylish and modern designs. My bedroom wall looks beautiful now. Highly recommended.'
  },
  {
    id: 26,
    name: 'Ryan Taylor',
    role: 'Architect',
    company: 'Australia',
    text: 'Good material quality and easy to work with. Perfect for quick renovation projects. Will use again.'
  },
  {
    id: 27,
    name: 'Deepak Yadav',
    role: 'Builder',
    company: 'Lucknow',
    text: 'Panels are easy to cut and install. Good flexibility for custom designs. Value for money product.'
  },
  {
    id: 28,
    name: 'Meera Iyer',
    role: 'Interior Designer',
    company: 'Chennai',
    text: 'Love the textures and patterns. It adds depth to the space. Clients are very satisfied.'
  },
  {
    id: 29,
    name: 'Omar Khalid',
    role: 'Event Company',
    company: 'UAE',
    text: 'Used for stage backdrop and it looked fantastic. Easy setup and removal. Great for rental use.'
  },
  {
    id: 30,
    name: 'Sneha Patel',
    role: 'Homeowner',
    company: 'Rajkot',
    text: 'Very easy installation and nice finish. My home looks more premium now. Happy with the purchase.'
  },
  {
    id: 31,
    name: 'David Wilson',
    role: 'Office Owner',
    company: 'USA',
    text: 'Installed in office reception area. Creates a strong first impression. Good quality panels.'
  },
  {
    id: 32,
    name: 'Rahul Jain',
    role: 'Architect',
    company: 'Indore',
    text: 'Perfect solution for modern interiors. Quick installation and clean finish. Highly recommend.'
  },
  {
    id: 33,
    name: 'Fatima Noor',
    role: 'Homeowner',
    company: 'Dubai',
    text: 'Beautiful designs and strong adhesive. The wall looks very elegant. Great product.'
  },
  {
    id: 34,
    name: 'Arjun Kapoor',
    role: 'Event Planner',
    company: 'Delhi',
    text: 'We used it for multiple events and it always delivers great results. Easy to manage and transport.'
  },
  {
    id: 35,
    name: 'Lisa Wong',
    role: 'Retail Store Owner',
    company: 'Singapore',
    text: 'Installed panels in my store and it attracts customers instantly. Very stylish look.'
  },
  {
    id: 36,
    name: 'Suresh Patel',
    role: 'Temple Contractor',
    company: 'Gujarat',
    text: 'Used in temple interior work. The finish is very premium and peaceful. Good quality material.'
  },
  {
    id: 37,
    name: 'Kevin Scott',
    role: 'Builder',
    company: 'UK',
    text: 'Panels are durable and easy to maintain. Good for both homes and commercial spaces.'
  },
  {
    id: 38,
    name: 'Ritu Sharma',
    role: 'Homeowner',
    company: 'Delhi',
    text: 'My drawing room looks completely transformed. Guests always ask about it. Very happy.'
  },
  {
    id: 39,
    name: 'Hassan Raza',
    role: 'Architect',
    company: 'UAE',
    text: 'Great for feature walls and ceiling designs. Quality meets international standards.'
  },
  {
    id: 40,
    name: 'Anjali Mehta',
    role: 'Interior Designer',
    company: 'Mumbai',
    text: 'Excellent finishing and design options. Easy to work with. Clients love the results.'
  },
  {
    id: 41,
    name: 'Tom Anderson',
    role: 'Cafe Owner',
    company: 'Australia',
    text: 'Used panels for café interior and it looks amazing. Customers love the ambience.'
  },
  {
    id: 42,
    name: 'Prakash Solanki',
    role: 'Contractor',
    company: 'Ahmedabad',
    text: 'Quick installation and good adhesive strength. Saves time on site. Recommended.'
  },
  {
    id: 43,
    name: 'Nisha Verma',
    role: 'Homeowner',
    company: 'Pune',
    text: 'Very beautiful and modern design. Easy to maintain. Worth buying.'
  },
  {
    id: 44,
    name: 'Mohit Agarwal',
    role: 'Event Decorator',
    company: 'Jaipur',
    text: 'Perfect for wedding backdrops. Gives a luxury feel. Clients are always satisfied.'
  },
  {
    id: 45,
    name: 'Daniel Kim',
    role: 'Interior Designer',
    company: 'Malaysia',
    text: 'Used in multiple projects. Quality is consistent and reliable. Good supplier.'
  },
  {
    id: 46,
    name: 'Jayesh Patel',
    role: 'Builder',
    company: 'Rajkot',
    text: 'Strong material and easy installation. Good for bulk projects. Will order again.'
  },
  {
    id: 47,
    name: 'Emma Roberts',
    role: 'Homeowner',
    company: 'USA',
    text: 'Panels look exactly as shown. Easy to install and very stylish. Love the result.'
  },
  {
    id: 48,
    name: 'Imran Sheikh',
    role: 'Event Planner',
    company: 'Mumbai',
    text: 'Reusable and easy to transport. Very practical for events. Great investment.'
  },
  {
    id: 49,
    name: 'Ketan Shah',
    role: 'Architect',
    company: 'Surat',
    text: 'Clean finish and modern design. Works perfectly for contemporary interiors.'
  },
  {
    id: 50,
    name: 'Aarav Desai',
    role: 'Homeowner',
    company: 'Ahmedabad',
    text: 'Very satisfied with the product quality and service. Easy installation and great look. Highly recommended.'
  }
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
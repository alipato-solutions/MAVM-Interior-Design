export interface ProjectStory {
  id: string;
  title: string;
  location: string;
  year: string;
  category: string;
  image: string;
  summaryOne: string;
  summaryTwo: string;
  scope: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  image: string;
  description: string;
  deliverables: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  location: string;
  year: string;
  category: 'Residential & Condos' | 'Bedrooms' | 'Kitchens & Millwork' | 'Commercial & Wellness';
  image: string;
  aspect: 'landscape' | 'portrait' | 'square';
  story: string;
  scope: string;
}

export interface TransformationItem {
  id: string;
  title: string;
  location: string;
  year: string;
  beforeImage: string;
  afterImage: string;
  quote: string;
  summary: string;
}

export const studioInfo = {
  name: 'MAVM',
  subname: 'INTERIOR DESIGN SERVICES',
  fullName: 'MAVM Interior Design Services',
  principal: 'IDr. Ma. Angilee V. Morales, PIID',
  principalRole: 'Principal Interior Designer · Philippine Institute of Interior Designers',
  established: '2018',
  tagline: 'No. 1 Choice for Professionally Made Interiors · Since 2018',
  motto: 'Design. Transform. Build.',
  address: '260 Villaruel St., Pasay City, Metro Manila, Philippines 1709',
  serviceAreas: 'Metro Manila · Tagaytay · Cavite · Bulacan · International Consultancy',
  landline: '(02) 8461 6445',
  landlineHref: 'tel:+63284616445',
  mobile: '+63 998 970 2342',
  mobileHref: 'tel:+639989702342',
  whatsappHref: 'https://wa.me/639989702342',
  email: 'idr.mavmorales@gmail.com',
  secondaryEmail: 'mavminteriordesignservices@gmail.com',
  facebookUrl: 'https://www.facebook.com/mavmidconstruction/',
  messengerUrl: 'https://m.me/mavmidconstruction',
  instagramHandle: '@mavm.interiordesign',
  hours: 'Monday – Saturday · 9:00 AM to 6:00 PM',
  albumsCount: '46+',
  yearsActive: '8+',
};

export const featuredStories: ProjectStory[] = [
  {
    id: 'infina-towers',
    title: 'Infina Towers Residence',
    location: 'Aurora Blvd., Quezon City',
    year: '2023',
    category: 'Full 2-Bedroom Condominium Renovation',
    image: '/images/clean/infina-bedroom.jpg',
    summaryOne:
      'Transforming a bare two-bedroom DMCI handover into a serene urban sanctuary anchored by warm timber panelling, soft indirect lighting, and tailored upholstered millwork.',
    summaryTwo:
      'Every square metre was planned for restful sleep and effortless daily living — pairing custom floor-to-ceiling wardrobes with warm neutral textures that stand the test of time.',
    scope: ['Full 2BR Renovation', 'Custom Wardrobes & Headboard', 'Lighting & Electrical', 'Turnkey Styling'],
  },
  {
    id: 'san-miguel-duplex',
    title: 'San Miguel Duplex',
    location: 'Makati City, Metro Manila',
    year: '2025',
    category: 'Residential Duplex Interior Design',
    image: '/images/clean/makati-duplex-bedroom-2.jpg',
    summaryOne:
      'Designed around sophisticated comfort, this Makati duplex suite blends vertical fluted wall panelling, upholstered acoustic textures, and warm concealed LED perimeter lighting.',
    summaryTwo:
      'Floating bedside joinery, natural wood doors, and grounded neutral linens create an inviting retreat crafted for quiet restoration at the heart of the city.',
    scope: ['Interior Design Consultancy', 'Bespoke Wall Panelling', 'Cove & Task Lighting', 'Custom Joinery'],
  },
  {
    id: 'kirov-proscenium',
    title: 'Kirov Tower at Proscenium',
    location: 'Rockwell, Makati City',
    year: '2020',
    category: 'Bespoke Architectural Millwork',
    image: '/images/clean/kirov-bookcase.jpg',
    summaryOne:
      'Precision-crafted off-site by MAVM’s in-house Carpentry Department for a three-bedroom residence at The Proscenium, using furniture-grade marine plywood and custom wall-matched Duco paint.',
    summaryTwo:
      'Engineered with shadowless integrated shelf lighting and a concealed electronic middle door that merges architectural storage seamlessly into the classical wall plane.',
    scope: ['Off-Site Custom Carpentry', 'Duco Paint Finishing', 'Concealed Electronic Door', 'Shadowless Shelf LED'],
  },
  {
    id: 'perdana-wellness',
    title: 'Perdana Resort & Spa',
    location: 'Hagonoy, Bulacan',
    year: '2022',
    category: 'Hospitality & Wellness Interior',
    image: '/images/clean/perdana-spa.jpg',
    summaryOne:
      'Extending MAVM’s design-and-build practice beyond Metro Manila, this wellness suite pairs a custom Nordic-inspired timber sauna enclosure with soft botanical murals.',
    summaryTwo:
      'Natural daylight filtered through full-height sheer drapery meets calm stone underfoot and tactile wood — turning a resort spa into a restorative destination.',
    scope: ['Commercial Design & Build', 'Custom Sauna Enclosure', 'Interior Finishing', 'Hospitality Styling'],
  },
];

export const coreServices: ServiceItem[] = [
  {
    number: '01',
    title: 'Interior Design',
    image: '/images/clean/sola-avida-living.jpg',
    description:
      'Bespoke residential, condominium, and commercial interior concepts guided by licensed PIID expertise from initial consultation to completion.',
    deliverables: [
      'Interior Design Consultancy',
      '3D Architectural Visualization',
      'Space Problem-Solving & Layouts',
      'Developer Handover Planning',
    ],
  },
  {
    number: '02',
    title: 'Fit-Out & Renovation',
    image: '/images/clean/bathroom-compact.jpg',
    description:
      'Comprehensive general construction and fit-out management — optimising flow, lighting, plumbing, electrical, and spotless handover.',
    deliverables: [
      'Fit-Out Management & Permits',
      'Tile Setting & Masonry',
      'Interior Plumbing & Electrical',
      'Clean, Tidy Project Handover',
    ],
  },
  {
    number: '03',
    title: 'Kitchens & Carpentry',
    image: '/images/clean/hagonoy-kitchen-after.jpg',
    description:
      'In-house carpentry crafting modular kitchens, wardrobes, and Duco-finished marine plywood cabinetry with smart corner storage.',
    deliverables: [
      'Custom Kitchens & Wardrobes',
      'Off-Site Marine Plywood Millwork',
      'Custom Duco Paint Refinishing',
      'Integrated Cabinet Lighting',
    ],
  },
  {
    number: '04',
    title: 'Furniture & Styling',
    image: '/images/clean/aston-place-dining.jpg',
    description:
      'Thoughtfully sourced furniture, personal decor and fixture shopping, detail correction, and turnkey styling to complete your vision.',
    deliverables: [
      'Turnkey Interior Styling',
      'Decors & Fixtures Personal Shopping',
      'Drapery, Rugs & Soft Furnishings',
      'Detail Correction & Staging',
    ],
  },
];

export const portfolioProjects: PortfolioItem[] = [
  {
    id: 'aston-place',
    title: 'The Aston Place Residence',
    location: 'Pasay City, Metro Manila',
    year: '2025',
    category: 'Residential & Condos',
    image: '/images/clean/aston-place-dining.jpg',
    aspect: 'portrait',
    story:
      '“From Blank Canvas to a Breath of Fresh Air.” A DMCI condominium transformed with a warm wood coffered ceiling, sculptural linear pendant lighting, a fluted pedestal dining table, and soft layered drapery.',
    scope: 'Interior Design, Ceiling & Lighting Fit-Out, Custom Shelving, Turnkey Styling',
  },
  {
    id: 'sola-avida',
    title: 'Sola 2 at Avida Towers',
    location: 'Vertis North, Quezon City',
    year: '2024',
    category: 'Residential & Condos',
    image: '/images/clean/sola-avida-living.jpg',
    aspect: 'landscape',
    story:
      'Open-plan condo living and dining articulated through architectural dark-wood vertical slats, warm recessed lighting, globe pendants, and tactile neutral seating.',
    scope: 'Condominium Interior Design, Custom Partition Millwork, Lighting & Furniture Curation',
  },
  {
    id: 'makati-duplex-1',
    title: 'San Miguel Duplex — Suite IA',
    location: 'Makati City, Metro Manila',
    year: '2025',
    category: 'Bedrooms',
    image: '/images/clean/makati-duplex-bedroom-1.jpg',
    aspect: 'landscape',
    story:
      'A harmonious pairing of chevron-textured accent walls, full-width channel-tufted headboard upholstery, warm cove lighting, and custom bedside cabinetry.',
    scope: 'Residential Bedroom Design, Custom Headboard & Joinery, Cove Lighting',
  },
  {
    id: 'hagonoy-kitchen',
    title: 'Iba Corner Kitchen Fit-Out',
    location: 'Hagonoy, Bulacan',
    year: '2023',
    category: 'Kitchens & Millwork',
    image: '/images/clean/hagonoy-kitchen-after.jpg',
    aspect: 'square',
    story:
      'Full corner kitchen renovation featuring illuminated frosted-glass upper cabinetry, brass-framed open shelving, herringbone backsplash tiles, and 100% accessible corner storage.',
    scope: 'Kitchen Fit-Out, Modular & Custom Cabinets, Tile Setting, Plumbing & Electrical',
  },
  {
    id: 'cypress-sjdm',
    title: 'Cypress Residence Master Suite',
    location: 'San Jose del Monte, Bulacan',
    year: '2024',
    category: 'Bedrooms',
    image: '/images/clean/cypress-bedroom-1.jpg',
    aspect: 'landscape',
    story:
      'Calm earthy taupe fluted walls paired with warm tan headboard upholstery, cantilevered bedside tables, articulated reading sconces, and mirrored vertical accents.',
    scope: 'Bedroom Interior Design, Custom Wall Panelling, Floating Millwork',
  },
  {
    id: 'kirov-millwork',
    title: 'Kirov Tower Built-In Library',
    location: 'Proscenium at Rockwell, Makati',
    year: '2020',
    category: 'Kitchens & Millwork',
    image: '/images/clean/kirov-bookcase.jpg',
    aspect: 'portrait',
    story:
      'Manufactured off-site by MAVM’s Carpentry Department in furniture-grade marine plywood with custom wall-matched Duco lacquer, shadowless LED strips, and an electronic hidden door.',
    scope: 'Bespoke Millwork Manufacturing, Duco Finishing, Electronic Concealed Door',
  },
  {
    id: 'studio-808-wellness',
    title: 'Studio 808 Salon & Wellness Lounge',
    location: 'Hagonoy, Bulacan',
    year: '2024',
    category: 'Commercial & Wellness',
    image: '/images/clean/studio-808-wellness.jpg',
    aspect: 'landscape',
    story:
      'A serene hospitality wellness zone defined by arched glass-brick alcoves, fluted privacy partitions, tropical mural artistry, and warm indirect ceiling illumination.',
    scope: 'Commercial Interior Design, Custom Partitions, Lighting & Hospitality Fit-Out',
  },
  {
    id: 'bathroom-oasis',
    title: 'Natural Tile & Concrete Bath Retreat',
    location: 'Metro Manila',
    year: '2024',
    category: 'Residential & Condos',
    image: '/images/clean/bathroom-oasis.jpg',
    aspect: 'square',
    story:
      'Designed as an everyday oasis combining vertical sage ceramic tiles, backlit circular vanity mirror, warm oak floating storage, and frameless glass shower enclosure.',
    scope: 'Bathroom Renovation, Tile Setting, Custom Vanity & Plumbing Works',
  },
  {
    id: 'vmv-hypoallergenics',
    title: 'VMV Hypoallergenics Boutique',
    location: 'BF Homes, Parañaque City',
    year: '2020',
    category: 'Commercial & Wellness',
    image: '/images/clean/vmv-boutique.jpg',
    aspect: 'landscape',
    story:
      'Turnkey commercial retail design and build at the crossroads of Aguirre and Presidents’ Avenue — pairing crisp clinical millwork with warm wood flooring and full-height glass frontage.',
    scope: 'Commercial Design & Build, Retail Millwork, Storefront Glazing & Lighting',
  },
];

export const transformations: TransformationItem[] = [
  {
    id: 'high-park-vertis',
    title: 'High Park Towers at Vertis North',
    location: 'Quezon City · Alveo Land',
    year: '2024',
    beforeImage: '/images/clean/high-park-before.jpg',
    afterImage: '/images/clean/high-park-after.jpg',
    quote: '“I really like what you did in my unit! Pwede na ako lumipat talaga!”',
    summary:
      'From a bare developer turnover box into a warm, move-in-ready residence featuring custom illuminated glass display cabinetry, designer sculptural lighting, personal fixture shopping, and turnkey styling.',
  },
  {
    id: 'hagonoy-corner-kitchen',
    title: 'Iba Residence Corner Kitchen',
    location: 'Hagonoy, Bulacan',
    year: '2023',
    beforeImage: '/images/clean/hagonoy-kitchen-before.jpg',
    afterImage: '/images/clean/hagonoy-kitchen-after.jpg',
    quote: '“You know messy? We don’t. We always leave our projects fresh and tidy!”',
    summary:
      'Reimagining a dated, cluttered corner kitchen into a bright culinary workspace with custom full-height lit cabinetry, brass open shelving, updated plumbing and electrical, and zero wasted corner space.',
  },
];

export const clientTestimonials = [
  {
    quote: 'I really like what you did in my unit! Pwede na ako lumipat talaga!',
    author: 'Unit Owner',
    project: 'High Park Towers, Vertis North',
  },
  {
    quote: 'Maganda as usual! Every detail felt cohesive, calm, and thoughtfully styled.',
    author: 'Client’s Sister · Repeat Family Referral',
    project: 'High Park Towers Turnkey Styling',
  },
  {
    quote: 'Masaya ako sa kinalabasan — from bare condo turnover to a warm, finished home.',
    author: 'Client’s Mother',
    project: 'Vertis North Residence Handover',
  },
];

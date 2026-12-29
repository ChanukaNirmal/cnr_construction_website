// Structured content extracted verbatim from the original PHP site.
// Static only: no database, no PHP runtime, no backend.

export const COMPANY = {
  name: 'CNR Construction',
  shortName: 'CNR',
  email: 'cnr4cinstructiontechnology@gmail.com',
  phones: ['035 312 1166 / 035 223 1150', '077 797 4231 / 071 050 9669'],
  headOffice: 'No.02, Kandy Road, Karadupana, Kegalle, Sri Lanka.',
  branch: 'Cooperative Building, 4th Floor, Main Street, Kegalle. (Opp Commercial Bank, Kegalle)',
  facebook: 'https://www.facebook.com/profile.php?id=100054346459633',
};

export const NAV = [
  { slug: 'home', label: 'Home', href: '/' },
  { slug: 'about', label: 'About', href: '/about/' },
  { slug: 'services', label: 'Services', href: '/services/' },
  { slug: 'supply-items', label: 'Supply Items', href: '/supply-items/' },
  { slug: 'works', label: 'Our Works', href: '/works/' },
  { slug: 'contact', label: 'Contact', href: '/contact/' },
];

export const HOME = {
  titleMark: 'CNR Construction',
  headline: 'Building Your <em>Dreams</em> Into Reality',
  lead: 'Professional construction services with over 20 years of experience',
  excellenceTitle: 'Excellence in Every Project',
  excellenceText:
    'From residential homes to commercial buildings, we deliver quality construction that stands the test of time. Our experienced team ensures every project meets the highest standards of craftsmanship and safety.',
  expertiseTitle: 'Our Expertise',
  expertiseSubtitle: 'Delivering Smart Construction Solutions',
  expertiseParagraphs: [
    'At CNR Construction, we provide a wide range of construction and engineering solutions designed to meet the needs of modern communities. Our expertise covers everything from residential and commercial buildings, roads, and bridges to water supply, drainage, and irrigation systems.',
    'Each project we deliver is guided by our commitment to quality, safety, and sustainability. With innovative engineering practices and a skilled workforce, we ensure that every structure we build is durable, efficient, and future-ready.',
  ],
  featured: [
    {
      image: '/image/building.png',
      alt: 'Buildings',
      title: 'Buildings',
      text: 'Commercial and residential building construction with modern architecture.',
      href: '/building/',
    },
    {
      image: '/image/road.png',
      alt: 'Roads',
      title: 'Roads',
      text: 'Highway and road construction services including paving, maintenance, and development.',
      href: '/road/',
    },
    {
      image: '/image/bridge.png',
      alt: 'Bridge',
      title: 'Bridge',
      text: 'We build strong bridges that connect people, places, and opportunities.',
      href: '/bridge/',
    },
  ],
  benefitsTitle: 'Why Choose Us',
  benefitsText: 'We’re committed to delivering exceptional construction services that exceed your expectations',
  benefits: [
    {
      icon: 'credit-card',
      title: 'Easy Financing',
      text: 'Flexible payment options and financing solutions to make your construction project affordable and accessible.',
    },
    {
      icon: 'trophy',
      title: 'Award Winning Service',
      text: 'Recognized for excellence in construction with multiple industry awards and satisfied customers.',
    },
    {
      icon: 'shield',
      title: 'Licensed & Insured',
      text: 'Fully licensed, bonded, and insured for your peace of mind and complete project protection.',
    },
  ],
  ctaTitle: 'Ready to Start Your Project?',
  ctaText: "Contact us today for a free consultation and let's bring your vision to life",
};

export const ABOUT = {
  title: 'About Us',
  lead: 'Over 20 years of experience in the construction industry',
  paragraphs: [
    'With over 20 years of experience in the construction industry, CNR has established itself as a trusted partner for residential and commercial projects. Our commitment to excellence, attention to detail and unwavering dedication to quality have made us the preferred choice for clients seeking reliable construction solutions.',
    'We believe that every project is an opportunity to create something extraordinary. Our team of skilled professionals brings together expertise, innovation and craftsmanship to deliver results that exceed expectations. From the initial consultation to the final walkthrough, we maintain the highest standards of professionalism and integrity.',
    "Trust is the foundation of our business. We understand that construction projects represent significant investments, both financially and emotionally. That's why we prioritize transparent communication, timely delivery and budget adherence. Our commitment extends beyond completion – we stand behind our work with comprehensive warranties and ongoing support.",
    "Quality service isn't just our promise; it's our practice. Every material we select, every technique we employ and every decision we make is guided by our pursuit of excellence. We take pride in transforming visions into reality, creating spaces that enhance lives and add lasting value.",
  ],
  processTitle: 'Our Process',
  processText: 'We follow a systematic approach to ensure every project is completed to perfection, from initial planning to final delivery.',
  process: [
    { image: '/image/plan.jpg', alt: 'Preconstruction Design', title: 'Preconstruction Design' },
    { image: '/image/design.jpg', alt: 'Design & Estimate', title: 'Design & Construction Estimate' },
    { image: '/image/onside.jpg', alt: 'On-Site Consultations', title: 'On-Site Consultations' },
    { image: '/image/final.jpg', alt: 'Finishing Touches', title: 'The Finishing Touches' },
  ],
};

export const SERVICES = [
  {
    slug: 'building',
    image: '/image/building.png',
    title: 'Buildings',
    description: 'Commercial and residential building construction with modern architecture and sustainable practices.',
    supplyTitle: 'Building Supply Items',
    supplyIntro:
      'We provide high-quality building supply items that ensure strength, reliability and lasting value for every construction project.',
    items: [
      {
        image: '/image/concrete.png',
        title: 'Concrete',
        text: 'The foundation of strength, shaping durable structures that stand the test of time.',
      },
      {
        image: '/image/sand.jpg',
        title: 'Sand',
        text: 'Sand is the base of every structure, providing strength and stability for lasting construction.',
      },
      {
        image: '/image/stone.jpg',
        title: 'Stone',
        text: 'Stone brings natural strength and durability, forming solid foundations for every construction.',
      },
    ],
  },
  {
    slug: 'road',
    image: '/image/road.png',
    title: 'Roads',
    description: 'Highway and road construction services including paving, maintenance and infrastructure development.',
    supplyTitle: 'Road Supply Items',
    supplyIntro: 'We provide reliable road supply items that ensure smooth, strong, and long-lasting roads for every journey.',
    items: [
      {
        image: '/image/tar.jpg',
        title: 'Tar',
        text: 'The way for smoother, stronger and longer-lasting roads that connect communities. We supply cut bitumen(80/100), CSS1, CSS2.',
      },
      {
        image: '/image/pipes.jpg',
        title: 'Pipes',
        text: 'Pipes ensure reliable water flow and drainage, built to last and protect communities.',
      },
      {
        image: '/image/concrete.png',
        title: 'Concrete',
        text: 'The foundation of strength, shaping durable structures that stand the test of time.',
      },
      {
        image: '/image/sand.jpg',
        title: 'Sand',
        text: 'Sand is the base of every structure, providing strength and stability for lasting construction.',
      },
      {
        image: '/image/stone.jpg',
        title: 'Stone',
        text: 'Stone brings natural strength and durability, forming solid foundations for every construction.',
      },
    ],
  },
  {
    slug: 'bridge',
    image: '/image/bridge.png',
    title: 'Bridge',
    description: 'We build strong and lasting bridges that connect people, places and opportunities.',
    supplyTitle: 'Bridge Supply Items',
    supplyIntro: 'We supply durable and trusted bridge materials that ensure strength, safety, and lasting connections.',
    items: [
      {
        image: '/image/concrete.png',
        title: 'Concrete',
        text: 'The foundation of strength, shaping durable structures that stand the test of time.',
      },
      {
        image: '/image/sand.jpg',
        title: 'Sand',
        text: 'Sand is the base of every structure, providing strength and stability for lasting construction.',
      },
      {
        image: '/image/stone.jpg',
        title: 'Stone',
        text: 'Stone brings natural strength and durability, forming solid foundations for every construction.',
      },
    ],
  },
  {
    slug: 'water',
    image: '/image/water.jpg',
    title: 'Water Supply / Drainage / Irrigation System',
    description: 'Reliable systems ensuring flow, sustainability and strength — creating solutions that support life and growth.',
    supplyTitle: 'Water Supply / Drainage / Irrigation System Supply Items',
    supplyIntro:
      'We provide high-quality water supply, drainage and irrigation system items that ensure smooth flow, durability, and sustainable solutions for every project.',
    items: [
      {
        image: '/image/pvc.jpg',
        title: 'PVC Pipes',
        text: 'PVC pipes provide reliable, durable, and cost-effective solutions for smooth water flow and safe supply systems.',
      },
      {
        image: '/image/fitting.jpg',
        title: 'PVC Pipe Fittings',
        text: 'PVC pipe fittings ensure strong connections, leak-free performance and long-lasting support for every piping system.',
      },
      {
        image: '/image/tank.jpg',
        title: 'Storage Tank',
        text: 'Storage tanks provide safe, reliable, and durable solutions for storing water and essential resources in every project.',
      },
    ],
  },
  {
    slug: 'electrical',
    image: '/image/electrical.jpg',
    title: 'Electrical Works',
    description: 'Safe, reliable, and efficient electrical solutions that brighten communities with lasting quality.',
    supplyTitle: 'Electrical Works Supply Items',
    supplyIntro:
      'We deliver safe, reliable and efficient electrical works that power projects and brighten communities with lasting quality.',
    items: [
      {
        image: '/image/wires.jpg',
        title: 'Wiring & Cables',
        text: 'Wiring and cables deliver safe, reliable and efficient power flow — the backbone of every electrical system.',
      },
      {
        image: '/image/switches.jpg',
        title: 'Switches & Sockets',
        text: 'Switches and sockets provide safety, convenience, and reliable connections that power every space.',
      },
      {
        image: '/image/bulb.jpg',
        title: 'Light Bulb',
        text: 'Light bulbs brighten spaces with efficiency and reliability, bringing comfort and illumination to every project.',
      },
    ],
  },
  {
    slug: 'landscape',
    image: '/image/landscape.jpg',
    title: 'Landscaping',
    description: 'Beautiful and sustainable landscapes blending nature with design, adding harmony to every space.',
    supplyTitle: 'Landscaping Supply Items',
    supplyIntro: 'We provide quality landscaping supply items that bring beauty, durability, and harmony to every outdoor space.',
    items: [
      {
        image: '/image/interlock.jpg',
        title: 'Interlock Block',
        text: 'Interlock blocks combine strength and style, creating durable surfaces with lasting beauty.',
      },
      {
        image: '/image/grass.jpg',
        title: 'Grass (Natural Turf / Artificial Turf)',
        text: 'Grass, whether natural turf or artificial, adds beauty, freshness, and lasting elegance to every landscape.',
      },
      {
        image: '/image/River-Stone.jpg',
        title: 'Gravel, Pebbles & Crushed Stone',
        text: 'Gravel, pebbles, and crushed stone add strength, texture, and natural beauty to every landscaping design.',
      },
      {
        image: '/image/garden.jpg',
        title: 'Plants, Shrubs & Trees',
        text: 'Plants, shrubs, and trees bring life, color, and harmony, transforming every space into a thriving landscape.',
      },
      {
        image: '/image/Pots.jpg',
        title: 'Flower pots',
        text: 'Flower pots add charm, style, and greenery, enhancing every indoor and outdoor space.',
      },
      {
        image: '/image/light.jpg',
        title: 'Garden Lights (LED / Solar)',
        text: 'Garden lights illuminate spaces beautifully and efficiently, creating safe and enchanting outdoor environments',
      },
    ],
  },
  {
    slug: 'sports',
    image: '/image/cricek.jpg',
    title: 'Sports Facilities(Cricket)',
    description: 'Durable sports facilities that inspire performance, teamwork and healthier communities.',
    supplyTitle: 'Sports Facility Supply Items (Cricket)',
    supplyIntro:
      'We supply top-quality cricket equipment and facility items that ensure performance, safety and a professional playing experience.',
    items: [
      {
        image: '/image/pads.jpg',
        title: 'Batting Pads, Gloves, Helmets and Protective Gear',
        text: 'Our cricket protective gear ensures safety, comfort, and confidence for every player on the field.',
      },
      {
        image: '/image/bats.avif',
        title: 'Cricket Bats',
        text: 'Cricket bats combine strength, precision and balance to empower every player’s performance on the field.',
      },
      {
        image: '/image/balls.avif',
        title: 'Cricket Balls',
        text: 'Cricket balls deliver consistency, durability, and performance, making every match fair and exciting.',
      },
      {
        image: '/image/stumps.jpg',
        title: 'Stumps & Bails',
        text: 'Stumps and bails provide accuracy and integrity to the game, completing every cricket pitch.',
      },
      {
        image: '/image/shoes.jpg',
        title: 'Cricket shoes',
        text: 'Cricket shoes provide grip, comfort, and stability, ensuring players perform with confidence on any pitch.',
      },
    ],
  },
  {
    slug: 'solar',
    image: '/image/Rooftop-Solar-Sytem.jpg',
    title: 'Solar System',
    description: 'We provide sustainable solar solutions that harness the power of the sun, delivering clean energy and brighter futures.',
    supplyTitle: 'Solar Supply Items',
    supplyIntro:
      'We offer high-quality solar supply items, including panels, inverters, and batteries, ensuring reliable and sustainable energy for the future.',
    items: [
      {
        image: '/image/panel.jpg',
        title: 'Solar Panels (PV Modules)',
        text: 'Solar panels (PV modules) efficiently capture sunlight and convert it into clean energy, powering homes and businesses sustainably.',
      },
      {
        image: '/image/cables.jpg',
        title: 'Cables & Wiring (DC & AC)',
        text: 'Cables and wiring (DC & AC) ensure safe and efficient power flow, connecting solar systems with reliability and durability.',
      },
      {
        image: '/image/connecters.png',
        title: 'Connectors (MC4, etc.)',
        text: 'Connectors like MC4 provide secure and weatherproof links, ensuring smooth and reliable connections in solar power systems.',
      },
    ],
  },
  {
    slug: 'roofing',
    image: '/image/roofing.jpg',
    title: 'Roofing',
    description: 'We deliver strong, durable and reliable roofing solutions that protect structures and provide lasting peace of mind.',
    supplyTitle: 'Roofing Supply Items',
    supplyIntro: 'Roofing supply items built for strength and protection, delivering lasting quality against every season.',
    items: [
      {
        image: '/image/asbestos.jpg',
        title: 'Asbestos',
        text: 'Asbestos sheets provide strong, affordable, and durable roofing solutions, trusted for long-lasting protection.',
      },
      {
        image: '/image/tiles.jpg',
        title: 'Roof Tiles',
        text: 'Roof tiles combine strength and beauty, offering durable protection with a timeless look for any building.',
      },
      {
        image: '/image/amano.jpg',
        title: 'Amano Sheets',
        text: 'Amano sheets deliver strength, durability, and modern style, making them a trusted choice for long-lasting roofing.',
      },
      {
        image: '/image/polycarbonate.jpg',
        title: 'Polycarbonate Roofing Sheets',
        text: 'Polycarbonate roofing sheets offer lightweight, durable, and transparent protection, ideal for modern and long-lasting roofing solutions.',
      },
    ],
  },
];

export const SUPPLY_OVERVIEW = {
  title: 'Our Supply Items',
  lead: 'We provide high-quality supply items that ensure strength, durability and reliability for every stage of construction.',
  materialsText:
    'Construction relies on durable raw materials such as concrete for strong foundations and structures, tar for reliable road surfacing and road paint for clear markings and safety. Interlock blocks provide aesthetic and sturdy paving solutions, while concrete pipes ensure efficient drainage systems. Guardrails add essential protection, enhancing road and public safety.',
  highlights: [
    {
      image: '/image/concrete.png',
      title: 'Concrete',
      text: 'The foundation of strength, shaping durable structures that stand the test of time.',
    },
    {
      image: '/image/tar.jpg',
      title: 'Tar',
      text: 'The way for smoother, stronger and longer-lasting roads that connect communities.',
    },
    {
      image: '/image/road_paint.jpg',
      title: 'Road Paint',
      text: 'Road paint ensures safety and guidance, creating clear paths for every journey.',
    },
    {
      image: '/image/interlock.jpg',
      title: 'Interlock Block',
      text: 'Interlock blocks combine strength and style, creating durable surfaces with lasting beauty.',
    },
    {
      image: '/image/pipes.jpg',
      title: 'Concrete Pipes',
      text: 'Concrete pipes ensure reliable water flow and drainage, built to last and protect communities.',
    },
    {
      image: '/image/asbestos.jpg',
      title: 'Asbestos',
      text: 'Asbestos has long been used for its strength, fire resistance and durability, providing protection in various construction applications.',
    },
  ],
};

export const WORKS = {
  title: 'Our Works',
  lead: 'Discover our portfolio of successful construction projects that showcase our expertise and commitment to excellence.',
  gallery: [
    { image: '/image/para.jpg', alt: 'Building Project' },
    { image: '/image/para2.jpg', alt: 'House Project' },
    { image: '/image/sola.jpg', alt: 'Road Construction' },
    { image: '/image/galigamuwa.jpg', alt: 'Water Supply Project' },
    { image: '/image/mahindodaya.png', alt: 'Bridge Project' },
    { image: '/image/pallekale.jpg', alt: 'Landscaping Project' },
    { image: '/image/smc.jpg', alt: 'Sports Facility 1' },
    { image: '/image/school.jpg', alt: 'Sports Facility 2' },
    { image: '/image/roof.jpg', alt: 'Sports Facility 3' },
    { image: '/image/palama.jpg', alt: 'Sports Facility 3' },
  ],
};

export const CONTACT = {
  title: 'Contact Us',
  lead: 'Get in touch with us for reliable construction services and project inquiries. Our experienced team is ready to help bring your vision to life with quality craftsmanship and professional service.',
  limits: { name: 100, email: 150, phone: 20, address: 255, subject: 150, message: 10000 },
};

export const FOOTER_SERVICES = [
  { label: 'Buildings', href: '/building/' },
  { label: 'Roads', href: '/road/' },
  { label: 'Bridges', href: '/bridge/' },
  { label: 'Water Supply', href: '/water/' },
  { label: 'Electrical Works', href: '/electrical/' },
  { label: 'Sports Facilities', href: '/sports/' },
  { label: 'Solar System', href: '/solar/' },
];

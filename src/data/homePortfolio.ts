import { projects } from './projects.js';

export const disciplines = [
  { id: 'brand', name: 'Brand & Campaign Design', image: 'perrier', alt: 'Perrier promotional microsite adapted from established campaign artwork',
    description: 'Art direction, visual identity, digital advertising, websites, email, print and marketing communications.',
    examples: 'Perrier · Cigna · San Pellegrino · Dove Men+Care' },
  { id: 'motion', name: 'Motion & 3D Visualization', image: 'reel', alt: 'Still from Dean Yeager’s 3D demo reel',
    description: 'Motion graphics, video, product animation, modeling and rendering.',
    examples: 'Heineken USA · MetLife · Beiersdorf · Demo reel' },
  { id: 'interactive', name: 'Interactive & Experiential Design', image: 'starter', alt: 'Starter Sportswear trade show booth',
    description: 'Browser-native 3D experiences, trade shows, immersive exhibitions, AR and creative technology.',
    examples: 'Starter Sportswear · Citi Kiosk · Painted Paths · Studio 10b' },
  { id: 'art', name: 'Fine Art & Fabrication', image: 'booth', alt: 'Original acrylic paintings and prints displayed in the Painted Paths festival booth',
    description: 'Acrylic painting, plein-air work, physical displays, handcrafted elements and exhibition design.',
    examples: 'Painted Paths originals · Festival booth · Handcrafted displays' },
];

const selections = [
  { slug: 'perrier-warhol', title: 'Perrier', discipline: 'brand', image: 'perrier', type: 'Campaign / Digital design',
    contribution: 'Extended established campaign artwork across a microsite, mobile layouts, Facebook assets and digital advertising.' },
  { slug: 'demo-reel', title: 'Demo Reel', discipline: 'motion', image: 'reel', type: 'Motion / 3D visualization',
    contribution: 'A selection of my 3D work, brought together in motion.' },
  { slug: 'show-booth-design', title: 'Starter Sportswear', discipline: 'interactive', image: 'starter', type: 'Trade show / Spatial design',
    contribution: 'Collaborated with a booth company on spatial layout, graphics and immersive visual and audio elements.' },
  { slug: 'festival-booth', title: 'Painted Paths — In Person', discipline: 'art', image: 'booth', type: 'Fine art / Exhibition / Fabrication',
    contribution: 'Original acrylic paintings, a woodland-inspired festival display and handmade props, including a tree-stump print stand.' },
  { slug: 'cigna-broker-site', title: 'Cigna', discipline: 'brand', image: 'cigna', type: 'Healthcare / Website design',
    contribution: 'Redesigned a broker resource website within established brand standards, including artwork preparation and revisions.' },
  { slug: 'beiersdorf-video', title: 'Beiersdorf', discipline: 'motion', image: 'beiersdorf', type: 'Corporate video / Motion graphics',
    contribution: 'Motion graphics and video production for a global skincare company.' },
  { slug: 'the-gallery', title: 'Painted Paths — Online', discipline: 'interactive', image: 'gallery', type: 'Creative technology / Interactive gallery',
    contribution: 'Connected my original paintings with brand design, UX, Blender, Three.js, responsive development and digital commerce.' },
  { slug: 'san-pellegrino', title: 'San Pellegrino', discipline: 'brand', image: 'sanpellegrino', type: 'Campaign / Interactive design',
    contribution: 'Adapted campaign visuals into a Facebook promotion, with interface designs, production assets and development guidance.' },
];

const altText: Record<string, string> = {
  cigna: 'Cigna broker resource website design',
  beiersdorf: 'Still from the Beiersdorf corporate video',
  sanpellegrino: 'San Pellegrino promotional interface design',
  gallery: 'Original paintings displayed inside the Painted Paths virtual gallery',
};
export const selectedWork = selections.map((selection) => {
  const project = projects.find((item) => item.slug === selection.slug);
  if (!project) throw new Error(`Missing homepage project: ${selection.slug}`);
  return { ...selection, href: `/projects/${project.slug}/`, category: project.category,
    alt: altText[selection.image] ?? disciplines.find((item) => item.id === selection.discipline)?.alt ?? project.title };
});

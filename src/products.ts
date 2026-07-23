const KAXXO_BASE = 'https://kaxxofoods.in';
const IMG = '/images';

export type ProductSize = { weight: string; price: number; mrp: number };
export type Product = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  longDescription: string;
  image: string;
  gallery: string[];
  accent: string;
  sizes: ProductSize[];
  features: string[];
  isCombo?: boolean;
};




export const PRODUCTS: Product[] = [
  {
    id: 'coriander-powder',
    name: 'KAXXO Dhaniya Powder',
    subtitle: 'Coriander Powder · 200g',
    description:
      'Freshly ground coriander powder with rich aroma for vegetables, curries and authentic Indian cooking. Pure · Natural · Authentic.',
    longDescription:
      'KAXXO Dhaniya Powder is freshly ground from carefully selected coriander seeds, retaining the natural essential oils that give it a rich, warm aroma. Perfect for vegetables, curries, marinades and everyday Indian cooking. No artificial colours, no fillers — just pure, natural coriander.',
    image: `${KAXXO_BASE}/Dhaniya%20Powder.png`,
    gallery: [
      `${IMG}/Dhaniya1.png`,
      `${IMG}/Dhaniya2.png`,
      `${IMG}/Dhaniya3.png`,
      `${IMG}/Dhaniya4.png`,
      
    ],
    accent: '#2E6A4F',
    sizes: [{ weight: '200g', price: 68, mrp: 88 }],
    features: ['100% Pure', 'No Artificial Colors', 'Freshly Ground'],
  },
  {
    id: 'mirch-powder',
    name: 'KAXXO Mirch Powder',
    subtitle: 'Lal Mirch · 200g',
    description:
      'Bold red colour, perfectly balanced heat and authentic taste in every pinch. Sourced from premium Indian chilli farms. Pure · Natural · Authentic.',
    longDescription:
      'KAXXO Mirch Powder brings bold red colour and perfectly balanced heat to every dish. Sourced from premium Indian chilli farms and ground fresh to lock in the natural oils and authentic taste. No preservatives, no artificial colours.',
    image: `${IMG}/frontmirchh.png`,
    gallery: [
      `${IMG}/mirch1.png`,
      `${IMG}/mirch2.png`,
      `${IMG}/mirch3.png`,
      `${IMG}/mirch4.png`,
    ],
    accent: '#C0392B',
    sizes: [{ weight: '200g', price: 90, mrp: 116 }],
    features: ['Rich Colour', 'Balanced Spice', 'No Preservatives'],
  },
  {
    id: 'haldi-powder',
    name: 'KAXXO Haldi Powder',
    subtitle: 'Haldi · 200g',
    description:
      'Premium turmeric powder from carefully selected turmeric roots — natural golden colour, rich curcumin content, no added preservatives. Pure · Natural · Authentic.',
    longDescription:
      'KAXXO Haldi Powder is made from carefully selected turmeric roots, giving it a natural golden colour and rich curcumin content. No added preservatives or artificial colours — just pure, premium turmeric for everyday cooking and wellness.',
    image: `${KAXXO_BASE}/Haldi%20Powder.png`,
    gallery: [
      `${IMG}/haldi1.png`,
      `${IMG}/haldi2.png`,
      `${IMG}/haldi4.png`,
      `${IMG}/haldi3.png`,
      
    ],
    accent: '#E0A100',
    sizes: [{ weight: '200g', price: 70, mrp: 90 }],
    features: ['Premium Roots', 'Natural Colour', 'No Preservatives'],
  },
  {
    id: 'mirch-powder-500g',
    name: 'KAXXO Mirch Powder',
    subtitle: 'Lal Mirch · 500g',
    description:
      'Bold red colour, perfectly balanced heat and authentic taste in every pinch. Sourced from premium Indian chilli farms. Pure · Natural · Authentic.',
    longDescription:
      'The 500g family pack of KAXXO Mirch Powder — bold red colour, perfectly balanced heat and authentic taste in every pinch. Sourced from premium Indian chilli farms and ground fresh to lock in natural aroma.',
    image: `${IMG}/mirchhfront.png`,
    gallery: [
      `${IMG}/mirchii1.png`,
      `${IMG}/mirchii2.png`,
      `${IMG}/mirchii3.png`,
      `${IMG}/Mirch500_4th.png`,
    ],
    accent: '#C0392B',
    sizes: [{ weight: '500g', price: 210, mrp: 272 }],
    features: ['Rich Colour', 'Balanced Spice', 'No Preservatives'],
  },
  {
    id: 'haldi-powder-500g',
    name: 'KAXXO Haldi Powder',
    subtitle: 'Haldi · 500g',
    description:
      'Premium turmeric powder from carefully selected turmeric roots — natural golden colour, rich curcumin content, no added preservatives. Pure · Natural · Authentic.',
    longDescription:
      'The 500g family pack of KAXXO Haldi Powder — premium turmeric from carefully selected roots, with natural golden colour and rich curcumin content. No added preservatives, no artificial colours.',
    image: `${IMG}/haldifront.png`,
    gallery: [
      `${IMG}/haldii1.png`,
      `${IMG}/haldii2.png`,
      `${IMG}/haldii3.png`,
    ],
    accent: '#E0A100',
    sizes: [{ weight: '500g', price: 150, mrp: 194 }],
    features: ['Premium Roots', 'Natural Colour', 'No Preservatives'],
  },
  {
    id: 'combo-200g',
    name: 'KAXXO Combo Pack',
    subtitle: 'Dhaniya + Mirch + Haldi · 200g each',
    description:
      'Teeno essential masale ek saath — Dhaniya Powder, Mirch Powder aur Haldi Powder 200g har ek. Ghar ki rasoi ke liye best value combo. Pure · Natural · Authentic.',
    longDescription:
      'KAXXO Combo Pack brings together all three essential masale — Dhaniya Powder, Mirch Powder and Haldi Powder, 200g each. The best value combo for everyday Indian cooking. Pure, natural and authentic.',
    image: `${KAXXO_BASE}/ChatGPT_Image_Jun_25,_2026,_12_01_21_PM.png`,
    gallery: [
      `${KAXXO_BASE}/ChatGPT_Image_Jun_25,_2026,_12_01_21_PM.png`,
      `${IMG}/combo2.png`,
     
    ],
    accent: '#C0392B',
    sizes: [{ weight: '3 × 200g', price: 215, mrp: 294 }],
    features: ['Best Value', '3 Essential Masale', 'Pure & Natural'],
    isCombo: true,
  },
];

export const WHATSAPP_NUMBER = '9193440100';

export const formatINR = (n: number) => `₹${n.toLocaleString('en-IN')}`;

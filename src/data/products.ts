export interface Product {
  id: string;
  name: string;
  subtitle?: string;
  description: string;
  image: string;
  bgGradient: string;
  accentColor: string;
  sizes: { weight: string; price: number; mrp: number }[];
  features: string[];
  isCombo?: boolean;
  comboItems?: string[];
}

export const products: Product[] = [
  {
    id: 'coriander-powder',
    name: 'KAXXO Dhaniya Powder',
    subtitle: 'Coriander Powder · 200g',
    description:
      'Freshly ground coriander powder with rich aroma for vegetables, curries and authentic Indian cooking. Pure · Natural · Authentic.',
    image: '/Dhaniya Powder.png',
    bgGradient: 'from-fresh-light/20 to-turmeric/10',
    accentColor: '#2E7D32',
    sizes: [{ weight: '200g', price: 85, mrp: 110 }],
    features: ['100% Pure', 'No Artificial Colors', 'Freshly Ground'],
  },
  {
    id: 'mirch-powder',
    name: 'KAXXO Mirch Powder',
    subtitle: 'Lal Mirch · 200g',
    description:
      'Bold red colour, perfectly balanced heat and authentic taste in every pinch. Sourced from premium Indian chilli farms. Pure · Natural · Authentic.',
    image: '/image copy.png',
    bgGradient: 'from-spice-red/20 to-gold/10',
    accentColor: '#B22222',
    sizes: [{ weight: '200g', price: 115, mrp: 150 }],
    features: ['Rich Colour', 'Balanced Spice', 'No Preservatives'],
  },
  {
    id: 'haldi-powder',
    name: 'KAXXO Haldi Powder',
    subtitle: 'Haldi · 200g',
    description:
      'Premium turmeric powder from carefully selected turmeric roots — natural golden colour, rich curcumin content, no added preservatives. Pure · Natural · Authentic.',
    image: '/Haldi Powder.png',
    bgGradient: 'from-turmeric/20 to-gold/10',
    accentColor: '#F4B400',
    sizes: [{ weight: '200g', price: 100, mrp: 130 }],
    features: ['Premium Roots', 'Natural Colour', 'No Preservatives'],
  },
  {
    id: 'mirch-powder-500g',
    name: 'KAXXO Mirch Powder',
    subtitle: 'Lal Mirch · 500g',
    description:
      'Bold red colour, perfectly balanced heat and authentic taste in every pinch. Sourced from premium Indian chilli farms. Pure · Natural · Authentic.',
    image: '/WhatsApp_Image_2026-06-23_at_6.52.12_PM.jpeg',
    bgGradient: 'from-spice-red/20 to-gold/10',
    accentColor: '#B22222',
    sizes: [{ weight: '500g', price: 230, mrp: 299 }],
    features: ['Rich Colour', 'Balanced Spice', 'No Preservatives'],
  },
  {
    id: 'haldi-powder-500g',
    name: 'KAXXO Haldi Powder',
    subtitle: 'Haldi · 500g',
    description:
      'Premium turmeric powder from carefully selected turmeric roots — natural golden colour, rich curcumin content, no added preservatives. Pure · Natural · Authentic.',
    image: '/WhatsApp_Image_2026-06-23_at_6.52.11_PM.jpeg',
    bgGradient: 'from-turmeric/20 to-gold/10',
    accentColor: '#F4B400',
    sizes: [{ weight: '500g', price: 250, mrp: 320 }],
    features: ['Premium Roots', 'Natural Colour', 'No Preservatives'],
  },
  {
    id: 'combo-200g',
    name: 'KAXXO Combo Pack',
    subtitle: 'Dhaniya + Mirch + Haldi · 200g each',
    description:
      'Teeno essential masale ek saath — Dhaniya Powder, Mirch Powder aur Haldi Powder 200g har ek. Ghar ki rasoi ke liye best value combo. Pure · Natural · Authentic.',
    image: '/ChatGPT_Image_Jun_25,_2026,_12_01_21_PM.png',
    bgGradient: 'from-gold/20 to-spice-red/10',
    accentColor: '#C0392B',
    sizes: [{ weight: '3 × 200g', price: 499, mrp: 649 }],
    features: ['Best Value', '3 Spices Combo', 'Save ₹150'],
    isCombo: true,
    // comboItems: ['Dhaniya 200g', 'Mirch 200g', 'Haldi 200g'],
  },
];

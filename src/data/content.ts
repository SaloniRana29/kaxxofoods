export const aboutFeatures = [
  { title: '100% Pure', icon: 'Leaf' },
  { title: 'Premium Quality', icon: 'Crown' },
  { title: 'No Artificial Colors', icon: 'Ban' },
  { title: 'Hygienically Processed', icon: 'ShieldCheck' },
  { title: 'Freshly Packed', icon: 'Package' },
  { title: 'Authentic Indian Taste', icon: 'Flame' },
  { title: 'Farm Fresh Ingredients', icon: 'Sprout' },
] as const;

export const whyChooseFeatures = [
  { title: '100% Natural', description: 'No preservatives, no fillers — just nature.', icon: 'Leaf' },
  { title: 'Premium Quality', description: 'Only the finest selected ingredients.', icon: 'Crown' },
  { title: 'Farm Fresh', description: 'Directly sourced from trusted Indian farms.', icon: 'Sprout' },
  { title: 'No Added Colours', description: 'We never add synthetic colours.', icon: 'Ban' },
  { title: 'Rich Aroma', description: 'Aroma locked in through careful processing.', icon: 'Wind' },
  { title: 'Hygienically Packed', description: 'Packed in clean, certified facilities.', icon: 'ShieldCheck' },
  { title: 'Fast Delivery', description: 'Quick delivery to your doorstep.', icon: 'Truck' },
  { title: 'FSSAI Licensed', description: 'Certified quality you can trust.', icon: 'Heart' },
] as const;

export interface FAQItem {
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    question: 'Are KAXXO spices 100% pure?',
    answer:
      'Yes, all KAXXO spices are 100% pure and free from artificial colours, preservatives, and fillers. We are FSSAI licensed and source our ingredients from trusted Indian farms, processing them hygienically to retain natural aroma and purity.',
  },
  {
    question: 'What pack sizes are available?',
    answer:
      'Currently KAXXO spices are available in 200g and 500g packs. Each size is designed to suit both small and large family needs while maintaining freshness.',
  },
  {
    question: 'How should I store spices?',
    answer:
      'Store KAXXO spices in a cool, dry place away from direct sunlight. Keep them in an airtight container after opening to retain maximum freshness and aroma for longer.',
  },
  {
    question: 'Do you provide home delivery?',
    answer:
      'Yes, we provide home delivery across India. Orders placed via WhatsApp are processed quickly and delivered to your doorstep with care.',
  },
  {
    question: 'How can I order on WhatsApp?',
    answer:
      'Simply click the "Buy on WhatsApp" button on any product, and a WhatsApp chat will open with your order details pre-filled. Complete the chat with our team and we will share payment and delivery details.',
  },
  {
    question: 'Is Cash on Delivery available?',
    answer:
      'Yes, Cash on Delivery (COD) is available. You can confirm COD availability for your area during the WhatsApp order conversation.',
  },
];

export const stats = [
  { value: 100, suffix: '%', label: 'Pure & Natural' },
  { value: 3, suffix: '+', label: 'Premium Products' },
  { value: 0, suffix: '', label: 'Artificial Additives' },
  { value: 1, suffix: '', label: 'FSSAI Licensed' },
];

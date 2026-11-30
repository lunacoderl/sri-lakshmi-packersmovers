export const BUSINESS_INFO = {
  name: 'Sri Lakshmi Packers & Movers',
  shortName: 'Sri Lakshmi',
  contactPerson: 'I. Bangar Raju',
  phone1: '9133390200',
  phone2: '7730049143',
  whatsappNumber: '919133390200',
  whatsappPrefill:
    'Hello, I am interested in your packing and moving services. I would like to get a quotation.',
  coverage: 'All over India',
  promise: 'Safe and secure delivery',
  addressStatus: 'Business address to be confirmed by client',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Testimonials', href: '#testimonials', id: 'testimonials' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const TRUST_STRIP_ITEMS = [
  {
    id: 'safe-handling',
    title: 'Safe Handling',
    subtitle: 'Careful item movement',
    icon: 'ShieldCheck',
  },
  {
    id: 'secure-packing',
    title: 'Secure Packing',
    subtitle: 'Multi-layer protection',
    icon: 'PackageCheck',
  },
  {
    id: 'reliable-transport',
    title: 'Reliable Transportation',
    subtitle: 'Dedicated moving fleet',
    icon: 'Truck',
  },
  {
    id: 'all-india',
    title: 'All-India Delivery',
    subtitle: 'Nationwide relocation',
    icon: 'MapPinned',
  },
];

export const SERVICES_LIST = [
  {
    id: 'household-shifting',
    title: 'Household Shifting',
    description:
      'Relocation of household belongings including furniture, kitchenware, appliances, and personal items with careful packing.',
    icon: 'Home',
    accent: 'from-royal-700 to-royal-600',
    badge: 'Home Relocation',
    placeholderLabel: 'Household Shifting Photo Slot',
    placeholderHint: 'Recommended: 800 × 540 px packed living room or furniture wrap photo',
  },
  {
    id: 'office-shifting',
    title: 'Office Shifting',
    description:
      'Moving office furniture, workstations, documents, and equipment cleanly so your team can resume smoothly.',
    icon: 'Building2',
    accent: 'from-saffron-600 to-saffron-500',
    badge: 'Commercial Move',
    placeholderLabel: 'Office Shifting Photo Slot',
    placeholderHint: 'Recommended: 800 × 540 px packed office desks or IT crates photo',
  },
  {
    id: 'packing-services',
    title: 'Packing Services',
    description:
      'Packing belongings for transportation using sturdy corrugated cartons, sheets, bubble wrap, and stretch film.',
    icon: 'Boxes',
    accent: 'from-gold-500 to-saffron-500',
    badge: 'Protective Packing',
    placeholderLabel: 'Packing Services Photo Slot',
    placeholderHint: 'Recommended: 800 × 540 px multi-layer packing close-up',
  },
  {
    id: 'loading-unloading',
    title: 'Loading and Unloading',
    description:
      'Handling goods carefully during loading and unloading at both origin and destination.',
    icon: 'ArrowUpDown',
    accent: 'from-royal-800 to-royal-600',
    badge: 'Careful Handling',
    placeholderLabel: 'Loading & Unloading Photo Slot',
    placeholderHint: 'Recommended: 800 × 540 px team loading truck photo',
  },
  {
    id: 'transportation',
    title: 'Transportation',
    description:
      'Transportation of goods between locations in clean, well-maintained cargo and container trucks.',
    icon: 'Truck',
    accent: 'from-saffron-500 to-gold-500',
    badge: 'Safe Transit',
    placeholderLabel: 'Transportation Photo Slot',
    placeholderHint: 'Recommended: 800 × 540 px container moving truck photo',
  },
  {
    id: 'local-interstate',
    title: 'Local and Interstate Moving',
    description:
      'Moving within the city or between states across India with dependable coordination and delivery.',
    icon: 'Route',
    accent: 'from-royal-700 to-saffron-500',
    badge: 'All-India Routes',
    placeholderLabel: 'Interstate Moving Photo Slot',
    placeholderHint: 'Recommended: 800 × 540 px highway transit or fleet photo',
  },
];

export const GALLERY_FILTERS = ['All', 'Packing', 'Transportation', 'Household', 'Trucks'];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Wrapped Mattress & Household Furniture',
    category: 'Household',
    aspect: 'tall',
    placeholderCode: 'IMG-01',
    note: 'Add real photo: wrapped mattress, wooden furniture & stacked boxes',
  },
  {
    id: 'gal-2',
    title: 'Multi-Layer Corrugated Carton Packing',
    category: 'Packing',
    aspect: 'wide',
    placeholderCode: 'IMG-02',
    note: 'Add real photo: corrugated cardboard & stretch-wrapped appliances',
  },
  {
    id: 'gal-3',
    title: 'Closed Container Moving Truck',
    category: 'Trucks',
    aspect: 'square',
    placeholderCode: 'IMG-03',
    note: 'Add real photo: Sri Lakshmi container transport vehicle',
  },
  {
    id: 'gal-4',
    title: 'Protected Glass & Sofa Corner Wrapping',
    category: 'Packing',
    aspect: 'square',
    placeholderCode: 'IMG-04',
    note: 'Add real photo: furniture corner & stretch-film protection',
  },
  {
    id: 'gal-5',
    title: 'All-India Highway Cargo Dispatch',
    category: 'Transportation',
    aspect: 'tall',
    placeholderCode: 'IMG-05',
    note: 'Add real photo: loaded truck ready for interstate transport',
  },
  {
    id: 'gal-6',
    title: 'Careful Loading & Unloading Crew',
    category: 'Trucks',
    aspect: 'wide',
    placeholderCode: 'IMG-06',
    note: 'Add real photo: crew loading household boxes onto truck',
  },
];

/* Note: Per strict anti-fabrication guidelines, zero fake customer names or ratings are invented.
   These cards hold verified service-review slots ready for genuine client testimonials. */
export const TESTIMONIAL_SLOTS = [
  {
    id: 'rev-1',
    slotLabel: 'Verified Review Slot #1',
    category: 'Household Shifting',
    status: 'Awaiting Client-Approved Review',
    promptText:
      'Space reserved for a verified household relocation review from Sri Lakshmi Packers & Movers customers.',
    highlight: 'Safe Packing & On-Time Delivery',
  },
  {
    id: 'rev-2',
    slotLabel: 'Verified Review Slot #2',
    category: 'Interstate Relocation',
    status: 'Awaiting Client-Approved Review',
    promptText:
      'Space reserved for a genuine interstate moving testimonial confirming long-distance care across India.',
    highlight: 'All-India Goods Transport',
  },
  {
    id: 'rev-3',
    slotLabel: 'Verified Review Slot #3',
    category: 'Office & Commercial Move',
    status: 'Awaiting Client-Approved Review',
    promptText:
      'Space reserved for verified corporate or shop shifting customer feedback approved by I. Bangar Raju.',
    highlight: 'Organized Loading & Unloading',
  },
  {
    id: 'rev-4',
    slotLabel: 'Verified Review Slot #4',
    category: 'Fragile & Appliance Packing',
    status: 'Awaiting Client-Approved Review',
    promptText:
      'Space reserved for genuine feedback highlighting careful wrapping of TVs, refrigerators, and furniture.',
    highlight: 'Multi-Layer Protection',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'Do you provide packing and moving services across India?',
    answer:
      'Yes. Sri Lakshmi Packers & Movers provides safe and secure packing, loading, and goods transportation services all over India. Contact us with your pickup and delivery cities to plan your move.',
    provisional: false,
  },
  {
    id: 'faq-2',
    question: 'How can I request a moving quotation?',
    answer:
      'You can request a free moving quote by filling out the enquiry form below, messaging us on WhatsApp, or calling I. Bangar Raju directly on 9133390200 or 7730049143. (Final quotation terms to be confirmed with the client.)',
    provisional: true,
  },
  {
    id: 'faq-3',
    question: 'How do you handle fragile household items?',
    answer:
      'Items such as furniture, appliances, and breakables are wrapped with protective layers such as corrugated sheets, cushioning, and stretch film prior to loading. (Specific material policies to be confirmed by client.)',
    provisional: true,
  },
  {
    id: 'faq-4',
    question: 'Do you provide household and office shifting?',
    answer:
      'Yes, we support both household relocation and office shifting requirements, subject to confirmation of move volume, distance, and schedule.',
    provisional: true,
  },
  {
    id: 'faq-5',
    question: 'How can I contact Sri Lakshmi Packers & Movers?',
    answer:
      'You can reach I. Bangar Raju directly by phone or WhatsApp at 9133390200 or 7730049143, or submit your moving details using the Contact Us form on this page.',
    provisional: false,
  },
  {
    id: 'faq-6',
    question: 'How can I track or enquire about my shipment?',
    answer:
      'For live transit updates and shipment status, customers can call or message our coordinator numbers (9133390200 / 7730049143). (Formal tracking process to be confirmed by client.)',
    provisional: true,
  },
  {
    id: 'faq-7',
    question: 'What details are required to get a moving estimate?',
    answer:
      'Please share your pickup location, delivery destination, preferred moving date, type of service needed, and an approximate list of household or office items.',
    provisional: false,
  },
];

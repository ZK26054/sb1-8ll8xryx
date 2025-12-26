// ⚠️ EXEMPLE : Comment utiliser vos photos locales
// Une fois vos photos ajoutées dans public/products/
// Copiez ce contenu dans data/products.ts

export const PRODUCTS = [
  {
    id: '1',
    name: 'T-Shirt Classique Noir',
    slug: 'tshirt-classique-noir',
    description: 'T-shirt classique SCPNCQ en noir...',
    price: 25.00,
    images: [
      '/products/classique-noir/front.jpg',      // 👈 Vos photos ici !
      '/products/classique-noir/back.jpg',
      '/products/classique-noir/detail.jpg'
    ],
    category: 'T-Shirts',
    collection: 'Classiques',
    variants: [
      { id: 'v1', size: 'S', color: 'Noir', colorCode: '#000000', stock: 10, sku: 'CLASSIC-TS-001-S-BK' },
      { id: 'v2', size: 'M', color: 'Noir', colorCode: '#000000', stock: 15, sku: 'CLASSIC-TS-001-M-BK' },
      { id: 'v3', size: 'L', color: 'Noir', colorCode: '#000000', stock: 12, sku: 'CLASSIC-TS-001-L-BK' },
      { id: 'v4', size: 'XL', color: 'Noir', colorCode: '#000000', stock: 8, sku: 'CLASSIC-TS-001-XL-BK' }
    ],
    features: [
      '100% Coton premium',
      'Coupe classique confortable',
      'Col rond renforcé',
      'Impression durable',
      'Lavable en machine à 30°'
    ],
    sizeGuide: {
      'S': { chest: '86-91', length: '66' },
      'M': { chest: '96-101', length: '69' },
      'L': { chest: '106-111', length: '72' },
      'XL': { chest: '116-121', length: '75' }
    },
    inStock: true
  },

  {
    id: '2',
    name: 'T-Shirt Classique Blanc',
    slug: 'tshirt-classique-blanc',
    description: 'T-shirt classique SCPNCQ en blanc...',
    price: 25.00,
    images: [
      '/products/classique-blanc/front.jpg',     // 👈 Vos photos ici !
      '/products/classique-blanc/back.jpg',
      '/products/classique-blanc/detail.jpg'
    ],
    // ... reste de la configuration
  },

  {
    id: '3',
    name: 'T-Shirt Classique Vert',
    slug: 'tshirt-classique-vert',
    description: 'T-shirt classique SCPNCQ en vert...',
    price: 25.00,
    images: [
      '/products/classique-vert/front.jpg',      // 👈 Vos photos ici !
      '/products/classique-vert/back.jpg',
      '/products/classique-vert/detail.jpg'
    ],
    // ... reste de la configuration
  },

  {
    id: '4',
    name: 'T-Shirt SCPNCQ',
    slug: 'tshirt-scpncq',
    description: 'T-shirt signature SCPNCQ...',
    price: 30.00,
    images: [
      '/products/scpncq/front.jpg',              // 👈 Vos photos ici !
      '/products/scpncq/back.jpg',
      '/products/scpncq/detail.jpg'
    ],
    // ... reste de la configuration
  },

  {
    id: '5',
    name: 'T-Shirt SCPLCQ',
    slug: 'tshirt-scplcq',
    description: 'T-shirt SCPLCQ...',
    price: 30.00,
    images: [
      '/products/scplcq/noir-front.jpg',         // 👈 Vos photos ici !
      '/products/scplcq/noir-back.jpg',
      '/products/scplcq/blanc-front.jpg',
      '/products/scplcq/blanc-back.jpg'
    ],
    // ... reste de la configuration
  },

  {
    id: '6',
    name: 'T-Shirt SCPNCQ SK - Édition Limitée',
    slug: 'tshirt-scpncq-sk-limited',
    description: 'Édition limitée SCPNCQ SK...',
    price: 35.00,
    originalPrice: 40.00,
    images: [
      '/products/scpncq-sk-limited/front.jpg',   // 👈 Vos photos ici !
      '/products/scpncq-sk-limited/back.jpg',
      '/products/scpncq-sk-limited/detail.jpg'
    ],
    // ... reste de la configuration
  },

  {
    id: '7',
    name: 'T-Shirt Classique Réunion - Édition Limitée',
    slug: 'tshirt-classique-reunion-limited',
    description: 'Édition limitée Classique Réunion...',
    price: 35.00,
    originalPrice: 40.00,
    images: [
      '/products/reunion-limited/front.jpg',     // 👈 Vos photos ici !
      '/products/reunion-limited/back.jpg',
      '/products/reunion-limited/detail.jpg'
    ],
    // ... reste de la configuration
  }
];

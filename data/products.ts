export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  imagesByColor?: Record<string, string[]>;
  category: string;
  collection?: string;
  variants: ProductVariant[];
  features: string[];
  sizeGuide: Record<string, { chest: string; length: string }>;
  inStock: boolean;
}

export interface ProductVariant {
  id: string;
  size: string;
  color: string;
  colorCode: string;
  stock: number;
  sku: string;
}

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'T-Shirt Classique',
    slug: 'tshirt-classique',
    description: 'T-shirt classique SCPNCQ disponible en noir, blanc et vert. Essentiel de votre garde-robe streetwear. Coupe confortable et décontractée, parfait pour un style authentique au quotidien.',
    price: 25.00,
    images: [
      '/products/classique-noir/front.jpeg',
      '/products/classique-noir/detail.jpeg',
    ],
    imagesByColor: {
      'Noir': [
        '/products/classique-noir/front.jpeg',
        '/products/classique-noir/detail.jpeg',
      ],
      'Blanc': [
        '/products/classique-blanc/front.JPG',
        'https://images.pexels.com/photos/1449824/pexels-photo-1449824.jpeg'
      ],
      'Vert': [
        '/products/classique-vert/frontv.JPG',
        '/products/classique-vert/detailv.JPG'
      ]
    },
    category: 'T-Shirts',
    collection: 'Classiques',
    variants: [
      { id: 'v0', size: 'XS', color: 'Noir', colorCode: '#000000', stock: 8, sku: 'CLASSIC-TS-001-XS-BK' },
      { id: 'v1', size: 'S', color: 'Noir', colorCode: '#000000', stock: 10, sku: 'CLASSIC-TS-001-S-BK' },
      { id: 'v2', size: 'M', color: 'Noir', colorCode: '#000000', stock: 15, sku: 'CLASSIC-TS-001-M-BK' },
      { id: 'v3', size: 'L', color: 'Noir', colorCode: '#000000', stock: 12, sku: 'CLASSIC-TS-001-L-BK' },
      { id: 'v4', size: 'XL', color: 'Noir', colorCode: '#000000', stock: 8, sku: 'CLASSIC-TS-001-XL-BK' },
      { id: 'v4b', size: 'XXL', color: 'Noir', colorCode: '#000000', stock: 5, sku: 'CLASSIC-TS-001-XXL-BK' },
      { id: 'v5a', size: 'XS', color: 'Blanc', colorCode: '#FFFFFF', stock: 10, sku: 'CLASSIC-TS-002-XS-WH' },
      { id: 'v5', size: 'S', color: 'Blanc', colorCode: '#FFFFFF', stock: 12, sku: 'CLASSIC-TS-002-S-WH' },
      { id: 'v6', size: 'M', color: 'Blanc', colorCode: '#FFFFFF', stock: 18, sku: 'CLASSIC-TS-002-M-WH' },
      { id: 'v7', size: 'L', color: 'Blanc', colorCode: '#FFFFFF', stock: 14, sku: 'CLASSIC-TS-002-L-WH' },
      { id: 'v8', size: 'XL', color: 'Blanc', colorCode: '#FFFFFF', stock: 10, sku: 'CLASSIC-TS-002-XL-WH' },
      { id: 'v8b', size: 'XXL', color: 'Blanc', colorCode: '#FFFFFF', stock: 6, sku: 'CLASSIC-TS-002-XXL-WH' },
      { id: 'v9a', size: 'XS', color: 'Vert', colorCode: '#16a34a', stock: 7, sku: 'CLASSIC-TS-003-XS-GR' },
      { id: 'v9', size: 'S', color: 'Vert', colorCode: '#16a34a', stock: 8, sku: 'CLASSIC-TS-003-S-GR' },
      { id: 'v10', size: 'M', color: 'Vert', colorCode: '#16a34a', stock: 12, sku: 'CLASSIC-TS-003-M-GR' },
      { id: 'v11', size: 'L', color: 'Vert', colorCode: '#16a34a', stock: 10, sku: 'CLASSIC-TS-003-L-GR' },
      { id: 'v12', size: 'XL', color: 'Vert', colorCode: '#16a34a', stock: 6, sku: 'CLASSIC-TS-003-XL-GR' },
      { id: 'v12b', size: 'XXL', color: 'Vert', colorCode: '#16a34a', stock: 4, sku: 'CLASSIC-TS-003-XXL-GR' }
    ],
    features: [
      '100% Coton premium',
      'Coupe classique confortable',
      'Col rond renforcé',
      'Impression durable',
      'Disponible en 3 couleurs',
      'Lavable en machine à 30°'
    ],
    sizeGuide: {
      'XS': { chest: '81-86', length: '64' },
      'S': { chest: '86-91', length: '66' },
      'M': { chest: '96-101', length: '69' },
      'L': { chest: '106-111', length: '72' },
      'XL': { chest: '116-121', length: '75' },
      'XXL': { chest: '126-131', length: '78' }
    },
    inStock: true
  },
  {
    id: '2',
    name: 'T-Shirt SCPNCQ',
    slug: 'tshirt-scpncq',
    description: 'T-shirt signature SCPNCQ en noir. Design emblématique de la marque. Si c\'est pas nous c\'est qui ? Affirmez votre appartenance au mouvement.',
    price: 15.00,
    images: [
      '/products/scpncq/front.jpg',
      '/products/scpncq/detail.jpg'
    ],
    imagesByColor: {
      'Noir': [
        '/products/scpncq/front.jpg',
        '/products/scpncq/detail.jpg'
      ]
    },
    category: 'T-Shirts',
    collection: 'Signature',
    variants: [
      { id: 'v13a', size: 'XS', color: 'Noir', colorCode: '#000000', stock: 12, sku: 'SCPNCQ-TS-001-XS-BK' },
      { id: 'v13', size: 'S', color: 'Noir', colorCode: '#000000', stock: 15, sku: 'SCPNCQ-TS-001-S-BK' },
      { id: 'v14', size: 'M', color: 'Noir', colorCode: '#000000', stock: 20, sku: 'SCPNCQ-TS-001-M-BK' },
      { id: 'v15', size: 'L', color: 'Noir', colorCode: '#000000', stock: 18, sku: 'SCPNCQ-TS-001-L-BK' },
      { id: 'v16', size: 'XL', color: 'Noir', colorCode: '#000000', stock: 12, sku: 'SCPNCQ-TS-001-XL-BK' },
      { id: 'v16b', size: 'XXL', color: 'Noir', colorCode: '#000000', stock: 8, sku: 'SCPNCQ-TS-001-XXL-BK' }
    ],
    features: [
      '100% Coton premium',
      'Impression sérigraphie haute qualité',
      'Coupe moderne ajustée',
      'Design exclusif SCPNCQ',
      'Lavable en machine à 30°'
    ],
    sizeGuide: {
      'XS': { chest: '81-86', length: '64' },
      'S': { chest: '86-91', length: '66' },
      'M': { chest: '96-101', length: '69' },
      'L': { chest: '106-111', length: '72' },
      'XL': { chest: '116-121', length: '75' },
      'XXL': { chest: '126-131', length: '78' }
    },
    inStock: true
  },
  {
    id: '3',
    name: 'T-Shirt SCPLCQ',
    slug: 'tshirt-scplcq',
    description: 'T-shirt SCPLCQ disponible en noir et blanc. Design moderne et épuré. Pour ceux qui recherchent l\'équilibre parfait entre style et confort.',
    price: 30.00,
    images: [
      '/products/scplcq-noir/front.jpeg',
      '/products/scplcq-noir/detail.jpeg',
      '/products/scplcq-noir/back.jpeg'
    ],
    imagesByColor: {
      'Noir': [
        '/products/scplcq-noir/front.jpeg',
        '/products/scplcq-noir/detail.jpeg',
        '/products/scplcq-noir/back.jpeg'
      ],
      'Blanc': [
        '/products/classique-blanc/front.JPG',
        'https://images.pexels.com/photos/1449824/pexels-photo-1449824.jpeg'
      ]
    },
    category: 'T-Shirts',
    collection: 'Signature',
    variants: [
      { id: 'v17a', size: 'XS', color: 'Noir', colorCode: '#000000', stock: 10, sku: 'SCPLCQ-TS-001-XS-BK' },
      { id: 'v17', size: 'S', color: 'Noir', colorCode: '#000000', stock: 12, sku: 'SCPLCQ-TS-001-S-BK' },
      { id: 'v18', size: 'M', color: 'Noir', colorCode: '#000000', stock: 16, sku: 'SCPLCQ-TS-001-M-BK' },
      { id: 'v19', size: 'L', color: 'Noir', colorCode: '#000000', stock: 14, sku: 'SCPLCQ-TS-001-L-BK' },
      { id: 'v20', size: 'XL', color: 'Noir', colorCode: '#000000', stock: 10, sku: 'SCPLCQ-TS-001-XL-BK' },
      { id: 'v20b', size: 'XXL', color: 'Noir', colorCode: '#000000', stock: 6, sku: 'SCPLCQ-TS-001-XXL-BK' },
      { id: 'v21a', size: 'XS', color: 'Blanc', colorCode: '#FFFFFF', stock: 8, sku: 'SCPLCQ-TS-001-XS-WH' },
      { id: 'v21', size: 'S', color: 'Blanc', colorCode: '#FFFFFF', stock: 10, sku: 'SCPLCQ-TS-001-S-WH' },
      { id: 'v22', size: 'M', color: 'Blanc', colorCode: '#FFFFFF', stock: 14, sku: 'SCPLCQ-TS-001-M-WH' },
      { id: 'v23', size: 'L', color: 'Blanc', colorCode: '#FFFFFF', stock: 12, sku: 'SCPLCQ-TS-001-L-WH' },
      { id: 'v24', size: 'XL', color: 'Blanc', colorCode: '#FFFFFF', stock: 8, sku: 'SCPLCQ-TS-001-XL-WH' },
      { id: 'v24b', size: 'XXL', color: 'Blanc', colorCode: '#FFFFFF', stock: 5, sku: 'SCPLCQ-TS-001-XXL-WH' }
    ],
    features: [
      '100% Coton premium',
      'Impression sérigraphie haute qualité',
      'Coupe moderne ajustée',
      'Design exclusif SCPLCQ',
      'Lavable en machine à 30°'
    ],
    sizeGuide: {
      'XS': { chest: '81-86', length: '64' },
      'S': { chest: '86-91', length: '66' },
      'M': { chest: '96-101', length: '69' },
      'L': { chest: '106-111', length: '72' },
      'XL': { chest: '116-121', length: '75' },
      'XXL': { chest: '126-131', length: '78' }
    },
    inStock: true
  },
  {
    id: '4',
    name: 'T-Shirt SCPNCQ SK - Édition Limitée',
    slug: 'tshirt-scpncq-sk-limited',
    description: 'Édition limitée SCPNCQ SK. Design exclusif et rare, disponible en quantité restreinte. Pour les collectionneurs et les vrais fans de la marque.',
    price: 35.00,
    originalPrice: 40.00,
    images: [
      '/products/scplcq-sk-limited/front.jpg',
      '/products/scplcq-sk-limited/detail.jpg'
    ],
    imagesByColor: {
      'Noir': [
        '/products/scplcq-sk-limited/front.jpg',
        '/products/scplcq-sk-limited/detail.jpg'
      ]
    },
    category: 'T-Shirts',
    collection: 'Mentalité des Îles',
    variants: [
      { id: 'v25a', size: 'XS', color: 'Noir', colorCode: '#000000', stock: 0, sku: 'SCPNCQ-SK-LE-001-XS-BK' },
      { id: 'v25', size: 'S', color: 'Noir', colorCode: '#000000', stock: 0, sku: 'SCPNCQ-SK-LE-001-S-BK' },
      { id: 'v26', size: 'M', color: 'Noir', colorCode: '#000000', stock: 0, sku: 'SCPNCQ-SK-LE-001-M-BK' },
      { id: 'v27', size: 'L', color: 'Noir', colorCode: '#000000', stock: 0, sku: 'SCPNCQ-SK-LE-001-L-BK' },
      { id: 'v28', size: 'XL', color: 'Noir', colorCode: '#000000', stock: 0, sku: 'SCPNCQ-SK-LE-001-XL-BK' },
      { id: 'v28b', size: 'XXL', color: 'Noir', colorCode: '#000000', stock: 0, sku: 'SCPNCQ-SK-LE-001-XXL-BK' }
    ],
    features: [
      '100% Coton premium',
      'Design exclusif édition limitée',
      'Numérotation unique sur chaque pièce',
      'Impression sérigraphie spéciale',
      'Certificat d\'authenticité inclus'
    ],
    sizeGuide: {
      'XS': { chest: '81-86', length: '64' },
      'S': { chest: '86-91', length: '66' },
      'M': { chest: '96-101', length: '69' },
      'L': { chest: '106-111', length: '72' },
      'XL': { chest: '116-121', length: '75' },
      'XXL': { chest: '126-131', length: '78' }
    },
    inStock: false
  },
  {
    id: '5',
    name: 'T-Shirt Classique Réunion - Édition Limitée',
    slug: 'tshirt-classique-reunion-limited',
    description: 'Édition limitée Classique Réunion. Célébrez l\'île intense avec ce design unique inspiré de la culture réunionnaise. Stock très limité.',
    price: 35.00,
    originalPrice: 40.00,
    images: [
      '/products/classique-reunion-limited/front.JPG'
    ],
    imagesByColor: {
      'Noir': [
        '/products/classique-reunion-limited/front.JPG'
      ]
    },
    category: 'T-Shirts',
    collection: 'Mentalité des Îles',
    variants: [
      { id: 'v29a', size: 'XS', color: 'Noir', colorCode: '#000000', stock: 0, sku: 'REUNION-LE-001-XS-BK' },
      { id: 'v29', size: 'S', color: 'Noir', colorCode: '#000000', stock: 0, sku: 'REUNION-LE-001-S-BK' },
      { id: 'v30', size: 'M', color: 'Noir', colorCode: '#000000', stock: 0, sku: 'REUNION-LE-001-M-BK' },
      { id: 'v31', size: 'L', color: 'Noir', colorCode: '#000000', stock: 0, sku: 'REUNION-LE-001-L-BK' },
      { id: 'v32', size: 'XL', color: 'Noir', colorCode: '#000000', stock: 0, sku: 'REUNION-LE-001-XL-BK' },
      { id: 'v32b', size: 'XXL', color: 'Noir', colorCode: '#000000', stock: 0, sku: 'REUNION-LE-001-XXL-BK' }
    ],
    features: [
      '100% Coton premium',
      'Design exclusif Réunion',
      'Numérotation unique sur chaque pièce',
      'Impression sérigraphie spéciale',
      'Certificat d\'authenticité inclus'
    ],
    sizeGuide: {
      'XS': { chest: '81-86', length: '64' },
      'S': { chest: '86-91', length: '66' },
      'M': { chest: '96-101', length: '69' },
      'L': { chest: '106-111', length: '72' },
      'XL': { chest: '116-121', length: '75' },
      'XXL': { chest: '126-131', length: '78' }
    },
    inStock: false
  }
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find(p => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter(p => p.category === category);
}

export function getProductsByCollection(collection: string): Product[] {
  return PRODUCTS.filter(p => p.collection === collection);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.slice(0, 3);
}

export function getRelatedProducts(productId: string, limit: number = 2): Product[] {
  const product = getProductById(productId);
  if (!product) return [];

  return PRODUCTS
    .filter(p => p.id !== productId && (p.category === product.category || p.collection === product.collection))
    .slice(0, limit);
}

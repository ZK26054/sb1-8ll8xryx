export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string;
  status: 'available' | 'coming-soon';
  image?: string;
  products?: string[];
  order: number;
}

export const COLLECTIONS: Collection[] = [
  {
    id: '1',
    name: 'Catalogue Genesis',
    slug: 'catalogue-produit',
    description: 'Découvrez notre collection complète de vêtements streetwear. Des designs authentiques qui célèbrent la culture urbaine et l\'esprit des îles.',
    status: 'available',
    image: '/products/classique-noir/front.jpeg',
    order: 1
  },
  {
    id: '2',
    name: 'Gotham',
    slug: 'gotham',
    description: 'Collection urbaine inspirée par l\'énergie brute des métropoles. Designs audacieux et streetwear premium. Bientôt disponible.',
    status: 'coming-soon',
    image: '/products/collection/ghotham.png',
    order: 2
  },
  {
    id: '3',
    name: 'Mentalité des Îles',
    slug: 'mentalite-des-iles',
    description: 'Célébrez la culture et l\'esprit des îles. Éditions limitées qui racontent notre histoire et notre fierté. Bientôt disponible.',
    status: 'coming-soon',
    image: '/products/collection/mentalité des iles.jpg',
    order: 3
  }
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find(collection => collection.slug === slug);
}

export function getAvailableCollections(): Collection[] {
  return COLLECTIONS.filter(collection => collection.status === 'available').sort((a, b) => a.order - b.order);
}

export function getComingSoonCollections(): Collection[] {
  return COLLECTIONS.filter(collection => collection.status === 'coming-soon').sort((a, b) => a.order - b.order);
}

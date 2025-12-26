'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Mail } from 'lucide-react';
import { getCollectionBySlug } from '@/data/collections';
import { PRODUCTS } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

export default function CollectionPage() {
  const params = useParams();
  const slug = params.slug as string;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-oswald text-4xl font-bold mb-4">Collection introuvable</h1>
          <Link href="/collections">
            <Button variant="outline" className="border-white/20">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour aux collections
            </Button>
          </Link>
        </div>
      </main>
    );
  }

  if (collection.status === 'available' && collection.slug === 'catalogue-produit') {
    const collectionProducts = PRODUCTS;

    return (
      <main className="min-h-screen bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          {/* Back Button */}
          <Link href="/collections">
            <Button variant="ghost" className="mb-8 hover:bg-white/10">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour aux collections
            </Button>
          </Link>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <h1 className="font-oswald text-5xl md:text-6xl font-bold tracking-wide">
                {collection.name}
              </h1>
              <Badge className="bg-green-500 text-white">Disponible</Badge>
            </div>
            <p className="text-gray-400 text-lg max-w-3xl">
              {collection.description}
            </p>
            <p className="text-gray-500 mt-2">
              {collectionProducts.length} produit{collectionProducts.length > 1 ? 's' : ''}
            </p>
          </motion.div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {collectionProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <Link href={`/products/${product.id}`}>
                  <div className="group relative bg-gray-900 rounded-lg overflow-hidden hover:ring-2 hover:ring-white/20 transition-all duration-300">
                    {/* Image */}
                    <div className="relative aspect-square overflow-hidden">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />

                      {product.originalPrice && (
                        <Badge className="absolute top-4 right-4 bg-red-500 text-white">
                          Promo
                        </Badge>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <h3 className="font-oswald text-lg font-semibold mb-1 group-hover:text-gray-300 transition-colors">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-bold">{product.price.toFixed(2)}€</span>
                        {product.originalPrice && (
                          <span className="text-gray-500 line-through text-sm">
                            {product.originalPrice.toFixed(2)}€
                          </span>
                        )}
                      </div>
                      {!product.inStock && (
                        <Badge variant="secondary" className="mt-2">Épuisé</Badge>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Back Button */}
        <Link href="/collections">
          <Button variant="ghost" className="mb-8 hover:bg-white/10">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour aux collections
          </Button>
        </Link>

        {/* Coming Soon Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Hero Image */}
          {collection.image && (
            <div className="relative w-full h-[400px] rounded-lg overflow-hidden mb-12">
              <Image
                src={collection.image}
                alt={collection.name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

              <div className="absolute inset-0 flex items-center justify-center">
                <Badge className="bg-white/90 text-black text-lg px-6 py-2">
                  <Clock className="h-5 w-5 mr-2" />
                  Bientôt disponible
                </Badge>
              </div>
            </div>
          )}

          {/* Title & Description */}
          <h1 className="font-oswald text-5xl md:text-6xl font-bold mb-6 tracking-wide">
            {collection.name}
          </h1>
          <p className="text-gray-300 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            {collection.description}
          </p>

          {/* Newsletter Signup */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg p-8 border border-gray-700 mb-8">
            <Mail className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <h3 className="font-oswald text-2xl font-bold mb-3">
              Soyez informé du lancement
            </h3>
            <p className="text-gray-400 mb-6">
              Inscrivez-vous pour recevoir une notification dès que cette collection sera disponible
            </p>

            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Votre email"
                className="bg-black border-gray-700 text-white placeholder:text-gray-500 flex-1"
              />
              <Button type="submit" className="bg-white text-black hover:bg-gray-200">
                M'avertir
              </Button>
            </form>
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h4 className="font-oswald text-lg font-semibold mb-2">Designs Exclusifs</h4>
              <p className="text-gray-400 text-sm">
                Des créations uniques et limitées
              </p>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h4 className="font-oswald text-lg font-semibold mb-2">Qualité Premium</h4>
              <p className="text-gray-400 text-sm">
                Matériaux de haute qualité garantis
              </p>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h4 className="font-oswald text-lg font-semibold mb-2">Édition Limitée</h4>
              <p className="text-gray-400 text-sm">
                Stock limité pour chaque pièce
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

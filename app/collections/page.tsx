'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { COLLECTIONS } from '@/data/collections';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-oswald text-5xl md:text-6xl font-bold mb-4 tracking-wide">
            NOS COLLECTIONS
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explorez nos collections uniques, chacune racontant une histoire différente
          </p>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COLLECTIONS.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <Link href={`/collections/${collection.slug}`}>
                <div className="relative overflow-hidden rounded-lg bg-gray-900 aspect-[3/4]">
                  {/* Image */}
                  <div className="relative w-full h-full">
                    {collection.image ? (
                      <Image
                        src={collection.image}
                        alt={collection.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900" />
                    )}

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-70 transition-opacity duration-300" />
                  </div>

                  {/* Status Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    {collection.status === 'coming-soon' ? (
                      <Badge className="bg-white/90 text-black hover:bg-white">
                        <Clock className="h-3 w-3 mr-1" />
                        Bientôt
                      </Badge>
                    ) : (
                      <Badge className="bg-green-500/90 text-white hover:bg-green-500">
                        Disponible
                      </Badge>
                    )}
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                    <h2 className="font-oswald text-3xl font-bold mb-2 tracking-wide">
                      {collection.name}
                    </h2>
                    <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                      {collection.description}
                    </p>

                    <Button
                      variant="outline"
                      className="w-full bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white hover:text-black transition-all duration-300"
                    >
                      {collection.status === 'available' ? 'Découvrir' : 'En savoir plus'}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Coming Soon Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-24 text-center"
        >
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-lg p-12 border border-gray-700">
            <Clock className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <h3 className="font-oswald text-3xl font-bold mb-4">
              Plus de collections à venir
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto mb-6">
              Nous travaillons sur de nouvelles collections exclusives. Restez connectés pour ne rien manquer.
            </p>
            <Button
              variant="outline"
              className="border-white/20 hover:bg-white hover:text-black"
            >
              Rejoindre la newsletter
            </Button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

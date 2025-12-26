'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Truck, Shield, Star, Clock } from 'lucide-react';
import { COLLECTIONS } from '@/data/collections';
import { PRODUCTS } from '@/data/products';

export default function HomePage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const features = [
    {
      icon: Truck,
      title: "Livraison Réunion",
      description: "Livraison gratuite dès 50€ d'achat"
    },
    {
      icon: Shield,
      title: "Paiement Sécurisé",
      description: "Transactions 100% sécurisées"
    },
    {
      icon: Star,
      title: "Qualité Premium",
      description: "Matières sélectionnées, finitions soignées"
    }
  ];

  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg"
            alt="SCPNCQ Hero"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black" />
        </div>

        <motion.div
          className="relative z-10 text-center px-4 sm:px-6 lg:px-8"
          initial="initial"
          animate="animate"
          variants={staggerChildren}
        >
          <motion.h1
            className="font-oswald text-5xl sm:text-6xl lg:text-8xl font-bold mb-6 tracking-wide"
            variants={fadeIn}
          >
            <span className="block text-white text-shadow">Si c'est pas nous</span>
            <span className="block heading-gradient">c'est qui ?</span>
          </motion.h1>

          <motion.p
            className="text-xl sm:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto text-shadow leading-relaxed"
            variants={fadeIn}
          >
            Streetwear authentique de La Réunion
            <span className="block mt-2 text-gray-300 text-lg">
              Motivation • Solidarité • Rue • Ambition
            </span>
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={fadeIn}
          >
            <Link href="/catalogue">
              <Button size="lg" className="btn-primary btn-glow text-lg px-10 py-6 h-auto">
                Découvrir le catalogue
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/collections">
              <Button size="lg" variant="outline" className="btn-secondary text-lg px-10 py-6 h-auto">
                Voir les collections
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-white/60 text-sm"
          >
            <div className="flex flex-col items-center">
              <span className="mb-2">Découvrir</span>
              <ArrowRight className="h-5 w-5 rotate-90" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white text-black rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Collections Section - Matching Collections Page Style */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="font-oswald text-5xl md:text-6xl font-bold mb-4 tracking-wide">
              NOS COLLECTIONS
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Explorez nos collections uniques, chacune racontant une histoire différente
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            {COLLECTIONS.map((collection, index) => (
              <motion.div
                key={collection.id}
                variants={fadeIn}
                className="group relative"
              >
                <Link href={`/collections/${collection.slug}`}>
                  <div className="relative overflow-hidden rounded-lg bg-gray-900 aspect-[3/4]">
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
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-70 transition-opacity duration-300" />
                    </div>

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

                    <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                      <h3 className="font-oswald text-3xl font-bold mb-2 tracking-wide">
                        {collection.name}
                      </h3>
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
          </motion.div>

          <motion.div
            className="text-center mt-12"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <Link href="/collections">
              <Button size="lg" variant="outline" className="btn-secondary text-lg px-8 py-4">
                Voir toutes les collections
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="font-oswald text-5xl font-bold mb-4 tracking-wide heading-gradient">
              PRODUITS PHARES
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Découvrez nos pièces essentielles du moment
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                variants={fadeIn}
              >
                <Link href={`/products/${product.id}`}>
                  <div className="group relative bg-black rounded-lg overflow-hidden hover:ring-2 hover:ring-white/20 transition-all duration-300">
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
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="text-center mt-12"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <Link href="/catalogue">
              <Button size="lg" className="btn-primary btn-glow text-lg px-8 py-4">
                Voir tout le catalogue
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/1449824/pexels-photo-1449824.jpeg"
            alt="Lifestyle"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/70" />
        </div>

        <motion.div
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <h2 className="font-oswald text-5xl sm:text-6xl font-bold mb-6 text-shadow">
            Plus qu'une marque,
            <span className="block heading-gradient">un état d'esprit</span>
          </h2>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed text-shadow">
            SCPNCQ, c'est l'expression de la jeunesse réunionnaise qui ne se contente pas d'attendre.
            C'est la motivation qui pousse vers l'avant, la solidarité qui unit,
            l'authenticité de la rue et l'ambition qui n'a pas de limites.
          </p>
          <Link href="/about">
            <Button size="lg" className="btn-primary btn-glow text-lg px-8 py-4">
              Notre histoire
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Instagram/Social Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="font-oswald text-4xl font-bold mb-4 tracking-wide">
              SUIVEZ-NOUS
            </h2>
            <p className="text-gray-400 text-lg mb-8">@scpncq sur Instagram</p>

            <Link
              href="https://www.instagram.com/scpncq/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" variant="outline" className="btn-secondary text-lg px-8 py-4">
                Voir notre Instagram
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

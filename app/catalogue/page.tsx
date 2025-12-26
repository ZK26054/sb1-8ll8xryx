'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Filter, Grid3X3, List } from 'lucide-react';
import { PRODUCTS, Product } from '@/data/products';

export default function CataloguePage() {
  const [products] = useState<Product[]>(PRODUCTS);

  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSort, setSelectedSort] = useState<string>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = ['all', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  const sortOptions = [
    { value: 'newest', label: 'Plus récents' },
    { value: 'price-low', label: 'Prix croissant' },
    { value: 'price-high', label: 'Prix décroissant' },
    { value: 'name', label: 'Nom A-Z' }
  ];

  useEffect(() => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Sort products
    switch (selectedSort) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // newest (default order)
        break;
    }

    setFilteredProducts(filtered);
  }, [products, selectedCategory, selectedSort]);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const ColorDot = ({ color, colorCode }: { color: string; colorCode: string }) => {
    const isWhite = colorCode === '#FFFFFF' || colorCode.toLowerCase() === '#fff';

    return (
      <div
        className={`w-4 h-4 rounded-full border-2 ${isWhite ? 'border-gray-300' : 'border-gray-600'}`}
        style={{ backgroundColor: colorCode }}
        title={color}
      />
    );
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center"
            initial="initial"
            animate="animate"
            variants={fadeIn}
          >
            <h1 className="font-oswald text-4xl sm:text-5xl font-bold mb-4 heading-gradient">
              Catalogue
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Découvrez toute notre collection streetwear. 
              Chaque pièce est pensée pour exprimer votre personnalité.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Controls */}
      <section className="sticky top-16 z-40 bg-black/95 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[180px] bg-gray-900 border-gray-700">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Catégorie" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category === 'all' ? 'Toutes les catégories' : category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedSort} onValueChange={setSelectedSort}>
                <SelectTrigger className="w-[180px] bg-gray-900 border-gray-700">
                  <SelectValue placeholder="Trier par" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length === 0 ? (
            <motion.div
              className="text-center py-16"
              initial="initial"
              animate="animate"
              variants={fadeIn}
            >
              <h3 className="text-2xl font-bold text-gray-400 mb-2">Aucun produit trouvé</h3>
              <p className="text-gray-500">Essayez de modifier vos filtres</p>
            </motion.div>
          ) : (
            <motion.div
              className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                  : 'grid-cols-1 max-w-4xl mx-auto'
              }`}
              initial="initial"
              animate="animate"
              variants={staggerChildren}
            >
              {filteredProducts.map((product) => (
                <motion.div key={product.id} variants={fadeIn}>
                  <Link href={`/products/${product.id}`}>
                    <Card className={`card-hover bg-gray-900 border-gray-800 overflow-hidden group cursor-pointer ${
                      viewMode === 'list' ? 'flex' : ''
                    }`}>
                      <div className={`relative overflow-hidden ${
                        viewMode === 'list' ? 'w-48 flex-shrink-0' : 'aspect-square'
                      }`}>
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        {!product.inStock && (
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                            <Badge variant="secondary" className="text-sm">
                              Rupture de stock
                            </Badge>
                          </div>
                        )}
                      </div>
                      <CardContent className={`p-4 flex-1 ${viewMode === 'list' ? 'flex flex-col justify-between' : ''}`}>
                        <div>
                          <h3 className="font-semibold text-lg mb-2 group-hover:text-gray-300 transition-colors">
                            {product.name}
                          </h3>
                          <p className="text-2xl font-bold mb-3">{product.price}€</p>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-400">Couleurs:</span>
                            <div className="flex gap-1">
                              {Array.from(new Set(product.variants.map(v => v.color))).map((color) => {
                                const variant = product.variants.find(v => v.color === color);
                                return variant && (
                                  <ColorDot key={color} color={color} colorCode={variant.colorCode} />
                                );
                              })}
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-400">Tailles:</span>
                            <div className="flex gap-1">
                              {Array.from(new Set(product.variants.map(v => v.size))).map((size) => (
                                <Badge key={size} variant="outline" className="text-xs">
                                  {size}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
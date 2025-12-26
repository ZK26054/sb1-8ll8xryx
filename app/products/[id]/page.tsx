'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, ShoppingBag, Minus, Plus, Truck, RotateCcw, Shield, AlertCircle } from 'lucide-react';
import { useCart } from '@/components/providers/cart-provider';
import { toast } from 'sonner';
import { getProductById, getRelatedProducts } from '@/data/products';
import { ColorSelector } from '@/components/products/color-selector';

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(params.id);
  const { dispatch } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.variants[0].color);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [currentImages, setCurrentImages] = useState(product.images);

  const availableColors = Array.from(new Set(product.variants.map(v => v.color)));
  const availableSizes = product.variants
    .filter(v => v.color === selectedColor)
    .sort((a, b) => ['XS', 'S', 'M', 'L', 'XL', 'XXL'].indexOf(a.size) - ['XS', 'S', 'M', 'L', 'XL', 'XXL'].indexOf(b.size));

  const selectedVariant = product.variants.find(v => v.color === selectedColor && v.size === selectedSize);
  const maxQuantity = selectedVariant?.stock || 0;

  useEffect(() => {
    if (product.imagesByColor && product.imagesByColor[selectedColor]) {
      setCurrentImages(product.imagesByColor[selectedColor]);
      setSelectedImage(0);
    } else {
      setCurrentImages(product.images);
      setSelectedImage(0);
    }
  }, [selectedColor, product]);

  const handleAddToCart = () => {
    if (!product.inStock) {
      toast.error('Produit en rupture de stock');
      return;
    }

    if (!selectedSize || !selectedVariant) {
      toast.error('Veuillez sélectionner une taille');
      return;
    }

    if (selectedVariant.stock < quantity) {
      toast.error('Stock insuffisant');
      return;
    }

    const cartItem = {
      id: `${product.id}-${selectedVariant.id}`,
      productId: product.id,
      variantId: selectedVariant.id,
      quantity,
      product: {
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        images: product.images,
        category: product.category,
        collection: product.collection,
        variants: product.variants,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      variant: selectedVariant
    };

    dispatch({ type: 'ADD_ITEM', payload: cartItem as any });
    toast.success('Produit ajouté au panier');
  };

  const colorOptions = availableColors.map((color) => {
    const variant = product.variants.find(v => v.color === color);
    return {
      name: color,
      code: variant?.colorCode || '#000000'
    };
  });

  const handleColorChange = (color: string) => {
    setSelectedColor(color);
    setSelectedSize('');
  };

  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Link */}
        <Link href="/catalogue" className="text-gray-400 hover:text-white transition-colors mb-6 inline-flex items-center">
          ← Retour au catalogue
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-6">
          {/* Product Images */}
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedColor}-${selectedImage}`}
                className="aspect-square relative overflow-hidden rounded-lg bg-gray-900"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src={currentImages[selectedImage]}
                  alt={`${product.name} - ${selectedColor}`}
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            <div className="grid grid-cols-3 gap-4">
              {currentImages.map((image, index) => (
                <motion.button
                  key={`${selectedColor}-thumb-${index}`}
                  className={`aspect-square relative overflow-hidden rounded-lg border-2 transition-all ${
                    selectedImage === index ? 'border-white' : 'border-gray-600 hover:border-gray-400'
                  }`}
                  onClick={() => setSelectedImage(index)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Image
                    src={image}
                    alt={`${product.name} - Vue ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="font-oswald text-3xl font-bold mb-2">{product.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="secondary">{product.category}</Badge>
                {product.collection && (
                  <Badge variant="outline">{product.collection}</Badge>
                )}
                {!product.inStock && (
                  <Badge className="bg-red-500 text-white">
                    <AlertCircle className="h-3 w-3 mr-1" />
                    Rupture de stock
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold">{product.price.toFixed(2)}€</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-xl text-gray-400 line-through">{product.originalPrice.toFixed(2)}€</span>
                    <Badge className="bg-red-500 text-white">
                      -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </Badge>
                  </>
                )}
              </div>
              <p className="text-gray-300 leading-relaxed">{product.description}</p>
            </div>

            {/* Out of Stock Warning */}
            {!product.inStock && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-5 w-5 text-red-500" />
                  <div>
                    <p className="font-semibold text-red-500">Produit épuisé</p>
                    <p className="text-sm text-gray-400">Ce produit en édition limitée n'est plus disponible</p>
                  </div>
                </div>
              </div>
            )}

            {/* Color Selection */}
            {colorOptions.length > 1 && (
              <ColorSelector
                colors={colorOptions}
                selectedColor={selectedColor}
                onColorChange={handleColorChange}
              />
            )}

            {/* Size Selection */}
            <div>
              <h3 className="font-semibold mb-3">Taille</h3>
              <div className="grid grid-cols-6 gap-2">
                {availableSizes.map((variant) => (
                  <button
                    key={variant.id}
                    className={`py-3 px-2 border-2 rounded-lg font-medium transition-all text-sm ${
                      selectedSize === variant.size
                        ? 'border-white bg-white text-black'
                        : variant.stock > 0
                        ? 'border-gray-600 hover:border-gray-400 text-white'
                        : 'border-gray-800 text-gray-500 cursor-not-allowed opacity-50'
                    }`}
                    onClick={() => variant.stock > 0 && setSelectedSize(variant.size)}
                    disabled={variant.stock === 0 || !product.inStock}
                  >
                    {variant.size}
                    {variant.stock === 0 && <span className="block text-xs">Épuisé</span>}
                  </button>
                ))}
              </div>
              <button className="text-sm text-gray-400 hover:text-white transition-colors mt-3">
                📏 Guide des tailles
              </button>
            </div>

            {/* Quantity & Stock */}
            {selectedVariant && product.inStock && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Quantité</h3>
                  <span className={`text-sm ${selectedVariant.stock > 5 ? 'text-green-500' : 'text-orange-500'}`}>
                    {selectedVariant.stock > 0
                      ? `${selectedVariant.stock} en stock`
                      : 'Rupture de stock'
                    }
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-600 rounded-lg">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center font-semibold">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setQuantity(Math.min(maxQuantity, quantity + 1))}
                      disabled={quantity >= maxQuantity}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-4">
              <Button
                size="lg"
                className="w-full btn-primary text-lg py-6"
                onClick={handleAddToCart}
                disabled={!selectedVariant || selectedVariant.stock === 0 || !product.inStock}
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                {!product.inStock
                  ? 'Produit épuisé'
                  : `Ajouter au panier - ${(product.price * quantity).toFixed(2)}€`
                }
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="w-full btn-secondary"
                onClick={() => setIsWishlisted(!isWishlisted)}
              >
                <Heart className={`mr-2 h-5 w-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                {isWishlisted ? 'Retiré des favoris' : 'Ajouter aux favoris'}
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-800">
              <div className="flex items-center gap-3 text-sm">
                <Truck className="h-5 w-5 text-gray-400" />
                <span>Livraison gratuite dès 50€</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <RotateCcw className="h-5 w-5 text-gray-400" />
                <span>Retours 30 jours</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Shield className="h-5 w-5 text-gray-400" />
                <span>Paiement sécurisé</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="sizing">Guide des tailles</TabsTrigger>
              <TabsTrigger value="shipping">Livraison</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-8">
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-4">Caractéristiques</h3>
                  <ul className="space-y-2 text-gray-300">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-white rounded-full"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="sizing" className="mt-8">
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-4">Guide des tailles (en cm)</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-700">
                          <th className="text-left p-3">Taille</th>
                          <th className="text-left p-3">Tour de poitrine</th>
                          <th className="text-left p-3">Longueur</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.entries(product.sizeGuide).map(([size, measurements]) => (
                          <tr key={size} className="border-b border-gray-800 hover:bg-gray-800/50">
                            <td className="p-3 font-medium">{size}</td>
                            <td className="p-3 text-gray-300">{measurements.chest} cm</td>
                            <td className="p-3 text-gray-300">{measurements.length} cm</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="shipping" className="mt-8">
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">La Réunion</h4>
                      <p className="text-gray-300 text-sm">Livraison gratuite dès 50€ • 2-3 jours ouvrés</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">France métropolitaine</h4>
                      <p className="text-gray-300 text-sm">8,90€ • Gratuit dès 75€ • 3-5 jours ouvrés</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">International</h4>
                      <p className="text-gray-300 text-sm">Selon destination • 7-14 jours ouvrés</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="font-oswald text-2xl font-bold mb-8">Vous pourriez aussi aimer</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} href={`/products/${relatedProduct.id}`}>
                  <Card className="card-hover bg-gray-900 border-gray-800 overflow-hidden group">
                    <div className="aspect-square relative">
                      <Image
                        src={relatedProduct.images[0]}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2">{relatedProduct.name}</h3>
                      <div className="flex items-center gap-2">
                        <p className="text-xl font-bold">{relatedProduct.price.toFixed(2)}€</p>
                        {relatedProduct.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">
                            {relatedProduct.originalPrice.toFixed(2)}€
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

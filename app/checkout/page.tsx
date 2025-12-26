'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/components/providers/cart-provider';
import { CreditCard, Truck, Lock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { state: cartState } = useCart();
  const router = useRouter();
  
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('stripe');
  
  const shippingRates = {
    'reunion-standard': { name: 'Standard - La Réunion', price: 0, days: '2-3 jours' },
    'france-standard': { name: 'Standard - France', price: 8.90, days: '3-5 jours' },
    'france-express': { name: 'Express - France', price: 15.90, days: '1-2 jours' },
    'international': { name: 'International', price: 25.90, days: '7-14 jours' }
  };

  const selectedShipping = shippingRates[shippingMethod as keyof typeof shippingRates] || shippingRates['reunion-standard'];
  const subtotal = cartState.total;
  const shippingCost = subtotal >= 50 && shippingMethod === 'reunion-standard' ? 0 : selectedShipping.price;
  const tax = (subtotal + shippingCost) * 0.085; // 8.5% TVA Réunion
  const total = subtotal + shippingCost + tax;

  useEffect(() => {
    if (cartState.items.length === 0) {
      router.push('/catalogue');
    }
  }, [cartState.items.length, router]);

  if (cartState.items.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen pt-16 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/catalogue" className="flex items-center text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux achats
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Checkout Form */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="font-oswald text-3xl font-bold mb-8">Finaliser la commande</h1>

              {/* Contact Information */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="bg-white text-black rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</span>
                    Contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Prénom</Label>
                      <Input id="firstName" placeholder="Votre prénom" className="bg-gray-800 border-gray-700" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Nom</Label>
                      <Input id="lastName" placeholder="Votre nom" className="bg-gray-800 border-gray-700" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="votre@email.com" className="bg-gray-800 border-gray-700" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Téléphone</Label>
                    <Input id="phone" placeholder="+262 6XX XX XX XX" className="bg-gray-800 border-gray-700" />
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Address */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="bg-white text-black rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</span>
                    Adresse de livraison
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="address">Adresse</Label>
                    <Input id="address" placeholder="Numéro et nom de rue" className="bg-gray-800 border-gray-700" />
                  </div>
                  <div>
                    <Label htmlFor="address2">Complément d'adresse (optionnel)</Label>
                    <Input id="address2" placeholder="Appartement, étage, etc." className="bg-gray-800 border-gray-700" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">Ville</Label>
                      <Input id="city" placeholder="Saint-Denis" className="bg-gray-800 border-gray-700" />
                    </div>
                    <div>
                      <Label htmlFor="postalCode">Code postal</Label>
                      <Input id="postalCode" placeholder="97400" className="bg-gray-800 border-gray-700" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="country">Pays/Région</Label>
                    <Select>
                      <SelectTrigger className="bg-gray-800 border-gray-700">
                        <SelectValue placeholder="Sélectionner un pays" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="re">La Réunion</SelectItem>
                        <SelectItem value="fr">France métropolitaine</SelectItem>
                        <SelectItem value="other">Autre pays</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Method */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Truck className="h-5 w-5" />
                    <span className="bg-white text-black rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</span>
                    Méthode de livraison
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {Object.entries(shippingRates).map(([key, method]) => (
                    <label
                      key={key}
                      className={`flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        shippingMethod === key 
                          ? 'border-white bg-gray-800' 
                          : 'border-gray-700 hover:border-gray-600'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          value={key}
                          checked={shippingMethod === key}
                          onChange={(e) => setShippingMethod(e.target.value)}
                          className="w-4 h-4"
                        />
                        <div>
                          <p className="font-medium">{method.name}</p>
                          <p className="text-sm text-gray-400">{method.days}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">
                          {method.price === 0 ? 'Gratuit' : `${method.price.toFixed(2)}€`}
                        </p>
                      </div>
                    </label>
                  ))}
                  {subtotal >= 50 && shippingMethod === 'reunion-standard' && (
                    <Badge className="bg-green-600 text-white">
                      Livraison gratuite appliquée !
                    </Badge>
                  )}
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="h-5 w-5" />
                    <span className="bg-white text-black rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">4</span>
                    Paiement
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-4 border-2 border-white bg-gray-800 rounded-lg">
                      <input
                        type="radio"
                        name="payment"
                        value="stripe"
                        checked={paymentMethod === 'stripe'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-4 h-4"
                      />
                      <CreditCard className="h-5 w-5" />
                      <div>
                        <p className="font-medium">Carte bancaire</p>
                        <p className="text-sm text-gray-400">Visa, Mastercard, Apple Pay, Google Pay</p>
                      </div>
                    </label>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Lock className="h-4 w-4" />
                    <span>Paiement sécurisé par Stripe • SSL • 3D Secure</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="bg-gray-900 border-gray-800 sticky top-20">
                <CardHeader>
                  <CardTitle>Récapitulatif de commande</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Items */}
                  <div className="space-y-4">
                    {cartState.items.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="w-16 h-16 flex-shrink-0 overflow-hidden rounded-md border border-gray-700">
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name}
                            width={64}
                            height={64}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{item.product.name}</h4>
                          <p className="text-xs text-gray-400">
                            {item.variant.size} • {item.variant.color}
                          </p>
                          <p className="text-xs text-gray-400">Qté: {item.quantity}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{(item.product.price * item.quantity).toFixed(2)}€</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator className="bg-gray-800" />

                  {/* Pricing */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Sous-total</span>
                      <span>{subtotal.toFixed(2)}€</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Livraison</span>
                      <span>{shippingCost === 0 ? 'Gratuit' : `${shippingCost.toFixed(2)}€`}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>TVA (8,5%)</span>
                      <span>{tax.toFixed(2)}€</span>
                    </div>
                    
                    <Separator className="bg-gray-800" />
                    
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span>{total.toFixed(2)}€</span>
                    </div>
                  </div>

                  <Button size="lg" className="w-full btn-primary text-lg py-6">
                    <Lock className="mr-2 h-5 w-5" />
                    Payer maintenant
                  </Button>

                  <p className="text-xs text-gray-400 text-center">
                    En passant commande, j'accepte les{' '}
                    <Link href="/cgv" className="text-white hover:underline">
                      Conditions Générales de Vente
                    </Link>
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
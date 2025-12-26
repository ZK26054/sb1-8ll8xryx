'use client';

import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/components/providers/cart-provider';
import Link from 'next/link';
import Image from 'next/image';

export const MiniCart = () => {
  const { state, dispatch } = useCart();

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const removeItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const closeCart = () => {
    dispatch({ type: 'TOGGLE_CART' });
  };

  return (
    <Transition.Root show={state.isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={closeCart}>
        <Transition.Child
          as={Fragment}
          enter="ease-in-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in-out duration-300"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-75 transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-in-out duration-300"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-300"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <Dialog.Panel className="pointer-events-auto w-screen max-w-md">
                  <div className="flex h-full flex-col bg-black shadow-xl">
                    <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                      <div className="flex items-start justify-between">
                        <Dialog.Title className="text-lg font-medium text-white">
                          Panier ({state.itemCount})
                        </Dialog.Title>
                        <div className="ml-3 flex h-7 items-center">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={closeCart}
                          >
                            <X className="h-6 w-6" />
                          </Button>
                        </div>
                      </div>

                      <div className="mt-8">
                        {state.items.length === 0 ? (
                          <div className="text-center py-8">
                            <ShoppingBag className="mx-auto h-12 w-12 text-gray-400" />
                            <h3 className="mt-4 text-sm font-medium text-gray-400">Votre panier est vide</h3>
                            <p className="mt-1 text-sm text-gray-500">Commencez vos achats dès maintenant !</p>
                            <div className="mt-6">
                              <Link href="/catalogue" onClick={closeCart}>
                                <Button className="btn-primary">
                                  Découvrir nos produits
                                </Button>
                              </Link>
                            </div>
                          </div>
                        ) : (
                          <div className="flow-root">
                            <ul role="list" className="-my-6 divide-y divide-gray-800">
                              {state.items.map((item) => (
                                <li key={item.id} className="flex py-6">
                                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-700">
                                    <Image
                                      src={item.product.images[0]}
                                      alt={item.product.name}
                                      width={96}
                                      height={96}
                                      className="h-full w-full object-cover object-center"
                                    />
                                  </div>

                                  <div className="ml-4 flex flex-1 flex-col">
                                    <div>
                                      <div className="flex justify-between text-base font-medium text-white">
                                        <h3>
                                          <Link href={`/products/${item.productId}`}>
                                            {item.product.name}
                                          </Link>
                                        </h3>
                                        <p className="ml-4">{item.product.price}€</p>
                                      </div>
                                      <p className="mt-1 text-sm text-gray-400">
                                        {item.variant.size} • {item.variant.color}
                                      </p>
                                    </div>
                                    <div className="flex flex-1 items-end justify-between text-sm">
                                      <div className="flex items-center space-x-2">
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                          disabled={item.quantity <= 1}
                                        >
                                          <Minus className="h-3 w-3" />
                                        </Button>
                                        <span className="text-gray-300">{item.quantity}</span>
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        >
                                          <Plus className="h-3 w-3" />
                                        </Button>
                                      </div>

                                      <div className="flex">
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => removeItem(item.id)}
                                          className="text-red-400 hover:text-red-300"
                                        >
                                          Supprimer
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    {state.items.length > 0 && (
                      <div className="border-t border-gray-800 px-4 py-6 sm:px-6">
                        <div className="flex justify-between text-base font-medium text-white">
                          <p>Sous-total</p>
                          <p>{state.total.toFixed(2)}€</p>
                        </div>
                        <p className="mt-0.5 text-sm text-gray-400">Frais de livraison calculés à l'étape suivante.</p>
                        <div className="mt-6">
                          <Link href="/checkout" onClick={closeCart}>
                            <Button className="w-full btn-primary">
                              Passer la commande
                            </Button>
                          </Link>
                        </div>
                        <div className="mt-6 flex justify-center text-center text-sm text-gray-400">
                          <p>
                            ou{' '}
                            <Button
                              variant="link"
                              onClick={closeCart}
                              className="text-white hover:text-gray-300"
                            >
                              Continuer les achats
                              <span aria-hidden="true"> &rarr;</span>
                            </Button>
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
};
import { z } from 'zod';

// Product validation schemas
export const ProductSchema = z.object({
  name: z.string().min(1, 'Le nom est requis').max(100, 'Le nom est trop long'),
  description: z.string().min(10, 'La description doit faire au moins 10 caractères'),
  price: z.number().positive('Le prix doit être positif'),
  category: z.string().min(1, 'La catégorie est requise'),
  collection: z.string().optional(),
  images: z.array(z.string().url('URL d\'image invalide')).min(1, 'Au moins une image est requise'),
});

export const ProductVariantSchema = z.object({
  size: z.string().min(1, 'La taille est requise'),
  color: z.string().min(1, 'La couleur est requise'),
  colorCode: z.string().regex(/^#[0-9A-F]{6}$/i, 'Code couleur invalide'),
  stock: z.number().int().min(0, 'Le stock ne peut pas être négatif'),
  sku: z.string().min(1, 'Le SKU est requis'),
});

// Order validation schemas
export const AddressSchema = z.object({
  firstName: z.string().min(1, 'Le prénom est requis'),
  lastName: z.string().min(1, 'Le nom est requis'),
  email: z.string().email('Email invalide'),
  phone: z.string().min(10, 'Numéro de téléphone invalide'),
  line1: z.string().min(1, 'L\'adresse est requise'),
  line2: z.string().optional(),
  city: z.string().min(1, 'La ville est requise'),
  state: z.string().min(1, 'Le département est requis'),
  postalCode: z.string().min(5, 'Code postal invalide'),
  country: z.string().min(2, 'Le pays est requis'),
});

export const CheckoutSchema = z.object({
  shippingAddress: AddressSchema,
  billingAddress: AddressSchema,
  shippingMethod: z.string().min(1, 'Méthode de livraison requise'),
  paymentMethod: z.string().min(1, 'Méthode de paiement requise'),
});

// Admin validation schemas
export const AdminLoginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Le mot de passe doit faire au moins 6 caractères'),
});

export const PromoCodeSchema = z.object({
  code: z.string().min(3, 'Le code doit faire au moins 3 caractères').max(20, 'Le code est trop long'),
  description: z.string().optional(),
  discountType: z.enum(['percentage', 'fixed'], { required_error: 'Type de remise requis' }),
  discountValue: z.number().positive('La valeur de remise doit être positive'),
  minAmount: z.number().optional(),
  maxUses: z.number().int().positive().optional(),
  validFrom: z.date(),
  validTo: z.date(),
});

// Contact form validation
export const ContactSchema = z.object({
  name: z.string().min(1, 'Le nom est requis'),
  email: z.string().email('Email invalide'),
  subject: z.string().min(1, 'Le sujet est requis'),
  message: z.string().min(10, 'Le message doit faire au moins 10 caractères'),
});
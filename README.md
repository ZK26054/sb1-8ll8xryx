# SCPNCQ - Boutique E-commerce Streetwear

Une boutique e-commerce moderne et sécurisée pour la marque streetwear SCPNCQ de La Réunion.

## 🚀 Fonctionnalités

### Frontend
- **Design moderne** : Interface streetwear sombre et élégante
- **Catalogue interactif** : Filtres par taille, couleur, collection
- **Fiches produit** : Galerie d'images, variantes, stock en temps réel
- **Panier avancé** : Mini-cart, gestion des quantités
- **Checkout sécurisé** : Intégration Stripe Payment Intents
- **Responsive design** : Optimisé mobile, tablet, desktop
- **PWA** : Navigation hors-ligne basique

### Backend
- **Gestion des produits** : CRUD complet avec variantes
- **Système de commandes** : Statuts, tracking, historique
- **Gestion des stocks** : Mise à jour en temps réel
- **Multi-zones d'expédition** : Réunion, France, International
- **Codes promos** : Remises et promotions
- **Back-office admin** : Interface de gestion

### Conformité & Sécurité
- **Paiements sécurisés** : Stripe 3D Secure
- **RGPD** : Politique de confidentialité, cookies
- **TVA DOM-TOM** : Calculs automatiques
- **SSL/HTTPS** : Sécurité renforcée

## 🛠 Stack Technique

- **Framework** : Next.js 13+ (App Router)
- **UI** : React, TypeScript, Tailwind CSS
- **Components** : shadcn/ui, Framer Motion
- **Database** : PostgreSQL + Prisma ORM
- **Paiements** : Stripe Checkout
- **Auth** : NextAuth.js
- **Email** : NodeMailer
- **Déploiement** : Vercel

## 📦 Installation

### Prérequis
- Node.js 18+
- PostgreSQL
- Compte Stripe
- Compte Sentry (optionnel, pour le monitoring)

### Setup Local

1. **Cloner le repo**
```bash
git clone <repo-url>
cd scpncq-ecommerce
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configuration environnement**
```bash
cp .env.example .env.local
# Remplir toutes les variables d'environnement
```

4. **Configurer la base de données**
```bash
# Créer et migrer la DB
npm run db:migrate
npm run db:generate

# Seeder les données de demo
npm run seed
```

5. **Configuration Stripe**
- Créer un compte Stripe
- Récupérer les clés API (test)
- Les ajouter dans `.env.local`

6. **Lancer le serveur**
```bash
npm run dev
```

L'application sera disponible sur `http://localhost:3000`

## 🧪 Tests

```bash
# Tests unitaires
npm run test

# Tests E2E (nécessite que le serveur soit lancé)
npm run test:e2e
```

## 🔧 Configuration

### Base de Données
Configurer `DATABASE_URL` dans `.env.local` :
```
DATABASE_URL="postgresql://user:password@localhost:5432/scpncq_db"
```

### Stripe
Ajouter les clés Stripe :
```
STRIPE_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

### JWT
Générer une clé secrète sécurisée :
```
JWT_SECRET="your-very-secure-jwt-secret-key"
```

### Email
Configurer SMTP pour les notifications :
```
EMAIL_SERVER_HOST="smtp.gmail.com"
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER="your-email@gmail.com"
EMAIL_SERVER_PASSWORD="your-app-password"
```

### Monitoring (Optionnel)
Configurer Sentry pour le monitoring en production :
```
NEXT_PUBLIC_SENTRY_DSN="https://your-dsn@sentry.io/project-id"
```

## 📊 Données Demo

Le projet inclut un seeder avec :
- 8 produits SCPNCQ avec variantes (tailles/couleurs)
- Collections : Essentials, Street Culture, Limited Edition
- Zones de livraison : Réunion, France, International
- Codes promos de test

```bash
npm run seed
```

## 🚀 Déploiement

### Prérequis de déploiement
1. Base de données PostgreSQL en production
2. Variables d'environnement configurées
3. Webhooks Stripe configurés
4. Compte email SMTP configuré

### Vercel (Recommandé)
1. Connecter le repo à Vercel
2. Configurer les variables d'environnement
3. Configurer les webhooks Stripe vers votre domaine
4. Déployer

### Variables d'environnement Vercel
Toutes les variables de `.env.example` doivent être configurées :
- `DATABASE_URL` (PostgreSQL production)
- `STRIPE_SECRET_KEY` & `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `JWT_SECRET`
- Variables email (SMTP)
- `NEXT_PUBLIC_SENTRY_DSN` (optionnel)

### Configuration Stripe Webhooks
URL du webhook : `https://votre-domaine.com/api/stripe/webhook`

Événements à écouter :
- `payment_intent.succeeded`
- `payment_intent.payment_failed`

## 📧 Configuration Email

Le système d'email transactionnel envoie automatiquement :
- Confirmation de commande après paiement réussi
- Notification d'expédition avec numéro de suivi

Templates HTML responsive inclus.

## 🔐 Sécurité & Conformité

### RGPD
- Politique de confidentialité complète
- Gestion des cookies avec consentement
- Droit à l'effacement des données

### Sécurité
- Headers de sécurité configurés
- Authentification JWT sécurisée
- Validation des données avec Zod
- Protection CSRF
- Webhooks Stripe sécurisés

## 📈 Monitoring

### Sentry (Production)
- Tracking des erreurs automatique
- Monitoring des performances
- Logs des commandes et webhooks

### Logs

```bash
# Voir les logs en développement
npm run dev

# En production, utiliser Vercel Analytics ou Sentry
```

## 🚀 Déploiement

### Vercel (Recommandé)
1. Connecter le repo à Vercel
2. Configurer les variables d'environnement
3. Déployer automatiquement

### Variables d'environnement Vercel
- `DATABASE_URL`
- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `NEXTAUTH_SECRET`
- Toutes les variables email

## 🎨 Design System

### Couleurs
- **Primary** : Noir (#000000)
- **Secondary** : Blanc (#FFFFFF) 
- **Accent** : Gris (#808080)
- **Background** : Noir (#000000)

### Typographie
- **Headlines** : Oswald (Bold)
- **Body** : Inter (Regular/Medium)

### Composants
Utilisation de shadcn/ui pour la cohérence :
- Buttons, Cards, Inputs
- Modals, Dropdowns, Tabs
- Responsive breakpoints

## 📱 PWA

Service Worker inclus pour :
- Cache des assets statiques
- Navigation hors-ligne basique
- Manifest pour installation

## 🔐 Admin Panel

Accès via `/admin` (nécessite authentification admin) :
- Gestion des produits et collections
- Suivi des commandes et stocks
- Analytics de vente
- Gestion des codes promos

## 📧 Email Templates

Templates inclus pour :
- Confirmation de commande
- Expédition avec tracking
- Panier abandonné
- Newsletter

## 🌍 Multi-zones Expédition

Zones configurées :
- **Réunion** : Gratuit dès 50€, 2-3j
- **France** : 8,90€ (gratuit dès 75€), 3-5j
- **International** : Selon destination, 7-14j

## 📈 Analytics & SEO

- **SEO optimisé** : Meta tags, sitemap, structured data
- **Core Web Vitals** : Performance optimisée
- **Analytics** : Ready pour Google Analytics
- **Social Media** : Open Graph, Twitter Cards

## 🤝 Contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit (`git commit -m 'Ajouter nouvelle fonctionnalité'`)
4. Push (`git push origin feature/nouvelle-fonctionnalite`)
5. Créer une Pull Request

## 📄 Licence

Tous droits réservés - SCPNCQ 2024

## 📞 Support

Pour toute question :
- Email : tech@scpncq.re
- Instagram : [@scpncq](https://www.instagram.com/scpncq/)

## 🔄 Scripts NPM

- `npm run dev` - Serveur de développement
- `npm run build` - Build de production
- `npm run start` - Serveur de production
- `npm run lint` - Linting du code
- `npm run test` - Tests unitaires
- `npm run test:e2e` - Tests end-to-end
- `npm run db:migrate` - Migrations Prisma
- `npm run db:generate` - Génération du client Prisma
- `npm run db:seed` - Seeding de la base de données
- `npm run db:studio` - Interface Prisma Studio

---

**SCPNCQ - Si c'est pas nous c'est qui ?** 🏝️🔥
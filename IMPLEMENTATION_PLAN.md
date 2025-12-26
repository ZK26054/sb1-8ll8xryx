# Plan d'Implémentation - Système de Compte Client & Paiement
## Site E-commerce SCPNCQ

**Date:** 10 Octobre 2025
**Contact Admin:** scpncq054@gmail.com
**Infrastructure:** Supabase (Base de données + Auth) + Stripe (Paiement)

---

## 📋 RÉSUMÉ EXÉCUTIF

### Infrastructure Existante Détectée
✅ **Supabase configuré** - Base de données PostgreSQL + Authentication
✅ **Stripe partiellement configuré** - Besoin clés de production
✅ **Système d'email** - Nodemailer configuré
✅ **Types TypeScript** - Structure de données définie
⚠️ **Pas de routes API** - À créer entièrement
⚠️ **Pas d'auth UI** - À implémenter

### Timeline Globale Estimée
**Durée totale: 4-5 semaines** (160-200 heures de développement)

---

## 🎯 PHASE 1: SYSTÈME D'AUTHENTIFICATION (Semaine 1-2)
**Durée estimée: 2 semaines (80h)**

### 1.1 Configuration Supabase Auth (2-3 jours)

#### A. Schéma Base de Données
```sql
-- Profiles table (extends Supabase auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  first_name TEXT,
  last_name TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Addresses table
CREATE TABLE public.addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  type TEXT CHECK (type IN ('shipping', 'billing')),
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  line1 TEXT NOT NULL,
  line2 TEXT,
  city TEXT NOT NULL,
  postal_code TEXT NOT NULL,
  country TEXT NOT NULL,
  phone TEXT,
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Orders table
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id),
  order_number TEXT UNIQUE NOT NULL,
  status TEXT CHECK (status IN ('pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled')) DEFAULT 'pending',
  total DECIMAL(10, 2) NOT NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  shipping_cost DECIMAL(10, 2) DEFAULT 0,
  tax DECIMAL(10, 2) DEFAULT 0,
  currency TEXT DEFAULT 'EUR',
  email TEXT NOT NULL,
  shipping_address JSONB NOT NULL,
  billing_address JSONB,
  stripe_payment_intent_id TEXT,
  tracking_number TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Order Items table
CREATE TABLE public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL,
  variant_id TEXT NOT NULL,
  product_name TEXT NOT NULL,
  variant_size TEXT NOT NULL,
  variant_color TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price DECIMAL(10, 2) NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can view own addresses"
  ON public.addresses FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own addresses"
  ON public.addresses FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own addresses"
  ON public.addresses FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own addresses"
  ON public.addresses FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own orders"
  ON public.orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own order items"
  ON public.order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

-- Indexes for performance
CREATE INDEX idx_addresses_user_id ON public.addresses(user_id);
CREATE INDEX idx_orders_user_id ON public.orders(user_id);
CREATE INDEX idx_orders_order_number ON public.orders(order_number);
CREATE INDEX idx_orders_status ON public.orders(status);
CREATE INDEX idx_order_items_order_id ON public.order_items(order_id);
```

#### B. Configuration Supabase Auth Email
- Activer l'authentification par email/password
- Configurer les templates d'email :
  - Email de confirmation
  - Email de réinitialisation de mot de passe
  - Email de bienvenue
- URL de redirection: `https://votredomaine.com/auth/callback`

#### C. Variables d'environnement
```env
# Supabase (déjà configuré)
NEXT_PUBLIC_SUPABASE_URL=https://icbrqnhmjiacbfgoypyc.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Supabase Service Role (pour backend)
SUPABASE_SERVICE_ROLE_KEY=votre_service_role_key

# Stripe (à configurer)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Email (à configurer)
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=scpncq054@gmail.com
EMAIL_SERVER_PASSWORD=votre_app_password_gmail
EMAIL_FROM=SCPNCQ <scpncq054@gmail.com>

# App
NEXT_PUBLIC_APP_URL=https://votredomaine.com
```

**⏱️ Temps estimé: 2-3 jours**

---

### 1.2 Pages d'Authentification (3-4 jours)

#### Composants à créer:

**A. `/app/auth/login/page.tsx`**
- Formulaire email + mot de passe
- Validation Zod
- Messages d'erreur clairs
- Lien "Mot de passe oublié"
- Lien vers inscription
- Redirection après login réussi

**B. `/app/auth/register/page.tsx`**
- Formulaire : email, password, confirmPassword, firstName, lastName
- Validation force du mot de passe (min 8 caractères, majuscule, chiffre)
- Acceptation CGV/RGPD
- Création automatique du profil après inscription
- Email de bienvenue automatique

**C. `/app/auth/forgot-password/page.tsx`**
- Formulaire email simple
- Envoi email de réinitialisation via Supabase
- Message de confirmation

**D. `/app/auth/reset-password/page.tsx`**
- Formulaire nouveau mot de passe + confirmation
- Validation token depuis URL
- Redirection vers login après succès

**E. `/app/auth/callback/page.tsx`**
- Handler pour les redirections Supabase
- Gestion des tokens
- Redirection appropriée

**F. Middleware d'authentification**
```typescript
// middleware.ts
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req, res })

  const {
    data: { session },
  } = await supabase.auth.getSession()

  // Protéger les routes /account/*
  if (req.nextUrl.pathname.startsWith('/account') && !session) {
    return NextResponse.redirect(new URL('/auth/login', req.url))
  }

  return res
}

export const config = {
  matcher: ['/account/:path*', '/checkout/confirm']
}
```

**⏱️ Temps estimé: 3-4 jours**

---

### 1.3 Contexte Utilisateur & Hooks (2 jours)

```typescript
// lib/auth-context.tsx
'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { User } from '@supabase/supabase-js';

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, data: any) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateProfile: (data: Partial<Profile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClientComponentClient();

  // Implementation...
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

**⏱️ Temps estimé: 2 jours**

---

## 💳 PHASE 2: SYSTÈME DE PAIEMENT (Semaine 2-3)
**Durée estimée: 1.5 semaines (60h)**

### 2.1 Configuration Stripe (2-3 jours)

#### A. Stripe Dashboard Setup
1. Créer compte Stripe Production
2. Activer les méthodes de paiement :
   - Cartes bancaires (Visa, Mastercard, Amex)
   - Apple Pay / Google Pay
   - PayPal (via Stripe)
3. Configurer webhook endpoint
4. Récupérer les clés API

#### B. API Routes pour Checkout

**`/app/api/checkout/create-payment-intent/route.ts`**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  try {
    const supabase = createRouteHandlerClient({ cookies });
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { amount, cartItems, shippingAddress } = await request.json();

    // Créer PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'eur',
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        userId: session.user.id,
        items: JSON.stringify(cartItems),
      },
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Payment intent creation failed' },
      { status: 500 }
    );
  }
}
```

**`/app/api/webhooks/stripe/route.ts`**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { createClient } from '@supabase/supabase-js';
import { sendOrderConfirmation } from '@/lib/email';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature')!;

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    return NextResponse.json({ error: 'Webhook signature verification failed' }, { status: 400 });
  }

  // Handle events
  switch (event.type) {
    case 'payment_intent.succeeded':
      // Créer la commande dans Supabase
      // Envoyer email de confirmation
      break;
    case 'payment_intent.payment_failed':
      // Notifier l'échec
      break;
  }

  return NextResponse.json({ received: true });
}
```

**⏱️ Temps estimé: 2-3 jours**

---

### 2.2 Page Checkout (3-4 jours)

**`/app/checkout/page.tsx`**

Étapes du checkout:
1. **Révision du panier** - Afficher tous les articles
2. **Informations de livraison** - Formulaire adresse
3. **Méthode de paiement** - Stripe Elements
4. **Confirmation** - Récapitulatif final

Composants nécessaires:
```
/components/checkout/
  ├── CheckoutSteps.tsx       (Navigation entre étapes)
  ├── CartSummary.tsx         (Résumé panier)
  ├── ShippingForm.tsx        (Formulaire livraison)
  ├── PaymentForm.tsx         (Stripe Elements)
  └── OrderConfirmation.tsx   (Page de confirmation)
```

**Fonctionnalités clés:**
- Validation à chaque étape
- Sauvegarde de la progression
- Gestion des erreurs de paiement
- Affichage du statut de traitement
- Redirection vers page de confirmation

**⏱️ Temps estimé: 3-4 jours**

---

### 2.3 Sécurité Paiement (1 jour)

#### Checklist Sécurité:
- ✅ HTTPS obligatoire (SSL/TLS)
- ✅ PCI DSS compliance via Stripe (données carte jamais stockées)
- ✅ 3D Secure (SCA) activé automatiquement
- ✅ Validation côté serveur de tous les montants
- ✅ Rate limiting sur API routes
- ✅ CSRF protection
- ✅ Logs des transactions
- ✅ Encryption des données sensibles en base

**⏱️ Temps estimé: 1 jour**

---

## 👤 PHASE 3: ESPACE CLIENT (Semaine 3-4)
**Durée estimée: 1.5 semaines (60h)**

### 3.1 Dashboard Compte (2-3 jours)

**`/app/account/page.tsx`** - Vue d'ensemble
- Informations personnelles (aperçu)
- Commandes récentes (3 dernières)
- Adresses enregistrées (aperçu)
- Navigation vers sous-pages

**Architecture:**
```
/app/account/
  ├── layout.tsx              (Navigation sidebar)
  ├── page.tsx                (Dashboard)
  ├── profile/page.tsx        (Profil)
  ├── addresses/page.tsx      (Adresses)
  ├── orders/page.tsx         (Historique)
  └── orders/[id]/page.tsx    (Détail commande)
```

**⏱️ Temps estimé: 2-3 jours**

---

### 3.2 Gestion du Profil (2 jours)

**`/app/account/profile/page.tsx`**

Sections:
1. **Informations personnelles**
   - Prénom, Nom
   - Email (non modifiable, lien vers change email)
   - Téléphone
   - Bouton "Enregistrer"

2. **Sécurité**
   - Changer mot de passe
   - Sessions actives (optionnel)
   - 2FA (optionnel, phase ultérieure)

3. **Préférences**
   - Newsletter (opt-in/opt-out)
   - Notifications email
   - Langue (si multilingue)

4. **RGPD**
   - Télécharger mes données
   - Supprimer mon compte
   - Consentements

**API Routes:**
```typescript
// /app/api/profile/update/route.ts
// /app/api/profile/delete/route.ts
// /app/api/profile/export/route.ts
```

**⏱️ Temps estimé: 2 jours**

---

### 3.3 Gestion des Adresses (2 jours)

**`/app/account/addresses/page.tsx`**

Fonctionnalités:
- Liste de toutes les adresses
- Ajouter nouvelle adresse
- Modifier adresse existante
- Supprimer adresse
- Définir adresse par défaut
- Types: Livraison / Facturation

Composants:
```tsx
<AddressCard
  address={address}
  onEdit={handleEdit}
  onDelete={handleDelete}
  onSetDefault={handleSetDefault}
/>

<AddressForm
  mode="create" | "edit"
  initialData={address}
  onSubmit={handleSubmit}
/>
```

**⏱️ Temps estimé: 2 jours**

---

### 3.4 Historique Commandes (2-3 jours)

**`/app/account/orders/page.tsx`** - Liste

Affichage:
- Tableau/Liste des commandes
- Filtres: Statut, Date, Montant
- Pagination
- Recherche par numéro
- Export PDF/CSV (optionnel)

Colonnes:
- N° Commande
- Date
- Statut (badge coloré)
- Montant
- Actions (Voir détails)

**`/app/account/orders/[id]/page.tsx`** - Détail

Sections:
1. **En-tête**
   - N° commande, Date, Statut
   - Timeline de suivi

2. **Articles commandés**
   - Liste produits avec images
   - Quantités, Prix

3. **Adresse de livraison**

4. **Paiement**
   - Méthode utilisée
   - Montant total

5. **Suivi**
   - N° tracking (si disponible)
   - Lien vers transporteur

6. **Actions**
   - Télécharger facture (PDF)
   - Contacter le support
   - Retourner article (si applicable)

**⏱️ Temps estimé: 2-3 jours**

---

## 📧 PHASE 4: SYSTÈME EMAIL (Semaine 4)
**Durée estimée: 0.5 semaine (20h)**

### 4.1 Templates Email (2 jours)

**Templates à créer:**

1. **Email de bienvenue** (`welcome.tsx`)
   - Logo SCPNCQ
   - Message de bienvenue
   - Liens utiles (Catalogue, À propos)
   - Code promo premier achat (optionnel)

2. **Confirmation de commande** (`order-confirmation.tsx`)
   - Déjà partiellement créé
   - Améliorer design
   - Ajouter bouton "Voir ma commande"

3. **Commande expédiée** (`order-shipped.tsx`)
   - N° tracking cliquable
   - Date de livraison estimée
   - Instructions de réception

4. **Commande livrée** (`order-delivered.tsx`)
   - Demande d'avis (optionnel)
   - Lien vers produits similaires

5. **Réinitialisation mot de passe** (via Supabase)

6. **Confirmation email** (via Supabase)

**Système de templates React Email:**
```bash
npm install @react-email/components
```

**⏱️ Temps estimé: 2 jours**

---

### 4.2 Automatisation Emails (1 jour)

**Triggers:**
- Inscription → Email de bienvenue (immédiat)
- Commande payée → Confirmation (immédiat)
- Commande expédiée → Notification (quand tracking ajouté)
- Commande livrée → Demande avis (J+3 après livraison)

**Configuration:**
- Utiliser Gmail SMTP avec scpncq054@gmail.com
- Activer "App Password" dans Google Account
- Rate limiting: max 500 emails/jour (limite Gmail)

**⏱️ Temps estimé: 1 jour**

---

## 🔒 PHASE 5: SÉCURITÉ & RGPD (Semaine 4-5)
**Durée estimée: 0.5 semaine (20h)**

### 5.1 Conformité RGPD (2 jours)

#### A. Consentements
```typescript
// Tracking des consentements
interface UserConsent {
  marketing: boolean;
  analytics: boolean;
  necessary: boolean; // toujours true
  consentDate: Date;
  ipAddress: string;
}
```

#### B. Données personnelles
- **Droit d'accès** - Export JSON de toutes les données
- **Droit de rectification** - Modification profil
- **Droit à l'oubli** - Suppression compte + anonymisation commandes
- **Droit à la portabilité** - Export CSV/JSON

#### C. Pages légales
- `/app/privacy/page.tsx` - Déjà créée, compléter
- `/app/legal/page.tsx` - Déjà créée, compléter
- Ajouter `/app/cookies/page.tsx`
- Ajouter `/app/terms/page.tsx`

#### D. Cookie Consent Banner
```tsx
<CookieConsent
  onAccept={handleAccept}
  onDecline={handleDecline}
  categories={['necessary', 'analytics', 'marketing']}
/>
```

**⏱️ Temps estimé: 2 jours**

---

### 5.2 Sécurité Avancée (1 jour)

#### Checklist:
- ✅ Hashage bcrypt pour mots de passe (géré par Supabase)
- ✅ Sessions sécurisées (JWT via Supabase)
- ✅ Rate limiting API routes
- ✅ CORS configuré correctement
- ✅ Input sanitization (XSS prevention)
- ✅ SQL injection protection (RLS + Prepared statements)
- ✅ CSRF tokens
- ✅ Helmet.js pour headers sécurité
- ✅ Logs d'audit (connexions, modifications)

**Outils:**
```bash
npm install helmet express-rate-limit express-validator
```

**⏱️ Temps estimé: 1 jour**

---

## 🧪 PHASE 6: TESTS & DOCUMENTATION (Semaine 5)
**Durée estimée: 1 semaine (40h)**

### 6.1 Tests (3-4 jours)

#### A. Tests Unitaires (Composants)
```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest
```

Tests à créer:
- Formulaires d'authentification
- Validation inputs
- Hooks personnalisés
- Composants checkout

#### B. Tests d'Intégration (API Routes)
- Création de compte
- Login/Logout
- Création commande
- Traitement paiement

#### C. Tests E2E (Playwright)
```bash
npm install --save-dev @playwright/test
```

Scénarios:
1. Inscription → Login → Achat → Paiement → Confirmation
2. Login → Voir commandes → Détail commande
3. Login → Modifier profil → Ajouter adresse
4. Mot de passe oublié → Réinitialisation

#### D. Tests Manuels

**Checklist de test:**
```markdown
## Authentification
- [ ] Inscription avec email valide
- [ ] Inscription avec email invalide (erreur affichée)
- [ ] Login avec credentials corrects
- [ ] Login avec credentials incorrects (erreur)
- [ ] Logout fonctionnel
- [ ] Mot de passe oublié - Email reçu
- [ ] Réinitialisation mot de passe - Nouveau MDP fonctionne
- [ ] Session persiste après refresh page
- [ ] Redirection vers page protégée après login

## Profil
- [ ] Affichage des informations
- [ ] Modification prénom/nom/téléphone
- [ ] Changement mot de passe
- [ ] Opt-in/out newsletter

## Adresses
- [ ] Ajout nouvelle adresse
- [ ] Modification adresse existante
- [ ] Suppression adresse
- [ ] Définir adresse par défaut
- [ ] Validation formulaire (champs requis)

## Commandes
- [ ] Liste des commandes affichée
- [ ] Filtres fonctionnels
- [ ] Pagination fonctionne
- [ ] Détail commande complet
- [ ] Statut affiché correctement
- [ ] Tracking visible si disponible

## Paiement
- [ ] Carte bancaire - Paiement réussi
- [ ] Carte bancaire - Paiement refusé (message clair)
- [ ] Apple Pay fonctionne (si disponible)
- [ ] Google Pay fonctionne (si disponible)
- [ ] 3D Secure déclenché (cartes test)
- [ ] Montants corrects affichés
- [ ] Commande créée après paiement réussi
- [ ] Email confirmation reçu
- [ ] Pas de charge si paiement échoue

## Emails
- [ ] Email bienvenue après inscription
- [ ] Email confirmation commande après paiement
- [ ] Email expédition avec tracking
- [ ] Email mot de passe oublié
- [ ] Format HTML correct (tous clients mail)
- [ ] Liens cliquables

## Sécurité
- [ ] Routes protégées inaccessibles sans auth
- [ ] RLS fonctionne (pas d'accès données autres users)
- [ ] HTTPS forcé en production
- [ ] Pas de données sensibles exposées
- [ ] Rate limiting actif
- [ ] CORS configuré correctement

## RGPD
- [ ] Cookie banner affiché première visite
- [ ] Consentements enregistrés
- [ ] Export données fonctionne
- [ ] Suppression compte possible
- [ ] Pages légales accessibles

## Responsive
- [ ] Mobile (375px) - Toutes pages OK
- [ ] Tablet (768px) - Toutes pages OK
- [ ] Desktop (1920px) - Toutes pages OK
- [ ] Navigation mobile fonctionnelle
- [ ] Formulaires utilisables sur mobile
```

**⏱️ Temps estimé: 3-4 jours**

---

### 6.2 Documentation (2-3 jours)

#### A. Documentation Utilisateur
```
/docs/user/
  ├── getting-started.md      (Créer un compte)
  ├── making-purchase.md      (Effectuer un achat)
  ├── managing-account.md     (Gérer son compte)
  └── faq.md                  (Questions fréquentes)
```

#### B. Documentation Admin
```
/docs/admin/
  ├── setup.md                (Installation & Configuration)
  ├── stripe-setup.md         (Configuration Stripe)
  ├── email-setup.md          (Configuration emails)
  ├── database.md             (Schéma & migrations)
  ├── deployment.md           (Déploiement production)
  └── maintenance.md          (Tâches maintenance)
```

#### C. Documentation Développeur
```
/docs/developer/
  ├── architecture.md         (Architecture système)
  ├── api-reference.md        (Documentation API)
  ├── components.md           (Composants réutilisables)
  └── contributing.md         (Guidelines contribution)
```

**⏱️ Temps estimé: 2-3 jours**

---

## 🚀 DÉPLOIEMENT & GO-LIVE

### Étapes Pré-Production

#### 1. Configuration Production (1 jour)
- ✅ Variables d'environnement production
- ✅ Clés Stripe production
- ✅ Configuration Supabase production
- ✅ DNS configuré
- ✅ SSL/TLS actif
- ✅ CDN activé (Vercel Edge)

#### 2. Tests Production (1 jour)
- ✅ Tests paiements réels (petit montant)
- ✅ Emails reçus correctement
- ✅ Performance acceptable (<3s load)
- ✅ Tous les liens fonctionnent
- ✅ Backup base de données configuré

#### 3. Monitoring (1 jour)
```bash
# Outils recommandés
- Vercel Analytics
- Sentry (error tracking)
- LogRocket (session replay)
- Stripe Dashboard (transactions)
- Supabase Dashboard (base de données)
```

---

## 📊 RÉSUMÉ TIMELINE

| Phase | Tâche | Durée | Semaine |
|-------|-------|-------|---------|
| **1** | Configuration Supabase Auth | 2-3 jours | 1 |
| **1** | Pages Authentification | 3-4 jours | 1-2 |
| **1** | Contexte & Hooks Auth | 2 jours | 2 |
| **2** | Configuration Stripe | 2-3 jours | 2 |
| **2** | Page Checkout | 3-4 jours | 2-3 |
| **2** | Sécurité Paiement | 1 jour | 3 |
| **3** | Dashboard Compte | 2-3 jours | 3 |
| **3** | Gestion Profil | 2 jours | 3-4 |
| **3** | Gestion Adresses | 2 jours | 4 |
| **3** | Historique Commandes | 2-3 jours | 4 |
| **4** | Templates Email | 2 jours | 4 |
| **4** | Automatisation Emails | 1 jour | 4 |
| **5** | Conformité RGPD | 2 jours | 4-5 |
| **5** | Sécurité Avancée | 1 jour | 5 |
| **6** | Tests | 3-4 jours | 5 |
| **6** | Documentation | 2-3 jours | 5 |
| **7** | Déploiement | 3 jours | 5 |

**TOTAL: 4-5 semaines (160-200 heures)**

---

## 💰 ESTIMATION COÛTS

### Services Tiers (Mensuel)

| Service | Plan | Coût |
|---------|------|------|
| Supabase | Pro | 25€/mois |
| Stripe | Pay-as-you-go | 1.4% + 0.25€ par transaction |
| Vercel | Pro | 20€/mois |
| Email (Gmail) | Gratuit | 0€ (limite 500/jour) |
| Domaine | Annuel | ~15€/an |
| SSL | Inclus Vercel | 0€ |

**Coût mensuel estimé: ~45€ + frais Stripe**

---

## 🔐 CHECKLIST SÉCURITÉ FINALE

### Avant Go-Live

**Infrastructure:**
- [ ] HTTPS forcé partout
- [ ] Headers sécurité configurés (Helmet)
- [ ] CORS restrictif
- [ ] Rate limiting actif
- [ ] Firewall configuré

**Authentification:**
- [ ] Mots de passe hashés (bcrypt via Supabase)
- [ ] Sessions sécurisées (HttpOnly cookies)
- [ ] 2FA disponible (optionnel)
- [ ] Logout sur tous les devices possible
- [ ] Protection brute force (rate limit login)

**Base de données:**
- [ ] RLS activé sur toutes les tables
- [ ] Policies testées
- [ ] Backups automatiques activés
- [ ] Encryption at rest active
- [ ] Indexes optimisés

**Paiement:**
- [ ] Clés Stripe production (pas test)
- [ ] Webhook secret configuré
- [ ] 3D Secure activé
- [ ] Logs transactions activés
- [ ] Aucune donnée carte stockée

**RGPD:**
- [ ] Cookie consent fonctionnel
- [ ] Politique confidentialité à jour
- [ ] CGV/CGU disponibles
- [ ] Droit à l'oubli implémenté
- [ ] Export données possible

**Monitoring:**
- [ ] Logs erreurs (Sentry)
- [ ] Analytics (Vercel)
- [ ] Uptime monitoring
- [ ] Alertes configurées
- [ ] Dashboard admin créé

---

## 📞 SUPPORT & MAINTENANCE

### Post-Launch

**Support Email:** scpncq054@gmail.com

**Tâches Récurrentes:**
- Vérifier transactions Stripe (quotidien)
- Surveiller logs erreurs (quotidien)
- Backup base de données (automatique)
- Mises à jour sécurité (hebdomadaire)
- Rapports analytiques (mensuel)

**SLA Recommandé:**
- Bugs critiques: <4h
- Bugs majeurs: <24h
- Bugs mineurs: <1 semaine
- Nouvelles fonctionnalités: selon roadmap

---

## ✅ CRITÈRES DE SUCCÈS

### Métriques Clés

**Fonctionnelles:**
- ✅ Taux inscription >80% (visiteurs qui tentent)
- ✅ Taux paiement réussi >95%
- ✅ Temps checkout <3 minutes
- ✅ 0 erreur critique

**Performance:**
- ✅ Page load <3 secondes
- ✅ Time to Interactive <5 secondes
- ✅ Uptime >99.9%

**Sécurité:**
- ✅ 0 faille de sécurité
- ✅ Score sécurité A+ (SSL Labs)
- ✅ Conformité RGPD 100%

---

## 🎯 PROCHAINES ÉTAPES

### Après Validation du Plan

1. **Semaine 1:** Démarrer Phase 1 (Auth)
2. **Point hebdo:** Validation avancement
3. **Demo mi-parcours:** Fin Semaine 2-3
4. **Tests UAT:** Semaine 4-5
5. **Go-Live:** Fin Semaine 5

### Questions à Clarifier

1. Avez-vous déjà un compte Stripe ?
2. Accès admin à scpncq054@gmail.com pour App Password ?
3. Nom de domaine déjà acheté ?
4. Préférence hébergement (Vercel recommandé) ?
5. Budget marketing pour lancement ?

---

**Document préparé le 10 Octobre 2025**
**Contact:** scpncq054@gmail.com
**Version:** 1.0

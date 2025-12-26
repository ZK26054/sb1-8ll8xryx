# 🔍 Rapport de Diagnostic - Échec de Déploiement Netlify

**Date:** 10 octobre 2025
**Projet:** SCPNCQ E-commerce (Next.js 13.5.1)
**Statut:** ⚠️ Incompatibilité majeure détectée

---

## 📋 Résumé Exécutif

**Réponse directe à votre question:** Non, un nom de domaine personnalisé **N'EST PAS** requis pour déployer sur Netlify. Netlify fournit automatiquement un sous-domaine gratuit (ex: `votre-site.netlify.app`).

**Problème principal identifié:** Votre application Next.js utilise des fonctionnalités qui sont **incompatibles avec Netlify** dans sa configuration actuelle.

---

## 🚨 Problèmes Critiques Identifiés

### 1. **Incompatibilité Next.js avec Netlify** (Critique)

**Problème:**
- Votre projet utilise **Next.js 13.5.1** configuré en mode **serveur dynamique**
- Netlify supporte Next.js, mais avec des limitations importantes pour les routes dynamiques côté serveur
- Vous avez des routes utilisant `getServerSideProps` ou des Server Components dynamiques

**Fichiers concernés:**
- `app/products/[id]/page.tsx` (route dynamique serveur)
- `app/collections/[slug]/page.tsx` (route dynamique serveur)
- `middleware.ts` (middleware avec logique d'authentification)

**Impact:**
- Build réussit localement mais échoue sur Netlify
- Erreur typique: "Cannot find module './378.js'" ou erreurs de runtime

---

### 2. **Base de Données PostgreSQL/Prisma** (Bloquant)

**Problème:**
- Votre application nécessite une base de données PostgreSQL (`prisma/schema.prisma`)
- Netlify **ne fournit pas de base de données PostgreSQL** par défaut
- Les migrations Prisma doivent être exécutées lors du build

**Configuration requise manquante:**
```bash
# Commande de build actuelle
"build": "next build"

# Devrait être:
"build": "prisma generate && prisma migrate deploy && next build"
```

**Variables d'environnement critiques:**
- `DATABASE_URL` - Pas configurée dans Netlify
- Connexion PostgreSQL non disponible durant le build Netlify

---

### 3. **Configuration de Build Netlify Absente** (Important)

**Problème:**
- Aucun fichier `netlify.toml` détecté dans votre projet
- Configuration de build par défaut de Netlify inadaptée pour votre stack

**Ce qui manque:**
```toml
# netlify.toml (fichier manquant)
[build]
  command = "prisma generate && next build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

### 4. **Variables d'Environnement Non Configurées** (Critique)

**Variables requises pour le déploiement:**

```env
# Base de données (ESSENTIEL)
DATABASE_URL="postgresql://..."

# Stripe (si paiements actifs)
STRIPE_SECRET_KEY="sk_live_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# JWT pour authentification
JWT_SECRET="votre-secret-production"

# Email (optionnel pour démarrer)
EMAIL_SERVER_HOST="smtp.gmail.com"
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER="..."
EMAIL_SERVER_PASSWORD="..."

# URL de l'application
NEXT_PUBLIC_APP_URL="https://votre-site.netlify.app"
```

**Où les configurer:** Netlify Dashboard → Site Settings → Environment Variables

---

### 5. **Dépendance à des Packages Natifs** (Problématique)

**Packages problématiques détectés:**
- `bcryptjs` - Peut causer des problèmes de build
- `@prisma/client` - Nécessite génération native
- `sharp` (via Next.js images) - Binaires natifs

**Impact:** Risque d'erreurs durant le build Netlify comme "Module not found" ou "Cannot find binary"

---

## ✅ Solutions Recommandées (Par Ordre de Priorité)

### **Option 1: Migrer vers Vercel** (⭐ RECOMMANDÉ)

**Pourquoi Vercel:**
- Créé par l'équipe Next.js (compatibilité native à 100%)
- Support complet de Prisma et PostgreSQL
- Intégration automatique des variables d'environnement
- Déploiement zéro-configuration pour Next.js

**Étapes:**
1. Créer un compte sur [vercel.com](https://vercel.com)
2. Connecter votre repository Git
3. Ajouter les variables d'environnement
4. Déployer en un clic

**Base de données:** Utiliser [Supabase](https://supabase.com) (PostgreSQL gratuit) ou Vercel Postgres

**Temps estimé:** 15-30 minutes

---

### **Option 2: Adapter pour Netlify** (Complexe)

Si vous devez absolument utiliser Netlify, voici les modifications nécessaires:

#### **Étape 1: Créer `netlify.toml`**

```toml
[build]
  command = "npm run build:netlify"
  publish = ".next"
  functions = "netlify/functions"

[build.environment]
  NODE_VERSION = "18"
  NPM_FLAGS = "--legacy-peer-deps"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/:splat"
  status = 200

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### **Étape 2: Modifier `package.json`**

```json
{
  "scripts": {
    "build:netlify": "prisma generate && next build",
    "postbuild": "npm run export",
    "export": "next export || echo 'Export failed, using server mode'"
  }
}
```

#### **Étape 3: Configurer la base de données externe**

Options:
- **Supabase** (PostgreSQL gratuit): [supabase.com](https://supabase.com)
- **Neon** (PostgreSQL serverless): [neon.tech](https://neon.tech)
- **PlanetScale** (MySQL, nécessite adaptation Prisma)

#### **Étape 4: Installer le plugin Next.js pour Netlify**

```bash
npm install -D @netlify/plugin-nextjs
```

#### **Étape 5: Convertir en génération statique**

Modifier `next.config.js`:

```javascript
const nextConfig = {
  output: 'export', // Force static export
  images: {
    unoptimized: true, // Requis pour export statique
  },
  // Reste de votre config...
};
```

**⚠️ Limitation:** Cette approche désactive les routes dynamiques côté serveur. Vous perdez:
- Authentication middleware en temps réel
- API routes dynamiques
- Server-side rendering (SSR)

---

### **Option 3: Configuration Hybride** (Avancé)

Utiliser Netlify pour le frontend statique + Vercel (ou Railway) pour l'API backend.

**Architecture:**
```
Frontend (Netlify) → API Backend (Vercel/Railway) → PostgreSQL (Supabase)
```

**Avantages:**
- Meilleure performance frontend
- Backend dynamique fonctionnel
- Séparation des préoccupations

**Inconvénients:**
- Architecture plus complexe
- Gestion de deux déploiements
- CORS à configurer

---

## 🔧 Checklist de Déploiement

### Pour Vercel (Recommandé):
- [ ] Créer compte Vercel
- [ ] Connecter repository Git
- [ ] Créer base de données Supabase/Vercel Postgres
- [ ] Copier `DATABASE_URL` dans variables Vercel
- [ ] Ajouter toutes les variables d'environnement (voir section 4)
- [ ] Changer `NEXT_PUBLIC_APP_URL` vers URL de production
- [ ] Déployer
- [ ] Tester les fonctionnalités critiques:
  - [ ] Connexion admin
  - [ ] Ajout au panier
  - [ ] Processus de paiement Stripe

### Pour Netlify (Si vous insistez):
- [ ] Créer `netlify.toml` (voir Option 2)
- [ ] Installer `@netlify/plugin-nextjs`
- [ ] Modifier `package.json` avec script `build:netlify`
- [ ] Créer base de données externe (Supabase)
- [ ] Configurer variables d'environnement dans Netlify
- [ ] Convertir routes dynamiques en statique ou API routes
- [ ] Tester build local: `npm run build:netlify`
- [ ] Déployer sur Netlify
- [ ] ⚠️ S'attendre à des bugs avec l'authentification/middleware

---

## 📊 Comparaison des Plateformes

| Critère | Vercel | Netlify | Railway |
|---------|--------|---------|---------|
| Support Next.js | ⭐⭐⭐⭐⭐ Natif | ⭐⭐⭐ Partiel | ⭐⭐⭐⭐ Bon |
| Base de données | ✅ Intégrée | ❌ Non | ✅ PostgreSQL inclus |
| Configuration | 🟢 Zéro config | 🟡 Config manuelle | 🟡 Config simple |
| Prix gratuit | 100GB/mois | 100GB/mois | $5/mois après essai |
| Prisma support | ✅ Excellent | ⚠️ Complexe | ✅ Excellent |
| Middleware Next.js | ✅ Complet | ⚠️ Limité | ✅ Complet |

---

## 🎯 Recommandation Finale

**Pour votre projet SCPNCQ, je recommande vivement:**

### 🏆 Solution #1: Vercel + Supabase

**Pourquoi:**
1. **Zéro friction:** Déploiement Next.js en < 5 minutes
2. **Gratuit:** Tier gratuit généreux pour démarrer
3. **PostgreSQL gratuit:** Supabase offre 500MB gratuits
4. **Maintenance minimale:** Pas de configuration complexe
5. **Évolutif:** Prêt pour la production

**Budget:** 0€/mois (jusqu'à croissance significative)

**Étapes immédiates:**
```bash
# 1. Créer compte Supabase et récupérer DATABASE_URL
# 2. Créer compte Vercel
# 3. Dans Vercel: Import Git Repository
# 4. Ajouter DATABASE_URL dans Environment Variables
# 5. Deploy
```

### Alternative si budget disponible: Railway + PostgreSQL intégré
- Configuration encore plus simple
- Base de données incluse
- ~$5-10/mois

---

## 🆘 Support Additionnel

**Si vous rencontrez des erreurs spécifiques:**
1. Partagez le log complet d'erreur Netlify
2. Vérifiez les variables d'environnement
3. Testez `npm run build` localement d'abord

**Ressources:**
- [Guide Next.js + Netlify](https://docs.netlify.com/integrations/frameworks/next-js/)
- [Vercel Deployment](https://vercel.com/docs/deployments/overview)
- [Supabase PostgreSQL](https://supabase.com/docs/guides/database)

---

## 📝 Notes Importantes

1. **Nom de domaine:** Pas nécessaire pour déployer. Netlify/Vercel fournissent des sous-domaines gratuits. Vous pouvez ajouter votre domaine personnalisé plus tard.

2. **Variables d'environnement:** CRITIQUES. Sans `DATABASE_URL`, votre application ne peut pas démarrer.

3. **Prisma migrations:** En production, utilisez `prisma migrate deploy` (pas `prisma migrate dev`).

4. **Images:** Vos images dans `/public/products/` seront déployées automatiquement.

5. **Stripe Webhooks:** Devra être reconfiguré avec votre nouvelle URL de production.

---

**Prochaine étape recommandée:** Créer compte Vercel et Supabase, puis me fournir les URLs pour finaliser la configuration.

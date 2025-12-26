# 🚀 Guide de Déploiement sur Vercel

## 📋 Prérequis

Votre projet est maintenant **prêt pour le déploiement** sur Vercel avec Supabase comme base de données.

**Ce qui a été configuré:**
- ✅ Base de données Supabase PostgreSQL créée et migrée
- ✅ Schéma Prisma adapté pour utiliser des UUIDs
- ✅ Fichier `vercel.json` avec configuration optimale
- ✅ Variables d'environnement Supabase configurées
- ✅ Configuration Next.js optimisée pour Vercel

---

## 🎯 Étapes de Déploiement

### 1. Récupérer la Connection String Supabase

Votre base de données Supabase est déjà configurée. Vous avez besoin de récupérer la `DATABASE_URL` :

**Option A: Depuis le Dashboard Supabase**
1. Allez sur [supabase.com](https://supabase.com)
2. Ouvrez votre projet
3. Allez dans **Settings** → **Database**
4. Copiez la **Connection String** (format URI)
5. Remplacez `[YOUR-PASSWORD]` par votre mot de passe de base de données

**Format attendu:**
```
postgresql://postgres.bpzwxrdjrceyacxlogwn:[PASSWORD]@aws-0-eu-central-1.pooler.supabase.com:6543/postgres
```

---

### 2. Créer un Compte Vercel

1. Allez sur [vercel.com](https://vercel.com)
2. Cliquez sur **Sign Up**
3. Connectez-vous avec votre compte GitHub/GitLab/Bitbucket
4. Autorisez Vercel à accéder à vos repositories

---

### 3. Pousser votre Code sur Git (si pas déjà fait)

```bash
# Initialiser git (si nécessaire)
git init

# Ajouter tous les fichiers
git add .

# Créer le commit
git commit -m "Préparation pour déploiement Vercel"

# Créer un repository sur GitHub et pousser
git remote add origin https://github.com/votre-username/scpncq.git
git branch -M main
git push -u origin main
```

---

### 4. Importer le Projet sur Vercel

1. Dans le dashboard Vercel, cliquez sur **Add New** → **Project**
2. Sélectionnez votre repository Git (GitHub/GitLab/Bitbucket)
3. Cliquez sur **Import** à côté de votre projet SCPNCQ

---

### 5. Configurer les Variables d'Environnement

Dans la page de configuration du projet, ajoutez les variables suivantes :

#### **Variables Essentielles (Obligatoires)**

```env
NEXT_PUBLIC_SUPABASE_URL=https://bpzwxrdjrceyacxlogwn.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJwend4cmRqcmNleWFjeGxvZ3duIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAwNzcxOTgsImV4cCI6MjA3NTY1MzE5OH0.Mz5NTuZ_rZKWXNeXwTR8nwy26iUVjq0OrJQhecXWDr4
DATABASE_URL=postgresql://postgres.bpzwxrdjrceyacxlogwn:[VOTRE-MOT-DE-PASSE]@aws-0-eu-central-1.pooler.supabase.com:6543/postgres
NEXT_PUBLIC_APP_URL=https://votre-site.vercel.app
```

**⚠️ Important:** Remplacez `[VOTRE-MOT-DE-PASSE]` dans `DATABASE_URL` par votre vrai mot de passe Supabase.

#### **Variables Optionnelles (Stripe - si paiements actifs)**

```env
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

#### **Variables Optionnelles (Autres)**

```env
JWT_SECRET=votre-secret-jwt-production
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=votre-email@gmail.com
EMAIL_SERVER_PASSWORD=votre-app-password
EMAIL_FROM=noreply@scpncq.re
ADMIN_EMAIL=admin@scpncq.re
ADMIN_PASSWORD=votre-mot-de-passe-admin-securise
```

---

### 6. Configuration du Build

Vercel détectera automatiquement Next.js. Vérifiez que ces paramètres sont corrects :

- **Framework Preset:** Next.js
- **Build Command:** `prisma generate && next build` (défini dans vercel.json)
- **Output Directory:** `.next` (défini dans vercel.json)
- **Install Command:** `npm install`
- **Node Version:** 18.x

**Ces valeurs sont déjà configurées dans `vercel.json`, vous n'avez rien à modifier.**

---

### 7. Déployer

1. Cliquez sur **Deploy**
2. Attendez que le build se termine (2-5 minutes)
3. Une fois terminé, vous verrez votre URL de production

**Votre site sera disponible à:**
- `https://scpncq.vercel.app` (ou un nom similaire)
- Vous pouvez configurer un domaine personnalisé plus tard dans **Settings** → **Domains**

---

## 🔍 Vérification Post-Déploiement

### Tester les Fonctionnalités Critiques

1. **Page d'accueil** : `https://votre-site.vercel.app/`
2. **Catalogue** : `/catalogue`
3. **Page produit** : `/products/[un-id]`
4. **Collections** : `/collections/[un-slug]`
5. **Panier** : Ajouter un produit au panier
6. **Admin** : `/admin/login`

### Vérifier les Logs

Si vous rencontrez des erreurs :
1. Allez dans votre projet Vercel
2. Cliquez sur **Deployments**
3. Sélectionnez le déploiement actif
4. Consultez les **Function Logs** et **Build Logs**

---

## 🐛 Résolution des Problèmes Courants

### Erreur: "Cannot find module '@prisma/client'"

**Solution:**
```bash
# Localement, regénérez le client Prisma
npx prisma generate

# Puis commitez et re-déployez
git add .
git commit -m "Regenerate Prisma client"
git push
```

### Erreur: "Database connection failed"

**Cause:** `DATABASE_URL` incorrecte ou mot de passe manquant

**Solution:**
1. Allez dans **Settings** → **Environment Variables** sur Vercel
2. Vérifiez que `DATABASE_URL` contient le bon mot de passe
3. Format: `postgresql://postgres.xxx:[PASSWORD]@aws-0-eu-central-1.pooler.supabase.com:6543/postgres`
4. Cliquez sur **Redeploy** après modification

### Erreur: "Prisma schema not found"

**Solution:** Assurez-vous que le dossier `prisma/` est bien dans votre repository Git et non dans `.gitignore`.

### Erreur 500 sur les pages dynamiques

**Cause:** Variables d'environnement manquantes ou base de données non migrée

**Solution:**
1. Vérifiez que toutes les variables essentielles sont configurées
2. Vérifiez les logs Vercel pour identifier la variable manquante
3. Assurez-vous que les migrations Supabase ont bien été appliquées

---

## 🔐 Sécurité en Production

### Variables Stripe

⚠️ **Utilisez les clés LIVE en production, pas TEST**

```env
# Remplacez:
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Par:
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

### Webhook Stripe

Après le déploiement, configurez le webhook Stripe :

1. Allez dans [Dashboard Stripe](https://dashboard.stripe.com/webhooks)
2. Créez un nouveau endpoint
3. URL du webhook: `https://votre-site.vercel.app/api/webhooks/stripe`
4. Événements à écouter:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `charge.refunded`
5. Copiez le **Signing secret** et ajoutez-le comme `STRIPE_WEBHOOK_SECRET` dans Vercel

### JWT Secret

Générez un nouveau secret JWT sécurisé pour la production :

```bash
# Générer un secret aléatoire
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copiez le résultat et utilisez-le comme valeur pour `JWT_SECRET`.

---

## 📊 Monitoring et Performance

### Activer Analytics Vercel

1. Allez dans votre projet Vercel
2. Cliquez sur **Analytics** dans le menu
3. Activez **Web Analytics** (gratuit)
4. Vous aurez accès à :
   - Temps de chargement des pages
   - Core Web Vitals
   - Trafic en temps réel

### Logs en Temps Réel

Pour voir les logs en temps réel :

```bash
# Installer Vercel CLI
npm install -g vercel

# Se connecter
vercel login

# Voir les logs
vercel logs [votre-projet] --follow
```

---

## 🌐 Configurer un Domaine Personnalisé

### Ajouter votre domaine (ex: scpncq.re)

1. Dans Vercel, allez dans **Settings** → **Domains**
2. Cliquez sur **Add Domain**
3. Entrez votre domaine : `scpncq.re` et `www.scpncq.re`
4. Vercel vous donnera des instructions pour configurer les DNS

### Configuration DNS (exemple)

Ajoutez ces enregistrements chez votre registrar (ex: OVH, Gandi, Cloudflare) :

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**Temps de propagation:** 5 minutes à 48 heures

---

## 🚀 Déploiements Automatiques

Vercel déploie automatiquement à chaque push sur `main` :

```bash
# Faire des modifications
git add .
git commit -m "Nouvelle fonctionnalité"
git push

# Vercel détecte le push et déploie automatiquement
```

### Environnements de Preview

Chaque branche Git créée aura son propre environnement de preview :

```bash
git checkout -b feature/nouvelle-feature
git push origin feature/nouvelle-feature
```

Vercel créera automatiquement une URL de preview : `https://scpncq-git-feature-nouvelle-feature.vercel.app`

---

## 📈 Optimisations Recommandées

### 1. Activer la Compression d'Images

Déjà configuré dans `next.config.js` :
```javascript
images: {
  unoptimized: true, // Pour compatibilité
  formats: ['image/webp', 'image/avif'],
}
```

### 2. Edge Functions (Optionnel)

Pour améliorer la latence, vous pouvez utiliser les Edge Functions Vercel pour les API routes.

Créez `middleware.ts` (déjà présent) avec:
```typescript
export const config = {
  matcher: '/api/:path*',
}
```

### 3. Caching Stratégique

Ajoutez dans `next.config.js` :
```javascript
async headers() {
  return [
    {
      source: '/products/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      ],
    },
  ]
}
```

---

## 📞 Support et Ressources

### Documentation Officielle

- [Vercel Next.js Guide](https://vercel.com/docs/frameworks/nextjs)
- [Supabase Postgres](https://supabase.com/docs/guides/database)
- [Prisma avec Next.js](https://www.prisma.io/docs/guides/deployment/deployment-guides/deploying-to-vercel)

### Communauté

- [Vercel Discord](https://vercel.com/discord)
- [Supabase Discord](https://discord.supabase.com/)
- [Next.js Discord](https://nextjs.org/discord)

### Limites du Plan Gratuit Vercel

- **Bande passante:** 100 GB/mois
- **Builds:** 6000 minutes/mois
- **Serverless Functions:** 100 heures/mois
- **Membres d'équipe:** 1 (vous)

**Amplement suffisant pour démarrer et même pour un trafic modéré.**

---

## ✅ Checklist Finale

Avant de considérer le déploiement comme terminé :

- [ ] Site accessible via URL Vercel
- [ ] Page d'accueil charge correctement
- [ ] Catalogue de produits fonctionne
- [ ] Pages produits individuelles s'affichent
- [ ] Ajout au panier fonctionne
- [ ] Connexion admin fonctionne (`/admin/login`)
- [ ] Pas d'erreurs dans les logs Vercel
- [ ] Variables d'environnement toutes configurées
- [ ] Webhook Stripe configuré (si paiements actifs)
- [ ] Images s'affichent correctement
- [ ] Performance acceptable (< 3s First Contentful Paint)
- [ ] Test sur mobile
- [ ] Test de paiement Stripe en mode test
- [ ] Domaine personnalisé configuré (optionnel)

---

## 🎉 Félicitations !

Votre site SCPNCQ est maintenant déployé en production sur Vercel avec Supabase !

**URL de votre site:** `https://[votre-projet].vercel.app`

**Prochaines étapes recommandées:**
1. Tester toutes les fonctionnalités en production
2. Configurer le webhook Stripe
3. Ajouter un domaine personnalisé (ex: scpncq.re)
4. Activer Vercel Analytics
5. Configurer les clés Stripe LIVE (quand prêt pour production)

**Besoin d'aide ?** Consultez les logs Vercel ou contactez le support.

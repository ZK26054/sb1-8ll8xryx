# 🚀 CHECKLIST DE DÉPLOIEMENT RAPIDE - SCPNCQ

## ✅ VERDICT : DÉPLOYABLE IMMÉDIATEMENT
**Après avoir effectué les 3 ajustements critiques ci-dessous (< 2h de travail)**

---

## 🔴 ÉTAPE 1 : AJUSTEMENTS CRITIQUES (OBLIGATOIRE - 2h max)

### 1.1 Compléter les Mentions Légales (30 min)

**Fichier à modifier** : `app/legal/page.tsx`

**Lignes 29-35**, remplacer `[À compléter]` par vos vraies informations :

```tsx
<p className="text-gray-300">Forme juridique : [Votre forme : SARL/SAS/Auto-entrepreneur]</p>
<p className="text-gray-300">Capital social : [Montant] €</p>
<p className="text-gray-300">SIRET : [Vos 14 chiffres]</p>
<p className="text-gray-300">TVA intracommunautaire : [FRxx xxxxxxxxxxx]</p>
```

**Ligne 41**, ajouter :
```tsx
Le directeur de la publication est [Votre Nom],
en qualité de [Gérant/Président] de la société SCPNCQ.
```

---

### 1.2 Sécuriser JWT_SECRET (5 min)

**Fichier à modifier** : `lib/auth.ts`

**Ligne 5**, remplacer :
```typescript
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
```

Par :
```typescript
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error('❌ CRITICAL: JWT_SECRET environment variable is required');
}
```

---

### 1.3 Configurer les Variables d'Environnement (15 min)

**Dans Vercel Dashboard** :
Settings → Environment Variables → Ajouter :

#### Obligatoires

```bash
# Base de données
NEXT_PUBLIC_SUPABASE_URL=https://[votre-projet].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ... (trouvable dans Supabase)
DATABASE_URL=postgresql://... (trouvable dans Supabase)

# Sécurité
JWT_SECRET=[Générer avec: openssl rand -base64 64]
NEXT_PUBLIC_APP_URL=https://scpncq.re

# Stripe (si paiements activés)
STRIPE_SECRET_KEY=sk_live_... (Stripe Dashboard)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_... (après config webhook)
```

#### Optionnels (emails)

```bash
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=votre-email@gmail.com
EMAIL_SERVER_PASSWORD=votre-mot-de-passe-app
EMAIL_FROM=noreply@scpncq.re
```

---

## 🟠 ÉTAPE 2 : DÉPLOIEMENT SUR VERCEL (15 min)

### 2.1 Préparer le Projet

```bash
# 1. Installer les dépendances
npm install

# 2. Tester le build local
npm run build

# 3. Vérifier qu'il n'y a pas d'erreurs
```

### 2.2 Déployer sur Vercel

**Option A : Via CLI**
```bash
npm i -g vercel
vercel login
vercel --prod
```

**Option B : Via GitHub**
1. Push le code sur GitHub
2. Connecter le repo à Vercel
3. Vercel déploie automatiquement

### 2.3 Configurer la Base de Données

```bash
# Après le premier déploiement
npx prisma migrate deploy

# Optionnel : Seeder les données
npm run db:seed
```

---

## 🟢 ÉTAPE 3 : VÉRIFICATIONS POST-DÉPLOIEMENT (30 min)

### 3.1 Tests Fonctionnels

- [ ] Page d'accueil charge correctement
- [ ] Navigation catalogue fonctionne
- [ ] Fiche produit affiche les images
- [ ] Sélecteur de couleur change les images
- [ ] Panier s'ajoute et persiste
- [ ] Page checkout accessible
- [ ] Pages légales accessibles (privacy, legal, contact)
- [ ] Bannière cookies apparaît

### 3.2 Tests Sécurité

- [ ] HTTPS forcé (pas de HTTP)
- [ ] Headers de sécurité : https://securityheaders.com/?q=scpncq.re
- [ ] Admin login protégé : https://scpncq.re/admin
- [ ] Variables sensibles non exposées (inspecter source)

### 3.3 Tests Paiement (si Stripe configuré)

- [ ] Webhook Stripe configuré : `https://scpncq.re/api/webhooks/stripe`
- [ ] Paiement test réussi (carte test 4242 4242 4242 4242)
- [ ] Email de confirmation reçu
- [ ] Commande enregistrée en BDD

---

## 📋 CHECKLIST COMPLÈTE

### Avant Déploiement

- [x] ✅ Code build sans erreur
- [ ] ⚠️ Mentions légales complétées (Étape 1.1)
- [ ] ⚠️ JWT_SECRET sécurisé (Étape 1.2)
- [ ] ⚠️ Variables d'environnement configurées (Étape 1.3)
- [x] ✅ Images uploadées dans `/public/products/`
- [x] ✅ Configuration Vercel présente (`vercel.json`)

### Pendant Déploiement

- [ ] Déploiement Vercel réussi
- [ ] Migrations Prisma appliquées
- [ ] DNS configuré (si domaine custom)
- [ ] SSL actif (automatique avec Vercel)

### Après Déploiement

- [ ] Tests fonctionnels passés (Étape 3.1)
- [ ] Tests sécurité passés (Étape 3.2)
- [ ] Tests paiement passés (Étape 3.3)
- [ ] Monitoring configuré (Vercel Analytics)
- [ ] Backup BDD configuré (automatique Supabase)

---

## 🆘 EN CAS DE PROBLÈME

### Erreur : "JWT_SECRET must be defined"
**Solution** : Ajoutez `JWT_SECRET` dans Vercel → Settings → Environment Variables

### Erreur : "Prisma Client not generated"
**Solution** :
```bash
npx prisma generate
vercel --prod
```

### Erreur : Images ne chargent pas
**Solution** : Vérifiez que les fichiers sont dans `/public/products/` et commitez-les

### Erreur : CORS / API ne répond pas
**Solution** : Vérifiez `NEXT_PUBLIC_APP_URL` dans les variables d'environnement

### Stripe webhook ne fonctionne pas
**Solution** :
1. Stripe Dashboard → Webhooks
2. Ajouter endpoint : `https://scpncq.re/api/webhooks/stripe`
3. Sélectionner events : `payment_intent.*`, `checkout.session.*`
4. Copier `STRIPE_WEBHOOK_SECRET` dans Vercel

---

## 🎯 TEMPS ESTIMÉ TOTAL

| Étape | Durée |
|-------|-------|
| Ajustements critiques | 2h |
| Déploiement Vercel | 15 min |
| Vérifications | 30 min |
| **TOTAL** | **~3h** |

---

## ✨ APRÈS LE DÉPLOIEMENT

### Priorités Semaine 1

1. **Améliorer la CSP** (voir `AUDIT_SECURITE_RGPD_2025.md` section 2.1)
2. **Implémenter rate limiting** (voir section 2.3)
3. **Compléter RGPD** : bases légales et durées (voir section 1.3 et 1.4)

### Monitoring

- **Vercel Analytics** : Activé automatiquement
- **Supabase Logs** : Dashboard → Database → Logs
- **Erreurs** : Vercel → Deployment → View Function Logs

---

## 📞 RESSOURCES RAPIDES

- **Générer JWT_SECRET** : `openssl rand -base64 64`
- **Test sécurité** : https://securityheaders.com
- **Test SSL** : https://www.ssllabs.com/ssltest/
- **Vercel Docs** : https://vercel.com/docs
- **Supabase Docs** : https://supabase.com/docs

---

**Version** : 1.0
**Date** : 25 décembre 2025
**Projet** : SCPNCQ E-Commerce

✅ **Vous êtes prêt à déployer !**

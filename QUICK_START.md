# ⚡ Guide de Démarrage Rapide - SCPNCQ

**Pour:** Implémenter rapidement le système client & paiement
**Temps de lecture:** 5 minutes

---

## 🎯 OBJECTIF

Vous avez besoin d'implémenter :
- ✅ Comptes utilisateurs (inscription, login, profil)
- ✅ Paiements sécurisés (Stripe)
- ✅ Historique commandes
- ✅ Emails automatiques

**Ce guide vous aide à démarrer en 1 journée.**

---

## 📚 DOCUMENTATION DISPONIBLE

Tous les documents nécessaires ont été créés :

```
📁 Project Root
├── 📄 README_IMPLEMENTATION.md     ← COMMENCER ICI (vue d'ensemble)
├── 📄 IMPLEMENTATION_PLAN.md       (plan détaillé 4-5 semaines)
├── 📄 STRIPE_SETUP_GUIDE.md        (configuration Stripe)
├── 📄 EMAIL_SETUP_GUIDE.md         (configuration emails)
├── 📄 SECURITY_AUDIT_CHECKLIST.md  (checklist sécurité)
└── 📄 QUICK_START.md               (ce fichier)
```

---

## 🚀 DÉMARRAGE EN 3 ÉTAPES

### ÉTAPE 1: Lire la Documentation (30 min)

**Ordre de lecture recommandé :**

1. **README_IMPLEMENTATION.md** (10 min)
   - Vue d'ensemble complète
   - Checklist rapide
   - FAQ

2. **IMPLEMENTATION_PLAN.md** (15 min)
   - Parcourir les 6 phases
   - Noter les tâches principales
   - Voir le schéma de base de données

3. **Ce guide QUICK_START.md** (5 min)
   - Instructions de démarrage

---

### ÉTAPE 2: Configuration Initiale (4-6 heures)

#### A. Environnement de Développement (30 min)

```bash
# 1. Vérifier Node.js
node --version  # 18+ requis

# 2. Installer dépendances
npm install

# 3. Créer fichier .env.local
cp .env.example .env.local

# 4. Démarrer serveur dev
npm run dev
```

#### B. Configuration Supabase (1 heure)

1. **Ouvrir Supabase Dashboard**
   - URL: https://icbrqnhmjiacbfgoypyc.supabase.co
   - Login avec votre compte

2. **Créer le schéma de base de données**
   - Aller dans SQL Editor
   - Copier le SQL depuis `IMPLEMENTATION_PLAN.md` (section "Schéma Base de Données")
   - Exécuter le script
   - Vérifier tables créées: `profiles`, `addresses`, `orders`, `order_items`

3. **Activer Auth Email**
   - Authentication → Providers
   - Activer Email
   - Configurer templates email

4. **Récupérer les clés**
   - Settings → API
   - Noter `anon` key et `service_role` key
   - Ajouter dans .env.local

#### C. Configuration Stripe (2 heures)

**Suivre le guide:** `STRIPE_SETUP_GUIDE.md`

**Résumé rapide:**

1. Créer compte sur https://dashboard.stripe.com/register
   - Email: scpncq054@gmail.com
   - Suivre la vérification

2. Récupérer clés TEST
   - Developers → API keys
   - Mode Test activé
   - Noter `pk_test_...` et `sk_test_...`

3. Configurer webhook
   - Developers → Webhooks
   - URL: `http://localhost:3000/api/webhooks/stripe` (local)
   - Events: `payment_intent.succeeded`, `payment_intent.payment_failed`
   - Noter le secret `whsec_...`

4. Ajouter dans .env.local:
```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

#### D. Configuration Email (1-2 heures)

**Suivre le guide:** `EMAIL_SETUP_GUIDE.md`

**Résumé rapide:**

1. Activer 2FA sur Gmail scpncq054@gmail.com
2. Créer App Password
   - Google Account → Security → App Passwords
   - Nom: "SCPNCQ Website"
   - Noter le mot de passe (16 caractères)

3. Ajouter dans .env.local:
```env
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=scpncq054@gmail.com
EMAIL_SERVER_PASSWORD=xxxx xxxx xxxx xxxx
EMAIL_FROM="SCPNCQ <scpncq054@gmail.com>"
```

4. Tester avec script test (voir EMAIL_SETUP_GUIDE.md)

#### E. Vérification Finale (30 min)

**Votre .env.local doit contenir:**

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://icbrqnhmjiacbfgoypyc.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Stripe (Test)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Email
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=scpncq054@gmail.com
EMAIL_SERVER_PASSWORD=abcdabcdabcdabcd
EMAIL_FROM="SCPNCQ <scpncq054@gmail.com>"

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

**Checklist :**
- [ ] npm run dev fonctionne sans erreur
- [ ] Supabase tables créées
- [ ] Clés Stripe récupérées
- [ ] Gmail App Password configuré
- [ ] Tous les .env renseignés

---

### ÉTAPE 3: Développement (4-5 semaines)

**Suivre exactement l'ordre du IMPLEMENTATION_PLAN.md**

#### Timeline Résumée

**Semaine 1-2: Authentification** (40% du travail)
- Pages login/register/reset
- Supabase Auth intégration
- Middleware protection
- Contexte utilisateur

**Semaine 2-3: Paiement** (30% du travail)
- API routes Stripe
- Page checkout
- Webhooks
- Confirmation commande

**Semaine 3-4: Compte Client** (20% du travail)
- Dashboard
- Gestion profil
- Adresses
- Historique commandes

**Semaine 4-5: Finitions** (10% du travail)
- Templates email
- RGPD
- Tests
- Documentation

---

## 🎯 PRIORITÉS PAR URGENCE

Si vous manquez de temps, implémentez dans cet ordre:

### 🔴 CRITIQUE (Obligatoire pour lancer)

1. **Authentification basique**
   - Login/Register
   - Password reset
   - Session management

2. **Paiement Stripe**
   - Checkout page
   - Payment intent
   - Webhooks

3. **Email confirmation commande**
   - Après paiement réussi

4. **Sécurité basique**
   - HTTPS
   - RLS policies
   - Input validation

### 🟡 IMPORTANT (Ajouter rapidement après)

5. **Compte utilisateur**
   - Voir profil
   - Modifier profil
   - Voir historique commandes

6. **Gestion adresses**
   - Ajouter/Modifier adresse
   - Adresse par défaut

7. **Emails supplémentaires**
   - Bienvenue
   - Expédition

### 🟢 NICE TO HAVE (Améliorer progressivement)

8. **RGPD complet**
   - Export données
   - Suppression compte
   - Cookie consent

9. **Dashboard avancé**
   - Analytics utilisateur
   - Préférences

10. **Features bonus**
    - Wishlist
    - Avis produits
    - Programme fidélité

---

## 🧪 TESTS RAPIDES

### Test 1: Auth fonctionne (5 min)

```bash
# Créer un compte test
1. http://localhost:3000/auth/register
2. Email: test@example.com
3. Password: Test1234!
4. Vérifier création dans Supabase Dashboard → Table Editor → profiles
```

### Test 2: Paiement fonctionne (10 min)

```bash
# Effectuer achat test
1. Ajouter produit au panier
2. Aller au checkout
3. Carte test: 4242 4242 4242 4242
4. Date: n'importe quelle date future
5. CVC: 123
6. Compléter paiement
7. Vérifier dans Stripe Dashboard → Payments
8. Vérifier commande dans Supabase → orders table
```

### Test 3: Email fonctionne (5 min)

```bash
# Tester email
1. S'inscrire avec votre email réel
2. Vérifier email de bienvenue reçu
3. Effectuer commande test
4. Vérifier email de confirmation reçu
```

---

## 🆘 PROBLÈMES FRÉQUENTS

### ❌ "Module not found"
**Solution:** `npm install` puis redémarrer serveur

### ❌ "Supabase URL is required"
**Solution:** Vérifier NEXT_PUBLIC_SUPABASE_URL dans .env.local

### ❌ "Invalid API key provided"
**Solution:** Vérifier clés Stripe (pk_test_ ou sk_test_)

### ❌ "Authentication required"
**Solution:** Vérifier RLS policies dans Supabase

### ❌ "Email not sending"
**Solution:** Vérifier App Password Gmail correct (sans espaces)

### ❌ "Webhook signature invalid"
**Solution:** Vérifier STRIPE_WEBHOOK_SECRET correspond au dashboard

---

## 📞 BESOIN D'AIDE ?

### 📖 Documentation

1. **Lire d'abord:**
   - README_IMPLEMENTATION.md
   - IMPLEMENTATION_PLAN.md
   - Guide spécifique (Stripe/Email)

2. **Consulter docs officielles:**
   - Next.js: https://nextjs.org/docs
   - Supabase: https://supabase.com/docs
   - Stripe: https://stripe.com/docs

3. **Vérifier logs:**
   - Console navigateur (F12)
   - Terminal serveur dev
   - Supabase Logs
   - Stripe Logs

### 💬 Support

- **Email admin:** scpncq054@gmail.com
- **Stripe support:** support@stripe.com
- **Supabase support:** https://supabase.com/support

---

## ✅ CHECKLIST DÉMARRAGE

### Préparation
- [ ] Tous les documents lus
- [ ] Node.js 18+ installé
- [ ] Accès Supabase Dashboard
- [ ] Accès email scpncq054@gmail.com

### Configuration
- [ ] npm install exécuté
- [ ] .env.local créé et rempli
- [ ] Base de données Supabase créée
- [ ] Compte Stripe créé (mode test)
- [ ] Gmail App Password créé
- [ ] npm run dev fonctionne

### Tests
- [ ] Inscription test réussie
- [ ] Login test réussi
- [ ] Paiement test réussi
- [ ] Email test reçu
- [ ] Commande visible dans Supabase

### Développement
- [ ] Comprend l'architecture
- [ ] Sait où trouver les infos
- [ ] Prêt à démarrer Phase 1

---

## 🎯 PROCHAINE ÉTAPE

**Vous êtes prêt si:**
- ✅ Configuration terminée
- ✅ Tests rapides passés
- ✅ Documentation lue

**Action suivante:**

1. Ouvrir `IMPLEMENTATION_PLAN.md`
2. Aller à "PHASE 1: SYSTÈME D'AUTHENTIFICATION"
3. Commencer par "1.1 Configuration Supabase Auth"
4. Suivre le plan étape par étape

---

## 💡 CONSEILS FINAUX

### 👍 À FAIRE

- ✅ Suivre l'ordre du plan
- ✅ Tester chaque fonctionnalité immédiatement
- ✅ Committer régulièrement
- ✅ Documenter vos modifications
- ✅ Demander de l'aide si bloqué >1h

### 👎 À ÉVITER

- ❌ Sauter des étapes
- ❌ Coder sans tester
- ❌ Committer les .env
- ❌ Modifier le plan sans raison
- ❌ Passer en production sans tests

---

## 🎉 MOTIVATION

Vous êtes sur le point d'implémenter un système e-commerce complet et professionnel !

**Temps estimé total:** 4-5 semaines
**Complexité:** Intermédiaire à Avancé
**Résultat:** Site e-commerce production-ready

**Bon courage ! 💪**

---

**Document créé le:** 10 Octobre 2025
**Version:** 1.0
**Contact:** scpncq054@gmail.com

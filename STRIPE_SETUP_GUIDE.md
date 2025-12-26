# Guide de Configuration Stripe - SCPNCQ
**Email Admin:** scpncq054@gmail.com

---

## 🎯 OBJECTIF

Configurer Stripe pour accepter les paiements sur le site e-commerce SCPNCQ avec :
- Paiements par carte bancaire
- Apple Pay / Google Pay
- 3D Secure (SCA) pour la conformité européenne
- Webhooks pour le suivi des paiements

---

## 📋 PRÉREQUIS

- [ ] Compte Stripe créé
- [ ] Email vérifié
- [ ] Informations entreprise renseignées
- [ ] Compte bancaire connecté (pour recevoir les fonds)
- [ ] Vérification d'identité complétée

---

## 🚀 ÉTAPE 1: CRÉATION DU COMPTE STRIPE

### 1.1 Créer le compte

1. Aller sur https://dashboard.stripe.com/register
2. Utiliser l'email: **scpncq054@gmail.com**
3. Créer un mot de passe fort
4. Choisir le pays: **France** ou **Réunion** (selon votre situation)
5. Sélectionner type d'entreprise:
   - Auto-entrepreneur
   - SARL
   - Autre (selon votre statut)

### 1.2 Informations légales

Renseigner:
- Nom de l'entreprise: **SCPNCQ**
- Adresse complète
- SIRET / SIREN
- Secteur d'activité: **Vente de vêtements en ligne**
- URL du site: **[votre-domaine.com]**

### 1.3 Vérification d'identité

- Télécharger pièce d'identité (CNI ou passeport)
- Selfie de vérification
- Délai de vérification: 1-2 jours ouvrés

---

## 🔑 ÉTAPE 2: RÉCUPÉRER LES CLÉS API

### 2.1 Mode Test (Développement)

1. Dans le Dashboard Stripe, aller sur **Développeurs** → **Clés API**
2. Basculer en **Mode Test** (toggle en haut à droite)
3. Noter les clés suivantes:

```env
# Mode Test
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_51...
STRIPE_SECRET_KEY=sk_test_51...
```

### 2.2 Mode Production (Lancement)

⚠️ **IMPORTANT: N'utiliser qu'après avoir tout testé en mode test**

1. Basculer en **Mode Production**
2. Noter les nouvelles clés:

```env
# Mode Production
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_51...
STRIPE_SECRET_KEY=sk_live_51...
```

### 2.3 Sécurité des clés

- ✅ Ne JAMAIS committer les clés dans Git
- ✅ Stocker dans fichier `.env.local`
- ✅ Différentes clés pour dev/staging/prod
- ✅ La clé publique (`pk_`) peut être exposée au frontend
- ✅ La clé secrète (`sk_`) doit rester STRICTEMENT côté serveur

---

## ⚙️ ÉTAPE 3: CONFIGURATION DES MÉTHODES DE PAIEMENT

### 3.1 Activer les méthodes

1. Aller sur **Paramètres** → **Méthodes de paiement**
2. Activer:

**Obligatoire:**
- ✅ **Cartes bancaires** (Visa, Mastercard, Amex)

**Recommandé:**
- ✅ **Apple Pay**
- ✅ **Google Pay**
- ✅ **Cartes de débit**

**Optionnel:**
- ⚪ **PayPal** (via Stripe, frais supplémentaires)
- ⚪ **Bancontact** (pour Belgique)
- ⚪ **SEPA Direct Debit** (prélèvement)

### 3.2 Paramètres carte bancaire

- **3D Secure (SCA):** Activé par défaut ✅
  - Obligatoire pour l'Europe (PSD2)
  - Challenge automatique si montant >30€
- **Tentatives de paiement:** 3 maximum
- **Déclin automatique:** Oui

---

## 🔔 ÉTAPE 4: CONFIGURATION DES WEBHOOKS

Les webhooks permettent à Stripe de notifier votre serveur des événements de paiement.

### 4.1 Créer un endpoint webhook

1. **Développeurs** → **Webhooks** → **Ajouter un endpoint**
2. URL de l'endpoint:

```
Mode Test:
https://localhost:3000/api/webhooks/stripe

Mode Production:
https://votre-domaine.com/api/webhooks/stripe
```

3. **Événements à écouter:**
   - ✅ `payment_intent.succeeded`
   - ✅ `payment_intent.payment_failed`
   - ✅ `payment_intent.canceled`
   - ✅ `charge.succeeded`
   - ✅ `charge.failed`
   - ✅ `charge.refunded`

4. Cliquer sur **Ajouter un endpoint**

### 4.2 Récupérer le secret du webhook

Après création, copier le **Secret de signature** (commence par `whsec_`)

```env
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 4.3 Tester le webhook localement

Pour tester en local, utiliser Stripe CLI:

```bash
# Installer Stripe CLI
brew install stripe/stripe-brew/stripe  # macOS
# ou télécharger depuis https://stripe.com/docs/stripe-cli

# Login
stripe login

# Écouter les webhooks localement
stripe listen --forward-to localhost:3000/api/webhooks/stripe

# Dans un autre terminal, tester
stripe trigger payment_intent.succeeded
```

---

## 💶 ÉTAPE 5: CONFIGURATION DES PARAMÈTRES COMMERCIAUX

### 5.1 Devise

1. **Paramètres** → **Devises**
2. Définir devise principale: **EUR (Euro)**
3. Activer devises supplémentaires si besoin (optionnel)

### 5.2 Facturation

1. **Paramètres** → **Facturation client**
2. Activer:
   - ✅ Envoi automatique des reçus par email
   - ✅ Logo de l'entreprise sur les reçus
   - ✅ Informations de contact sur les reçus

3. Télécharger logo SCPNCQ (PNG, 512x512px minimum)

### 5.3 Frais Stripe

**Tarif standard France:**
- 1.4% + 0.25€ par transaction (cartes européennes)
- 2.9% + 0.25€ par transaction (cartes internationales)
- Pas de frais mensuels
- Pas de frais d'installation

**Exemple:**
- Vente 30€ → Frais: 0.67€ → Vous recevez: 29.33€
- Vente 50€ → Frais: 0.95€ → Vous recevez: 49.05€

---

## 🧪 ÉTAPE 6: TESTS EN MODE TEST

### 6.1 Cartes de test

Stripe fournit des numéros de cartes de test:

**✅ Paiement réussi:**
```
Numéro: 4242 4242 4242 4242
Date: n'importe quelle date future
CVC: n'importe quel 3 chiffres
```

**❌ Paiement refusé:**
```
Numéro: 4000 0000 0000 0002
```

**🔐 3D Secure requis:**
```
Numéro: 4000 0027 6000 3184
```

**📋 Liste complète:** https://stripe.com/docs/testing

### 6.2 Scénarios de test

Tester les cas suivants:

1. **Paiement standard réussi**
   - Ajouter produit au panier
   - Aller au checkout
   - Entrer carte 4242 4242 4242 4242
   - Vérifier commande créée
   - Vérifier email reçu

2. **Paiement avec 3D Secure**
   - Utiliser carte 4000 0027 6000 3184
   - Compléter le challenge 3DS
   - Vérifier paiement réussi

3. **Paiement refusé**
   - Utiliser carte 4000 0000 0000 0002
   - Vérifier message d'erreur clair
   - Vérifier aucune commande créée

4. **Webhook reçu**
   - Effectuer paiement test
   - Vérifier logs webhook dans Stripe Dashboard
   - Vérifier commande mise à jour

---

## 🚀 ÉTAPE 7: PASSAGE EN PRODUCTION

### 7.1 Checklist pré-production

Avant d'activer le mode production:

- [ ] Compte Stripe entièrement vérifié
- [ ] Compte bancaire connecté et vérifié
- [ ] Tous les tests passés en mode test
- [ ] Webhooks fonctionnels
- [ ] SSL/HTTPS activé sur le site
- [ ] Clés production récupérées
- [ ] Variables d'environnement production configurées

### 7.2 Activer le mode production

1. Dans Stripe Dashboard, basculer en **Mode Production**
2. Vérifier que "Mode test" est désactivé
3. Mettre à jour les variables d'environnement:

```env
# .env.production
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_... (nouveau secret production)
```

4. Redéployer l'application avec les nouvelles variables

### 7.3 Premier paiement réel

⚠️ **Test avec petit montant d'abord**

1. Effectuer un premier achat de 1€ avec votre propre carte
2. Vérifier le paiement dans Stripe Dashboard (onglet Paiements)
3. Vérifier le webhook reçu
4. Vérifier l'email de confirmation
5. Rembourser ce paiement test si besoin

---

## 📊 ÉTAPE 8: MONITORING & RAPPORTS

### 8.1 Dashboard Stripe

Accéder quotidiennement à:

1. **Accueil** → Vue d'ensemble des ventes
2. **Paiements** → Liste de toutes les transactions
3. **Clients** → Base clients
4. **Litiges** → Contestations éventuelles

### 8.2 Alertes email

Configurer les alertes:

1. **Paramètres** → **Notifications**
2. Activer:
   - ✅ Paiements réussis (résumé quotidien)
   - ✅ Paiements échoués
   - ✅ Nouveaux litiges
   - ✅ Remboursements

### 8.3 Rapports financiers

1. **Rapports** → **Finances**
2. Télécharger rapports mensuels pour comptabilité
3. Format CSV ou Excel disponible

---

## 💰 ÉTAPE 9: RÉCEPTION DES FONDS

### 9.1 Délais de paiement

**Premiers paiements:**
- Délai initial: 7 jours après premier paiement
- Raison: Période de sécurité anti-fraude

**Paiements réguliers:**
- Délai normal: 2 jours ouvrés (rolling basis)
- Exemple: Vente lundi → Fonds sur compte mercredi

### 9.2 Virements bancaires

- Virements automatiques vers votre compte
- Fréquence: Quotidienne (si >1€)
- Aucun frais de virement
- Devise: EUR

### 9.3 Solde Stripe

Vérifier solde disponible:
1. **Solde** (menu gauche)
2. Voir montants:
   - **En attente:** Non encore disponibles
   - **Disponible:** Prêt à être viré

---

## 🔒 SÉCURITÉ

### 10.1 Bonnes pratiques

- ✅ Activer authentification 2FA sur compte Stripe
- ✅ Ne jamais partager les clés secrètes
- ✅ Utiliser HTTPS obligatoirement
- ✅ Valider montants côté serveur
- ✅ Vérifier signatures webhook

### 10.2 Conformité PCI DSS

**Avec Stripe:**
- ✅ Vous êtes automatiquement PCI DSS compliant
- ✅ Aucune donnée de carte ne transite par vos serveurs
- ✅ Stripe Elements gère la saisie sécurisée
- ✅ Remplir SAQ-A (questionnaire simplifié)

### 10.3 3D Secure (SCA)

- Obligatoire en Europe (directive PSD2)
- Géré automatiquement par Stripe
- Pas de développement supplémentaire nécessaire
- Challenge affiché si montant >30€ ou risque détecté

---

## 🆘 SUPPORT & RESSOURCES

### Documentation

- **Documentation officielle:** https://stripe.com/docs
- **API Reference:** https://stripe.com/docs/api
- **Guides Stripe:** https://stripe.com/guides

### Support Stripe

- **Email:** support@stripe.com
- **Chat:** Depuis le Dashboard (mode Production)
- **Twitter:** @StripeDev
- **Téléphone:** Disponible pour comptes Production

### Ressources utiles

- **Status page:** https://status.stripe.com
- **Blog:** https://stripe.com/blog
- **Changelog:** https://stripe.com/docs/changelog

---

## ✅ CHECKLIST FINALE

### Configuration complète

- [ ] Compte Stripe créé et vérifié
- [ ] Compte bancaire connecté
- [ ] Clés API récupérées (test + production)
- [ ] Méthodes de paiement activées
- [ ] Webhooks configurés
- [ ] Logo entreprise uploadé
- [ ] Tests en mode test réussis
- [ ] Variables production configurées
- [ ] Premier paiement réel testé
- [ ] Monitoring configuré
- [ ] 2FA activé sur compte Stripe

---

## 📞 CONTACT

**Email Admin:** scpncq054@gmail.com

**En cas de problème:**
1. Vérifier Status Stripe: https://status.stripe.com
2. Consulter Dashboard → Logs
3. Contacter support Stripe
4. Vérifier logs application côté serveur

---

**Document Version:** 1.0
**Dernière mise à jour:** 10 Octobre 2025

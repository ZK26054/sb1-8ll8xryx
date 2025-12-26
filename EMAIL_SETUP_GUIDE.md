# Guide de Configuration Email - SCPNCQ
**Email Admin:** scpncq054@gmail.com

---

## 🎯 OBJECTIF

Configurer l'envoi d'emails transactionnels pour :
- Confirmation d'inscription
- Confirmation de commande
- Notification d'expédition
- Réinitialisation de mot de passe

**Méthode recommandée:** Gmail SMTP avec App Password

---

## 📧 OPTION 1: GMAIL SMTP (RECOMMANDÉ)

### Avantages
- ✅ Gratuit jusqu'à 500 emails/jour
- ✅ Configuration simple
- ✅ Fiable et stable
- ✅ Pas de frais
- ✅ Déjà utilisé (scpncq054@gmail.com)

### Limitations
- ⚠️ Maximum 500 emails/jour
- ⚠️ Uniquement emails transactionnels (pas de marketing)

---

## 🔧 ÉTAPE 1: ACTIVER APP PASSWORD (GMAIL)

### 1.1 Prérequis
- Compte Gmail: **scpncq054@gmail.com**
- 2FA activé sur le compte (obligatoire pour App Password)

### 1.2 Activer 2FA (si pas déjà fait)

1. Aller sur https://myaccount.google.com/security
2. Cliquer sur **Validation en deux étapes**
3. Suivre les instructions pour activer 2FA
4. Utiliser l'application Google Authenticator (recommandé)

### 1.3 Créer App Password

1. Une fois 2FA activé, retourner sur https://myaccount.google.com/security
2. Chercher **Mots de passe des applications** (App Passwords)
3. Cliquer sur **Sélectionner une application** → **Autre (nom personnalisé)**
4. Entrer: **SCPNCQ Website**
5. Cliquer sur **Générer**
6. Noter le mot de passe à 16 caractères (format: xxxx xxxx xxxx xxxx)

⚠️ **IMPORTANT:** Ce mot de passe ne sera affiché qu'une seule fois !

### 1.4 Configuration .env

Ajouter dans votre fichier `.env.local` :

```env
# Email Configuration (Gmail SMTP)
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=scpncq054@gmail.com
EMAIL_SERVER_PASSWORD=xxxx xxxx xxxx xxxx  # App Password (sans espaces)
EMAIL_FROM="SCPNCQ <scpncq054@gmail.com>"
```

**Exemple complet:**
```env
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=scpncq054@gmail.com
EMAIL_SERVER_PASSWORD=abcdabcdabcdabcd
EMAIL_FROM="SCPNCQ <scpncq054@gmail.com>"
```

---

## 🧪 ÉTAPE 2: TESTER LA CONFIGURATION

### 2.1 Test simple (Node.js)

Créer un fichier `test-email.js` :

```javascript
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: 'scpncq054@gmail.com',
    pass: 'votre_app_password_ici', // App Password
  },
});

async function sendTestEmail() {
  try {
    const info = await transporter.sendMail({
      from: '"SCPNCQ" <scpncq054@gmail.com>',
      to: 'scpncq054@gmail.com', // Envoyer à vous-même pour tester
      subject: 'Test Email - SCPNCQ',
      html: '<h1>Test réussi !</h1><p>La configuration email fonctionne.</p>',
    });

    console.log('✅ Email envoyé:', info.messageId);
  } catch (error) {
    console.error('❌ Erreur:', error);
  }
}

sendTestEmail();
```

Exécuter:
```bash
node test-email.js
```

### 2.2 Vérifier réception

1. Vérifier la boîte de réception de **scpncq054@gmail.com**
2. Si l'email arrive dans Spam, le marquer comme "Pas spam"
3. Si erreur, vérifier:
   - App Password correct (sans espaces)
   - 2FA activé
   - Moins de 500 emails envoyés aujourd'hui

---

## 📋 ÉTAPE 3: CONFIGURATION AVANCÉE

### 3.1 SPF Record (Important pour délivrabilité)

Si vous avez votre propre domaine (ex: scpncq.re), configurer SPF :

1. Aller dans gestion DNS de votre domaine
2. Ajouter un enregistrement TXT:

```
Type: TXT
Name: @
Value: v=spf1 include:_spf.google.com ~all
```

### 3.2 DKIM Signing (Optionnel mais recommandé)

DKIM authentifie vos emails.

**Pour Gmail:** DKIM est automatiquement géré ✅

**Pour domaine personnalisé:**
1. Google Workspace requis (payant)
2. Suivre: https://support.google.com/a/answer/174124

### 3.3 DMARC Policy (Optionnel)

Protège contre le phishing.

Ajouter enregistrement DNS TXT:
```
Type: TXT
Name: _dmarc
Value: v=DMARC1; p=quarantine; rua=mailto:scpncq054@gmail.com
```

---

## 📧 OPTION 2: SERVICES D'EMAIL TIERS (ALTERNATIVES)

Si Gmail ne suffit pas (>500 emails/jour), considérer:

### Option A: SendGrid

**Avantages:**
- 100 emails/jour gratuits
- Dashboard détaillé
- Templates email
- Analytics

**Configuration:**
```env
EMAIL_SERVER_HOST=smtp.sendgrid.net
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=apikey
EMAIL_SERVER_PASSWORD=votre_sendgrid_api_key
EMAIL_FROM="SCPNCQ <noreply@scpncq.re>"
```

**Prix:** Gratuit (100/jour) → 15$/mois (40k/mois)

### Option B: Mailgun

**Avantages:**
- 5000 emails/mois gratuits (3 mois)
- API puissante
- Validation email

**Configuration:**
```env
EMAIL_SERVER_HOST=smtp.mailgun.org
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=postmaster@votre-domaine.mailgun.org
EMAIL_SERVER_PASSWORD=votre_mailgun_password
EMAIL_FROM="SCPNCQ <noreply@scpncq.re>"
```

**Prix:** 35$/mois après trial (50k emails)

### Option C: Amazon SES

**Avantages:**
- Très économique (0.10$/1000 emails)
- Haute délivrabilité
- Scalable

**Configuration:**
```env
EMAIL_SERVER_HOST=email-smtp.eu-west-1.amazonaws.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=votre_aws_smtp_username
EMAIL_SERVER_PASSWORD=votre_aws_smtp_password
EMAIL_FROM="SCPNCQ <noreply@scpncq.re>"
```

**Prix:** 0.10$/1000 emails (62k gratuits première année)

---

## 🎨 ÉTAPE 4: TEMPLATES EMAIL

### 4.1 Structure d'un bon email

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{ subject }}</title>
  <style>
    /* Styles inline pour compatibilité */
    body {
      font-family: Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      margin: 0;
      padding: 0;
      background-color: #f4f4f4;
    }
    .container {
      max-width: 600px;
      margin: 20px auto;
      background: white;
      border-radius: 8px;
      overflow: hidden;
    }
    .header {
      background: #000;
      color: #fff;
      padding: 30px;
      text-align: center;
    }
    .logo {
      font-size: 28px;
      font-weight: bold;
      margin-bottom: 10px;
    }
    .content {
      padding: 30px;
    }
    .button {
      display: inline-block;
      padding: 12px 30px;
      background: #000;
      color: #fff;
      text-decoration: none;
      border-radius: 4px;
      margin: 20px 0;
    }
    .footer {
      background: #f9f9f9;
      padding: 20px;
      text-align: center;
      font-size: 12px;
      color: #666;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">SCPNCQ</div>
      <p>Si c'est pas nous c'est qui ?</p>
    </div>

    <div class="content">
      <!-- Contenu ici -->
    </div>

    <div class="footer">
      <p>SCPNCQ - Streetwear de La Réunion</p>
      <p>
        <a href="https://scpncq.re">Site web</a> |
        <a href="https://instagram.com/scpncq">Instagram</a> |
        <a href="mailto:scpncq054@gmail.com">Contact</a>
      </p>
      <p>
        <a href="{{ unsubscribe_url }}">Se désinscrire</a>
      </p>
    </div>
  </div>
</body>
</html>
```

### 4.2 Types d'emails à créer

**1. Email de bienvenue** (`welcome.html`)
```html
<h2>Bienvenue chez SCPNCQ !</h2>
<p>Merci de rejoindre la communauté SCPNCQ.</p>
<p>Vous pouvez maintenant:</p>
<ul>
  <li>Commander nos produits exclusifs</li>
  <li>Suivre vos commandes</li>
  <li>Gérer vos adresses de livraison</li>
</ul>
<a href="https://scpncq.re/catalogue" class="button">
  Découvrir le catalogue
</a>
```

**2. Confirmation de commande** (déjà créé dans `lib/email.ts`)

**3. Commande expédiée** (déjà créé dans `lib/email.ts`)

**4. Réinitialisation mot de passe** (géré par Supabase)

### 4.3 Utiliser React Email (Recommandé)

Pour templates maintainables:

```bash
npm install @react-email/components
```

Créer `/emails/welcome.tsx`:
```tsx
import {
  Html,
  Head,
  Body,
  Container,
  Heading,
  Text,
  Button,
} from '@react-email/components';

export default function WelcomeEmail({ firstName }: { firstName: string }) {
  return (
    <Html>
      <Head />
      <Body style={{ backgroundColor: '#f4f4f4' }}>
        <Container style={{ backgroundColor: 'white', padding: '30px' }}>
          <Heading>Bienvenue {firstName} !</Heading>
          <Text>Merci de rejoindre SCPNCQ.</Text>
          <Button href="https://scpncq.re/catalogue">
            Découvrir le catalogue
          </Button>
        </Container>
      </Body>
    </Html>
  );
}
```

---

## 📊 ÉTAPE 5: MONITORING

### 5.1 Gmail Monitoring

Vérifier quotidiennement:
1. **Emails envoyés** - Via Gmail "Éléments envoyés"
2. **Taux de rebond** - Vérifier inbox pour bounces
3. **Limite quotidienne** - Max 500/jour

### 5.2 Logs Application

Logger tous les envois:
```typescript
try {
  await transporter.sendMail(mailOptions);
  console.log('[EMAIL] Sent to:', to, 'Type:', type);
} catch (error) {
  console.error('[EMAIL] Failed:', error.message);
  // Envoyer alerte admin
}
```

### 5.3 Alertes

Configurer alertes si:
- Échec d'envoi
- Limite quotidienne approchée (>450 emails)
- Taux de rebond élevé (>5%)

---

## 🚨 DÉPANNAGE

### Problème: "Less secure app access"

**Solution:** Utiliser App Password au lieu du mot de passe Gmail principal

### Problème: "Username and Password not accepted"

**Solutions:**
1. Vérifier que 2FA est activé
2. Vérifier App Password (16 caractères, sans espaces)
3. Réessayer avec nouveau App Password

### Problème: Emails dans Spam

**Solutions:**
1. Configurer SPF record
2. Ne pas utiliser mots "spam" (gratuit, urgent, gagnant)
3. Ratio texte/images équilibré
4. Lien de désinscription présent
5. Demander aux destinataires de marquer "Pas spam"

### Problème: "Daily sending quota exceeded"

**Solutions:**
1. Attendre 24h
2. Répartir envois sur plusieurs jours
3. Migrer vers service tiers (SendGrid, etc.)

### Problème: "Connection timeout"

**Solutions:**
1. Vérifier pare-feu autorise port 587
2. Essayer port 465 (SSL) au lieu de 587 (TLS)
3. Vérifier connexion internet

---

## ✅ CHECKLIST FINALE

### Configuration Email

- [ ] 2FA activé sur scpncq054@gmail.com
- [ ] App Password créé et noté
- [ ] Variables .env configurées
- [ ] Test email envoyé et reçu
- [ ] Email ne tombe pas dans spam
- [ ] SPF record configuré (si domaine perso)
- [ ] Templates email créés
- [ ] Fonction sendOrderConfirmation testée
- [ ] Fonction sendShippingNotification testée
- [ ] Logs d'envoi implémentés
- [ ] Gestion des erreurs en place

### Bonnes Pratiques

- [ ] Sender name clair: "SCPNCQ"
- [ ] Subject line descriptif et court (<50 caractères)
- [ ] Contenu HTML + fallback texte
- [ ] Lien de désinscription présent
- [ ] Images avec texte alternatif (alt)
- [ ] Call-to-action (CTA) clair
- [ ] Responsive (mobile-friendly)
- [ ] Test sur plusieurs clients mail (Gmail, Outlook, Apple Mail)

---

## 📞 SUPPORT

### Gmail Support
- **Centre d'aide:** https://support.google.com/mail
- **App Passwords:** https://support.google.com/accounts/answer/185833

### Nodemailer
- **Documentation:** https://nodemailer.com/about/
- **GitHub:** https://github.com/nodemailer/nodemailer

---

## 🎯 RECOMMANDATIONS

### Démarrage (0-100 commandes/mois)
✅ **Gmail SMTP** - Gratuit, suffisant

### Croissance (100-1000 commandes/mois)
✅ **SendGrid Free** - 100 emails/jour

### Scale (>1000 commandes/mois)
✅ **SendGrid Growth** (15$/mois) ou **Amazon SES**

---

**Email Admin:** scpncq054@gmail.com
**Document Version:** 1.0
**Dernière mise à jour:** 10 Octobre 2025

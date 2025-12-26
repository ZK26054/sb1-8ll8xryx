'use client';

import { motion } from 'framer-motion';

export default function PrivacyPage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeIn}
        >
          <h1 className="font-oswald text-4xl font-bold mb-8 heading-gradient">
            Politique de Confidentialité
          </h1>
          
          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Collecte des données</h2>
              <p className="text-gray-300 leading-relaxed">
                SCPNCQ collecte les données personnelles suivantes lors de vos achats :
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Nom, prénom, adresse email</li>
                <li>Adresse de livraison et de facturation</li>
                <li>Numéro de téléphone</li>
                <li>Données de paiement (traitées par Stripe)</li>
                <li>Historique des commandes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. Utilisation des données</h2>
              <p className="text-gray-300 leading-relaxed">
                Vos données personnelles sont utilisées pour :
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Traiter et livrer vos commandes</li>
                <li>Vous envoyer des confirmations et mises à jour</li>
                <li>Améliorer nos services et votre expérience</li>
                <li>Respecter nos obligations légales</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. Partage des données</h2>
              <p className="text-gray-300 leading-relaxed">
                SCPNCQ ne vend jamais vos données personnelles. Nous les partageons uniquement avec :
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Stripe (traitement des paiements)</li>
                <li>Transporteurs (livraison des commandes)</li>
                <li>Prestataires techniques (hébergement, emails)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Cookies</h2>
              <p className="text-gray-300 leading-relaxed">
                Notre site utilise des cookies pour :
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Maintenir votre panier d'achat</li>
                <li>Mémoriser vos préférences</li>
                <li>Analyser le trafic du site</li>
                <li>Améliorer votre expérience utilisateur</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Vos droits</h2>
              <p className="text-gray-300 leading-relaxed">
                Conformément au RGPD, vous disposez des droits suivants :
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Droit d'accès à vos données</li>
                <li>Droit de rectification</li>
                <li>Droit à l'effacement</li>
                <li>Droit à la portabilité</li>
                <li>Droit d'opposition</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                Pour exercer ces droits, contactez-nous à : privacy@scpncq.re
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Sécurité</h2>
              <p className="text-gray-300 leading-relaxed">
                Nous mettons en œuvre des mesures techniques et organisationnelles appropriées 
                pour protéger vos données personnelles contre tout accès non autorisé, 
                altération, divulgation ou destruction.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">7. Conservation</h2>
              <p className="text-gray-300 leading-relaxed">
                Vos données sont conservées pendant la durée nécessaire aux finalités 
                pour lesquelles elles ont été collectées, conformément à la législation en vigueur.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">8. Contact</h2>
              <p className="text-gray-300 leading-relaxed">
                Pour toute question concernant cette politique de confidentialité :
              </p>
              <div className="bg-gray-900 p-4 rounded-lg mt-4">
                <p className="text-white font-medium">SCPNCQ</p>
                <p className="text-gray-300">Email : privacy@scpncq.re</p>
                <p className="text-gray-300">Adresse : La Réunion, 974</p>
              </div>
            </section>

            <section>
              <p className="text-sm text-gray-400 mt-8">
                Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
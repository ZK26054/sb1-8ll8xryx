'use client';

import { motion } from 'framer-motion';

export default function LegalPage() {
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
            Mentions Légales
          </h1>
          
          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Informations légales</h2>
              <div className="bg-gray-900 p-6 rounded-lg">
                <p className="text-white font-medium mb-2">SCPNCQ</p>
                <p className="text-gray-300">Forme juridique : [À compléter]</p>
                <p className="text-gray-300">Capital social : [À compléter]</p>
                <p className="text-gray-300">SIRET : [À compléter]</p>
                <p className="text-gray-300">TVA intracommunautaire : [À compléter]</p>
                <p className="text-gray-300">Siège social : La Réunion, 974</p>
                <p className="text-gray-300">Email : contact@scpncq.re</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. Directeur de publication</h2>
              <p className="text-gray-300 leading-relaxed">
                Le directeur de la publication est [Nom du dirigeant], 
                en qualité de [Fonction] de la société SCPNCQ.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. Hébergement</h2>
              <div className="bg-gray-900 p-6 rounded-lg">
                <p className="text-white font-medium mb-2">Vercel Inc.</p>
                <p className="text-gray-300">340 S Lemon Ave #4133</p>
                <p className="text-gray-300">Walnut, CA 91789</p>
                <p className="text-gray-300">États-Unis</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Propriété intellectuelle</h2>
              <p className="text-gray-300 leading-relaxed">
                L'ensemble du contenu de ce site (textes, images, vidéos, logos, etc.) 
                est protégé par le droit d'auteur et appartient à SCPNCQ ou à ses partenaires. 
                Toute reproduction, même partielle, est interdite sans autorisation préalable.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Données personnelles</h2>
              <p className="text-gray-300 leading-relaxed">
                Les informations recueillies sur ce site sont nécessaires au traitement 
                de vos commandes et à la gestion de la relation client. 
                Elles font l'objet d'un traitement informatique destiné à SCPNCQ.
              </p>
              <p className="text-gray-300 leading-relaxed mt-4">
                Conformément à la loi "Informatique et Libertés" du 6 janvier 1978 modifiée 
                et au Règlement Général sur la Protection des Données (RGPD), 
                vous disposez d'un droit d'accès, de rectification et de suppression 
                des données vous concernant.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Cookies</h2>
              <p className="text-gray-300 leading-relaxed">
                Ce site utilise des cookies pour améliorer l'expérience utilisateur 
                et réaliser des statistiques de visite. En continuant votre navigation, 
                vous acceptez l'utilisation de ces cookies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">7. Responsabilité</h2>
              <p className="text-gray-300 leading-relaxed">
                SCPNCQ s'efforce d'assurer l'exactitude et la mise à jour des informations 
                diffusées sur ce site. Toutefois, SCPNCQ ne peut garantir l'exactitude, 
                la précision ou l'exhaustivité des informations mises à disposition.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">8. Droit applicable</h2>
              <p className="text-gray-300 leading-relaxed">
                Les présentes mentions légales sont soumises au droit français. 
                En cas de litige, les tribunaux français seront seuls compétents.
              </p>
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
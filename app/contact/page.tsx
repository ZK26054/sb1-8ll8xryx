'use client';

import { motion } from 'framer-motion';
import { Mail, Instagram, MapPin, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ContactPage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      info: "contact@scpncq.re",
      link: "mailto:contact@scpncq.re"
    },
    {
      icon: Instagram,
      title: "Instagram",
      info: "@scpncq",
      link: "https://www.instagram.com/scpncq/"
    },
    {
      icon: MapPin,
      title: "Localisation",
      info: "La Réunion, Océan Indien",
      link: null
    },
    {
      icon: Clock,
      title: "Disponibilité",
      info: "Lun - Sam, 9h - 18h",
      link: null
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden bg-gradient-to-b from-gray-900 to-black">
        <motion.div
          className="relative z-10 text-center px-4 sm:px-6 lg:px-8"
          initial="initial"
          animate="animate"
          variants={staggerChildren}
        >
          <motion.h1
            className="font-oswald text-4xl sm:text-6xl font-bold mb-6 heading-gradient"
            variants={fadeIn}
          >
            Contactez-Nous
          </motion.h1>

          <motion.p
            className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
            variants={fadeIn}
          >
            Une question ? Une suggestion ? Envie de collaborer ?<br />
            On est là pour vous répondre.
          </motion.p>
        </motion.div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            {contactInfo.map((item, index) => (
              <motion.div key={index} variants={fadeIn}>
                <Card className="card-hover bg-gray-900 border-gray-800 h-full">
                  <CardContent className="p-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 mb-6">
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-oswald text-xl font-bold mb-3">{item.title}</h3>
                    {item.link ? (
                      <a
                        href={item.link}
                        target={item.link.startsWith('http') ? '_blank' : undefined}
                        rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-gray-300 hover:text-white transition-colors"
                      >
                        {item.info}
                      </a>
                    ) : (
                      <p className="text-gray-300">{item.info}</p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            <motion.h2
              className="font-oswald text-4xl font-bold mb-12 text-center heading-gradient"
              variants={fadeIn}
            >
              Questions Fréquentes
            </motion.h2>

            <motion.div className="space-y-6" variants={fadeIn}>
              <Card className="bg-black border-gray-800">
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl mb-3">Délais de livraison</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Les commandes sont traitées sous 2-3 jours ouvrés. La livraison à La Réunion prend 3-5 jours,
                    en France métropolitaine 5-7 jours, et à l'international 10-15 jours.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-black border-gray-800">
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl mb-3">Retours et échanges</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Vous disposez de 14 jours pour nous retourner un article qui ne vous convient pas.
                    Les frais de retour sont à votre charge. Le produit doit être dans son état d'origine.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-black border-gray-800">
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl mb-3">Guide des tailles</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Nos vêtements taillent normalement. En cas de doute, n'hésitez pas à nous contacter
                    pour obtenir des conseils personnalisés sur le choix de votre taille.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-black border-gray-800">
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl mb-3">Modes de paiement</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Nous acceptons les cartes bancaires (Visa, Mastercard, American Express) via notre
                    système de paiement sécurisé Stripe.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Social CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="font-oswald text-3xl font-bold mb-4">
              Suivez Notre Actualité
            </h2>
            <p className="text-gray-400 mb-8 text-lg">
              Rejoignez notre communauté sur Instagram pour découvrir nos nouveautés,
              nos coulisses et nos collaborations.
            </p>
            <a
              href="https://www.instagram.com/scpncq/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Instagram className="w-5 h-5" />
              Suivre @scpncq
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

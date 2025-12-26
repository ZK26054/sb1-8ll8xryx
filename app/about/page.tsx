'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

export default function AboutPage() {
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

  const values = [
    {
      title: "Motivation",
      description: "L'énergie qui nous pousse à créer, à innover, à ne jamais abandonner nos rêves.",
      icon: "🔥"
    },
    {
      title: "Solidarité",
      description: "Unis par nos différences, forts ensemble, main dans la main vers l'avenir.",
      icon: "🤝"
    },
    {
      title: "Rue",
      description: "Authentiques et vrais, ancrés dans la réalité de notre quotidien urbain.",
      icon: "🏙️"
    },
    {
      title: "Ambition",
      description: "Viser toujours plus haut, dépasser nos limites, conquérir nos objectifs.",
      icon: "🚀"
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg"
            alt="SCPNCQ Team"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        
        <motion.div
          className="relative z-10 text-center px-4 sm:px-6 lg:px-8"
          initial="initial"
          animate="animate"
          variants={staggerChildren}
        >
          <motion.h1 
            className="font-oswald text-4xl sm:text-6xl font-bold mb-6 heading-gradient text-shadow"
            variants={fadeIn}
          >
            À Propos de SCPNCQ
          </motion.h1>
          
          <motion.p 
            className="text-xl sm:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto text-shadow"
            variants={fadeIn}
          >
            Si c'est pas nous c'est qui ?<br />
            Une question qui résume notre philosophie, notre détermination, notre identité.
          </motion.p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="space-y-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            <motion.div className="text-center" variants={fadeIn}>
              <h2 className="font-oswald text-4xl font-bold mb-8 heading-gradient">
                Notre Histoire
              </h2>
            </motion.div>

            <motion.div className="prose prose-lg prose-invert max-w-none" variants={fadeIn}>
              <p className="text-gray-300 leading-relaxed text-lg">
                SCPNCQ est né d'une conviction profonde : La Réunion a quelque chose d'unique à apporter 
                au monde du streetwear. Notre île, carrefour des cultures, laboratoire de créativité, 
                mérite d'avoir sa propre voix dans l'univers de la mode urbaine.
              </p>
            </motion.div>

            <motion.div className="prose prose-lg prose-invert max-w-none" variants={fadeIn}>
              <p className="text-gray-300 leading-relaxed text-lg">
                Quand nous avons lancé cette marque, la question était simple : qui allait porter 
                la créativité réunionnaise sur la scène internationale ? Si c'est pas nous c'est qui ? 
                Cette phrase est devenue notre motto, notre cri de guerre, notre identité.
              </p>
            </motion.div>

            <motion.div className="prose prose-lg prose-invert max-w-none" variants={fadeIn}>
              <p className="text-gray-300 leading-relaxed text-lg">
                Chaque vêtement SCPNCQ raconte une histoire. L'histoire d'une génération qui refuse 
                d'attendre, qui prend les devants, qui transforme les défis en opportunités. 
                C'est l'esprit créole appliqué à la mode : du métissage naît la force.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="font-oswald text-4xl font-bold mb-4 heading-gradient">
              Nos Valeurs
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Quatre piliers qui guident chacune de nos créations, 
              chacune de nos décisions, chaque pas vers l'avenir.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            {values.map((value, index) => (
              <motion.div key={index} variants={fadeIn}>
                <Card className="card-hover bg-black border-gray-800 h-full text-center">
                  <CardContent className="p-8">
                    <div className="text-6xl mb-6">{value.icon}</div>
                    <h3 className="font-oswald text-2xl font-bold mb-4">{value.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center space-y-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            <motion.h2 
              className="font-oswald text-4xl font-bold heading-gradient"
              variants={fadeIn}
            >
              Notre Mission
            </motion.h2>
            
            <motion.div 
              className="bg-gray-900 p-8 rounded-lg border border-gray-800"
              variants={fadeIn}
            >
              <blockquote className="text-xl sm:text-2xl text-gray-300 font-medium leading-relaxed">
                "Créer des vêtements qui parlent à la jeunesse réunionnaise et au monde entier. 
                Porter notre culture, nos valeurs, notre énergie au-delà des océans. 
                Prouver que de cette petite île de l'océan Indien peut naître une grande marque internationale."
              </blockquote>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="font-oswald text-3xl font-bold mb-4">
              Rejoignez le Mouvement SCPNCQ
            </h2>
            <p className="text-gray-400 mb-8 text-lg">
              Suivez notre aventure, participez à notre histoire, 
              portez nos valeurs avec fierté.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://www.instagram.com/scpncq/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors"
              >
                Suivre sur Instagram
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition-all"
              >
                Nous Contacter
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
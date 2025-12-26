import Link from 'next/link';
import { Instagram, Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-oswald text-2xl font-bold">SCPNCQ</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Si c'est pas nous c'est qui ?<br />
              Streetwear de La Réunion.<br />
              Motivation, solidarité, rue, ambition.
            </p>
            <div className="flex space-x-4">
              <Link 
                href="https://www.instagram.com/scpncq/" 
                className="text-gray-400 hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-white mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Accueil</Link></li>
              <li><Link href="/catalogue" className="text-gray-400 hover:text-white transition-colors">Catalogue</Link></li>
              <li><Link href="/collections" className="text-gray-400 hover:text-white transition-colors">Collections</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">À propos</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Service Client */}
          <div>
            <h4 className="font-semibold text-white mb-4">Service Client</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/account" className="text-gray-400 hover:text-white transition-colors">Mon Compte</Link></li>
              <li><Link href="/guide-tailles" className="text-gray-400 hover:text-white transition-colors">Guide des Tailles</Link></li>
              <li><Link href="/livraison" className="text-gray-400 hover:text-white transition-colors">Livraison</Link></li>
              <li><Link href="/retours" className="text-gray-400 hover:text-white transition-colors">Retours</Link></li>
              <li><Link href="/faq" className="text-gray-400 hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center text-gray-400">
                <Mail className="h-4 w-4 mr-2" />
                contact@scpncq.re
              </li>
              <li className="flex items-center text-gray-400">
                <MapPin className="h-4 w-4 mr-2" />
                La Réunion, 974
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} SCPNCQ. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/mentions-legales" className="text-gray-400 hover:text-white transition-colors">
                Mentions Légales
              </Link>
              <Link href="/cgv" className="text-gray-400 hover:text-white transition-colors">
                CGV
              </Link>
              <Link href="/politique-confidentialite" className="text-gray-400 hover:text-white transition-colors">
                Politique de Confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
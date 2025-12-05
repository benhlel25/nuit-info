import React from 'react';
import { Github, Twitter, Instagram, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-nuit-dark border-t border-nuit-cyan/20 pt-12 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold text-nuit-cyan mb-4 neon">La Nuit de l'Info 2025</h3>
            <p className="text-gray-400 mb-4 max-w-md">
              Le Village Numérique Résistant : David contre Goliath. Ensemble pour un numérique inclusif, responsable et durable.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Liens Rapides</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/about" className="hover:text-nuit-cyan transition-colors">À propos</a></li>
              <li><a href="/participate" className="hover:text-nuit-cyan transition-colors">Participer</a></li>
              <li><a href="/resources" className="hover:text-nuit-cyan transition-colors">Ressources</a></li>
              <li><a href="/quiz" className="hover:text-nuit-cyan transition-colors">Jeu Concours</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-nuit-cyan transition-colors"><Twitter /></a>
              <a href="#" className="text-gray-400 hover:text-nuit-cyan transition-colors"><Github /></a>
              <a href="#" className="text-gray-400 hover:text-nuit-cyan transition-colors"><Instagram /></a>
              <a href="#" className="text-gray-400 hover:text-nuit-cyan transition-colors"><Mail /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-nuit-cyan/20 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2025 La Nuit de l'Info. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

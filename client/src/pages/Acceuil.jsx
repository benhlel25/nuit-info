import React from 'react';
import { Link } from 'react-router-dom';
import ParticleBackground from '../components/ParticleBackground';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const Accueil = () => {
    // Navigation items pour la navbar
    const navigationItems = [
        { _id: '1', label: 'Accueil', url: '/accueil', icon: '🐝', isExternal: false },
        { _id: '2', label: 'Démarche', url: 'https://nird.forge.apps.education.fr/demarche/', icon: '🚸', isExternal: true },
        { _id: '3', label: 'Pilotes', url: 'https://nird.forge.apps.education.fr/pilotes/', icon: '🏫', isExternal: true },
        { _id: '4', label: 'Linux', url: 'https://nird.forge.apps.education.fr/linux/', icon: '🐧', isExternal: true },
        { _id: '5', label: 'Boîte à outils', url: 'https://nird.forge.apps.education.fr/tools/', icon: '🧰', isExternal: true },
        { _id: '6', label: 'Reconditionnement', url: 'http://localhost:5173/index.html', icon: '♻️', isExternal: true },
        { _id: '7', label: 'Collectivités', url: 'https://nird.forge.apps.education.fr/collectivites/', icon: '🏛️', isExternal: true },
        { _id: '8', label: 'Pourquoi', url: 'https://nird.forge.apps.education.fr/pourquoi/', icon: '❓', isExternal: true }
    ];

    return (
        <div className="app">
            <ParticleBackground />
            <Navigation items={navigationItems} />

            <main className="main-content">
                <div className="min-h-screen pt-20 pb-20 px-4 sm:px-6 lg:px-8">
                    <div className="container">
                        <h1 className="text-4xl font-bold mb-6 text-nuit-cyan neon">Le Reconditionnement par les Élèves</h1>
                        <p className="text-xl text-gray-300 mb-8">
                            Une démarche inclusive, responsable et durable pour le numérique dans les établissements scolaires.
                        </p>

                        <section className="mb-8">
                            <h2 className="text-2xl font-bold mb-4 text-nuit-cyan">La démarche NIRD</h2>
                            <p className="text-gray-400">
                                La démarche NIRD vise à promouvoir un numérique libre, responsable et écocitoyen dans les établissements scolaires...
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-bold mb-4 text-nuit-cyan">Inclusion, Responsabilité et Durabilité</h2>
                            <p className="text-gray-400 mb-4">
                                Inclusion : accès équitable au numérique, réduction de la fracture numérique...
                            </p>
                            <p className="text-gray-400 mb-4">
                                Responsabilité : usage raisonné et réflexif de technologies souveraines et respectueuses des données personnelles...
                            </p>
                            <p className="text-gray-400">
                                Durabilité : lutte contre l'obsolescence programmée par le choix de Linux pour l'équipement, maîtrise des coûts...
                            </p>
                        </section>

                        <section className="mt-8">
                            <h2 className="text-2xl font-bold mb-4 text-nuit-cyan">Comment Participer ?</h2>
                            <p className="text-gray-400 mb-4">
                                Pour participer à la démarche, rejoignez notre forum et commencez à reconditionner des machines dans votre établissement.
                            </p>
                            <Link to="/demarche">
                                <button className="bg-nuit-cyan text-nuit-dark px-6 py-2 rounded-full text-xl font-bold hover:bg-nuit-cyan/80 transition-colors">
                                    Découvrir la Démarche NIRD
                                </button>
                            </Link>
                        </section>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Accueil;

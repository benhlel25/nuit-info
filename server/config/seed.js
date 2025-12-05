import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Pillar from '../models/Pillar.js';
import Content from '../models/Content.js';
import Navigation from '../models/Navigation.js';

dotenv.config();

const pillarsData = [
    {
        number: 1,
        title: "Un choix inclusif",
        subtitle: "Un apprentissage actif et valorisant pour tous",
        icon: "1️⃣",
        color: "cyan",
        intro: "Mettre les élèves au cœur du reconditionnement informatique transforme une activité technique en véritable levier pédagogique.",
        features: [
            {
                title: "Apprendre en faisant",
                description: "en démontant, diagnostiquant, réparant et réinstallant des ordinateurs, puis en formant leurs pairs et même leurs professeurs, les élèves développent des compétences concrètes en informatique, bien au-delà de la simple utilisation d'outils numériques."
            },
            {
                title: "Valoriser tous les profils",
                description: "le travail en équipe (inventaire, technique, tests, documentation, communication) et le souci de la mixité permettent à chaque élève de contribuer selon ses talents."
            },
            {
                title: "Encourager l'autonomie et la confiance",
                description: "les élèves deviennent acteurs d'un projet concret qui aboutit à un résultat tangible et valorisant : un ordinateur remis en service et utilisable."
            },
            {
                title: "Réduire les inégalités",
                description: "les ordinateurs reconditionnés sont réutilisés par l'établissement, redistribués à des écoles voisines ou à des familles dans le besoin, ce qui renforce la solidarité."
            },
            {
                title: "Mobiliser la communauté éducative",
                description: "enseignants, direction, parents, collectivités locales et associations sont impliqués dans le projet, chacun trouvant un rôle et une valeur ajoutée."
            }
        ],
        conclusion: "Le reconditionnement devient une expérience collective et inclusive, bénéfique à l'ensemble de la communauté scolaire et au-delà."
    },
    {
        number: 2,
        title: "Un choix responsable",
        subtitle: "Former à la citoyenneté numérique et à l'esprit critique",
        icon: "2️⃣",
        color: "green",
        intro: "Confier aux élèves la responsabilité du reconditionnement, sous encadrement, est une manière d'enseigner la responsabilité individuelle et collective.",
        features: [
            {
                title: "Développer l'esprit d'équipe et le sens du collectif",
                description: "chaque reconditionnement nécessite coopération et organisation. Les élèves apprennent à documenter, partager et rendre compte de leur travail de manière structurée."
            },
            {
                title: "Éthique et protection des données",
                description: "en reconditionnant des ordinateurs, les élèves découvrent l'importance de l'effacement sécurisé des données et du respect de la vie privée."
            },
            {
                title: "Développer l'esprit critique",
                description: "en manipulant eux-mêmes le matériel et les logiciels, les élèves acquièrent une compréhension technique qui les rend moins dépendants des solutions toutes faites et plus capables de juger la fiabilité et l'intérêt des outils numériques."
            },
            {
                title: "Construire une culture citoyenne",
                description: "les élèves comprennent que l'informatique ne se résume pas à la consommation de produits neufs, mais qu'elle peut être pensée comme un commun numérique au service de l'éducation et de l'inclusion."
            },
            {
                title: "Réseau de partenaires",
                description: "le projet peut s'appuyer sur la contribution des entreprises locales (don d'ordinateurs), des associations de recyclage ou d'inclusion numérique, et des autres établissements scolaires du bassin territorial, avec le soutien de la collectivité."
            },
            {
                title: "Effet d'entraînement",
                description: "les partenaires et les familles voient l'école comme un acteur citoyen du territoire, capable d'impliquer les jeunes dans des projets concrets et solidaires."
            }
        ],
        conclusion: "Le reconditionnement par les élèves constitue une forte expérience éducative, qui forme à la fois des compétences techniques et des valeurs citoyennes."
    },
    {
        number: 3,
        title: "Un choix durable",
        subtitle: "Agir concrètement pour l'environnement et la sobriété numérique",
        icon: "3️⃣",
        color: "cyan",
        intro: "Le reconditionnement par les élèves n'est pas seulement une activité technique, c'est aussi une expérience de développement durable appliqué.",
        features: [
            {
                title: "Allonger la durée de vie du matériel",
                description: "en redonnant plusieurs années d'usage à des ordinateurs obsolètes, les élèves prennent conscience de l'impact écologique du matériel numérique et de l'importance du réemploi."
            },
            {
                title: "Réduire les déchets électroniques",
                description: "chaque machine sauvée est un déchet en moins, et chaque geste devient une preuve visible d'écologie numérique. Ils voient concrètement que leurs actions ont un effet positif pour la planète."
            },
            {
                title: "Sensibiliser à la sobriété numérique",
                description: "le projet donne l'occasion de discuter avec les élèves de la consommation de ressources, du recyclage et de la responsabilité environnementale liée au numérique."
            },
            {
                title: "Redistribution solidaire",
                description: "les ordinateurs reconditionnés sous Linux sont utilisés non seulement par l'établissement, mais aussi par des écoles voisines et par des familles du territoire, notamment celles qui n'ont pas les moyens d'acheter du matériel neuf."
            },
            {
                title: "Créer une dynamique collective",
                description: "l'établissement devient un acteur local du développement durable, reconnu pour ses actions concrètes et visibles au service de l'écologie et de l'inclusion."
            }
        ],
        conclusion: "Le reconditionnement par les élèves est à la fois une action éducative, écologique et solidaire, qui fait de l'établissement un pôle de responsabilité sociale et environnementale ouvert sur son territoire."
    }
];

const contentData = [
    {
        section: "introduction",
        title: "Qu'est-ce que le reconditionnement ?",
        text: "Cette page explique pourquoi le reconditionnement est au cœur de la démarche NIRD. Mais elle n'explique pas comment s'y prendre. Nous proposerons bientôt de la documentation à ce sujet. Et en attendant, rendez-vous sur nos forums Tchap pour en discuter.\n\nLe reconditionnement de PC désigne le processus de remise en état d'ordinateurs non-neufs pour leur donner une seconde vie, tout en garantissant leur bon fonctionnement et leur conformité aux besoins des utilisateurs.\n\nLe reconditionnement en logiciels libres sous système d'exploitation libre Linux est l'une des actions clés de la démarche NIRD. Cela peut se faire par des adultes de l'établissement. Mais nous encourageons les collèges et lycées à monter des projets de reconditionnement réalisés par les élèves eux-mêmes car cela coche de nombreuses cases de la démarche.",
        infoBox: {
            title: "En pratique, cela consiste à :",
            items: [
                "Récupérer des ordinateurs usagés (particuliers, entreprises, administrations)",
                "Effacer toutes les données personnelles pour garantir la confidentialité",
                "Nettoyer et réparer les composants matériels (écran, clavier, batterie, etc.)",
                "Tester et remplacer si nécessaire les pièces défectueuses",
                "Réinstaller un système d'exploitation, par exemple Linux, et des logiciels de base"
            ]
        }
    },
    {
        section: "hero",
        title: "Le Reconditionnement",
        text: "par les Élèves"
    },
    {
        section: "cta",
        title: "Rejoignez la Résistance Numérique",
        text: "Discutez avec la communauté NIRD et découvrez comment mettre en place le reconditionnement dans votre établissement."
    }
];

const navigationData = [
    { icon: "🐝", label: "Accueil", url: "https://nird.forge.apps.education.fr/index.html", order: 1, isExternal: true },
    { icon: "🚸", label: "Démarche", url: "https://nird.forge.apps.education.fr/demarche/", order: 2, isExternal: true },
    { icon: "🏫", label: "Pilotes", url: "https://nird.forge.apps.education.fr/pilotes/", order: 3, isExternal: true },
    { icon: "🐧", label: "Linux", url: "https://nird.forge.apps.education.fr/linux/", order: 4, isExternal: true },
    { icon: "🧰", label: "Boîte à outils", url: "https://nird.forge.apps.education.fr/tools/", order: 5, isExternal: true },
    { icon: "♻️", label: "Reconditionnement", url: "/", order: 6, isExternal: false },
    { icon: "🏛️", label: "Collectivités", url: "https://nird.forge.apps.education.fr/collectivites/", order: 7, isExternal: true },
    { icon: "❓", label: "Pourquoi", url: "https://nird.forge.apps.education.fr/pourquoi/", order: 8, isExternal: true }
];

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        await Pillar.deleteMany({});
        await Content.deleteMany({});
        await Navigation.deleteMany({});
        console.log('🗑️  Cleared existing data');

        // Insert new data
        await Pillar.insertMany(pillarsData);
        console.log('✅ Inserted pillars');

        await Content.insertMany(contentData);
        console.log('✅ Inserted content');

        await Navigation.insertMany(navigationData);
        console.log('✅ Inserted navigation');

        console.log('🎉 Database seeded successfully!');

        // Disconnect
        await mongoose.disconnect();
        console.log('👋 Disconnected from MongoDB');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();

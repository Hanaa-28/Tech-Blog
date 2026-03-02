export interface Articles {
  id: number;
  title: string;
  author: string;
  category: string;
  content: string;
  image: string;
}

export const articles: Articles[] = [
  // Intelligence Artificielle
  {
    id: 1,
    title: "Introduction à l'IA générative",
    author: "Ali",
    category: "Intelligence Artificielle",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
    content: "Comprendre les bases de l'IA générative et ses applications..."
  },
  {
    id: 2,
    title: "Les chatbots modernes",
    author: "Hanaa",
    category: "Intelligence Artificielle",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&q=80",
    content: "Comment les chatbots transforment la relation client..."
  },
  {
    id: 3,
    title: "IA et santé : un futur prometteur",
    author: "Nadia",
    category: "Intelligence Artificielle",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
    content: "Les usages de l'IA dans le diagnostic médical..."
  },
  {
    id: 4,
    title: "Éthique et IA",
    author: "Karim",
    category: "Intelligence Artificielle",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80",
    content: "Les enjeux éthiques liés à l'intelligence artificielle..."
  },
  {
    id: 5,
    title: "IA et éducation",
    author: "Mariam",
    category: "Intelligence Artificielle",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
    content: "Comment l'IA révolutionne l'apprentissage..."
  },

  // Développement Web
  {
    id: 6,
    title: "Next.js : guide complet",
    author: "Jean",
    category: "Développement Web",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80",
    content: "Un framework moderne pour créer des applications web..."
  },
  {
    id: 7,
    title: "Les tendances UI/UX 2026",
    author: "Sarah",
    category: "Développement Web",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&q=80",
    content: "Les principes de design qui dominent cette année..."
  },
  {
    id: 8,
    title: "React Hooks avancés",
    author: "Oumar",
    category: "Développement Web",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80",
    content: "Approfondir l'utilisation de useState et useEffect..."
  },
  {
    id: 9,
    title: "Tailwind CSS et DaisyUI",
    author: "Fatou",
    category: "Développement Web",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    content: "Créer des interfaces modernes et responsives..."
  },
  {
    id: 10,
    title: "API REST vs GraphQL",
    author: "Issa",
    category: "Développement Web",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80",
    content: "Comparatif des deux approches pour les développeurs..."
  },

  // Cybersécurité
  {
    id: 11,
    title: "Protéger ses données personnelles",
    author: "Claire",
    category: "Cybersécurité",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80",
    content: "Les bonnes pratiques pour sécuriser vos informations..."
  },
  {
    id: 12,
    title: "Les attaques phishing en 2026",
    author: "David",
    category: "Cybersécurité",
    image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&q=80",
    content: "Comment reconnaître et éviter les arnaques..."
  },
  {
    id: 13,
    title: "VPN et confidentialité",
    author: "Aïcha",
    category: "Cybersécurité",
    image: "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=600&q=80",
    content: "Pourquoi utiliser un VPN pour protéger sa vie privée..."
  },
  {
    id: 14,
    title: "Sécurité des applications mobiles",
    author: "Karim",
    category: "Cybersécurité",
    image: "https://images.unsplash.com/photo-1601132359864-c974e79890ac?w=600&q=80",
    content: "Les risques liés aux applis et comment les éviter..."
  },
  {
    id: 15,
    title: "Blockchain et sécurité",
    author: "Salif",
    category: "Cybersécurité",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&q=80",
    content: "Comment la blockchain renforce la sécurité des données..."
  },

  // Gadgets & Innovations
  {
    id: 16,
    title: "Top 5 smartphones 2026",
    author: "Julie",
    category: "Gadgets & Innovations",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
    content: "Les modèles les plus performants du marché..."
  },
  {
    id: 17,
    title: "Montres connectées : nouvelles fonctionnalités",
    author: "Mohamed",
    category: "Gadgets & Innovations",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80",
    content: "Les innovations dans le domaine des wearables..."
  },
  {
    id: 18,
    title: "Casques VR immersifs",
    author: "Nadia",
    category: "Gadgets & Innovations",
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=600&q=80",
    content: "Les casques qui révolutionnent l'expérience virtuelle..."
  },
  {
    id: 19,
    title: "Drones intelligents",
    author: "Ali",
    category: "Gadgets & Innovations",
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&q=80",
    content: "Les drones modernes et leurs applications variées..."
  },
  {
    id: 20,
    title: "Maison connectée",
    author: "Hanaa",
    category: "Gadgets & Innovations",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    content: "Comment les objets connectés transforment le quotidien..."
  }
];


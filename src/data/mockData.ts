export interface Coach {
  id: number;
  name: string;
  discipline: string;
  location: string;
  rating: number;
  reviews: number;
  price: number;
  image: string;
  badge: string;
}

export interface Discipline {
  id: number;
  name: string;
  description: string;
  image: string;
  coaches: number;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  avatar: string;
  rating: number;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export const coaches: Coach[] = [
  {
    id: 1,
    name: 'Karim Benali',
    discipline: 'Boxe anglaise',
    location: 'Paris 11e',
    rating: 4.9,
    reviews: 127,
    price: 55,
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&q=80',
    badge: 'Top coach',
  },
  {
    id: 2,
    name: 'Sophie Laurent',
    discipline: 'MMA',
    location: 'Lyon',
    rating: 4.8,
    reviews: 89,
    price: 60,
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&q=80',
    badge: 'Certifiee',
  },
  {
    id: 3,
    name: 'Thomas Nguyen',
    discipline: 'Muay Thai',
    location: 'Marseille',
    rating: 5.0,
    reviews: 64,
    price: 50,
    image: 'https://images.unsplash.com/photo-1599058945522-28d584b6f53f?w=600&q=80',
    badge: 'Expert',
  },
  {
    id: 4,
    name: 'Elena Rodriguez',
    discipline: 'Judo',
    location: 'Bordeaux',
    rating: 4.7,
    reviews: 43,
    price: 45,
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&q=80',
    badge: 'Nouveau',
  },
];

export const disciplines: Discipline[] = [
  {
    id: 1,
    name: 'Boxe',
    description: 'Technique, cardio et self-defense avec des coachs certifies.',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=800&q=80',
    coaches: 142,
  },
  {
    id: 2,
    name: 'MMA',
    description: 'Arts martiaux mixtes pour tous les niveaux, debutant a pro.',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=800&q=80',
    coaches: 98,
  },
  {
    id: 3,
    name: 'Muay Thai',
    description: 'L art des huit membres, puissance et agilite.',
    image: 'https://images.unsplash.com/photo-1599058945522-28d584b6f53f?w=800&q=80',
    coaches: 76,
  },
  {
    id: 4,
    name: 'Jiu-Jitsu',
    description: 'Grappling au sol, controle et soumissions techniques.',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=800&q=80',
    coaches: 54,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Julie M.',
    role: 'Cliente depuis 6 mois',
    text: 'J ai trouve mon coach de boxe en 10 minutes. Les seances sont incroyables et la reservation est ultra simple.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marc D.',
    role: 'Coach MMA certifie',
    text: 'NEED m a permis de developper ma clientele en independant. L interface est fluide et professionnelle.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    rating: 5,
  },
  {
    id: 3,
    name: 'Amina K.',
    role: 'Cliente Muay Thai',
    text: 'La recherche par discipline et localisation est parfaite. J adore les avis verifies des autres sportifs.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    rating: 5,
  },
];

export const stats: Stat[] = [
  { label: 'Coachs actifs', value: 1200, suffix: '+' },
  { label: 'Seances reservees', value: 45000, suffix: '+' },
  { label: 'Villes couvertes', value: 85, suffix: '' },
  { label: 'Note moyenne', value: 4.8, suffix: '/5' },
];

export const steps = [
  {
    number: '01',
    title: 'Creez votre profil',
    description: 'Inscrivez-vous en tant que client ou coach en quelques secondes.',
  },
  {
    number: '02',
    title: 'Trouvez votre coach',
    description: 'Filtrez par discipline, localisation, prix et disponibilites.',
  },
  {
    number: '03',
    title: 'Reservez et progressez',
    description: 'Choisissez un creneau, payez en securite et commencez a vous entrainer.',
  },
];

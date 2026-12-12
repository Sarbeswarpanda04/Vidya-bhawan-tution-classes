export interface TeacherProfile {
  id: string;
  name: string;
  aliases: string[];
  role: string;
  subjects: string[];
  /** Path to a fixed portrait in `public/teachers/`, or an empty string to show initials. */
  photoUrl: string;
  initials: string;
  accentGradient: string;
  badgeColor: string;
  bio: string;
  highlights: string[];
  medium: string;
}

export const TEACHERS: TeacherProfile[] = [
  {
    id: 'kahnu-sir',
    name: 'Kahnu Sir',
    aliases: ['kahnu sir', 'kanhu sir', 'kanhu'],
    role: 'Lead Mathematics & Physical Science Faculty',
    subjects: ['Mathematics', 'Physical Science'],
    photoUrl: '/teachers/kahnu-sir.jpg',
    initials: 'KS',
    accentGradient: 'from-red-600 via-rose-500 to-orange-500',
    badgeColor: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
    bio: 'Specializes in breaking down complex Class 10 Algebra equations and Physical Science chemical reactions into simple, intuitive Odia & English steps.',
    highlights: [
      'Sarala Saha Samikarana & Ex 1(a) Series',
      'Rasayanika Pratikriya o Samikarana',
      'Step-by-step Board Exam Problem Solving',
    ],
    medium: 'Odia & English',
  },
  {
    id: 'swapna-sankar-sir',
    name: 'Swapna Sankar Sir',
    aliases: ['swapna sankar sir', 's shankar sir', 's sankar sir', 'shankar sir'],
    role: 'Geography & History Specialist',
    subjects: ['Geography', 'History'],
    photoUrl: '/teachers/swapna-sankar-sir.jpg',
    initials: 'SS',
    accentGradient: 'from-indigo-600 via-blue-600 to-cyan-500',
    badgeColor: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    bio: 'Known for high-yield BSE Odisha Social Science revision capsules and Top-10 exam question series that help students score maximum marks in Geography and History.',
    highlights: [
      'Sambala o Tahara Bikasa (Geography)',
      'Class 10 History Most Important Questions',
      'Quick Revision YouTube Shorts Series',
    ],
    medium: 'Odia & English',
  },
  {
    id: 'naran-sir',
    name: 'Naran Sir',
    aliases: ['naran sir', 'naran'],
    role: 'English & Language Faculty',
    subjects: ['English & Grammar'],
    photoUrl: '/teachers/naran-sir.jpg',
    initials: 'NS',
    accentGradient: 'from-violet-600 via-purple-600 to-fuchsia-500',
    badgeColor: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    bio: 'Focuses on English grammar accuracy, prepositions, comprehension, and structured board-exam writing skills tailored for Odia-medium and English-medium learners.',
    highlights: [
      'English Grammar & Preposition Mastery',
      'Prose, Poetry & Unseen Passage Strategy',
      'Weekly Practice Polls & Writing Workshops',
    ],
    medium: 'English & Odia',
  },
  {
    id: 'abinash-sir',
    name: 'Abinash Sir',
    aliases: ['abinash sir', 'abinash'],
    role: 'Life Science (Biology) Faculty',
    subjects: ['Life Science'],
    photoUrl: '/teachers/abinash-sir.jpg',
    initials: 'AS',
    accentGradient: 'from-emerald-600 via-green-600 to-teal-500',
    badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    bio: 'Teaches Class 10 Life Science with visual clarity—connecting diagrams, processes like Aloka Prakriya and Andhakara Prakriya, and memory hooks for board exams.',
    highlights: [
      'Posana (Nutrition) 5-Part Complete Series',
      'Aloka Prakriya & Andhakara Prakriya',
      'Diagram-Focused Matric Exam Prep',
    ],
    medium: 'Odia & English',
  },
  {
    id: 'nirbhaya-sir',
    name: 'Nirbhaya Sir',
    aliases: ['nirbhaya sir', 'nirbhaya'],
    role: 'Academic Mentor & Science/Doubt Faculty',
    subjects: ['Science Doubt Solving', 'Exam Strategy'],
    photoUrl: '/teachers/nirbhaya-sir.jpg',
    initials: 'NB',
    accentGradient: 'from-amber-600 via-orange-500 to-yellow-500',
    badgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    bio: 'Guides students through regular doubt-clearing clinics, mock test analysis, and disciplined daily revision routines for confident Class 10 board performance.',
    highlights: [
      '1-on-1 Concept & Doubt Resolution',
      'Weekly Mock Tests & Answer Sheet Review',
      'BSE Odisha Matric Exam Time Management',
    ],
    medium: 'Odia & English',
  },
];

export interface QuizQuestion {
  id: string;
  subject: string;
  sourceLabel: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  relatedVideoId?: string;
}

export const PRACTICE_QUIZZES: QuizQuestion[] = [
  {
    id: 'yt-poll-english-1',
    subject: 'English & Grammar',
    sourceLabel: 'From YouTube Community Poll (62+ votes)',
    question: 'My brother lived _____ Delhi.',
    options: ['at', 'in', 'on', 'into'],
    correctIndex: 1,
    explanation:
      'Use "in" before large cities, states, and countries (e.g., "lived in Delhi"). "At" is typically used for smaller specific points or small towns.',
  },
  {
    id: 'yt-poll-bio-1',
    subject: 'Life Science',
    sourceLabel: 'From YouTube Community Poll (56+ votes)',
    question: 'Which organelle is known as the "Power house of the cell"?',
    options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi Apparatus'],
    correctIndex: 2,
    explanation:
      'Mitochondria generate most of the cell’s supply of ATP (adenosine triphosphate), used as a source of chemical energy.',
    relatedVideoId: 'x-nUn1wwjW8',
  },
  {
    id: 'life-sci-posana-1',
    subject: 'Life Science',
    sourceLabel: 'Posana Chapter 1 (Abinash Sir)',
    question: 'Where does the Light Reaction (Aloka Prakriya) of photosynthesis take place?',
    options: ['Stroma of Chloroplast', 'Grana / Thylakoid membrane', 'Cytoplasm', 'Nucleoplasm'],
    correctIndex: 1,
    explanation:
      'Aloka Prakriya (Light Reaction) occurs in the grana/thylakoids of chloroplasts, whereas Andhakara Prakriya (Dark Reaction) occurs in the stroma.',
    relatedVideoId: '6xtQYrshawc',
  },
  {
    id: 'math-samikarana-1',
    subject: 'Mathematics',
    sourceLabel: 'Sarala Saha Samikarana (Kahnu Sir)',
    question: 'If a₁/a₂ ≠ b₁/b₂ for two linear equations a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0, how many solutions exist?',
    options: ['No solution', 'Infinitely many solutions', 'Exactly one unique solution', 'Two solutions'],
    correctIndex: 2,
    explanation:
      'When a₁/a₂ ≠ b₁/b₂, the two lines intersect at a single point, giving a unique (ananya) solution — consistent and independent.',
    relatedVideoId: 'NQ9NThJ-B0s',
  },
  {
    id: 'phy-sci-ch1',
    subject: 'Physical Science',
    sourceLabel: 'Rasayanika Pratikriya (Kahnu Sir)',
    question: 'Which law requires us to balance a chemical equation (Rasayanika Samikarana)?',
    options: [
      'Law of Constant Volume',
      'Law of Conservation of Mass',
      'Ohm’s Law',
      'Boyle’s Law',
    ],
    correctIndex: 1,
    explanation:
      'According to the Law of Conservation of Mass, total mass of reactants must equal total mass of products, so atoms of each element are balanced on both sides.',
    relatedVideoId: 'ox0Ey6HhHWg',
  },
  {
    id: 'geo-sambala-1',
    subject: 'Geography',
    sourceLabel: 'Sambala o Tahara Bikasa (Swapna Sankar Sir)',
    question: 'Which of the following is an example of a Renewable Resource (Nabikarana Yogya Sambala)?',
    options: ['Coal', 'Petroleum', 'Solar Energy', 'Natural Gas'],
    correctIndex: 2,
    explanation:
      'Solar energy is naturally replenished continuously and is a prime example of a renewable resource, unlike fossil fuels.',
    relatedVideoId: 'YVpxqGmyFU4',
  },
];

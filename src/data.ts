import { Subject, PricingCard, ContactPerson } from './types';

import mathTextbook from './assets/images/math_textbook_1780298929367.png';
import economicsTextbook from './assets/images/economics_textbook_1780298945116.png';
import studyJournal from './assets/images/study_journal_1780298961260.png';

export const SUBJECTS: Subject[] = [
  {
    id: 'math',
    name: 'Mathematics',
    levels: ['O-Level', 'A-Level'],
    description: 'Master core equations, calculus, algebra, and geometry with interactive step-by-step guidance.',
    iconName: 'Calculator',
  },
  {
    id: 'stats',
    name: 'Statistics',
    levels: ['A-Level'],
    description: 'Understand probability distributions, hypothesis testing, correlation, and data representations.',
    iconName: 'BarChart2',
  },
  {
    id: 'accounting',
    name: 'Accounting',
    levels: ['O-Level', 'A-Level'],
    description: 'Develop solid bookkeeping skills, double-entry ledgers, final accounts, and financial analysis.',
    iconName: 'FileSpreadsheet',
  },
  {
    id: 'economics',
    name: 'Economics',
    levels: ['O-Level', 'A-Level'],
    description: 'Explore micro and macro trends, market dynamics, fiscal policy, development economics, and theory.',
    iconName: 'TrendingUp',
  },
  {
    id: 'business',
    name: 'Business Studies',
    levels: ['O-Level', 'A-Level'],
    description: 'Learn enterprise operations, marketing matrices, legal frameworks, finance dynamics, and human resource structures.',
    iconName: 'Briefcase',
  },
];

export const PRICING_CARDS: PricingCard[] = [
  {
    id: 'olevel',
    title: 'Ordinary Level (O-Level)',
    price: '$10',
    subjects: ['Mathematics', 'Accounting', 'Economics', 'Business Studies'],
  },
  {
    id: 'alevel',
    title: 'Advanced Level (A-Level)',
    price: '$15',
    subjects: ['Mathematics', 'Statistics', 'Accounting', 'Economics', 'Business Studies'],
  },
];

export const CONTACT_PEOPLE: ContactPerson[] = [
  {
    name: 'Lawrence',
    phone: '+263 77 467 5739',
    link: 'https://wa.me/263774675739',
    avatarColor: 'bg-indigo-600',
  },
  {
    name: 'Kennedy',
    phone: '+263 78 094 7319',
    link: 'https://wa.me/263780947319',
    avatarColor: 'bg-purple-600',
  },
];

export const GALLERY_IMAGES = [
  {
    id: 'math-book',
    title: 'Mathematics Textbook',
    src: mathTextbook,
    category: 'Syllabus Core',
  },
  {
    id: 'econ-book',
    title: 'Economics Textbook',
    src: economicsTextbook,
    category: 'Reference Manual',
  },
  {
    id: 'journal-study',
    title: 'Study Journal',
    src: studyJournal,
    category: 'Progress Tracker',
  },
];

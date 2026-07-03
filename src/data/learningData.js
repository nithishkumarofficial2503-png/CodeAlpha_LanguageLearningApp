export const languages = ['English', 'Spanish', 'French', 'German', 'Japanese', 'Korean', 'Hindi', 'Tamil'];

export const categories = [
  { title: 'Animals', type: 'vocabulary' },
  { title: 'Food', type: 'vocabulary' },
  { title: 'Travel', type: 'vocabulary' },
  { title: 'Grammar', type: 'grammar' },
  { title: 'Conversation', type: 'conversation' },
  { title: 'Pronunciation', type: 'pronunciation' }
];

export const sampleLessons = [
  {
    id: 'lesson-animals-1',
    word: 'Elephant',
    translation: 'Elefante',
    pronunciation: 'EL-uh-fuhnt',
    example: 'The elephant walked slowly through the jungle.',
    difficulty: 'Easy',
    xp: 40,
    image: 'https://images.unsplash.com/photo-1519308321763-5648f53b7836?auto=format&fit=crop&w=800&q=80',
    audio: ''
  },
  {
    id: 'lesson-food-1',
    word: 'Delicious',
    translation: 'Delicioso',
    pronunciation: 'duh-LISH-uhs',
    example: 'The pasta was delicious and full of flavor.',
    difficulty: 'Medium',
    xp: 55,
    image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=80',
    audio: ''
  },
  {
    id: 'lesson-travel-1',
    word: 'Airport',
    translation: 'Aeropuerto',
    pronunciation: 'AIR-port',
    example: 'We arrived at the airport early for our flight.',
    difficulty: 'Easy',
    xp: 35,
    image: 'https://images.unsplash.com/photo-1517457373958-d66ea5693d5e?auto=format&fit=crop&w=800&q=80',
    audio: ''
  }
];

export const flashcards = sampleLessons.map((lesson) => ({
  id: lesson.id,
  front: lesson.word,
  back: {
    meaning: lesson.translation,
    translation: lesson.translation,
    pronunciation: lesson.pronunciation,
    example: lesson.example
  }
}));

export const quizQuestions = [
  {
    id: 'quiz-1',
    type: 'multiple-choice',
    question: 'What does elephant mean in Spanish?',
    options: ['Elefante', 'Gato', 'Perro', 'Toro'],
    answer: 'Elefante'
  },
  {
    id: 'quiz-2',
    type: 'fill-in-the-blank',
    question: 'The ____ is large and grey.',
    answer: 'elephant'
  },
  {
    id: 'quiz-3',
    type: 'match-pair',
    pairs: [
      { left: 'Airport', right: 'Aeropuerto' },
      { left: 'Food', right: 'Comida' }
    ]
  }
];

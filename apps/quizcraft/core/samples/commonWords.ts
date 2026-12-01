import type { Quiz, QuizAnswer } from '../quiz';

// Top 100 most common English words (Fry word list)
const WORDS: string[] = [
  'the', 'of', 'and', 'a', 'to', 'in', 'is', 'you', 'that', 'it',
  'he', 'was', 'for', 'on', 'are', 'as', 'with', 'his', 'they', 'I',
  'at', 'be', 'this', 'have', 'from', 'or', 'one', 'had', 'by', 'words',
  'but', 'not', 'what', 'all', 'were', 'we', 'when', 'your', 'can', 'said',
  'there', 'use', 'an', 'each', 'which', 'she', 'do', 'how', 'their', 'if',
  'will', 'up', 'other', 'about', 'out', 'many', 'then', 'them', 'these', 'so',
  'some', 'her', 'would', 'make', 'like', 'him', 'into', 'time', 'has', 'look',
  'two', 'more', 'write', 'go', 'see', 'number', 'no', 'way', 'could', 'people',
  'my', 'than', 'first', 'water', 'been', 'call', 'who', 'oil', 'its', 'now',
  'find', 'long', 'down', 'day', 'did', 'get', 'come', 'made', 'may', 'part',
];

const answers: QuizAnswer[] = WORDS.map((word, i) => ({
  id: `word-${i + 1}`,
  display: word,
  accept: [word],
}));

export const commonWordsQuiz: Quiz = {
  id: 'common-english-words',
  title: '100 Most Common English Words',
  description: 'Can you name the 100 most frequently used words in the English language? Type each word to cross it off.',
  timeLimitSec: 600,
  board: { type: 'list' },
  answers,
};

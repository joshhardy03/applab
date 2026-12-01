/**
 * Oscar Best Picture Winners — name the films that won Best Picture since 1990.
 */
import type { Quiz } from '../quiz';

// [film title, year, ...aliases]
const RAW: [string, number, ...string[]][] = [
  ['Dances with Wolves', 1990],
  ['The Silence of the Lambs', 1991, 'Silence of the Lambs'],
  ['Unforgiven', 1992],
  ['Schindler\'s List', 1993, 'Schindlers List'],
  ['Forrest Gump', 1994],
  ['Braveheart', 1995],
  ['The English Patient', 1996, 'English Patient'],
  ['Titanic', 1997],
  ['Shakespeare in Love', 1998],
  ['American Beauty', 1999],
  ['Gladiator', 2000],
  ['A Beautiful Mind', 2001, 'Beautiful Mind'],
  ['Chicago', 2002],
  ['The Lord of the Rings: The Return of the King', 2003, 'Return of the King', 'Lord of the Rings'],
  ['Million Dollar Baby', 2004],
  ['Crash', 2005],
  ['The Departed', 2006, 'Departed'],
  ['No Country for Old Men', 2007],
  ['Slumdog Millionaire', 2008],
  ['The Hurt Locker', 2009, 'Hurt Locker'],
  ['The King\'s Speech', 2010, 'Kings Speech'],
  ['The Artist', 2011],
  ['Argo', 2012],
  ['12 Years a Slave', 2013, 'Twelve Years a Slave'],
  ['Birdman', 2014],
  ['Spotlight', 2015],
  ['Moonlight', 2016],
  ['The Shape of Water', 2017, 'Shape of Water'],
  ['Green Book', 2018],
  ['Parasite', 2019],
  ['Nomadland', 2020],
  ['CODA', 2021],
  ['Everything Everywhere All at Once', 2022, 'EEAAO'],
  ['Oppenheimer', 2023],
  ['Anora', 2024],
];

export const oscarBestPictureQuiz: Quiz = {
  id: 'oscar-best-picture',
  title: 'Oscar Best Picture Winners (1990–2024)',
  description: 'Name the 35 films that won the Academy Award for Best Picture since 1990.',
  timeLimitSec: 480,
  board: { type: 'list' },
  answers: RAW.map(([title, year, ...aliases]) => ({
    id: String(title).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    display: `${title} (${year})`,
    accept: [String(title), ...aliases],
  })),
};

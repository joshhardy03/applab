/**
 * Premier League 2024/25 clubs — quick, fun `list` quiz.
 * Short names / nicknames all accepted.
 */
import type { Quiz, QuizAnswer } from '../quiz';

// [canonicalName, ...aliases]
const RAW: [string, ...string[]][] = [
  ['Arsenal', 'The Gunners'],
  ['Aston Villa', 'Villa'],
  ['Bournemouth', 'AFC Bournemouth', 'The Cherries'],
  ['Brentford', 'The Bees'],
  ['Brighton', 'Brighton & Hove Albion', 'Brighton and Hove Albion', 'The Seagulls'],
  ['Chelsea', 'The Blues'],
  ['Crystal Palace', 'Palace', 'The Eagles'],
  ['Everton', 'The Toffees'],
  ['Fulham', 'The Cottagers'],
  ['Ipswich Town', 'Ipswich', 'The Tractor Boys'],
  ['Leicester City', 'Leicester', 'The Foxes'],
  ['Liverpool', 'The Reds'],
  ['Manchester City', 'Man City'],
  ['Manchester United', 'Man Utd', 'Man United'],
  ['Newcastle United', 'Newcastle', 'The Magpies'],
  ['Nottingham Forest', 'Forest', 'Notts Forest'],
  ['Southampton', 'The Saints'],
  ['Tottenham Hotspur', 'Tottenham', 'Spurs'],
  ['West Ham United', 'West Ham', 'The Hammers'],
  ['Wolverhampton Wanderers', 'Wolves'],
];

const answers: QuizAnswer[] = RAW.map(([name, ...aliases], i) => ({
  id: `pl-${i + 1}`,
  display: name,
  accept: [name, ...aliases],
}));

export const premierLeagueQuiz: Quiz = {
  id: 'premier-league-2425',
  title: 'Premier League clubs 2024/25',
  description: 'Name all 20 clubs in the 2024/25 Premier League season.',
  timeLimitSec: 180,
  board: { type: 'list' },
  answers,
};

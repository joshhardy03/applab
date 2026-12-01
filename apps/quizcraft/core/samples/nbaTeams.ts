/**
 * NBA Teams — name all 30 current NBA franchises.
 * Accepts city name, team nickname, or common short names.
 */
import type { Quiz } from '../quiz';

// [full name, ...extra accepted answers]
const RAW: [string, ...string[]][] = [
  // Atlantic
  ['Boston Celtics', 'Celtics', 'Boston'],
  ['Brooklyn Nets', 'Nets', 'Brooklyn'],
  ['New York Knicks', 'Knicks', 'New York'],
  ['Philadelphia 76ers', '76ers', 'Sixers', 'Philadelphia'],
  ['Toronto Raptors', 'Raptors', 'Toronto'],
  // Central
  ['Chicago Bulls', 'Bulls', 'Chicago'],
  ['Cleveland Cavaliers', 'Cavaliers', 'Cavs', 'Cleveland'],
  ['Detroit Pistons', 'Pistons', 'Detroit'],
  ['Indiana Pacers', 'Pacers', 'Indiana'],
  ['Milwaukee Bucks', 'Bucks', 'Milwaukee'],
  // Southeast
  ['Atlanta Hawks', 'Hawks', 'Atlanta'],
  ['Charlotte Hornets', 'Hornets', 'Charlotte'],
  ['Miami Heat', 'Heat', 'Miami'],
  ['Orlando Magic', 'Magic', 'Orlando'],
  ['Washington Wizards', 'Wizards', 'Washington'],
  // Northwest
  ['Denver Nuggets', 'Nuggets', 'Denver'],
  ['Minnesota Timberwolves', 'Timberwolves', 'Minnesota', 'Wolves'],
  ['Oklahoma City Thunder', 'Thunder', 'Oklahoma City', 'OKC'],
  ['Portland Trail Blazers', 'Trail Blazers', 'Blazers', 'Portland'],
  ['Utah Jazz', 'Jazz', 'Utah'],
  // Pacific
  ['Golden State Warriors', 'Warriors', 'Golden State'],
  ['Los Angeles Clippers', 'Clippers', 'LA Clippers'],
  ['Los Angeles Lakers', 'Lakers', 'LA Lakers'],
  ['Phoenix Suns', 'Suns', 'Phoenix'],
  ['Sacramento Kings', 'Kings', 'Sacramento'],
  // Southwest
  ['Dallas Mavericks', 'Mavericks', 'Mavs', 'Dallas'],
  ['Houston Rockets', 'Rockets', 'Houston'],
  ['Memphis Grizzlies', 'Grizzlies', 'Memphis'],
  ['New Orleans Pelicans', 'Pelicans', 'New Orleans'],
  ['San Antonio Spurs', 'Spurs', 'San Antonio'],
];

export const nbaTeamsQuiz: Quiz = {
  id: 'nba-teams',
  title: 'NBA Teams',
  description: 'Name all 30 current NBA franchises. City name or nickname both count.',
  timeLimitSec: 360,
  board: { type: 'list' },
  answers: RAW.map(([display, ...accept]) => ({
    id: display.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    display,
    accept: [display, ...accept], // the full name always counts too
  })),
};

/**
 * Harry Potter Characters — name the 30 major characters from the HP series.
 * Accepts first name, last name, or full name.
 */
import type { Quiz } from '../quiz';

// [display, ...accepted answers]
const RAW: [string, ...string[]][] = [
  ['Harry Potter', 'Harry', 'Potter'],
  ['Hermione Granger', 'Hermione', 'Granger'],
  ['Ron Weasley', 'Ron', 'Ronald Weasley', 'Ronald'],
  ['Albus Dumbledore', 'Dumbledore', 'Albus'],
  ['Severus Snape', 'Snape', 'Severus'],
  ['Lord Voldemort', 'Voldemort', 'Tom Riddle', 'He Who Must Not Be Named', 'You Know Who'],
  ['Draco Malfoy', 'Draco', 'Malfoy'],
  ['Rubeus Hagrid', 'Hagrid', 'Rubeus'],
  ['Ginny Weasley', 'Ginny', 'Ginevra Weasley'],
  ['Neville Longbottom', 'Neville', 'Longbottom'],
  ['Luna Lovegood', 'Luna', 'Lovegood'],
  ['Sirius Black', 'Sirius', 'Padfoot'],
  ['Remus Lupin', 'Lupin', 'Remus', 'Moony'],
  ['Bellatrix Lestrange', 'Bellatrix', 'Lestrange'],
  ['Minerva McGonagall', 'McGonagall', 'Minerva'],
  ['Dobby', 'Dobby the House Elf'],
  ['Nymphadora Tonks', 'Tonks', 'Nymphadora'],
  ['Molly Weasley', 'Molly'],
  ['Arthur Weasley', 'Arthur'],
  ['Fred Weasley', 'Fred'],
  ['George Weasley', 'George'],
  ['Percy Weasley', 'Percy'],
  ['Bill Weasley', 'Bill'],
  ['Cedric Diggory', 'Cedric', 'Diggory'],
  ['Cho Chang', 'Cho'],
  ['Peter Pettigrew', 'Pettigrew', 'Peter', 'Wormtail', 'Scabbers'],
  ['James Potter', 'James', 'Prongs'],
  ['Lily Potter', 'Lily', 'Lily Evans'],
  ['Dolores Umbridge', 'Umbridge', 'Dolores'],
  ['Gilderoy Lockhart', 'Lockhart', 'Gilderoy'],
];

export const harryPotterQuiz: Quiz = {
  id: 'harry-potter-characters',
  title: 'Harry Potter Characters',
  description: 'Name the 30 major characters from the Harry Potter series.',
  timeLimitSec: 300,
  board: { type: 'list' },
  answers: RAW.map(([display, ...accept]) => ({
    id: display.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    display,
    accept: [display, ...accept], // the full name always counts too
  })),
};

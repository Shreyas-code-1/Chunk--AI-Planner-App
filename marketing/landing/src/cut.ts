/**
 * The landing page's assignment cutter.
 *
 * Minutes and days come from the app's own planner. The step names are fixed
 * lists written here: the app itself titles chunks "Part 1 of 5" today
 * (docs/decision-log.md, 24 Dec).
 */

import { inferMode } from '../../../src/planner/mode';
import { split } from '../../../src/planner/split';
import { spread } from '../../../src/planner/spread';
import type { Assignment, Dread, Mode, Prefs } from '../../../src/planner/types';

type Kind = 'lab' | 'project' | 'test' | Mode | 'other';

const KINDS: readonly (readonly [Kind, RegExp])[] = [
  ['lab', /\blabs?\b/],
  ['test', /\b(tests?|exams?|quiz(zes)?|midterms?|finals?|study|studying)\b/],
  ['project', /\b(projects?|presentations?|slides?|slideshow|posters?|models?|dioramas?)\b/],
];
const MODE_WORDS =
  /\b(essays?|papers?|responses?|reflections?|paragraphs?|drafts?|problem sets?|psets?|questions?|worksheets?|exercises?|homework|hw|read\w*|chapters?|articles?|novel|book|vocab\w*|flash ?cards?|terms)\b/;

export function kindOf(title: string): Kind {
  const text = title.toLowerCase();
  for (const [kind, pattern] of KINDS) if (pattern.test(text)) return kind;
  return MODE_WORDS.test(text) ? inferMode(text, null) : 'other';
}

const PLANNER_MODE: Record<Kind, Mode> = {
  lab: 'writing',
  project: 'writing',
  test: 'memorizing',
  other: 'reading',
  problems: 'problems',
  writing: 'writing',
  reading: 'reading',
  memorizing: 'memorizing',
};

/** First steps, the repeated middle, and the last step. */
const STEPS: Record<Kind, { first: string[]; middle: string; last: string }> = {
  writing: {
    first: ['Pick your main points', 'Find your quotes'],
    middle: 'Write section',
    last: 'Finish it, then fix it',
  },
  lab: {
    first: ['Find your notes and data', 'Write the method'],
    middle: 'Write up results, part',
    last: 'Conclusion and final check',
  },
  project: {
    first: ['Decide what you’re making', 'Find your sources'],
    middle: 'Build part',
    last: 'Finish it and check the rubric',
  },
  test: {
    first: ['List what’s on it', 'Quiz yourself once'],
    middle: 'Practice round',
    last: 'Redo what you missed',
  },
  memorizing: {
    first: ['Go through the list once'],
    middle: 'Practice round',
    last: 'Redo what you missed',
  },
  problems: {
    first: ['Do the easy ones first'],
    middle: 'Question set',
    last: 'Finish and check your answers',
  },
  reading: {
    first: ['Read the first few pages'],
    middle: 'Read part',
    last: 'Finish it and write three notes',
  },
  other: {
    first: ['Read the instructions and start'],
    middle: 'Do part',
    last: 'Finish it and check it',
  },
};

export function stepNames(kind: Kind, count: number): string[] {
  const { first, middle, last } = STEPS[kind];
  if (count === 1) return ['Do it in one go'];
  const opening = first.slice(0, count - 1);
  const middles = count - 1 - opening.length;
  return [
    ...opening,
    ...Array.from({ length: middles }, (_, i) => `${middle} ${i + 1}`),
    last,
  ];
}

export type Piece = { name: string; minutes: number; planDate: string };

const PREFS: Prefs = {
  chunkLength: 'short',
  availableStart: 16 * 60,
  availableEnd: 22 * 60,
  dailyTargetMinutes: 120,
  startStyle: 'asap',
  weekdayFactors: [1, 1, 1, 1, 1, 1, 1],
  dayCutoffHour: 3,
  bedtime: null,
};

export function cut(
  input: { title: string; minutes: number; dueAt: Date; dread: Dread },
  now: Date,
): Piece[] {
  const kind = kindOf(input.title);
  const assignment: Assignment = {
    id: 'page',
    classId: null,
    title: input.title,
    dueAt: input.dueAt,
    minutes: input.minutes,
    dread: input.dread,
    source: 'typed',
    mode: PLANNER_MODE[kind],
    firstAction: null,
  };
  const chunks = split(assignment, PREFS, { medianTaskMinutes: () => null });
  const names = stepNames(kind, chunks.length);
  return spread(assignment, chunks, PREFS, now).map((c, i) => ({
    name: names[i],
    minutes: c.plannedMinutes,
    planDate: c.planDate,
  }));
}

/** Whole years, by month only. The birth month itself counts as not yet reached. */
export function isAtLeast13(birthYear: number, birthMonth: number, now: Date): boolean {
  const months = (now.getFullYear() - birthYear) * 12 + (now.getMonth() + 1 - birthMonth);
  return months > 13 * 12;
}

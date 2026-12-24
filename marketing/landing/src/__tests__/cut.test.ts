import { cut, isAtLeast13, kindOf, stepNames } from '../cut';

const now = new Date(2027, 0, 11, 17); // Monday
const friday = new Date(2027, 0, 15, 23, 59);

describe('cut', () => {
  it('keeps every minute and never works on the due day', () => {
    for (const minutes of [30, 60, 120, 180, 300, 480])
      for (const title of ['history essay', 'bio lab report', 'spanish test', 'zzz', 'algebra worksheet'])
        for (const dread of ['fine', 'meh', 'dreading'] as const) {
          const pieces = cut({ title, minutes, dueAt: friday, dread }, now);
          expect(pieces.reduce((n, p) => n + p.minutes, 0)).toBe(minutes);
          expect(pieces.every((p) => p.name && p.planDate >= '2027-01-11' && p.planDate < '2027-01-15')).toBe(true);
          expect(new Set(pieces.map((p) => p.name)).size).toBe(pieces.length);
        }
  });

  it('puts everything tonight when it is due tomorrow', () => {
    const pieces = cut({ title: 'essay', minutes: 120, dueAt: new Date(2027, 0, 12, 23, 59), dread: 'meh' }, now);
    expect(new Set(pieces.map((p) => p.planDate))).toEqual(new Set(['2027-01-11']));
  });
});

it('recognises common assignments', () => {
  expect(kindOf('5-page history essay')).toBe('writing');
  expect(kindOf('Bio lab report')).toBe('lab');
  expect(kindOf('chem test')).toBe('test');
  expect(kindOf('read chapters 4-6')).toBe('reading');
  expect(kindOf('college applications')).toBe('other');
});

it('names one piece plainly', () => expect(stepNames('writing', 1)).toEqual(['Do it in one go']));

it('treats the thirteenth birth month as not yet 13', () => {
  expect(isAtLeast13(2014, 1, now)).toBe(false);
  expect(isAtLeast13(2013, 12, now)).toBe(true);
  expect(isAtLeast13(2014, 2, now)).toBe(false);
});

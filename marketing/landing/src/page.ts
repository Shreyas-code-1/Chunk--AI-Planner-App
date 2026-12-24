import { addDays, daysBetween, fromDateKey, planDateOf } from '../../../src/lib/planDate';
import type { Dread } from '../../../src/planner/types';
import { cut, isAtLeast13 } from './cut';

/** Filled in by build.js. Without a url the page is a preview and saves nothing. */
declare const CONFIG: { url: string; key: string; contact: string };

const $ = <T extends HTMLElement = HTMLInputElement>(id: string) => document.getElementById(id) as unknown as T;
const live = CONFIG.url !== '';
const picked = (name: string) =>
  document.querySelector<HTMLInputElement>(`input[name=${name}]:checked`)?.value ?? null;

const HEADLINES: Record<string, string> = {
  a: 'Big work feels small.',
  b: 'Stop starting at 11 pm.',
  c: 'Can’t start? Cut it up.',
};
const query = new URLSearchParams(location.search);
const headline = query.get('h') ?? '';
const variant = Object.hasOwn(HEADLINES, headline) ? headline : 'a';
const from = query.get('from') ?? '';
const source = ['tiktok', 'instagram', 'youtube'].includes(from) ? from : 'other';
$('headline').textContent = HEADLINES[variant];
$('contact').textContent = CONFIG.contact;

function store(key: string, value?: string | null): string | null {
  try {
    if (value === null) localStorage.removeItem(key);
    else if (value !== undefined) localStorage.setItem(key, value);
    return localStorage.getItem(key);
  } catch {
    return null; // Private browsing can refuse storage; the page still works.
  }
}

async function rpc(name: string, body: object): Promise<unknown> {
  const res = await fetch(`${CONFIG.url}/rest/v1/rpc/${name}`, {
    method: 'POST',
    headers: { apikey: CONFIG.key, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${name} ${res.status}`);
  return res.status === 204 ? null : res.json();
}

/** Counts each event once per browser, so totals read as people. */
function count(event: string) {
  if (!live || store(`chunk.${event}`)) return;
  store(`chunk.${event}`, '1');
  rpc('count_page_event', { p_event: event, p_headline: variant, p_source: source }).catch(() => store(`chunk.${event}`, null));
}

// ---- the cutter ----
const today = planDateOf(new Date());
const dayName = (key: string, long = false) =>
  key === today
    ? 'Tonight'
    : daysBetween(today, key) === 1
      ? 'Tomorrow'
      : fromDateKey(key).toLocaleDateString('en-US', long ? { weekday: 'short', month: 'short', day: 'numeric' } : daysBetween(today, key) < 7 ? { weekday: 'long' } : { month: 'short', day: 'numeric' });

for (let i = 1; i <= 21; i++) {
  const key = addDays(today, i);
  $<HTMLSelectElement>('due').add(new Option(dayName(key, true), key, i === 5, i === 5));
}

function show(title: string, sample: boolean) {
  const dueAt = fromDateKey($('due').value);
  dueAt.setHours(23, 59);
  const pieces = cut({ title, minutes: Number($('minutes').value), dueAt, dread: picked('dread') as Dread }, new Date());
  const biggest = Math.max(...pieces.map((p) => p.minutes));
  $('sample').textContent = sample ? 'Example: a 5-page essay due in 5 days' : title;
  $('resultTitle').textContent = pieces.length === 1 ? 'That one’s small enough already.' : `Now it’s ${pieces.length} pieces.`;
  $('rows').replaceChildren(
    ...pieces.map((piece, i) => {
      const row = document.createElement('li');
      if (i === 0) row.className = 'first';
      row.style.setProperty('--w', `${60 + (40 * piece.minutes) / biggest}%`);
      const log = document.createElement('div');
      log.className = 'log';
      const minutes = document.createElement('small');
      minutes.textContent = `${piece.minutes} min`;
      log.append(piece.name, minutes);
      const day = document.createElement('span');
      day.textContent = dayName(piece.planDate);
      row.append(log, day);
      return row;
    }),
  );
  const tonight = pieces.filter((p) => p.planDate === today).length;
  $('tonightMinutes').textContent = `${pieces[0].minutes} minutes`;
  $('tonight').textContent =
    pieces.length === 1 ? 'and it’s done.'
    : tonight === 1 ? 'That’s all for tonight.'
    : `to start, then ${tonight - 1} more tonight.`;
}

/** The page's one animation: the assignment is a whole log, he bites, it comes apart. */
function playCut(title: string) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const easing = 'cubic-bezier(.16,1,.3,1)';
  const whole = $('whole');
  whole.textContent = title;
  document.querySelectorAll('.pile, .pile *').forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
  whole.animate(
    [
      { opacity: 1, transform: 'none' }, { opacity: 1, transform: 'translateX(-6px)', offset: 0.62 },
      { opacity: 1, transform: 'translateX(6px)', offset: 0.7 }, { opacity: 1, transform: 'translateX(-6px)', offset: 0.78 },
      { opacity: 1, transform: 'none', offset: 0.86 }, { opacity: 0, transform: 'none' },
    ],
    { duration: 900 },
  );
  [...$('rows').children].forEach((row, i) =>
    row.animate(
      [{ opacity: 0, transform: `translateY(${-i * 40}px)` }, { opacity: 1, transform: 'none' }],
      { duration: 600, delay: 780 + i * 60, easing, fill: 'backwards' },
    ),
  );
}

$('cutter').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = $('title').value.trim();
  if (!title) return $('title').focus();
  show(title, false);
  playCut(title);
  $('result').focus({ preventScroll: true });
  $('result').scrollIntoView();
  count('cut');
});

// ---- the waitlist ----
const now = new Date();
for (let m = 0; m < 12; m++)
  $<HTMLSelectElement>('bmonth').add(new Option(new Date(2000, m, 1).toLocaleDateString('en-US', { month: 'long' }), String(m + 1)));
for (let y = now.getFullYear(); y >= now.getFullYear() - 90; y--) $<HTMLSelectElement>('byear').add(new Option(String(y), String(y)));

function finish(title: string, text: string, canLeave = false) {
  $('doneArt').hidden = !canLeave && live;
  $('age').hidden = true;
  $('signup').hidden = true;
  $('doneTitle').textContent = title;
  $('doneText').textContent = text;
  $('leave').hidden = !canLeave;
  $('done').hidden = false;
}
const tooYoung = () => finish('You can’t join the list yet.', 'It’s for people 13 and older. We didn’t save anything about you, and you can still cut up assignments on this page.');
const joined = () => finish('You’re on the list.', 'You’ll get one email when Chunk is out.', true);

// Remembered so that going back and changing the year doesn't get past the check.
if (store('chunk.young')) tooYoung();
else if (store('chunk.id')) joined();

$('age').addEventListener('submit', (e) => {
  e.preventDefault();
  if (isAtLeast13(Number($('byear').value), Number($('bmonth').value), new Date())) {
    $('age').hidden = true;
    $('signup').hidden = false;
    $('email').focus();
  } else {
    store('chunk.young', '1');
    tooYoung();
    $('done').focus();
  }
});

$('signup').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = $('email').value.trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    $('email').setAttribute('aria-invalid', 'true');
    $('err').textContent = 'Check your email address. It should look like name@example.com.';
    return $('email').focus();
  }
  $('email').removeAttribute('aria-invalid');
  if (!$('grade').value) {
    $('err').textContent = 'Pick your grade.';
    return $('grade').focus();
  }
  $('err').textContent = '';
  if (!live) {
    finish('This is a preview.', 'Nothing was saved. On the real page you’d be on the list now.');
    return $('done').focus();
  }
  if ($('site').value) return joined(); // Only a bot fills the hidden field.
  $('joinBtn').disabled = true;
  try {
    const id = await rpc('join_waitlist', {
      p_email: email, p_grade: $('grade').value, p_plan: picked('plan'), p_headline: variant, p_source: source, p_is_13: true,
    });
    store('chunk.id', String(id));
    joined();
    $('done').focus();
  } catch {
    $('err').textContent = 'That didn’t save. Check your connection and try again.';
  }
  $('joinBtn').disabled = false;
});

$('leave').addEventListener('click', async () => {
  const id = store('chunk.id');
  if (!id) return finish('We can’t remove you from this browser.', `Write to ${CONFIG.contact} and we’ll take you off.`);
  try {
    await rpc('leave_waitlist', { p_id: id });
    store('chunk.id', null);
    finish('You’re off the list.', 'Your email has been deleted.');
  } catch {
    $('doneText').textContent = 'That didn’t work. Check your connection and try again.';
  }
});

document.querySelectorAll<HTMLInputElement>('input[name=plan]').forEach((el) => el.addEventListener('change', () => count(`plan_${el.value}`)));

show('5-page essay', true);
count('visit');

// The log they walk on sits under their feet, whatever the heading above wraps to.
const ground = () => {
  const art = document.querySelector<HTMLElement>('.does img')!;
  $('ground').style.top = `${art.offsetTop + art.offsetHeight - 12}px`;
};
new ResizeObserver(ground).observe(document.querySelector('.does')!);

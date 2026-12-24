/* global __dirname */
// node design/mascot-v2/draw.js   writes one SVG per pose, next to this file.
//
// One beaver, drawn to the proportions of the main mascot
// (design/mascot/10-chunk-working.png). Poses change only the arms, face and prop,
// so he is the same character every time.
const fs = require('fs');
const path = require('path');

const C = { line: '#2A1712', orange: '#FC7516', shade: '#A05620', cream: '#F5D9AE', white: '#FBF7F1', bark: '#7A4526', grain: '#5B301D', wood: '#F6CE94', ring: '#D99A55', blue: '#0B6FE0', red: '#D93A2B' };
const W = 20;
const shape = (d, fill, w = W) => `<path d="${d}" fill="${fill}" stroke="${C.line}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const line = (d, w = W, color = C.line) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const oval = (x, y, rx, ry, fill, { rot = 0, w = W, stroke = C.line } = {}) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" transform="rotate(${rot} ${x} ${y})"/>`;

const tail = () => {
  const bars = [-280, -168, -56, 56, 168, 280].map((o) => `M${o - 200} -290L${o + 200} 290M${o + 200} -290L${o - 200} 290`).join('');
  return `<g transform="translate(-20 905) rotate(-28)"><clipPath id="t"><ellipse rx="200" ry="270"/></clipPath>
    <ellipse rx="200" ry="270" fill="${C.grain}"/><g clip-path="url(#t)">${line(bars, 17, C.bark)}</g><ellipse rx="200" ry="270" fill="none" stroke="${C.line}" stroke-width="${W}"/></g>`;
};

const foot = (x, flip) => `<g transform="translate(${x} 1215) scale(${flip ? -1 : 1} 1)">${shape('M-125 38C-150 -20 -95 -62 -20 -62C62 -62 112 -30 108 14C106 40 80 46 40 46H-90C-108 46 -120 46 -125 38Z', C.orange)}${line('M-72 40C-74 22 -70 10 -62 2M-18 42C-20 24 -16 12 -8 4', 13)}</g>`;

const body = () => shape('M230 640C140 760 66 900 62 1040C58 1160 180 1216 420 1216C660 1216 782 1160 778 1040C774 900 700 760 610 640Z', C.orange)
  + `<path d="M430 745C290 745 236 870 236 1000C236 1140 300 1206 430 1206C560 1206 624 1140 624 1000C624 870 570 745 430 745Z" fill="${C.cream}"/>`;

function eyes(kind) {
  if (kind === 'happy') return line('M312 452C330 372 452 372 474 452M650 442C664 372 742 372 756 442', 24);
  if (kind === 'closed') return line('M312 420C340 482 446 482 474 420M650 410C668 466 738 466 756 410', 22);
  const look = { ahead: [0, 0], up: [-8, -34], down: [-34, 26] }[kind];
  const eye = (x, rx, px) => oval(x, 425, rx, 102, C.white, { w: 9 })
    + `<clipPath id="e${x}"><ellipse cx="${x}" cy="425" rx="${rx}" ry="102"/></clipPath><g clip-path="url(#e${x})"><g transform="translate(${look[0]} ${look[1]})"><ellipse cx="${px}" cy="440" rx="${rx * 0.47}" ry="76" fill="${C.line}"/><ellipse cx="${px - rx * 0.26}" cy="406" rx="${rx * 0.17}" ry="19" fill="${C.white}"/></g></g>`
    + oval(x, 425, rx, 102, 'none', { w: 9 });
  return eye(403, 104, 440) + eye(697, 68, 722);
}

function mouth(kind) {
  const teeth = (y) => shape(`M546 ${y}H612L606 ${y + 72}C590 ${y + 80} 568 ${y + 80} 556 ${y + 72}ZM612 ${y}H672L660 ${y + 66}C646 ${y + 76} 624 ${y + 78} 606 ${y + 72}Z`, C.white, 11);
  if (kind === 'worried') return line('M624 545V572M520 632C560 584 660 580 704 622', 15);
  if (kind === 'small') return line('M624 545V584M470 572C500 604 580 606 624 584C658 600 690 594 700 572', 15) + teeth(592);
  return line('M624 545V582', 15)
    + shape('M472 572C520 602 580 598 624 582C660 596 690 592 712 570C716 660 670 712 596 712C530 712 480 660 472 572Z', '#4A1D14', 15)
    + `<path d="M524 676C560 640 640 640 672 668C652 696 626 704 596 704C566 704 542 694 524 676Z" fill="#E8604C"/>` + teeth(592);
}

function head({ look = 'ahead', face = 'smile', brow = 'flat', tilt = 0 }) {
  const ear = (x, y, r, ix, iy, ir) => oval(x, y, r, r, C.orange) + oval(ix, iy, ir, ir * 1.05, C.cream, { w: 11 });
  const b = (x, y, rx, rot) => oval(x, y, rx, 19, C.shade, { rot, w: 9 });
  return `<g transform="rotate(${tilt} 430 660)">`
    + ear(160, 235, 112, 172, 250, 58) + ear(650, 142, 98, 652, 160, 48)
    + shape('M88 660C-10 590 -8 470 66 424C82 300 150 190 330 132C290 84 340 34 398 84C402 10 490 -18 502 50C506 78 496 100 484 114C650 122 760 230 790 388C872 436 886 556 800 624C760 700 620 768 430 768C290 768 160 730 88 660Z', C.orange)
    + `<path d="M424 760C300 760 212 706 218 612C224 530 296 508 356 520C450 540 520 510 560 484C640 492 700 486 740 470C800 462 828 520 812 580C790 680 640 758 424 760Z" fill="${C.cream}"/>`
    + eyes(look)
    + `<g transform="translate(0 ${brow === 'up' ? -24 : 0})">${b(400, 284, 42, brow === 'sad' ? -24 : -10)}${b(663, 254, 32, brow === 'sad' ? 24 : 6)}</g>`
    + mouth(face)
    + shape('M548 498C560 462 676 452 686 486C690 524 650 550 616 548C580 546 546 526 548 498Z', C.line, 8)
    + line('M582 490C610 478 640 476 662 482', 14, '#7A4329')
    + '</g>';
}

/** A log lying on its side, cut face on the right. */
const log = (x, y, w, h) => {
  const r = h * 0.24;
  return shape(`M${x + r} ${y}H${x + w - r}V${y + h}H${x + r}A${r} ${h / 2} 0 0 1 ${x + r} ${y}Z`, C.bark)
    + line(`M${x + r * 1.5} ${y + h * 0.26}h${w * 0.42}M${x + w * 0.3} ${y + h * 0.72}h${w * 0.38}`, 13, C.grain)
    + oval(x + w - r, y + h / 2, r, h / 2, C.wood)
    + [0.62, 0.28].map((k) => oval(x + w - r, y + h / 2, r * k, (h / 2) * k, 'none', { stroke: C.ring, w: 9 })).join('');
};
// An arm is a thick stroke with an outline, so it bends anywhere and stays the same width.
const arm = (d) => line(d, 150) + line(d, 110, C.orange);
const paw = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(1.22)">${shape('M-62 -30C-60 -72 58 -72 64 -26C78 -4 70 22 48 26C44 56 -44 60 -56 28C-76 16 -78 -14 -62 -30Z', C.orange)}${line('M20 -14C36 -18 50 -14 58 -4M14 16C28 14 42 18 48 26', 12)}</g>`;

const flip = (x, y, rot) => `<g transform="translate(${x} ${y}) scale(-1 1)">${paw(0, 0, rot)}</g>`;
const base = () => tail() + foot(235) + foot(615, true) + body();

// Arms go under the head, which hides the shoulders. Paws go on top of everything.
const POSES = {
  // Holding a stopwatch: one piece at a time.
  timer: () => base() + shape('M396 806H464V850H396Z', C.line, 10) + oval(430, 975, 150, 150, C.blue) + oval(430, 975, 106, 106, C.white, { w: 12 })
    + `<path d="M430 975V884A91 91 0 0 1 509 1020Z" fill="${C.orange}"/>` + line('M430 975V898M430 975L494 1012', 17)
    + arm('M190 680C70 800 90 980 250 1010') + arm('M640 680C790 800 770 980 612 1010')
    + head({ look: 'down', tilt: -3 }) + paw(272, 1012, 8) + flip(590, 1012, 8),
  // Putting a piece on the week.
  week: () => {
    let grid = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) grid += `<rect x="${802 + c * 88}" y="${742 + r * 88}" width="66" height="66" rx="8" fill="${(r === 0 && c < 3) || (r === 1 && c === 0) ? C.bark : r === 1 && c === 1 ? C.orange : '#EADCCB'}"/>`;
    return tail() + foot(235) + foot(615, true)
      + shape('M760 580H1170Q1190 580 1190 600V1030Q1190 1050 1170 1050H760Q740 1050 740 1030V600Q740 580 760 580Z', C.white)
      + shape('M760 580H1170Q1190 580 1190 600V692H740V600Q740 580 760 580Z', C.red) + line('M880 546V612M1080 546V612', 26) + grid
      + body() + arm('M190 680C50 800 60 940 170 1000') + arm('M640 700C720 860 790 910 850 890')
      + head({ brow: 'up', tilt: 2 }) + paw(196, 1010, 14) + paw(884, 884, -8);
  },
  // Carrying a piece to the next day.
  carry: () => base() + arm('M180 720C-40 640 -100 380 -50 130') + arm('M650 720C870 640 950 380 900 130')
    + head({ look: 'up', brow: 'up' }) + log(-150, -170, 1150, 270) + paw(-50, 96, -70) + flip(900, 96, -70),
  // Paws up, for a finished piece.
  cheer: () => base() + arm('M190 700C40 780 -110 680 -130 500') + arm('M640 700C800 780 960 680 980 480')
    + head({ look: 'happy', brow: 'up', tilt: -4 }) + paw(-132, 456, -80) + flip(984, 436, -80),
  // The night before.
  worried: () => base() + arm('M190 680C60 820 100 1000 320 1010') + arm('M640 680C800 820 760 1000 540 1010')
    + head({ look: 'down', face: 'worried', brow: 'sad', tilt: 5 }) + paw(346, 1012, 6) + flip(514, 1012, 6),
};
const BOX = { timer: [-270, -50, 1200, 1350], week: [-270, -50, 1480, 1350], carry: [-270, -200, 1300, 1500], cheer: [-270, -70, 1360, 1370], worried: [-270, -50, 1220, 1350] };

for (const [name, draw] of Object.entries(POSES))
  fs.writeFileSync(path.join(__dirname, `${name}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${BOX[name].join(' ')}">${draw()}</svg>\n`);

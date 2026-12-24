// One entry per video. Only this file changes between videos.
// Minutes here are made up. Before posting, take them from the landing page, which
// uses the real planner (it gives a 3-hour essay 20, 35, 40, 40 and 45).
window.SCRIPTS = {
  essay: {
    hook: 'your 5-page essay is due friday',
    twist: 'so far you have the title',
    log: ['5-PAGE', 'ESSAY'],
    tasks: [
      ['pick 3 main points', 15, 'tonight'],
      ['find your quotes', 25, 'tuesday'],
      ['write pages 1 and 2', 35, 'wednesday'],
      ['write pages 3 and 4', 40, 'wednesday'],
      ['last page, then fix it', 45, 'thursday'],
    ],
  },
};

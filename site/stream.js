// Plays the streaming comparison: one event a second through Everport and through Quick Tunnel.
(() => {
  const root = document.getElementById('stream');
  if (!root || !root.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const LOOP = 10; // seconds
  const HOP = 0.45; // time from one stop to the next
  const EVENTS = [1, 2, 3, 4, 5];
  const RELEASE = 6; // when Quick Tunnel lets go of what it held
  const END = 9.5;
  const players = [];

  /** `steps` is a list of [second, styles]. */
  const play = (el, steps) => {
    const p = el.animate(
      steps.map(([at, styles]) => ({ offset: at / LOOP, ...styles })),
      { duration: LOOP * 1000, iterations: Infinity },
    );
    p.pause();
    players.push(p);
  };
  const travel = (el, times) => {
    const away = { left: '-48px', opacity: 0 };
    const hops = times.flatMap((t) => [
      [t, away],
      [t, { left: '-48px', opacity: 1 }],
      [t + HOP, { left: '100%', opacity: 1 }],
      [t + HOP, away],
    ]);
    play(el, [[0, away], ...hops, [LOOP, away]]);
  };
  const show = (el, from, to, off) =>
    play(el, [
      [0, { opacity: off }],
      [from, { opacity: off }],
      [from + 0.12, { opacity: 1 }],
      [to, { opacity: 1 }],
      [to + 0.12, { opacity: off }],
      [LOOP, { opacity: off }],
    ]);

  for (const lane of root.querySelectorAll('.lane')) {
    const held = lane.classList.contains('qt');
    const [toTunnel, toBrowser] = lane.querySelectorAll('.track i');
    travel(
      toTunnel,
      EVENTS.map((t) => t - HOP * 2),
    );
    travel(toBrowser, held ? [RELEASE - HOP] : EVENTS.map((t) => t - HOP));
    if (held) lane.querySelectorAll('.held i').forEach((dot, i) => show(dot, EVENTS[i] - HOP, RELEASE - HOP, 0));
    lane.querySelectorAll('.got li').forEach((row, i) => {
      const at = held ? RELEASE : EVENTS[i];
      show(row.firstElementChild, at, END, 0.16);
      show(row.lastElementChild, at, END, 0);
    });
  }

  // Start from the beginning each time the comparison scrolls into view.
  new IntersectionObserver(
    ([entry]) => {
      for (const p of players) {
        if (entry.isIntersecting) {
          p.currentTime = 0;
          p.play();
        } else p.pause();
      }
    },
    { threshold: 0.35 },
  ).observe(root);
})();

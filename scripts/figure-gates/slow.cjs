// A machine under heavy load from other work can take longer than the gate's
// waits for a screenshot or a measurement, and the run then ends "Browser
// measurement incomplete". FIGURE_GATE_SLOW=<n> multiplies those waits (and
// the unit tests' per-test limit in G9) by n, from 1 to 10. It changes how
// long the gate waits, never what it measures. Unset, every wait is as written.
"use strict";
function factor(env = process.env) {
  const n = Number(env.FIGURE_GATE_SLOW);
  return Number.isFinite(n) && n > 1 ? Math.min(n, 10) : 1;
}
const slow = (ms, env) => Math.round(ms * factor(env));
module.exports = { slow, factor };

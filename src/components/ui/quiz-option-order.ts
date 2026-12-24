/**
 * The order in which a quiz question draws its options, as indexes into the
 * authored option list. Scoring and feedback go by option, never by position,
 * so an order can change without touching either.
 */
export type OptionOrder = number[];

const sameOrder = (a: readonly number[], b: readonly number[]) =>
  a.length === b.length && a.every((value, position) => value === b[position]);

/**
 * A uniformly random order of `count` options (Fisher-Yates). With `previous`,
 * the result is always a different order, so a retry never repeats the
 * positions the learner has just seen. Fewer than two options have one order.
 */
export function shuffleOptionOrder(
  count: number,
  previous?: readonly number[],
  random: () => number = Math.random,
): OptionOrder {
  const order = Array.from({ length: count }, (_, index) => index);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (previous && count > 1 && sameOrder(order, previous)) {
    // Swap one random pair rather than draw again: the result is different whatever `random` returns.
    const first = Math.floor(random() * count);
    const second = (first + 1 + Math.floor(random() * (count - 1))) % count;
    [order[first], order[second]] = [order[second], order[first]];
  }
  return order;
}

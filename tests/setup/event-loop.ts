// Kept from load time, so a test that installs fake timers cannot replace it.
const realSetImmediate = setImmediate;

/**
 * Lets the worker's event loop turn once.
 *
 * Vitest gives each report from a worker to the main process ("onTaskUpdate") 60 seconds. The answer can only be read
 * when the event loop turns, and neither synchronous code nor an `await` of a promise that is already settled makes it
 * turn. A worker that is busy for longer than that fails the whole run with "[vitest-worker]: Timeout calling
 * "onTaskUpdate"" although every test passed. Await this between the items of a loop over all lessons.
 */
export const yieldToEventLoop = () => new Promise<void>((resolve) => { realSetImmediate(resolve); });

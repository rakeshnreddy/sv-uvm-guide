import { defineConfig } from 'vitest/config';
import path from 'path';
import fs from 'fs';

const stripMonacoSourcemapPlugin = {
  name: 'strip-monaco-sourcemap-comment',
  enforce: 'pre' as const,
  load(id: string) {
    if (id.includes('monaco-editor/esm/vs/base/common/marked/marked.js')) {
      const code = fs.readFileSync(id, 'utf-8').replace(/\n?\/\/#[^\n]*marked\.umd\.js\.map\s*$/, '\n');
      return { code };
    }
    return null;
  },
};

export default defineConfig({
  plugins: [stripMonacoSourcemapPlugin],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['tests/setup/vitest.setup.ts'],
    include: ['tests/**/*.{test,spec}.{ts,tsx}'],
    exclude: ['tests/e2e/**'],
    sourcemap: false,
    // CI only: the full suite has ended with "[vitest-worker]: Timeout calling onTaskUpdate" while every test
    // passed (checkpoints 51, 57 and 58). The worker's report to the main process timed out, so leave the main
    // process a core and give it less to print. It happened again at checkpoint 61 with those settings, so CI also
    // drops the tests' console output: each line is one more message from a worker to the main process.
    ...(process.env.CI ? { maxWorkers: 3, minWorkers: 1, reporters: ['dot', 'github-actions'], silent: true } : {}),

  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      // Next aliases 'server-only' per bundling layer; tests run server modules
      // directly, so point it at Next's own empty build of the marker module.
      'server-only': path.resolve(__dirname, './node_modules/next/dist/compiled/server-only/empty.js'),
    },
  },
});

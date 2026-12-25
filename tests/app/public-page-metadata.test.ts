/**
 * Every page the sitemap lists names itself: its canonical link and its og:url
 * are its own path, never the home page's. The metadata comes from the page
 * modules (`metadata` or `generateMetadata`), for static and dynamic routes.
 */
import fs from 'node:fs';
import path from 'node:path';

import type { Metadata } from 'next';
import { beforeAll, describe, expect, it, vi } from 'vitest';

import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { env } from '@/lib/env';
import { SITE_NAME } from '@/lib/site-links';
import { SOCIAL_IMAGE } from '@/lib/social-image';

import { yieldToEventLoop } from '../setup/event-loop';

// React's cache() is a server-only export; the lesson loader wraps its reader in it.
vi.mock('react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react')>();
  return { ...actual, cache: <T,>(fn: T) => fn };
});

type Params = Record<string, string | string[]>;
interface PageModule {
  metadata?: Metadata;
  generateMetadata?: (props: { params: Params; searchParams: Record<string, string> }) => Metadata | Promise<Metadata>;
}

const APP_DIR = path.resolve(__dirname, '../../src/app');
const BASE = env.APP_URL.replace(/\/+$/, '');

/** The page.tsx and params a path is served by: a static folder first, then [param], then [...param], through route groups. */
function resolveRoute(dir: string, rest: string[], params: Params = {}): { file: string; params: Params } | undefined {
  const file = path.join(dir, 'page.tsx');
  if (rest.length === 0 && fs.existsSync(file)) return { file, params };
  const folders = fs.readdirSync(dir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
  const rank = (name: string) => (name.startsWith('[...') ? 2 : name.startsWith('[') ? 1 : 0);
  for (const name of folders.sort((a, b) => rank(a) - rank(b))) {
    const next = path.join(dir, name);
    const catchAll = /^\[\.\.\.(\w+)\]$/.exec(name);
    const single = /^\[(\w+)\]$/.exec(name);
    let found: ReturnType<typeof resolveRoute>;
    if (/^\(.*\)$/.test(name)) found = resolveRoute(next, rest, params);
    else if (rest.length === 0) continue;
    else if (catchAll) found = resolveRoute(next, [], { ...params, [catchAll[1]]: rest });
    else if (single) found = resolveRoute(next, rest.slice(1), { ...params, [single[1]]: rest[0] });
    else if (name === rest[0]) found = resolveRoute(next, rest.slice(1), params);
    if (found) return found;
  }
  return undefined;
}

async function metadataOf(pathname: string): Promise<Metadata> {
  const route = resolveRoute(APP_DIR, pathname.split('/').filter(Boolean).map(decodeURIComponent));
  if (!route) throw new Error(`${pathname} has no page.tsx`);
  const page = (await import(/* @vite-ignore */ route.file)) as PageModule;
  const metadata = page.metadata ?? (await page.generateMetadata?.({ params: route.params, searchParams: {} }));
  if (!metadata) throw new Error(`${pathname} exports no metadata`);
  return metadata;
}

const sitemapPaths = sitemap().map((entry) => entry.url.slice(BASE.length) || '/');
const isLesson = (pathname: string) => /^\/curriculum\/[^/]+\/[^/]+\/[^/]+$/.test(pathname);
/** Learner pages with a public URL: not in the sitemap, and robots.txt keeps them out of search. */
const LEARNER_PAGES = ['/dashboard/review', '/assessment'];

describe('metadata of the public pages', () => {
  const all = new Map<string, Metadata>();

  // The first import of each page module compiles it, which is slow on a loaded machine.
  beforeAll(async () => {
    for (const pathname of [...sitemapPaths, ...LEARNER_PAGES]) {
      await yieldToEventLoop();
      all.set(pathname, await metadataOf(pathname));
    }
  }, 600_000);

  it('covers every kind of page in the sitemap', () => {
    expect(sitemapPaths).toEqual(
      expect.arrayContaining(['/', '/practice/setup', '/quiz/checkpoint/t1', '/interview-prep/uvm', '/practice/lab/basics-1']),
    );
    expect(sitemapPaths.filter(isLesson).length).toBeGreaterThan(100);
  });

  it('gives every sitemap page a canonical link and an og:url equal to its path', () => {
    const wrong = [...all]
      .map(([pathname, metadata]) => ({ pathname, canonical: metadata.alternates?.canonical, ogUrl: metadata.openGraph?.url }))
      .filter(({ pathname, canonical, ogUrl }) => canonical !== pathname || ogUrl !== pathname);
    expect(wrong).toEqual([]);
  });

  it('shares every page under its own title and description, with the site card', () => {
    for (const [pathname, metadata] of all) {
      const title = typeof metadata.title === 'string' ? metadata.title : (metadata.title as { absolute: string }).absolute;
      expect(title, pathname).toBeTruthy();
      expect(metadata.description, pathname).toBeTruthy();
      expect(metadata.openGraph, pathname).toMatchObject({ title, description: metadata.description, images: [SOCIAL_IMAGE] });
      // Lessons set no twitter data: X then reads their Open Graph data.
      if (isLesson(pathname)) continue;
      expect(metadata.openGraph?.siteName, pathname).toBe(SITE_NAME);
      expect(metadata.twitter, pathname).toMatchObject({ title, description: metadata.description, images: [SOCIAL_IMAGE] });
    }
  });

  it('gives no two non-lesson pages the same title or description', () => {
    const pages = [...all].filter(([pathname]) => !isLesson(pathname)).map(([, metadata]) => metadata);
    for (const key of ['title', 'description'] as const) {
      const values = pages.map((metadata) => JSON.stringify(metadata[key]));
      expect(values.filter((value, index) => values.indexOf(value) !== index), key).toEqual([]);
    }
  });

  it('keeps the learner pages out of the sitemap and disallowed in robots.txt', () => {
    const disallow = [robots().rules].flat().flatMap((rule) => [rule.disallow ?? []].flat());
    for (const pathname of LEARNER_PAGES) {
      expect(sitemapPaths).not.toContain(pathname);
      expect(disallow.some((prefix) => pathname.startsWith(prefix)), pathname).toBe(true);
    }
  });
});

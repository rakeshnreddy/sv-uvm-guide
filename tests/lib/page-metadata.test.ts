import { describe, expect, it } from 'vitest';

import { pageMetadata } from '@/lib/page-metadata';
import { SITE_NAME } from '@/lib/site-links';
import { SOCIAL_IMAGE } from '@/lib/social-image';

describe('pageMetadata', () => {
  it('gives the page its own canonical link and share data', () => {
    const share = { title: 'Set up a simulator', description: 'Install steps.', images: [SOCIAL_IMAGE] };
    expect(pageMetadata({ title: 'Set up a simulator', description: 'Install steps.', path: '/practice/setup' })).toEqual({
      title: 'Set up a simulator',
      description: 'Install steps.',
      alternates: { canonical: '/practice/setup' },
      openGraph: { ...share, type: 'website', siteName: SITE_NAME, locale: 'en_US', url: '/practice/setup' },
      twitter: { ...share, card: 'summary_large_image' },
    });
  });

  it('keeps an absolute title out of the template and shares it as plain text', () => {
    const metadata = pageMetadata({ title: { absolute: 'The site' }, description: 'About it.', path: '/' });
    expect(metadata.title).toEqual({ absolute: 'The site' });
    expect(metadata.openGraph?.title).toBe('The site');
    expect(metadata.twitter?.title).toBe('The site');
    expect(metadata.alternates?.canonical).toBe('/');
  });

  it.each(['', 'practice', '/practice/', '//example.com', '/practice#labs', '/practice?x=1', 'https://example.com/practice'])(
    'refuses %j, which is not a site path',
    (path) => {
      expect(() => pageMetadata({ title: 'T', description: 'D', path })).toThrow(/is not a site path/);
    },
  );
});

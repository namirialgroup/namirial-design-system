import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { HomeSpotlight } from '@/components/home-spotlight';
import { defaultDocsRoute, defaultVersion } from '@/lib/shared';

export const metadata: Metadata = {
  title: 'The Namirial Design System',
  description:
    'Foundations, components and patterns for building consistent Namirial products.',
};

// Set by GitHub Pages in CI (e.g. "/namirial-design-system"); stays "" locally.
// Next does NOT apply the basePath to url() in CSS, so we inject it as a CSS variable
// on <main> and reference it with var(...) in global.css.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
// The home page follows the default version. Images live in public/img/<version>/: v1 keeps
// the original names, other versions add a "-<version>" suffix (e.g. v2/background-light-v2.svg).
const bgSuffix = defaultVersion === 'v1' ? '' : `-${defaultVersion}`;
const bgDir = `${basePath}/img/${defaultVersion}`;
const bgVars = {
  '--home-bg-light': `url(${bgDir}/background-light${bgSuffix}.svg)`,
  '--home-bg-dark': `url(${bgDir}/background-dark${bgSuffix}.svg)`,
  // Spotlight easter eggs (v2 home), used as CSS masks in global.css.
  '--home-egg-mojito': `url(${basePath}/img/home/namirial-mojito.svg)`,
} as CSSProperties;

// Home links point to the default version (see `defaultVersion` in lib/shared.ts).
const sections = [
  {
    href: `${defaultDocsRoute}/accessibility`,
    title: 'Accessibility',
    description: 'How the system meets WCAG standards and inclusive-design principles.',
  },
  {
    href: `${defaultDocsRoute}/components`,
    title: 'Components',
    description: 'Buttons, forms, navigation, data display and messaging building blocks.',
  },
  {
    href: `${defaultDocsRoute}/foundation`,
    title: 'Foundation',
    description: 'Color, typography, radius, shadows and icons — the visual primitives.',
  },
  {
    href: `${defaultDocsRoute}/patterns`,
    title: 'Patterns',
    description: 'Recommended compositions for common product flows.',
  },
];

export default function HomePage() {
  return (
    <main
      className="with-bg home-main relative flex flex-1 flex-col items-center overflow-hidden px-4 py-24 text-center"
      style={bgVars}
      // The home page uses the default version's tokens (see postcss/docs-css.mjs).
      data-docs-version={defaultVersion}
    >
      {/* Cursor spotlight and the easter eggs it reveals: v2 home only. */}
      {defaultVersion === 'v2' && (
        <>
          <HomeSpotlight />
          <div className="home-eggs" aria-hidden="true">
            <span className="home-egg home-egg--mojito" />
          </div>
        </>
      )}
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-fd-primary">
        Recipe for Mojito
      </p>
      <h1 className="mb-4 max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
        The Namirial Design System
      </h1>
      <p className="mb-8 max-w-2xl text-fd-muted-foreground md:text-lg">
        Foundations, components and patterns for building consistent Namirial
        products — all driven by the tokens in <code>namirial-theme.css</code>.
      </p>
      <div className="mb-16 flex flex-wrap justify-center gap-3">
        <Link href={defaultDocsRoute} className="nm-button nm-button--accent nm-button--lg">
          Explore the docs
        </Link>
        <Link
          href={`${defaultDocsRoute}/components/actions/button`}
          className="nm-button nm-button--secondary nm-button--lg"
        >
          Browse components
        </Link>
      </div>

      <div className="grid w-full max-w-4xl gap-4 text-left sm:grid-cols-2">
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="home-spot-card rounded-xl border border-fd-border bg-fd-card p-5 transition-colors hover:bg-fd-accent"
          >
            <h2 className="mb-1 text-lg font-semibold">{s.title}</h2>
            <p className="text-sm text-fd-muted-foreground">{s.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}

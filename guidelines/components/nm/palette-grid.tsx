'use client';

import { useEffect, useState } from 'react';

// Reads --palette-* custom properties from the loaded stylesheets, so swatch values are
// never duplicated. Names come from the :root rules of every theme (each version's rules are
// scoped, e.g. `:root:where(…)`, see postcss/docs-css.mjs); values are resolved on <html>, and
// names without a value are not active on this page's version, so they are dropped.

type Vars = Record<string, string>;

const NUMERIC = /^\d+$/;
// Alpha variants are named `<step>-<n>` (e.g. --palette-surface-900-1 in themes that define them).
const ALPHA = /^\d+-\d+$/;

function readPaletteVars(): Vars {
  const names = new Set<string>();
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList | undefined;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // cross-origin sheet (e.g. fonts) — skip
    }
    if (!rules) continue;
    for (const rule of Array.from(rules) as CSSStyleRule[]) {
      if (
        rule.selectorText &&
        rule.style &&
        rule.selectorText.split(',').some((s) => /^:root(?![\w-])/.test(s.trim()))
      ) {
        for (let i = 0; i < rule.style.length; i++) {
          const prop = rule.style[i];
          if (prop.startsWith('--palette-')) names.add(prop);
        }
      }
    }
  }

  const root = getComputedStyle(document.documentElement);
  const out: Vars = {};
  for (const name of names) {
    const value = root.getPropertyValue(name).trim().toLowerCase();
    if (value) out[name] = value;
  }
  return out;
}

function titleFor(family: string, alpha: boolean): string {
  const m = family.match(/^index-(\d+)$/);
  if (m) return `Index ${m[1]}`;
  const title = family
    .split('-')
    .map((w, i) => (i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(' ');
  return alpha ? `${title} alpha` : title;
}

function stepKey(step: string): number[] {
  return step.split('-').map(Number);
}

function stepsFor(vars: Vars, family: string, alpha: boolean): { name: string; value: string }[] {
  const prefix = `--palette-${family}-`;
  const pattern = alpha ? ALPHA : NUMERIC;
  return Object.keys(vars)
    .filter((k) => k.startsWith(prefix) && pattern.test(k.slice(prefix.length)))
    .sort((a, b) => {
      const [a1, a2 = 0] = stepKey(a.slice(prefix.length));
      const [b1, b2 = 0] = stepKey(b.slice(prefix.length));
      return a1 - b1 || a2 - b2;
    })
    .map((k) => ({ name: `${family}-${k.slice(prefix.length)}`, value: vars[k] }));
}

// Values that are not plain hex (e.g. color-mix() for alpha tokens) are resolved by the browser
// on a probe element and printed as rgba(), so the caption shows the colour, not the formula.
function displayValue(value: string): string {
  if (/^#[0-9a-f]{3,8}$/.test(value)) return value;
  const probe = document.createElement('span');
  probe.style.color = value;
  document.body.appendChild(probe);
  const computed = getComputedStyle(probe).color;
  probe.remove();
  // Chrome reports color-mix() results as `color(srgb r g b / a)` with 0–1 channels.
  const m = computed.match(/^color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)$/);
  if (m) {
    const [r, g, b] = [m[1], m[2], m[3]].map((c) => Math.round(Number(c) * 255));
    const a = m[4] === undefined ? 1 : Number(m[4]);
    return a === 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${a})`;
  }
  return computed || value;
}

function isTranslucent(value: string): boolean {
  return displayValue(value).startsWith('rgba(');
}

// Checkerboard under translucent swatches, so their transparency is visible.
const CHECKER =
  'repeating-conic-gradient(var(--palette-neutral-100) 0% 25%, transparent 0% 50%) 0 0 / 12px 12px';

function detectIndexFamilies(vars: Vars): string[] {
  const set = new Set<string>();
  Object.keys(vars).forEach((k) => {
    const m = k.match(/^--palette-(index-\d+)-\d+$/);
    if (m) set.add(m[1]);
  });
  return Array.from(set).sort((a, b) => Number(a.split('-')[1]) - Number(b.split('-')[1]));
}

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <figure style={{ margin: 0, width: '108px' }}>
      <div
        style={{
          height: '52px',
          background: isTranslucent(value) ? `linear-gradient(${value}, ${value}), ${CHECKER}` : value,
          borderRadius: '6px',
          border: '1px solid var(--palette-neutral-100)',
        }}
      />
      <figcaption style={{ fontSize: '12px', lineHeight: 1.35, marginTop: '6px' }}>
        <span style={{ fontWeight: 600, display: 'block' }}>{name}</span>
        <span
          style={{
            fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
            color: 'var(--theme-foreground-muted)',
          }}
        >
          {displayValue(value)}
        </span>
      </figcaption>
    </figure>
  );
}

export function PaletteGrid({
  families,
  indexAuto,
  alpha = false,
}: {
  families?: string[];
  indexAuto?: boolean;
  /** Show only the alpha variants (`<step>-<n>`) of each family instead of the solid steps. */
  alpha?: boolean;
}) {
  const [vars, setVars] = useState<Vars | null>(null);
  useEffect(() => {
    setVars(readPaletteVars());
  }, []);

  if (!vars) {
    return <p style={{ color: 'var(--theme-foreground-muted)' }}>Loading palette…</p>;
  }

  const list = indexAuto ? detectIndexFamilies(vars) : families ?? [];

  return (
    <>
      {list.map((family) => {
        const steps = stepsFor(vars, family, alpha);
        if (!steps.length) return null;
        return (
          <div key={`${family}${alpha ? '-alpha' : ''}`} style={{ margin: '1.25rem 0' }}>
            <p style={{ fontWeight: 700, margin: '0 0 0.6rem' }}>{titleFor(family, alpha)}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              {steps.map((s) => (
                <Swatch key={s.name} name={s.name} value={s.value} />
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
}

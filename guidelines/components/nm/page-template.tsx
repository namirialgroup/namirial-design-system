import type { ReactNode } from 'react';
import { Ic } from './icon';
import { SidenavLogo } from './sidenav-logo';

// Docs-only mock of a product page, built from the real components (Sidenav, Button, Table, Avatar).
// The measures follow the Figma frames "Verifications-templates/Detail": sidenav 256px, header 80px,
// row below the title 70px, content padding 40px. Names are generic on purpose: they are the page roles.

export type PageTemplateVariant = 'home' | 'structure' | '1a' | '1b' | '2' | '3-pipe' | '3-slash' | '4';

/** Numbered marker. It sits on the top-left corner of the element that contains it, or on its bottom edge. */
export function Mk({ n, at }: { n: number; at?: 'bottom' | 'right' | 'lead' | 'foot' | 'above' | 'below' | 'inset' | 'edge' | 'logo' }) {
  return <span className={`pt-mk${at ? ` pt-mk--${at}` : ''}`}>{n}</span>;
}

function Item({ icon, label, selected }: { icon: string; label: string; selected?: boolean }) {
  return (
    <div className={`sidenav__item${selected ? ' is-selected' : ''}`}>
      <span className="sidenav__indicator" />
      <span className="sidenav__icon">
        <Ic n={icon} s={24} />
      </span>
      <span className="sidenav__label">{label}</span>
    </div>
  );
}

function Group({ icon, label, children }: { icon: string; label: string; children: ReactNode }) {
  return (
    <div className="sidenav__group is-open">
      <div className="sidenav__item">
        <span className="sidenav__indicator" />
        <span className="sidenav__icon">
          <Ic n={icon} s={24} />
        </span>
        <span className="sidenav__label">{label}</span>
        <span className="sidenav__end">
          <Ic n="chevron-up" s={16} />
        </span>
      </div>
      <div className="sidenav__sub-list">{children}</div>
    </div>
  );
}

function Sub({ label, selected }: { label: string; selected?: boolean }) {
  return (
    <div className={`sidenav__sub${selected ? ' is-selected' : ''}`}>
      <span className="sidenav__indicator" />
      {label}
    </div>
  );
}

function Nav({ variant, marked }: { variant: PageTemplateVariant; marked?: boolean }) {
  const workspace = variant === '4';
  const inGroup = variant === '1b' || variant === 'structure' || variant.startsWith('3');
  const mark = variant === 'structure' || workspace || !!marked;
  return (
    <div className="sidenav pt-nav">
      {mark && <Mk n={1} at="foot" />}
      <div className="sidenav__logo">
        <div className="sidenav__logo-stack">
          <SidenavLogo />
          <span className="sidenav__logo-tag">{workspace ? 'workspace' : 'product name'}</span>
        </div>
      </div>
      {!workspace && (
        <button type="button" className="nm-button nm-button--ghost nm-button--primary nm-button--md nm-button--icon-only sidenav__toggle" tabIndex={-1} aria-label="Collapse menu">
          <Ic n="panel-left-close" s={24} />
        </button>
      )}
      {workspace ? (
        <>
          <button type="button" className="nm-button nm-button--ghost nm-button--primary nm-button--md sidenav__back pt-rel" tabIndex={-1}>
            <Mk n={2} />
            <Ic n="arrow-left" s={24} />
            Back to main
          </button>
          <Mk n={3} at="edge" />
          <div className="sidenav__divider">Section</div>
          <Item icon="layout-dashboard" label="Overview" />
          <div className="sidenav__divider">Section</div>
          <Group icon="file-text" label="Group">
            <Sub label="Child 1" selected />
            <Sub label="Child 2" />
            <Sub label="Child 3" />
          </Group>
          <Item icon="shield-check" label="Main page" />
        </>
      ) : (
        <>
          <div className="sidenav__divider">Section</div>
          <Item icon="home" label="Homepage" selected={variant === 'home'} />
          {inGroup ? (
            <Group icon="folder" label="Main group">
              <Sub label="Direct child 1" selected />
              <Sub label="Direct child 2" />
            </Group>
          ) : (
            <Item icon="building-2" label={variant === '2' ? 'Parent page' : 'Main page 1'} selected={variant !== 'home'} />
          )}
          <Item icon="users" label="Main page 2" />
          <Item icon="settings" label="Main page 3" />
        </>
      )}
    </div>
  );
}

function User({ mark }: { mark: boolean }) {
  return (
    <div className="avt-user pt-user">
      {mark && <Mk n={2} />}
      <span className="avt-user__text">
        <span className="avt-user__name">User name</span>
        <span className="avt-user__role">Role</span>
      </span>
      <button type="button" className="avt avt--lg" tabIndex={-1} aria-label="Account menu">U</button>
    </div>
  );
}

function Title({ variant }: { variant: PageTemplateVariant }) {
  if (variant === 'structure') return <>Main group</>;
  if (variant === 'home') return <>Homepage</>;
  if (variant === '1a') return <>Main page 1</>;
  if (variant === '1b') return <>Main group</>;
  if (variant === '2') return <>Parent page</>;
  if (variant === '3-pipe')
    return (
      <span className="pt-title__text">
        Main group <span className="pt-sep">|</span> <span className="pt-child">Direct child 1</span>
      </span>
    );
  return <>Main group / Direct child 1</>;
}

function Actions() {
  return (
    <button type="button" className="nm-button nm-button--secondary nm-button--sm" tabIndex={-1}>
      Actions
      <Ic n="more-vertical" s={16} />
    </button>
  );
}

function Card({ children }: { children?: ReactNode }) {
  return (
    <div className="pt-card">
      <span className="pt-card__label">Card title</span>
      <span className="pt-card__line pt-card__line--s" />
      <div className="pt-card__grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="pt-card__cell">
            <span className="pt-card__term">Label</span>
            <span className="pt-card__line" />
          </div>
        ))}
      </div>
      {children}
    </div>
  );
}

function Filters() {
  return (
    <div className="pt-filters">
      <button type="button" className="nm-button nm-button--secondary nm-button--sm" tabIndex={-1}>
        Filter
        <Ic n="chevron-down" s={16} />
      </button>
      <button type="button" className="nm-button nm-button--secondary nm-button--sm" tabIndex={-1}>
        <Ic n="sliders-horizontal" s={16} />
        Add filter
      </button>
    </div>
  );
}

function DataTable() {
  const rows = ['Item name', 'Item name', 'Item name', 'Item name'];
  return (
    <div className="tbl-wrap">
      <table className="tbl">
        <caption className="sr-only">Items</caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Category</th>
            <th scope="col" className="tbl__actions">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r}</td>
              <td>Category</td>
              <td className="tbl__actions">
                <button type="button" className="nm-button nm-button--ghost nm-button--primary nm-button--icon-only nm-button--sm" tabIndex={-1} aria-label="Actions menu">
                  <Ic n="more-vertical" s={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Header({ variant, marked }: { variant: PageTemplateVariant; marked?: boolean }) {
  const detail = variant === '2' || variant.startsWith('3');
  const list = variant === 'structure' || variant === '1b';
  const named = variant !== '1a' && variant !== '4' && variant !== 'home';
  // Marker numbers per template, as listed under each figure.
  const m = {
    structure: { title: 3 },
    '1a': { title: 1, add: 2 },
    '1b': { title: 1, name: 2, slot: 3, divider: 4 },
    '2': { title: 1, back: 2, name: 3, slot: 4, divider: 5 },
    '3-pipe': { title: 1, back: 2, name: 3, slot: 4, divider: 5 },
    '3-slash': { title: 1, back: 2, name: 3, slot: 4, divider: 5 },
    '4': {},
    home: marked ? { title: 3 } : {},
  }[variant] as Record<string, number | undefined>;

  if (variant === '4') {
    return (
      <>
        <div className="pt-head">
          <div className="pt-title-stack">
            <h3 className="pt-title">
              Page title - Status
              <span className="nm-tag nm-tag--accent">
                <span className="nm-tag__label">00:00</span>
              </span>
            </h3>
            <span className="pt-sub">Secondary line</span>
          </div>
          <User mark={false} />
        </div>
        <div className="pt-bar">
          <span className="pt-bar__name">Child 1</span>
          <span className="pt-bar__btns">
            <button type="button" className="nm-button nm-button--secondary nm-button--sm" tabIndex={-1}>Action</button>
            <button type="button" className="nm-button nm-button--secondary nm-button--sm" tabIndex={-1}>Action</button>
            <button type="button" className="nm-button nm-button--primary nm-button--sm" tabIndex={-1}>Continue</button>
          </span>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="pt-head">
        <h3 className="pt-title">
          {m.title && <Mk n={m.title} at="lead" />}
          <Title variant={variant} />
        </h3>
        {variant === '1a' && (
          <button type="button" className="nm-button nm-button--primary nm-button--sm pt-head__add pt-rel" tabIndex={-1}>
            {m.add && <Mk n={m.add} at="below" />}
            <Ic n="plus" s={16} />
            Add new
          </button>
        )}
        <User mark={variant === 'structure' || !!marked} />
      </div>
      {named && (
        <div className="pt-bar">
          {detail && (
            <span className="pt-rel pt-bar__back">
              {m.back && <Mk n={m.back} at="below" />}
              <button type="button" className="nm-button nm-button--ghost nm-button--primary nm-button--icon-only nm-button--sm" tabIndex={-1} aria-label="Back">
                <Ic n="chevron-left" s={16} />
              </button>
            </span>
          )}
          <span className="pt-bar__name">
            {m.name && <Mk n={m.name} at="above" />}
            {list ? 'Direct child 1' : variant === '2' ? 'Child page' : 'Child page'}
          </span>
          <span className="pt-rel">
            {m.slot && <Mk n={m.slot} at="below" />}
            {list ? (
              <button type="button" className="nm-button nm-button--primary nm-button--sm" tabIndex={-1}>
                <Ic n="plus" s={16} />
                Add new item
              </button>
            ) : (
              <Actions />
            )}
          </span>
          {m.divider && <Mk n={m.divider} at="bottom" />}
        </div>
      )}
    </>
  );
}

/**
 * Mock of a product page for one template. Numbered markers point at the parts listed under each figure.
 */
export function PageTemplate({ variant, height, label, theme, marked }: { variant: PageTemplateVariant; height?: number; label: string; theme?: 'light' | 'dark'; marked?: boolean }) {
  const list = variant === 'structure' || variant === '1a' || variant === '1b';
  const home = variant === 'home';
  const contentMark = variant === 'structure' || marked ? 4 : variant === '1a' ? 3 : 0;
  return (
    <div className="pt-scroll" role="img" aria-label={label} data-theme={theme}>
      <div className={`pt${home ? ' pt--home' : ''}`} style={{ height: height ?? 460 }} aria-hidden="true">
        <Nav variant={variant} marked={marked} />
        <div className="pt-main">
          <Header variant={variant} marked={marked} />
          <div className="pt-content">
            {contentMark > 0 && <Mk n={contentMark} at="inset" />}
            {home ? (
              <div className="pt-tiles">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="pt-card">
                    <span className="pt-card__label">Card title {n}</span>
                    <span className="pt-card__line pt-card__line--s" />
                    <span className="pt-card__line" />
                    <span className="pt-card__line" />
                  </div>
                ))}
              </div>
            ) : list ? (
              <>
                <Filters />
                <DataTable />
              </>
            ) : variant === '4' ? (
              <Card />
            ) : (
              <>
                <Card />
                {variant === '3-slash' && <DataTable />}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

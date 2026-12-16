import type { ReactNode } from 'react';
import { Ic } from './icon';
import { Mk } from './page-template';
import { SidenavLogo } from './sidenav-logo';

// Docs-only mock of a page outside the product (login, registration, external consultation), built from the
// real components (Button, Input, Tag). The background is the strong body background; names are generic on purpose.

export type PublicTemplateVariant = 'centered' | 'wide' | 'consult';

function Logo() {
  return (
    <div className="sidenav__logo pu-logo pt-rel">
      <div className="sidenav__logo-stack">
        <SidenavLogo />
        <span className="sidenav__logo-tag">product name</span>
      </div>
    </div>
  );
}

function Field({ label }: { label: string }) {
  return (
    <div className="nm-input nm-input--md">
      <label className="nm-input__label">{label}</label>
      <div className="nm-input__container">
        <input className="nm-input__field" placeholder="Placeholder" tabIndex={-1} readOnly />
      </div>
    </div>
  );
}

function Btn({ kind, children }: { kind: 'primary' | 'secondary'; children: ReactNode }) {
  return (
    <button type="button" className={`nm-button nm-button--${kind} nm-button--md pu-block`} tabIndex={-1}>
      {children}
    </button>
  );
}

function Lines({ n = 3 }: { n?: number }) {
  return (
    <>
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} className={`pt-card__line${i === 0 ? ' pt-card__line--s' : ''}`} />
      ))}
    </>
  );
}

function Footer({ mark, langMark }: { mark?: number; langMark?: number }) {
  return (
    <div className="pu-foot pt-rel">
      {mark && <Mk n={mark} at="lead" />}
      <span className="pu-foot__text">Namirial Spa - All rights reserved | Privacy Policy | Cookie policy</span>
      <span className="pu-foot__lang pt-rel">
        {langMark && <Mk n={langMark} at="above" />}
        <Ic n="globe" s={16} />
        English
      </span>
    </div>
  );
}

function Centered({ marked }: { marked?: boolean }) {
  return (
    <div className="pu-body">
      <div className="pu-card pu-card--narrow pt-rel">
        {marked && <Mk n={2} />}
        {marked && <Mk n={1} at="logo" />}
        <Logo />
        <div className="pu-titles">
          <h3 className="pu-title">Page title</h3>
          <span className="pu-text">Short description</span>
        </div>
        <Field label="Field label" />
        <Btn kind="primary">Continue</Btn>
        <div className="pu-or">OR</div>
        <Btn kind="secondary">Alternative action</Btn>
        <Btn kind="secondary">Alternative action</Btn>
        <span className="pu-text pu-center">
          Question? <span className="pu-link">Link</span>
        </span>
      </div>
    </div>
  );
}

function Wide() {
  return (
    <div className="pu-body">
      <div className="pu-card pu-card--wide">
        <div className="pu-col">
          <Logo />
          <div className="pu-titles">
            <h3 className="pu-title">Page title</h3>
            <span className="pu-text">Description of the page, on a couple of lines.</span>
          </div>
          <div className="pu-tiles">
            {[1, 2, 3].map((n) => (
              <div key={n} className="pu-tile">
                <span className="pu-tile__img" />
                <span className="pt-card__label">Card title {n}</span>
                <Lines n={2} />
              </div>
            ))}
          </div>
        </div>
        <div className="pu-col pu-col--form">
          <div className="pu-titles">
            <h3 className="pu-title">Form title</h3>
            <span className="pu-text">Description of the form, on a couple of lines.</span>
          </div>
          <div className="pu-grid2">
            <Field label="Field label" />
            <Field label="Field label" />
          </div>
          <Field label="Field label" />
          <div className="pu-grid2">
            <Field label="Field label" />
            <Field label="Field label" />
          </div>
          <Btn kind="primary">Submit</Btn>
          <span className="pu-text pu-end">
            Question? <span className="pu-link">Link</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function Consult() {
  return (
    <>
      <div className="pu-header">
        <Logo />
      </div>
      <div className="pu-body pu-body--top">
        <h3 className="pu-title pu-title--page">
          Page title
          <span className="nm-tag nm-tag--secondary">
            <span className="nm-tag__label">Tag</span>
          </span>
        </h3>
        <div className="pu-split">
          <div className="pu-side">
            <div className="pt-card">
              <Lines n={2} />
            </div>
            <div className="pt-card">
              {[1, 2, 3].map((n) => (
                <div key={n} className="pu-item">
                  <span className="pt-card__label">Item name {n}</span>
                  <Lines n={1} />
                </div>
              ))}
            </div>
          </div>
          <div className="pu-card pu-main">
            <div className="pu-empty">
              <Ic n="file-search" s={48} />
              <span className="pu-text">Message shown while nothing is selected.</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/** Mock of a page outside the product. `marked` adds the numbered markers used by the anatomy figure. */
export function PublicTemplate({ variant, height, label, theme, marked }: { variant: PublicTemplateVariant; height?: number; label: string; theme?: 'light' | 'dark'; marked?: boolean }) {
  return (
    <div className="pt-scroll" role="img" aria-label={label} data-theme={theme}>
      <div className="pu" style={{ height: height ?? 520 }} aria-hidden="true">
        {variant === 'centered' && <Centered marked={marked} />}
        {variant === 'wide' && <Wide />}
        {variant === 'consult' && <Consult />}
        <Footer mark={marked ? 3 : undefined} langMark={marked ? 4 : undefined} />
      </div>
    </div>
  );
}

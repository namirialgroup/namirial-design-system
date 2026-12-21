import { Ic } from '@/components/nm/icon';

// Static sidenav mock for the docs: it reuses the real sidenav classes and is not interactive.
export type NavRow =
  | { t: 'item'; label: string; icon: string; selected?: boolean }
  | { t: 'group'; label: string; icon: string; subs: { label: string; selected?: boolean }[] }
  | { t: 'divider'; label: string }
  | { t: 'back' };

export function SidenavMock({ rows, width = 256 }: { rows: NavRow[]; width?: number }) {
  return (
    <div className="sidenav" style={{ pointerEvents: 'none', width }} aria-hidden>
      {rows.map((r, i) => {
        if (r.t === 'divider') return <div key={i} className="sidenav__divider">{r.label}</div>;
        if (r.t === 'back') {
          return (
            <button key={i} type="button" className="nm-button nm-button--ghost nm-button--primary nm-button--md sidenav__back" tabIndex={-1}>
              <Ic n="arrow-left" s={24} />Back to main
            </button>
          );
        }
        if (r.t === 'item') {
          return (
            <div key={i} className={`sidenav__item${r.selected ? ' is-selected' : ''}`}>
              <span className="sidenav__indicator" />
              <span className="sidenav__icon"><Ic n={r.icon} s={24} /></span>
              <span className="sidenav__label">{r.label}</span>
            </div>
          );
        }
        return (
          <div key={i} className="sidenav__group is-open">
            <div className="sidenav__item">
              <span className="sidenav__indicator" />
              <span className="sidenav__icon"><Ic n={r.icon} s={24} /></span>
              <span className="sidenav__label">{r.label}</span>
              <span className="sidenav__end"><Ic n="chevron-up" s={16} /></span>
            </div>
            <div className="sidenav__sub-list">
              {r.subs.map((s) => (
                <div key={s.label} className={`sidenav__sub${s.selected ? ' is-selected' : ''}`}>
                  <span className="sidenav__indicator" />{s.label}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

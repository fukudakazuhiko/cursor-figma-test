import type { ReactNode } from 'react';
import './quick-navigator.css';

function IconButton({ label, children }: { label: string; children: ReactNode }) {
  return (
    <button type="button" className="qn-icon-button" aria-label={label}>
      {children}
    </button>
  );
}

export function Header() {
  return (
    <header className="qn-header">
      <h1 className="qn-header__title">クイックナビゲーター</h1>
      <div className="qn-header__actions">
        <span className="qn-header__company">〇〇〇株式会社</span>
        <div className="qn-header__icons">
          <IconButton label="ヘルプ">
            <span className="qn-icon-button__glyph">?</span>
          </IconButton>
          <div className="qn-header__notification">
            <IconButton label="通知">
              <span className="qn-icon-button__glyph">🔔</span>
            </IconButton>
            <span className="qn-header__badge" aria-hidden="true" />
          </div>
        </div>
        <div className="qn-header__avatar" aria-label="ユーザーアバター">
          Y
        </div>
      </div>
      <img src="/assets/divider-pc.png" alt="" className="qn-header__divider" />
    </header>
  );
}

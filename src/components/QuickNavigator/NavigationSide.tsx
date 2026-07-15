import { assets } from '../../assets';
import './quick-navigator.css';

const navItems = [
  { icon: assets.home, label: 'ホーム' },
  { icon: assets.procedureList, label: '手続き' },
  { icon: assets.people, label: '従業員' },
  { icon: assets.payments, label: '給与・賞与明細' },
  { icon: assets.spreadsheet, label: '集計表' },
  { icon: assets.gear, label: '設定' },
  { icon: assets.certification, label: 'マイナンバー管理', divider: true },
  { icon: assets.connection, label: '外部連携' },
  { icon: assets.compass, label: 'クイックナビゲーター', active: true },
];

export function NavigationSide() {
  return (
    <nav className="qn-sidebar" aria-label="メインナビゲーション">
      <div className="qn-sidebar__logo-row">
        <div className="qn-sidebar__logo">
          <img src={assets.logomark} alt="" width={24} height={24} />
          <img src={assets.logotype} alt="弥生給与 Next" className="qn-sidebar__logotype" />
        </div>
        <button type="button" className="qn-sidebar__close" aria-label="サイドバーを閉じる">
          <img src={assets.navClose} alt="" width={24} height={24} />
        </button>
      </div>
      {navItems.map((item) => (
        <div
          key={item.label}
          className={`qn-sidebar__item${item.active ? ' qn-sidebar__item--active' : ''}${item.divider ? ' qn-sidebar__item--divider' : ''}`}
        >
          <img src={item.icon} alt="" width={24} height={24} />
          <span>{item.label}</span>
        </div>
      ))}
    </nav>
  );
}

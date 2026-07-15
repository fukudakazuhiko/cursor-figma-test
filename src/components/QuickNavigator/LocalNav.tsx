import { assets } from '../../assets';
import './quick-navigator.css';

const localNavItems = ['導入', '給与支払', '賞与支払', '社保改定', '年末調整'];

export function LocalNav() {
  return (
    <aside className="qn-local-nav">
      <nav className="qn-local-nav__menu" aria-label="クイックナビゲーターメニュー">
        {localNavItems.map((item, index) => (
          <div
            key={item}
            className={`qn-local-nav__item${index === 0 ? ' qn-local-nav__item--active' : ''}`}
          >
            {item}
          </div>
        ))}
      </nav>
      <div className="qn-local-nav__divider" />
      <WelcomeCard />
    </aside>
  );
}

function WelcomeCard() {
  return (
    <div className="qn-welcome">
      <div className="qn-welcome__card">
        <div className="qn-welcome__top">
          <img src={assets.polygon4} alt="" className="qn-welcome__pointer" />
          <div className="qn-welcome__avatar">
            <img src={assets.concierge} alt="コンシェルジュ" width={48} height={48} />
            <img src={assets.sparkle} alt="" className="qn-welcome__sparkle" />
          </div>
          <div className="qn-welcome__message">
            <p>弥生給与 Nextへ</p>
            <p>ようこそ！移行情報は以下をご確認下さい。</p>
          </div>
        </div>
        <div className="qn-welcome__links">
          <p>
            事業所の設定はこちら<a href="#">［設定］</a>
          </p>
          <p>
            従業員の設定はこちら<a href="#">［従業員］</a>
          </p>
          <p>
            賃金台帳はこちら<a href="#">［集計表］</a>
          </p>
        </div>
      </div>
      <p className="qn-welcome__note">
        この画面へは、左メニューの［クイックナビゲーター］から戻れます。
      </p>
    </div>
  );
}

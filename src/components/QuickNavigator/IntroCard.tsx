import { assets } from '../../assets';
import './quick-navigator.css';

type FlowNode = {
  icon: string;
  label: string | string[];
  left: number;
  top: number;
  iconWidth?: number;
  iconHeight?: number;
};

const flowNodes: FlowNode[] = [
  { icon: assets.vectorEmployee, label: '従業員', left: 152, top: 0 },
  { icon: assets.fuyoukazoku, label: '扶養家族', left: 377, top: 0, iconWidth: 36, iconHeight: 29 },
  { icon: assets.mynumber, label: ['マイナンバー', '管理'], left: 513, top: 0, iconWidth: 36, iconHeight: 26 },
  { icon: assets.meisaiKoumoku, label: '明細項目', left: 0, top: 96 },
  { icon: assets.koteitanka1, label: ['固定単価・', '計算単価管理'], left: 136, top: 96 },
  { icon: assets.kyuyomeisai, label: ['給与明細書', '設定'], left: 369, top: 96, iconWidth: 36, iconHeight: 27 },
  { icon: assets.koteitanka2, label: ['固定単価', '（従業員）'], left: 144, top: 216, iconWidth: 36, iconHeight: 26 },
  { icon: assets.shouyomeisai, label: ['賞与明細書', '設定'], left: 369, top: 216, iconWidth: 36, iconHeight: 27 },
];

const settingsLinks: Array<Array<{ icon: string; label: string; disabled?: boolean }>> = [
  [
    { icon: assets.jigyousho, label: '事業所' },
    { icon: assets.juminNoufusaki, label: '住民納付先' },
  ],
  [
    { icon: assets.kyuyoKitei, label: '給与規定' },
    { icon: assets.infoIcon, label: '金融機関', disabled: true },
  ],
  [
    { icon: assets.bumon, label: '部門' },
    { icon: assets.infoIcon, label: 'マイナンバーナビ', disabled: true },
  ],
];

function FlowNodeItem({ node }: { node: FlowNode }) {
  const labels = Array.isArray(node.label) ? node.label : [node.label];

  return (
    <a href="#" className="qn-flow__node" style={{ left: node.left, top: node.top }}>
      <div className="qn-flow__node-icon">
        <img
          src={node.icon}
          alt=""
          width={node.iconWidth ?? 26}
          height={node.iconHeight ?? 36}
        />
      </div>
      <div className="qn-flow__node-label">
        {labels.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
    </a>
  );
}

export function IntroCard() {
  return (
    <section className="qn-intro-card">
      <div className="qn-intro-card__header">
        <h2>導入</h2>
        <button type="button" className="qn-intro-card__help" aria-label="ヘルプ">
          ?
        </button>
      </div>
      <div className="qn-intro-card__body">
        <div className="qn-flow">
          {flowNodes.map((node) => (
            <FlowNodeItem key={Array.isArray(node.label) ? node.label.join('-') : node.label} node={node} />
          ))}
          <img src={assets.arrowShort} alt="" className="qn-flow__arrow qn-flow__arrow--1" />
          <img src={assets.arrowLong} alt="" className="qn-flow__arrow qn-flow__arrow--2" />
          <img src={assets.arrowShort} alt="" className="qn-flow__arrow qn-flow__arrow--3" />
          <img src={assets.arrowMid} alt="" className="qn-flow__arrow qn-flow__arrow--4" />
          <img src={assets.arrowVertical} alt="" className="qn-flow__arrow qn-flow__arrow--5" />
          <img src={assets.arrowVertical} alt="" className="qn-flow__arrow qn-flow__arrow--6" />
          <img src={assets.arrowBranch} alt="" className="qn-flow__arrow qn-flow__arrow--7" />
        </div>
      </div>
      <div className="qn-intro-card__settings">
        <h3>設定</h3>
        <div className="qn-settings-grid">
          {settingsLinks.map((column, columnIndex) => (
            <div key={columnIndex} className="qn-settings-grid__column">
              {column.map((link) => (
                <a
                  key={link.label}
                  href="#"
                  className={`qn-settings-grid__item${link.disabled ? ' qn-settings-grid__item--disabled' : ''}`}
                >
                  <img src={link.icon} alt="" width={28} height={28} />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

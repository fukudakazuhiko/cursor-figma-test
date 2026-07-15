import { assets } from '../../assets';
import './quick-navigator.css';

type TooltipAlertProps = {
  visible: boolean;
  onClose: () => void;
};

export function TooltipAlert({ visible, onClose }: TooltipAlertProps) {
  if (!visible) return null;

  return (
    <div className="qn-tooltip" role="alertdialog" aria-labelledby="qn-tooltip-title">
      <button type="button" className="qn-tooltip__close" onClick={onClose} aria-label="閉じる">
        ×
      </button>
      <img src={assets.tooltipPointer} alt="" className="qn-tooltip__pointer" />
      <p id="qn-tooltip-title" className="qn-tooltip__text">
        給与計算は<strong>［給与支払］</strong>から操作いただけます。
      </p>
    </div>
  );
}

import { assets } from '../../assets';
import type { TutorialStep } from './tutorialSteps';

type StepContentProps = {
  step: TutorialStep;
};

export function StepContent({ step }: StepContentProps) {
  switch (step.contentType) {
    case 'recalculate':
      return (
        <div className="mt-step-content mt-step-content--recalculate">
          <img
            className="mt-step-content__screenshot"
            src={assets.contentImage304}
            alt="明細入力画面のスクリーンショット"
          />
          <div className="mt-step-content__highlight mt-step-content__highlight--recalculate" />
          <div className="mt-step-content__callout mt-step-content__callout--recalculate">
            <img className="mt-step-content__callout-arrow" src={assets.polygon5} alt="" />
            <div className="mt-step-content__callout-bubble">
              <span className="mt-step-content__callout-chip">再計算</span>
              <span className="mt-step-content__callout-text">［再計算］をクリック</span>
            </div>
          </div>
        </div>
      );

    case 'previousMonth':
      return (
        <div className="mt-step-content mt-step-content--previous-month">
          <img
            className="mt-step-content__screenshot"
            src={assets.contentImage304}
            alt="明細入力画面のスクリーンショット"
          />
          <div className="mt-step-content__highlight mt-step-content__highlight--previous-month" />
          <div className="mt-step-content__callout mt-step-content__callout--previous-month">
            <img className="mt-step-content__callout-arrow" src={assets.polygon5} alt="" />
            <div className="mt-step-content__callout-bubble">
              <span className="mt-step-content__callout-chip mt-step-content__callout-chip--wide">
                前月分表示
              </span>
              <span className="mt-step-content__callout-text">［前月分表示］をクリック</span>
            </div>
          </div>
        </div>
      );

    case 'save':
      return (
        <div className="mt-step-content mt-step-content--save">
          <img
            className="mt-step-content__screenshot mt-step-content__screenshot--top"
            src={assets.contentImage306}
            alt="明細入力画面の上部"
          />
          <img
            className="mt-step-content__screenshot mt-step-content__screenshot--bottom"
            src={assets.contentImage306}
            alt="明細入力画面の下部"
          />
          <img
            className="mt-step-content__screenshot mt-step-content__screenshot--middle"
            src={assets.contentImage305}
            alt="明細入力画面の中央"
          />
          <div className="mt-step-content__save-mask" />
          <div className="mt-step-content__highlight mt-step-content__highlight--save" />
          <div className="mt-step-content__callout mt-step-content__callout--save">
            <img className="mt-step-content__callout-arrow mt-step-content__callout-arrow--down" src={assets.polygon5} alt="" />
            <div className="mt-step-content__callout-bubble">
              <span className="mt-step-content__callout-chip mt-step-content__callout-chip--save">保存</span>
              <span className="mt-step-content__callout-text">画面下部の［保存］をクリック</span>
            </div>
          </div>
        </div>
      );

    case 'outputImage':
      return (
        <div className="mt-step-content mt-step-content--output-image">
          <img
            className="mt-step-content__screenshot mt-step-content__screenshot--full"
            src={assets.contentImage308}
            alt="明細入力画面のスクリーンショット"
          />
          <img
            className="mt-step-content__screenshot mt-step-content__screenshot--overlay"
            src={assets.contentImage305}
            alt=""
          />
          <div className="mt-step-content__highlight mt-step-content__highlight--output-image" />
          <div className="mt-step-content__callout mt-step-content__callout--output-image">
            <img className="mt-step-content__callout-arrow mt-step-content__callout-arrow--right" src={assets.polygon5} alt="" />
            <div className="mt-step-content__callout-bubble mt-step-content__callout-bubble--compact">
              <span className="mt-step-content__callout-text">［明細書出力イメージ］をクリック</span>
            </div>
          </div>
        </div>
      );
  }
}

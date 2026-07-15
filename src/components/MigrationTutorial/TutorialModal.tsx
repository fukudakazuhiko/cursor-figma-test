import { assets } from '../../assets';
import { StepContent } from './StepContent';
import { tutorialSteps, type TutorialStepId } from './tutorialSteps';

type TutorialModalProps = {
  stepId: TutorialStepId;
  onBack: () => void;
  onNext: () => void;
  onClose: () => void;
};

export function TutorialModal({ stepId, onBack, onNext, onClose }: TutorialModalProps) {
  const step = tutorialSteps.find((item) => item.id === stepId);

  if (!step) {
    return null;
  }

  const handlePrimary = () => {
    if (step.primaryLabel === '閉じる') {
      onClose();
      return;
    }
    onNext();
  };

  return (
    <div className="mt-modal" role="dialog" aria-modal="true" aria-labelledby="mt-modal-title">
      <button type="button" className="mt-modal__close" onClick={onClose} aria-label="閉じる">
        <img src={assets.closeIcon} alt="" width={24} height={24} />
      </button>

      <div className="mt-modal__body" id="mt-modal-title">
        {step.description}
      </div>

      <StepContent step={step} />

      {step.note && <p className="mt-modal__note">{step.note}</p>}

      <div className="mt-modal__actions">
        {step.showBack && (
          <button type="button" className="mt-button mt-button--outlined" onClick={onBack}>
            戻る
          </button>
        )}
        <button type="button" className="mt-button mt-button--contained" onClick={handlePrimary}>
          {step.primaryLabel}
        </button>
      </div>
    </div>
  );
}

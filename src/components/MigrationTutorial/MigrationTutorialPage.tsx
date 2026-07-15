import { useState } from 'react';
import { assets } from '../../assets';
import { TutorialModal } from './TutorialModal';
import type { TutorialStepId } from './tutorialSteps';
import './migration-tutorial.css';

export function MigrationTutorialPage() {
  const [currentStep, setCurrentStep] = useState<TutorialStepId | null>(1);
  const [tutorialOpen, setTutorialOpen] = useState(true);

  const handleBack = () => {
    if (currentStep && currentStep > 1) {
      setCurrentStep((currentStep - 1) as TutorialStepId);
    }
  };

  const handleNext = () => {
    if (currentStep && currentStep < 4) {
      setCurrentStep((currentStep + 1) as TutorialStepId);
    }
  };

  const handleClose = () => {
    setTutorialOpen(false);
    setCurrentStep(null);
  };

  const handleRestart = () => {
    setCurrentStep(1);
    setTutorialOpen(true);
  };

  return (
    <div className="mt-page">
      <img className="mt-page__background" src={assets.bgMeisai} alt="明細（入力）画面" />

      {tutorialOpen && currentStep && (
        <>
          <div className="mt-page__overlay" />
          <TutorialModal
            stepId={currentStep}
            onBack={handleBack}
            onNext={handleNext}
            onClose={handleClose}
          />
        </>
      )}

      {!tutorialOpen && (
        <button type="button" className="mt-page__restart" onClick={handleRestart}>
          ヘルプを再表示
        </button>
      )}
    </div>
  );
}

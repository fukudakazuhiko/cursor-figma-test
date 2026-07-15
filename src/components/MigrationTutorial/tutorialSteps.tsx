import type { ReactNode } from 'react';

export type TutorialStepId = 1 | 2 | 3 | 4;

export type TutorialStep = {
  id: TutorialStepId;
  contentType: 'recalculate' | 'previousMonth' | 'save' | 'outputImage';
  description: ReactNode;
  note?: string;
  showBack: boolean;
  primaryLabel: string;
};

export const tutorialSteps: TutorialStep[] = [
  {
    id: 1,
    contentType: 'recalculate',
    description: (
      <>
        <p>この画面では給与明細の入力・作成を行うことができます。</p>
        <p>
          明細（入力）画面を開いた時点では、従業員情報で設定した単価や保険料はまだ表示されていません。
          <strong>［再計算］</strong>をクリックすると表示されます。
        </p>
      </>
    ),
    showBack: false,
    primaryLabel: '次へ',
  },
  {
    id: 2,
    contentType: 'previousMonth',
    description: (
      <p>
        前月の給与支給と比較したい場合は、<strong>［前月分表示］</strong>をONにします。
      </p>
    ),
    showBack: true,
    primaryLabel: '次へ',
  },
  {
    id: 3,
    contentType: 'save',
    description: (
      <p>
        給与の入力が終わったら、入力内容を確定するために<strong>［保存］</strong>をクリックします。
      </p>
    ),
    showBack: true,
    primaryLabel: '次へ',
  },
  {
    id: 4,
    contentType: 'outputImage',
    description: (
      <p>
        計算結果を明細書のイメージで確認する場合は、<strong>［明細書出力イメージ］</strong>をクリックします。
      </p>
    ),
    note: '※このヘルプを閉じても、再度明細（入力）ページから再度確認いただけます。',
    showBack: true,
    primaryLabel: '閉じる',
  },
];

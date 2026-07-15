import { useState } from 'react';
import { Header } from './Header';
import { IntroCard } from './IntroCard';
import { LocalNav } from './LocalNav';
import { NavigationSide } from './NavigationSide';
import { TooltipAlert } from './TooltipAlert';
import './quick-navigator.css';

export function QuickNavigatorPage() {
  const [tooltipVisible, setTooltipVisible] = useState(true);

  return (
    <div className="qn-page">
      <NavigationSide />
      <div className="qn-page__main">
        <Header />
        <div className="qn-page__content">
          <LocalNav />
          <div className="qn-page__intro">
            <IntroCard />
          </div>
          <TooltipAlert visible={tooltipVisible} onClose={() => setTooltipVisible(false)} />
        </div>
      </div>
    </div>
  );
}

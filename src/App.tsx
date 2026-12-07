import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import type { OpportunityType } from './data/architecture';
import { resolveTargetSectionId } from './utils/navigation';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EngineeringStack } from './components/EngineeringStack';
import { CaseStudies } from './components/CaseStudies';
import { ArchitecturalCaseStudies } from './components/ArchitecturalCaseStudies';
import { OperatingPrinciples } from './components/OperatingPrinciples';
import { ScopingSection } from './components/ScopingSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedOpportunity, setSelectedOpportunity] =
    useState<OpportunityType>('Web/Mobile MVP');
  const [scopeFocusTrigger, setScopeFocusTrigger] = useState<number>(0);

  useEffect(() => {
    const syncRouteSection = () => {
      const targetId = resolveTargetSectionId(
        window.location.pathname,
        window.location.hash
      );
      if (targetId) {
        const target = document.getElementById(targetId);
        if (target) {
          requestAnimationFrame(() => {
            target.scrollIntoView({ behavior: 'smooth' });
          });
        }
      }
    };

    syncRouteSection();
    window.addEventListener('popstate', syncRouteSection);
    return () => window.removeEventListener('popstate', syncRouteSection);
  }, []);

  const scrollToScoping = (opportunityType?: OpportunityType) => {
    if (opportunityType) {
      setSelectedOpportunity(opportunityType);
    }
    setScopeFocusTrigger((count) => count + 1);
    const scopeSection = document.getElementById('scope');
    scopeSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100">
      <Navbar onScopeClick={() => scrollToScoping()} />
      <main>
        <HeroSection onScopeClick={() => scrollToScoping()} />
        <EngineeringStack />
        <CaseStudies onScopeSimilar={(opportunity) => scrollToScoping(opportunity)} />
        <ArchitecturalCaseStudies
          onScopeSimilar={(opportunity) => scrollToScoping(opportunity)}
        />
        <OperatingPrinciples />
        <ScopingSection
          selectedOpportunity={selectedOpportunity}
          onOpportunityChange={setSelectedOpportunity}
          focusTrigger={scopeFocusTrigger}
        />
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}

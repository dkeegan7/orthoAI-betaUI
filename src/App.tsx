import { useState } from 'react';
import PracticeHealth from './pages/PracticeHealth';
import DashboardV1 from './pages/DashboardV1';
import InsightsView from './pages/InsightsView';
import MultipleInsights from './pages/MultipleInsights';
import Chat from './pages/Chat';
import Explore from './pages/Explore';
import Goals from './pages/Goals';
import Tools from './pages/Tools';
import Labs from './pages/Labs';
import PracticePerformance from './pages/PracticePerformance';
import Playbooks from './pages/Playbooks';
import FunnelOptimisation from './pages/FunnelOptimisation';
import TreatmentEfficiency from './pages/TreatmentEfficiency';
import CapacityOptimisation from './pages/CapacityOptimisation';
import CustomPlaybook from './pages/CustomPlaybook';
import Journeys from './pages/Journeys';
import CareModelDesign from './pages/CareModelDesign';
import ClinicalCadence from './pages/ClinicalCadence';
import JourneyDetail from './pages/JourneyDetail';
import StaffingCapacityFrontier from './pages/StaffingCapacityFrontier';
import PracticeHealthSimulations from './pages/PracticeHealthSimulations';
import PracticeHealthFunnel from './pages/PracticeHealthFunnel';
import PracticeHealthCapacity from './pages/PracticeHealthCapacity';
import PracticeHealthEfficiency from './pages/PracticeHealthEfficiency';

function App() {
  const [activePage, setActivePage] = useState<'practice-health' | 'explore' | 'goals' | 'tools' | 'labs' | 'dashboard' | 'chat' | 'practice-performance' | 'playbooks' | 'funnel-optimisation' | 'treatment-efficiency' | 'capacity-optimisation' | 'custom-playbook' | 'journeys' | 'care-model-design' | 'clinical-cadence' | 'journey-detail' | 'staffing-capacity-frontier' | 'practice-health-simulations' | 'practice-health-funnel' | 'practice-health-capacity' | 'practice-health-efficiency'>('practice-health');
  const [activeVersion, setActiveVersion] = useState<'v1' | 'insights' | 'multiple-insights'>('v1');

  const handleNavigate = (page: string) => {
    if (page === 'practice-health') {
      setActivePage('practice-health');
    } else if (page === 'Dashboard' || page === 'dashboard') {
      setActivePage('dashboard');
      setActiveVersion('v1');
    } else if (page === 'Chat' || page === 'chat') {
      setActivePage('chat');
    } else if (page === 'explore') {
      setActivePage('explore');
    } else if (page === 'goals') {
      setActivePage('goals');
    } else if (page === 'tools') {
      setActivePage('tools');
    } else if (page === 'labs') {
      setActivePage('labs');
    } else if (page === 'practice-performance') {
      setActivePage('practice-performance');
    } else if (page === 'playbooks') {
      setActivePage('playbooks');
    } else if (page === 'journeys') {
      setActivePage('journeys');
    } else if (page === 'journey-detail') {
      setActivePage('journey-detail');
    } else if (page === 'funnel-optimisation') {
      setActivePage('funnel-optimisation');
    } else if (page === 'treatment-efficiency') {
      setActivePage('treatment-efficiency');
    } else if (page === 'capacity-optimisation') {
      setActivePage('capacity-optimisation');
    } else if (page === 'custom-playbook') {
      setActivePage('custom-playbook');
    } else if (page === 'care-model-design') {
      setActivePage('care-model-design');
    } else if (page === 'clinical-cadence') {
      setActivePage('clinical-cadence');
    } else if (page === 'staffing-capacity-frontier') {
      setActivePage('staffing-capacity-frontier');
    } else if (page === 'practice-health-simulations') {
      setActivePage('practice-health-simulations');
    } else if (page === 'practice-health-funnel') {
      setActivePage('practice-health-funnel');
    } else if (page === 'practice-health-capacity') {
      setActivePage('practice-health-capacity');
    } else if (page === 'practice-health-efficiency') {
      setActivePage('practice-health-efficiency');
    } else if (page === 'multiple-insights') {
      setActivePage('dashboard');
      setActiveVersion('multiple-insights');
    } else if (page === 'growth-conversion' || page === 'growth-funnel' || page === 'capacity' || page === 'financial' || page === 'clinical-efficiency' || page === 'economics') {
      setActivePage('explore');
    }
  };

  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      setActivePage('dashboard');
      setActiveVersion('v1');
    } else if (view === 'dashboard-insights') {
      setActivePage('dashboard');
      setActiveVersion('insights');
    } else if (view === 'dashboard-multiple') {
      setActivePage('dashboard');
      setActiveVersion('multiple-insights');
    } else if (view === 'chat') {
      setActivePage('chat');
    } else if (view === 'explore') {
      setActivePage('explore');
    } else if (view === 'goals') {
      setActivePage('goals');
    }
  };

  const getCurrentView = () => {
    if (activePage === 'explore') return 'explore';
    if (activePage === 'goals') return 'goals';
    if (activePage === 'chat') return 'chat';
    if (activePage === 'dashboard') {
      if (activeVersion === 'v1') return 'dashboard-v1';
      if (activeVersion === 'insights') return 'dashboard-insights';
      if (activeVersion === 'multiple-insights') return 'dashboard-multiple';
    }
    return 'dashboard-v1';
  };

  return (
    <div className="relative">
      {activePage === 'practice-health' ? (
        <PracticeHealth onNavigate={handleNavigate} />
      ) : activePage === 'explore' ? (
        <Explore onNavigate={handleNavigate} />
      ) : activePage === 'goals' ? (
        <Goals onNavigate={handleNavigate} />
      ) : activePage === 'tools' ? (
        <Tools onNavigate={handleNavigate} />
      ) : activePage === 'labs' ? (
        <Labs onNavigate={handleNavigate} />
      ) : activePage === 'practice-performance' ? (
        <PracticePerformance onNavigate={handleNavigate} />
      ) : activePage === 'playbooks' ? (
        <Playbooks onNavigate={handleNavigate} />
      ) : activePage === 'journeys' ? (
        <Journeys onNavigate={handleNavigate} />
      ) : activePage === 'journey-detail' ? (
        <JourneyDetail onNavigate={handleNavigate} />
      ) : activePage === 'funnel-optimisation' ? (
        <FunnelOptimisation onNavigate={handleNavigate} />
      ) : activePage === 'treatment-efficiency' ? (
        <TreatmentEfficiency onNavigate={handleNavigate} />
      ) : activePage === 'capacity-optimisation' ? (
        <CapacityOptimisation onNavigate={handleNavigate} />
      ) : activePage === 'custom-playbook' ? (
        <CustomPlaybook onNavigate={handleNavigate} />
      ) : activePage === 'care-model-design' ? (
        <CareModelDesign onNavigate={handleNavigate} />
      ) : activePage === 'clinical-cadence' ? (
        <ClinicalCadence onNavigate={handleNavigate} />
      ) : activePage === 'staffing-capacity-frontier' ? (
        <StaffingCapacityFrontier onNavigate={handleNavigate} />
      ) : activePage === 'practice-health-simulations' ? (
        <PracticeHealthSimulations onNavigate={handleNavigate} />
      ) : activePage === 'practice-health-funnel' ? (
        <PracticeHealthFunnel onNavigate={handleNavigate} />
      ) : activePage === 'practice-health-capacity' ? (
        <PracticeHealthCapacity onNavigate={handleNavigate} />
      ) : activePage === 'practice-health-efficiency' ? (
        <PracticeHealthEfficiency onNavigate={handleNavigate} />
      ) : activePage === 'chat' ? (
        <Chat onNavigate={handleNavigate} />
      ) : activeVersion === 'v1' ? (
        <DashboardV1 onNavigate={handleNavigate} />
      ) : activeVersion === 'insights' ? (
        <InsightsView onNavigate={handleNavigate} />
      ) : (
        <MultipleInsights onNavigate={handleNavigate} />
      )}
    </div>
  );
}

export default App;

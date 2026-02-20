import { ArrowLeft, Zap } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import DomainUpliftSummary from '../components/DomainUpliftSummary';
import SimulationCard from '../components/SimulationCard';

interface PracticeHealthEfficiencyProps {
  onNavigate?: (page: string) => void;
}

export default function PracticeHealthEfficiency({ onNavigate }: PracticeHealthEfficiencyProps) {
  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
    } else if (view === 'dashboard-multiple') {
      onNavigate?.('multiple-insights');
    } else if (view === 'chat') {
      onNavigate?.('chat');
    } else if (view === 'explore') {
      onNavigate?.('explore');
    } else if (view === 'goals') {
      onNavigate?.('goals');
    }
  };

  const domainSummary = {
    current: {
      starts: 328,
      netProduction: 1770000,
      netCollections: 1682000,
      overheadPercent: 68.5,
      netIncome: 530000
    },
    typical: {
      starts: 345,
      netProduction: 1863000,
      netCollections: 1770000,
      overheadPercent: 67.8,
      netIncome: 570000
    },
    high: {
      starts: 370,
      netProduction: 1998000,
      netCollections: 1898000,
      overheadPercent: 66.5,
      netIncome: 636000
    },
    frontier: {
      starts: 395,
      netProduction: 2133000,
      netCollections: 2026000,
      overheadPercent: 65.2,
      netIncome: 705000
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Tools" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="tools" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto px-8 py-12">
            <button
              onClick={() => onNavigate?.('practice-health-simulations')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Practice Health Simulations</span>
            </button>

            <div className="flex items-start gap-4 mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-semibold text-gray-900 mb-2">Efficiency Simulations</h1>
                <p className="text-lg text-gray-600">
                  Scheduling, observation pool, repairs, and duration leakage
                </p>
              </div>
            </div>

            <DomainUpliftSummary
              currentData={domainSummary.current}
              typicalData={domainSummary.typical}
              highData={domainSummary.high}
              frontierData={domainSummary.frontier}
            />

            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">Simulations</h2>

              <SimulationCard
                title="Scheduling Efficiency (No-show %)"
                description="Impact of appointment no-show rate on capacity utilization"
                driverLabel="No-show Rate"
                currentData={{
                  driverValue: '8.2%',
                  starts: 328,
                  netProduction: 1770000
                }}
                typicalData={{
                  driverValue: '6.5%',
                  starts: 340,
                  netProduction: 1836000
                }}
                highData={{
                  driverValue: '4.8%',
                  starts: 355,
                  netProduction: 1917000
                }}
                frontierData={{
                  driverValue: '3.2%',
                  starts: 368,
                  netProduction: 1987000
                }}
              />

              <SimulationCard
                title="Observation Pool Efficiency (% Starts from OBS)"
                description="Percentage of new starts generated from observation pool"
                driverLabel="OBS Start %"
                currentData={{
                  driverValue: '12%',
                  starts: 328,
                  netProduction: 1770000
                }}
                typicalData={{
                  driverValue: '16%',
                  starts: 342,
                  netProduction: 1847000
                }}
                highData={{
                  driverValue: '22%',
                  starts: 362,
                  netProduction: 1955000
                }}
                frontierData={{
                  driverValue: '28%',
                  starts: 380,
                  netProduction: 2052000
                }}
              />

              <SimulationCard
                title="Repair Burden (% Tx Visits)"
                description="Percentage of treatment visits consumed by repairs"
                driverLabel="Repair %"
                currentData={{
                  driverValue: '7.8%',
                  starts: 328,
                  netProduction: 1770000
                }}
                typicalData={{
                  driverValue: '6.2%',
                  starts: 338,
                  netProduction: 1825000
                }}
                highData={{
                  driverValue: '4.5%',
                  starts: 350,
                  netProduction: 1890000
                }}
                frontierData={{
                  driverValue: '3.0%',
                  starts: 362,
                  netProduction: 1955000
                }}
              />

              <SimulationCard
                title="Treatment Duration Leakage (% Over ECD 60+)"
                description="Percentage of cases extending 60+ days beyond expected completion"
                driverLabel="Duration Leakage"
                currentData={{
                  driverValue: '18.5%',
                  starts: 328,
                  netProduction: 1770000
                }}
                typicalData={{
                  driverValue: '14.2%',
                  starts: 342,
                  netProduction: 1847000
                }}
                highData={{
                  driverValue: '9.8%',
                  starts: 360,
                  netProduction: 1944000
                }}
                frontierData={{
                  driverValue: '5.5%',
                  starts: 375,
                  netProduction: 2025000
                }}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

import { ArrowLeft, TrendingUp } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import DomainUpliftSummary from '../components/DomainUpliftSummary';
import SimulationCard from '../components/SimulationCard';

interface PracticeHealthFunnelProps {
  onNavigate?: (page: string) => void;
}

export default function PracticeHealthFunnel({ onNavigate }: PracticeHealthFunnelProps) {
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
      starts: 360,
      netProduction: 1944000,
      netCollections: 1847000,
      overheadPercent: 67.2,
      netIncome: 605000
    },
    high: {
      starts: 410,
      netProduction: 2214000,
      netCollections: 2103000,
      overheadPercent: 65.8,
      netIncome: 719000
    },
    frontier: {
      starts: 465,
      netProduction: 2511000,
      netCollections: 2385000,
      overheadPercent: 64.5,
      netIncome: 846000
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
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-semibold text-gray-900 mb-2">Funnel Simulations</h1>
                <p className="text-lg text-gray-600">
                  Starts demand alignment and conversion drivers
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
                title="Starts Demand Alignment"
                description="Model the gap between actual starts and demand-supported capacity"
                driverLabel="Demand Gap"
                currentData={{
                  driverValue: '-15%',
                  starts: 328,
                  netProduction: 1770000
                }}
                typicalData={{
                  driverValue: '-8%',
                  starts: 350,
                  netProduction: 1890000
                }}
                highData={{
                  driverValue: '-2%',
                  starts: 385,
                  netProduction: 2079000
                }}
                frontierData={{
                  driverValue: '0%',
                  starts: 395,
                  netProduction: 2133000
                }}
              />

              <SimulationCard
                title="Demand Generation (Calls)"
                description="New patient call volume and its impact on starts capacity"
                driverLabel="Annual Calls"
                currentData={{
                  driverValue: '412',
                  starts: 328,
                  netProduction: 1770000
                }}
                typicalData={{
                  driverValue: '450',
                  starts: 345,
                  netProduction: 1863000
                }}
                highData={{
                  driverValue: '520',
                  starts: 395,
                  netProduction: 2133000
                }}
                frontierData={{
                  driverValue: '600',
                  starts: 450,
                  netProduction: 2430000
                }}
              />

              <SimulationCard
                title="Call → Exam"
                description="Conversion rate from initial call to completed exam"
                driverLabel="Exam Rate"
                currentData={{
                  driverValue: '72%',
                  starts: 328,
                  netProduction: 1770000
                }}
                typicalData={{
                  driverValue: '78%',
                  starts: 342,
                  netProduction: 1847000
                }}
                highData={{
                  driverValue: '85%',
                  starts: 368,
                  netProduction: 1987000
                }}
                frontierData={{
                  driverValue: '90%',
                  starts: 385,
                  netProduction: 2079000
                }}
              />

              <SimulationCard
                title="Exam → Start"
                description="Case acceptance rate from exam to treatment start"
                driverLabel="Case Acceptance"
                currentData={{
                  driverValue: '65%',
                  starts: 328,
                  netProduction: 1770000
                }}
                typicalData={{
                  driverValue: '72%',
                  starts: 355,
                  netProduction: 1917000
                }}
                highData={{
                  driverValue: '82%',
                  starts: 402,
                  netProduction: 2171000
                }}
                frontierData={{
                  driverValue: '92%',
                  starts: 450,
                  netProduction: 2430000
                }}
              />

              <SimulationCard
                title="Call → Start"
                description="End-to-end conversion from initial call to treatment start"
                driverLabel="Full Funnel %"
                currentData={{
                  driverValue: '46.8%',
                  starts: 328,
                  netProduction: 1770000
                }}
                typicalData={{
                  driverValue: '56.2%',
                  starts: 360,
                  netProduction: 1944000
                }}
                highData={{
                  driverValue: '69.7%',
                  starts: 410,
                  netProduction: 2214000
                }}
                frontierData={{
                  driverValue: '82.8%',
                  starts: 465,
                  netProduction: 2511000
                }}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

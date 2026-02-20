import { ArrowLeft, Users } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import DomainUpliftSummary from '../components/DomainUpliftSummary';
import SimulationCard from '../components/SimulationCard';

interface PracticeHealthCapacityProps {
  onNavigate?: (page: string) => void;
}

export default function PracticeHealthCapacity({ onNavigate }: PracticeHealthCapacityProps) {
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
      starts: 355,
      netProduction: 1917000,
      netCollections: 1821000,
      overheadPercent: 67.5,
      netIncome: 592000
    },
    high: {
      starts: 390,
      netProduction: 2106000,
      netCollections: 2001000,
      overheadPercent: 66.0,
      netIncome: 680000
    },
    frontier: {
      starts: 425,
      netProduction: 2295000,
      netCollections: 2180000,
      overheadPercent: 64.8,
      netIncome: 767000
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
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-semibold text-gray-900 mb-2">Capacity Simulations</h1>
                <p className="text-lg text-gray-600">
                  Supported starts and staffing throughput constraints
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
                title="Starts vs Expected Capacity"
                description="Gap between actual starts and capacity-supported potential"
                driverLabel="Capacity Gap"
                currentData={{
                  driverValue: '-15%',
                  starts: 328,
                  netProduction: 1770000
                }}
                typicalData={{
                  driverValue: '-8%',
                  starts: 355,
                  netProduction: 1917000
                }}
                highData={{
                  driverValue: '-3%',
                  starts: 375,
                  netProduction: 2025000
                }}
                frontierData={{
                  driverValue: '0%',
                  starts: 385,
                  netProduction: 2079000
                }}
              />

              <SimulationCard
                title="Clinical Staffing Intensity (Starts/FTE)"
                description="Starts output per clinical full-time equivalent"
                driverLabel="Starts/FTE"
                currentData={{
                  driverValue: '33.1',
                  starts: 328,
                  netProduction: 1770000
                }}
                typicalData={{
                  driverValue: '36.0',
                  starts: 355,
                  netProduction: 1917000
                }}
                highData={{
                  driverValue: '39.0',
                  starts: 385,
                  netProduction: 2079000
                }}
                frontierData={{
                  driverValue: '42.5',
                  starts: 420,
                  netProduction: 2268000
                }}
              />

              <SimulationCard
                title="Clinical Throughput (Visits/FTE)"
                description="Treatment visits delivered per clinical FTE"
                driverLabel="Visits/FTE"
                currentData={{
                  driverValue: '1,180',
                  starts: 328,
                  netProduction: 1770000
                }}
                typicalData={{
                  driverValue: '1,260',
                  starts: 348,
                  netProduction: 1879200
                }}
                highData={{
                  driverValue: '1,350',
                  starts: 370,
                  netProduction: 1998000
                }}
                frontierData={{
                  driverValue: '1,450',
                  starts: 395,
                  netProduction: 2133000
                }}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

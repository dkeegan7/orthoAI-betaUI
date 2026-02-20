import { useState } from 'react';
import { Play } from 'lucide-react';
import TierToggle from './TierToggle';

interface TierData {
  driverValue: string;
  starts: number;
  netProduction: number;
}

interface SimulationCardProps {
  title: string;
  description: string;
  currentData: TierData;
  typicalData: TierData;
  highData: TierData;
  frontierData: TierData;
  driverLabel: string;
}

export default function SimulationCard({
  title,
  description,
  currentData,
  typicalData,
  highData,
  frontierData,
  driverLabel
}: SimulationCardProps) {
  const [selectedTier, setSelectedTier] = useState<'typical' | 'high' | 'frontier'>('typical');
  const [isRunning, setIsRunning] = useState(false);

  const getSelectedData = () => {
    if (selectedTier === 'typical') return typicalData;
    if (selectedTier === 'high') return highData;
    return frontierData;
  };

  const selectedData = getSelectedData();

  const formatCurrency = (value: number) => {
    return `$${(value / 1000).toFixed(0)}K`;
  };

  const deltaStarts = selectedData.starts - currentData.starts;
  const deltaNetProduction = selectedData.netProduction - currentData.netProduction;

  const handleRunSimulation = () => {
    setIsRunning(true);
    setTimeout(() => setIsRunning(false), 800);
  };

  const getBackgroundColor = () => {
    if (selectedTier === 'typical') return 'from-blue-50 to-blue-100';
    if (selectedTier === 'high') return 'from-purple-50 to-purple-100';
    return 'from-green-50 to-green-100';
  };

  return (
    <div className={`bg-gradient-to-br ${getBackgroundColor()} border-2 border-gray-200 rounded-xl p-6 shadow-sm transition-all duration-300`}>
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
          <p className="text-base text-gray-700">{description}</p>
        </div>
        <div className="flex flex-col items-start lg:items-end gap-3">
          <TierToggle selected={selectedTier} onChange={setSelectedTier} size="md" />
          <button
            onClick={handleRunSimulation}
            disabled={isRunning}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm transition-all ${
              isRunning
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-md hover:shadow-lg'
            }`}
          >
            <Play className={`w-4 h-4 ${isRunning ? 'animate-spin' : ''}`} />
            {isRunning ? 'Running...' : 'Run Simulation'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-4">Current State</div>
          <div className="space-y-3">
            <div>
              <div className="text-sm text-gray-600 mb-1">{driverLabel}</div>
              <div className="text-lg font-bold text-gray-900">{currentData.driverValue}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Starts</div>
              <div className="text-lg font-bold text-gray-900">{currentData.starts}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Net Production</div>
              <div className="text-lg font-bold text-gray-900">{formatCurrency(currentData.netProduction)}</div>
            </div>
          </div>
        </div>

        <div className={`bg-gradient-to-br ${
          selectedTier === 'typical' ? 'from-blue-100 to-blue-50' :
          selectedTier === 'high' ? 'from-purple-100 to-purple-50' :
          'from-green-100 to-green-50'
        } border-2 ${
          selectedTier === 'typical' ? 'border-blue-300' :
          selectedTier === 'high' ? 'border-purple-300' :
          'border-green-300'
        } rounded-lg p-5 shadow-md`}>
          <div className={`text-xs font-bold uppercase tracking-wide mb-4 ${
            selectedTier === 'typical' ? 'text-blue-700' :
            selectedTier === 'high' ? 'text-purple-700' :
            'text-green-700'
          }`}>
            {selectedTier === 'typical' ? 'Typical Benchmark' : selectedTier === 'high' ? 'High Performing' : 'Frontier'}
          </div>
          <div className="space-y-3">
            <div>
              <div className="text-sm text-gray-700 mb-1">{driverLabel}</div>
              <div className="text-lg font-bold text-gray-900">{selectedData.driverValue}</div>
            </div>
            <div>
              <div className="text-sm text-gray-700 mb-1">Starts</div>
              <div className="text-lg font-bold text-gray-900">{selectedData.starts}</div>
            </div>
            <div>
              <div className="text-sm text-gray-700 mb-1">Net Production</div>
              <div className="text-lg font-bold text-gray-900">{formatCurrency(selectedData.netProduction)}</div>
            </div>
          </div>
        </div>

        <div className="bg-white border-2 border-green-300 rounded-lg p-5 shadow-md">
          <div className="text-xs font-bold text-green-700 uppercase tracking-wide mb-4">Impact</div>
          <div className="space-y-3">
            <div className="h-7"></div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Δ Starts</div>
              <div className={`text-xl font-extrabold ${deltaStarts >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {deltaStarts >= 0 ? '+' : ''}{deltaStarts}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Δ Net Production</div>
              <div className={`text-xl font-extrabold ${deltaNetProduction >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {deltaNetProduction >= 0 ? '+' : ''}{formatCurrency(Math.abs(deltaNetProduction))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

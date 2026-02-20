import { useState } from 'react';
import { Wrench, ArrowLeft, TrendingUp, Target } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import AssistantSidebar from '../components/AssistantSidebar';

interface ToolsProps {
  onNavigate?: (page: string) => void;
}

interface MetricInput {
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  step: number;
  baseline: number;
  benchmark?: number;
  goal?: number;
}

export default function Tools({ onNavigate }: ToolsProps) {
  const [activeSimulation, setActiveSimulation] = useState<string | null>(null);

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

  const [inputs, setInputs] = useState<Record<string, MetricInput>>({
    newPatientCalls: {
      label: 'New Patient Calls',
      value: 412,
      baseline: 412,
      unit: '',
      min: 0,
      max: 1000,
      step: 10,
      benchmark: 450,
      goal: 500
    },
    examRate: {
      label: 'Exam / NP Call %',
      value: 72,
      baseline: 72,
      unit: '%',
      min: 0,
      max: 100,
      step: 1,
      benchmark: 85,
      goal: 90
    },
    caseAcceptance: {
      label: 'Case Acceptance',
      value: 65,
      baseline: 65,
      unit: '%',
      min: 0,
      max: 100,
      step: 1,
      benchmark: 92,
      goal: 70
    },
    contractAmount: {
      label: 'Contract Amount',
      value: 5400,
      baseline: 5400,
      unit: '$',
      min: 0,
      max: 10000,
      step: 100,
      benchmark: 5600,
      goal: 6000
    }
  });

  const calculateOutputs = () => {
    const calls = inputs.newPatientCalls.value;
    const examRate = inputs.examRate.value / 100;
    const caseAcceptance = inputs.caseAcceptance.value / 100;
    const contractAmount = inputs.contractAmount.value;

    const exams = Math.round(calls * examRate);
    const starts = Math.round(exams * caseAcceptance);
    const netProduction = starts * contractAmount;

    const baselineExams = Math.round(inputs.newPatientCalls.baseline * (inputs.examRate.baseline / 100));
    const baselineStarts = Math.round(baselineExams * (inputs.caseAcceptance.baseline / 100));
    const baselineProduction = baselineStarts * inputs.contractAmount.baseline;

    return {
      exams: {
        value: exams,
        baseline: baselineExams,
        change: exams - baselineExams,
        changePercent: ((exams - baselineExams) / baselineExams * 100).toFixed(1)
      },
      starts: {
        value: starts,
        baseline: baselineStarts,
        change: starts - baselineStarts,
        changePercent: ((starts - baselineStarts) / baselineStarts * 100).toFixed(1)
      },
      netProduction: {
        value: netProduction,
        baseline: baselineProduction,
        change: netProduction - baselineProduction,
        changePercent: ((netProduction - baselineProduction) / baselineProduction * 100).toFixed(1)
      }
    };
  };

  const handleInputChange = (key: string, value: number) => {
    setInputs(prev => ({
      ...prev,
      [key]: { ...prev[key], value }
    }));
  };

  const handleReset = () => {
    setInputs(prev => {
      const reset = { ...prev };
      Object.keys(reset).forEach(key => {
        reset[key].value = reset[key].baseline;
      });
      return reset;
    });
  };

  const outputs = calculateOutputs();
  const hasChanges = Object.values(inputs).some(input => input.value !== input.baseline);

  const generateDynamicMessage = () => {
    if (!hasChanges) {
      return 'Adjust the input variables above to see how changes impact your funnel performance. The simulation updates in real-time to show projected outcomes.';
    }

    const changedInputs = Object.entries(inputs)
      .filter(([_, input]) => input.value !== input.baseline)
      .map(([_, input]) => ({
        label: input.label,
        change: input.value - input.baseline,
        changePercent: ((input.value - input.baseline) / input.baseline * 100).toFixed(0),
        isIncrease: input.value > input.baseline
      }));

    if (outputs.starts.change > 0) {
      const changedLabels = changedInputs.map(i => i.label).join(', ');
      return `By improving ${changedLabels}, you would generate ${outputs.starts.change} additional starts, resulting in approximately $${(outputs.netProduction.change / 1000).toFixed(0)}K more in net production. This represents a ${outputs.netProduction.changePercent}% increase over your baseline performance.`;
    } else if (outputs.starts.change < 0) {
      return `The current adjustments would reduce starts by ${Math.abs(outputs.starts.change)}, decreasing net production by approximately $${Math.abs(outputs.netProduction.change / 1000).toFixed(0)}K. Consider adjusting the variables to explore positive outcomes.`;
    } else {
      return 'Your changes have balanced out to maintain current performance levels. Try adjusting individual variables to see their isolated impact on outcomes.';
    }
  };

  if (activeSimulation === 'funnel-optimization') {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar activePage="Tools" onNavigate={onNavigate} />

        <div className="flex-1 flex flex-col overflow-hidden">
          <Header activeView="tools" onViewChange={handleViewChange} />

          <main className="flex-1 overflow-y-auto">
            <div className="max-w-6xl mx-auto px-8 py-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setActiveSimulation(null)}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h1 className="text-2xl font-semibold text-gray-900">Funnel Optimization</h1>
                    </div>
                  </div>
                </div>
                {hasChanges && (
                  <button
                    onClick={handleReset}
                    className="text-sm text-gray-600 hover:text-gray-900 font-medium"
                  >
                    Reset to baseline
                  </button>
                )}
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-lg border border-gray-200 p-5">
                  <h2 className="text-sm font-semibold text-gray-900 mb-4">Input Variables</h2>
                  <div className="space-y-3">
                    {Object.entries(inputs).map(([key, input]) => (
                      <div key={key} className="flex items-center gap-4">
                        <div className="w-36 flex-shrink-0">
                          <div className="text-xs font-medium text-gray-700 mb-0.5">{input.label}</div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-lg font-semibold text-gray-900">
                              {input.unit === '$' && '$'}
                              {input.value.toLocaleString()}
                              {input.unit === '%' && '%'}
                            </span>
                            {input.value !== input.baseline && (
                              <span className={`text-xs font-medium ${input.value > input.baseline ? 'text-purple-600' : 'text-red-600'}`}>
                                {input.value > input.baseline ? '+' : ''}
                                {((input.value - input.baseline) / input.baseline * 100).toFixed(0)}%
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex-1">
                          <input
                            type="range"
                            min={input.min}
                            max={input.max}
                            step={input.step}
                            value={input.value}
                            onChange={(e) => handleInputChange(key, parseFloat(e.target.value))}
                            className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                          />
                        </div>
                        <div className="w-32 flex-shrink-0 text-right">
                          <div className="text-xs text-gray-500">
                            Base: {input.unit === '$' && '$'}{input.baseline}{input.unit === '%' && '%'}
                          </div>
                          {input.goal && (
                            <div className="text-xs text-purple-600 font-medium">
                              Goal: {input.unit === '$' && '$'}{input.goal}{input.unit === '%' && '%'}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-5">
                  <h2 className="text-sm font-semibold text-gray-900 mb-4">Projected Outcomes</h2>
                  <div className="grid grid-cols-3 gap-6">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-medium text-gray-700">Exams</span>
                        {outputs.exams.change !== 0 && (
                          <span className={`text-xs font-medium ${outputs.exams.change > 0 ? 'text-purple-600' : 'text-red-600'}`}>
                            {outputs.exams.change > 0 ? '+' : ''}{outputs.exams.change} ({outputs.exams.changePercent}%)
                          </span>
                        )}
                      </div>
                      <div className="flex items-end justify-center gap-4 h-64">
                        <div className="w-20 flex flex-col items-center justify-end h-full">
                          <div
                            className="w-full bg-gray-300 rounded-t transition-all duration-300"
                            style={{
                              height: `${(outputs.exams.baseline / Math.max(outputs.exams.baseline, outputs.exams.value)) * 80}%`
                            }}
                          />
                          <div className="mt-2 text-xs text-gray-600">Current</div>
                          <div className="text-sm font-semibold text-gray-900">{outputs.exams.baseline}</div>
                        </div>
                        <div className="w-20 flex flex-col items-center justify-end h-full">
                          <div
                            className={`w-full rounded-t transition-all duration-300 ${outputs.exams.value > outputs.exams.baseline ? 'bg-purple-500' : outputs.exams.value < outputs.exams.baseline ? 'bg-red-500' : 'bg-gray-300'}`}
                            style={{
                              height: `${(outputs.exams.value / Math.max(outputs.exams.baseline, outputs.exams.value)) * 80}%`
                            }}
                          />
                          <div className="mt-2 text-xs text-gray-600">Projected</div>
                          <div className="text-sm font-semibold text-gray-900">{outputs.exams.value}</div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-medium text-gray-700">Starts</span>
                        {outputs.starts.change !== 0 && (
                          <span className={`text-xs font-medium ${outputs.starts.change > 0 ? 'text-purple-600' : 'text-red-600'}`}>
                            {outputs.starts.change > 0 ? '+' : ''}{outputs.starts.change} ({outputs.starts.changePercent}%)
                          </span>
                        )}
                      </div>
                      <div className="flex items-end justify-center gap-4 h-64">
                        <div className="w-20 flex flex-col items-center justify-end h-full">
                          <div
                            className="w-full bg-gray-300 rounded-t transition-all duration-300"
                            style={{
                              height: `${(outputs.starts.baseline / Math.max(outputs.starts.baseline, outputs.starts.value)) * 80}%`
                            }}
                          />
                          <div className="mt-2 text-xs text-gray-600">Current</div>
                          <div className="text-sm font-semibold text-gray-900">{outputs.starts.baseline}</div>
                        </div>
                        <div className="w-20 flex flex-col items-center justify-end h-full">
                          <div
                            className={`w-full rounded-t transition-all duration-300 ${outputs.starts.value > outputs.starts.baseline ? 'bg-purple-500' : outputs.starts.value < outputs.starts.baseline ? 'bg-red-500' : 'bg-gray-300'}`}
                            style={{
                              height: `${(outputs.starts.value / Math.max(outputs.starts.baseline, outputs.starts.value)) * 80}%`
                            }}
                          />
                          <div className="mt-2 text-xs text-gray-600">Projected</div>
                          <div className="text-sm font-semibold text-gray-900">{outputs.starts.value}</div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-medium text-gray-700">Net Production</span>
                        {outputs.netProduction.change !== 0 && (
                          <span className={`text-xs font-medium ${outputs.netProduction.change > 0 ? 'text-purple-600' : 'text-red-600'}`}>
                            {outputs.netProduction.change > 0 ? '+' : ''}${(outputs.netProduction.change / 1000).toFixed(0)}K ({outputs.netProduction.changePercent}%)
                          </span>
                        )}
                      </div>
                      <div className="flex items-end justify-center gap-4 h-64">
                        <div className="w-20 flex flex-col items-center justify-end h-full">
                          <div
                            className="w-full bg-gray-300 rounded-t transition-all duration-300"
                            style={{
                              height: `${(outputs.netProduction.baseline / Math.max(outputs.netProduction.baseline, outputs.netProduction.value)) * 80}%`
                            }}
                          />
                          <div className="mt-2 text-xs text-gray-600">Current</div>
                          <div className="text-sm font-semibold text-gray-900">${(outputs.netProduction.baseline / 1000).toFixed(0)}K</div>
                        </div>
                        <div className="w-20 flex flex-col items-center justify-end h-full">
                          <div
                            className={`w-full rounded-t transition-all duration-300 ${outputs.netProduction.value > outputs.netProduction.baseline ? 'bg-purple-500' : outputs.netProduction.value < outputs.netProduction.baseline ? 'bg-red-500' : 'bg-gray-300'}`}
                            style={{
                              height: `${(outputs.netProduction.value / Math.max(outputs.netProduction.baseline, outputs.netProduction.value)) * 80}%`
                            }}
                          />
                          <div className="mt-2 text-xs text-gray-600">Projected</div>
                          <div className="text-sm font-semibold text-gray-900">${(outputs.netProduction.value / 1000).toFixed(0)}K</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>

        <AssistantSidebar variant="simulation" dynamicMessage={generateDynamicMessage()} />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Tools" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="tools" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto px-8 py-12">
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-3">
                <Wrench className="w-8 h-8 text-gray-700" />
                <h1 className="text-4xl font-semibold text-gray-900">Scenarios</h1>
              </div>
              <p className="text-lg text-gray-600">
                Simulations for modelling potential outcomes based on your practice data
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Target className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-gray-900 mb-1">Simulation Library</h2>
                  <p className="text-sm text-gray-600">
                    More simulation modules will appear here over time
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Wrench className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-1">
                            Practice Health Simulations
                          </h3>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        Explore simulations mapped to Funnel, Capacity, and Efficiency health drivers using profile-matched benchmarks
                      </p>
                      <button
                        onClick={() => onNavigate?.('practice-health-simulations')}
                        className="px-6 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
                      >
                        Open Practice Health Simulations
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4">
                Available Modules
              </h2>

              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-1">
                            Funnel Optimization
                          </h3>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        Model how improvements in your funnel translate into Exams, Starts, and Net Production
                      </p>
                      <button
                        onClick={() => setActiveSimulation('funnel-optimization')}
                        className="px-6 py-2.5 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                      >
                        Open simulation
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Target className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-semibold text-gray-900">
                            Staffing Capacity Frontier
                          </h3>
                          <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700">
                            Capacity / Staffing
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        Simulate supported starts, staffing slack, and frontier performance using empirical staffing benchmarks.
                      </p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        <span className="px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700">
                          Data-backed
                        </span>
                        <span className="px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700">
                          Constraint-aware
                        </span>
                      </div>
                      <button
                        onClick={() => onNavigate?.('staffing-capacity-frontier')}
                        className="px-6 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                      >
                        Open simulation
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

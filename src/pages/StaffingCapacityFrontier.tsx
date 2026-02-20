import { useState } from 'react';
import { ArrowLeft, Sparkles, X, Send, TrendingUp, AlertCircle } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

interface StaffingCapacityFrontierProps {
  onNavigate?: (page: string) => void;
}

type StaffingMode = 'median' | 'p75' | 'p90';

export default function StaffingCapacityFrontier({ onNavigate }: StaffingCapacityFrontierProps) {
  const [showChat, setShowChat] = useState(false);
  const [chatHistory, setChatHistory] = useState<Array<{ type: 'ai' | 'user', content: string }>>([]);
  const [userInput, setUserInput] = useState('');

  const [baselineAnnualStarts] = useState(240);
  const [baselineStaffFTE] = useState(8.5);
  const [baselineClinicShare] = useState(65);

  const [scenarioStaffFTE, setScenarioStaffFTE] = useState(8.5);
  const [scenarioClinicShare, setScenarioClinicShare] = useState(65);
  const [staffingMode, setStaffingMode] = useState<StaffingMode>('median');

  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
    } else if (view === 'chat') {
      onNavigate?.('chat');
    }
  };

  const handleSendMessage = () => {
    if (userInput.trim()) {
      setChatHistory(prev => [...prev, { type: 'user', content: userInput }]);
      setUserInput('');
      setTimeout(() => {
        setChatHistory(prev => [...prev, {
          type: 'ai',
          content: "Based on your current staffing configuration and operating style, I can help you understand capacity constraints and optimization opportunities. What specific aspect would you like to explore?"
        }]);
      }, 500);
    }
  };

  const calculateOutputs = () => {
    const modeMultipliers = {
      median: 1.0,
      p75: 1.15,
      p90: 1.3
    };

    const multiplier = modeMultipliers[staffingMode];
    const clinicFactor = scenarioClinicShare / 100;
    const effectiveStaff = scenarioStaffFTE * clinicFactor;

    const supportedStarts = Math.round(effectiveStaff * 35 * multiplier);
    const latentCapacity = Math.max(0, supportedStarts - baselineAnnualStarts);
    const collectionsPerStaff = Math.round(450000 * multiplier);
    const staffPctOfCollection = Math.round(28 / multiplier);

    let activeConstraint = 'None';
    if (latentCapacity < 20) {
      activeConstraint = 'Staffing Capacity';
    } else if (scenarioClinicShare < 70) {
      activeConstraint = 'Clinical Time Allocation';
    }

    return {
      supportedStarts,
      latentCapacity,
      collectionsPerStaff,
      staffPctOfCollection,
      activeConstraint
    };
  };

  const outputs = calculateOutputs();

  const openChatWithAnalysis = () => {
    setShowChat(true);
    if (chatHistory.length === 0) {
      const operatingStyleName = staffingMode === 'median' ? 'Typical practice' : staffingMode === 'p75' ? 'Well-run practice' : 'Frontier practice';
      const revenuePerFTE = (outputs.collectionsPerStaff / 1000).toFixed(0);
      const message = `Using a ${operatingStyleName} operating style, your current team structure could support ~${outputs.supportedStarts} starts per year. You are currently running at ${baselineAnnualStarts}, leaving ${outputs.latentCapacity} starts of unrealized capacity. At this level, revenue per staff FTE remains healthy at $${revenuePerFTE}K.\n\nWhat would you like to explore?`;
      setChatHistory([{ type: 'ai', content: message }]);
    }
  };

  const promptSuggestions = [
    'What defines a well-run practice?',
    'How do I increase capacity?',
    'Explain staffing mix impact',
    'Show me hiring scenarios'
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Tools" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="staffing-capacity-frontier" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="px-8 py-8">
            <div className="max-w-6xl mb-6">
              <button
                onClick={() => onNavigate?.('tools')}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm font-medium">Back to Scenarios</span>
              </button>

              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-semibold text-gray-900">Staffing Capacity Frontier</h1>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                      Simulation
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Estimate how many starts your current team should be able to support, based on real-world staffing patterns.
                  </p>
                </div>
                <button
                  onClick={openChatWithAnalysis}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  {showChat ? 'Chat' : 'Ask OrthoAI'}
                </button>
              </div>
            </div>

            <div className="max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Input Variables</h2>

                <div className="mb-8">
                  <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                    Base Values
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg">
                      <span className="text-sm font-medium text-gray-700">Current Annual Starts</span>
                      <span className="text-sm font-semibold text-gray-900">{baselineAnnualStarts}</span>
                    </div>
                    <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg">
                      <span className="text-sm font-medium text-gray-700">Total Staff FTE</span>
                      <span className="text-sm font-semibold text-gray-900">{baselineStaffFTE}</span>
                    </div>
                    <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg">
                      <span className="text-sm font-medium text-gray-700">Clinical vs Non-Clinical Mix</span>
                      <span className="text-sm font-semibold text-gray-900">{baselineClinicShare}% / {100 - baselineClinicShare}%</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                    Scenario Inputs
                  </div>
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <label className="text-sm font-medium text-gray-700">Total Staff FTE</label>
                        <span className="text-sm font-semibold text-blue-600">{scenarioStaffFTE}</span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="15"
                        step="0.5"
                        value={scenarioStaffFTE}
                        onChange={(e) => setScenarioStaffFTE(parseFloat(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>5</span>
                        <span>15</span>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-sm font-medium text-gray-700">Clinical vs Non-Clinical Staff Mix</label>
                      </div>
                      <div className="text-sm font-semibold text-blue-600 mb-3">
                        {scenarioClinicShare}% clinical / {100 - scenarioClinicShare}% admin & coordination
                      </div>
                      <input
                        type="range"
                        min="50"
                        max="90"
                        step="5"
                        value={scenarioClinicShare}
                        onChange={(e) => setScenarioClinicShare(parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>50%</span>
                        <span>90%</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        Clinical-heavy teams typically support fewer starts per staff FTE.
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-3 block">Operating Style</label>
                      <div className="bg-gray-100 p-1 rounded-lg flex gap-1">
                        <button
                          onClick={() => setStaffingMode('median')}
                          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                            staffingMode === 'median'
                              ? 'bg-white text-gray-900 shadow-sm'
                              : 'text-gray-600 hover:text-gray-900'
                          }`}
                        >
                          Typical practice
                        </button>
                        <button
                          onClick={() => setStaffingMode('p75')}
                          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                            staffingMode === 'p75'
                              ? 'bg-white text-gray-900 shadow-sm'
                              : 'text-gray-600 hover:text-gray-900'
                          }`}
                        >
                          Well-run practice
                        </button>
                        <button
                          onClick={() => setStaffingMode('p90')}
                          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                            staffingMode === 'p90'
                              ? 'bg-white text-gray-900 shadow-sm'
                              : 'text-gray-600 hover:text-gray-900'
                          }`}
                        >
                          Frontier practice
                        </button>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        Based on observed staff time per visit across comparable practices.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Projected Outcomes</h2>

                <div className="space-y-6 mb-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600">Supported Annual Starts</span>
                    </div>
                    <div className="flex items-end gap-4">
                      <div className="flex-1">
                        <div className="text-xs text-gray-500 mb-1">Current</div>
                        <div className="h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <span className="text-lg font-semibold text-gray-700">{baselineAnnualStarts}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-blue-600 font-medium mb-1">Projected</div>
                        <div className="h-12 bg-blue-100 rounded-lg flex items-center justify-center border-2 border-blue-300">
                          <span className="text-lg font-semibold text-blue-700">{outputs.supportedStarts}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600">Revenue per Staff FTE</span>
                    </div>
                    <div className="flex items-end gap-4">
                      <div className="flex-1">
                        <div className="text-xs text-gray-500 mb-1">Current</div>
                        <div className="h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <span className="text-lg font-semibold text-gray-700">$450K</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-blue-600 font-medium mb-1">Projected</div>
                        <div className="h-12 bg-blue-100 rounded-lg flex items-center justify-center border-2 border-blue-300">
                          <span className="text-lg font-semibold text-blue-700">${(outputs.collectionsPerStaff / 1000).toFixed(0)}K</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600">Latent Capacity (Starts)</span>
                    </div>
                    <div className="flex items-end gap-4">
                      <div className="flex-1">
                        <div className="text-xs text-gray-500 mb-1">Current</div>
                        <div className="h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <span className="text-lg font-semibold text-gray-700">0</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-blue-600 font-medium mb-1">Projected</div>
                        <div className="h-12 bg-green-100 rounded-lg flex items-center justify-center border-2 border-green-300">
                          <span className="text-lg font-semibold text-green-700">+{outputs.latentCapacity}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600">Staff % of Net Collections</span>
                    </div>
                    <div className="flex items-end gap-4">
                      <div className="flex-1">
                        <div className="text-xs text-gray-500 mb-1">Current</div>
                        <div className="h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <span className="text-lg font-semibold text-gray-700">28%</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-blue-600 font-medium mb-1">Projected</div>
                        <div className="h-12 bg-blue-100 rounded-lg flex items-center justify-center border-2 border-blue-300">
                          <span className="text-lg font-semibold text-blue-700">{outputs.staffPctOfCollection}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <p className="text-sm text-blue-900 leading-relaxed">
                    At your current staffing mix and operating style, this practice could support approximately <span className="font-semibold">{outputs.supportedStarts}</span> starts before needing to hire.
                  </p>
                </div>

                {outputs.activeConstraint !== 'None' && (
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-semibold text-gray-900 mb-1">
                          Active Constraint Detected
                        </div>
                        <p className="text-sm text-gray-700">
                          Your current operating style and staffing mix are limiting additional starts. Improving how work is distributed or changing team structure would increase capacity.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>

      {showChat && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-30 z-40 transition-opacity duration-300"
            onClick={() => setShowChat(false)}
          />
          <div className="fixed right-0 top-0 bottom-0 w-96 bg-white shadow-2xl z-50 flex flex-col animate-slide-in">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">OrthoAI Assistant</h2>
              </div>
              <button
                onClick={() => setShowChat(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-4">
                {chatHistory.length === 0 && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-blue-900 leading-relaxed">
                        I can help you understand your staffing capacity, explain performance benchmarks, and identify optimization opportunities.
                      </div>
                    </div>
                  </div>
                )}

                {chatHistory.map((message, index) => (
                  <div key={index} className="flex gap-3">
                    {message.type === 'ai' ? (
                      <>
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg p-4">
                          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                            {message.content}
                          </p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex-1" />
                        <div className="bg-blue-600 text-white rounded-lg p-4 max-w-[80%]">
                          <p className="text-sm leading-relaxed">
                            {message.content}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 p-4 bg-gray-50">
              <div className="flex flex-wrap gap-2 mb-3">
                {promptSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => setUserInput(suggestion)}
                    className="px-3 py-1.5 bg-white border border-gray-300 rounded-full text-xs text-gray-700 hover:bg-gray-100 hover:border-gray-400 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about capacity planning..."
                  className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!userInput.trim()}
                  className="px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

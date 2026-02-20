import { useState, useRef, useEffect } from 'react';
import { Target, TrendingUp, Users, Home, ArrowRight, ChevronDown, ChevronUp, Play, Clock, AlertCircle, CheckCircle, Pause, MoreVertical, Info, Plus, Sparkles, X, Send } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { supabase } from '../lib/supabase';

interface JourneysProps {
  onNavigate?: (page: string) => void;
}

interface Journey {
  id: string;
  name: string;
  description: string;
  timeHorizon: string;
  status: 'on-track' | 'off-track' | 'blocked' | 'monitoring';
  progress: number;
  activatedFeatures: string[];
  keyIndicators: {
    label: string;
    value: string;
    trend?: 'up' | 'down' | 'stable';
  }[];
  nextAction: string;
  nextMilestone?: string;
  blockingReason?: string;
  lastCheck?: string;
}

export default function Journeys({ onNavigate }: JourneysProps) {
  const [viewMode, setViewMode] = useState<'browse' | 'active'>('browse');
  const [activeJourneys, setActiveJourneys] = useState<Journey[]>([]);
  const [showWhatIsJourney, setShowWhatIsJourney] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatHistory, setChatHistory] = useState<Array<{ type: 'ai' | 'user', content: string }>>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const curatedJourneysRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadActiveJourneys();
  }, []);

  const loadActiveJourneys = async () => {
    try {
      const { data, error } = await supabase
        .from('journeys')
        .select('*')
        .eq('is_active', true)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        const journey: Journey = {
          id: data.journey_id,
          name: data.name,
          description: data.description,
          timeHorizon: data.time_horizon,
          status: data.status as Journey['status'],
          progress: data.progress,
          activatedFeatures: data.activated_features as string[],
          keyIndicators: data.key_indicators as Journey['keyIndicators'],
          nextAction: data.next_action,
          nextMilestone: data.next_milestone,
          blockingReason: data.blocking_reason,
          lastCheck: data.last_check
        };
        setActiveJourneys([journey]);
      }
    } catch (error) {
      console.error('Error loading journeys:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
    } else if (view === 'chat') {
      onNavigate?.('chat');
    }
  };

  const curatedJourneys = [
    {
      id: 'work-life-balance',
      title: 'Create more balance between work and personal life',
      description: 'Reduce chair time while maintaining or improving practice outcomes',
      timeHorizon: '6–12 months',
      activates: 'Capacity playbooks, delegation tools, efficiency forecasts'
    },
    {
      id: 'profitability',
      title: 'Improve profitability without expanding current capacity',
      description: 'Optimize case mix, pricing, and operational efficiency for better margins',
      timeHorizon: '6–18 months',
      activates: 'Financial playbooks, case mix analysis, pricing optimization'
    },
    {
      id: 'transition',
      title: 'Prepare practice for sale or ownership transition',
      description: 'Build transferable systems, document processes, strengthen key metrics',
      timeHorizon: '12–24 months',
      activates: 'System documentation, valuation tracking, operational excellence'
    },
    {
      id: 'expansion',
      title: 'Practice growth and expansion in new locations',
      description: 'Scale operations, replicate systems, establish multi-site management',
      timeHorizon: '12–36 months',
      activates: 'Growth playbooks, capacity planning, operational templates'
    }
  ];

  const mockActiveJourneys: Journey[] = [
    {
      id: 'work-life-balance-active',
      name: 'Create more balance between work and personal life',
      description: 'Reducing clinical and operational intensity while preserving income and long-term practice value',
      timeHorizon: '6–12 months',
      status: 'on-track',
      progress: 55,
      activatedFeatures: ['Care Model Design', 'Clinical Cadence Optimization', 'Staffing Precision'],
      keyIndicators: [
        { label: 'Clinical days/week', value: '3.5', trend: 'down' },
        { label: 'Revenue per day', value: '$8,420', trend: 'up' },
        { label: 'Efficiency index', value: '142%', trend: 'up' }
      ],
      nextAction: 'Review care model redesign progress and staffing alignment',
      nextMilestone: 'Achieve 4-day clinical week without revenue decline'
    }
  ];

  const handleSelectJourney = async (journeyId: string) => {
    const journey = curatedJourneys.find(j => j.id === journeyId);
    if (!journey) return;

    let journeyData: Journey;

    if (journeyId === 'work-life-balance') {
      journeyData = mockActiveJourneys[0];
    } else {
      journeyData = {
        id: `${journeyId}-active`,
        name: journey.title,
        description: journey.description,
        timeHorizon: journey.timeHorizon,
        status: 'on-track',
        progress: 0,
        activatedFeatures: journey.activates.split(', '),
        keyIndicators: [],
        nextAction: 'Initial assessment and baseline setup',
        nextMilestone: 'Complete baseline assessment'
      };
    }

    try {
      await supabase.from('journeys').delete().eq('is_active', true);

      const { error } = await supabase.from('journeys').insert({
        journey_id: journeyData.id,
        name: journeyData.name,
        description: journeyData.description,
        time_horizon: journeyData.timeHorizon,
        status: journeyData.status,
        progress: journeyData.progress,
        activated_features: journeyData.activatedFeatures,
        key_indicators: journeyData.keyIndicators,
        next_action: journeyData.nextAction,
        next_milestone: journeyData.nextMilestone,
        blocking_reason: journeyData.blockingReason,
        last_check: journeyData.lastCheck,
        is_active: true
      });

      if (error) throw error;

      setActiveJourneys([journeyData]);
    } catch (error) {
      console.error('Error saving journey:', error);
    }
  };

  const handleStartAnotherJourney = () => {
    setViewMode('browse');
  };

  const handleExploreJourneys = () => {
    curatedJourneysRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenChat = () => {
    if (chatHistory.length === 0) {
      setChatHistory([
        {
          type: 'user',
          content: 'What happens when I select a Journey?'
        },
        {
          type: 'ai',
          content: `When you select a Journey, OrthoAI will automatically:

• Activate relevant playbooks for execution and monitoring
• Run baseline forecasts and scenario models
• Start tracking key metrics and progress indicators
• Show your first recommended next step

Think of it as turning on an always-on consultant that guides direction, sequences the work, and keeps reality and the plan aligned over time.`
        }
      ]);
    }
    setShowChat(true);
  };

  const handleSendMessage = () => {
    if (userInput.trim()) {
      setChatHistory(prev => [...prev, { type: 'user', content: userInput }]);
      setUserInput('');
      setTimeout(() => {
        setChatHistory(prev => [...prev, {
          type: 'ai',
          content: "I can help you understand Journeys better, assist in choosing the right Journey for your goals, or explain how the different features work together. What would you like to know?"
        }]);
      }, 500);
    }
  };

  const getStatusBadge = (status: Journey['status']) => {
    const configs = {
      'on-track': { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200', label: 'On Track' },
      'off-track': { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200', label: 'Off Track' },
      'blocked': { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', label: 'Blocked' },
      'monitoring': { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200', label: 'Monitoring' }
    };
    const config = configs[status];
    return (
      <span className={`${config.bg} ${config.text} ${config.border} border px-3 py-1 rounded-full text-xs font-medium`}>
        {config.label}
      </span>
    );
  };

  const getTrendIcon = (trend?: 'up' | 'down' | 'stable') => {
    if (trend === 'up') return <TrendingUp className="w-3 h-3 text-green-600" />;
    if (trend === 'down') return <TrendingUp className="w-3 h-3 text-orange-500 rotate-180" />;
    return null;
  };

  const focusJourney = activeJourneys.length > 0 ? activeJourneys[0] : null;

  const renderEmptyState = () => (
    <>
      <div className="bg-gradient-to-br from-purple-50 to-slate-50 border-2 border-purple-200 rounded-2xl p-12 mb-12">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-semibold text-gray-900 mb-4">
            Choose a Journey. We'll build the plan.
          </h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Journeys turn long-term goals into concrete steps.<br />
            We activate playbooks, run forecasts, and monitor progress—so you always know what matters next.
          </p>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={handleExploreJourneys}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              Start a Journey
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleExploreJourneys}
              className="px-6 py-3 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 rounded-lg font-medium transition-all"
            >
              Explore Journeys
            </button>
          </div>
        </div>
      </div>

      <div ref={curatedJourneysRef} className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Curated Journeys</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {curatedJourneys.map(journey => (
            <div
              key={journey.id}
              className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-purple-300 hover:shadow-lg transition-all group"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2 leading-snug">
                {journey.title}
              </h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                {journey.description}
              </p>

              <div className="space-y-2 mb-5">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Typical horizon: {journey.timeHorizon}</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-gray-500">
                  <Target className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                  <span>Activates: {journey.activates}</span>
                </div>
              </div>

              <button
                onClick={async () => {
                  await handleSelectJourney(journey.id);
                  onNavigate?.('journey-detail');
                }}
                className="w-full px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 group-hover:gap-3"
              >
                Select Journey
                <ArrowRight className="w-4 h-4 transition-all" />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
          <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center mx-auto mb-4 border border-gray-200">
            <Plus className="w-6 h-6 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Create Custom Journey</h3>
          <p className="text-sm text-gray-600 mb-4">Design your own pathway (coming soon)</p>
          <button className="px-5 py-2.5 bg-white border border-gray-300 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
            Save intent
          </button>
        </div>
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
        <button
          onClick={handleOpenChat}
          className="w-full flex items-center justify-between text-left hover:opacity-80 transition-opacity"
        >
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <span className="font-semibold text-gray-900">What happens when you select a Journey?</span>
          </div>
          <ArrowRight className="w-5 h-5 text-gray-400" />
        </button>
      </div>
    </>
  );

  const renderActiveState = () => (
    <>
      {!focusJourney && (
        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center">
          <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Active Journey</h3>
          <p className="text-gray-600 mb-6">
            You haven't started a Journey yet. Browse available journeys to get started.
          </p>
          <button
            onClick={() => setViewMode('browse')}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
          >
            Browse Journeys
          </button>
        </div>
      )}
      {focusJourney && (
        <>
          <div className="bg-gradient-to-br from-slate-50 to-purple-50 border-2 border-slate-300 rounded-xl p-6 mb-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Active Journey</div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">{focusJourney.name}</h2>
                <div className="flex items-center gap-3 mb-3">
                  {getStatusBadge(focusJourney.status)}
                  <span className="text-sm text-gray-600">{focusJourney.progress}% complete</span>
                </div>
              </div>
              {focusJourney.status === 'blocked' && (
                <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
              )}
              {focusJourney.status === 'off-track' && (
                <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0" />
              )}
            </div>

            {focusJourney.blockingReason && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <div className="text-sm font-medium text-red-900 mb-1">Blocked</div>
                <div className="text-sm text-red-700">{focusJourney.blockingReason}</div>
              </div>
            )}

            <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Next Best Action</div>
              <p className="text-sm text-gray-900 font-medium">{focusJourney.nextAction}</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => onNavigate?.('journey-detail')}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Open Journey
              </button>
              <button
                onClick={handleOpenChat}
                className="px-4 py-2 bg-white border border-gray-300 hover:border-gray-400 text-gray-700 rounded-lg text-sm font-medium transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Ask OrthoAI
              </button>
              {focusJourney.status === 'blocked' && (
                <button className="px-4 py-2 bg-white border border-gray-300 hover:border-gray-400 text-gray-700 rounded-lg text-sm font-medium transition-all">
                  Update milestone
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Journeys" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="journeys" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-8 py-12">
            <div className="mb-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h1 className="text-4xl font-semibold text-gray-900 mb-3">Journeys</h1>
                  <p className="text-lg text-gray-600">
                    Long-term pathways with guided playbooks, forecasting, and progress tracking
                  </p>
                </div>
                <button
                  onClick={() => setShowWhatIsJourney(!showWhatIsJourney)}
                  className="ml-4 p-2 text-gray-400 hover:text-purple-600 transition-colors"
                  title="What is a Journey?"
                >
                  <Info className="w-6 h-6" />
                </button>
              </div>

              {showWhatIsJourney && (
                <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">What is a Journey?</h3>
                  <p className="text-sm text-gray-700 leading-relaxed mb-4">
                    A Journey is a long-term improvement pathway that turns your goals into a structured plan.
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed mb-3">
                    When you select a Journey, OrthoAI automatically:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 mb-4">
                    <li>activates the right playbooks</li>
                    <li>runs forecasts and simulations</li>
                    <li>tracks progress using real practice data</li>
                    <li>highlights when action is needed and when monitoring is enough</li>
                  </ul>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Think of a Journey as an always-on consultant: guiding direction, sequencing the work, and keeping reality and the plan aligned over time.
                  </p>
                </div>
              )}

              <div className="bg-white border border-gray-200 rounded-xl p-1.5 inline-flex gap-1">
                <button
                  onClick={() => setViewMode('browse')}
                  className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    viewMode === 'browse'
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Browse Journeys
                </button>
                <button
                  onClick={() => setViewMode('active')}
                  className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    viewMode === 'active'
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Active Journey
                </button>
              </div>
            </div>

            {viewMode === 'browse' ? renderEmptyState() : renderActiveState()}
          </div>
        </main>
      </div>

      {showChat && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-30 z-40 transition-opacity duration-300"
            onClick={() => setShowChat(false)}
          />
          <div className="fixed right-0 top-0 bottom-0 w-96 bg-white shadow-2xl z-50 flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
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
                {chatHistory.map((message, index) => (
                  <div key={index} className="flex gap-3">
                    {message.type === 'ai' ? (
                      <>
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-4 h-4 text-purple-600" />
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
                        <div className="bg-purple-600 text-white rounded-lg p-4 max-w-[80%]">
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
              <div className="flex gap-2">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about Journeys..."
                  className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!userInput.trim()}
                  className="px-4 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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

import { useState } from 'react';
import { ArrowLeft, Target, TrendingUp, Sparkles, X, Send, Minus, FileText } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import MetricCard from '../components/MetricCard';

interface CareModelDesignProps {
  onNavigate?: (page: string) => void;
}

type Section = 'analysis' | 'actions' | 'progress';

const workstreamExecutionGuidance = {
  modalityStrategy: `Why aligner share of chair is the primary lever for flexibility
Aligner share of chair directly determines how much of your clinical capacity is consumed by lower visit-intensity treatments. Shifting from a braces-led practice (42% aligner chair) toward an aligner-led practice (~58% aligner chair) materially reduces total chair hours required while maintaining case mix quality.

Which case types most often drive unnecessary chair time
Class I crowding, mild Class II cases, and adult comprehensive cases often default to braces despite being suitable for aligner treatment. These cases typically require 16-18 braces visits versus 8-10 aligner visits—consuming double the chair time without proportional clinical benefit.

How peer practices reach ~58% aligner chair utilisation safely
Top-performing practices establish clear clinical criteria for modality selection, ensure all doctors apply consistent case type recommendations, and review recent starts quarterly to identify modality decisions that unnecessarily increase chair demand. They treat aligners as the default for appropriate cases rather than as an alternative option.`,

  clinicalCadence: `How excess visits accumulate across active treatment
Most excess visits occur during routine monitoring phases rather than active adjustment phases. A braces case with 18 visits typically includes 8-10 unnecessary check appointments that add no clinical value but consume chair time. Similarly, aligner cases often include 4-6 excess monitoring visits.

Where visit counts exceed benchmarks and why
Benchmark practices average 16.2 visits for completed braces cases and 8.5 visits for completed aligner cases. Excess visits above these levels usually stem from default scheduling intervals (e.g., "every 6 weeks") rather than clinical need, plus habitual appointments that persist despite digital monitoring capabilities.

Which visit types are most frequently unnecessary
Routine observation appointments between active adjustments, early aligner refinement check-ins before clinically indicated, and monthly monitoring visits that could be replaced with photo-based asynchronous review represent the majority of eliminable chair time.`,

  digitalEnablement: `How virtual treatment reduces chair demand non-linearly
Virtual monitoring doesn't just replace in-chair visits 1:1—it changes the economic model of treatment. With effective asynchronous review, practices can monitor 3-4x more aligner patients per clinical hour, allowing higher case volume without proportional chair expansion. This creates flexibility to absorb growth or reduce hours without losing income.

Why digital substitution works best for aligners
Aligner treatment mechanics are inherently visual and don't require hands-on adjustment, making photo-based monitoring clinically viable. Braces treatment requires physical wire changes and appliance adjustments, limiting virtual substitution to passive monitoring phases only.

Failure modes to avoid in virtual monitoring
Practices that adopt virtual check-ins without clear escalation rules create patient dissatisfaction and miss early tracking issues. The most common failure is treating virtual monitoring as "set it and forget it" rather than active asynchronous review with defined clinical triggers for in-person escalation.`,

  valueDensity: `Why value per visit must remain stable as visits fall
If value per visit falls as total visits decrease, you're trading chair time for revenue—a false efficiency gain. Stable or rising value per visit confirms that you're eliminating low-value visits while preserving billable treatment value. This is the key economic guardrail for care model changes.

How digital-max scenarios increase value density
By reducing total chair time per case while maintaining case fees, digital-optimized practices increase value per clinical hour and value per minute. In Dr Wedding's Digital Max scenario, value per minute increases ~15% relative to traditional models because chair time falls faster than case fees.

Early warning signs that efficiency is harming economics
If value per visit falls below benchmark, or if value per minute stops rising as visit intensity drops, it indicates that eliminated visits were carrying meaningful revenue—either through mid-treatment adjustments or bundled service capture. This suggests modality shifts or visit reductions are targeting the wrong cases or visit types.`
};

const workstreamProgressUpdates = {
  treatmentMix: {
    status: 'improving' as const,
    update: 'Your current treatment mix remains weighted toward braces-based care, increasing chair demand. Scenario modelling shows that moving toward a ~58% aligner chair allocation materially reduces visit intensity without compromising outcomes or value density.'
  },
  visitIntensity: {
    status: 'improving' as const,
    update: 'Visit intensity remains above peer benchmarks, particularly for braces-based treatments. Excess visits accumulate across active cases and represent one of the largest drivers of clinical load. Reducing low-value appointments is the fastest path to improved flexibility.'
  },
  valueDensity: {
    status: 'stable' as const,
    update: 'Value per visit remains stable despite efficiency pressures, indicating that current changes are improving value density rather than diluting economics. This confirms that flexibility gains are not coming at the expense of revenue quality.'
  }
};

const promptSuggestions = [
  'Where is most chair time consumed?',
  'Which modality shifts matter most?',
  'How does this affect flexibility?',
  'What are the risks?'
];

export default function CareModelDesign({ onNavigate }: CareModelDesignProps) {
  const [activeSection, setActiveSection] = useState<Section>('analysis');
  const [showChat, setShowChat] = useState(false);
  const [chatHistory, setChatHistory] = useState<Array<{ type: 'ai' | 'user', content: string }>>([]);
  const [userInput, setUserInput] = useState('');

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
          content: "Most chair time is currently consumed by braces-led treatment with higher visit intensity than required. Shifting toward an aligner-led care mix (approaching ~58% of chair utilization) combined with tighter visit cadence can materially reduce clinical load without degrading value per visit or income."
        }]);
      }, 500);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setUserInput(suggestion);
  };

  const handleExplainWorkstream = (workstream: string) => {
    let message = '';
    if (workstream.includes('Modality Strategy')) {
      message = workstreamExecutionGuidance.modalityStrategy;
    } else if (workstream.includes('Clinical Cadence')) {
      message = workstreamExecutionGuidance.clinicalCadence;
    } else if (workstream.includes('Digital Enablement')) {
      message = workstreamExecutionGuidance.digitalEnablement;
    } else if (workstream.includes('Value Density')) {
      message = workstreamExecutionGuidance.valueDensity;
    }

    if (message) {
      setChatHistory(prev => [...prev, { type: 'ai', content: message }]);
      setShowChat(true);
    }
  };

  const openChatWithSummary = () => {
    setShowChat(true);
    if (chatHistory.length === 0) {
      const summaryMessage = `Your current care model remains weighted toward braces-led treatment with higher visit intensity than required for a digitally optimised practice. While value per visit remains stable, chair time is being consumed by treatment modalities and visit patterns that limit clinical flexibility.

Scenario modelling indicates that shifting toward an aligner-led care mix (approaching ~58% of chair utilisation), combined with tighter visit cadence across both aligner and braces treatments, can materially reduce clinical load without degrading value per visit or income—when modality mix and visit intensity are managed together.`;
      setChatHistory([{ type: 'ai', content: summaryMessage }]);
    }
  };

  const handleGetProgressUpdate = () => {
    setChatHistory(prev => [...prev, {
      type: 'ai',
      content: 'Progress updates refreshed with latest data. Aligner share of chair is 42%, improving from 38% but 16% below the 58% target. Visit intensity for braces treatments is 18.5 visits, improving from 19.2 but 2.3 visits above benchmark. Value per visit remains stable at $315, maintaining economic guardrails.'
    }]);
    setShowChat(true);
  };

  const handleAskWorkstreamProgress = (workstream: 'treatmentMix' | 'visitIntensity' | 'valueDensity') => {
    const message = `Treatment Mix & Chair Allocation remains weighted toward braces-led care. Aligner share of chair is 42%, 16% below the 58% target, though improving from 38% week-over-week. Digital braces adoption is 28%, 10% below the 38% target.

Visit Intensity & Clinical Cadence is above peer benchmarks across both modalities. Braces treatments average 18.5 visits versus a 16.2 benchmark, and aligner treatments average 10.2 visits versus an 8.5 benchmark, though both are trending downward.

Value Density is stable and on track. Value per visit is $315 versus a $312 benchmark, and value per minute is $8.35 versus an $8.20 benchmark, confirming that efficiency gains are not compromising economics.`;
    setChatHistory(prev => [...prev, { type: 'ai', content: message }]);
    setShowChat(true);
  };

  const renderAnalysisSection = () => (
    <div className="max-w-6xl">
      <div className="mb-8">
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-5 mb-6">
          <div className="flex items-start gap-3">
            <Target className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-semibold text-purple-600 uppercase tracking-wide mb-1">Goal</div>
              <p className="text-gray-900 font-medium">
                Improve clinical flexibility by optimising the mix of treatment modalities and reducing unnecessary chair time—without compromising outcomes or revenue.
              </p>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Current Signals</h2>

        <div className="space-y-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Treatment Mix</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricCard
                title="Aligner share of chair (%)"
                status="behind"
                benchmarkLabel="Reference"
                benchmarkValue="58%"
                currentLabel="Current"
                currentValue="42%"
                chartData={[38, 39, 40, 40, 41, 41, 42, 42]}
                comparison={{ value: '-16%', type: 'vs benchmark', direction: 'down' }}
              />
              <MetricCard
                title="Digital braces share of chair (%)"
                status="behind"
                benchmarkLabel="Reference"
                benchmarkValue="38%"
                currentLabel="Current"
                currentValue="28%"
                chartData={[25, 26, 26, 27, 27, 28, 28, 28]}
                comparison={{ value: '-10%', type: 'vs benchmark', direction: 'down' }}
              />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Visit Intensity</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricCard
                title="Avg visits / completed braces tx"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="16.2"
                currentLabel="Current"
                currentValue="18.5"
                chartData={[19.2, 19.0, 18.8, 18.7, 18.6, 18.6, 18.5, 18.5]}
                comparison={{ value: '+2.3', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="Avg visits / completed aligner tx"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="8.5"
                currentLabel="Current"
                currentValue="10.2"
                chartData={[11.0, 10.8, 10.6, 10.5, 10.4, 10.3, 10.2, 10.2]}
                comparison={{ value: '+1.7', type: 'vs benchmark', direction: 'up' }}
              />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Value Density</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricCard
                title="Value per visit ($)"
                status="on-track"
                benchmarkLabel="Benchmark"
                benchmarkValue="$312"
                currentLabel="Current"
                currentValue="$315"
                chartData={[308, 310, 311, 312, 313, 314, 315, 315]}
                comparison={{ value: '+$3', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="Value per minute ($)"
                status="on-track"
                benchmarkLabel="Benchmark"
                benchmarkValue="$8.20"
                currentLabel="Current"
                currentValue="$8.35"
                chartData={[8.10, 8.15, 8.20, 8.25, 8.28, 8.32, 8.34, 8.35]}
                comparison={{ value: '+$0.15', type: 'vs benchmark', direction: 'up' }}
              />
            </div>
          </div>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-xl p-5 mb-6">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-gray-900 mb-1">
                System Insight
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                Your current care model remains weighted toward braces-led treatment with higher visit intensity than required for a digitally optimised practice. While value per visit remains stable, chair time is being consumed by treatment modalities and visit patterns that limit clinical flexibility. Scenario modelling indicates that shifting toward an aligner-led care mix (approaching ~58% of chair utilisation), combined with tighter visit cadence across both aligner and braces treatments, can materially reduce clinical load without degrading value per visit or income—when modality mix and visit intensity are managed together.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderActionsSection = () => (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Actions by Workstream</h2>

        <div className="space-y-8">
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Modality Strategy & Case Selection</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-medium">Accountable:</span>
                  <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md font-medium">
                    Doctor
                  </span>
                  <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md font-medium">
                    Clinical Leadership
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleExplainWorkstream('Modality Strategy & Case Selection')}
                className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                Explain this workstream
              </button>
            </div>

            <div className="mb-6">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Instructions</div>
              <ul className="space-y-2">
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-1.5"></span>
                  Define clinical criteria for aligner vs braces case selection
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-1.5"></span>
                  Standardise default modality recommendations for common case types
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-1.5"></span>
                  Review recent starts to identify cases suitable for lower visit intensity
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-1.5"></span>
                  Align modality decisions across doctors and locations
                </li>
              </ul>
            </div>

            <div>
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Resources</div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <FileText className="w-4 h-4 text-gray-400" />
                <button
                  onClick={() => onNavigate?.('tools')}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Generate resource in Lab
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Clinical Cadence & Visit Design</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-medium">Accountable:</span>
                  <span className="px-2.5 py-1 bg-green-50 text-green-700 rounded-md font-medium">
                    Doctor
                  </span>
                  <span className="px-2.5 py-1 bg-green-50 text-green-700 rounded-md font-medium">
                    Clinical Operations Lead
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleExplainWorkstream('Clinical Cadence & Visit Design')}
                className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                Explain this workstream
              </button>
            </div>

            <div className="mb-6">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Instructions</div>
              <ul className="space-y-2">
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0 mt-1.5"></span>
                  Review visit protocols for braces and aligner treatments
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0 mt-1.5"></span>
                  Reduce routine check intervals where clinically appropriate
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0 mt-1.5"></span>
                  Eliminate low-value or habitual appointments
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0 mt-1.5"></span>
                  Align visit cadence to treatment phase rather than default schedules
                </li>
              </ul>
            </div>

            <div>
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Resources</div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <FileText className="w-4 h-4 text-gray-400" />
                <button
                  onClick={() => onNavigate?.('tools')}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Generate resource in Lab
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Digital Enablement & Virtual Touchpoints</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-medium">Accountable:</span>
                  <span className="px-2.5 py-1 bg-purple-50 text-purple-700 rounded-md font-medium">
                    Clinical Operations
                  </span>
                  <span className="px-2.5 py-1 bg-purple-50 text-purple-700 rounded-md font-medium">
                    Technology Lead
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleExplainWorkstream('Digital Enablement & Virtual Touchpoints')}
                className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                Explain this workstream
              </button>
            </div>

            <div className="mb-6">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Instructions</div>
              <ul className="space-y-2">
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600 flex-shrink-0 mt-1.5"></span>
                  Identify aligner patients suitable for virtual monitoring
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600 flex-shrink-0 mt-1.5"></span>
                  Replace eligible in-chair visits with asynchronous check-ins
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600 flex-shrink-0 mt-1.5"></span>
                  Define escalation rules from virtual to in-chair review
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600 flex-shrink-0 mt-1.5"></span>
                  Train staff on digital workflows and patient communication
                </li>
              </ul>
            </div>

            <div>
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Resources</div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <FileText className="w-4 h-4 text-gray-400" />
                <button
                  onClick={() => onNavigate?.('tools')}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Generate resource in Lab
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Value Density & Economic Guardrails</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-medium">Accountable:</span>
                  <span className="px-2.5 py-1 bg-orange-50 text-orange-700 rounded-md font-medium">
                    Doctor
                  </span>
                  <span className="px-2.5 py-1 bg-orange-50 text-orange-700 rounded-md font-medium">
                    Practice Owner
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleExplainWorkstream('Value Density & Economic Guardrails')}
                className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                Explain this workstream
              </button>
            </div>

            <div className="mb-6">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Instructions</div>
              <ul className="space-y-2">
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600 flex-shrink-0 mt-1.5"></span>
                  Monitor Value per Visit alongside visit reduction
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600 flex-shrink-0 mt-1.5"></span>
                  Track Value per Minute as cadence changes
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600 flex-shrink-0 mt-1.5"></span>
                  Ensure modality shifts do not reduce total case value
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600 flex-shrink-0 mt-1.5"></span>
                  Validate that efficiency gains translate into flexibility
                </li>
              </ul>
            </div>

            <div>
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Resources</div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <FileText className="w-4 h-4 text-gray-400" />
                <button
                  onClick={() => onNavigate?.('tools')}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Generate resource in Lab
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );

  const renderProgressSection = () => (
    <div className="max-w-6xl">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">Progress</h2>
          <button
            onClick={handleGetProgressUpdate}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Get latest update
          </button>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Treatment Mix & Chair Allocation</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <MetricCard
                title="Aligner Share of Chair (%)"
                status="behind"
                benchmarkLabel="Goal"
                benchmarkValue="58%"
                currentLabel="Current"
                currentValue="42%"
                chartData={[38, 39, 40, 40, 41, 41, 42, 42]}
                comparison={{ value: '-16%', type: 'vs goal', direction: 'down' }}
              />
              <MetricCard
                title="Digital Braces Share of Chair (%)"
                status="behind"
                benchmarkLabel="Goal"
                benchmarkValue="38%"
                currentLabel="Current"
                currentValue="28%"
                chartData={[25, 26, 26, 27, 27, 28, 28, 28]}
                comparison={{ value: '-10%', type: 'vs goal', direction: 'down' }}
              />
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-700 rounded-md text-xs font-medium">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Improving
                  </span>
                </div>
                <button
                  onClick={() => handleAskWorkstreamProgress('treatmentMix')}
                  className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                >
                  Ask OrthoAI
                </button>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {workstreamProgressUpdates.treatmentMix.update}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Visit Intensity & Clinical Cadence</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <MetricCard
                title="Avg Visits / Completed Braces Tx"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="16.2"
                currentLabel="Current"
                currentValue="18.5"
                chartData={[19.2, 19.0, 18.8, 18.7, 18.6, 18.6, 18.5, 18.5]}
                comparison={{ value: '+2.3', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="Avg Visits / Completed Aligner Tx"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="8.5"
                currentLabel="Current"
                currentValue="10.2"
                chartData={[11.0, 10.8, 10.6, 10.5, 10.4, 10.3, 10.2, 10.2]}
                comparison={{ value: '+1.7', type: 'vs benchmark', direction: 'up' }}
              />
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-700 rounded-md text-xs font-medium">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Improving
                  </span>
                </div>
                <button
                  onClick={() => handleAskWorkstreamProgress('visitIntensity')}
                  className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                >
                  Ask OrthoAI
                </button>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {workstreamProgressUpdates.visitIntensity.update}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Value Density</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <MetricCard
                title="VPV Braces ($)"
                status="on-track"
                benchmarkLabel="Benchmark"
                benchmarkValue="$312"
                currentLabel="Current"
                currentValue="$315"
                chartData={[308, 310, 311, 312, 313, 314, 315, 315]}
                comparison={{ value: '+$3', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="VPV Aligner ($)"
                status="on-track"
                benchmarkLabel="Benchmark"
                benchmarkValue="$280"
                currentLabel="Current"
                currentValue="$285"
                chartData={[275, 278, 280, 281, 282, 283, 284, 285]}
                comparison={{ value: '+$5', type: 'vs benchmark', direction: 'up' }}
              />
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium">
                    <Minus className="w-3.5 h-3.5" />
                    Stable
                  </span>
                </div>
                <button
                  onClick={() => handleAskWorkstreamProgress('valueDensity')}
                  className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                >
                  Ask OrthoAI
                </button>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {workstreamProgressUpdates.valueDensity.update}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Playbooks" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="care-model-design" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="px-8 py-8">
            <div className="max-w-6xl mb-6">
              <button
                onClick={() => onNavigate?.('playbooks')}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm font-medium">Back to Playbooks</span>
              </button>

              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-semibold text-gray-900 mb-2">Care Model & Modality Design</h1>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                      Not Active
                    </span>
                    <span className="text-sm text-gray-500">
                      Monthly tracking
                    </span>
                  </div>
                </div>
                <button
                  onClick={openChatWithSummary}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Ask OrthoAI
                </button>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-1.5 inline-flex gap-1">
                <button
                  onClick={() => setActiveSection('analysis')}
                  className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === 'analysis'
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Analysis
                </button>
                <button
                  onClick={() => setActiveSection('actions')}
                  className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === 'actions'
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Actions
                </button>
                <button
                  onClick={() => setActiveSection('progress')}
                  className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === 'progress'
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Progress
                </button>
              </div>
            </div>

            <div className="pt-6">
              {activeSection === 'analysis' && renderAnalysisSection()}
              {activeSection === 'actions' && renderActionsSection()}
              {activeSection === 'progress' && renderProgressSection()}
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
              <div className="flex flex-wrap gap-2 mb-3">
                {promptSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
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
                  placeholder="Ask about care model design..."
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

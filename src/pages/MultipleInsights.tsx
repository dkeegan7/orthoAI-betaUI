import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import MetricCard from '../components/MetricCard';
import AssistantSidebar from '../components/AssistantSidebar';
import { ArrowRight, Sparkles, Lightbulb } from 'lucide-react';
import { useState } from 'react';

interface MultipleInsightsProps {
  onNavigate?: (page: string) => void;
}

type MetricType = 'call-to-exam' | 'exam-to-start' | 'call-to-start';

interface MetricData {
  id: MetricType;
  title: string;
  goalValue: string;
  currentValue: string;
  chartData: number[];
  comparison: { value: string; type: string };
  diagnosis: {
    title: string;
    subtitle: string;
    paragraphs: string[];
  };
  recommendation: {
    title: string;
    subtitle: string;
    content: string;
  };
}

const metricsData: MetricData[] = [
  {
    id: 'call-to-exam',
    title: 'Call → Exam',
    goalValue: '90%',
    currentValue: '70.5%',
    chartData: [75, 73, 72, 70, 68, 69, 71, 70.5],
    comparison: { value: '-19.5%', type: 'vs goal' },
    diagnosis: {
      title: "Here's what I'm seeing in the data",
      subtitle: 'Analysis of your Call → Exam conversion',
      paragraphs: [
        "Your Call → Exam conversion is sitting at 70.5%, meaning nearly three out of every ten inbound enquiries are not translating into a scheduled exam. At this stage of the funnel, that usually isn't a demand problem — it's a front-end execution issue.",
        "In my experience, performance at this level is most often shaped by how consistently calls are handled, how quickly availability is offered, and how confidently the value of the exam is framed. Even small amounts of friction — limited same-day options, delayed callbacks, or overly informational conversations — can materially depress conversion here.",
        "The consequence is structural. Missed exams never enter the rest of the funnel, so downstream improvements can't fully compensate. When Call → Exam underperforms, the practice is effectively working harder just to stand still."
      ]
    },
    recommendation: {
      title: 'What we can do about it',
      subtitle: 'Recommended action plan',
      content: "I've prepared a structured playbook focused on front-desk execution and call handling protocols. It includes call script optimization, availability management, and real-time coaching frameworks to improve first-call conversion rates."
    }
  },
  {
    id: 'exam-to-start',
    title: 'Exam → Start',
    goalValue: '70%',
    currentValue: '64.3%',
    chartData: [68, 67, 65, 63, 62, 63, 64, 64.3],
    comparison: { value: '-5.7%', type: 'vs goal' },
    diagnosis: {
      title: "Here's what stands out in your Exam → Start performance",
      subtitle: 'Analysis of your Exam → Start conversion',
      paragraphs: [
        "Your conversion from exam to start is currently 64.3%, which suggests that a meaningful portion of clinically appropriate patients are not committing to treatment after being seen. This is the point in the funnel where intent exists, but confidence and clarity determine outcomes.",
        "Patterns like this typically reflect variability in case presentation, financial framing, or follow-up discipline rather than clinical quality. Patients may understand what is recommended, but not why now, or they leave the visit without a clear next step or time-bound decision path.",
        "Because exams are resource-intensive, leakage here carries a double cost: chair time is consumed without corresponding starts, and team effort does not convert into realised production. Improving performance at this stage often yields fast, high-leverage gains."
      ]
    },
    recommendation: {
      title: 'What we can do about it',
      subtitle: 'Recommended action plan',
      content: "I've prepared a comprehensive playbook targeting case presentation quality, financial conversation frameworks, and structured follow-up protocols. It includes diagnostic tools to identify presentation gaps and implementation support for same-visit commitments."
    }
  },
  {
    id: 'call-to-start',
    title: 'Overall Call → Start',
    goalValue: '65%',
    currentValue: '45.3%',
    chartData: [50, 48, 47, 46, 44, 45, 46, 45.3],
    comparison: { value: '-19.7%', type: 'vs goal' },
    diagnosis: {
      title: "Here's what the full funnel is telling us",
      subtitle: 'Analysis of your overall Call → Start conversion',
      paragraphs: [
        "Your overall Call → Start conversion is 45.3%, meaning fewer than half of initial enquiries ultimately become treatment starts. This metric doesn't fail on its own — it reflects the combined effect of small losses at each stage of the funnel.",
        "What matters here is not any single interaction, but the compounding effect of early- and mid-funnel friction. Even modest underperformance in call handling or case acceptance quickly translates into a material gap in realised growth.",
        "The implication is important: improving overall starts does not require more demand. It requires tightening execution across the funnel so existing interest is consistently converted into care."
      ]
    },
    recommendation: {
      title: 'What we can do about it',
      subtitle: 'Recommended action plan',
      content: "I've prepared an integrated funnel optimization playbook that addresses both early-stage conversion and mid-funnel commitment. It includes a diagnostic framework to identify the highest-leverage intervention points and coordinated protocols across your front desk and clinical teams."
    }
  }
];

export default function MultipleInsights({ onNavigate }: MultipleInsightsProps) {
  const [selectedMetric, setSelectedMetric] = useState<MetricType>('call-to-exam');

  const currentMetric = metricsData.find(m => m.id === selectedMetric) || metricsData[0];
  const hasActivePlaybook = false;

  const handleExplore = () => {
    console.log(`Navigate to playbook for ${currentMetric.title}`);
  };

  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
    } else if (view === 'chat') {
      onNavigate?.('chat');
    } else if (view === 'explore') {
      onNavigate?.('explore');
    } else if (view === 'goals') {
      onNavigate?.('goals');
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Dashboard" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="dashboard-multiple" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="px-8 py-8">
            <div className="max-w-6xl mx-auto">
              <div className="mb-10 text-center">
                <h1 className="text-3xl font-semibold text-gray-900 mb-2">Practice Insights</h1>
                <p className="text-sm text-gray-600">Click on any metric to view detailed analysis</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {metricsData.map((metric) => (
                  <button
                    key={metric.id}
                    onClick={() => setSelectedMetric(metric.id)}
                    className={`transition-all ${
                      selectedMetric === metric.id
                        ? 'ring-2 ring-orange-400 ring-offset-2'
                        : 'hover:ring-2 hover:ring-gray-300 hover:ring-offset-2'
                    }`}
                  >
                    <MetricCard
                      title={metric.title}
                      status="off-track"
                      goalValue={metric.goalValue}
                      currentValue={metric.currentValue}
                      chartData={metric.chartData}
                      comparison={metric.comparison}
                    />
                  </button>
                ))}
              </div>

              <div className="max-w-4xl mx-auto flex flex-col items-center">
                <div className="bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-200 rounded-2xl p-8 mb-8 w-full">
                  <div className="flex items-start gap-3 mb-5">
                    <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900 mb-1">{currentMetric.diagnosis.title}</h2>
                      <p className="text-sm text-purple-700">{currentMetric.diagnosis.subtitle}</p>
                    </div>
                  </div>

                  <div className="space-y-5 text-[15px] text-gray-800 leading-relaxed pl-11">
                    {currentMetric.diagnosis.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-2xl p-8 mb-8 w-full">
                  <div className="flex items-start gap-3 mb-5">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <Lightbulb className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900 mb-1">{currentMetric.recommendation.title}</h2>
                      <p className="text-sm text-blue-700">{currentMetric.recommendation.subtitle}</p>
                    </div>
                  </div>

                  <div className="text-[15px] text-gray-800 leading-relaxed pl-11">
                    <p>{currentMetric.recommendation.content}</p>
                  </div>
                </div>

                <div className="space-y-3 w-full max-w-lg">
                  {hasActivePlaybook ? (
                    <div className="bg-white border border-gray-200 rounded-xl p-5 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium text-gray-900">Playbook active</div>
                        <div className="text-xs text-gray-500 mt-1">Improve {currentMetric.title}</div>
                      </div>
                      <button
                        onClick={handleExplore}
                        className="px-5 py-2.5 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                      >
                        Review playbook performance
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={handleExplore}
                      className="w-full px-6 py-4 bg-blue-600 text-white rounded-xl text-base font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2.5 shadow-lg"
                    >
                      Start {currentMetric.title} Playbook
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  )}
                  <p className="text-xs text-gray-500 text-center px-4">
                    This playbook provides step-by-step guidance to diagnose root causes and implement targeted solutions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <AssistantSidebar variant="explore" goal={currentMetric.title} />
    </div>
  );
}

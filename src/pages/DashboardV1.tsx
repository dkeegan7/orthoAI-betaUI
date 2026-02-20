import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import ActivityCard from '../components/ActivityCard';
import MetricCard from '../components/MetricCard';
import AssistantSidebar from '../components/AssistantSidebar';

interface DashboardV1Props {
  onNavigate?: (page: string) => void;
}

export default function DashboardV1({ onNavigate }: DashboardV1Props) {
  const handleViewChange = (view: string) => {
    if (view === 'dashboard-multiple') {
      onNavigate?.('multiple-insights');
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
        <Header activeView="dashboard-v1" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="px-8 py-6">
            <section className="mb-7">
              <h2 className="text-base font-semibold text-gray-900 mb-3.5">Recent Activity</h2>
              <div className="grid grid-cols-3 gap-3.5">
                <ActivityCard
                  type="alert"
                  title="Initial lead capture stagnating"
                  description="Analysis of intake protocol recommended"
                />
                <ActivityCard
                  type="report"
                  title="Monthly performance roundup"
                  description="New status update ready for review"
                />
                <ActivityCard
                  type="alert"
                  title="Exam backlog risk"
                  description="Analysis of staff mix and scheduling recommended"
                />
              </div>
            </section>

            <section>
              <h2 className="text-base font-semibold text-gray-900 mb-3.5">Featured Insights</h2>
              <div className="grid grid-cols-3 gap-5 mb-5">
                <MetricCard
                  title="New Patient Starts"
                  status="excellent"
                  goalValue={110}
                  currentValue={99}
                  chartData={[45, 48, 47, 50, 55, 58, 65, 70]}
                  comparison={{ value: '+11', type: 'vs goal', direction: 'up' }}
                />
                <MetricCard
                  title="PBECD"
                  status="off-track"
                  goalValue="27%"
                  currentValue="32%"
                  chartData={[30, 35, 40, 50, 55, 52, 48, 45]}
                  comparison={{ value: '+5%', type: 'vs goal', direction: 'down' }}
                />
                <MetricCard
                  title="Contract Fee"
                  status="on-track"
                  goalValue="$5,600"
                  currentValue="$5,360"
                  chartData={[40, 45, 50, 55, 60, 62, 63, 65]}
                  comparison={{ value: '-$240', type: 'vs goal', direction: 'down' }}
                />
              </div>

              <div className="grid grid-cols-3 gap-5">
                <MetricCard
                  title="Case Acceptance"
                  status="behind"
                  benchmarkLabel="Benchmark"
                  benchmarkValue="70%"
                  currentLabel="Current"
                  currentValue="65%"
                  chartData={[35, 38, 42, 45, 50, 52, 55, 58]}
                  comparison={{ value: '-5%', type: 'vs benchmark', direction: 'down' }}
                />
                <MetricCard
                  title="Value per Visit"
                  status="ahead"
                  benchmarkLabel="Benchmark"
                  benchmarkValue="$330"
                  currentLabel="Current"
                  currentValue="$355"
                  chartData={[40, 42, 45, 50, 55, 58, 62, 68]}
                  comparison={{ value: '+$25', type: 'vs benchmark', direction: 'up' }}
                />
                <MetricCard
                  title="Revenue per FTE"
                  status="behind"
                  benchmarkLabel="Benchmark"
                  benchmarkValue="$220,000"
                  currentLabel="Current"
                  currentValue="$197,000"
                  chartData={[45, 48, 52, 54, 56, 58, 60, 62]}
                  comparison={{ value: '-$23,000', type: 'vs benchmark', direction: 'down' }}
                />
              </div>
            </section>
          </div>
        </main>
      </div>

      <AssistantSidebar variant="explore" goal="Contract Fee" />
    </div>
  );
}

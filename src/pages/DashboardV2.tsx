import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import ActivityCard from '../components/ActivityCard';
import MetricCard from '../components/MetricCard';
import AssistantSidebar from '../components/AssistantSidebar';

interface DashboardV2Props {
  onNavigate?: (page: string) => void;
}

export default function DashboardV2({ onNavigate }: DashboardV2Props) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Dashboard" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          title="PERFORMANCE CENTER"
          goals={72}
          benchmarks={68}
          trends={81}
          insightPaths={{ new: 5, active: 3 }}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="p-8">
            <section className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Priority Actions</h2>
              <div className="grid grid-cols-3 gap-4">
                <ActivityCard
                  type="alert"
                  title="Revenue tracking variance"
                  description="Quarterly projections need reconciliation"
                />
                <ActivityCard
                  type="event"
                  title="New benchmark data available"
                  description="Regional comparison metrics updated"
                />
                <ActivityCard
                  type="report"
                  title="Staff productivity analysis"
                  description="Monthly efficiency report ready"
                />
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Key Performance Indicators</h2>
              <div className="grid grid-cols-3 gap-6 mb-6">
                <MetricCard
                  title="Patient Acquisition"
                  status="excellent"
                  goalValue={125}
                  currentValue={132}
                  chartData={[50, 55, 58, 62, 68, 72, 75, 78]}
                  comparison={{ value: '+7', type: 'vs goal', direction: 'up' }}
                />
                <MetricCard
                  title="Treatment Acceptance"
                  status="on-track"
                  goalValue="75%"
                  currentValue="73%"
                  chartData={[55, 58, 60, 62, 65, 66, 67, 68]}
                  comparison={{ value: '-2%', type: 'vs goal', direction: 'down' }}
                />
                <MetricCard
                  title="Average Case Value"
                  status="excellent"
                  goalValue="$6,200"
                  currentValue="$6,450"
                  chartData={[52, 55, 58, 62, 65, 68, 70, 73]}
                  comparison={{ value: '+$250', type: 'vs goal', direction: 'up' }}
                />
              </div>

              <div className="grid grid-cols-3 gap-6">
                <MetricCard
                  title="Collections Rate"
                  status="ahead"
                  benchmarkLabel="Benchmark"
                  benchmarkValue="92%"
                  currentLabel="Current"
                  currentValue="95%"
                  chartData={[60, 62, 65, 68, 70, 72, 75, 78]}
                  comparison={{ value: '+3%', type: 'vs benchmark', direction: 'up' }}
                />
                <MetricCard
                  title="Chair Utilization"
                  status="near"
                  benchmarkLabel="Benchmark"
                  benchmarkValue="85%"
                  currentLabel="Current"
                  currentValue="84%"
                  chartData={[55, 58, 60, 62, 65, 67, 68, 70]}
                  comparison={{ value: '-1%', type: 'vs benchmark', direction: 'down' }}
                />
                <MetricCard
                  title="Profit Margin"
                  status="on-track"
                  benchmarkLabel="Benchmark"
                  benchmarkValue="38%"
                  currentLabel="Current"
                  currentValue="36%"
                  chartData={[50, 52, 54, 56, 58, 60, 62, 64]}
                  comparison={{ value: '-2%', type: 'vs benchmark', direction: 'down' }}
                />
              </div>
            </section>
          </div>
        </main>
      </div>

      <AssistantSidebar variant="explore" goal="Average Case Value" />
    </div>
  );
}

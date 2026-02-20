interface BenchmarkCardProps {
  title: string;
  actualLabel: string;
  actualValue: string | number;
  benchmarkLabel: string;
  benchmarkValue: string | number;
  gap?: string;
  variance: string;
  status: 'behind' | 'on-track' | 'ahead' | 'opportunity';
}

export default function BenchmarkCard({
  title,
  actualLabel,
  actualValue,
  benchmarkLabel,
  benchmarkValue,
  gap,
  variance,
  status
}: BenchmarkCardProps) {
  const statusConfig = {
    behind: {
      bgColor: 'bg-red-50',
      textColor: 'text-red-700',
      borderColor: 'border-red-200',
      label: 'Behind'
    },
    'on-track': {
      bgColor: 'bg-green-50',
      textColor: 'text-green-700',
      borderColor: 'border-green-200',
      label: 'On Track'
    },
    ahead: {
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
      borderColor: 'border-blue-200',
      label: 'Ahead'
    },
    opportunity: {
      bgColor: 'bg-green-50',
      textColor: 'text-green-700',
      borderColor: 'border-green-200',
      label: 'Opportunity'
    }
  };

  const config = statusConfig[status];

  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl p-6 max-w-md">
      <div className="flex items-start justify-between mb-6">
        <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
        <span className={`px-2.5 py-1 rounded-md text-xs font-medium ${config.bgColor} ${config.textColor}`}>
          {config.label}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="text-center">
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
            {actualLabel}
          </div>
          <div className="text-3xl font-bold text-gray-900">
            {actualValue}
          </div>
        </div>

        <div className="text-center">
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
            {benchmarkLabel}
          </div>
          <div className="text-3xl font-bold text-gray-900">
            {benchmarkValue}
          </div>
        </div>
      </div>

      {gap && (
        <div className="mb-4 text-center">
          <div className="text-sm font-medium text-gray-700">
            Gap: <span className={status === 'opportunity' ? 'text-green-600' : 'text-red-600'}>{gap}</span>
          </div>
        </div>
      )}

      <div className={`px-3 py-2 rounded-lg ${config.bgColor} ${config.borderColor} border text-center`}>
        <div className="text-sm font-medium text-gray-900">
          {variance}
        </div>
      </div>
    </div>
  );
}

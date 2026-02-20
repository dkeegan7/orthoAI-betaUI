interface TierToggleProps {
  selected: 'typical' | 'high' | 'frontier';
  onChange: (tier: 'typical' | 'high' | 'frontier') => void;
  size?: 'sm' | 'md' | 'lg';
}

export default function TierToggle({ selected, onChange, size = 'md' }: TierToggleProps) {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  const getButtonClasses = (tier: 'typical' | 'high' | 'frontier') => {
    const baseClasses = `${sizeClasses[size]} font-semibold rounded-lg transition-all duration-200`;

    if (selected === tier) {
      switch (tier) {
        case 'typical':
          return `${baseClasses} bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-200 ring-2 ring-blue-300`;
        case 'high':
          return `${baseClasses} bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-200 ring-2 ring-purple-300`;
        case 'frontier':
          return `${baseClasses} bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-200 ring-2 ring-green-300`;
      }
    }

    return `${baseClasses} bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900`;
  };

  return (
    <div className="inline-flex items-center gap-2">
      <button
        onClick={() => onChange('typical')}
        className={getButtonClasses('typical')}
      >
        Typical
      </button>
      <button
        onClick={() => onChange('high')}
        className={getButtonClasses('high')}
      >
        High Performing
      </button>
      <button
        onClick={() => onChange('frontier')}
        className={getButtonClasses('frontier')}
      >
        Frontier
      </button>
    </div>
  );
}

import { AlertTriangle, FileText, TrendingUp } from 'lucide-react';

interface ActivityCardProps {
  type: 'alert' | 'report' | 'event';
  title: string;
  description: string;
}

export default function ActivityCard({ type, title, description }: ActivityCardProps) {
  const config = {
    alert: {
      bg: 'bg-gradient-to-r from-red-50 to-rose-50',
      icon: AlertTriangle,
      iconColor: 'text-red-600',
      iconBg: 'bg-red-100',
      badge: 'Alert',
      badgeBg: 'bg-gradient-to-r from-red-100 to-rose-100',
      badgeText: 'text-red-700',
      borderColor: 'border-red-200'
    },
    report: {
      bg: 'bg-gradient-to-r from-blue-50 to-cyan-50',
      icon: FileText,
      iconColor: 'text-blue-600',
      iconBg: 'bg-blue-100',
      badge: 'Report',
      badgeBg: 'bg-gradient-to-r from-blue-100 to-cyan-100',
      badgeText: 'text-blue-700',
      borderColor: 'border-blue-200'
    },
    event: {
      bg: 'bg-gradient-to-r from-amber-50 to-yellow-50',
      icon: TrendingUp,
      iconColor: 'text-amber-600',
      iconBg: 'bg-amber-100',
      badge: 'Event',
      badgeBg: 'bg-gradient-to-r from-amber-100 to-yellow-100',
      badgeText: 'text-amber-700',
      borderColor: 'border-amber-200'
    }
  };

  const style = config[type];
  const Icon = style.icon;

  return (
    <div className={`${style.bg} rounded-lg px-4 py-3 flex items-center justify-between gap-4 border-2 ${style.borderColor} hover:shadow-md hover:scale-[1.02] transition-all duration-300`}>
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className={`p-2 ${style.iconBg} rounded-lg`}>
          <Icon className={`w-4 h-4 ${style.iconColor} flex-shrink-0`} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-sm leading-tight">{title}</h3>
          <p className="text-xs text-gray-600 mt-0.5 leading-tight">{description}</p>
        </div>
      </div>
      <span className={`${style.badgeBg} ${style.badgeText} px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap flex-shrink-0 shadow-sm`}>
        {style.badge}
      </span>
    </div>
  );
}

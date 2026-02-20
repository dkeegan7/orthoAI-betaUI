import { useState } from 'react';
import TierToggle from './TierToggle';

interface SummaryData {
  starts: number;
  netProduction: number;
  netCollections: number;
  overheadPercent: number;
  netIncome: number;
}

interface DomainUpliftSummaryProps {
  currentData: SummaryData;
  typicalData: SummaryData;
  highData: SummaryData;
  frontierData: SummaryData;
}

export default function DomainUpliftSummary({
  currentData,
  typicalData,
  highData,
  frontierData
}: DomainUpliftSummaryProps) {
  const [selectedTier, setSelectedTier] = useState<'typical' | 'high' | 'frontier'>('typical');

  const getSelectedData = () => {
    if (selectedTier === 'typical') return typicalData;
    if (selectedTier === 'high') return highData;
    return frontierData;
  };

  const selectedData = getSelectedData();

  const formatCurrency = (value: number) => {
    return `$${(value / 1000).toFixed(0)}K`;
  };

  const formatDelta = (current: number, selected: number) => {
    const delta = selected - current;
    const sign = delta >= 0 ? '+' : '';
    return `${sign}${Math.round(delta)}`;
  };

  const formatCurrencyDelta = (current: number, selected: number) => {
    const delta = selected - current;
    const sign = delta >= 0 ? '+' : '';
    return `${sign}${formatCurrency(Math.abs(delta))}`;
  };

  const formatPercentDelta = (current: number, selected: number) => {
    const delta = selected - current;
    const sign = delta >= 0 ? '+' : '';
    return `${sign}${delta.toFixed(1)}%`;
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-xl p-8 mb-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h3 className="text-2xl font-bold text-gray-900">Domain Uplift Summary</h3>
        <TierToggle selected={selectedTier} onChange={setSelectedTier} size="lg" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-300">
              <th className="text-left py-4 px-4 text-base font-bold text-gray-700">Metric</th>
              <th className="text-right py-4 px-4 text-base font-bold text-gray-700">Current</th>
              <th className="text-right py-4 px-4 text-base font-bold text-gray-700">
                {selectedTier === 'typical' ? 'Typical' : selectedTier === 'high' ? 'High Performing' : 'Frontier'}
              </th>
              <th className="text-right py-4 px-4 text-base font-bold text-gray-700">Δ</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-200">
              <td className="py-4 px-4 text-base text-gray-900 font-medium">Starts</td>
              <td className="py-4 px-4 text-base text-gray-900 text-right font-semibold">{currentData.starts}</td>
              <td className="py-4 px-4 text-base text-gray-900 text-right font-semibold">{selectedData.starts}</td>
              <td className={`py-4 px-4 text-base font-bold text-right ${
                selectedData.starts > currentData.starts ? 'text-green-600' :
                selectedData.starts < currentData.starts ? 'text-red-600' : 'text-gray-600'
              }`}>
                {formatDelta(currentData.starts, selectedData.starts)}
              </td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-4 px-4 text-base text-gray-900 font-medium">Net Production</td>
              <td className="py-4 px-4 text-base text-gray-900 text-right font-semibold">{formatCurrency(currentData.netProduction)}</td>
              <td className="py-4 px-4 text-base text-gray-900 text-right font-semibold">{formatCurrency(selectedData.netProduction)}</td>
              <td className={`py-4 px-4 text-base font-bold text-right ${
                selectedData.netProduction > currentData.netProduction ? 'text-green-600' :
                selectedData.netProduction < currentData.netProduction ? 'text-red-600' : 'text-gray-600'
              }`}>
                {formatCurrencyDelta(currentData.netProduction, selectedData.netProduction)}
              </td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-4 px-4 text-base text-gray-900 font-medium">Net Collections</td>
              <td className="py-4 px-4 text-base text-gray-900 text-right font-semibold">{formatCurrency(currentData.netCollections)}</td>
              <td className="py-4 px-4 text-base text-gray-900 text-right font-semibold">{formatCurrency(selectedData.netCollections)}</td>
              <td className={`py-4 px-4 text-base font-bold text-right ${
                selectedData.netCollections > currentData.netCollections ? 'text-green-600' :
                selectedData.netCollections < currentData.netCollections ? 'text-red-600' : 'text-gray-600'
              }`}>
                {formatCurrencyDelta(currentData.netCollections, selectedData.netCollections)}
              </td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-4 px-4 text-base text-gray-900 font-medium">Overhead % of Net Collections</td>
              <td className="py-4 px-4 text-base text-gray-900 text-right font-semibold">{currentData.overheadPercent.toFixed(1)}%</td>
              <td className="py-4 px-4 text-base text-gray-900 text-right font-semibold">{selectedData.overheadPercent.toFixed(1)}%</td>
              <td className={`py-4 px-4 text-base font-bold text-right ${
                selectedData.overheadPercent < currentData.overheadPercent ? 'text-green-600' :
                selectedData.overheadPercent > currentData.overheadPercent ? 'text-red-600' : 'text-gray-600'
              }`}>
                {formatPercentDelta(currentData.overheadPercent, selectedData.overheadPercent)}
              </td>
            </tr>
            <tr className="bg-blue-50">
              <td className="py-4 px-4 text-lg font-bold text-gray-900">Net Income</td>
              <td className="py-4 px-4 text-lg font-bold text-gray-900 text-right">{formatCurrency(currentData.netIncome)}</td>
              <td className="py-4 px-4 text-lg font-bold text-gray-900 text-right">{formatCurrency(selectedData.netIncome)}</td>
              <td className={`py-4 px-4 text-lg font-bold text-right ${
                selectedData.netIncome > currentData.netIncome ? 'text-green-600' :
                selectedData.netIncome < currentData.netIncome ? 'text-red-600' : 'text-gray-600'
              }`}>
                {formatCurrencyDelta(currentData.netIncome, selectedData.netIncome)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

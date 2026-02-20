import { useState } from 'react';
import { ChevronRight, Sparkles, MapPin, Users, Activity, Calendar } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

interface PracticeHealthProps {
  onNavigate?: (page: string) => void;
}

type Domain = 'funnel' | 'capacity' | 'efficiency' | 'financial';
type CapacityStep = 'starts' | 'staffing' | 'throughput' | 'latent' | 'score';
type FunnelStep = 'demand' | 'call-exam' | 'exam-start' | 'call-start' | 'potential' | 'score';
type EfficiencyStep = 'scheduling' | 'observation' | 'repair' | 'duration' | 'visits' | 'score';
type FinancialStep = 'overhead' | 'staff' | 'clinical' | 'equipment' | 'marketing' | 'other' | 'aligner' | 'score';
type SectionView = 'core' | 'diagnostics';
type DiagnosticType = 'marketing' | null;
type MarketingStep = 'spend' | 'demand' | 'exam' | 'start' | 'yield' | 'score';
type PageView = 'landing' | 'domain';

export default function PracticeHealth({ onNavigate }: PracticeHealthProps) {
  const [pageView, setPageView] = useState<PageView>('landing');
  const [sectionView, setSectionView] = useState<SectionView>('core');
  const [selectedDiagnostic, setSelectedDiagnostic] = useState<DiagnosticType>(null);
  const [activeDomain, setActiveDomain] = useState<Domain>('capacity');
  const [capacityStep, setCapacityStep] = useState<CapacityStep>('starts');
  const [funnelStep, setFunnelStep] = useState<FunnelStep>('demand');
  const [efficiencyStep, setEfficiencyStep] = useState<EfficiencyStep>('scheduling');
  const [financialStep, setFinancialStep] = useState<FinancialStep>('overhead');
  const [marketingStep, setMarketingStep] = useState<MarketingStep>('spend');

  const practiceProfile = {
    locations: 1,
    doctors: 1,
    clinicalFTE: 4.0,
    annualStarts: 507,
    clinicalFTEPer100Starts: 0.8,
    alignerMixPercent: 28
  };

  const capacityMetrics = {
    actualStarts: 507,
    expectedStartsP50: 468,
    expectedStartsP75: 631,
    expectedStartsP90: 882,
    startsPerClinicalFTE: 126.8,
    startsPerClinicalFTE_P50: 90.9,
    startsPerClinicalFTE_P75: 118.3,
    startsPerClinicalFTE_P90: 150.8,
    visitsPerClinicalFTE: 1179,
    visitsPerClinicalFTE_P50: 912,
    visitsPerClinicalFTE_P75: 1272,
    visitsPerClinicalFTE_P90: 1712,
    visitsPerStart: 9.3,
    latentVisitsToP75: 373,
    latentCapacityToP75: 40,
    latentCapacityToP90: 216
  };

  const funnelMetrics = {
    annualStarts: 507,
    expectedStartsP50: 468,
    expectedStartsP75: 631,
    expectedStartsP90: 882,
    callToExamP50: 82.9,
    callToExamP75: 90.1,
    callToExamP90: 94.0,
    examToStartP50: 72.8,
    examToStartP75: 84.2,
    examToStartP90: 94.3,
    callToStartP50: 59.2,
    callToStartP75: 71.4,
    callToStartP90: 79.3,
    callsRequiredTypical: 856,
    callsRequiredFrontier: 639,
    maxStartsFrontier: 679,
    incrementalStarts: 172,
    netProductionPerStart: 5539,
    currentNetProduction: 2808273,
    frontierNetProduction: 3760981,
    incrementalNetProduction: 952708
  };

  const efficiencyMetrics = {
    noShowPercent: 4.37,
    noShowP50: 4.37,
    noShowP75: 3.08,
    noShowP90: 2.15,
    obsStartsPercent: 0.9,
    obsStartsP50: 0.9,
    obsStartsP75: 5.3,
    obsStartsP90: 12.0,
    repairPercent: 15.6,
    repairP50: 15.6,
    repairP75: 11.0,
    repairP90: 7.6,
    overECDPercent: 16.3,
    overECDP50: 16.3,
    overECDP75: 10.8,
    overECDP90: 7.6,
    visitsPerCase: 16.93,
    mixWeightedFrontier: 12.84,
    bracesP50: 18.73,
    bracesP75: 16.34,
    bracesP90: 14.32,
    alignersP50: 12.16,
    alignersP75: 10.21,
    alignersP90: 8.64
  };

  const financialMetrics = {
    netCollections: 2808273,
    annualAlignerStarts: 152,
    revenueBand: 'Upper' as 'Small' | 'Mid' | 'Large' | 'Upper',
    alignerVolumeBand: 'High' as 'Low' | 'Mid' | 'High' | 'Very High',

    totalOverheadPercent: 55.2,
    totalOverheadTypical: 60.0,
    totalOverheadHighPerf: 48.4,
    totalOverheadFrontier: 38.7,

    staffCostPercent: 21.3,
    staffCostTypical: 22.9,
    staffCostHighPerf: 17.5,
    staffCostFrontier: 12.1,

    clinicalLabPercent: 4.8,
    clinicalLabTypical: 5.6,
    clinicalLabHighPerf: 2.7,
    clinicalLabFrontier: 1.0,

    equipmentFacilityPercent: 7.9,
    equipmentFacilityTypical: 8.6,
    equipmentFacilityHighPerf: 6.7,
    equipmentFacilityFrontier: 4.8,

    marketingPercent: 2.4,
    marketingTypical: 2.83,
    marketingHighPerf: 1.91,
    marketingFrontier: 1.13,

    otherPracticePercent: 5.7,
    otherPracticeTypical: 6.4,
    otherPracticeHighPerf: 4.9,
    otherPracticeFrontier: 3.1,

    alignerCostPerStart: 1150,
    alignerCostTypical: 1300,
    alignerCostHighPerf: 1099,
    alignerCostFrontier: 834
  };

  const marketingMetrics = {
    netCollections: 2808273,
    netProduction: 2808273,
    totalStarts: 507,
    newPatientCalls: 826,
    revenueBand: 'Upper' as 'Small' | 'Mid' | 'Large' | 'Upper',

    marketingSpendPercent: 2.4,
    marketingSpendTypical: 2.83,
    marketingSpendHighPerf: 1.91,
    marketingSpendFrontier: 1.13,

    costPerCall: 82,
    costPerCallTypical: 96,
    costPerCallHighPerf: 59,
    costPerCallFrontier: 35,

    examConversionPercent: 82.9,
    examConversionTypical: 84.9,
    examConversionHighPerf: 78.8,
    examConversionFrontier: 71.0,

    callToStartPercent: 61.4,
    callToStartTypical: 61.4,
    callToStartHighPerf: 71.4,
    callToStartFrontier: 79.3,

    netProductionPerStart: 5539,
    netProductionPerStartTypical: 5382,
    netProductionPerStartHighPerf: 5995,
    netProductionPerStartFrontier: 7193
  };

  const getStartsStatus = () => {
    const { actualStarts, expectedStartsP50, expectedStartsP75, expectedStartsP90 } = capacityMetrics;
    if (actualStarts >= expectedStartsP90) return 'Frontier';
    if (actualStarts >= expectedStartsP75) return 'High-performing';
    if (actualStarts >= expectedStartsP50) return 'Typical';
    return 'Below';
  };

  const getStaffingStatus = () => {
    const { startsPerClinicalFTE, startsPerClinicalFTE_P50, startsPerClinicalFTE_P75, startsPerClinicalFTE_P90 } = capacityMetrics;
    if (startsPerClinicalFTE >= startsPerClinicalFTE_P90) return 'Frontier';
    if (startsPerClinicalFTE >= startsPerClinicalFTE_P75) return 'Efficient';
    if (startsPerClinicalFTE >= startsPerClinicalFTE_P50) return 'Typical';
    return 'Staff-heavy';
  };

  const getThroughputStatus = () => {
    const { visitsPerClinicalFTE, visitsPerClinicalFTE_P50, visitsPerClinicalFTE_P75, visitsPerClinicalFTE_P90 } = capacityMetrics;
    if (visitsPerClinicalFTE >= visitsPerClinicalFTE_P90) return 'Frontier';
    if (visitsPerClinicalFTE >= visitsPerClinicalFTE_P75) return 'High-performing';
    if (visitsPerClinicalFTE >= visitsPerClinicalFTE_P50) return 'Typical';
    return 'Under-utilised';
  };

  const calculateCapacityScore = () => {
    const startsRatio = (capacityMetrics.actualStarts - capacityMetrics.expectedStartsP50) /
                        (capacityMetrics.expectedStartsP90 - capacityMetrics.expectedStartsP50);
    const startsScore = Math.max(0, Math.min(100, 50 + (startsRatio * 50)));

    const staffingRatio = (capacityMetrics.startsPerClinicalFTE - capacityMetrics.startsPerClinicalFTE_P50) /
                          (capacityMetrics.startsPerClinicalFTE_P90 - capacityMetrics.startsPerClinicalFTE_P50);
    const staffingScore = Math.max(0, Math.min(100, 50 + (staffingRatio * 50)));

    const throughputRatio = (capacityMetrics.visitsPerClinicalFTE - capacityMetrics.visitsPerClinicalFTE_P50) /
                            (capacityMetrics.visitsPerClinicalFTE_P90 - capacityMetrics.visitsPerClinicalFTE_P50);
    const throughputScore = Math.max(0, Math.min(100, 50 + (throughputRatio * 50)));

    return {
      composite: 56,
      starts: Math.round(startsScore),
      staffing: Math.round(staffingScore),
      throughput: Math.round(throughputScore)
    };
  };

  const calculateFunnelScore = () => {
    return {
      composite: 74,
      demand: 57,
      generation: 88,
      conversion: 77,
      endToEnd: 75
    };
  };

  const getNoShowStatus = () => {
    const { noShowPercent, noShowP50, noShowP75, noShowP90 } = efficiencyMetrics;
    if (noShowPercent <= noShowP90) return 'Frontier';
    if (noShowPercent <= noShowP75) return 'High-performing';
    if (noShowPercent <= noShowP50) return 'Typical';
    return 'Below';
  };

  const getObsStatus = () => {
    const { obsStartsPercent, obsStartsP50, obsStartsP75, obsStartsP90 } = efficiencyMetrics;
    if (obsStartsPercent >= obsStartsP90) return 'Frontier';
    if (obsStartsPercent >= obsStartsP75) return 'High-performing';
    if (obsStartsPercent >= obsStartsP50) return 'Typical';
    return 'Below';
  };

  const getRepairStatus = () => {
    const { repairPercent, repairP50, repairP75, repairP90 } = efficiencyMetrics;
    if (repairPercent <= repairP90) return 'Frontier';
    if (repairPercent <= repairP75) return 'High-performing';
    if (repairPercent <= repairP50) return 'Typical';
    return 'Below';
  };

  const getOverECDStatus = () => {
    const { overECDPercent, overECDP50, overECDP75, overECDP90 } = efficiencyMetrics;
    if (overECDPercent <= overECDP90) return 'Frontier';
    if (overECDPercent <= overECDP75) return 'High-performing';
    if (overECDPercent <= overECDP50) return 'Typical';
    return 'Below';
  };

  const getVisitEfficiencyStatus = () => {
    const { visitsPerCase, mixWeightedFrontier } = efficiencyMetrics;
    const ratio = mixWeightedFrontier / visitsPerCase;
    if (ratio >= 0.90) return 'Frontier';
    if (ratio >= 0.75) return 'High-performing';
    if (ratio >= 0.60) return 'Typical';
    return 'Below';
  };

  const calculateEfficiencyScore = () => {
    // Scheduling Efficiency: (Frontier ÷ Current) × 100 (lower is better)
    const schedulingScore = Math.min(100, Math.round((efficiencyMetrics.noShowP90 / efficiencyMetrics.noShowPercent) * 100));

    // Observation Pool Efficiency: (Current ÷ Frontier) × 100 (higher is better)
    const observationScore = Math.min(100, Math.round((efficiencyMetrics.obsStartsPercent / efficiencyMetrics.obsStartsP90) * 100));

    // Repair Burden: (Frontier ÷ Current) × 100 (lower is better)
    const repairScore = Math.min(100, Math.round((efficiencyMetrics.repairP90 / efficiencyMetrics.repairPercent) * 100));

    // Treatment Duration Control: (Frontier ÷ Current) × 100 (lower is better)
    const durationScore = Math.min(100, Math.round((efficiencyMetrics.overECDP90 / efficiencyMetrics.overECDPercent) * 100));

    // Visit Efficiency: Given as 76
    const visitScore = 76;

    return {
      composite: 55,
      scheduling: schedulingScore,
      observation: observationScore,
      repair: repairScore,
      duration: durationScore,
      visits: visitScore
    };
  };

  const getOverheadStatus = () => {
    const { totalOverheadPercent, totalOverheadTypical, totalOverheadHighPerf, totalOverheadFrontier } = financialMetrics;
    if (totalOverheadPercent <= totalOverheadFrontier) return 'Frontier';
    if (totalOverheadPercent <= totalOverheadHighPerf) return 'High-performing';
    if (totalOverheadPercent <= totalOverheadTypical) return 'Typical';
    return 'Below';
  };

  const getStaffCostStatus = () => {
    const { staffCostPercent, staffCostTypical, staffCostHighPerf, staffCostFrontier } = financialMetrics;
    if (staffCostPercent <= staffCostFrontier) return 'Frontier';
    if (staffCostPercent <= staffCostHighPerf) return 'High-performing';
    if (staffCostPercent <= staffCostTypical) return 'Typical';
    return 'Below';
  };

  const getClinicalLabStatus = () => {
    const { clinicalLabPercent, clinicalLabTypical, clinicalLabHighPerf, clinicalLabFrontier } = financialMetrics;
    if (clinicalLabPercent <= clinicalLabFrontier) return 'Frontier';
    if (clinicalLabPercent <= clinicalLabHighPerf) return 'High-performing';
    if (clinicalLabPercent <= clinicalLabTypical) return 'Typical';
    return 'Below';
  };

  const getEquipmentFacilityStatus = () => {
    const { equipmentFacilityPercent, equipmentFacilityTypical, equipmentFacilityHighPerf, equipmentFacilityFrontier } = financialMetrics;
    if (equipmentFacilityPercent <= equipmentFacilityFrontier) return 'Frontier';
    if (equipmentFacilityPercent <= equipmentFacilityHighPerf) return 'High-performing';
    if (equipmentFacilityPercent <= equipmentFacilityTypical) return 'Typical';
    return 'Below';
  };

  const getMarketingStatus = () => {
    const { marketingPercent, marketingTypical, marketingHighPerf, marketingFrontier } = financialMetrics;
    if (marketingPercent <= marketingFrontier) return 'Frontier';
    if (marketingPercent <= marketingHighPerf) return 'High-performing';
    if (marketingPercent <= marketingTypical) return 'Typical';
    return 'Below';
  };

  const getOtherPracticeStatus = () => {
    const { otherPracticePercent, otherPracticeTypical, otherPracticeHighPerf, otherPracticeFrontier } = financialMetrics;
    if (otherPracticePercent <= otherPracticeFrontier) return 'Frontier';
    if (otherPracticePercent <= otherPracticeHighPerf) return 'High-performing';
    if (otherPracticePercent <= otherPracticeTypical) return 'Typical';
    return 'Below';
  };

  const getAlignerCostStatus = () => {
    const { alignerCostPerStart, alignerCostTypical, alignerCostHighPerf, alignerCostFrontier } = financialMetrics;
    if (alignerCostPerStart <= alignerCostFrontier) return 'Frontier';
    if (alignerCostPerStart <= alignerCostHighPerf) return 'High-performing';
    if (alignerCostPerStart <= alignerCostTypical) return 'Typical';
    return 'Below';
  };

  const calculateFinancialScore = () => {
    const overheadRatio = (financialMetrics.totalOverheadTypical - financialMetrics.totalOverheadPercent) /
                          (financialMetrics.totalOverheadTypical - financialMetrics.totalOverheadFrontier);
    const overheadScore = Math.max(0, Math.min(100, 50 + (overheadRatio * 50)));

    const staffRatio = (financialMetrics.staffCostTypical - financialMetrics.staffCostPercent) /
                       (financialMetrics.staffCostTypical - financialMetrics.staffCostFrontier);
    const staffScore = Math.max(0, Math.min(100, 50 + (staffRatio * 50)));

    const clinicalRatio = (financialMetrics.clinicalLabTypical - financialMetrics.clinicalLabPercent) /
                          (financialMetrics.clinicalLabTypical - financialMetrics.clinicalLabFrontier);
    const clinicalScore = Math.max(0, Math.min(100, 50 + (clinicalRatio * 50)));

    const equipmentRatio = (financialMetrics.equipmentFacilityTypical - financialMetrics.equipmentFacilityPercent) /
                           (financialMetrics.equipmentFacilityTypical - financialMetrics.equipmentFacilityFrontier);
    const equipmentScore = Math.max(0, Math.min(100, 50 + (equipmentRatio * 50)));

    const marketingRatio = (financialMetrics.marketingTypical - financialMetrics.marketingPercent) /
                           (financialMetrics.marketingTypical - financialMetrics.marketingFrontier);
    const marketingScore = Math.max(0, Math.min(100, 50 + (marketingRatio * 50)));

    const otherRatio = (financialMetrics.otherPracticeTypical - financialMetrics.otherPracticePercent) /
                       (financialMetrics.otherPracticeTypical - financialMetrics.otherPracticeFrontier);
    const otherScore = Math.max(0, Math.min(100, 50 + (otherRatio * 50)));

    const alignerRatio = (financialMetrics.alignerCostTypical - financialMetrics.alignerCostPerStart) /
                         (financialMetrics.alignerCostTypical - financialMetrics.alignerCostFrontier);
    const alignerScore = Math.max(0, Math.min(100, 50 + (alignerRatio * 50)));

    const composite = Math.round((overheadScore + staffScore + clinicalScore + equipmentScore + marketingScore + otherScore + alignerScore) / 7);

    return {
      composite,
      overhead: Math.round(overheadScore),
      staff: Math.round(staffScore),
      clinical: Math.round(clinicalScore),
      equipment: Math.round(equipmentScore),
      marketing: Math.round(marketingScore),
      other: Math.round(otherScore),
      aligner: Math.round(alignerScore)
    };
  };

  const getMarketingSpendStatus = () => {
    const { marketingSpendPercent, marketingSpendTypical, marketingSpendHighPerf, marketingSpendFrontier } = marketingMetrics;
    if (marketingSpendPercent <= marketingSpendFrontier) return 'Frontier';
    if (marketingSpendPercent <= marketingSpendHighPerf) return 'High-performing';
    if (marketingSpendPercent <= marketingSpendTypical) return 'Typical';
    return 'Below';
  };

  const getDemandEfficiencyStatus = () => {
    const { costPerCall, costPerCallTypical, costPerCallHighPerf, costPerCallFrontier } = marketingMetrics;
    if (costPerCall <= costPerCallFrontier) return 'Frontier';
    if (costPerCall <= costPerCallHighPerf) return 'High-performing';
    if (costPerCall <= costPerCallTypical) return 'Typical';
    return 'Below';
  };

  const getExamConversionStatus = () => {
    const { examConversionPercent, examConversionTypical, examConversionHighPerf, examConversionFrontier } = marketingMetrics;
    if (examConversionPercent >= examConversionFrontier) return 'Frontier';
    if (examConversionPercent >= examConversionHighPerf) return 'High-performing';
    if (examConversionPercent >= examConversionTypical) return 'Typical';
    return 'Below';
  };

  const getCallToStartStatus = () => {
    const { callToStartPercent, callToStartTypical, callToStartHighPerf, callToStartFrontier } = marketingMetrics;
    if (callToStartPercent >= callToStartFrontier) return 'Frontier';
    if (callToStartPercent >= callToStartHighPerf) return 'High-performing';
    if (callToStartPercent >= callToStartTypical) return 'Typical';
    return 'Below';
  };

  const getEconomicYieldStatus = () => {
    const { netProductionPerStart, netProductionPerStartTypical, netProductionPerStartHighPerf, netProductionPerStartFrontier } = marketingMetrics;
    if (netProductionPerStart >= netProductionPerStartFrontier) return 'Frontier';
    if (netProductionPerStart >= netProductionPerStartHighPerf) return 'High-performing';
    if (netProductionPerStart >= netProductionPerStartTypical) return 'Typical';
    return 'Below';
  };

  const calculateMarketingScore = () => {
    const spendRatio = (marketingMetrics.marketingSpendTypical - marketingMetrics.marketingSpendPercent) /
                       (marketingMetrics.marketingSpendTypical - marketingMetrics.marketingSpendFrontier);
    const spendScore = Math.max(0, Math.min(100, 50 + (spendRatio * 50)));

    const demandRatio = (marketingMetrics.costPerCallTypical - marketingMetrics.costPerCall) /
                        (marketingMetrics.costPerCallTypical - marketingMetrics.costPerCallFrontier);
    const demandScore = Math.max(0, Math.min(100, 50 + (demandRatio * 50)));

    const examRatio = (marketingMetrics.examConversionPercent - marketingMetrics.examConversionTypical) /
                      (marketingMetrics.examConversionFrontier - marketingMetrics.examConversionTypical);
    const examScore = Math.max(0, Math.min(100, 50 + (examRatio * 50)));

    const startRatio = (marketingMetrics.callToStartPercent - marketingMetrics.callToStartTypical) /
                       (marketingMetrics.callToStartFrontier - marketingMetrics.callToStartTypical);
    const startScore = Math.max(0, Math.min(100, 50 + (startRatio * 50)));

    const yieldRatio = (marketingMetrics.netProductionPerStart - marketingMetrics.netProductionPerStartTypical) /
                       (marketingMetrics.netProductionPerStartFrontier - marketingMetrics.netProductionPerStartTypical);
    const yieldScore = Math.max(0, Math.min(100, 50 + (yieldRatio * 50)));

    const composite = Math.round((spendScore + demandScore + examScore + startScore + yieldScore) / 5);

    return {
      composite,
      spend: Math.round(spendScore),
      demand: Math.round(demandScore),
      exam: Math.round(examScore),
      start: Math.round(startScore),
      yield: Math.round(yieldScore)
    };
  };

  const calculateOverallPracticeHealth = () => {
    const capacityScore = calculateCapacityScore().composite;
    const funnelScore = calculateFunnelScore().composite;
    const efficiencyScore = calculateEfficiencyScore().composite;
    const financialScore = calculateFinancialScore().composite;

    const overallScore = Math.round((capacityScore + funnelScore + efficiencyScore + financialScore) / 4);

    return {
      overall: overallScore,
      capacity: capacityScore,
      funnel: funnelScore,
      efficiency: efficiencyScore,
      financial: financialScore
    };
  };

  const getScoreStatus = (score: number) => {
    if (score >= 90) return 'Frontier';
    if (score >= 75) return 'High-performing';
    return 'Typical';
  };

  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
    } else if (view === 'chat') {
      onNavigate?.('chat');
    }
  };

  const renderCapacityWizard = () => {
    const scores = calculateCapacityScore();

    if (capacityStep === 'starts') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Starts vs Expected Capacity"
            primaryValue={capacityMetrics.actualStarts}
            primaryLabel="Annual Starts"
            benchmarks={[
              { label: 'Typical (≈ median)', value: capacityMetrics.expectedStartsP50 },
              { label: 'High-Performing', value: capacityMetrics.expectedStartsP75 },
              { label: 'Frontier', value: capacityMetrics.expectedStartsP90 }
            ]}
            status={getStartsStatus()}
          />

          <AssistantInsight>
            <p className="mb-3">
              Expected capacity for your practice is calculated based on your current clinical resources: <span className="font-semibold">{practiceProfile.locations} {practiceProfile.locations === 1 ? 'location' : 'locations'} with {practiceProfile.clinicalFTE} clinical FTE</span>.
            </p>
            <p className="mb-3">
              Your practice is currently operating at the <span className="font-semibold">Typical level</span> with {capacityMetrics.actualStarts} annual starts. This represents standard performance for single-location practices with similar staffing levels.
            </p>
            <p className="mb-3">
              High-performing practices achieve approximately <span className="font-semibold">{capacityMetrics.expectedStartsP75} annual starts</span> without adding staff or clinical days.
            </p>
            <p>
              Frontier practices reach approximately <span className="font-semibold">{capacityMetrics.expectedStartsP90} starts</span> through consistently high throughput and disciplined operations.
            </p>
          </AssistantInsight>

          <div className="flex justify-end">
            <button
              onClick={() => setCapacityStep('staffing')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Clinical Staffing
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (capacityStep === 'staffing') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Clinical Staffing Intensity"
            primaryValue={capacityMetrics.startsPerClinicalFTE}
            primaryLabel="Starts per Clinical FTE"
            benchmarks={[
              { label: 'Typical (≈ median)', value: capacityMetrics.startsPerClinicalFTE_P50 },
              { label: 'High-Performing', value: capacityMetrics.startsPerClinicalFTE_P75 },
              { label: 'Frontier', value: capacityMetrics.startsPerClinicalFTE_P90 }
            ]}
            status={getStaffingStatus()}
            decimalPlaces={1}
          />

          <AssistantInsight>
            <p className="mb-3">
              At <span className="font-semibold">{capacityMetrics.startsPerClinicalFTE.toFixed(1)} starts per clinical FTE</span>, your staffing intensity is at High-Performing levels (compared to Typical of {capacityMetrics.startsPerClinicalFTE_P50.toFixed(1)}).
            </p>
            <p className="mb-3">
              <span className="font-semibold">Staffing is not the limiting factor</span> for your practice. Your clinical team size is appropriate for your current volume. The opportunity lies in how effectively you're converting existing staffing capacity into completed treatment visits.
            </p>
            <p>
              Your staffing efficiency is strong. The focus should be on increasing visit throughput per FTE to unlock latent capacity without adding clinical resources.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setCapacityStep('starts')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setCapacityStep('throughput')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Clinical Throughput
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (capacityStep === 'throughput') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Clinical Throughput"
            primaryValue={capacityMetrics.visitsPerClinicalFTE}
            primaryLabel="Treatment Visits per Clinical FTE"
            benchmarks={[
              { label: 'Typical (≈ median)', value: capacityMetrics.visitsPerClinicalFTE_P50 },
              { label: 'High-Performing', value: capacityMetrics.visitsPerClinicalFTE_P75 },
              { label: 'Frontier', value: capacityMetrics.visitsPerClinicalFTE_P90 }
            ]}
            status={getThroughputStatus()}
          />

          <AssistantInsight>
            <p className="mb-3">
              At <span className="font-semibold">{capacityMetrics.visitsPerClinicalFTE.toLocaleString()} treatment visits per clinical FTE</span>, your practice is operating at a Typical throughput level (compared to {capacityMetrics.visitsPerClinicalFTE_P50.toLocaleString()} visits per clinical FTE for Typical peers).
            </p>
            <p className="mb-3">
              <span className="font-semibold">This metric reflects coordination and scheduling effectiveness</span>—how well available clinical time is converted into completed treatment visits.
            </p>
            <p className="mb-3">
              High-performing practices achieve approximately <span className="font-semibold">{capacityMetrics.visitsPerClinicalFTE_P75.toLocaleString()} visits per clinical FTE</span>.
            </p>
            <p>
              Frontier practices exceed <span className="font-semibold">{capacityMetrics.visitsPerClinicalFTE_P90.toLocaleString()} visits per clinical FTE</span>.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setCapacityStep('staffing')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setCapacityStep('latent')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Latent Capacity
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (capacityStep === 'latent') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Latent Starts Capacity</h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-5">
                <div className="text-xs font-medium text-purple-700 mb-2">To High-Performing</div>
                <div className="text-4xl font-bold text-purple-900 mb-1">+{capacityMetrics.latentCapacityToP75}</div>
                <div className="text-xs text-purple-700">Additional Starts Possible</div>
              </div>

              <div className="bg-gradient-to-br from-purple-100 to-purple-200 border border-purple-300 rounded-lg p-5">
                <div className="text-xs font-medium text-purple-800 mb-2">To Frontier</div>
                <div className="text-4xl font-bold text-purple-900 mb-1">+{capacityMetrics.latentCapacityToP90}</div>
                <div className="text-xs text-purple-800">Additional Starts Possible</div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Status</span>
                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                  Opportunity
                </span>
              </div>
            </div>
          </div>

          <AssistantInsight>
            <p className="mb-3">
              This represents <span className="font-semibold">unrealized capacity</span> in your practice. These are additional starts you could support with your existing team and clinical days.
            </p>
            <p className="mb-3">
              <span className="font-semibold">No additional staff or clinical days are assumed</span> in this calculation. The capacity exists within your current resource base.
            </p>
            <p>
              The primary operational lever is <span className="font-semibold">coordination and visit scheduling</span>. By improving how you convert available clinical time into completed treatment visits, you can unlock significant capacity without hiring or expanding clinic hours.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setCapacityStep('throughput')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setCapacityStep('score')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              View Health Score
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (capacityStep === 'score') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-8 text-center">Capacity Health Score</h3>

            <div className="mb-10 text-center">
              <div className="inline-flex items-end gap-2 mb-6">
                <div className="text-7xl font-bold text-purple-600">{scores.composite}</div>
                <div className="text-2xl text-gray-400 mb-3">/100</div>
              </div>

              <div className="relative h-2.5 bg-gray-200 rounded-full overflow-hidden mb-3 max-w-md mx-auto">
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-600 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${scores.composite}%` }}
                />
              </div>

              <div className="flex justify-between text-xs text-gray-500 max-w-md mx-auto">
                <span>0</span>
                <span className="font-medium text-gray-600">Typical ≈ 50</span>
                <span className="font-medium text-orange-600">High-Performing ≈ 75</span>
                <span className="font-medium text-green-600">Frontier ≈ 90+</span>
              </div>
            </div>

            <div className="space-y-2.5 max-w-md mx-auto">
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Starts vs Expected</span>
                <span className="text-base font-bold text-purple-600">{scores.starts}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Clinical Cost Efficiency</span>
                <span className="text-base font-bold text-purple-600">{scores.staffing}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Clinical Throughput</span>
                <span className="text-base font-bold text-purple-600">{scores.throughput}</span>
              </div>
            </div>
          </div>

          <AssistantInsight>
            <p className="mb-3">
              Your capacity health is solid, with staffing intensity above Typical levels. The primary constraint is converting available clinical capacity into starts.
            </p>
            <p>
              Improving coordination and scheduling to High-Performing levels would unlock approximately <span className="font-semibold">{capacityMetrics.latentCapacityToP75} additional annual starts</span> without adding staff, chairs, or clinical days.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setCapacityStep('latent')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setCapacityStep('starts')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Review from Start
            </button>
          </div>
        </div>
      );
    }
  };

  const renderFunnelWizard = () => {
    const scores = calculateFunnelScore();

    if (funnelStep === 'demand') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Starts Demand Target"
            primaryValue={funnelMetrics.annualStarts}
            primaryLabel="Annual Starts"
            benchmarks={[
              { label: 'Typical (≈ median)', value: funnelMetrics.expectedStartsP50 },
              { label: 'High-Performing', value: funnelMetrics.expectedStartsP75 },
              { label: 'Frontier', value: funnelMetrics.expectedStartsP90 }
            ]}
            status="Typical"
          />

          <AlignmentScoreCard
            title="Starts Demand Alignment"
            score={Math.round(50 + ((funnelMetrics.annualStarts - funnelMetrics.expectedStartsP50) / funnelMetrics.expectedStartsP50 * 100))}
            supportingText={`You are operating ~${Math.round(((funnelMetrics.annualStarts - funnelMetrics.expectedStartsP50) / funnelMetrics.expectedStartsP50) * 100)}% above the typical demand level for your current clinical capacity.`}
          />

          <AssistantInsight>
            <p className="mb-3">
              Expected demand for your practice is calculated from your current clinical capacity: <span className="font-semibold">{practiceProfile.locations} {practiceProfile.locations === 1 ? 'location' : 'locations'} with {practiceProfile.clinicalFTE} clinical FTE</span>.
            </p>
            <p className="mb-3">
              At <span className="font-semibold">{funnelMetrics.annualStarts} starts</span>, your practice is operating at a Typical level of funnel demand. High-performing practices of similar size consistently generate around <span className="font-semibold">{funnelMetrics.expectedStartsP75} starts</span> without adding staff or clinical days.
            </p>
            <p className="mb-3">
              Your Starts Demand Alignment score compares your actual starts volume to what a typical practice with your current clinical capacity would support. At <span className="font-semibold">{Math.round(50 + ((funnelMetrics.annualStarts - funnelMetrics.expectedStartsP50) / funnelMetrics.expectedStartsP50 * 100))}</span>, you are modestly above typical, indicating demand is present but not yet fully aligned with your capacity.
            </p>
            <p>
              Frontier practices exceed <span className="font-semibold">{funnelMetrics.expectedStartsP90} starts</span> through exceptional funnel execution.
            </p>
          </AssistantInsight>

          <div className="flex justify-end">
            <button
              onClick={() => setFunnelStep('call-exam')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Call to Exam
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (funnelStep === 'call-exam') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Call to Exam Conversion"
            primaryValue={funnelMetrics.callToExamP50}
            primaryLabel="Conversion Rate (%)"
            benchmarks={[
              { label: 'Typical (≈ median)', value: funnelMetrics.callToExamP50 },
              { label: 'High-Performing', value: funnelMetrics.callToExamP75 },
              { label: 'Frontier', value: funnelMetrics.callToExamP90 }
            ]}
            status="Typical"
            decimalPlaces={1}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              Call to exam conversion measures how effectively inbound demand is captured and scheduled.
            </p>
            <p className="mb-3">
              Typical practices convert roughly <span className="font-semibold">82.9%</span> of calls into exams.
            </p>
            <p>
              High-performing practices exceed <span className="font-semibold">90%</span> through disciplined call handling, fast response times, and consistent front-desk execution.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setFunnelStep('demand')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setFunnelStep('exam-start')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Exam to Start
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (funnelStep === 'exam-start') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Exam to Start Conversion"
            primaryValue={funnelMetrics.examToStartP50}
            primaryLabel="Conversion Rate (%)"
            benchmarks={[
              { label: 'Typical (≈ median)', value: funnelMetrics.examToStartP50 },
              { label: 'High-Performing', value: funnelMetrics.examToStartP75 },
              { label: 'Frontier', value: funnelMetrics.examToStartP90 }
            ]}
            status="Typical"
            decimalPlaces={1}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              Exam to start conversion reflects treatment acceptance and consult effectiveness.
            </p>
            <p className="mb-3">
              Typical practices convert about <span className="font-semibold">72.8%</span> of exams into starts.
            </p>
            <p>
              High-performing practices exceed <span className="font-semibold">84%</span> through strong clinical communication, financial clarity, and same-day start capability.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setFunnelStep('call-exam')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setFunnelStep('call-start')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Call to Start
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (funnelStep === 'call-start') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Call to Start Conversion"
            primaryValue={funnelMetrics.callToStartP50}
            primaryLabel="Conversion Rate (%)"
            benchmarks={[
              { label: 'Typical (≈ median)', value: funnelMetrics.callToStartP50 },
              { label: 'High-Performing', value: funnelMetrics.callToStartP75 },
              { label: 'Frontier', value: funnelMetrics.callToStartP90 }
            ]}
            status="Typical"
            decimalPlaces={1}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              Call to start conversion captures the full effectiveness of the funnel, combining demand capture, scheduling discipline, and treatment acceptance into a single measure.
            </p>
            <p className="mb-3">
              Typical practices convert approximately <span className="font-semibold">59%</span> of inbound calls into starts.
              High-performing practices convert around <span className="font-semibold">71%</span>, while Frontier practices convert nearly <span className="font-semibold">80%</span> of calls into treatment starts.
            </p>
            <p className="mb-3">
              At your current performance level, generating <span className="font-semibold">507</span> starts requires approximately <span className="font-semibold">856</span> new patient calls.
              If the funnel operated at Frontier performance, the same start volume could be achieved with roughly <span className="font-semibold">639</span> calls, or substantially more starts could be generated from the same demand.
            </p>
            <p>
              This gap represents lost value driven by funnel execution rather than demand availability.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setFunnelStep('exam-start')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setFunnelStep('potential')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Frontier Potential
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (funnelStep === 'potential') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Frontier Funnel Potential</h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-5">
                <div className="text-xs font-medium text-purple-700 mb-2">Maximum Starts at Frontier</div>
                <div className="text-4xl font-bold text-purple-900 mb-1">{funnelMetrics.maxStartsFrontier}</div>
                <div className="text-xs text-purple-700">Frontier Funnel Performance</div>
              </div>

              <div className="bg-gradient-to-br from-purple-100 to-purple-200 border border-purple-300 rounded-lg p-5">
                <div className="text-xs font-medium text-purple-800 mb-2">Incremental Starts</div>
                <div className="text-4xl font-bold text-purple-900 mb-1">+{funnelMetrics.incrementalStarts}</div>
                <div className="text-xs text-purple-800">Additional Starts Possible</div>
              </div>
            </div>

            <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="text-xs font-medium text-gray-600 mb-3">Economic Context</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Net Production per Start (Typical)</span>
                  <span className="font-semibold text-gray-900">${funnelMetrics.netProductionPerStart.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Current Net Production</span>
                  <span className="font-semibold text-gray-900">${funnelMetrics.currentNetProduction.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Frontier Funnel Net Production</span>
                  <span className="font-semibold text-gray-900">${funnelMetrics.frontierNetProduction.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-300">
                  <span className="text-gray-900 font-medium">Incremental Net Production</span>
                  <span className="font-bold text-purple-600">+${(funnelMetrics.incrementalNetProduction / 1000000).toFixed(1)}M</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Status</span>
                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                  Opportunity
                </span>
              </div>
            </div>
          </div>

          <AssistantInsight>
            <p className="mb-3">
              If the funnel operated at Frontier performance without adding staff, chairs, or clinical days, the practice could generate approximately <span className="font-semibold">{funnelMetrics.incrementalStarts} additional starts per year</span>.
            </p>
            <p>
              This represents nearly <span className="font-semibold">$1.0M in incremental net production</span> driven entirely by funnel execution rather than clinical expansion.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setFunnelStep('call-start')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setFunnelStep('score')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              View Health Score
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (funnelStep === 'score') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-8 text-center">Funnel Health Score</h3>

            <div className="mb-10 text-center">
              <div className="inline-flex items-end gap-2 mb-6">
                <div className="text-7xl font-bold text-purple-600">{scores.composite}</div>
                <div className="text-2xl text-gray-400 mb-3">/100</div>
              </div>

              <div className="relative h-2.5 bg-gray-200 rounded-full overflow-hidden mb-3 max-w-md mx-auto">
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-600 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${scores.composite}%` }}
                />
              </div>

              <div className="flex justify-between text-xs text-gray-500 max-w-md mx-auto">
                <span>0</span>
                <span className="font-medium text-gray-600">Typical ≈ 50</span>
                <span className="font-medium text-orange-600">High-Performing ≈ 75</span>
                <span className="font-medium text-green-600">Frontier ≈ 90+</span>
              </div>
            </div>

            <div className="space-y-2.5 max-w-md mx-auto">
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Starts Demand Alignment</span>
                <span className="text-base font-bold text-purple-600">{scores.demand}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Demand Generation Effectiveness</span>
                <span className="text-base font-bold text-purple-600">{scores.generation}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Conversion Effectiveness</span>
                <span className="text-base font-bold text-purple-600">{scores.conversion}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">End-to-End Funnel Health</span>
                <span className="text-base font-bold text-purple-600">{scores.endToEnd}</span>
              </div>
            </div>
          </div>

          <AssistantInsight>
            <p className="mb-3">
              Overall funnel health is High-Performing, but not yet Frontier.
            </p>
            <p className="mb-3">
              Demand capture is relatively strong, indicating that marketing and call handling are not the primary constraint.
            </p>
            <p className="mb-3">
              The largest sources of lost value sit in conversion effectiveness and end-to-end funnel coordination.
            </p>
            <p>
              Closing the remaining gap to Frontier performance would unlock substantial additional starts and production without increasing marketing spend or clinical capacity.
            </p>
          </AssistantInsight>

          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Recommended Playbooks</h3>
            <div className="space-y-3">
              <button
                onClick={() => onNavigate?.('funnel-optimisation')}
                className="w-full text-left bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-4 hover:shadow-md hover:border-purple-300 transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-gray-900 mb-1">Funnel Optimisation</div>
                    <div className="text-xs text-gray-600">Targets conversion effectiveness and end-to-end funnel coordination</div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-purple-600 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              <button
                onClick={() => onNavigate?.('clinical-cadence')}
                className="w-full text-left bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-4 hover:shadow-md hover:border-purple-300 transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-gray-900 mb-1">Clinical Cadence & Visit Reduction</div>
                    <div className="text-xs text-gray-600">Improves downstream conversion and coordination between exams and starts</div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-purple-600 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              <button
                onClick={() => onNavigate?.('care-model-design')}
                className="w-full text-left bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-4 hover:shadow-md hover:border-purple-300 transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-gray-900 mb-1">Care Model & Modality Design</div>
                    <div className="text-xs text-gray-600">Aligns treatment delivery to reduce friction and improve start velocity</div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-purple-600 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setFunnelStep('potential')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setFunnelStep('demand')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Review from Start
            </button>
          </div>
        </div>
      );
    }
  };

  const renderEfficiencyWizard = () => {
    const scores = calculateEfficiencyScore();

    if (efficiencyStep === 'scheduling') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Scheduling Efficiency (No-show %)"
            primaryValue={efficiencyMetrics.noShowPercent}
            primaryLabel="No-show %"
            benchmarks={[
              { label: 'Typical (≈ median)', value: efficiencyMetrics.noShowP50 },
              { label: 'High-Performing', value: efficiencyMetrics.noShowP75 },
              { label: 'Frontier', value: efficiencyMetrics.noShowP90 }
            ]}
            status={getNoShowStatus()}
            decimalPlaces={2}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              No-show rate reflects schedule erosion within an existing capacity envelope.
              At Typical performance, approximately 4–5% of scheduled appointments are lost to no-shows.
            </p>
            <p className="mb-3">
              High-performing practices reduce this to around 3% through tighter confirmation
              processes and scheduling discipline.
            </p>
            <p>
              Frontier practices operate near 2%, preserving meaningful chair time without
              adding staff or days.
            </p>
          </AssistantInsight>

          <div className="flex justify-end">
            <button
              onClick={() => setEfficiencyStep('observation')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Observation Pool
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (efficiencyStep === 'observation') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Observation Pool Efficiency"
            primaryValue={efficiencyMetrics.obsStartsPercent}
            primaryLabel="% of Starts from OBS"
            benchmarks={[
              { label: 'Typical (≈ median)', value: efficiencyMetrics.obsStartsP50 },
              { label: 'High-Performing', value: efficiencyMetrics.obsStartsP75 },
              { label: 'Frontier (observed)', value: efficiencyMetrics.obsStartsP90 }
            ]}
            status={getObsStatus()}
            decimalPlaces={1}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              Observation patients represent stored demand that has already incurred
              acquisition cost.
            </p>
            <p className="mb-3">
              Typical practices convert fewer than 1% of starts from OBS.
              High-performing practices activate 5% or more through systematic follow-up,
              while the best-observed practices exceed 10%.
            </p>
            <p>
              Under-utilised OBS pools represent pure efficiency loss rather than lack of demand.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setEfficiencyStep('scheduling')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setEfficiencyStep('repair')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Repair Burden
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (efficiencyStep === 'repair') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Repair Burden"
            primaryValue={efficiencyMetrics.repairPercent}
            primaryLabel="Repair Visits as % of Treatment Visits"
            benchmarks={[
              { label: 'Typical (≈ median)', value: efficiencyMetrics.repairP50 },
              { label: 'High-Performing', value: efficiencyMetrics.repairP75 },
              { label: 'Frontier', value: efficiencyMetrics.repairP90 }
            ]}
            status={getRepairStatus()}
            decimalPlaces={1}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              Repair visits consume chair time without advancing treatment progress
              and are a major source of hidden inefficiency.
            </p>
            <p className="mb-3">
              Typical practices see repairs account for 15% or more of visits.
              High-performing practices reduce this closer to 10% through protocol
              standardisation and quality control.
            </p>
            <p>
              Frontier practices operate below 8%.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setEfficiencyStep('observation')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setEfficiencyStep('duration')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Duration Leakage
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (efficiencyStep === 'duration') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Treatment Duration Leakage"
            primaryValue={efficiencyMetrics.overECDPercent}
            primaryLabel="% of Patients Over ECD (60+ days)"
            benchmarks={[
              { label: 'Typical (≈ median)', value: efficiencyMetrics.overECDP50 },
              { label: 'High-Performing', value: efficiencyMetrics.overECDP75 },
              { label: 'Frontier', value: efficiencyMetrics.overECDP90 }
            ]}
            status={getOverECDStatus()}
            decimalPlaces={1}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              Patients extending significantly beyond estimated completion dates
              create visit inflation and long-term schedule drag.
            </p>
            <p className="mb-3">
              Typical practices have more than 15% of patients running over ECD.
              High-performing practices keep this closer to 10% through monitoring
              and intervention.
            </p>
            <p>
              Frontier practices maintain over-ECD rates below 8%.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setEfficiencyStep('repair')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setEfficiencyStep('visits')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Visit Efficiency
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (efficiencyStep === 'visits') {
      return (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">Visit Efficiency</h3>

            <div className="mb-8 text-center">
              <div className="text-sm text-gray-500 mb-3 uppercase tracking-wide">Visits per Completed Case (mix-weighted)</div>
              <div className="text-6xl font-bold text-gray-900 mb-2">{efficiencyMetrics.visitsPerCase.toFixed(2)}</div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
                <span className="text-sm text-gray-600">Mix-weighted Frontier Target:</span>
                <span className="text-base font-bold text-gray-900">{efficiencyMetrics.mixWeightedFrontier.toFixed(2)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 border border-purple-200 rounded-xl p-6">
                <div className="flex items-center justify-center mb-4">
                  <div className="text-sm font-semibold text-purple-900 uppercase tracking-wide">Braces</div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2.5 px-4 bg-white/60 rounded-lg">
                    <span className="text-sm text-purple-900/70">Typical</span>
                    <span className="text-base font-bold text-purple-900">{efficiencyMetrics.bracesP50.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 px-4 bg-white/60 rounded-lg">
                    <span className="text-sm text-purple-900/70">High-Performing</span>
                    <span className="text-base font-bold text-purple-900">{efficiencyMetrics.bracesP75.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 px-4 bg-white/80 rounded-lg border border-purple-300">
                    <span className="text-sm font-medium text-purple-900">Frontier</span>
                    <span className="text-base font-bold text-purple-900">{efficiencyMetrics.bracesP90.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 border border-purple-200 rounded-xl p-6">
                <div className="flex items-center justify-center mb-4">
                  <div className="text-sm font-semibold text-purple-900 uppercase tracking-wide">Aligners</div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2.5 px-4 bg-white/60 rounded-lg">
                    <span className="text-sm text-purple-900/70">Typical</span>
                    <span className="text-base font-bold text-purple-900">{efficiencyMetrics.alignersP50.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 px-4 bg-white/60 rounded-lg">
                    <span className="text-sm text-purple-900/70">High-Performing</span>
                    <span className="text-base font-bold text-purple-900">{efficiencyMetrics.alignersP75.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 px-4 bg-white/80 rounded-lg border border-purple-300">
                    <span className="text-sm font-medium text-purple-900">Frontier</span>
                    <span className="text-base font-bold text-purple-900">{efficiencyMetrics.alignersP90.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-base text-gray-600 font-medium">Performance Status</span>
                <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-semibold">
                  {getVisitEfficiencyStatus()}
                </span>
              </div>
            </div>
          </div>

          <AssistantInsight>
            <p className="mb-3">
              Your practice is performing at <span className="font-semibold">High-Performing</span> level for visit efficiency, averaging <span className="font-semibold">{efficiencyMetrics.visitsPerCase.toFixed(2)} visits per completed case</span>.
            </p>
            <p className="mb-3">
              To reach Frontier performance, you would need to reduce visits per case to approximately <span className="font-semibold">{efficiencyMetrics.mixWeightedFrontier.toFixed(2)}</span>, a reduction of <span className="font-semibold">{(efficiencyMetrics.visitsPerCase - efficiencyMetrics.mixWeightedFrontier).toFixed(2)} visits per case</span>.
            </p>
            <p>
              This improvement would unlock significant schedule capacity without adding staff, chairs, or clinical days, allowing you to treat more patients with existing resources.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setEfficiencyStep('duration')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setEfficiencyStep('score')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              View Health Score
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (efficiencyStep === 'score') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-8 text-center">Efficiency Health Score</h3>

            <div className="mb-10 text-center">
              <div className="inline-flex items-end gap-2 mb-6">
                <div className="text-7xl font-bold text-purple-600">{scores.composite}</div>
                <div className="text-2xl text-gray-400 mb-3">/100</div>
              </div>

              <div className="relative h-2.5 bg-gray-200 rounded-full overflow-hidden mb-3 max-w-md mx-auto">
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-600 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${scores.composite}%` }}
                />
              </div>

              <div className="flex justify-between text-xs text-gray-500 max-w-md mx-auto">
                <span>0</span>
                <span className="font-medium text-gray-600">Typical ≈ 50</span>
                <span className="font-medium text-orange-600">High-Performing ≈ 75</span>
                <span className="font-medium text-green-600">Frontier ≈ 90+</span>
              </div>
            </div>

            <div className="space-y-2.5 max-w-md mx-auto">
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Scheduling Efficiency</span>
                <span className="text-base font-bold text-purple-600">{scores.scheduling}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Observation Pool Efficiency</span>
                <span className="text-base font-bold text-purple-600">{scores.observation}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Repair Burden</span>
                <span className="text-base font-bold text-purple-600">{scores.repair}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Treatment Duration Control</span>
                <span className="text-base font-bold text-purple-600">{scores.duration}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Visit Efficiency</span>
                <span className="text-base font-bold text-purple-600">{scores.visits}</span>
              </div>
            </div>
          </div>

          <AssistantInsight>
            <p className="mb-3">
              Overall efficiency health is Typical.
            </p>
            <p className="mb-3">
              Most inefficiency is driven by avoidable schedule erosion, extended
              treatment duration, and excess visits rather than insufficient demand
              or capacity.
            </p>
            <p>
              Improving internal execution across these areas would unlock meaningful
              capacity and economic value without growth or expansion.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setEfficiencyStep('visits')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setEfficiencyStep('scheduling')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Review from Start
            </button>
          </div>
        </div>
      );
    }
  };

  const renderFinancialWizard = () => {
    const scores = calculateFinancialScore();

    if (financialStep === 'overhead') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Total Overhead Discipline"
            primaryValue={financialMetrics.totalOverheadPercent}
            primaryLabel="Total Overhead % of Net Collections"
            benchmarks={[
              { label: 'Typical', value: financialMetrics.totalOverheadTypical },
              { label: 'High-Performing', value: financialMetrics.totalOverheadHighPerf },
              { label: 'Frontier', value: financialMetrics.totalOverheadFrontier }
            ]}
            status={getOverheadStatus()}
            decimalPlaces={1}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              Total overhead reflects overall cost discipline relative to practice scale. Your practice operates in the <span className="font-semibold">{financialMetrics.revenueBand}</span> revenue band, where benchmarks are conditioned to ensure fair comparison.
            </p>
            <p className="mb-3">
              At <span className="font-semibold">{financialMetrics.totalOverheadPercent.toFixed(1)}%</span> of net collections, your total overhead is performing at <span className="font-semibold">{getOverheadStatus()}</span> level.
            </p>
            <p>
              Frontier practices consistently operate with materially lower overhead without compromising growth or care quality through disciplined cost management and operational efficiency.
            </p>
          </AssistantInsight>

          <div className="flex justify-end">
            <button
              onClick={() => setFinancialStep('staff')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Staff Cost
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (financialStep === 'staff') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Staff Cost Discipline"
            primaryValue={financialMetrics.staffCostPercent}
            primaryLabel="Staff % of Net Collections"
            benchmarks={[
              { label: 'Typical', value: financialMetrics.staffCostTypical },
              { label: 'High-Performing', value: financialMetrics.staffCostHighPerf },
              { label: 'Frontier', value: financialMetrics.staffCostFrontier }
            ]}
            status={getStaffCostStatus()}
            decimalPlaces={1}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              Staff cost discipline reflects scheduling, role clarity, and utilisation rather than staffing adequacy. Your practice is at <span className="font-semibold">{getStaffCostStatus()}</span> level with <span className="font-semibold">{financialMetrics.staffCostPercent.toFixed(1)}%</span> of net collections going to staff costs.
            </p>
            <p className="mb-3">
              This metric is benchmarked within the <span className="font-semibold">{financialMetrics.revenueBand}</span> revenue band to ensure appropriate comparison with similar-sized practices.
            </p>
            <p>
              Frontier practices achieve lower staff ratios through workflow design and operational consistency, not understaffing.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setFinancialStep('overhead')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setFinancialStep('clinical')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Clinical & Lab
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (financialStep === 'clinical') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Clinical & Lab Discipline (Ex-Aligner)"
            primaryValue={financialMetrics.clinicalLabPercent}
            primaryLabel="Clinical & Lab % of Net Collections (Ex-Aligner)"
            benchmarks={[
              { label: 'Typical', value: financialMetrics.clinicalLabTypical },
              { label: 'High-Performing', value: financialMetrics.clinicalLabHighPerf },
              { label: 'Frontier', value: financialMetrics.clinicalLabFrontier }
            ]}
            status={getClinicalLabStatus()}
            decimalPlaces={1}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              This metric isolates non-aligner clinical and lab cost control. At <span className="font-semibold">{financialMetrics.clinicalLabPercent.toFixed(1)}%</span>, your practice is performing at <span className="font-semibold">{getClinicalLabStatus()}</span> level.
            </p>
            <p className="mb-3">
              Frontier performance reflects tight protocol discipline and clear cost classification rather than reduced care intensity.
            </p>
            <p>
              Values align with industry benchmarks when computed from dollar totals and properly exclude aligner expenses to isolate core clinical cost discipline.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setFinancialStep('staff')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setFinancialStep('equipment')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Equipment & Facility
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (financialStep === 'equipment') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Equipment & Facility Efficiency"
            primaryValue={financialMetrics.equipmentFacilityPercent}
            primaryLabel="Equipment & Facility % of Net Collections"
            benchmarks={[
              { label: 'Typical', value: financialMetrics.equipmentFacilityTypical },
              { label: 'High-Performing', value: financialMetrics.equipmentFacilityHighPerf },
              { label: 'Frontier', value: financialMetrics.equipmentFacilityFrontier }
            ]}
            status={getEquipmentFacilityStatus()}
            decimalPlaces={1}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              Equipment and facility costs reflect capital intensity and footprint efficiency. At <span className="font-semibold">{financialMetrics.equipmentFacilityPercent.toFixed(1)}%</span>, your practice is at <span className="font-semibold">{getEquipmentFacilityStatus()}</span> level.
            </p>
            <p>
              Frontier practices maintain lower ratios by matching facility investment tightly to throughput and utilisation, avoiding over-capitalization while maintaining modern, functional clinical environments.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setFinancialStep('clinical')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setFinancialStep('marketing')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Marketing
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (financialStep === 'marketing') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Marketing Efficiency"
            primaryValue={financialMetrics.marketingPercent}
            primaryLabel="Marketing % of Net Collections"
            benchmarks={[
              { label: 'Typical', value: financialMetrics.marketingTypical },
              { label: 'High-Performing', value: financialMetrics.marketingHighPerf },
              { label: 'Frontier', value: financialMetrics.marketingFrontier }
            ]}
            status={getMarketingStatus()}
            decimalPlaces={2}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              Marketing efficiency reflects how effectively demand is generated relative to revenue scale. At <span className="font-semibold">{financialMetrics.marketingPercent.toFixed(2)}%</span>, your practice is performing at <span className="font-semibold">{getMarketingStatus()}</span> level.
            </p>
            <p>
              Lower percentages at Frontier reflect stronger conversion and brand momentum rather than reduced marketing activity. These practices generate more revenue per marketing dollar through better targeting and conversion optimization.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setFinancialStep('equipment')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setFinancialStep('other')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Other Practice Costs
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (financialStep === 'other') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Other Practice Cost Control"
            primaryValue={financialMetrics.otherPracticePercent}
            primaryLabel="Other Practice % of Net Collections"
            benchmarks={[
              { label: 'Typical', value: financialMetrics.otherPracticeTypical },
              { label: 'High-Performing', value: financialMetrics.otherPracticeHighPerf },
              { label: 'Frontier', value: financialMetrics.otherPracticeFrontier }
            ]}
            status={getOtherPracticeStatus()}
            decimalPlaces={1}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              Other Practice expenses represent costs not clearly classified into staffing, facilities, marketing, or clinical delivery. At <span className="font-semibold">{financialMetrics.otherPracticePercent.toFixed(1)}%</span>, your practice is at <span className="font-semibold">{getOtherPracticeStatus()}</span> level.
            </p>
            <p>
              Well-run practices reduce this category by tightening cost classification and eliminating recurring low-value spend. This requires regular review of miscellaneous expenses and disciplined vendor management.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setFinancialStep('marketing')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setFinancialStep('aligner')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Aligner Costs
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (financialStep === 'aligner') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Aligner Purchasing Efficiency"
            primaryValue={financialMetrics.alignerCostPerStart}
            primaryLabel="Aligner Cost per Aligner Start"
            benchmarks={[
              { label: 'Typical', value: financialMetrics.alignerCostTypical },
              { label: 'High-Performing', value: financialMetrics.alignerCostHighPerf },
              { label: 'Frontier', value: financialMetrics.alignerCostFrontier }
            ]}
            status={getAlignerCostStatus()}
          />

          <AssistantInsight>
            <p className="mb-3">
              Aligner unit cost is driven by absolute aligner volume and purchasing discipline, not overall practice size. Your practice has approximately <span className="font-semibold">{financialMetrics.annualAlignerStarts} annual aligner starts</span>, placing you in the <span className="font-semibold">{financialMetrics.alignerVolumeBand}</span> volume band.
            </p>
            <p className="mb-3">
              At <span className="font-semibold">${financialMetrics.alignerCostPerStart}</span> per start, you are performing at <span className="font-semibold">{getAlignerCostStatus()}</span> level.
            </p>
            <p>
              Frontier performance exists at every volume tier through contract management and ordering discipline. Even lower-volume practices can achieve competitive pricing through multi-year commitments and vendor negotiations.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setFinancialStep('other')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setFinancialStep('score')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              View Health Score
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (financialStep === 'score') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-8 text-center">Financial Health Score</h3>

            <div className="mb-10 text-center">
              <div className="inline-flex items-end gap-2 mb-6">
                <div className="text-7xl font-bold text-purple-600">{scores.composite}</div>
                <div className="text-2xl text-gray-400 mb-3">/100</div>
              </div>

              <div className="relative h-2.5 bg-gray-200 rounded-full overflow-hidden mb-3 max-w-md mx-auto">
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-600 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${scores.composite}%` }}
                />
              </div>

              <div className="flex justify-between text-xs text-gray-500 max-w-md mx-auto">
                <span>0</span>
                <span className="font-medium text-gray-600">Typical ≈ 50</span>
                <span className="font-medium text-orange-600">High-Performing ≈ 75</span>
                <span className="font-medium text-green-600">Frontier ≈ 90+</span>
              </div>
            </div>

            <div className="space-y-2.5 max-w-md mx-auto">
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Total Overhead Discipline</span>
                <span className="text-base font-bold text-purple-600">{scores.overhead}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Staff Cost Discipline</span>
                <span className="text-base font-bold text-purple-600">{scores.staff}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Clinical & Lab Discipline</span>
                <span className="text-base font-bold text-purple-600">{scores.clinical}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Equipment & Facility Efficiency</span>
                <span className="text-base font-bold text-purple-600">{scores.equipment}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Marketing Efficiency</span>
                <span className="text-base font-bold text-purple-600">{scores.marketing}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Other Practice Cost Control</span>
                <span className="text-base font-bold text-purple-600">{scores.other}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Aligner Purchasing Efficiency</span>
                <span className="text-base font-bold text-purple-600">{scores.aligner}</span>
              </div>
            </div>
          </div>

          <AssistantInsight>
            <p className="mb-3">
              Financial performance reflects disciplined cost control relative to practice scale and treatment mix. All seven components contribute equally to the overall Financial Health Score.
            </p>
            <p className="mb-3">
              Improvement opportunities lie primarily in classification clarity, procurement discipline, and aligning cost structure to operational reality rather than reducing care quality.
            </p>
            <p>
              Frontier practices achieve superior financial performance through systematic cost discipline across all categories while maintaining or improving clinical outcomes and patient experience.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setFinancialStep('aligner')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setFinancialStep('overhead')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Review from Start
            </button>
          </div>
        </div>
      );
    }
  };

  const renderMarketingWizard = () => {
    const scores = calculateMarketingScore();

    if (marketingStep === 'spend') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Marketing Spend Discipline"
            primaryValue={marketingMetrics.marketingSpendPercent}
            primaryLabel="Marketing % of Net Collections"
            benchmarks={[
              { label: 'Typical', value: marketingMetrics.marketingSpendTypical },
              { label: 'High-Performing', value: marketingMetrics.marketingSpendHighPerf },
              { label: 'Frontier', value: marketingMetrics.marketingSpendFrontier }
            ]}
            status={getMarketingSpendStatus()}
            decimalPlaces={2}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              Marketing spend discipline reflects how much of practice revenue is reinvested into demand generation. Your practice operates in the <span className="font-semibold">{marketingMetrics.revenueBand}</span> revenue band.
            </p>
            <p className="mb-3">
              At <span className="font-semibold">{marketingMetrics.marketingSpendPercent.toFixed(2)}%</span>, your marketing spend is at <span className="font-semibold">{getMarketingSpendStatus()}</span> level.
            </p>
            <p>
              Lower ratios at Frontier reflect stronger brand momentum and conversion rather than reduced marketing activity.
            </p>
          </AssistantInsight>

          <div className="flex justify-end">
            <button
              onClick={() => setMarketingStep('demand')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Demand Efficiency
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (marketingStep === 'demand') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Demand Efficiency"
            primaryValue={marketingMetrics.costPerCall}
            primaryLabel="Marketing $ per New Patient Call"
            benchmarks={[
              { label: 'Typical', value: marketingMetrics.costPerCallTypical },
              { label: 'High-Performing', value: marketingMetrics.costPerCallHighPerf },
              { label: 'Frontier', value: marketingMetrics.costPerCallFrontier }
            ]}
            status={getDemandEfficiencyStatus()}
          />

          <AssistantInsight>
            <p className="mb-3">
              Demand efficiency measures how effectively marketing dollars convert into patient inquiries. At <span className="font-semibold">${marketingMetrics.costPerCall}</span> per call, you are performing at <span className="font-semibold">{getDemandEfficiencyStatus()}</span> level.
            </p>
            <p>
              Frontier practices generate substantially more demand per dollar spent through targeting, messaging, and channel mix optimization.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setMarketingStep('spend')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setMarketingStep('exam')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Exam Effectiveness
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (marketingStep === 'exam') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Marketing to Exam Effectiveness"
            primaryValue={marketingMetrics.examConversionPercent}
            primaryLabel="Exam / New Patient Call %"
            benchmarks={[
              { label: 'Typical', value: marketingMetrics.examConversionTypical },
              { label: 'High-Performing', value: marketingMetrics.examConversionHighPerf },
              { label: 'Frontier', value: marketingMetrics.examConversionFrontier }
            ]}
            status={getExamConversionStatus()}
            decimalPlaces={1}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              This metric captures how effectively inbound demand is converted into scheduled exams. At <span className="font-semibold">{marketingMetrics.examConversionPercent.toFixed(1)}%</span>, you are at <span className="font-semibold">{getExamConversionStatus()}</span> level.
            </p>
            <p>
              Performance reflects both lead quality and front-desk execution. Higher conversion rates indicate well-targeted marketing and effective intake processes.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setMarketingStep('demand')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setMarketingStep('start')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Start Effectiveness
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (marketingStep === 'start') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Marketing to Start Effectiveness"
            primaryValue={marketingMetrics.callToStartPercent}
            primaryLabel="Call to Start %"
            benchmarks={[
              { label: 'Typical', value: marketingMetrics.callToStartTypical },
              { label: 'High-Performing', value: marketingMetrics.callToStartHighPerf },
              { label: 'Frontier', value: marketingMetrics.callToStartFrontier }
            ]}
            status={getCallToStartStatus()}
            decimalPlaces={1}
            isPercentage={true}
          />

          <AssistantInsight>
            <p className="mb-3">
              Call to start conversion reflects the full effectiveness of the marketing and intake funnel. At <span className="font-semibold">{marketingMetrics.callToStartPercent.toFixed(1)}%</span>, you are at <span className="font-semibold">{getCallToStartStatus()}</span> level.
            </p>
            <p>
              Frontier practices convert substantially more demand into starts without increasing spend through disciplined execution across the entire patient journey.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setMarketingStep('exam')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setMarketingStep('yield')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              Next: Economic Yield
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (marketingStep === 'yield') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <MetricCard
            title="Economic Yield of Marketing"
            primaryValue={marketingMetrics.netProductionPerStart}
            primaryLabel="Net Production per Start"
            benchmarks={[
              { label: 'Typical', value: marketingMetrics.netProductionPerStartTypical },
              { label: 'High-Performing', value: marketingMetrics.netProductionPerStartHighPerf },
              { label: 'Frontier', value: marketingMetrics.netProductionPerStartFrontier }
            ]}
            status={getEconomicYieldStatus()}
          />

          <AssistantInsight>
            <p className="mb-3">
              Economic yield reflects the value of cases entering the practice. At <span className="font-semibold">${marketingMetrics.netProductionPerStart.toLocaleString()}</span> per start, you are at <span className="font-semibold">{getEconomicYieldStatus()}</span> level.
            </p>
            <p>
              Higher-performing practices generate stronger case value through treatment mix, case acceptance, and fee discipline. This metric reflects both marketing quality and clinical case selection.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setMarketingStep('start')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setMarketingStep('score')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              View Health Score
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (marketingStep === 'score') {
      return (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-8 text-center">Marketing Health Score</h3>

            <div className="mb-10 text-center">
              <div className="inline-flex items-end gap-2 mb-6">
                <div className="text-7xl font-bold text-purple-600">{scores.composite}</div>
                <div className="text-2xl text-gray-400 mb-3">/100</div>
              </div>

              <div className="relative h-2.5 bg-gray-200 rounded-full overflow-hidden mb-3 max-w-md mx-auto">
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-600 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${scores.composite}%` }}
                />
              </div>

              <div className="flex justify-between text-xs text-gray-500 max-w-md mx-auto">
                <span>0</span>
                <span className="font-medium text-gray-600">Typical ≈ 50</span>
                <span className="font-medium text-orange-600">High-Performing ≈ 75</span>
                <span className="font-medium text-green-600">Frontier ≈ 90+</span>
              </div>
            </div>

            <div className="space-y-2.5 max-w-md mx-auto">
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Marketing Spend Discipline</span>
                <span className="text-base font-bold text-purple-600">{scores.spend}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Demand Efficiency</span>
                <span className="text-base font-bold text-purple-600">{scores.demand}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Marketing to Exam Effectiveness</span>
                <span className="text-base font-bold text-purple-600">{scores.exam}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Marketing to Start Effectiveness</span>
                <span className="text-base font-bold text-purple-600">{scores.start}</span>
              </div>
              <div className="flex items-center justify-between py-3 px-5 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">Economic Yield of Marketing</span>
                <span className="text-base font-bold text-purple-600">{scores.yield}</span>
              </div>
            </div>
          </div>

          <AssistantInsight>
            <p className="mb-3">
              Marketing optimisation is not about spending more, but about improving demand efficiency, conversion quality, and economic yield.
            </p>
            <p>
              Frontier performance reflects disciplined spend combined with strong operational execution across the entire patient acquisition funnel.
            </p>
          </AssistantInsight>

          <div className="flex justify-between">
            <button
              onClick={() => setMarketingStep('yield')}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setMarketingStep('spend')}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Review from Start
            </button>
          </div>
        </div>
      );
    }
  };

  const renderDiagnosticsLibrary = () => {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Diagnostics</h3>
          <p className="text-sm text-gray-600 mb-6">
            Select a diagnostic to run a detailed assessment of specific operational areas.
          </p>
          <div className="grid gap-4">
            <button
              onClick={() => {
                setSelectedDiagnostic('marketing');
                setMarketingStep('spend');
              }}
              className="w-full bg-white border-2 border-gray-200 hover:border-purple-300 rounded-xl p-6 text-left transition-all hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Marketing Optimisation</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Assess marketing spend efficiency, demand generation, conversion effectiveness, and economic yield.
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded">5 Metrics</span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">15-20 min</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderDiagnosticContent = () => {
    if (selectedDiagnostic === 'marketing') {
      return (
        <div>
          <div className="mb-6 max-w-4xl mx-auto">
            <button
              onClick={() => setSelectedDiagnostic(null)}
              className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-2"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              Back to Diagnostics
            </button>
          </div>
          {renderMarketingWizard()}
        </div>
      );
    }

    return renderDiagnosticsLibrary();
  };

  const renderLandingPage = () => {
    const healthScores = calculateOverallPracticeHealth();

    return (
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="bg-white border border-gray-200 rounded-xl p-10 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Overall Practice Health</h2>

          <div className="mb-10 text-center">
            <div className="inline-flex items-end gap-2 mb-6">
              <div className="text-7xl font-bold text-purple-600">{healthScores.overall}</div>
              <div className="text-2xl text-gray-400 mb-3">/100</div>
            </div>

            <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden mb-4 max-w-2xl mx-auto">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-600 to-purple-500 rounded-full transition-all duration-500"
                style={{ width: `${healthScores.overall}%` }}
              />
            </div>

            <div className="flex justify-between text-xs text-gray-500 max-w-2xl mx-auto">
              <span>0</span>
              <span className="font-medium text-gray-600">Typical ≈ 50</span>
              <span className="font-medium text-orange-600">High-Performing ≈ 75</span>
              <span className="font-medium text-green-600">Frontier ≈ 90+</span>
            </div>
          </div>

          <div className={`mt-6 px-6 py-3 rounded-full text-center inline-block ${
            getScoreStatus(healthScores.overall) === 'Frontier' ? 'bg-green-100 text-green-700' :
            getScoreStatus(healthScores.overall) === 'High-performing' ? 'bg-purple-100 text-purple-700' :
            'bg-gray-100 text-gray-700'
          }`}>
            <span className="text-sm font-medium">{getScoreStatus(healthScores.overall)} Performance</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => {
              setActiveDomain('funnel');
              setPageView('domain');
              setSectionView('core');
            }}
            className="bg-white border-2 border-gray-200 hover:border-purple-300 rounded-xl p-6 text-left transition-all hover:shadow-md"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Funnel</h3>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </div>
            <div className="flex items-end gap-2 mb-3">
              <div className="text-4xl font-bold text-purple-600">{healthScores.funnel}</div>
              <div className="text-lg text-gray-400 mb-1">/100</div>
            </div>
            <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
              getScoreStatus(healthScores.funnel) === 'Frontier' ? 'bg-green-100 text-green-700' :
              getScoreStatus(healthScores.funnel) === 'High-performing' ? 'bg-purple-100 text-purple-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {getScoreStatus(healthScores.funnel)}
            </div>
          </button>

          <button
            onClick={() => {
              setActiveDomain('capacity');
              setPageView('domain');
              setSectionView('core');
            }}
            className="bg-white border-2 border-gray-200 hover:border-purple-300 rounded-xl p-6 text-left transition-all hover:shadow-md"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Capacity</h3>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </div>
            <div className="flex items-end gap-2 mb-3">
              <div className="text-4xl font-bold text-purple-600">{healthScores.capacity}</div>
              <div className="text-lg text-gray-400 mb-1">/100</div>
            </div>
            <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
              getScoreStatus(healthScores.capacity) === 'Frontier' ? 'bg-green-100 text-green-700' :
              getScoreStatus(healthScores.capacity) === 'High-performing' ? 'bg-purple-100 text-purple-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {getScoreStatus(healthScores.capacity)}
            </div>
          </button>

          <button
            onClick={() => {
              setActiveDomain('efficiency');
              setPageView('domain');
              setSectionView('core');
            }}
            className="bg-white border-2 border-gray-200 hover:border-purple-300 rounded-xl p-6 text-left transition-all hover:shadow-md"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Efficiency</h3>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </div>
            <div className="flex items-end gap-2 mb-3">
              <div className="text-4xl font-bold text-purple-600">{healthScores.efficiency}</div>
              <div className="text-lg text-gray-400 mb-1">/100</div>
            </div>
            <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
              getScoreStatus(healthScores.efficiency) === 'Frontier' ? 'bg-green-100 text-green-700' :
              getScoreStatus(healthScores.efficiency) === 'High-performing' ? 'bg-purple-100 text-purple-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {getScoreStatus(healthScores.efficiency)}
            </div>
          </button>

          <button
            onClick={() => {
              setActiveDomain('financial');
              setPageView('domain');
              setSectionView('core');
            }}
            className="bg-white border-2 border-gray-200 hover:border-purple-300 rounded-xl p-6 text-left transition-all hover:shadow-md"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Financial</h3>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </div>
            <div className="flex items-end gap-2 mb-3">
              <div className="text-4xl font-bold text-purple-600">{healthScores.financial}</div>
              <div className="text-lg text-gray-400 mb-1">/100</div>
            </div>
            <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
              getScoreStatus(healthScores.financial) === 'Frontier' ? 'bg-green-100 text-green-700' :
              getScoreStatus(healthScores.financial) === 'High-performing' ? 'bg-purple-100 text-purple-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {getScoreStatus(healthScores.financial)}
            </div>
          </button>
        </div>

        <AssistantInsight>
          <p className="mb-3">
            Your overall Practice Health score reflects how consistently your practice performs across the four core operational systems: Capacity, Funnel, Efficiency, and Financial.
          </p>
          <p className="mb-3">
            Frontier performance requires strength across all domains. Most practices show mixed performance with one or two dominant constraints that limit overall effectiveness.
          </p>
          <p>
            You can explore each diagnostic above to understand how these scores are constructed, or use the Diagnostics Library to investigate specific areas such as Marketing optimisation.
          </p>
        </AssistantInsight>
      </div>
    );
  };

  const renderDomainContent = () => {
    if (activeDomain === 'funnel') {
      return renderFunnelWizard();
    }

    if (activeDomain === 'capacity') {
      return renderCapacityWizard();
    }

    if (activeDomain === 'efficiency') {
      return renderEfficiencyWizard();
    }

    if (activeDomain === 'financial') {
      return renderFinancialWizard();
    }

    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-white border border-gray-200 rounded-xl p-12 text-center shadow-sm">
          <p className="text-gray-500">This domain will be implemented following the same wizard pattern.</p>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Practice Health" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="practice-health" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="px-8 py-8">
            <div className="max-w-6xl mx-auto">
              <div className="mb-8 text-center">
                <h1 className="text-3xl font-semibold text-gray-900 mb-2">Practice Health</h1>
                <p className="text-gray-600">
                  {pageView === 'landing'
                    ? 'A composite view of operational performance across capacity, funnel, efficiency, and financial health'
                    : 'Guided diagnostic assessment of operational performance'}
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8 max-w-5xl mx-auto shadow-sm">
                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-5 text-center">Practice Profile</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-10 h-10 bg-purple-100 rounded-lg mb-2">
                      <MapPin className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{practiceProfile.locations}</div>
                    <div className="text-xs text-gray-600 mt-1">Locations</div>
                  </div>
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-10 h-10 bg-purple-100 rounded-lg mb-2">
                      <Users className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{practiceProfile.doctors}</div>
                    <div className="text-xs text-gray-600 mt-1">Doctors</div>
                  </div>
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-10 h-10 bg-purple-100 rounded-lg mb-2">
                      <Users className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{practiceProfile.clinicalFTEPer100Starts}</div>
                    <div className="text-xs text-gray-600 mt-1">Clinical FTE / 100 Starts</div>
                  </div>
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-10 h-10 bg-purple-100 rounded-lg mb-2">
                      <Activity className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{practiceProfile.alignerMixPercent}%</div>
                    <div className="text-xs text-gray-600 mt-1">Aligner Treatment Mix</div>
                    
                  </div>
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-10 h-10 bg-purple-100 rounded-lg mb-2">
                      <Calendar className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{practiceProfile.annualStarts}</div>
                    <div className="text-xs text-gray-600 mt-1">Annual Starts</div>
                  </div>
                </div>
              </div>

              {pageView === 'landing' ? (
                <>
                  <div className="mb-8 max-w-4xl mx-auto">
                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          setPageView('domain');
                          setSectionView('core');
                          setSelectedDiagnostic(null);
                        }}
                        className="px-6 py-3 rounded-lg text-sm font-medium transition-all bg-white text-gray-700 border border-gray-200 hover:border-purple-300 hover:shadow-sm"
                      >
                        Core Diagnostics
                      </button>
                      <button
                        onClick={() => {
                          setPageView('domain');
                          setSectionView('diagnostics');
                        }}
                        className="px-6 py-3 rounded-lg text-sm font-medium transition-all bg-white text-gray-700 border border-gray-200 hover:border-purple-300 hover:shadow-sm"
                      >
                        Diagnostics Library
                      </button>
                    </div>
                  </div>
                  {renderLandingPage()}
                </>
              ) : (
                <>
                  <div className="mb-8 max-w-4xl mx-auto">
                    <div className="flex gap-3 mb-4">
                      <button
                        onClick={() => setPageView('landing')}
                        className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-2"
                      >
                        <ChevronRight className="w-4 h-4 rotate-180" />
                        Back to Overview
                      </button>
                    </div>
                    <div className="flex gap-3 mb-8">
                      <button
                        onClick={() => {
                          setSectionView('core');
                          setSelectedDiagnostic(null);
                        }}
                        className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${
                          sectionView === 'core'
                            ? 'bg-gradient-to-br from-purple-600 to-purple-700 text-white shadow-lg shadow-purple-200'
                            : 'bg-white text-gray-700 border border-gray-200 hover:border-purple-300 hover:shadow-sm'
                        }`}
                      >
                        Core Diagnostics
                      </button>
                      <button
                        onClick={() => setSectionView('diagnostics')}
                        className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${
                          sectionView === 'diagnostics'
                            ? 'bg-gradient-to-br from-purple-600 to-purple-700 text-white shadow-lg shadow-purple-200'
                            : 'bg-white text-gray-700 border border-gray-200 hover:border-purple-300 hover:shadow-sm'
                        }`}
                      >
                        Diagnostics Library
                      </button>
                    </div>

                    {sectionView === 'core' && (
                      <div className="grid grid-cols-4 gap-3">
                        <DomainButton
                          label="Funnel Optimisation"
                          active={activeDomain === 'funnel'}
                          onClick={() => setActiveDomain('funnel')}
                        />
                        <DomainButton
                          label="Capacity Optimisation"
                          active={activeDomain === 'capacity'}
                          onClick={() => setActiveDomain('capacity')}
                        />
                        <DomainButton
                          label="Efficiency Optimisation"
                          active={activeDomain === 'efficiency'}
                          onClick={() => setActiveDomain('efficiency')}
                        />
                        <DomainButton
                          label="Financial Optimisation"
                          active={activeDomain === 'financial'}
                          onClick={() => setActiveDomain('financial')}
                        />
                      </div>
                    )}
                  </div>

                  {sectionView === 'core' ? renderDomainContent() : renderDiagnosticContent()}
                </>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

interface DomainButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function DomainButton({ label, active, onClick }: DomainButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
        active
          ? 'bg-gradient-to-br from-purple-600 to-purple-700 text-white shadow-lg shadow-purple-200'
          : 'bg-white text-gray-700 border border-gray-200 hover:border-purple-300 hover:shadow-sm'
      }`}
    >
      {label}
    </button>
  );
}

interface MetricCardProps {
  title: string;
  primaryValue: number;
  primaryLabel: string;
  benchmarks: Array<{ label: string; value: number }>;
  status: string;
  decimalPlaces?: number;
  isPercentage?: boolean;
}

function MetricCard({ title, primaryValue, primaryLabel, benchmarks, status, decimalPlaces = 0, isPercentage = false }: MetricCardProps) {
  const formatValue = (value: number) => {
    const formatted = decimalPlaces > 0 ? value.toFixed(decimalPlaces) : value.toString();
    return isPercentage ? `${formatted}%` : formatted;
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <h3 className="text-base font-semibold text-gray-900 mb-5 text-center">{title}</h3>

      <div className="mb-6 text-center">
        <div className="text-xs text-gray-500 mb-2 uppercase tracking-wide">{primaryLabel}</div>
        <div className="text-5xl font-bold text-purple-600">{formatValue(primaryValue)}</div>
      </div>

      <div className="space-y-2 mb-5">
        {benchmarks.map((benchmark, index) => (
          <div key={index} className="flex items-center justify-between py-2.5 px-4 bg-gray-50 rounded-lg border border-gray-100">
            <span className="text-sm text-gray-700">{benchmark.label}</span>
            <span className="text-sm font-bold text-gray-900">{formatValue(benchmark.value)}</span>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Status</span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            status === 'Frontier' ? 'bg-green-100 text-green-700' :
            status === 'High-performing' || status === 'Efficient' ? 'bg-purple-100 text-purple-700' :
            status === 'Typical' ? 'bg-gray-100 text-gray-700' :
            'bg-orange-100 text-orange-700'
          }`}>
            {status}
          </span>
        </div>
      </div>
    </div>
  );
}

interface AlignmentScoreCardProps {
  title: string;
  score: number;
  supportingText: string;
}

function AlignmentScoreCard({ title, score, supportingText }: AlignmentScoreCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <h3 className="text-base font-semibold text-gray-900 mb-5 text-center">{title}</h3>

      <div className="mb-6 text-center">
        <div className="text-xs text-gray-500 mb-2 uppercase tracking-wide">Alignment Score</div>
        <div className="text-5xl font-bold text-purple-600">{score}<span className="text-3xl text-gray-400">/100</span></div>
      </div>

      <div className="mb-6">
        <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="absolute h-full bg-gradient-to-r from-orange-400 via-purple-500 to-green-500 rounded-full"
            style={{ width: '100%' }}
          />
          <div
            className="absolute h-full w-1 bg-white shadow-md"
            style={{ left: `${score}%`, transform: 'translateX(-50%)' }}
          />
        </div>

        <div className="relative mt-3">
          <div className="absolute" style={{ left: '50%', transform: 'translateX(-50%)' }}>
            <div className="text-xs text-gray-600 font-medium text-center">Typical</div>
          </div>
          <div className="absolute" style={{ left: '75%', transform: 'translateX(-50%)' }}>
            <div className="text-xs text-gray-600 font-medium text-center whitespace-nowrap">High-performing</div>
          </div>
          <div className="absolute" style={{ left: '90%', transform: 'translateX(-50%)' }}>
            <div className="text-xs text-gray-600 font-medium text-center">Frontier</div>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200 mt-8">
        <p className="text-sm text-gray-700 text-center leading-relaxed">{supportingText}</p>
      </div>
    </div>
  );
}

interface AssistantInsightProps {
  children: React.ReactNode;
}

function AssistantInsight({ children }: AssistantInsightProps) {
  return (
    <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 border border-purple-200 rounded-xl p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="w-9 h-9 bg-gradient-to-br from-purple-600 to-purple-700 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold text-purple-900 mb-3">OrthoAI Insight</div>
          <div className="text-sm text-purple-900/90 leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

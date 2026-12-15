import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';
import { SegmentedControlField } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControlField';

import {
  BENEFIT_KIND_INFO,
  BENEFIT_KIND_LABEL,
  BENEFIT_KIND_OPTIONS,
  OUTCOME_METRIC_INFO,
  OUTCOME_METRIC_LABEL,
  OUTCOME_METRIC_OPTIONS,
  OUTCOME_SECTOR_INFO,
  OUTCOME_SECTOR_LABEL,
  OUTCOME_SECTOR_OPTIONS,
  OUTCOME_WEALTH_GROUP_INFO,
  OUTCOME_WEALTH_GROUP_LABEL,
  OUTCOME_WEALTH_GROUP_OPTIONS,
  type BenefitKind,
  type OutcomeMetric,
  type OutcomeSector,
  type OutcomeWealthGroup,
} from '@/pages/national/adaptation-outcomes/outcome-metric/outcomeMetric';

/**
 * Metric select, plus benefit / sector / wealth controls when the active
 * Metric needs them. BCR always uses economic avoided benefits, so sector
 * stays visible there. Hidden selections are kept in session.
 */
export function OutcomeMetricFields({
  metric,
  onMetricChange,
  benefitKind,
  onBenefitKindChange,
  sector,
  onSectorChange,
  wealthGroup,
  onWealthGroupChange,
}: {
  metric: OutcomeMetric;
  onMetricChange: (metric: OutcomeMetric) => void;
  benefitKind: BenefitKind;
  onBenefitKindChange: (kind: BenefitKind) => void;
  sector: OutcomeSector;
  onSectorChange: (sector: OutcomeSector) => void;
  wealthGroup: OutcomeWealthGroup;
  onWealthGroupChange: (group: OutcomeWealthGroup) => void;
}) {
  const showBenefits = metric === 'adaptation_benefits';
  const showSector =
    metric === 'benefit_cost_ratio' || (showBenefits && benefitKind === 'economic');
  const showWealth = showBenefits && benefitKind === 'social';

  return (
    <>
      <SelectField
        label={OUTCOME_METRIC_LABEL}
        info={OUTCOME_METRIC_INFO}
        options={OUTCOME_METRIC_OPTIONS}
        value={metric}
        onValueChange={onMetricChange}
      />
      {showBenefits ? (
        <SegmentedControlField
          label={BENEFIT_KIND_LABEL}
          info={BENEFIT_KIND_INFO}
          ariaLabel={BENEFIT_KIND_LABEL}
          options={BENEFIT_KIND_OPTIONS}
          value={benefitKind}
          onValueChange={onBenefitKindChange}
        />
      ) : null}
      {showSector ? (
        <SelectField
          label={OUTCOME_SECTOR_LABEL}
          info={OUTCOME_SECTOR_INFO}
          options={OUTCOME_SECTOR_OPTIONS}
          value={sector}
          onValueChange={onSectorChange}
        />
      ) : null}
      {showWealth ? (
        <SelectField
          label={OUTCOME_WEALTH_GROUP_LABEL}
          info={OUTCOME_WEALTH_GROUP_INFO}
          options={OUTCOME_WEALTH_GROUP_OPTIONS}
          value={wealthGroup}
          onValueChange={onWealthGroupChange}
        />
      ) : null}
    </>
  );
}

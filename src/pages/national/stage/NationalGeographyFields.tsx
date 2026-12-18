import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';
import { SegmentedControlField } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControlField';

import {
  nationalAdminLevelOptionId,
  parseNationalAdminLevel,
  useNationalAdminLevel,
} from '@/pages/national/catalogue/nationalAdminLevel';
import {
  ADMIN_LEVEL_LABEL,
  COUNTRY_LABEL,
  NATIONAL_ADMIN_LEVEL_OPTIONS,
} from '@/pages/national/catalogue/nationalGeographyCopy';
import {
  NATIONAL_ISO3_IDS,
  NATIONAL_ISO3_LABELS,
  type NationalIso3,
} from '@/pages/national/catalogue/nationalIso3';
import { useNationalIso3Navigation } from '@/pages/national/catalogue/useNationalIso3Navigation';

/** Country path + admin grain. Dashboard geography — not a card. */
export function NationalGeographyFields({ iso3 }: { iso3: NationalIso3 }) {
  const navigateToIso3 = useNationalIso3Navigation(iso3);
  const { adminLevel, setAdminLevel } = useNationalAdminLevel();

  return (
    <div className="flex items-end gap-(--muk-size-space-base)">
      <div className="min-w-0 flex-1">
        <SelectField
          label={COUNTRY_LABEL}
          value={iso3}
          onValueChange={navigateToIso3}
          options={NATIONAL_ISO3_IDS.map((id) => ({
            value: id,
            label: NATIONAL_ISO3_LABELS[id],
          }))}
        />
      </div>
      <div className="shrink-0">
        <SegmentedControlField
          label={ADMIN_LEVEL_LABEL}
          ariaLabel={ADMIN_LEVEL_LABEL}
          options={NATIONAL_ADMIN_LEVEL_OPTIONS}
          value={nationalAdminLevelOptionId(adminLevel)}
          onValueChange={(id) => setAdminLevel(parseNationalAdminLevel(id))}
        />
      </div>
    </div>
  );
}

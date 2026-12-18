# Disrupted Access

## Summary

This layer shows the modelled impact of river flooding on people's ability to
reach their nearest functional school or healthcare facility, for walking and
motorised travel. For each demographic group it reports the expected number of
people per year whose access is disrupted, split into three mutually exclusive
categories, and the expected additional travel time in person-minutes per
year.

Expected annual values are long-run averages obtained by combining the
disruption caused by floods of different annual probabilities; they do not
mean that this disruption will occur every year. Travel-time increases are
for a single journey to the nearest functional facility while flood
conditions persist. The card does not model how long flooding or facility
closures last, and travel times represent modelled potential accessibility
rather than actual journeys.

| Category          | Meaning                                                                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `facility_closed` | The facility nearest to the person in normal conditions is non-functional (moderate damage or worse), so they must travel to the next-nearest functional facility. |
| `route_disrupted` | The nearest facility remains functional, but flooding along the journey slows travel.                                                                              |
| `isolated`        | No functional facility can be reached, because flooding cuts off every route or every reachable facility is non-functional.                                        |

People whose own grid cell is flooded beyond the impassable threshold are not
included in any category: they are directly flooded rather than having their
access disrupted, and are reported as exposed population in the Population
Risk card. People who cannot reach any facility even without flooding are also
excluded.

## How it is calculated

Disruption is calculated at the grid-cell level, following Jaramillo-Araujo
et al. (in preparation), and the results are summed for each administrative
area.

1. Baseline travel times to the nearest facility are calculated as in the
   Accessibility card, on 90 m walking and motorised friction surfaces, with a
   walking speed of 4 km/h for all demographic groups.
2. For each return period, each facility is assigned a damage state as in the
   Facility Damage card. Facilities in DS0 or DS1 remain functional;
   facilities in DS2 (moderate damage) or worse are removed from the set of
   destinations, and people are assumed to be redirected to the next-nearest
   functional facility.
3. The friction surface is modified using JRC flood depth for each return
   period:
   - Walking speeds are reduced as a function of flood force,
     `M = depth² ÷ 2`, following Bernardini et al. (2020). Speeds are
     unaffected below `M = 0.001`, and cells are impassable at `M ≥ 0.125`,
     equivalent to a flood depth of 0.5 m.
   - Motorised speeds are reduced using the depth-disruption function of
     Pregnolato et al. (2017), and cells are impassable at depths of 0.3 m or
     more.
4. Travel times to the nearest functional facility are recalculated on the
   flooded friction surface. Each populated cell is placed in one category, in
   priority order: impassable (the cell itself is flooded), `isolated`,
   `facility_closed`, `route_disrupted`, or unaffected.
5. Expected annual values are calculated by integrating each category, and
   the travel-time increase within the `facility_closed` and `route_disrupted`
   categories, across the modelled return periods. No disruption is assumed
   at the 2-year return period (bank-full), and the curve is truncated at the
   FLOPROS protection standard for each cell.
6. The results are multiplied by the WorldPop population of each
   demographic group in each cell and summed for each administrative area,
   using the cell centre.

Facilities are treated as interchangeable within each facility type, and the
capacity of the facilities receiving redirected people is not considered. Results
depend on the completeness of the facility inventories and the road network.

## Understanding the CSV download

| Item               | Description                                                                                        |
| ------------------ | -------------------------------------------------------------------------------------------------- |
| Filename           | `<ISO3>_<admin-level>_risk_social_accessibility_metrics.csv`                                       |
| One row represents | One administrative area × one facility type × one travel mode × one demographic group × one metric |
| Rows per area      | 160: two facility types × two travel modes × eight demographic groups × five metrics               |
| Value column       | `value`                                                                                            |
| Boundary join      | `country_iso3` + `admin_level` + `adm_id`                                                          |
| Geometry           | Not included                                                                                       |

| Field                 | Meaning                                                                             | Values                                                                                                                                           |
| --------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `country_iso3`        | Three-letter ISO country code                                                       | `KEN`, `MOZ`                                                                                                                                     |
| `country_name`        | Country name                                                                        | `Kenya`, `Mozambique`                                                                                                                            |
| `admin_level`         | Administrative level used for the calculation                                       | `ADM0`, `ADM1`, `ADM2`                                                                                                                           |
| `adm_id`              | geoBoundaries `shapeID`; used to link the CSV row to the matching boundary geometry | Identifier from the selected geoBoundaries layer                                                                                                 |
| `adm_name`            | geoBoundaries `shapeName` for the administrative area                               | Area name from the selected boundary layer                                                                                                       |
| `section`             | Section of the tool                                                                 | `risk`                                                                                                                                           |
| `subsection`          | Risk grouping within the tool                                                       | `social_infrastructure`                                                                                                                          |
| `card`                | Card represented by the file                                                        | `accessibility`                                                                                                                                  |
| `hazard`              | Hazard represented                                                                  | `river_flood`                                                                                                                                    |
| `model`               | Hazard model or source family                                                       | `jrc`                                                                                                                                            |
| `infrastructure_type` | Facility type travelled to                                                          | `schools`, `hospitals` (all included hospitals, clinics and health centres)                                                                      |
| `demographic_group`   | Population group represented by the row                                             | `total`, `female`, `male`, `infant`, `schoolage`, `working`, `childbearing`, `elderly`                                                           |
| `mode`                | Travel mode                                                                         | `walking`, `motorized`                                                                                                                           |
| `metric`              | Expected annual disruption represented                                              | `ea_people_facility_closed`, `ea_people_route_disrupted`, `ea_people_isolated`, `ea_person_min_facility_closed`, `ea_person_min_route_disrupted` |
| `unit`                | Unit for the selected metric                                                        | `people_per_year` for `ea_people_*`; `person_minutes_per_year` for `ea_person_min_*`                                                             |
| `value`               | Expected annual disruption described by the other fields                            | Rounded to three decimal places; zero where no disruption is estimated                                                                           |

The demographic-group labels correspond to:

| Value          | Population group              |
| -------------- | ----------------------------- |
| `total`        | Total population              |
| `female`       | Female population of all ages |
| `male`         | Male population of all ages   |
| `infant`       | Children under 5              |
| `schoolage`    | Children aged 5–14            |
| `working`      | People aged 15–64             |
| `childbearing` | Women aged 15–49              |
| `elderly`      | People aged 65 and over       |

For example, to reproduce a map of the expected number of school-age children
per year who are isolated from school when walking, filter to:

```text
infrastructure_type = schools
mode = walking
demographic_group = schoolage
metric = ea_people_isolated
unit = people_per_year
```

This produces one row per administrative area. The three `ea_people_*`
categories are mutually exclusive, so they can be added to give the expected
number of people per year with any access disruption. Dividing an
`ea_person_min_*` value by the matching `ea_people_*` value gives the average
additional travel time per affected person in that category. `isolated`
people have no finite travel time and therefore no person-minute metric. Do
not sum across demographic groups, travel modes or facility types, and do not
combine `people_per_year` and `person_minutes_per_year` values.

## Sources

| Dataset                                                   | Provider                                                                                        | Citation                                                                                                                                                                                                                                                                                                                                                                                                           | Licence             | Link                                                                                          |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- | --------------------------------------------------------------------------------------------- |
| Walking and motorised friction surfaces, 90 m             | University of Oxford                                                                            | Jaramillo-Araujo, D. and Hall, J. W. (2026). Sustainable Development. [https://doi.org/10.1002/sd.70920](https://doi.org/10.1002/sd.70920)                                                                                                                                                                                                                                                                         | CC BY 4.0           | [Wiley Online Library](https://doi.org/10.1002/sd.70920)                                      |
| Global river flood hazard maps and permanent water bodies | European Commission, Joint Research Centre                                                      | Baugh, Calum; Colonese, Juan; D'Angelo, Claudia; Dottori, Francesco; Neal, Jeffrey; Prudhomme, Christel; Salamon, Peter (2024). _Global river flood hazard maps_. European Commission, Joint Research Centre (JRC) [Dataset]. Available online at: [data.europa.eu/89h/jrc-floods-floodmapgl_rp50y-tif](http://data.europa.eu/89h/jrc-floods-floodmapgl_rp50y-tif).                                                | CC BY 4.0           | [JRC Data Catalogue](https://data.jrc.ec.europa.eu/dataset/jrc-floods-floodmapgl_rp50y-tif)   |
| FLOPROS flood-protection standards                        | Vrije Universiteit Amsterdam and collaborators                                                  | Scussolini, P. et al. (2016). _FLOPROS: an evolving global database of flood protection standards_. Natural Hazards and Earth System Sciences, 16, 1049–1061. [https://doi.org/10.5194/nhess-16-1049-2016](https://doi.org/10.5194/nhess-16-1049-2016).                                                                                                                                                            | CC BY 3.0           | [FLOPROS paper and supplement](https://nhess.copernicus.org/articles/16/1049/2016/)           |
| Pedestrian speed in floodwater                            | Safety Science                                                                                  | Bernardini, G., Quagliarini, E., D'Orazio, M. and Brocchini, M. (2020). _Towards the simulation of flood evacuation in urban scenarios: Experiments to estimate human motion speed in floodwaters_. Safety Science, 123, 104563. [https://doi.org/10.1016/j.ssci.2019.104563](https://doi.org/10.1016/j.ssci.2019.104563)                                                                                          | See publisher terms | [Safety Science](https://doi.org/10.1016/j.ssci.2019.104563)                                  |
| Vehicle speed on flooded roads                            | Transportation Research Part D                                                                  | Pregnolato, M., Ford, A., Wilkinson, S. M. and Dawson, R. J. (2017). _The impact of flooding on road transport: A depth-disruption function_. Transportation Research Part D: Transport and Environment, 55, 67–81. [https://doi.org/10.1016/j.trd.2017.06.020](https://doi.org/10.1016/j.trd.2017.06.020)                                                                                                         | See publisher terms | [Transportation Research Part D](https://doi.org/10.1016/j.trd.2017.06.020)                   |
| Depth-damage curves                                       | Natural Hazards and Earth System Sciences                                                       | Nirandjan, S., Koks, E. E., Ye, M., Pant, R., van Ginkel, K. C. H., Aerts, J. C. J. H. and Ward, P. J. (2024). _Review article: Physical vulnerability database for critical infrastructure hazard risk assessments – a systematic review and data collection_. Natural Hazards and Earth System Sciences, 24, 4341–4368. [https://doi.org/10.5194/nhess-24-4341-2024](https://doi.org/10.5194/nhess-24-4341-2024) | CC BY 4.0           | [NHESS](https://nhess.copernicus.org/articles/24/4341/2024/)                                  |
| Damage-state thresholds                                   | Water                                                                                           | Nofal, O. M. and van de Lindt, J. W. (2020). _Minimal building flood fragility and loss function portfolio for resilience analysis at the community level_. Water, 12(8), 2277. [https://doi.org/10.3390/w12082277](https://doi.org/10.3390/w12082277)                                                                                                                                                             | CC BY 4.0           | [Water](https://doi.org/10.3390/w12082277)                                                    |
| School locations (government, Kenya)                      | Government of Kenya, available via The World Bank                                               | Government of Kenya. _Schools Dataset_ [Dataset], last updated November 2025. The World Bank, energydata.info.                                                                                                                                                                                                                                                                                                     | CC BY 4.0           | [Kenya schools](https://energydata.info/dataset/kenya-schools)                                |
| School locations (government, Mozambique)                 | United Nations Office for the Coordination of Humanitarian Affairs (UN OCHA), available via HDX | United Nations Office for the Coordination of Humanitarian Affairs (UN OCHA). _Mozambique Schools_ [Dataset], last updated December 2022. Humanitarian Data Exchange.                                                                                                                                                                                                                                              | CC BY 4.0           | [Mozambique schools](https://data.humdata.org/dataset/mozambique-school-data)                 |
| School locations (global)                                 | UNICEF Giga                                                                                     | UNICEF Giga. _GigaMaps_, a global open dataset of schools [Dataset], extracted August 2026 via API.                                                                                                                                                                                                                                                                                                                | ODbL v1.0           | [GigaMaps](https://maps.giga.global/map)                                                      |
| Healthcare facility locations (government, Kenya)         | Government of Kenya, available via The World Bank                                               | Government of Kenya. _Healthcare Facilities Dataset_ [Dataset], last updated February 2026. The World Bank, energydata.info.                                                                                                                                                                                                                                                                                       | CC BY 4.0           | [Kenya healthcare facilities](https://energydata.info/dataset/kenya-healthcare-facilities)    |
| Healthcare facility locations (government, Mozambique)    | United Nations Office for the Coordination of Humanitarian Affairs (UN OCHA), available via HDX | United Nations Office for the Coordination of Humanitarian Affairs (UN OCHA). _Mozambique Health Facilities_ [Dataset], last updated March 2019. Humanitarian Data Exchange.                                                                                                                                                                                                                                       | CC0                 | [Mozambique health facilities](https://data.humdata.org/dataset/mozambique-health-facilities) |
| Healthcare facility locations (global)                    | Healthsites.io and OpenStreetMap contributors                                                   | Healthsites.io. _Global healthcare facilities_, compiled from OpenStreetMap and related community contributions [Dataset], extracted August 2026 via public API.                                                                                                                                                                                                                                                   | ODbL v1.0           | [Healthsites.io](https://healthsites.io/)                                                     |
| Age- and sex-structured population                        | WorldPop, University of Southampton                                                             | Bondarenko, M. et al. (2025). _Estimates of 2015–2030 total number of people per grid square broken down by gender and age groupings at a resolution of 3 arc (approximately 100 m at the equator), R2025A version v1_. WorldPop. [https://doi.org/10.5258/SOTON/WP00841](https://doi.org/10.5258/SOTON/WP00841).                                                                                                  | CC BY 4.0           | [WorldPop catalogue](https://hub.worldpop.org/project/categories?id=8)                        |
| Administrative boundaries                                 | geoBoundaries, William & Mary geoLab and community contributors                                 | Runfola, D. et al. (2020). _geoBoundaries: A global database of political administrative boundaries_. PLoS ONE 15(4): e0231866. [https://doi.org/10.1371/journal.pone.0231866](https://doi.org/10.1371/journal.pone.0231866)                                                                                                                                                                                       | CC BY 4.0           | [geoBoundaries](https://www.geoboundaries.org/globalDownloads.html)                           |

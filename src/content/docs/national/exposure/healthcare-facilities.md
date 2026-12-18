# Healthcare Facilities

## Summary

This layer shows the number of healthcare facilities within each
administrative area, reported as a count and as the number of facilities per
100,000 people for each demographic group. Facilities include hospitals,
clinics and health centres. The card counts mapped facility locations and does
not represent bed capacity, staffing, services offered, building condition or
whether a facility is operational.

## How it is calculated

Facility locations are taken from a government healthcare inventory where one
is available, and from a global open dataset where it is not.
Government-compiled inventories are preferred because they generally offer
greater completeness and spatial accuracy than open-source alternatives, and
incomplete or poor-quality inventory data can substantially bias accessibility
results (Jaramillo-Araujo and Hall, 2026).

1. Facility points are taken from national inventories: the Government of
   Kenya Healthcare Facilities Dataset and the UN OCHA Mozambique Health
   Facilities dataset. Where no national inventory is available, facilities
   are taken from Healthsites.io.
2. Datasets are harmonised to include only hospitals, clinics and health
   centres. Other specialised or non-general facilities are excluded, such as
   pharmacies, dental clinics, laboratories, blood banks or eye clinics.
3. Each facility is assigned to the administrative area that contains it.
   Facilities located just outside every boundary, for example on the
   coastline, are assigned to the nearest area.
4. Facilities are counted within each administrative area.
5. Population is calculated for the eight demographic groups used in the
   Population card by summing 2024 WorldPop gridded age- and sex-structured
   estimates within each administrative area.
6. Facilities per 100,000 people is calculated as
   `facility count ÷ group population × 100,000`. It is left blank where the
   group population is zero.

Results depend on the completeness and positional accuracy of the facility
inventory. Each record in the inventory is counted as one facility, regardless
of its size or level of care.

## Understanding the CSV download

| Item               | Description                                                       |
| ------------------ | ----------------------------------------------------------------- |
| Filename           | `<ISO3>_<admin-level>_exposure_healthcare_facilities_metrics.csv` |
| One row represents | One administrative area × one demographic group × one metric      |
| Rows per area      | 16: eight demographic groups × two metrics                        |
| Value column       | `value`                                                           |
| Boundary join      | `country_iso3` + `admin_level` + `adm_id`                         |
| Geometry           | Not included                                                      |

| Field                 | Meaning                                                                             | Values                                                                                                           |
| --------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `country_iso3`        | Three-letter ISO country code                                                       | `KEN`, `MOZ`                                                                                                     |
| `country_name`        | Country name                                                                        | `Kenya`, `Mozambique`                                                                                            |
| `admin_level`         | Administrative level used for the calculation                                       | `ADM0`, `ADM1`, `ADM2`                                                                                           |
| `adm_id`              | geoBoundaries `shapeID`; used to link the CSV row to the matching boundary geometry | Identifier from the selected geoBoundaries layer                                                                 |
| `adm_name`            | geoBoundaries `shapeName` for the administrative area                               | Area name from the selected boundary layer                                                                       |
| `section`             | Section of the tool                                                                 | `exposure`                                                                                                       |
| `card`                | Card represented by the file                                                        | `healthcare_facilities`                                                                                          |
| `infrastructure_type` | Type of facility counted                                                            | `hospitals`; covers all included hospitals, clinics and health centres                                           |
| `demographic_group`   | Population group used as the denominator for `per_100k`                             | `total`, `female`, `male`, `infant`, `schoolage`, `working`, `childbearing`, `elderly`                           |
| `metric`              | Quantity represented                                                                | `count`, `per_100k`                                                                                              |
| `unit`                | Unit for the selected metric                                                        | `facilities` for `count`; `facilities_per_100k_people` for `per_100k`                                            |
| `value`               | Facility count or facilities per 100,000 people described by the other fields       | Counts are whole numbers; rates are rounded to three decimal places and blank where the group population is zero |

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

For example, to reproduce a map of healthcare facilities per 100,000 people,
filter to:

```text
demographic_group = total
metric = per_100k
unit = facilities_per_100k_people
```

This produces one row per administrative area. The `count` value does not
depend on the demographic group, so it is repeated on every demographic-group
row for the same area; filter to a single group, such as `total`, before
mapping or summing counts. Do not combine `facilities` and
`facilities_per_100k_people` values.

## Sources

| Dataset                                                | Provider                                                                                        | Citation                                                                                                                                                                                                                                                                                                          | Licence   | Link                                                                                          |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------------------------------- |
| Healthcare facility locations (government, Kenya)      | Government of Kenya, available via The World Bank                                               | Government of Kenya. _Healthcare Facilities Dataset_ [Dataset], last updated February 2026. The World Bank, energydata.info.                                                                                                                                                                                      | CC BY 4.0 | [Kenya healthcare facilities](https://energydata.info/dataset/kenya-healthcare-facilities)    |
| Healthcare facility locations (government, Mozambique) | United Nations Office for the Coordination of Humanitarian Affairs (UN OCHA), available via HDX | United Nations Office for the Coordination of Humanitarian Affairs (UN OCHA). _Mozambique Health Facilities_ [Dataset], last updated March 2019. Humanitarian Data Exchange.                                                                                                                                      | CC0       | [Mozambique health facilities](https://data.humdata.org/dataset/mozambique-health-facilities) |
| Healthcare facility locations (global)                 | Healthsites.io and OpenStreetMap contributors                                                   | Healthsites.io. _Global healthcare facilities_, compiled from OpenStreetMap and related community contributions [Dataset], extracted August 2026 via public API.                                                                                                                                                  | ODbL v1.0 | [Healthsites.io](https://healthsites.io/)                                                     |
| Age- and sex-structured population                     | WorldPop, University of Southampton                                                             | Bondarenko, M. et al. (2025). _Estimates of 2015–2030 total number of people per grid square broken down by gender and age groupings at a resolution of 3 arc (approximately 100 m at the equator), R2025A version v1_. WorldPop. [https://doi.org/10.5258/SOTON/WP00841](https://doi.org/10.5258/SOTON/WP00841). | CC BY 4.0 | [WorldPop catalogue](https://hub.worldpop.org/project/categories?id=8)                        |
| Administrative boundaries                              | geoBoundaries, William & Mary geoLab and community contributors                                 | Runfola, D. et al. (2020). _geoBoundaries: A global database of political administrative boundaries_. PLoS ONE 15(4): e0231866. [https://doi.org/10.1371/journal.pone.0231866](https://doi.org/10.1371/journal.pone.0231866)                                                                                      | CC BY 4.0 | [geoBoundaries](https://www.geoboundaries.org/globalDownloads.html)                           |

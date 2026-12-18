# Facility Damage

## Summary

This layer shows modelled direct river-flood damage to school and healthcare
facility buildings within each administrative area. It reports
protection-adjusted expected annual damage in US dollars per year, alongside
the number of facilities reaching moderate, extensive or complete damage in
floods with return periods of 10, 20, 50, 75, 100, 200 and 500 years.

Expected annual damage is the long-run average loss per year obtained by
combining damage from floods of different annual probabilities; it does not
mean that this amount of damage will occur every year. A return period
describes an annual probability, not a regular schedule: a 100-year flood has
a 1% chance of occurring in any given year. These are modelled physical
damages and reconstruction costs, not observed losses, closure durations or
disruption to services; the effect of facility damage on people's access is
reported in the Disrupted Access card.

## How it is calculated

Damage is estimated for each facility, following Jaramillo-Araujo et al. (in
preparation), and then summed for each administrative area.

1. Facility locations are taken from the inventories used in the Educational
   Facilities and Healthcare Facilities cards. A building footprint is
   assigned to each facility from Overture Maps using a tiered approach: a
   footprint intersecting the facility point is used directly; otherwise the
   nearest footprint within 20 m; otherwise an estimated footprint, created
   by buffering the point to the mean area of matched buildings.
2. JRC flood depth is extracted at each facility point for each return
   period. Given the small footprint of most facilities relative to the 90 m
   flood raster, point-based extraction is used.
3. Flood depth is converted to a damage ratio (the fraction of the building's
   replacement value lost) using the monotonically increasing median of the
   depth-damage curves for education and healthcare facilities from Nirandjan
   et al. (2024).
4. Damage cost is calculated as
   `damage ratio × footprint area × unit reconstruction cost`. Unit costs are
   the median of the education or healthcare facility entries in the
   Nirandjan et al. (2024) cost database, converted from euros to US dollars
   using the 2025 average exchange rate (1 EUR = 1.1252 USD).
5. Expected annual damage is calculated by integrating damage across the
   modelled return periods, assuming no damage at the 2-year return period
   (bank-full). The curve is truncated at the FLOPROS protection standard at
   each facility, so damage from floods more frequent than the local
   protection standard is excluded.
6. For each return period, facilities are assigned a damage state from their
   damage ratio, following the archetype thresholds of Nofal and van
   de Lindt (2020), and counted at or above each severity level. These counts
   are not protection-adjusted: they show the damage expected if a flood of
   that return period occurred.
7. Each facility is assigned to the administrative area that contains it, or
   to the nearest area if it lies just outside every boundary.

| Damage state | Damage scale  | Functionality        | Damage ratio |
| ------------ | ------------- | -------------------- | ------------ |
| DS0          | Insignificant | Operational          | 0.00–0.03    |
| DS1          | Slight        | Limited occupancy    | 0.03–0.08    |
| DS2          | Moderate      | Restricted occupancy | 0.08–0.39    |
| DS3          | Extensive     | Restricted use       | 0.39–0.72    |
| DS4          | Complete      | Restricted entry     | 0.72–1.00    |

Facilities in DS2 or above are treated as non-functional in the Disrupted
Access card. These estimates are intended for risk screening: they
rely on globally consistent vulnerability and cost assumptions rather than
engineering assessments of individual buildings, and they depend on the
completeness of the facility inventories and footprint data.

## Understanding the CSV download

| Item               | Description                                                                                                 |
| ------------------ | ----------------------------------------------------------------------------------------------------------- |
| Filename           | `<ISO3>_<admin-level>_risk_social_facilities_metrics.csv`                                                   |
| One row represents | One administrative area × one facility type × one metric                                                    |
| Rows per area      | 44: two facility types × (one expected annual damage metric + seven return periods × three severity levels) |
| Value column       | `value`                                                                                                     |
| Boundary join      | `country_iso3` + `admin_level` + `adm_id`                                                                   |
| Geometry           | Not included                                                                                                |

| Field                 | Meaning                                                                             | Values                                                                                                                                                                              |
| --------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `country_iso3`        | Three-letter ISO country code                                                       | `KEN`, `MOZ`                                                                                                                                                                        |
| `country_name`        | Country name                                                                        | `Kenya`, `Mozambique`                                                                                                                                                               |
| `admin_level`         | Administrative level used for the calculation                                       | `ADM0`, `ADM1`, `ADM2`                                                                                                                                                              |
| `adm_id`              | geoBoundaries `shapeID`; used to link the CSV row to the matching boundary geometry | Identifier from the selected geoBoundaries layer                                                                                                                                    |
| `adm_name`            | geoBoundaries `shapeName` for the administrative area                               | Area name from the selected boundary layer                                                                                                                                          |
| `section`             | Section of the tool                                                                 | `risk`                                                                                                                                                                              |
| `subsection`          | Risk grouping within the tool                                                       | `social_infrastructure`                                                                                                                                                             |
| `card`                | Card represented by the file                                                        | `facilities`                                                                                                                                                                        |
| `hazard`              | Hazard represented                                                                  | `river_flood`                                                                                                                                                                       |
| `model`               | Hazard model or source family                                                       | `jrc`                                                                                                                                                                               |
| `infrastructure_type` | Facility type represented                                                           | `schools`, `hospitals` (all included hospitals, clinics and health centres)                                                                                                         |
| `metric`              | Expected annual damage, or facility count by return period and severity             | `ea_damages`; `count_rp<RP>_<severity>` for RP `10`, `20`, `50`, `75`, `100`, `200`, `500` and severity `moderate+`, `extensive+`, `complete` (for example `count_rp100_moderate+`) |
| `unit`                | Unit for the selected metric                                                        | `usd_per_year` for `ea_damages`; `facilities` for counts                                                                                                                            |
| `value`               | Modelled damage or facility count described by the other fields                     | Damage rounded to three decimal places; counts are whole numbers; blank where the area contains no facilities of that type                                                          |

The severity labels correspond to:

| Severity     | Facilities counted                      | Damage ratio |
| ------------ | --------------------------------------- | ------------ |
| `moderate+`  | DS2 (moderate) or worse; non-functional | Above 0.08   |
| `extensive+` | DS3 (extensive) or worse                | Above 0.39   |
| `complete`   | DS4 (complete)                          | Above 0.72   |

For example, to reproduce a map of schools made non-functional by a 100-year
flood, filter to:

```text
infrastructure_type = schools
metric = count_rp100_moderate+
unit = facilities
```

This produces one row per administrative area. The severity levels are
cumulative: facilities counted as `complete` are also counted as `extensive+`
and `moderate+`, so the three should not be added together. Counts for
different return periods describe alternative flood events and should not be
summed. `ea_damages` is protection-adjusted while the return-period counts
are not. Do not combine `usd_per_year` and `facilities` values.

## Sources

| Dataset                                                | Provider                                                                                        | Citation                                                                                                                                                                                                                                                                                                                                                                                                           | Licence   | Link                                                                                          |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- | --------------------------------------------------------------------------------------------- |
| Global river flood hazard maps                         | European Commission, Joint Research Centre                                                      | Baugh, Calum; Colonese, Juan; D'Angelo, Claudia; Dottori, Francesco; Neal, Jeffrey; Prudhomme, Christel; Salamon, Peter (2024). _Global river flood hazard maps_. European Commission, Joint Research Centre (JRC) [Dataset]. Available online at: [data.europa.eu/89h/jrc-floods-floodmapgl_rp50y-tif](http://data.europa.eu/89h/jrc-floods-floodmapgl_rp50y-tif).                                                | CC BY 4.0 | [JRC Data Catalogue](https://data.jrc.ec.europa.eu/dataset/jrc-floods-floodmapgl_rp50y-tif)   |
| FLOPROS flood-protection standards                     | Vrije Universiteit Amsterdam and collaborators                                                  | Scussolini, P. et al. (2016). _FLOPROS: an evolving global database of flood protection standards_. Natural Hazards and Earth System Sciences, 16, 1049–1061. [https://doi.org/10.5194/nhess-16-1049-2016](https://doi.org/10.5194/nhess-16-1049-2016).                                                                                                                                                            | CC BY 3.0 | [FLOPROS paper and supplement](https://nhess.copernicus.org/articles/16/1049/2016/)           |
| Depth-damage curves and reconstruction costs           | Natural Hazards and Earth System Sciences                                                       | Nirandjan, S., Koks, E. E., Ye, M., Pant, R., van Ginkel, K. C. H., Aerts, J. C. J. H. and Ward, P. J. (2024). _Review article: Physical vulnerability database for critical infrastructure hazard risk assessments – a systematic review and data collection_. Natural Hazards and Earth System Sciences, 24, 4341–4368. [https://doi.org/10.5194/nhess-24-4341-2024](https://doi.org/10.5194/nhess-24-4341-2024) | CC BY 4.0 | [NHESS](https://nhess.copernicus.org/articles/24/4341/2024/)                                  |
| Vulnerability and cost tables (V1.1.0)                 | Zenodo                                                                                          | Nirandjan, S. et al. (2024). _Physical vulnerability database for critical infrastructure_, Tables D2 and D3, V1.1.0 [Dataset]. Zenodo. [https://doi.org/10.5281/zenodo.13889558](https://doi.org/10.5281/zenodo.13889558)                                                                                                                                                                                         | CC BY 4.0 | [Zenodo](https://zenodo.org/records/13889558)                                                 |
| Damage-state thresholds                                | Water                                                                                           | Nofal, O. M. and van de Lindt, J. W. (2020). _Minimal building flood fragility and loss function portfolio for resilience analysis at the community level_. Water, 12(8), 2277. [https://doi.org/10.3390/w12082277](https://doi.org/10.3390/w12082277)                                                                                                                                                             | CC BY 4.0 | [Water](https://doi.org/10.3390/w12082277)                                                    |
| Building footprints                                    | Overture Maps Foundation                                                                        | Overture Maps Foundation (2025). _Overture Maps Buildings_ [Dataset].                                                                                                                                                                                                                                                                                                                                              | ODbL v1.0 | [Overture Maps buildings](https://docs.overturemaps.org/guides/buildings/)                    |
| School locations (government, Kenya)                   | Government of Kenya, available via The World Bank                                               | Government of Kenya. _Schools Dataset_ [Dataset], last updated November 2025. The World Bank, energydata.info.                                                                                                                                                                                                                                                                                                     | CC BY 4.0 | [Kenya schools](https://energydata.info/dataset/kenya-schools)                                |
| School locations (government, Mozambique)              | United Nations Office for the Coordination of Humanitarian Affairs (UN OCHA), available via HDX | United Nations Office for the Coordination of Humanitarian Affairs (UN OCHA). _Mozambique Schools_ [Dataset], last updated December 2022. Humanitarian Data Exchange.                                                                                                                                                                                                                                              | CC BY 4.0 | [Mozambique schools](https://data.humdata.org/dataset/mozambique-school-data)                 |
| School locations (global)                              | UNICEF Giga                                                                                     | UNICEF Giga. _GigaMaps_, a global open dataset of schools [Dataset], extracted August 2026 via API.                                                                                                                                                                                                                                                                                                                | ODbL v1.0 | [GigaMaps](https://maps.giga.global/map)                                                      |
| Healthcare facility locations (government, Kenya)      | Government of Kenya, available via The World Bank                                               | Government of Kenya. _Healthcare Facilities Dataset_ [Dataset], last updated February 2026. The World Bank, energydata.info.                                                                                                                                                                                                                                                                                       | CC BY 4.0 | [Kenya healthcare facilities](https://energydata.info/dataset/kenya-healthcare-facilities)    |
| Healthcare facility locations (government, Mozambique) | United Nations Office for the Coordination of Humanitarian Affairs (UN OCHA), available via HDX | United Nations Office for the Coordination of Humanitarian Affairs (UN OCHA). _Mozambique Health Facilities_ [Dataset], last updated March 2019. Humanitarian Data Exchange.                                                                                                                                                                                                                                       | CC0       | [Mozambique health facilities](https://data.humdata.org/dataset/mozambique-health-facilities) |
| Healthcare facility locations (global)                 | Healthsites.io and OpenStreetMap contributors                                                   | Healthsites.io. _Global healthcare facilities_, compiled from OpenStreetMap and related community contributions [Dataset], extracted August 2026 via public API.                                                                                                                                                                                                                                                   | ODbL v1.0 | [Healthsites.io](https://healthsites.io/)                                                     |
| Administrative boundaries                              | geoBoundaries, William & Mary geoLab and community contributors                                 | Runfola, D. et al. (2020). _geoBoundaries: A global database of political administrative boundaries_. PLoS ONE 15(4): e0231866. [https://doi.org/10.1371/journal.pone.0231866](https://doi.org/10.1371/journal.pone.0231866)                                                                                                                                                                                       | CC BY 4.0 | [geoBoundaries](https://www.geoboundaries.org/globalDownloads.html)                           |

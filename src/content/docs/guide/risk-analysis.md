# Risk analysis

The platform uses globally available open data to display and provide access to data on hazards, exposure and risk. In particular, the risk analytics are produced as part of a scalable and rapidly deployable method (implemented in the [Open-GIRA](https://github.com/nismod/open-gira) workflow) aiming to analyse direct damages and indirect losses associated with infrastructure networks due to climate-related hazards.

Open-GIRA calculates direct damages to physical assets in a similar way to standard catastrophe risk models and climate risk assessment methods. It can process return period hazard maps or spatially resolved event sets. The workflow also estimates some of the potential indirect losses from disasters, arising from business disruption and infrastructure service disruption directly related to the direct impacts (damage or destruction of assets). These can be thought of as the first order economic impact on the supply chain.

The two principal use cases of the risk analysis are:

- Single asset risk analysis, including comparative analysis between multiple single assets. This may also extend to the identification of hotspots of vulnerability by comparing single assets across an entire set of assets. Note that while such comparative analysis is useful, a full marginal impact (on the total aggregate portfolio risk) is likely more informative and can only be conducted as part of a portfolio risk analysis.
- Portfolio risk analysis, that is the aggregation of risk across a portfolio of assets, including regional, national, sectoral or network-wide analysis.

The model can use three kinds of hazard data, all of which provide a measure of hazard intensity at some spatial resolution over the area of interest:

- Return period hazard maps show areas affected by hazards of a particular severity, expressed in terms of the return period of the hazard intensity at each grid cell. These maps do not reflect realistic hazard events that could occur. Each grid cell is treated independently. They are not spatially correlated and do not contain information about the duration of the hazard.
- Spatially resolved event sets map a large range of potential events, incorporating information about the potential size, strength, location, path and likelihood of the event occurring (e.g. tropical cyclone maximum wind speeds along a track). This provides spatially correlated intensity measures across all grid cells in the modelled domain and enables the calculation of aggregate losses (e.g. at a national scale) at a range of different annual exceedance probabilities.
- Historic event catalogues are formally equivalent to spatially resolved event sets but for observed historical events – noting that such observations may come from reanalysis modelling. Their principle use case is event reconstruction and validation. These observed events may have an associated return period estimate.

The type of input hazard data available determines the analysis results that can be relied upon by a user. For single asset risk analysis, or simple comparison between assets, all output metrics can be calculated from either return period maps or spatially resolved event sets. For portfolio risk analysis, return period maps severely limit the output metrics available.

Return period hazard maps do support single asset or comparative risk analysis, but do not provide the necessary information to meaningfully aggregate risk results from multiple assets to draw conclusions about portfolio, network-wide, regional, or national risks. The asset-level analytics can still be calculated for all assets and are suitable for comparison and could be used for high-level risk screening or prioritisation.

Spatially resolved event sets are needed to calculate aggregate losses for different exceedance probabilities (or return periods). The GRI Risk Viewer currently only presents return period hazard maps and risk results derived from them. There are limited open datasets which provide spatially resolved event sets – notably for tropical cyclones, there are the IBTraCS historical storms, STORM and IRIS synthetic event sets. This currently limits the possibilities for deriving large-scale aggregate risk analytics.

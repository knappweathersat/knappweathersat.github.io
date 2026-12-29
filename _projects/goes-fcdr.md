---
layout: project
title: GOES FCDR
subtitle: GOES Fundamental Climate Data Record
permalink: /goes-fcdr/
mention_tag: goes-fcdr
featured_image: /assets/images/Nova.png
image_caption: GOES imagery over the Canadian Maritimes
related_links:
  - title: 2026 AMS abstract - Towards the Creation of GOES Fundamental Climate Data Record
    url: https://ams.confex.com/ams/106ANNUAL/meetingapp.cgi/Paper/474399
  - title: 2024 AMS abstract - The GOES Fundamental CDR, Toward a Global Geostationary Ring (GeoRing) CDR
    url: https://ams.confex.com/ams/104ANNUAL/webprogram/Paper428330.html
  - title: GridSat-B1 (the gridded product built on this heritage)
    url: /gridsat-b1/
  - title: Related Publications
    url: /publications/
---

<!-- DRAFT: written by Claude from the 2024 (J1B.6) and 2026 (12.2) AMS abstracts.
     Ken to verify: satellites/period covered, current phase of work, partners named,
     and especially the Data Access section (currently a placeholder). -->

## Overview

The GOES Fundamental Climate Data Record (FCDR) is an effort to turn more than four decades of Geostationary Operational Environmental Satellite (GOES) imager observations into a single, climate-quality record: uniformly calibrated, consistently navigated, quality-assessed, and delivered in one common format. The raw GOES archive spans many instrument generations, each with its own calibration history, navigation quirks, and data anomalies. An FCDR removes those seams so the record can be used with confidence for climate analysis.

I initiated this effort while at NOAA and continue to contribute to it. The GOES FCDR is the U.S. contribution to a larger international goal: a globally merged, intercalibrated geostationary record (the "GeoRing") being developed in collaboration with EUMETSAT.

## Current Status

The GOES FCDR is under active development. Current work focuses on the GVAR era (GOES-8 through GOES-15): detecting and flagging radiometric anomalies, harmonizing calibration across satellites, and correcting navigation so that every image is placed consistently. Earlier generations (SMS-1 through GOES-7) will follow, with the goal of a 40+ year record.

*Last updated: January 2027*

## Why It Matters

- **A 40+ year geostationary record:** GOES has observed the Americas continuously since the 1970s, at higher temporal resolution than any polar-orbiting record. Making that archive climate-ready unlocks decades of observations.
- **The GeoRing:** NOAA and EUMETSAT are working toward a global ring of intercalibrated geostationary data. Each operator contributes its own FCDR; the GOES FCDR is the NOAA piece.
- **Downstream products:** A consistent FCDR is the foundation for thematic climate data records (cloud properties, precipitation, solar radiation, surface temperature) and for the next generation of ISCCP (ISCCP-NG).
- **Applications:** Solar energy resource assessment, precipitation and drought monitoring, reanalysis support, and extreme weather studies, all of which need long, consistent records at sub-daily time steps.

## Data Access

The GOES FCDR has not yet been publicly released. Data are expected to be distributed through NOAA NCEI and the NOAA Open Data Dissemination (NODD) program when available. In the meantime, the related [GridSat-B1](/gridsat-b1/) and [ISCCP B1](https://www.ncei.noaa.gov/products/satellite/international-satellite-cloud-climatology-b1) products provide access to the underlying geostationary observations.

## Presentations and papers

* Rao, Y. D., K. R. Knapp, V. D. Desai, J. L. Matthews, A. Malik, and A. K. Inamdar, 2026: [Towards the Creation of GOES Fundamental Climate Data Record](https://ams.confex.com/ams/106ANNUAL/meetingapp.cgi/Paper/474399). *106th AMS Annual Meeting*, Houston, TX.
* Knapp, K. R., J. L. Matthews, V. John, and A. Heidinger, 2024: [The GOES Fundamental CDR: Toward a Global Geostationary Ring (GeoRing) CDR](https://ams.confex.com/ams/104ANNUAL/webprogram/Paper428330.html). *104th AMS Annual Meeting*, Baltimore, MD.
* Heidinger, A. K., and Coauthors (incl. K. R. Knapp), 2026: A GEO-Ring of Spectral Radiances: Toward a Next Generation of the International Satellite Cloud Climatology Project (ISCCP-NG). *Bulletin of the American Meteorological Society*, 107(2). [https://doi.org/10.1175/BAMS-D-24-0161.1](https://doi.org/10.1175/BAMS-D-24-0161.1)

## Technical Details

Building an FCDR from heritage GOES data involves several coordinated steps:

- **Quality assessment:** Automated detection of radiometric anomalies (dropped lines, striping, calibration excursions) with quality flags carried in the output so users can filter with confidence
- **Uniform calibration:** Intercalibration of each GOES imager against stable reference sensors, following Global Space-based Inter-Calibration System (GSICS) practices, so that brightness temperatures and reflectances are consistent across satellite generations
- **Navigation:** Consistent geolocation and correction of navigation errors in the historical record
- **Common format:** A single, documented netCDF structure for all satellites, meeting NOAA Climate Data Record Program standards
- **Lineage:** Builds on the ISCCP B1 archive and the GridSat-B1 heritage, extending the same stewardship approach from gridded products back to full-resolution imager data

The result is a record that can be extended forward as new satellites join the constellation and merged with partner agencies' FCDRs into the global GeoRing.

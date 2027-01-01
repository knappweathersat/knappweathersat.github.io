---
layout: project
title: VGAC
subtitle: VIIRS Global Area Coverage
permalink: /vgac/
mention_tag: vgac
featured_image: /assets/images/Texas.png
image_caption: VGAC global coverage
related_links:
  - title: NOAA NCEI VGAC Page
    url: https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ncdc:C01703/html
  - title: Related Publications
    url: /publications/
---

## Overview

VIIRS Global Area Coverage (VGAC) is a comprehensive satellite record that provides reprojected data from the Visible Infrared Imaging Radiometer Suite (VIIRS) instrument aboard multiple polar-orbiting satellites. VGAC serves as a critical component of NOAA's satellite climate data portfolio, designed to extend the life of historic CDRs thereby supporting long-term climate monitoring and research applications.

## Current Status

VGAC is under active development, with ongoing work to expand multi-satellite support across all JPSS platforms, implement cloud-based parallel processing architecture, and establish routine operational production capabilities.

*Last updated: January 2027*

## Data access

* **Routinely updated data** (usually 3-hour latency) - *produced by NCICS in cooperation with NCEI*
  * NOAA Open Data Dissemination (NODD) - AWS
    * Description: VIIRS Global Area Coverage (VGAC) from NOAA-20 and NOAA-21, 2022-present
    * Resource type: `S3 Bucket`
    * Amazon Resource Name (ARN): `arn:aws:s3:::noaa-vgac-pds`
    * AWS Region: us-east-1
    * AWS CLI Access (No AWS account required): `aws s3 ls --no-sign-request s3://noaa-vgac-pds/`
    * Explore: [Browse Bucket](https://noaa-vgac-pds.s3.amazonaws.com/index.html)
  * NCICS anonymous FTP server: `ftp://filsrv.cicsnc.org/vgac/data/`
* **NCEI Archive** (usually 3-5 week latency)
  * [Some of the data are available by HTTPS download](https://www.ncei.noaa.gov/data/viirs-global-area-coverage/access/)
  * For the entire archive period of record, contact NCEI directly: ncei.orders@noaa.gov

## Presentations and papers
* Knapp, K. R., P. N. Casey, and Y. D. Rao, 2026: VIIRS Global Area Coverage (VGAC): a reduced resolution VIIRS dataset for climate data record continuity. *Earth System Science Data*, 18, 9809-9829. [https://doi.org/10.5194/essd-18-9809-2026](https://doi.org/10.5194/essd-18-9809-2026)
* [Implementing VIIRS Global Area Coverage (VGAC): Bridging Climate Data Records with Modern Satellite Capabilities - presentation at the 2026 AMS Annual Meeting, Houston (PDF)](/assets/files/AMS%20VGAC%20presentation%2012.1.pdf)

## Data Description
The data are reprojected to provide a product similar to legacy AVHRR GAC data. This includes:
- Files organized by orbit (instead of by granule).
- Channels provided at 3.9 km resolution (which approximates the original GAC resolution)

Data are routinely produced for NOAA 20 and 21.

## Applications
VGAC supports a wide range of scientific and operational applications:

- **Climate Record Development**: Long-term, consistent observations for climate trend analysis and monitoring
- **Environmental Monitoring**: Tracking changes in Earth's atmosphere, land surface, and oceans
- **Research Support**: Providing validated satellite data for academic and scientific research
- **International Coordination**: Supporting collaborative efforts with international partners including EUMETSAT
- **Data Continuity**: Ensuring seamless transition between satellite generations for uninterrupted climate records

The standardized calibration and global coverage make VGAC particularly valuable for studies requiring consistent observations over extended time periods.

## Technical Details

VGAC employs modern data processing approaches optimized for climate data record production:

- **Processing Architecture**: Python-based algorithms deployed in cloud environments (AWS)
- **Scalability**: Designed for routine operational processing with parallel processing capabilities
- **Integration**: Compatible with existing NOAA Open Data Dissemination (NODD) systems

The technical implementation emphasizes practical solutions that bridge research innovation with operational requirements, ensuring sustainable long-term production of this critical climate dataset.
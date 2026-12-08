---
title: "AM PravaH 3.0 adds WAAM simulation for metal 3D printing"
description: "Indian developer Paanduv also adds thermo-mechanical analysis and scan pattern tools."
cover: "/images/library/lib-3dp-printer-3/cover.webp"
coverAlt: "3D printer in a fab lab"
coverCredit: "Photo: Adoscam / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Imprimante_3D.jpg"
tags: [it-news, maker, 3d-printing]
date: 2026-11-28 14:45
---

Indian simulation software developer Paanduv Applications has released AM PravaH v3.0, codenamed "Enchanting Eagle", which extends its metal 3D printing simulator from the melt pool up to whole parts and builds. Rodolfo Hernández reported the release for 3D Printing Industry on 28 November 2026.

## From melt pool to part

Earlier versions of AM PravaH focused on melt-pool dynamics and microstructure, the very small scale where metal is melted and solidifies. Version 3.0 adds a Part Scale module based on the finite element method. Users import STEP geometry, which is meshed and simulated layer by layer. The thermal analysis gives temperature distributions, and the mechanical analysis predicts deformation and residual stress, two of the main reasons metal prints warp or crack.

Heat can be applied in two ways. Flash heating puts a short heat input across a whole layer before it cools. A moving heat source uses an ellipsoidal Goldak heat flux, which can follow an exact or simplified scan path.

## WAAM and LPBF

The second main addition is a workflow for wire arc additive manufacturing (WAAM), a process that builds large metal parts with a welding arc. It combines bead-level simulation for parameter tuning and defect prediction, microstructure modelling and layer-by-layer finite element analysis. Inputs include wire feed rate, travel speed, current and voltage. Outputs include temperature history, heat accumulation, cooling rates, deformation and residual stress.

For laser powder bed fusion (LPBF), users can now generate scan patterns in the interface, with settings such as layer count, scan speed, hatch spacing, layer thickness and inter-layer delays. The release also brings a redesigned, process-oriented interface and solver updates for WAAM and wire laser AM.

## Availability

AM PravaH runs on Windows and Linux, with a packaged install for Ubuntu 20.04. Paanduv offers teaching, research and commercial licences with subscription and multi-year options. Prices are not public. "At Paanduv, our vision has always been to advance the role of physics-based simulation in additive manufacturing," said Adwaith Gupta, the company's CEO and founder.

## Context

Thermo-mechanical simulation is becoming standard in metal printing. 3D Printing Industry points to AMCM, which integrated PanX simulation with EOSPRINT, and to Aibuild, which added thermal simulation to its large-format toolpath software in 2025.

Also reported by [Paanduv Applications](https://www.paanduvapplications.com/).

Source: [3D Printing Industry](https://3dprintingindustry.com/news/paanduv-adds-part-scale-analysis-and-waam-simulation-to-am-pravah-v3-0-257497/), 28 November 2026

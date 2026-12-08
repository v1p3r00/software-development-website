---
title: "Munich hospital turns a desktop 3D printer into a bioprinter"
description: "LMU researchers built an enclosed hybrid that prints polymer scaffolds and cell-laden hydrogels in a filtered chamber with UV-C cleaning."
cover: "/images/library/lib-3dp-bioprint/cover.webp"
coverAlt: "Inside a bioprinting lab that prints models of human tissue"
coverCredit: "Photo: National Center for Advancing Translational Sciences / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:3-D_Bioprinting.jpg"
tags: [it-news, maker, 3d-printing, medicine]
date: 2026-12-06 02:15
---

Researchers at LMU University Hospital in Munich have turned a 399-euro desktop 3D printer into an enclosed hybrid system that can print both plastic scaffolds and cell-laden hydrogels for tissue engineering. The parts cost about 2,150 euros, while commercial bioprinters cost from roughly 10,000 to more than 200,000 dollars, 3D Printing Industry reported on 7 December.

## From hobby printer to clean chamber

The team started with a Sovol SV04, a dual-extruder desktop printer, and built what it calls a "self-contained hybrid additive manufacturing platform." For printing PCL, a biodegradable plastic used in implants, they fitted a 0.2 mm stainless steel nozzle, a smooth PET build plate and forced-air cooling, and retuned the controller for 160 degrees Celsius.

The printer sits in an aluminium enclosure with UV-resistant panels, a UV-blocking acrylic door, two HEPA-14 fans and four UV-C lamps that run before and after every job. A Raspberry Pi 4B runs a customised OctoPrint interface. The air inside stayed below the limits of ISO cleanroom class 7. One toolhead prints PCL, and a second carriage takes interchangeable plastic or syringe modules, which can be swapped in about 30 seconds. Assembly took about 35 person-hours, and running costs, excluding materials, are about 1.64 euros an hour for bioprinting and 0.33 euros for PCL printing.

## How well it prints

The unmodified printer could not print PCL scaffolds at all, scoring zero in blinded ratings. The modified system averaged 2.87 out of 3. Its scaffolds had pores of 296 micrometres, close to the 300 micrometres of industrial scaffolds from BellaSeno, although the struts were wider. Micro-CT scans showed that 96.3 to 98.6 percent of surface points were within 0.1 mm of the design.

In cell tests with stem cells from the fat tissue of five surgical patients, culture medium from the in-house scaffolds gave 98.58 percent cell viability, compared with 93.63 percent for industrial scaffolds. Cells printed in a GelXA hydrogel were 98.43 percent viable after eight days. Hydrogel printability matched a commercial CELLINK BioX bioprinter.

## Not yet for patients

The authors stress that the system follows selected principles of medical device standards but does not claim regulatory conformity. Before clinical use, it still needs UV-C dose mapping, microbial and endotoxin testing, validated sterilisation, packaging and biological safety evaluation, and long-term and animal studies. One co-author, Paul Severin Wiggenhauser, co-founded BellaSeno but is no longer involved, and the paper says the company gave no support.

The study, "Development and validation of a self-contained hybrid additive manufacturing platform for point-of-care biofabrication," is available via [DOI 10.1016/j.rineng.2026.114332](https://doi.org/10.1016/j.rineng.2026.114332).

Source: [3D Printing Industry](https://3dprintingindustry.com/news/low-cost-3d-printer-modified-for-hospital-bioprinting-and-pcl-scaffolds-by-lmu-munich-researchers-257734/), 7 December 2026

---
title: "Researchers outline a feedback system to make laser 3D printing of implants inside living tissue safer"
description: "Teams from Vilnius, Stuttgart and Milano-Bicocca propose adjusting femtosecond laser printing in real time based on tissue heat, curing and shape."
cover: "/images/library/lib-3dp-bioprint/cover.webp"
coverAlt: "Inside a bioprinting lab that prints models of human tissue"
coverCredit: "Photo: National Center for Advancing Translational Sciences / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:3-D_Bioprinting.jpg"
tags: [it-news, maker, 3d-printing, medical-research]
date: 2026-12-20 07:08
image: /articles/in-body-3d-printing-implants/share.jpg
---

Researchers from Vilnius University, the University of Stuttgart and the University of Milano-Bicocca have described a closed-loop control system that would let a laser 3D print small implants directly inside living tissue while constantly checking that the tissue is not damaged. The proposal, by A. Zeynali, M. Malinauskas and G. Chirico, appears as a perspective article in the journal Advanced Science and was reported by VoxelMatters on December 19, 2026. It sets out a design and a research agenda, not results from new experiments.

## How printing inside the body would work

The approach builds on femtosecond laser printing, also called multiphoton lithography. A light-sensitive liquid is injected into the target area through a needle. A near-infrared laser is then focused into a spot about 1 micrometre wide, and the liquid hardens only at that point. By moving the focus, the laser can build a three-dimensional structure layer by layer inside the tissue, without opening it up.

The problem is control. The laser delivers energy in very short pulses, and tissue can overheat quickly. The printed material also needs to reach the right stiffness, and the final shape has to match the design even though living tissue moves and varies from one patient to another.

## Three feedback loops on different time scales

The authors propose a system that adjusts laser power, scanning speed and the printing path based on three kinds of measurements, each working at its own speed:

- Tissue temperature, checked in millionths of a second to stop overheating.
- Curing of the material, measured in thousandths of a second to judge how stiff it has become.
- The shape of the structure compared with the design, checked over a few seconds.

Combining the three would, in principle, let the printer react before damage occurs instead of relying on fixed settings worked out in advance.

## Building on earlier work

The idea draws on a series of earlier experiments that VoxelMatters lists. In 2020, researchers printed structures in mouse skin, muscle and brain. In 2026, a 10-micrometre structure was printed inside a single cell. The Vilnius group itself has worked on laser-printed stem cell scaffolds since 2010 and on a cartilage implant tested in rabbits in 2015.

## Where it could be used, and what stands in the way

The authors see ophthalmology, for example correcting refractive errors of the eye, as the most promising first use, with articular cartilage second. Longer term they mention spinal cord repair, reinforcement of heart valves and building connections between neurons in the cortex.

They are also clear about the limits. The individual technologies do not yet work together as a single system, and the measurements are too slow. Luminescent temperature probes, for instance, respond more slowly than the gap between laser pulses. The safe cumulative dose of light and heat for tissue has not been established. Light also penetrates soft tissue only 0.5 to 2 millimetres, which restricts printing to shallow areas or places like the eye that light can reach.

## What comes next

"The next step is to combine existing solutions into one device," the article states, followed by tests of its effectiveness and safety. No clinical timeline, first patient group or cost estimate is given. For the 3D printing field, the paper is a reminder that the hard part of medical printing is often not the printer but the sensing and control around it.

Source: [VoxelMatters](https://www.voxelmatters.com/3d-printing-implants-directly-inside-the-human-body/)

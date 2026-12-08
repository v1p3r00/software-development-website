---
title: "AI model predicts metal 3D printed part strength in seconds"
description: "Researchers aim to cut slow physical testing of printed parts."
cover: "/images/library/lib-3dp-nozzle/cover.webp"
coverAlt: "3D printer printing a nylon part"
coverCredit: "Photo: Svitlana Lozova / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:3D_printing_a_snow_machine_nozzle.jpg"
tags: [it-news, maker, 3d-printing, ai]
date: 2026-04-26 16:15
---

Researchers in South Korea have developed an AI framework that predicts the strength of metal 3D printed parts in seconds, even when the parts contain internal defects. The work, by POSTECH and the Korea Institute of Materials Science (KIMS), was published in the journal Acta Materialia. VoxelMatters reported on it on 26 April 2026.

## The problem with pores

Laser powder bed fusion (LPBF), the most common metal 3D printing process, melts metal powder layer by layer with a laser. It often leaves small, bubble-like voids inside the part. These pores can weaken it, but how much depends on their size, number and position. Measuring that effect normally takes many repeated mechanical tests, which are slow and expensive.

The Korean team took a different approach. Instead of trying to eliminate defects, they trained a model to take them into account.

## How the framework works

The model uses several kinds of input:

- manufacturing parameters such as laser power and scanning speed
- data on the internal microstructure of the material
- the size and spatial distribution of the voids

A technique the researchers call data-selective learning picks out the variables that influence strength the most, which improves accuracy. Unlike many machine learning models, the framework does not act as a black box. Along with its predictions it produces equations that engineers can read and check.

## Results

The team tested the framework on an aluminium-silicon-magnesium (Al-Si-Mg) alloy, a material widely used in aerospace and car parts. The mean prediction error was 9.51 MPa, which the researchers describe as "more than four times more accurate than existing methods."

The work was led by Professor Kim Hyeong-seop of POSTECH's Graduate Institute of Ferrous and Eco Materials Technology and Department of Materials Science and Engineering, together with Senior Researcher Park Jung-min of KIMS. According to Kim, the technology will make metal 3D printed parts more reliable, "greatly accelerating their commercialization" in fields such as aerospace and automotive.

## What comes next

The researchers want to extend the framework into a defect-aware design map that shows how a part's performance changes with manufacturing settings. Such a map could help engineers choose print parameters that keep the strength within limits without testing every combination. Qualification of printed metal parts is one of the main hurdles for their wider use in safety-critical industries, so faster and explainable predictions could shorten that process.

Source: [VoxelMatters](https://www.voxelmatters.com/ai-framework-predicts-metal-3d-printed-part-strength-in-seconds/), 26 April 2026

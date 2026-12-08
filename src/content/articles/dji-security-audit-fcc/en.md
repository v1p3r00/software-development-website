---
title: "DJI-funded audit finds no backdoors in two drones"
description: "OnDefend reported only low-risk findings for the Air 3S and Matrice 4E as DJI appeals its FCC listing."
cover: "/images/library/lib-creative-photographer-2/cover.webp"
coverAlt: "Photographer holding a camera"
coverCredit: "Photo: CCØ BAY / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Photographer-camera.jpg"
tags: [it-news, creative-tools, drones, security]
date: 2026-05-29 13:15
---

A security audit commissioned by DJI found no backdoors and no evidence of data leaving the United States in two of the company's drones. CineD reported on 29 May 2026 on the results from OnDefend, a cybersecurity firm in Jacksonville, Florida. DJI is using the findings in its effort to get off the US Federal Communications Commission's Covered List.

## What was tested

OnDefend, whose team includes former US military and government staff, examined two products: the consumer DJI Air 3S with the RC 2 controller and the DJI Fly app, and the enterprise DJI Matrice 4E with the RC Plus 2 Enterprise controller and the Pilot 2 app. The work ran from October 2025 to March 2026. Two units of each model were tested indoors and outdoors. OnDefend says it bought the consumer units at retail without telling DJI.

The tests covered resistance to jailbreaks and firmware changes, unexplained radio emissions, supply-chain tampering and unauthorised hardware changes, and the network traffic of the drones and apps. OnDefend also checked DJI's Local Data Mode. It stopped app data from reaching the internet, and no past flight data leaked after switching back to normal mode, but the controller's operating system and other apps can still connect.

## The findings

The audit reported no critical, high or medium risk issues. It listed ten low-risk findings and thirteen lower-level observations. Among them were authentication tokens exposed in URLs in DJI Fly and Pilot 2, weak TLS settings, a stored cross-site scripting flaw in DJI Fly, a denial-of-service issue on an open port, a path traversal flaw in FlyShare and a default shared Wi-Fi password, which DJI has since patched.

US-resolving traffic included content delivery networks run by Alibaba and Tencent, alongside Google, Amazon and Mozilla. OnDefend recommended moving traffic to more clearly US-based infrastructure, removing antenna structures for 4G dongles from US models, telling operators to disconnect the controller from Wi-Fi for real isolation and aligning DJI's Trust Center guidance with how the products actually behave.

## The FCC ban

On 22 December 2025 the FCC added DJI, Autel and in effect all foreign-made drones to its Covered List. The move blocks new equipment authorisations but does not ground drones already in use. It followed a determination by an interagency body convened by the White House under Section 1709 of the 2025 National Defense Authorization Act.

DJI is appealing. According to CineD, Adam Welsh, DJI's head of global policy, argues that facts should inform policy and that the technical evidence does not support the concerns behind the listing. DJI points to more than 3,000 public comments on its petition and wants the FCC to weigh the OnDefend results.

## The caveats

CineD itself describes the work as "a DJI-authorized audit of just two models." It speaks to how secure these platforms are, not to the policy reasoning behind the restriction. Whether the FCC will reconsider remains open.

Source: [CineD](https://www.cined.com/dji-drone-security-audit-finds-no-backdoors-or-data-leaving-the-us-its-case-against-the-fcc-ban/), 29 May 2026

---
title: "IEEE approves P802.3dj, taking Ethernet to 1.6 terabits per second"
description: "The IEEE Standards Association has approved 1.6 Tb Ethernet, which runs eight lanes at 200 Gb/s each. Cisco, Broadcom, Nvidia and Dell already ship compatible gear."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Aisle between server racks in a data center"
coverCredit: "Photo: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-news, hardware, ethernet, ieee]
date: 2026-12-12 07:35
image: /articles/ieee-1-6-terabit-ethernet/share.jpg
---

The IEEE Standards Association has approved IEEE P802.3dj, the standard that sets Ethernet's new top speed at 1.6 terabits per second. The Register reported the approval on Friday, 11 December. The standard, also known as 1.6 Tb Ethernet or 1.6TbE, carries 200 Gb/s per lane across eight lanes. The previous top speed, 800 GbE, used the same eight lanes at 100 Gb/s each, so the new standard roughly doubles the capacity of each switch port.

The demand behind it comes from AI. Training large language models requires moving huge amounts of data between GPUs, and The Register notes that traffic from agentic AI is expected to grow as well.

## A standard that hardware got to first

As is common with high-end networking, vendors did not wait for the final signoff. Cisco has already shipped its 1.6 Tb/s-ready G300 Silicon One ASIC in some Nexus 9000 switches and 8000-series routers. Broadcom and Nvidia have built chips for the speed, and Dell has shipped switches for 1.6 Tb/s fabrics.

The approval still matters for buyers. Carl Solder, Cisco's CTO for Australia and New Zealand, told The Register that the final signoff "validates interconnectivity across all vendors and is the next evolutionary step in increasing bandwidth in Ethernet."

The project has been in the works for several years. In a 2024 IEEE blog post, John D'Ambrosia, who chaired the earlier P802.3df task force behind 800 GbE, wrote that the P802.3dj task force would focus "on developing solutions based on 200 Gb/s or greater electrical and optical signaling" and would target solutions based on one, two, four and eight lanes, covering 200 GbE, 400 GbE, 800 GbE and 1.6 Tb/s. At the time, the project was scheduled for completion in 2026, a target it has met.

## Harder physics, new data centre designs

Analysts warn that doubling the lane speed is not simple. Tom Hollingsworth, research director at Futurum Group, wrote in an August paper that "Moving from 800GbE to 1.6 TbE is not a simple doubling of bandwidth." He added: "At 200Gbps per lane, signal integrity becomes exceptionally unforgiving." Copper cables reach shorter distances, optical loss budgets get tighter and heat becomes a major problem.

Hollingsworth expects switches to move closer to GPUs, possibly into the compute racks themselves, which breaks the traditional three-tier network hierarchy. "Organizations that maintain siloed infrastructure planning will find themselves trapped in iterative redesign cycles," he wrote, arguing that network, facilities and server teams will need to work together closely.

Gartner reached similar conclusions in its October 2026 Emerging Tech Impact Radar for AI hardware. It said 1.6 TbE "may also necessitate rearchitecting server infrastructure," which could mean putting optical components on the silicon board and using liquid cooling directly to the chip.

## What comes next

Gartner expects large-scale adoption to take one to three years, even in AI data centres and exascale supercomputing. Beyond AI, it predicts that real-time media and industrial applications, such as ultra-high-definition video streaming, advanced robotics and automated quality control, will drive demand for 1.6 Tb/s links.

For most enterprise networks, 1.6TbE will stay in the core of large data centres for some time. Organisations planning AI clusters, though, now have a ratified standard to buy against, which reduces the risk of vendor lock-in on early equipment. The practical bottlenecks will be cabling distances, optics, power and cooling, more than the switch silicon itself.

Source: [The Register](https://www.theregister.com/networks/2026/12/11/newly-approved-p8023dj-standard-spins-ethernet-to-16-terabits-per-second/5316002), [IEEE Standards Association](https://standards.ieee.org/beyond-standards/ethernets-next-bar/)

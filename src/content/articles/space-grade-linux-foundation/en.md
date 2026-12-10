---
title: "Linux Foundation launches Space Grade Linux Foundation to maintain a shared Linux for spacecraft"
description: "The new foundation will govern Space Grade Linux, a Yocto-based reference distribution that began at NASA Goddard. ESA, NEC, SES and Wind River are among the members."
cover: "/images/library/lib-space-satellite/cover.webp"
coverAlt: "Small satellites released into orbit from the space station"
coverCredit: "Photo: NASA Johnson Space Center / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A_trio_of_CubeSats_is_ejected_into_Earth_orbit_from_a_small_satellite_orbital_deployer_(iss072e352045).jpg"
tags: [it-news, linux, open-source, space]
date: 2026-12-10 07:24
---

The Linux Foundation announced the Space Grade Linux Foundation on Wednesday, 9 December, at Open Source Summit Japan in Tokyo. The new body will govern and maintain Space Grade Linux, an open source reference Linux distribution for space systems built on the Yocto Project. Its founding members include the European Space Agency, NEC, SES and Wind River.

The goal is to stop satellite and spacecraft programmes from rebuilding their core software for every mission. According to the Linux Foundation, there is currently no maintained, flight-ready Linux base for space. Programmes rebuild core operating platforms mission by mission, which duplicates effort and leaves testing and security updates uncoordinated.

"Space Grade Linux gives every operator the same open and tested foundation," said Ramón Roche, who will serve as the foundation's executive director.

## From a NASA workshop to a foundation

Space Grade Linux did not start from zero. It was first conceived at a workshop at NASA's Goddard Space Flight Center in Greenbelt, Maryland, and became a special interest group under the ELISA Project in 2024. ELISA, short for Enabling Linux In Safety Applications, is a Linux Foundation project that works on using Linux in safety-critical systems.

The Linux Foundation says more than 30 organisations now take part in the effort, including Boeing, Microchip, Sony and Wind River. The new foundation adds formal governance and paid membership on top of that community. Michael Monaghan of NASA Goddard will chair the Technical Steering Committee. The source code and technical roadmap are hosted on GitHub, and the project has its own site at spacelinux.org.

The founding members are:

- Barcelona Supercomputing Center
- EnduroSat
- European Space Agency
- NEC Corporation
- Open Robotics
- SES
- Space Cubics
- Voyager
- WindRiverX, a wholly owned US subsidiary of Wind River

## What members want from it

The statements from members show what they hope to share. Victor Danchev, chief technology officer at EnduroSat, said the aim is "one open, tested baseline that every mission can build on and keep secure in orbit."

Dietmar Pilz, ESA's director of technology, engineering and quality and head of its ESTEC centre, pointed to the difficulty involved: "Qualifying Linux for use in space is an enormous challenge". Yasushi Shoji, co-founder and CEO of Space Cubics, said: "Neutral governance helps us build shared tools such as fault injection". Fault injection tools simulate the errors that radiation can cause in electronics in orbit.

For the Barcelona Supercomputing Center, the interest is partly about hardware support. Dr Leonidas Kosmidis, who leads its HADES group, noted that vendors provide GPGPU drivers only for Linux and said that "contributing to Space Grade Linux is strategic for our research roadmap." Paul Tilghman, CTO of Voyager, described the aim as "one open, neutral baseline to accelerate and modernize space computing."

## What it means

According to the Linux Foundation, each space programme has so far had to qualify and maintain its own platform. A shared, Yocto-based baseline with long-term maintenance follows the pattern the Linux Foundation has used in other industries, such as cars with Automotive Grade Linux, where competitors pool work on the parts that do not set them apart.

For the space sector, the practical test will be whether the foundation can deliver a release that agencies and operators trust enough to fly, and keep patching it for missions that last many years. The press release gives little technical detail so far, beyond the plans for a single tested baseline, driver support and shared fault injection tools. The roadmap on GitHub is where those details are likely to appear first.

For open source developers, the project is another sign that embedded Linux built with Yocto is becoming a common base for regulated and safety-critical fields.

Source: [The Linux Foundation](https://www.linuxfoundation.org/press/linux-foundation-launches-space-grade-linux-foundation-to-advance-open-source-software-for-space-systems), [The Linux Foundation on X](https://x.com/linuxfoundation/status/2130452641058537779)

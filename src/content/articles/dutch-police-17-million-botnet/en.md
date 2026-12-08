---
title: "Dutch police take down a botnet of 17 million devices"
description: "Police and the NCSC took 200 command servers offline."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, malware]
date: 2026-05-29 17:45
---

Dutch police and the country's National Cyber Security Centre (NCSC) have taken down a botnet of at least 17 million infected devices. Help Net Security reported on 29 May 2026 that the authorities switched off 200 servers in the Netherlands that controlled the network, after announcing the action on Thursday, 28 May.

## What was seized

The infected devices included computers, mobile phones, routers and other internet-connected (IoT) equipment. The 200 control servers sat physically in the Netherlands. The cybercrime unit of The Hague police seized them from the hosting provider, which also took the botnet offline itself because it was being used for criminal purposes.

The investigation started with a report from a security researcher to the NCSC. Police did not name the botnet and did not announce arrests, charges or an operation name.

## A proxy network for criminals

According to NL Times, the servers were part of the infrastructure behind Asocks, a commercial service that sells residential and mobile proxies. Such services route a customer's traffic through ordinary home and phone connections, so it appears to come from a normal user rather than a data centre.

The NCSC listed what the network was used for: DDoS attacks, spam, credential stuffing, brute-force attacks on logins, click fraud, SMS pumping and malware distribution. The agency explained why criminals value such services: "residential proxies use real, trusted IP addresses," which makes malicious traffic harder to detect and block. It added: "Residential proxies are used to maintain anonymity and circumvent geographical restrictions."

Many owners of infected devices never know that their connection is being rented out. Code for such networks often arrives inside free apps or cheap devices.

## Part of a wider crackdown

The Asocks link is not new. In 2024 HUMAN Security's Satori research team found a code library called PROXYLIB that had been added to the LumiApps software development kit, and said with high confidence that Asocks was connected to the domain bproxy[.]one. Security firms Sekoia.io and Orange Cyberdefense have warned that the residential proxy market is opaque, with unclear rules about how the connections are obtained.

Law enforcement has been moving against these services. In May 2025 US and Dutch authorities disrupted the 5socks and Anyproxy services, and in early 2026 European and US agencies dismantled SocksEscort.

For device owners, basic hygiene still helps: keep routers and devices updated, replace equipment that no longer gets security updates, and avoid apps from unknown sources that may quietly turn a phone into a proxy exit.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/05/29/dutch-police-disrupts-botnet-composed-of-17-million-devices/), 29 May 2026

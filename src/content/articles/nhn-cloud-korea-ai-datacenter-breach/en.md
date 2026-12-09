---
title: "Attackers broke into South Korea's national AI datacenter through an old Nvidia driver"
description: "NHN Cloud says intruders installed malware and took over a hypervisor at its Gwangju cluster. Some data leaked, but the company says no personal information."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Aisle between server racks in a data center"
coverCredit: "Photo: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-news, security, cloud, nvidia]
date: 2026-12-09 07:34
---

NHN Cloud, the South Korean cloud provider that runs the country's national AI datacenter for the government, has disclosed a breach in which attackers installed malware and compromised a hypervisor at its Gwangju facility. The company published a notice on Sunday, 7 December, and believes the attack took place early on 29 November. Reports say the intruders got in through an Nvidia GPU driver that had a known security flaw and had not been updated.

## What happened

According to the notice, as reported by The Register, unknown attackers accessed NHN Cloud's systems, planted malware and took control of a hypervisor, the software layer that runs customers' virtual machines. After that, some customer virtual machines began sending traffic to the open internet for reasons that are still unclear.

The Register wrote that "it appears that NHN Cloud hadn't updated drivers known to be insecure." The report does not name the specific driver version or a CVE number. Other coverage, including Korean outlet MTN and several English-language sites, also describes the entry point as a vulnerability in Nvidia's GPU driver.

The affected servers are in the Gwangju Region, in the facility that the South Korean government designated as its national AI datacenter and outsourced to NHN Cloud to operate.

## What was exposed

NHN Cloud says data did leak, but not personal information. MTN reported that a leak of personal data had not been confirmed. The company is informing affected customers about their losses. It also says it has deleted credentials that leaked, but it has not said whether the attackers obtained them during this intrusion or earlier.

As part of its response, NHN Cloud powered off and isolated some nodes that were "used as attack relay points." It told customers that any of their resources communicating with the IP addresses 84.32.70.155 or 66.165.226.43 should be treated as a sign of compromise.

The company has not said how many customers or virtual machines were affected, and it has not named a suspect.

## Why it matters for your business

A hypervisor breach is one of the most serious events a cloud provider can face, because it breaks the isolation that separates one customer's workloads from another's. This case also shows that GPU servers bring their own attack surface. Drivers for AI accelerators run with deep system privileges, so a known driver flaw left unpatched can become a way in.

For companies that rent GPU capacity, the incident is a reminder to ask providers how quickly they patch GPU drivers and firmware, and to watch outbound traffic from their own virtual machines. NHN Cloud customers should check their logs for connections to the two published IP addresses and rotate any keys or passwords stored on affected instances.

For teams running their own GPU clusters, the same lesson applies: Nvidia driver security bulletins need to go into the normal patch cycle, not be left for a quiet maintenance window.

Source: [The Register](https://www.theregister.com/security/2026/12/08/koreas-national-ai-datacenter-cracked-through-an-insecure-nvidia-driver/5315179), [MTN](https://news.mtn.co.kr/article/2026120708361936690)

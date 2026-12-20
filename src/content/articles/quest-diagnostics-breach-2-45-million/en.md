---
title: "Quest Diagnostics says lab portal breach exposed data of 2.45 million people"
description: "The US lab giant confirmed the scope of an October intrusion into its Quanum Lab Services Manager system, including test results and some SSNs."
cover: "/images/library/lib-science-lab/cover.webp"
coverAlt: "Modern biochemistry laboratory"
coverCredit: "Photo: Masur / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Biochemistry_laboratory_MPI-CBG-panorama.JPG"
tags: [it-news, security, healthcare]
date: 2026-12-20 07:46
image: /articles/quest-diagnostics-breach-2-45-million/share.jpg
---

Quest Diagnostics, one of the largest clinical laboratory companies in the United States, has confirmed that a breach it first disclosed in October exposed personal and medical information belonging to approximately 2.45 million people. The company set out the figure in a Form 8-K filed with the US Securities and Exchange Commission and signed on December 18, 2026, as BleepingComputer reported the same day.

## What happened

According to the filing, Quest learned on October 21, 2026, that an unauthorized party had gained access to its Quanum Lab Services Manager (LSM) system. Healthcare providers use the online platform to order lab tests, view patient results and manage laboratory services. When Quest first announced the incident, it said patient records had been accessed but had not yet determined what data was taken or how many people were affected.

The new filing closes that gap. Quest says the party responsible obtained certain patient information, and that the number of affected individuals is approximately 2.45 million. The company has not named the attacker or explained how the intrusion was carried out, and no group has been publicly linked to the attack in the reporting we reviewed.

## What data was exposed

The exposed information varies from person to person, and not every record contains every category. According to the 8-K, the data may include:

- names, contact information, gender and dates of birth
- Social Security numbers
- tests ordered, diagnosis codes and test results
- health insurance plan names and group or member ID numbers

The combination of identity data and lab results makes the breach more sensitive than a typical leak of contact details. Diagnosis codes and test results can reveal medical conditions, and Social Security numbers can be used for identity fraud.

## Notification and support

Quest says it is notifying affected individuals by direct mail "as required by law" and has posted a substitute notice on its website. It is also notifying regulators under federal and state law. The company has engaged Kroll to provide complimentary identity monitoring to the people affected.

BleepingComputer notes that Quest serves one in three US adults each year and generates more than $11 billion in annual revenue, which explains why a single compromised client portal can reach millions of patients.

## Business impact

Quest told investors that the incident has not materially disrupted its operations or its ability to serve patients. It says it does not currently expect a material impact on its business, results of operations or financial condition, and that it has insurance coverage for certain related costs. The filing adds the usual caution that the final number of affected people and the cost of notification, remediation and legal claims could differ from current estimates.

## Why it matters for your business

The breach went through a portal that external clinics use to place orders, not through Quest's core lab systems. Any company that offers a client-facing web platform holding sensitive records should treat it as a high-value target: enforce strong authentication for client accounts, monitor for unusual bulk access and keep logs detailed enough to establish the scope of an incident quickly. Quest needed close to two months to confirm how many people were affected. Organizations that use outside labs should also check which patient data they send through such portals and what their contracts say about breach notification.

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/quest-diagnostics-breach-exposes-health-data-of-245-million-patients/), [SEC Form 8-K](https://www.sec.gov/Archives/edgar/data/1022079/000094787126001111/ss7181133_8k.htm)

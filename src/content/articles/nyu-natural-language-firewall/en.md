---
title: "NYU prototype turns plain language into firewall rules"
description: "Researchers want to cut configuration mistakes."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, research, ai]
date: 2026-01-06 09:15
---

Researchers at New York University have built a prototype that turns firewall requests written in everyday language into working firewall rules, while keeping the language model on a short leash. Help Net Security reported on the paper on 6 January 2026. The study is available on arXiv as 2512.10789.

## The language model only reads intent

In the prototype, a large language model does one job: it extracts the intent from an administrator's request, such as sources, destinations, protocols, actions, zones and time constraints. It returns that information as structured data under a strict schema, not as free text. Help Net Security described the model's role as "bounded and predictable".

That output becomes an intermediate representation: a vendor-neutral rule record with the classic five-tuple plus direction, logging and scheduling. Administrators can read and check it directly.

## Deterministic checks before deployment

Everything after the language model is conventional, deterministic code:

1. A general linter checks the record's structure, such as missing fields, invalid port ranges or duplicate IDs.
2. A vendor-specific linter checks constraints for Palo Alto PAN-OS, zone usage and service definitions.
3. A safety gate rejects any policy that lacks basic elements such as sources, destinations, zones and protocols.
4. A compiler produces PAN-OS command line configuration. Other firewall platforms can be supported through separate back-end modules.
5. A simulator based on the open source Batfish tool validates syntax and object references against a synthetic model of the device.

## Results and limits

Across the test set, the system reached a success rate of roughly 85%. Most errors came from ambiguous wording or edge cases in platform syntax. The tests used synthetic network contexts.

The researchers list several limits. Real requests often leave out zones or exact object names, results depend on a well-maintained catalogue of network objects and services, and platforms differ, so an application-aware rule on one firewall may become a port-based rule on another. Planned next steps include support for more vendors, reachability analysis and studies with working network administrators.
Also reported by: https://arxiv.org/abs/2512.10789

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/01/06/research-natural-language-firewall-configuration/), 6 January 2026

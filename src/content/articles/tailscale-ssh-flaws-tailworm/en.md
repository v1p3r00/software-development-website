---
title: "Tailscale fixes SSH flaws that allowed movement inside a tailnet"
description: "An attacker with access to one device could have gained more privileges on other machines in the same network."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, vulnerabilities, networking]
date: 2026-10-28 15:15
---

Tailscale has fixed four vulnerabilities in its SSH feature that could let an attacker who already controls one device in a private network gain root access on other machines in that network. The fixes are in Tailscale v1.104.4, released in late October 2026. Help Net Security reported the fixes on 28 October.

## The Tailworm report

Security researcher Erica Windisch of Cyberdione Labs published the findings on 23 October 2026 under the name "Tailworm". Tailscale builds private networks, called tailnets, on top of WireGuard. Its SSH feature lets users log in to machines in a tailnet using their Tailscale identity instead of separate SSH keys.

According to the report, an attacker who has compromised one approved device can gain root on other servers, but only on those the tailnet policy allows that device to reach. The attacker can also steal enrollment keys and use them to add a rogue machine that looks legitimate. The researcher said that in lab tests the access could spread from device to device automatically, which is where the worm name comes from.

## Tailscale disputes the worm label

Mike Shaver, Tailscale's VP of Engineering, rejected that framing. Shaver described the issue as "lateral movement limited to connections allowed by a tailnet policy file." Based on Tailscale's own investigation, the attacker "could reach only machines the tailnet policy file already permitted SSH connections to."

The company published four security bulletins, TS-2026-014 to TS-2026-017, and a blog post explaining the findings.

## Other issues

The report also covered a flaw in Conn25, a next-generation app connector feature that is still in pre-production. Tailscale says it will be fixed before release. Another part described denial-of-service bugs that could let anyone on the internet crash self-hosted Tailscale control servers or stop new devices from joining. Help Net Security's report did not say whether those were fixed.

## What administrators should do

- update every node to Tailscale v1.104.4 or later
- review Tailscale SSH rules so that only the users and devices that need access have it
- turn on Check mode for sensitive systems, which asks for an extra authentication step before an SSH session starts

The case shows a common risk in mesh networks: one compromised laptop is a starting point, and the policy file decides how far an attacker can go from there.

Also reported by: [The Hacker News](https://thehackernews.com/2026/10/tailscale-patches-ssh-flaws-that-could.html)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/10/28/tailscale-fixes-tailworm-ssh-flaws/), 28 October 2026

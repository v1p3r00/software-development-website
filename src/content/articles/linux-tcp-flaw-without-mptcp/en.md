---
title: "Project Zero shows critical Linux TCP bug can be reached without Multipath TCP"
description: "Jann Horn triggered CVE-2026-98432 over an ordinary TCP connection using IP fragments. Patched kernels have been available since October."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, linux]
date: 2026-12-20 07:42
image: /articles/linux-tcp-flaw-without-mptcp/share.jpg
---

A critical use-after-free bug in the Linux kernel's TCP code can be triggered over an ordinary TCP connection, not only on systems that use Multipath TCP (MPTCP). Jann Horn of Google Project Zero published a lab demonstration on December 18, 2026, showing a new route to CVE-2026-98432, a flaw the kernel team rates 9.8 out of 10. A fix has been available since October, so the practical message for administrators is simple: make sure the patched kernel is actually installed and running.

## The bug

The flaw sits in the code that sets up new IPv4 TCP connections. As The Hacker News explains, the kernel passes a connection request's IP options to the new socket without copying them. If a retransmission arrives at the wrong moment, one CPU core can read those options after another core has already freed them. The bug dates back to kernel 4.4.

Earlier public work, including an October demonstration by Anthropic in which an exploit built by one of its models ran commands as root on a server with an MPTCP listener, relied on Multipath TCP to make two cores handle the same connection at once. That led some to treat systems without MPTCP as safe. The Go security team had already warned in October that the "underlying bug is not specific to MPTCP."

## How Horn reached it without MPTCP

Horn's write-up on the Project Zero blog uses receive-side scaling (RSS), the feature that lets network cards spread incoming traffic across CPU cores. RSS normally hashes the TCP connection's addresses and ports, so all packets of one connection land on the same core. IP fragments, however, carry no TCP port numbers, so they can only be hashed on IP addresses.

On the test machine, a Broadcom BCM5762 card with two receive queues, Horn's program opened a connection to an SSH service and then sent a duplicate connection request split into IP fragments. The fragments could land on a different queue and core than the rest of the connection. When they did, the kernel's KASAN memory checker reported a read of freed memory in the IPv4 options code.

The setup was tuned to make the race easier to hit. Horn used kernel 7.2.9 with KASAN enabled and added a 200 millisecond delay to the vulnerable function. He reports no attacks and no code execution, and writes that the goal was "not to explore how feasible it is to exploit this bug in practice." His broader point is that the interaction between RSS and fragmentation should be considered whenever the severity of network stack race conditions is assessed.

## Patches and workarounds

The upstream fix is in mainline kernel 7.3. According to the CVE record cited by The Hacker News, the first fixed stable releases are 5.10.272, 5.15.223, 6.1.190, 6.6.159, 6.12.113, 6.18.56 and 7.2.10.

- Ubuntu ships fixes in 5.15.0-203.213 (22.04 LTS), 6.8.0-149.149 (24.04 LTS) and 7.0.0-43.43 (26.04 LTS). Older LTS releases get it through Ubuntu Pro.
- Debian has 6.1.190-1 for Debian 12 and 6.12.113-1 for Debian 13.
- Red Hat Enterprise Linux ships with MPTCP disabled but is still vulnerable. Red Hat's bulletin, updated December 5, describes an nftables rule that drops incoming IPv4 TCP packets carrying IP options. It reduces exposure but can break legitimate traffic and does not cover pod-to-pod traffic on OpenShift.

## Why it matters for your business

It is still unclear how often the race fires on an unmodified kernel under real traffic, and nobody has shown code execution through this route. But "we do not use MPTCP" is no longer a reason to delay patching. Any internet-facing Linux server with a listening TCP service, which covers SSH, web and mail servers, is in scope. Check that hosts have rebooted into a fixed kernel, including appliances and container hosts that tend to lag behind.

Source: [The Hacker News](https://thehackernews.com/2026/12/google-finds-new-way-to-trigger.html), [Google Project Zero](https://projectzero.google/2026/12/linux-ip-concurrency.html)

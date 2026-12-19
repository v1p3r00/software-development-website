---
title: "Broadcom patches critical VMware flaws that allow VM escape and code execution on the host"
description: "Updates fix 13 bugs in VMware ESX, vCenter, Workstation, Fusion and Remote Console, including three VM escape flaws rated CVSS 9.3. No exploitation reported."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servers in a rack"
coverCredit: "Photo: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-news, security, vmware, virtualization]
date: 2026-12-19 07:45
image: /articles/vmware-critical-flaws-vm-escape/share.jpg
---

Broadcom released security updates on December 17, 2026 for 13 vulnerabilities in VMware ESX, vCenter, Workstation, Fusion and Remote Console. The most serious ones let an attacker who already has administrator rights inside a virtual machine break out of it and run code on the host. Three of the flaws carry a CVSS score of 9.3, and a fourth was first published at 9.3 before being corrected to 8.8, The Hacker News reports. No exploitation in the wild has been reported.

## The VM escape flaws

The three most severe bugs sit in virtual hardware that VMware emulates for guests:

- **CVE-2026-149556** (CVSS 9.3) is a heap out-of-bounds memory access in the SVGA virtual graphics adapter of ESX, Workstation and Fusion. It requires local admin rights on a VM with 3D acceleration enabled, and Broadcom describes it as a VM escape. Because it affects ESX, it is the most important one for data centres.
- **CVE-2026-149557** (CVSS 9.3) is a heap overflow in the 9PFS shared folders feature, based on the Plan 9 filesystem protocol, in Workstation and Fusion. 9PFS is disabled by default.
- **CVE-2026-149558** (CVSS 9.3) is an out-of-bounds write in the VMXNET3 virtual network adapter of Workstation and Fusion. It requires local admin rights on a VM that uses that adapter.

A fourth flaw, **CVE-2026-149568**, is an out-of-bounds write in Workstation, Fusion and Remote Console that can be triggered by persuading a user to open a specially crafted link. Its score was corrected from 9.3 to 8.8.

## Other fixes

**CVE-2026-149559** (CVSS 8.1) is a "reparse point abuse" in the HGFS shared folders feature of Workstation for Windows. A user without admin rights on a VM with a writable shared folder can read, write, create or delete files on the host outside that folder. **CVE-2026-149565** (CVSS 8.8) is a command injection in vCenter's SMB backup workflow that requires write access to the file-based backup repository.

The Register also highlights a separate advisory for **CVE-2026-126533**, rated 9.9, in Kubernetes' kube-controller-manager and the k8s.io/client-go library. It affects VMware products that ship Kubernetes, including vSphere Supervisor, vSphere Kubernetes, Data Services Manager, Cloud Foundation and Telco Cloud Platform. The Kubernetes project recommends upgrading to patched versions and client-go v0.37.4.

## Fixed versions and workarounds

Fixes are available for ESX 8.0 (ESXi80U3m-25926933), VMware Cloud Foundation and vSphere Foundation 9.1 (ESXi-9.1.2.0-25946735) and 9.0 (ESXi-9.0.2.0200-25953133), and VCF 5.x (5.2.5). Workstation and Fusion 26H1 are fixed in 26H2, Remote Console in 13.1.2 and vCenter 8.0 in 8.0 U3n. vCenter for VCF 9.1 is fixed in 9.1.2.0100, while the patch for VCF 9.0 vCenter is still pending.

Admins who cannot patch ESX right away can disable 3D graphics to reduce exposure to CVE-2026-149556. Broadcom warns that "the change requires a guest operating system reboot for every virtual machine that has 3D graphics enabled." For the vCenter bug, Broadcom advises limiting write access to the backup repository to the vCenter backup account and the admins who manage it. VMware itself called the pre-holiday timing of the advisory "not optimal," according to The Register.

## Why it matters for your business

VM escape flaws break the basic promise of virtualisation, that one workload cannot reach the host or its neighbours. In a shared ESX environment, an attacker who controls one guest could use CVE-2026-149556 to reach every VM on that host. The bar is high, since local admin access in a guest is needed, but that is exactly what ransomware groups often obtain first. Organisations should patch ESX and vCenter before the holidays where possible, check which VMs have 3D graphics enabled, and on developer laptops update Workstation and Fusion and turn off unused shared folders.

Source: [The Hacker News](https://thehackernews.com/2026/12/four-critical-vmware-flaws-could-enable.html), [The Register](https://www.theregister.com/virtualization/2026/12/18/three-critical-vmware-vulns-allow-attackers-to-execute-code-on-the-host/5317592)

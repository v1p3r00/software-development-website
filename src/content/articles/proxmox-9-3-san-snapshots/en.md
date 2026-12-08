---
title: "Proxmox VE 9.3 supports snapshots for VMs on SAN storage"
description: "Snapshots now work on shared LVM over iSCSI and Fibre Channel."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, open-source]
date: 2026-11-26 08:45
---

Proxmox Server Solutions has released Proxmox Virtual Environment 9.3, which makes snapshots of virtual machines on SAN storage ready for production use. Anamarija Pogorelec covered the release for Help Net Security on 26 November 2026.

## The base

Proxmox VE 9.3 is built on Debian 13.8 and uses Linux kernel 7.0 by default, with kernel 7.3 available as an opt-in. Existing installations can upgrade through APT, and a full ISO image is available for new installs on bare metal.

## Snapshots on shared SAN storage

The headline feature is snapshot support on shared LVM storage over iSCSI and Fibre Channel SANs, now declared ready for production. Snapshots work as volume chains on thick-provisioned LVM. Administrators turn them on in the advanced storage settings with the option "Allow Snapshots as Volume-Chain". For companies that keep VM disks on an existing SAN, this has been one of the main gaps compared with VMware, and many of them have been looking at Proxmox since VMware's licensing changes under Broadcom.

## Easier SAN setup

A new guided workflow sets up multipath connections across all cluster nodes for iSCSI, Fibre Channel and NVMe over Fabrics. A new Datacenter > SAN view shows the state of each LUN path in real time, so a failed path is visible at a glance.

## Other changes

Guests now keep the same identity after they get a new VMID or are restored to another cluster, which helps backup and management tools track them. The web interface adds a colour-coded, filterable system log, an API access log and an APT history. Simple SDN zones can use a dedicated VRF with custom static routes, and WireGuard fabrics report the status of interfaces and peers.

On the storage side, Ceph Tentacle 20.2 is the stable version. Ceph Umbrella 21.2 is available as a technology preview, with a hardened default CephX cipher and online rotation of daemon keys.

## Availability

Proxmox VE is open source and free to use. The company sells optional subscriptions for access to the enterprise repository and support.

Also reported by [Proxmox](https://www.proxmox.com/).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/11/26/proxmox-9-3-adds-production-snapshots-for-san-backed-vms/), 26 November 2026

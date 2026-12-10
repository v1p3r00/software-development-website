---
title: "TrueNAS 27 arrives with Linux 6.18 LTS, OpenZFS 2.4 and built-in S3 object storage"
description: "The NAS operating system's first annual release adds native S3 buckets, RAIDZ special vdevs and early access MCP support for AI agents."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, storage]
date: 2026-12-10 07:16
---

TrueNAS 27, the latest version of the Linux-based network attached storage operating system, was released as stable on 8 December. It moves to the Linux 6.18 LTS kernel and OpenZFS 2.4 and adds a native S3-compatible object storage service, changes to how flash and disk can be combined in a pool, and an early access interface for AI agents. Phoronix covered the launch the same day, and the full details are in the TrueNAS announcement.

## A new numbering and an annual cycle

TrueNAS calls version 27 the first release on an annual cadence. The software was tested as TrueNAS 26 during development and renamed at the RC.1 stage. The supported upgrade path is from TrueNAS 25.10, after installing its latest maintenance release. The pool feature upgrade that unlocks the new ZFS capabilities cannot be undone, so it should not be applied until administrators are sure they will not roll back.

The kernel upgrade brings drivers for Broadcom tri-mode HBAs, PCIe Gen5 switching and newer NVIDIA GPUs. OpenZFS 2.4 makes deduplicated writes up to 25 percent faster, speeds up encryption on newer CPUs, adds default user, group and project quotas and lets scrubs be limited to a time window.

## Object storage, flash tiering and AI agents

The biggest new feature is TrueNAS Object Storage, which the company describes as "a native, S3-compatible object storage service built into TrueNAS 27." Each bucket is a ZFS dataset, so snapshots, quotas, replication, encryption and checksums apply to objects as they do to files. Multipart uploads, object tagging and bucket and object ACLs are supported. Snapshot-backed versioning is available in every edition without capacity limits. Object Versioning and Object Lock need the Connect Plus tier or higher, and S3 auditing is reserved for Enterprise.

Fusion Pools 2.0 now allows RAIDZ1 and RAIDZ2 special vdevs, and more than one per pool. A special vdev can also take synchronous writes when there is no separate log device. Enterprise customers get Live Dataset Tiering, which moves chosen datasets between flash and disk in the background. TrueNAS warns that losing a special vdev means losing the pool and that RAIDZ special vdev layouts are permanent.

The new MCP feature, in early access, lets an AI agent search, browse, read, download and create files over the Model Context Protocol. It acts as the signed-in user and cannot delete, rename, move or overwrite files. TrueNAS includes no language model of its own, so how data is handled depends on the agent and model the customer connects.

Other additions include TrueSearch, which indexes file names and metadata and lets macOS Finder search shares through Spotlight, WebShare for browser and mobile access, full support for LXC containers, a Proxmox VE storage plugin, an OpenStack Cinder driver and a Terraform provider. On Enterprise high availability systems, transparent SMB failover keeps open-file state on the standby controller so clients reconnect without signing in again. The company is clear that this is not SMB3 Continuous Availability and not suitable for Hyper-V over SMB.

## Why it matters for your business

For a small office running the free Community Edition, most of the core improvements come at no cost. Object storage on the same box means backup software, developer tools and applications that expect S3 can point at a local NAS instead of a cloud bucket, with ZFS snapshots underneath. RAIDZ special vdevs make it more practical to speed up a disk pool with flash without buying many SSDs for mirrors. Several features, including TrueSearch, WebShare, Object Lock and versioning, depend on paid Connect tiers, so it is worth checking the edition table before planning around them. The MCP interface is early access and reads files as the signed-in user, so access rights and the choice of external AI model deserve attention before anyone connects an agent to company data.

Source: [Phoronix](https://www.phoronix.com/news/TrueNAS-27-Released), [TrueNAS blog](https://www.truenas.com/blog/truenas-27-make-your-storage-do-more/), [StorageReview](https://www.storagereview.com/news/truenas-27-rc1-native-s3-truesearch-openzfs-2-4)

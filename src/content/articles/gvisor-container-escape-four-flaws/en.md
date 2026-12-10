---
title: "Researchers chain four gVisor bugs to escape the sandbox and gain root on the host"
description: "A malicious container image could reach host root in gVisor's default setup. Fixes are in release-20261130.0, but one earlier patch was bypassed and is still under review."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servers in a rack"
coverCredit: "Photo: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-news, security, cloud]
date: 2026-12-10 07:27
---

Security researchers have shown how a malicious container image could break out of gVisor, the open source sandbox Google uses to isolate untrusted workloads, and run code as root on the host machine. The chain uses four separate bugs and works in gVisor's default configuration. Xint, a vulnerability discovery platform, published the details on Tuesday, 8 December. Fixes shipped last week in gVisor release-20261130.0.

The bugs were found and reported by Taisic Yun, a researcher at Theori, using Xint, which The Hacker News describes as AI-powered. According to Xint, the attack starts from an attacker-controlled OCI image and needs no special flags or extra configuration. The image could "read and write the host root block device and execute code as UID 0 on the host," the write-up says.

## How the chain works

gVisor sits between a container and the host kernel and handles system calls itself, so that a compromised container should not be able to touch the host directly. Three of the four bugs are in systrap, the default component gVisor uses to intercept system calls. The fourth is in DirectFS, a default feature that lets the sandbox access host files directly for speed.

Xint lists the steps as follows:

- **Bug 1:** when setting up a helper thread failed, a writable memory mapping stayed behind in a host child process. The attacker could overwrite that region after it was reused for system call requests.
- **Bug 2:** the return value of `clone()` was not checked, so the attacker could register a process they had prepared as a legitimate helper.
- **Bug 3:** two objects could end up owning the same seccomp notification handle. After the handle was closed and reused, a DirectFS handle pointed to a directory containing the host's block device nodes.
- **Bug 4:** DirectFS opened a file for writing before checking its type, so a writable handle to a block device briefly existed. The attacker mapped it into memory, which kept it usable after the handle closed.

With write access to the host's root disk, the attacker could change a file the host later executes and so gain root. In the researchers' test, the chain gave read and write access to the root disk. No attacks using these bugs have been reported, and no CVE identifiers had been published when The Hacker News wrote its report.

## Timeline and versions

According to Xint, the team found the bugs and the full chain on 24 October and reported them to the gVisor team on 3 November. The DirectFS fix landed in release-20261116.0 on 17 November. The three systrap fixes were merged on 30 November and released on 2 December in release-20261130.0, which blocks the chain.

Affected builds run from release-20261019.0 to release-20261109.0. The Hacker News notes that the whole installation needs updating: the runsc binary, its containerd shim and the sidecar binaries. Under the project's policy, a pinned release date gets backported fixes for sandbox boundary issues, but pinning an exact build means it will not receive them.

There is an open thread. The researchers found a way around the DirectFS patch and filed a second report on 2 December, the day the fixed release shipped. Xint says it is under vendor review. A similar DirectFS issue had earlier been reported by other researchers, and Xint's report of it was marked a duplicate.

Xint's conclusion is that "even a hardened container sandbox can still be vulnerable to a container escape."

## Why it matters for your business

gVisor is used where companies run code they do not fully trust, such as customer workloads, CI jobs or AI agents that execute generated code. Google's GKE Sandbox uses it, and so does the first generation of Cloud Run execution environments. The Hacker News could not establish whether those services ran affected builds, and no Google Cloud security bulletin had mentioned the research at the time of its report.

If you run gVisor yourself, check which release is deployed on every node and move to release-20261130.0 or later, including the shim and sidecar binaries. Review whether you pin exact builds, because that blocks backported security fixes. Since the DirectFS bypass is still being reviewed, it is also worth limiting who can deploy container images into sandboxed clusters, and treating the sandbox as one layer of defence alongside node isolation and monitoring.

Source: [The Hacker News](https://thehackernews.com/2026/12/researchers-chain-four-gvisor-flaws-to.html), [Xint](https://xint.io/blog/4-vulnerabilities-that-enabled-a-gvisor-escape), [gVisor releases](https://github.com/gvisor/gvisor/releases)

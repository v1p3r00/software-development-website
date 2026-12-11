---
title: "Azure Linux 4.0 is generally available on a Fedora-based stack, while Azure Linux 3.0 update patches at least 247 CVEs"
description: "Microsoft's cloud distribution moves to Linux 6.18 LTS, OpenSSL 3.5 and DNF5 in version 4, and the 3.0.20261207 maintenance release ships a large batch of fixes."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, microsoft]
date: 2026-12-11 07:08
image: /articles/azure-linux-4-generally-available/share.jpg
---

Microsoft has two pieces of news for Azure Linux, its in-house Linux distribution for cloud workloads. Azure Linux 4.0 reached general availability on 17 November with little public attention, and on 9 December the company published Azure Linux 3.0.20261207, a maintenance release for the previous generation that Phoronix counts as fixing at least 247 CVEs. Phoronix reported both on Thursday, 10 December.

Azure Linux started as an internal distribution, known earlier as CBL-Mariner, and already powers parts of Microsoft's own infrastructure and Azure Kubernetes Service. Version 4 is the first release Microsoft positions as a general-purpose server operating system for customer virtual machines.

## What changes in Azure Linux 4

The biggest change is under the hood. Azure Linux 4 moves to a "Fedora-based stack," according to Microsoft's announcement on its Tech Community blog. It uses the Linux 6.18 LTS kernel, which Microsoft says brings new hardware drivers, improved Hyper-V integration and support for GPUs and AI accelerators.

The package base is current. OpenSSL 3.5 adds post-quantum cryptography and better QUIC support. Package management switches to DNF5, which Microsoft says resolves dependencies faster and uses less memory. The release also includes systemd 258, glibc 2.42, RPM 6.0 and Python 3.14 with its JIT compiler. SELinux is enabled by default, drivers are signed, and there is optional integration with Microsoft Defender, Azure Monitor and Trusted Launch. Containerd and Podman are supported, and developers can also run it under WSL.

"Azure Linux 4 is now ready for production on Azure Virtual Machines and Virtual Machine Scale Sets," the announcement says. It is listed in the Azure Marketplace, container images in Core, Runtime and Distroless variants are on Microsoft Artifact Registry, and Microsoft states that there is no additional OS licensing fee. Security vendors including Palo Alto Networks, Aqua Security, Qualys, Upwind and Wiz, as well as NVIDIA, are named as partners. Microsoft is also clear about the scope: "Azure Linux is not designed for desktop use or GUI applications."

The announcement does not state a support lifecycle and gives no migration guidance from version 3.

## The 3.0.20261207 update

Azure Linux 3.0 remains in service and gets monthly maintenance releases. The new one carries the tag 3.0.20261207-3.0 on GitHub. Phoronix describes it as having "nothing really exciting on the feature side but a lot of fixes," spanning the stack from the kernel to X.Org components.

The standard kernel stays on the Linux 6.6 LTS series, now at version 6.6.163.2, while the optional hardware enablement kernel moves to 6.18.66.1. Among the updated packages listed in the release notes are PostgreSQL 16.16, MariaDB 10.11.20, Valkey 8.0.13, Node.js 24.23.0, PHP 8.3.37, Ruby 3.3.14, nginx 1.30.8, containerd 2.3.8, runc 1.4.4, etcd 3.5.36, ClamAV 1.5.5, GnuTLS 3.8.14 and the NVIDIA container toolkit 1.20.1. The PostgreSQL update alone covers dozens of CVE identifiers.

Phoronix's own article was not fully consistent about version numbers. One paragraph refers to "Azure Linux 7.0" reaching general availability in November, which is clearly a typo for 4.0, as the rest of the text and Microsoft's announcement show.

## Why it matters for your business

If you run workloads on Azure, Azure Linux 4 is now a supported, licence-free alternative to commercial distributions for virtual machines, with a modern kernel and post-quantum-ready OpenSSL. The switch to a Fedora base means package names and tooling will feel familiar to Red Hat and Fedora administrators, but it also means testing before any move from version 3. Teams staying on 3.0 should apply the December update promptly, since it closes a large number of known vulnerabilities in widely exposed services such as nginx, PostgreSQL and container runtimes.

Source: [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/linuxandopensourceblog/azure-linux-4-is-generally-available/4573381), [GitHub release notes](https://github.com/microsoft/azurelinux/releases/tag/3.0.20261207-3.0), [Phoronix](https://www.phoronix.com/news/Azure-Linux-3.0.20261207)

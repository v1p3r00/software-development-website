---
title: "Canonical releases Minimal Ubuntu Pro images for public clouds"
description: "They contain only the packages needed to boot and connect."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, cloud, security]
date: 2026-01-13 14:15
---

Canonical has launched Minimal Ubuntu Pro, a set of slimmed-down Ubuntu images for public clouds that combine a small software footprint with the extended security maintenance of Ubuntu Pro. Help Net Security reported the launch on 13 January 2026.

## Fewer packages from the start

The images start with only the packages needed to boot, connect to the network and support common cloud use cases. The default set is limited to core system components and cloud-related functionality. Canonical presents them as a starting point for companies that build their own base images in automated pipelines.

"Every unnecessary package is a potential risk," said Carlos Bravo, public cloud director at Canonical. "Fewer packages mean fewer CVEs to track, fewer patches to apply, and less overall maintenance."

## Ubuntu Pro coverage

The images are based on Ubuntu Pro, Canonical's commercial offering. They include extended CVE patching for the main Ubuntu archive and for additional packages. Updates follow Canonical's standard release process and lifecycle timelines and are supported for the full Ubuntu Pro lifecycle.

## Where to get it

Minimal Ubuntu Pro is available in the marketplaces of Amazon Web Services, Microsoft Azure and Google Cloud. On Azure it is offered for Ubuntu 24.04 LTS. Customers deploy the images with the same workflows they use for other Ubuntu images, and the Ubuntu Pro subscription is billed through the cloud provider.

Help Net Security did not report prices or figures on how much smaller the images are than standard Ubuntu cloud images.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/01/13/canonical-minimal-ubuntu-pro/), 13 January 2026

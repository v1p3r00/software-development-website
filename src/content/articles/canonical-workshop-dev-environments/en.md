---
title: "Canonical releases Workshop for reproducible dev environments"
description: "The open-source tool builds sandboxes from YAML and ships SDKs for Ollama, CUDA and ROCm."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, dev, devops]
date: 2026-05-27 17:15
---

Canonical has released Workshop, an open source tool that creates reproducible, sandboxed development environments with a single command. OMG! Ubuntu reported on the launch on 27 May 2026. The tool targets developers who want the same setup on every machine and, increasingly, a safe place to run AI coding agents.

## How it works

A Workshop environment is described in a plain text YAML file that lives in the project and can be version-controlled together with the code. Anyone who checks out the project can rebuild the same environment from that file in a few commands.

Environments are assembled from SDKs, packages that install languages, frameworks and tools. Most come from the SDK Store, which uses versioned channels similar to the Snap Store. Developers can also write their own SDKs and either publish them in the store or keep them in a project's `.workshop/` folder. At launch, the store offers SDKs for Ollama, OpenCode, NVIDIA CUDA and AMD ROCm.

## Containers with strict permissions

Under the hood, Workshop uses unprivileged LXD system containers. They are isolated from the host at the process, filesystem and network level, but share the host's kernel, which keeps them lighter than full virtual machines. Access to host resources such as the GPU or the SSH agent is controlled by an interface system modelled on snapd, the service behind Snap packages. Each resource has to be granted explicitly.

Workshop requires LXD 6.8 or later and is installed as a snap from the Snap Store. The code is on GitHub, and documentation is on Ubuntu's documentation site.

## Built with AI agents in mind

The strict sandbox is central to how Canonical presents the tool. AI coding agents can run commands, install packages and edit files on their own, so developers increasingly want to limit what they can reach. Dmitry Lyfar, an engineering manager at Canonical, put it this way: "Ease of use for developers shouldn't mean ease of access for AI agents." Lyfar added: "Non-privileged defaults effectively constrain workload capabilities."

## How it compares

OMG! Ubuntu notes that Workshop overlaps with existing tools such as Dev Containers, Nix shells and Docker Compose, which also define development environments in files. Its difference is a stricter approach to isolation and the explicit permission model.

Also reported by: [Canonical Workshop on GitHub](https://github.com/canonical/workshop)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/canonical-workshop-dev-environments), 27 May 2026

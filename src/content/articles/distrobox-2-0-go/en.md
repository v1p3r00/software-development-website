---
title: "Distrobox 2.0 replaces its shell scripts with a single Go program"
description: "The tool that runs any Linux distribution inside your terminal has been rewritten in Go. Existing commands, manifests and v1 containers should keep working."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, open-source]
date: 2026-12-26 07:23
image: /articles/distrobox-2-0-go/share.jpg
---

Distrobox 2.0.0 was released on December 25. The open-source tool lets you use any Linux distribution inside your terminal, whatever system the computer itself runs. The new version is a complete rewrite: the earlier releases were POSIX shell scripts, while 2.0 is a single program written in Go.

The project says the rewrite went through five release candidates and months of testing against the shell version before it was declared stable.

## What Distrobox does

Distrobox is a thin layer on top of container managers such as Podman and Docker. You can keep one distribution on your laptop and open a terminal with another one when you need a package or a tool that your own system does not offer.

That basic role has not changed. The program still relies on an existing container manager, and it detects automatically whether Podman, Docker or podman-launcher is installed.

## Old scripts should keep working

The release notes say that the command-line arguments, manifest files and configuration files "work exactly as before". The old separate commands, such as `distrobox-create` and `distrobox-enter`, are still there. They now lead to subcommands of the same program, for example `distrobox create` and `distrobox enter`.

Containers made with version 1 also continue to run. If you want to move them to the new layout, there are two commands:

- `distrobox migrate <name>` converts one container
- `distrobox migrate --all` converts all of them

## What is new

- Better integration of NVIDIA graphics cards and AMD's ROCm computing platform
- New `stop` and `ephemeral` commands
- Command completion for bash and zsh
- Support for Azure Linux 4.0 as a guest system
- Automated end-to-end tests across distributions and container managers, including runs with NVIDIA graphics cards in virtual machines

There are small changes in behavior too. The `create` command with `--dry-run` no longer downloads images, and the list of containers is now in alphabetical order. The `bazzite-arch` image has been renamed to `steambox`.

Developers can also use parts of Distrobox as a Go library, because the commands and the container manager layer are available as packages.

## Who made it

More than 200 people have contributed to Distrobox over the years, and 18 new contributors joined during the rewrite. The release notes thank three developers by their GitHub names for the work on the Go version: dottorblaster, fabriziosestito and balanza.

Neither the release notes nor Phoronix give speed measurements, so it is not known whether the Go version starts containers faster than the scripts did.

## Why it matters for your business

Teams use tools like this to give every developer the same environment, even if their computers run different systems. A single program with automated tests is easier to maintain than a collection of shell scripts, and the promise of compatibility lowers the cost of upgrading.

Still, try the new version on one machine first. Run your existing manifest files and scripts, check that the containers with graphics card access work, and only then migrate the rest. Back up any data that exists only inside a container before you convert it.

Sources: [Distrobox 2.0.0 release notes](https://github.com/89luca89/distrobox/releases/tag/2.0.0), [Phoronix](https://www.phoronix.com/news/Distrobox-2.0-Released)

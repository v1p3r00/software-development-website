---
title: "Git 2.98 released with faster pushes and a squash command, two steps before Git 3.0"
description: "The version number jumps from 2.56 to 2.98 to signal that Git 3.0 is close. The release brings 707 commits from 161 contributors."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, open-source, programming]
date: 2026-12-23 07:24
image: /articles/git-2-98-released/share.jpg
---

Git 2.98 was released on December 21 as the next feature version of the version control system after Git 2.56. The large jump in the number is deliberate and signals that Git 3.0 is approaching. According to the GitHub blog, the release contains 707 non-merge commits from 161 contributors.

## The road to Git 3.0

Git 2.99 comes next as another regular feature release. After that, the same set of bug fixes will be published in two forms. Git 3.0.0 will contain the fixes plus new default settings, while Git 2.99.1 will contain the fixes without them. Those who are not ready for the new defaults can stay on 2.99 for a while.

The main changes planned for 3.0 are:

- SHA-256 as the default object format for new repositories
- reftable as the default way of storing references in new repositories
- Rust as a requirement for building Git from source
- "main" instead of "master" as the default branch name, as Phoronix notes

There is no fixed date. The GitHub blog says the timing "isn't set in stone".

## Folding commits with one command

The experimental `git history` command gains a `squash` subcommand. It combines a range of commits into one and replays the later commits on top. For example, `git history squash HEAD~3..HEAD~1` merges two commits, keeps the author of the older one and the content of the newer one.

It has limits. It cannot replay merges yet, and it aborts when there is a conflict, whereas an interactive rebase stops and lets you resolve it. The `--dry-run` option shows in advance which references would change.

## Faster pushes in large repositories

When Git receives new commits, it checks that no objects are missing. A new setting, `transfer.connectivityCheck`, lets it look only at the parts that changed. The full check remains the default, so the faster mode has to be switched on.

In a synthetic test with 200,000 files, a push that changed one file took 19 to 20 milliseconds with the new method, compared with 68 to 72 milliseconds before. GitHub already uses the automatic mode internally. It reports that processor time for this check fell by 68 to 98 percent in eleven large repositories. For big batches of commits, the new method can be slower.

## Smaller changes you may notice

- `git blame` now reads the `.git-blame-ignore-revs` file automatically, so commits that only reformat code can be skipped without extra options.
- `git status` suggests `git merge --continue` during a conflicted merge.
- The expiry times for the reflog, swapped by mistake since Git 2.50, are correct again: 90 days for reachable entries and 30 days for unreachable ones.
- A bug in reftable storage is fixed. After a crash it could leave Git seeing no references, and a cleanup could then delete every object.

## What it means for you

An ordinary project can move to 2.98 without special preparation. The time before 3.0 is best used for testing. Create a repository with SHA-256 and reftable and see whether your build server, editor and scripts can handle it. If you compile Git yourself, check that a Rust toolchain is available. If you work in a very large repository, try `git config transfer.connectivityCheck auto` and measure the difference.

Sources: [Phoronix](https://www.phoronix.com/news/Git-2.98-Released), [GitHub Blog](https://blog.github.com/open-source/git/highlights-from-git-2-98/)

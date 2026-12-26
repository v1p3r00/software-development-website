---
title: "Rust 1.101 lets developers choose size or speed for each function"
description: "The new stable version can also remove private file paths from finished programs, and Cargo now uses the installed git command for git dependencies."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-news, programming, rust]
date: 2026-12-26 07:31
image: /articles/rust-1-101-released/share.jpg
---

The Rust team released version 1.101.0 of the programming language on December 24. The main addition is control over optimization for individual functions. Cargo, Rust's build tool and package manager, also gets several new settings, including one that keeps private folder names out of finished programs.

## Optimization for each function

Until now, optimization was usually chosen for a whole program or package. In 1.101 a developer can mark a single function with one of three attributes:

- `#[optimize(size)]` asks for smaller code
- `#[optimize(speed)]` asks for faster code
- `#[optimize(none)]` asks the compiler not to optimize the function

This is useful when most of a program should stay small, for example on a device with little memory, but one calculation has to be fast. The attributes only affect optimized builds. The Rust team says they are hints and not guarantees, so the result has to be measured.

## File paths can stay private

Compiled programs can contain full file paths from the computer they were built on. These may reveal a user name or a project folder. They also mean that the same source code produces different files on two computers.

The new `trim-paths` setting in Cargo removes these absolute paths from the output. It is set for each build profile, for example `trim-paths = "object"` under `[profile.release]`. According to the announcement it helps both privacy and reproducible builds, where anyone can check that a program really came from the published source code.

## Other changes in Cargo

The new `build.profile` setting chooses the default profile for most build commands, and `install.profile` does the same for `cargo install`.

Cargo also changes how it downloads dependencies from git repositories. By default it now uses the `git` program installed on the computer and falls back to its built-in support if needed. If this causes trouble, `net.git-fetch-with-cli=false` restores the earlier behavior.

## Additions to the standard library

The new `SyncView<T>` type helps when data has to be shared between threads but its type does not normally allow that. It permits access only where the compiler can prove that nobody else is using the data, so no lock is needed while the program runs.

Several smaller functions are now stable, including `Vec::try_remove`, `String::into_chars` and `split_once` for slices. On Windows there is a new option for handling inherited handles when starting another program.

## How to update

If you installed Rust with rustup, one command is enough:

`rustup update stable`

## Why it matters for your business

If your company ships software written in Rust, look at `trim-paths` first. It is a small setting that can stop internal user names and folder names from reaching customers.

Test the change in git downloads on your build servers. Minimal container images may not contain the `git` program, and login settings may behave differently from before. Use the optimization attributes only where a measurement shows a problem, and measure again afterwards.

Sources: [Rust Blog](https://blog.rust-lang.org/2026/12/24/Rust-1.101.0/), [Phoronix](https://www.phoronix.com/news/Rust-1.101)

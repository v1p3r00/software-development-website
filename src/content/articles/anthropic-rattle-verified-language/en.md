---
title: "Anthropic releases Rattle, a Rust-like language that proves code correct down to x86 machine code"
description: "Rattle builds formal proofs into compilation and targets AI-written software. Anthropic calls it an unaudited research preview that it will not maintain."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-news, programming, ai]
date: 2026-12-21 07:42
image: /articles/anthropic-rattle-verified-language/share.jpg
---

Anthropic has published Rattle, a programming language that looks like Rust and builds formal verification into the build process, The New Stack reported on 19 December. The code is on GitHub under the Apache 2.0 licence. Anthropic describes it as a research preview, "Not maintained and not accepting contributions", and warns against using it in production.

## How Rattle works

According to the project README, Rattle is a dependently typed language for "end-to-end verified" general purpose programs, with proofs that reach the bytes of the executable on the target processor. Functions carry requires and ensures contracts written in AnTT, a dependent type theory and proof assistant that Anthropic ships in the same repository.

The compiler gives Rattle formal semantics on its intermediate representation, called MIR. Contracts turn into proof obligations over MIR. Verified backends then lower MIR to an x86 Linux executable, and each backend must preserve the meaning of the program. If a proof fails, the build stops, unless the developer disables verification through Bazel or with an unproved flag.

The design assumes that language models will write much of the code and the proofs. The release includes two Agent Skills, rattle and antt, meant to help an AI agent generate implementations together with their proofs, The New Stack wrote. One practical gain is speed: a caller that has proved its index is valid lets a vector accessor skip runtime bounds checks.

## A verified zlib and other numbers

The main demonstration is a verified zlib. Three implementations meet the same specification of roughly 500 lines, and one of them uses inline AVX-512 assembly that is also proved. Developers can swap implementations through Bazel without touching the proofs that depend on them. In preliminary benchmarks on an AMD EPYC 9R45 with 42 held-out files, the verified zlib decompressed whole files about 1.5 times as fast as libdeflate. The New Stack notes that missing streaming and preset dictionary support limits that comparison.

Anthropic's stated goals include debug builds 10 times faster than Rust and incremental builds under 100 milliseconds from edit to binary. The README presents these as aims, not measured results. It also claims a ray tracer competitive with industry tools on scenes with millions of shapes, again as a preliminary result.

Rattle builds on Anthropic research published in October, in which Claude, working with Theorem, established assembly level security properties across more than 100 open source libraries.

## Known limits

Anthropic lists several gaps. The frontend that turns Rattle source into MIR is trusted, not verified, because the surface language has no defined semantics yet, so it could silently miscompile a program. Proofs end at a model of x86 and Linux that is tested against real hardware but not proved. Stale AnTT caches have in the past let false statements pass, though Anthropic reports no known cases under Bazel. Only single x86-64 Linux userspace processes without glibc are supported, and proofs cannot rule out resource exhaustion or timing side channels. The README says Rattle "is not security audited".

The New Stack also raises a process risk. In repositories where agents merge pull requests, weakening a contract could become an easy alternative to fixing a bug. The publication notes that its owner, Insight Partners, is an investor in Anthropic.

## Why it matters for your business

Rattle is not a tool to adopt today. It is a clear signal of where AI coding is heading: if machines write more code, teams will want machine checked guarantees, not only tests. Companies that build security sensitive or safety critical software should watch formal verification work like this, because it may shape how AI generated code is reviewed and accepted in the next few years.

Source: [The New Stack](https://thenewstack.io/anthropic-rattle-verified-language/), [GitHub: anthropics/rattle](https://github.com/anthropics/rattle)

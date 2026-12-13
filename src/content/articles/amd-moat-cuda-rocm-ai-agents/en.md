---
title: "AMD's MOAT uses AI agents to port 127 CUDA projects to ROCm"
description: "AMD's open-source MOAT project drives Claude Code or Codex agents to port CUDA programs to HIP. It has opened 119 upstream pull requests, with 38 merged."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Graphics processor chip on a video card"
coverCredit: "Photo: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-news, hardware, ai, rocm]
date: 2026-12-13 07:34
image: /articles/amd-moat-cuda-rocm-ai-agents/share.jpg
---
AMD has detailed MOAT, short for Migration Orchestration via Automated Translation, a project that uses AI coding agents to port open-source NVIDIA CUDA programs to its own ROCm and HIP compute stack for Radeon and Instinct GPUs. The figures, published on the AMD ROCm blog and covered by Phoronix on Friday, show 127 completed ports and 119 pull requests opened against upstream projects as of 30 November.

Of those pull requests, 38 have been merged or landed, 77 are still open and 4 were closed. Phoronix reports that the MOAT code is open source under the MIT license, and it is hosted in the AMD-Ecosystem organisation on GitHub.

## How the agents work

The project started at the end of May 2026. According to the ROCm blog post, each project goes through five agent roles: intake, planner, porter, reviewer and validator. The tooling drives off-the-shelf coding agents, "Claude Code or Codex", rather than a custom model.

Intake checks a project's license and whether a port is viable. A person still creates the fork. The planner then picks a strategy: a compatibility header for pure CMake projects, PyTorch's hipify step for PyTorch extensions, or custom work for everything else.

The validator runs each project's own test suite on real AMD GPUs. A port only counts as done after passing three gates: wave64, wave32 and Windows. The blog puts the principle bluntly: "A compile is not evidence." Before a person sees a port, it is also compiled with NVIDIA's nvcc so that existing CUDA users keep a working build.

People stay in control of what goes upstream. A person approves every pull request, there is a limit of one pull request per project, and maintainers can opt out, which the tooling enforces.

## The numbers

AMD screened 587 candidate repositories and forked 179 of them. Of the 127 finished ports, 105 pass on both wavefront widths and on Windows.

The agents used about 111 million tokens. Validation took about 48 million, porting about 32 million, review about 12 million and planning about 7 million. AMD treats these as lower bounds, because some early ports have no token records. The agents ran 6,257 build commands, of which 1,992 failed, and 6,411 test commands, of which 1,760 errored.

The work also surfaced problems elsewhere: at least 70 latent bugs in the ported projects, 45 issues filed against ROCm and AMD libraries, and 8 bugs in the LLVM compiler.

Projects that now support AMD hardware include COLMAP, whose GPU SIFT port has landed, the ALIEN simulator, whose nightly Windows installer now ships an AMD build, the k2 library, whose maintainers added ROCm wheels and CI, and TornadoVM, which merged a native HIP backend. IBM's aihwkit points users to the AMD fork, and PyTorch3D added a ROCm CI job.

AMD notes that the blog post itself was drafted by an AI agent and then reviewed by its author, and that project discovery is "far from exhaustive".

## Why it matters for your business

CUDA lock-in is one of the main reasons companies stay on NVIDIA hardware. MOAT does not remove it, but it lowers the cost of trying AMD GPUs for specific open-source workloads.

- Check whether the libraries you depend on already have a `moat-port` branch in the AMD-Ecosystem GitHub organisation.
- If a key dependency is missing, you can file a port request through the MOAT repository.
- AMD publishes the porting knowledge as an agent skill, installable with `npx skills add amd/skills --skill moat-cuda-to-rocm`, which internal teams could test on their own CUDA code.
- Treat any port like new code: run your own tests on the hardware you plan to buy before committing.

Source: [Phoronix](https://www.phoronix.com/news/AMD-MOAT-AI-Porting-CUDA-Code), [AMD ROCm Blogs](https://rocm.blogs.amd.com/software-tools-optimization/moat-agent-ports/README.html)

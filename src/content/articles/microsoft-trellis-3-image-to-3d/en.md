---
title: "Microsoft shows TRELLIS.3, a model that turns images into detailed 3D shapes"
description: "The research model can create, edit and extend 3D objects. The code is public under the MIT licence, but the trained weights are still waiting for approval."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Engineer working on a 3D model at a computer"
coverCredit: "Photo: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-news, creative-tools, 3d-graphics]
date: 2027-01-02 07:23
image: /articles/microsoft-trellis-3-image-to-3d/share.jpg
---

Microsoft Research has introduced TRELLIS.3, an AI model that creates 3D shapes from images or text and can also edit and extend existing ones. The paper appeared on arXiv on December 30, 2026, and the code is on GitHub. You cannot simply download and run it yet, because the trained model weights have not been released.

Researchers from Tsinghua University and the University of Science and Technology of China also worked on the project. The paper is titled "A Unified 3D Generation Model for the Agent Era."

## One model for several jobs

Many 3D generators take a picture and return a finished object in one step. If a detail is wrong, you usually have to generate everything again. TRELLIS.3 treats creation as a series of smaller steps and uses the same model for all of them:

- create a whole object
- change a selected area
- make a separate part
- refine detail
- extend a scene

The authors want a person or an AI agent to combine these steps as needed. An agent could, for example, generate the base of a statue, add a separate part and then refine only the face. This example is ours and illustrates the idea.

## What is inside

The model has 3.88 billion parameters. Many similar systems first compress a 3D shape into a hidden representation and then generate that. TRELLIS.3 skips this step and works directly with the surface in a grid of small cubes, called voxels.

To understand the input, it uses two existing models, Qwen3-VL and DINOv3. According to the code page, it accepts up to eight reference images, a text description, or both.

The project page shows 210 examples generated from single images at a resolution of 2048³, and one example at 4096³. The public code offers 512³, 1024³ and 2048³. The authors claim better image-to-3D quality than previous methods, including TRELLIS.2. So far that is their own comparison.

## What you can use today

The code is published under the MIT licence, which is among the most permissive. Three limits are important:

- **Weights are missing.** GitHub says their release is subject to approval. Without them the code has nothing to generate with.
- **Only shape generation is included.** The training code is still on the to-do list.
- **Some parts have their own licences.** The RMBG-2.0 model, used to remove the background, has open weights for non-commercial use only.

The project page adds that TRELLIS.3 "is purely a research project" and that the materials on the page are not meant for commercial use. The MIT licence on the code and this notice should therefore be read together.

## Hardware requirements

The instructions call for Linux, Python 3.12 and an NVIDIA graphics card that supports the BF16 number format. Neither the project page nor GitHub says how much graphics memory you need or how long one object takes. Anyone planning to buy a card for TRELLIS.3 should wait for these numbers.

## Why it matters for your business

For game studios, online shops and designers, the interesting part is local editing. A tool that changes only the selected part saves more time than one that always starts over. For now, though, TRELLIS.3 is something to follow and not something to build a service on.

Before you use any 3D generator for commercial work, check four things:

- the licence of the code, the weights and every helper model
- whether you have rights to the input image
- whether the mesh is clean enough for your game engine, online shop or printer
- whether you get only the shape or colours and materials too

For 3D printing, always check wall thickness and holes in the model in your slicer. A shape that looks good on screen may still be impossible to print.

Source: [Microsoft TRELLIS.3](https://microsoft.github.io/TRELLIS.3/), [GitHub](https://github.com/microsoft/TRELLIS.3), [arXiv](https://arxiv.org/abs/2612.49085)

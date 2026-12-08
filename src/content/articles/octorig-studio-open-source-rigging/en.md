---
title: "OctoRig Studio is a free toolkit for rigging characters in Blender"
description: "Antonio J. Bergoños released the open-source local tools for body and facial animation based on UniRig."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Engineer working on a 3D model at a computer"
coverCredit: "Photo: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-news, creative-tools, 3d-graphics, open-source]
date: 2026-12-06 06:45
---

Antonio J. Bergoños has released OctoRig Studio, a free, open-source set of local tools for rigging 3D characters and creating editable body and facial animation in Blender. BlenderNation covered the project on 7 December. It builds on UniRig, a research model that predicts skeletons and skin weights for 3D characters automatically.

## Rigging in reviewed steps

Rigging, the process of adding a skeleton to a 3D model and defining how the mesh moves with each bone, is one of the most tedious parts of character work. OctoRig Studio splits automatic rigging into stages. Users prepare a static GLB model, let UniRig predict a skeleton, review that skeleton, and only then infer the skin weights. Each job records file paths and hashes, and the skeleton has to be approved by its hash before skinning starts. That makes it clear which version of a skeleton the final rig is based on, and avoids silently mixing up files.

## Body and face

For body animation, OctoRig uses explicit bone mapping, editable poses and named, baked animation clips, and exports GLB and .blend files. Animations can be retargeted between compatible rigs, again with an explicit bone map.

For faces, users configure jaw landmarks and shape-key displacements, and the tools then create editable facial controls in Blender. The project also includes a command-line GLB inspector and a local viewer in the browser.

## Requirements and status

Everything runs locally. Automatic rigging needs a separate UniRig environment with CUDA and PyTorch, so in practice an Nvidia graphics card, and users download the model checkpoints themselves. The tools require Python 3.11 or newer, plus Blender for the authoring steps. Profiles and facial landmarks have to be set up for each model.

The developer is open about the project's early state. According to BlenderNation, the Blender tools have so far been tested only on synthetic rigs and still need artistic review on real characters. Anyone using it for production should expect to check and fix the results by hand.

The original code is released under the MIT licence, while selected Blender and animation modules use GPL-3.0-or-later, as Blender add-ons usually do. The source is on [GitHub](https://github.com/Octonove/octorig-studio), and there is a [project page](https://invokard.com/tools/octorig).

Source: [BlenderNation](https://www.blendernation.com/2026/12/07/octorig-studio-an-open-source-unirig-blender-toolkit-for-body-and-facial-character-animation/), 7 December 2026

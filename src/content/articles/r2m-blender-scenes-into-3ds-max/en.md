---
title: "R2M imports Blender scenes into 3ds Max"
description: "Panoptikon's plugin supports 3ds Max 2021 to 2027 and costs 9 euros a month or 99 euros perpetual."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Engineer working on a 3D model at a computer"
coverCredit: "Photo: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-news, creative-tools, 3d-graphics, apps]
date: 2026-12-04 08:15
---

Panoptikon's R2M, a scene importer for Autodesk 3ds Max, can now read Blender's .blend files directly. The tool started as a way to bring Rhino models into Max and now also lets artists move Blender scenes, including procedural geometry, into Max without manual export steps. Bela Beier reviewed the Blender support for Digital Production on 4 December 2026.

## What comes across

Meshes arrive in Max as Editable Poly or Editable Mesh, with normals and UVs. Curves and text are converted to meshes. Blender collections become nested layers in Max, and linked duplicates and collection instances can either stay as instances or be merged into one object. Cameras keep their framing, and sizes are converted to Max system units. Scripts embedded in the .blend file stay inactive.

Materials built on Blender's Principled BSDF with image textures are translated to V-Ray, Corona or Max's Physical material. Objects with several materials get a Multi/Sub-Object material, and packed images are saved to a textures folder next to the scene.

Lights are not transferred. As Digital Production puts it: "Lights stay behind, so allow time to relight the shot."

## Geometry Nodes and modifiers

In automatic mode, R2M uses a local Blender installation to evaluate the scene, so modifiers and Geometry Nodes are baked into the result. Users can choose render or viewport settings, or switch evaluation off. The built-in reader, which works without Blender, skips modifiers, Geometry Nodes, curves, text and data linked from other .blend files.

## Re-sync and live link

The re-sync function replaces only changed geometry on the existing Max objects. Materials, modifiers, transforms, renderer settings and references made in Max, such as Forest Pack scatter surfaces, survive. One catch: Rhino gives each object a permanent ID, but Blender identifies objects by name. Renaming an object in Blender therefore looks like a deletion plus a new object.

A live link lets Max follow moves, rotations and scale changes in Blender before the file is saved. In Digital Production's tests on small scenes, transforms took about a tenth of a second, while geometry edits took seconds. Render nodes can open and render the finished scene without using a licence seat.

## Versions and price

R2M was tested with Blender 3.6 and 5.2 and supports 3ds Max 2021 to 2027 on Windows 10 and 11. Compressed .blend files, the default in Blender 5.2, need Max 2024 or newer on the built-in route. The tested build was 0.5.55.

A seat costs 9 euros a month, 29 euros a year or 99 euros for a perpetual licence, excluding VAT and including updates. A 14-day trial with all features needs no payment card.

Source: [Digital Production](https://digitalproduction.com/2026/12/04/r2m-blender-to-3ds-max/), 4 December 2026

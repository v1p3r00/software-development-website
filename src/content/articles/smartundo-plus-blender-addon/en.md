---
title: "SmartUndo+ lets Blender undo changes on selected objects only"
description: "The add-on works outside Blender's linear undo stack."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Engineer working on a 3D model at a computer"
coverCredit: "Photo: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-news, creative-tools, 3d-graphics, blender]
date: 2026-12-06 00:45
---

A new paid add-on for Blender, SmartUndo+, changes how undo works in the 3D package. Instead of stepping back through one global history, a separate shortcut, Ctrl+Alt+Z, undoes only the changes that belong to the current context, such as the selected object, the node tree under the cursor or a single animation curve. BlenderNation published the release on 7 December 2026.

## Why scoped undo matters

Blender's normal undo is linear. If an artist moves one object, edits a material and then sculpts on a second mesh, getting the first object back means undoing everything done after it. SmartUndo+ tries to solve that by keeping separate tracks. In the words of the BlenderNation post, "Ctrl+Alt+Z scopes undo to your context."

The behaviour depends on the editor. In Edit Mode the shortcut undoes geometry changes. In Sculpt Mode it removes one stroke. In the Node Editor it undoes the node tree under the cursor while the mesh stays as it is. In the Graph Editor it reverts a single F-Curve channel. When several objects are selected, they step back together, but each keeps its own track.

The add-on does not replace the built-in system. The post states it plainly: "Native Ctrl+Z is untouched."

## What it tracks

According to the feature list in the announcement, SmartUndo+ follows transforms, modifiers, constraints, object data, shape keys, pose bones, custom properties, shaders, geometry nodes, the compositor, animation, drivers and mesh geometry. It adds a history panel in the N sidebar, a pie menu on Ctrl+Alt+Y and named checkpoints that are saved inside the .blend file, so a project can be reopened later with its marked states intact.

There are gaps. Simulation caches, particles, cloth, fluids and grease pencil are not tracked yet. The add-on needs Blender 5.0 or later. A [demo video](https://www.youtube.com/watch?v=o5-8mAYSyPs) on YouTube shows the scoped undo in use.

## Price and availability

SmartUndo+ is sold on Superhive Market with three licences: 25 dollars for personal use, 89 dollars for a small studio and 249 dollars for a studio. The post was written by the BlenderNation contributor kunemann.

For artists who often work on several objects or node setups at once, the tool offers a way to fix one mistake without losing later work. How well it holds up in large scenes will become clear once more users try it in production.

Source: [BlenderNation](https://www.blendernation.com/2026/12/07/smartundo-undo-only-whats-selected/), 7 December 2026

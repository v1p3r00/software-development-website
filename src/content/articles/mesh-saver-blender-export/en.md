---
title: "Mesh Saver exports every Blender mesh as its own file in one click"
description: "The free add-on matches the one-file-per-asset layout game engines expect."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Engineer working on a 3D model at a computer"
coverCredit: "Photo: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-news, creative-tools, 3d-graphics, game-dev]
date: 2026-12-05 14:45
---

Mesh Saver is a new free Blender add-on that exports every mesh in a scene as its own file with one click, ready for a game engine. It was made by Don Lampito and featured on BlenderNation on 5 December 2026 in a post by FencerDevLog. As the post puts it, "game engines expect one file per asset," while artists often build many assets in a single .blend file.

## What it does

The add-on lives in the 3D View sidebar, under a Mesh Saver tab. With nothing selected it exports all visible meshes. With a selection it exports only those, which makes it quick to re-export a few changed assets. An Include Hidden option adds hidden meshes and those in excluded collections.

For each object, Mesh Saver moves the asset to the world origin, exports it and then puts it back where it was. Rotation and scale can be reset too. According to the user guide, the scene and the undo history are left unchanged. Files are named after the object plus a suffix, by default `_mesh`, so an object called Crate becomes `Crate_mesh.glb`.

Supported formats are GLB, glTF, FBX, OBJ, USD and STL. Modifiers are applied by default, and materials can be left out, replaced with placeholders or exported. Child meshes can be bundled into their parent's file with the hierarchy kept.

## Godot collision built in

A notable feature is support for Godot. For GLB and glTF exports, the add-on can write a Godot 4 scene file with a collision body next to each asset. The user can choose a bounding box, convex hull or trimesh shape, and body types such as StaticBody3D, RigidBody3D or CharacterBody3D. Low-poly meshes named with `-colonly` or `-convcolonly` act as custom collision shapes. For Unity and Unreal, the guide recommends FBX.

A [demo video](https://www.youtube.com/watch?v=ns6BQ4VndRU) on YouTube shows the workflow.

## Availability

Mesh Saver needs Blender 4.2 or newer, and the guide says it was tested with Blender 5.1. It runs on Windows, macOS and Linux, is written in pure Python and is licensed under the GNU GPL v3. It is free on Gumroad with a pay-what-you-want option. The add-on checks hourly for updates by downloading a small version file, a check that can be turned off. For small game teams that move many props from Blender into an engine, it removes a repetitive manual step.

Source: [BlenderNation](https://www.blendernation.com/2026/12/05/mesh-saver-export-assets-directly-to-your-game-engine/), 5 December 2026

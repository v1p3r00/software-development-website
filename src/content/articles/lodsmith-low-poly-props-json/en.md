---
title: "lodsmith builds low-poly game props in Blender from JSON recipes"
description: "The free Apache-2.0 add-on runs locally."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Engineer working on a 3D model at a computer"
coverCredit: "Photo: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-news, creative-tools, 3d-graphics, game-dev]
date: 2026-12-06 10:15
---

lodsmith is a free, open-source Blender add-on that builds low-poly props for indie games from simple JSON recipes, entirely on the user's own computer. BlenderNation covered it on 6 December. The add-on is released under the Apache-2.0 licence, and its code is on GitHub under the account saengha.

## Recipes instead of modelling

The idea is simple. Users install the add-on, pick a recipe such as a crate and press Build. The result is a set of named mesh parts with a known triangle budget, ready for a game engine. According to BlenderNation, the collection now holds 136 recipes in 18 themed sets, such as tavern, smithy and camp. The project's README lists actions to plan, build, validate and export, a tool that snaps objects to the ground, and a command line interface for creating, checking and combining recipes.

Each recipe is a single JSON file. Its triangle target is tied to the number of parts, and builds produce separate, named parts, for example the lid of a crate, instead of one merged mesh. That makes the props easier to edit, animate or swap later. A Validate step checks names and triangle counts, and finished props are exported as GLB files, a common format for game engines and the web.

## Local and predictable

The project stresses what it does not do. lodsmith "does not call cloud mesh APIs," such as Rodin, Tripo or Hunyuan, and it does not let a model run arbitrary Blender Python code in the user's scene. Many recent AI tools for 3D either send prompts to online mesh generators or let a language model write and execute scripts in Blender. lodsmith instead builds every prop from a fixed, readable recipe, so the result is the same every time and nothing leaves the computer.

Its planning feature is a keyword matcher rather than a language model. According to the README, a local, open-source LLM planner is planned for the future, along with a hosted library for teams.

## Easy to contribute

A first contribution to the project is just one JSON file, and no Python editing is needed. That lowers the barrier for game artists who want to add their own props to the shared collection. The add-on needs Blender 4.2 or newer.

The source code and installation instructions are on [GitHub](https://github.com/saengha/lodsmith).

Source: [BlenderNation](https://www.blendernation.com/2026/12/06/lodsmith-local-low-poly-game-props-from-json-recipes/), 6 December 2026

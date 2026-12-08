---
title: "OwlCAD brings parametric CAD for 3D printing to the browser"
description: "Spare Matter's beta needs no installation or account."
cover: "/images/library/lib-3dp-printer-2/cover.webp"
coverAlt: "Desktop 3D printer in a library makerspace"
coverCredit: "Photo: John Abella / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Delaware_Libraries_Ultimaker_3D_Printer_Build-02.jpg"
tags: [it-news, maker, 3d-printing, apps]
date: 2026-09-30 12:15
---

Spare Matter Corp has released OwlCAD, a parametric CAD tool for 3D printing that runs entirely in the browser. It needs no installation or account, the full editor is free, and a paid Pro plan adds AI design features and an MCP server for AI agents. VoxelMatters reported the beta launch on 30 September 2026.

## A free editor in the browser

OwlCAD processes models locally on the user's computer rather than on a server. The editor includes constraint-based sketches, extrude, revolve, sweep and loft, fillets and chamfers, assemblies with mates and bills of materials, plus variables and formulas. It also has 33 generators for common parts such as gears, threads, hinges, enclosures and Gridfinity containers.

For printing, OwlCAD offers fit presets, checks for overhangs, thin walls and watertightness, printer profiles, automatic orientation and estimates of mass and cost. It imports STL, 3MF, OBJ, STEP, DXF, SVG and OpenSCAD files, with OpenSCAD opening as editable trees. Export works to STL, 3MF, OBJ, GLB, STEP, DXF and SVG. All export formats are free, and users can sell prints and files without licence fees.

## AI that keeps the model editable

The Pro plan costs $12 a month or $120 a year. Its AI mode returns a parametric node tree made of basic solids, Boolean operations and transformations, so dimensions stay editable and changes can be undone. Edits made with the "Modify with AI" function are added to the model history instead of being baked into the geometry. A one-click option for sculptural mesh generation is also available.

The company sums up the idea this way: "a mesh remembers what something looks like, while a parametric model remembers how it was made."

## An MCP server for agents

Pro users also get a hosted MCP server with 29 tools. It works with Claude Code, Claude Desktop, Cursor or any HTTP MCP client and does not use AI credits. Limits are 2,000 calls per token per day, 100 new projects per account per day and exports of up to 8 MB or 200,000 triangles. The documentation warns that angles are in degrees, so a model stored in radians renders with almost no rotation and gives no clear warning.

In a demo, Gemini 3.6 Flash built an 80 x 60 x 5 mm plate with four 4 mm holes, with no overhangs and an estimated 18.5 g of PLA.

## Under the hood and competition

The preview uses React and Three.js, Boolean operations run on Manifold compiled to WebAssembly in a Web Worker, and STEP export uses OpenCascade. OwlCAD positions itself against TinkerCAD, Onshape, Fusion 360, FreeCAD, SelfCAD and OpenSCAD. Its mix of a free browser editor and agent access is aimed at makers who want to design printable parts with help from AI tools.

Source: [VoxelMatters](https://www.voxelmatters.com/owlcad-brings-parametric-cad-and-ai-powered-design-to-the-browser/), 30 September 2026

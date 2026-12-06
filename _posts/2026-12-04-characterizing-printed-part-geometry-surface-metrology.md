---
title: "Characterizing the Printed Part in Metal Additive Manufacturing (L-PBF & EB-PBF) — Geometry & Surface Metrology"
short_title: "Geometry & Surface Metrology"
excerpt: "A caliper, a CMM, a scanner and CT can report different sizes for the same as-built wall. This map explains how geometry and surface instruments work, how they differ, and when to use each."
date: 2026-12-04
permalink: /characterizing-printed-part-geometry-surface-metrology/
categories: ["Inspection & Characterization"]
tags: [l-pbf, eb-pbf]
series: "Inspection & Characterization"
series_order: 2
kumu_url: "https://embed.kumu.io/2ef100675342bf6faf5b82ed14a60455"
toc: true
toc_label: "Contents"
header:
  overlay_image: /assets/images/am_endurance_network_header_light.svg
  og_image: /assets/images/am_endurance_powder_network_wallpaper.svg
---

## Introduction
------

Measure the same as-built wall with a caliper, a CMM, an optical scanner and X-ray CT, and you can get four different answers — from four instruments that are all working correctly. On a smooth machined face, the instruments place the surface within a few micrometres of each other. On a rough powder bed fusion surface, each one decides differently where the material ends: a caliper rests on the highest particles, a CMM ball rides over the valleys, an optical sensor reads where its signal peaks, and CT places a threshold in its grey values. The difference can be comparable with a tight tolerance.

Surface measurement has the same problem, with more instruments. Focus variation, confocal microscopy, coherence scanning interferometry and digital microscopy look like different machines, but they share one design: an objective scans up and down through the surface, and for every pixel the instrument finds the height at which a signal peaks. Only the signal differs — image sharpness, light passing a pinhole, or interference fringes — and that one difference decides why one instrument copes with a rough as-built surface while another is the right choice for a polished one.

The number that leaves the instrument is only part of the result. How the data are aligned to datums or to CAD, which wavelengths are filtered out, how the instrument is verified and how uncertainty is weighed against the tolerance all change what is reported. On AM parts these choices matter more than usual, because a rough surface makes the surface position, the datums and the filter all uncertain.

## Scope
------

This map focuses specifically on:

* The instruments that measure a printed part's shape and surface — hand gauges and comparators, the tactile CMM, optical 3D scanning and X-ray CT for geometry; the contact stylus, focus variation, confocal microscopy, coherence scanning interferometry (CSI) and digital microscopy for surface — with X-ray CT serving both branches.
* How each instrument works, how it compares with its neighbours, when to choose it, and what changes when it meets an as-built Laser Powder Bed Fusion (L-PBF) or Electron Beam Powder Bed Fusion (EB-PBF) surface, with Ti-6Al-4V as the alloy for worked examples and lattice cases noted inside the relevant nodes.
* The measurement practices every result depends on — surface definition on rough surfaces, alignment and datums, filtering and bandwidth, instrument verification and calibration, and measurement uncertainty and decision rules — each tied to the ISO and ASME standards that govern it.

The map starts where the overview map of this sub-series hands over: [**Characterizing the Printed Part in Metal Additive Manufacturing (L-PBF & EB-PBF) — Overview: What to Measure and How**]({{ site.baseurl }}{% post_url 2026-10-25-characterizing-printed-part-overview %}) sets out what to measure on a printed part, and this map covers how its geometry and surface are measured. X-ray CT appears here as a dimensional and surface instrument; CT for flaw and porosity detection belongs to the non-destructive evaluation map that follows. In-process monitoring is outside the map.

> This is a live project — built to the best of my current knowledge and intended to evolve. There may be inaccuracies, and there is always room for improvement.

## Objectives
------

The objective of this project is to help an engineer understand how each geometry and surface instrument works, see how the instruments differ, and know which one to use for a given question — and why two instruments that are both working correctly can report different numbers for the same feature. The map traces the chain from the question about the part → the instrument and its settings → the practices that turn raw data into a result → the standard that governs it, and connects:

* Each technique — what it is, how it works, its key terms, how it compares with its neighbours, when to choose it, what changes on an AM part, its limitations and common instruments — explained in depth, with an everyday comparison alongside the technical explanation
* Each instrument branch to a side-by-side guide with rough figures that give perspective, and to a question-based guide for choosing between its instruments
* Each claim to its source — every node carries its peer-reviewed or standards reference directly in the description, with quantitative values kept to the key figures that give a sense of scale

## Explore the Interactive Map
------ 
<p style="text-align:left;">
  <a href="https://embed.kumu.io/2ef100675342bf6faf5b82ed14a60455"
     target="_blank"
     class="btn">
     🔍 Open Fullscreen Interactive Map
  </a>
</p>

<iframe
    class="kumu-embed"
    src="https://embed.kumu.io/2ef100675342bf6faf5b82ed14a60455"
    width="100%"
    height="600"
    style="border:0"
    title="Geometry & Surface Metrology — interactive map">
</iframe>

## Executive Summary
------

The map organizes 30 elements around a single root question — how do we measure a printed part's shape and surface? — through 3 branches comprising 9 techniques, 5 measurement-practice concepts and 12 standards, connected through 38 relationships. Colour marks the branch and shape marks the role, so the difference between an instrument, a practice that shapes its result and a standard that governs it is visible at a glance:

* __Geometry — Dimensional Metrology__: The instruments that measure size, form, orientation and location — hand gauges and comparators for quick single sizes, the tactile CMM as the accurate reference for features the probe can reach, optical 3D scanning for fast full-surface shape and distortion maps, and X-ray CT, the only general non-destructive route to internal channels and lattices. The branch shows that the three coordinate measuring systems differ mainly in how they find a point — by touch, by light or from X-ray shadows — and that this one difference sets their accuracy, speed and reach.
* __Surface — Surface Metrology__: The instruments that measure texture — the contact stylus, still the reference for Ra and Rz on drawings, and four optical areal instruments, focus variation, confocal microscopy, CSI and digital microscopy, that share one design and differ in the signal they use to find height. X-ray CT is connected here as well, because it measures internal and re-entrant surfaces that line-of-sight instruments cannot see. The branch explains why, on as-built AM surfaces, steep slopes, dark recesses and bright particle tops limit these instruments more than their resolution does.
* __Measurement Practice__: The five steps every result depends on, whatever the instrument — how the surface is defined on a rough part, how data are aligned to datums or CAD, which wavelengths filtering keeps, how instruments are verified against calibrated artefacts, and how measurement uncertainty and decision rules decide whether a part passes.

Twelve standards — among them ISO 10360 for coordinate measuring systems, ISO 25178 and ISO 21920 for surface texture, ASME Y14.5 and ISO 1101 for tolerancing, and ASME Y14.46 for AM product definition — are connected to the instruments and practices they govern.

This is the second map of the AM Endurance sub-series Characterizing the Printed Part, and the first of its technique maps. The overview map sets out what to measure; the technique maps that follow cover non-destructive evaluation; metallography, microscopy and residual stress; and chemical analysis.
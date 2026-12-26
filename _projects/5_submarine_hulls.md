---
layout: page
title: Submarine hull design
description: Automated CFD simulations to map the trade-off between drag and volume.
img: assets/img/projects/submarine_hull.jpg
importance: 5
related_publications: true
---

A submarine hull should carry as much volume as possible with as little drag as possible, and the two goals conflict. This project, led by Guilherme Rodrigo Maier, maps that trade-off.

The hull shape is described by a few parameters, and each candidate is meshed and simulated automatically in OpenFOAM. The results show which shapes give the lowest drag for each volume. Compared with published experiments, the simulated drag differed by at most 9.3% {% cite Maier2025Copinaval %}. An earlier paper presents the automation tool {% cite Maier2024desenvolvimento %}.

<div class="row justify-content-center">
  <div class="col-sm-9 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/projects/submarine_hull.jpg" class="img-fluid rounded z-depth-1" zoomable=true %}
  </div>
</div>
<div class="caption">Simulation mesh around one of the hulls: overview (A), cross-section (B), bow (C), and stern (D). From the COPINAVAL 2025 paper.</div>

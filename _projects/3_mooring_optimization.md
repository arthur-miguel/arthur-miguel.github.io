---
layout: page
title: Mooring design with distributed genetic algorithms
description: Searching thousands of mooring designs in parallel to reposition an offshore platform.
img: assets/img/projects/mooring.png
importance: 3
related_publications: true
---

Mooring lines hold a floating platform in place. Changing their lengths moves the platform and changes the loads on it, so finding a good design means simulating thousands of candidates. On a single computer that takes days.

As an undergraduate researcher on a Petrobras-funded project at UFSC, I worked on this problem from the hardware up to the application.

**The design problem.** An operating platform needed to move north to relieve the pipes on that side, which were close to their fatigue limits. The algorithm adjusts the top segment of each of the eight mooring lines while keeping the platform's motion and the line loads within safe limits. The best design moves the platform 33 m and lowers the peak line tension by 7% {% cite Gabardo2025distributed %}.

<div class="row justify-content-center">
  <div class="col-sm-9 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/projects/mooring.png" class="img-fluid rounded z-depth-1" zoomable=true %}
  </div>
</div>
<div class="caption">
  The eight mooring lines before and after optimization. Adapted from <a href="https://doi.org/10.1016/j.oceaneng.2025.122186">Gabardo et al. (2025)</a>, Ocean Engineering, © Elsevier.
</div>

**The algorithm.** I implemented a version of the NSGA-II genetic algorithm that evaluates many candidates at the same time across a computing cluster. The optimization took 7.4 hours instead of 88.

**The middleware.** I wrote the software that connects the laboratory's design tool to the cluster, balances the load between machines, and recovers from failures. The paper received an honorable mention for best paper at ERAD-RS 2024 {% cite Gabardo2024synapse %}.

**The cluster.** I assembled an eight-node computing cluster, mostly from machines the laboratory already had, and administered it {% cite gabardo2024tcc %}.

<div class="row justify-content-center">
  <div class="col-sm-7 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/projects/cluster.jpg" class="img-fluid rounded z-depth-1" zoomable=true %}
  </div>
</div>
<div class="caption">The cluster, built mostly from existing workstations.</div>

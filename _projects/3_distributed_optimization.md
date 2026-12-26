---
layout: page
title: Distributed design optimization
description: A computing cluster and a parallel genetic algorithm for offshore engineering.
img: assets/img/projects/cluster.jpg
importance: 3
related_publications: true
---

Optimizing an engineering design means simulating thousands of candidates. On a single computer that can take days, which limits how many ideas a team can test.

As an undergraduate researcher on a Petrobras-funded project at UFSC, I worked on this problem from the hardware up:

- **Cluster.** I assembled an eight-node computing cluster, mostly from machines the laboratory already had, and administered it {% cite gabardo2024tcc %}.
- **Middleware.** I wrote the software that connects the laboratory's design tool to the cluster, balances the load between machines, and recovers from failures. The paper received an honorable mention for best paper at ERAD-RS 2024 {% cite Gabardo2024synapse %}.
- **Application.** We used it to reposition an operating offshore platform by adjusting its mooring lines. The best design moves the platform 33 m and lowers the peak line tension by 7%. The optimization took 7.4 hours instead of 88 {% cite Gabardo2025distributed %}.

<div class="row justify-content-center">
  <div class="col-sm-9 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/projects/cluster.jpg" class="img-fluid rounded z-depth-1" zoomable=true %}
  </div>
</div>
<div class="caption">The cluster, built mostly from existing workstations.</div>

---
layout: page
title: Valve leak detection
description: Deep learning on acoustic signals to measure leaks inside closed valves.
img: assets/img/projects/valve_bench.jpg
importance: 1
---

A closed valve can still leak through its seat, and nothing shows on the outside. The usual tests require taking the valve out of service, which stops production.

My master's research looks for a way to measure these leaks while the valve stays in place. Gas escaping through a small gap forms a turbulent jet, which sends elastic waves through the metal. A sensor on the outside of the valve can record them.

<div class="row justify-content-center">
  <div class="col-sm-10 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/projects/valve_leak.png" class="img-fluid rounded z-depth-1" zoomable=true %}
  </div>
</div>
<div class="caption">How a leak produces a signal: a ball valve (left) and the leak path at the seat (right).</div>

I built a test bench that produces controlled leaks and wrote the acquisition software.

<div class="row justify-content-center">
  <div class="col-6 col-sm-5 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/projects/valve_bench_full.jpg" class="img-fluid rounded z-depth-1" zoomable=true %}
  </div>
  <div class="col-6 col-sm-5 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/projects/valve_sensor.jpg" class="img-fluid rounded z-depth-1" zoomable=true %}
  </div>
</div>
<div class="caption">The test bench, with the sensor mounted on the valve flange (left), and the sensor, preamplifier, and acquisition board (right).</div>

Each recording is turned into images, and convolutional networks and vision transformers learn to estimate the size of the leak from them. A large part of the work is a controlled comparison: how the signal becomes an image, which network reads it, and how that network is trained.

<div class="row justify-content-center">
  <div class="col-sm-9 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/projects/valve_images.png" class="img-fluid rounded z-depth-1" zoomable=true %}
  </div>
</div>
<div class="caption">Six ways of turning the same signal into an image. The top row shows energy over time and frequency; the bottom row shows how pairs of instants relate to each other.</div>

**Advisors:** Prof. Pablo A. Jaskowiak and Prof. Kleber V. de Paiva, [Thermal Fluid Flow Group (T2F)](https://t2f.ufsc.br/), UFSC.

**Status:** ongoing. The figures come from my master's qualifying exam.

---
layout: page
title: Machine learning for heat exchangers
description: Predicting performance and spotting the deformation that comes before a leak.
img: assets/img/projects/heat_exchanger.jpg
importance: 2
github: https://github.com/arthur-miguel/gphe-correlations
related_publications: true
---

Plate heat exchangers are stacks of thin metal plates held together by bolts. The stack deforms under pressure, and that deformation changes how well the equipment works and when it starts to leak. This project studies both effects.

**Predicting performance.** Common formulas for pressure loss ignore how tightly the plates are assembled. We trained neural networks and symbolic regression models on experimental data that includes this effect, reducing prediction uncertainty by up to 50% compared with those formulas {% cite Martins2026ate %}. Symbolic regression has a practical advantage: the result is an equation an engineer can use directly.

**Code:** [arthur-miguel/gphe-correlations](https://github.com/arthur-miguel/gphe-correlations), including the training scripts and trained models ready to use from Python or MATLAB.

**Seeing leaks coming.** We also showed that an ordinary webcam can track the movement of the plates, using their own edges as markers. Mean errors stayed below 0.07 mm against reference sensors, and the measured displacement concentrated in specific regions just before each leak {% cite Gabardo2026dic %}.

<div class="row justify-content-center">
  <div class="col-sm-9 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/projects/heat_exchanger.jpg" class="img-fluid rounded z-depth-1" zoomable=true %}
  </div>
</div>
<div class="caption">
  Displacement of the plate pack measured from video just before a leak. Brighter arrows mean larger movement. Cropped from <a href="https://doi.org/10.1016/j.engfailanal.2026.111265">Gabardo et al. (2026)</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
</div>

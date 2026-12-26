---
layout: page
title: Robot vision for palletizing
description: Finding boxes with a webcam so that a robot arm can pick them up.
img: assets/img/projects/palletizing.svg
importance: 4
github: https://github.com/IRIS-Lab-UFSC/Box6DoF
related_publications: true
---

To pick up a box, a robot needs its position and orientation in space. This project estimates both from a low-cost webcam mounted on the robot's wrist, and then controls a UR10 arm directly from Python.

We compared three ways of finding the corners of a box: printed markers, classical color segmentation, and a neural network (YOLO) fine-tuned to segment cardboard boxes. All three feed the same pose estimator, so the comparison isolates the effect of the detection method.

The work was developed at the Iris Lab (UFSC) as part of a computer vision course, using a robot provided by Pollux Automation. A paper is under review {% cite Gabardo2026palletizing %}.

**Code:** [IRIS-Lab-UFSC/Box6DoF](https://github.com/IRIS-Lab-UFSC/Box6DoF), including the calibration scripts, the pose estimator, and the trained model.

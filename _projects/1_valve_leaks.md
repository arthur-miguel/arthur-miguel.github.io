---
layout: page
title: Valve leak detection
description: Deep learning on acoustic signals to measure leaks inside closed valves.
img: assets/img/projects/valve.svg
importance: 1
---

A closed valve can still leak through its seat, and nothing shows on the outside. The usual tests require taking the valve out of service, which stops production.

My master's research looks for a way to measure these leaks while the valve stays in place. A small leak makes the metal vibrate at ultrasonic frequencies, and a sensor clamped to the outside can record it. I built a test bench that produces controlled leaks, wrote the acquisition software, and train convolutional networks and vision transformers to estimate the size of the leak from the recorded signal.

A large part of the work is a controlled comparison: how the signal is turned into an image, which network reads it, and how that network is trained.

**Advisors:** Prof. Pablo A. Jaskowiak and Prof. Kleber V. de Paiva, [Thermal Fluid Flow Group (T2F)](https://t2f.ufsc.br/), UFSC.

**Status:** ongoing.

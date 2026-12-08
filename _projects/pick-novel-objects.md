---
title: Picking novel objects
order: 4
featured: false
eyebrow: Sim-to-real · Grasp synthesis
subtitle: Perceive, plan, and pick unseen objects — trained in simulation, transferred to a real arm
summary: A perception-to-grasp pipeline built on Contact-GraspNet that plans grasps for objects with unknown geometric and mechanical properties, trained entirely on synthetic data and evaluated on hardware.
video: VsbgflBXT2k
video_caption: Perceive, plan, and pick previously unseen objects.
tags:
  - Contact-GraspNet
  - Sim-to-Real
  - Grasping
  - Perception
  - xArm
links: []
---

## Overview

The pipeline plans grasps for objects whose geometric and mechanical features are unknown ahead of time, rather than relying on a library of known object models.

## Approach and results

- Grasp synthesis built on **Contact-GraspNet**, which proposes 6-DOF grasps directly from a depth observation of a cluttered scene.
- Trained on synthetic data from **17 million simulated trials**, with no real-world training data.
- Transferred to a **7-DOF arm** and evaluated on objects never seen during training, reaching **80% success**.

<div class="video-frame">
  <iframe src="https://www.youtube-nocookie.com/embed/D3-0qJrtTa0" title="Picking objects rich in features" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>
<p class="video-caption">Grasping objects rich in visual and geometric features.</p>

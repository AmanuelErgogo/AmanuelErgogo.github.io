---
title: VERAGMIL
order: 1
featured: true
eyebrow: IROS 2025 · Isaac Sim · Imitation learning
subtitle: A virtual environment for scooping granular foods with imitation learning models
summary: A high-fidelity simulator paired with a virtual reality interface for recording robot-assisted feeding demonstrations, training imitation learning policies, and benchmarking them on granular foods.
video: uSp21PHe5Lo
video_caption: VERAGMIL scooping and transporting granular food items with varied shape, size, and physical properties.
tags:
  - Isaac Sim
  - Virtual Reality
  - Imitation Learning
  - Granular Manipulation
  - Robot-Assisted Feeding
links:
  - label: Full project page
    url: https://amanuelergogo.github.io/VERAGMIL/
  - label: arXiv
    url: https://arxiv.org/abs/2608.18258
  - label: DOI
    url: https://doi.org/10.1109/IROS60139.2025.11247362
  - label: Code
    url: https://github.com/AmanuelErgogo/VERAGMIL
related_publications:
  - veragmil
---

## Overview

Robot-assisted feeding systems help people with disabilities or motor impairments eat independently. Granular foods — rice, beans, peas, flakes — are the hard case: their dynamic physical properties make scooping and transport unpredictable, and collecting the high-quality human demonstrations that imitation learning needs is itself difficult.

VERAGMIL addresses both halves of that problem. It combines GPU-accelerated physics with a virtual reality interface, so a person can demonstrate the task directly in 3D rather than through an indirect input device.

## Approach

The framework supports recording demonstrations through two input modalities and training several imitation learning methods on the resulting datasets:

- **Behavioral Cloning (BC)** — direct supervised imitation of the demonstration data.
- **Recurrent Behavioral Cloning (BC-RNN)** — adds temporal context across the trajectory.
- **Batch-Constrained Q-learning (BCQ)** — offline reinforcement learning constrained to the demonstrated action distribution.

Policies are evaluated across nine food materials with deliberately varied physical properties: rice, buckwheat, barley, pasta, peas, beans, flakes, green beans, and macaroni.

## Results

VR demonstrations produced consistently stronger policies than 3D space-mouse demonstrations. **BCQ reached 80% success with VR demonstrations versus 68% with space-mouse demonstrations**, with the largest gains in reducing spillage and in generalization to unseen food items.

The full project page carries the video, per-material results, and the citation.

---
title: Cereal acquisition for robot-assisted feeding
order: 3
featured: true
eyebrow: Learning from demonstration · Deep RL
subtitle: Demonstration pretraining with reinforcement learning fine-tuning for contact-rich scooping
summary: A single scooping policy for robot-assisted feeding, pretrained on human demonstrations collected with a 3D space mouse and then fine-tuned with reinforcement learning for robustness across granular cereals.
video: yenUIlgxwtM
video_caption: A single policy scooping across a range of granular cereals.
tags:
  - Learning from Demonstration
  - Reinforcement Learning
  - Contact-Rich Manipulation
  - Robot-Assisted Feeding
links: []
---

## Overview

This project focuses on a contact-rich food scooping manipulation task. Granular materials deform and redistribute under contact, so a policy that works on one cereal often fails on the next.

## Approach

Human experts demonstrated the task using a 3D space mouse, and a policy was trained on that demonstration dataset. The policy was then fine-tuned in a reinforcement learning environment, which produced noticeably more robust and effective behavior than demonstration data alone.

The result is a single policy that handles scooping across several granular cereals rather than one policy per material.

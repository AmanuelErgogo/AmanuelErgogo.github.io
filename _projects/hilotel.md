---
title: HiLoTEL
order: 2
featured: true
eyebrow: IEEE VR 2024 · Digital twin · Teleoperation
subtitle: Human-in-the-loop task execution and learning in the physical world through its digital twin
summary: A virtual reality framework that lets a human expert supervise a learning agent on a real robot, intervening through a synchronized digital twin when the policy needs help.
video: nnZ88tiQztM
video_caption: Preliminary results on pick-and-place, stacking, and insertion tasks.
tags:
  - Unity3D
  - ROS
  - Quest 2
  - Digital Twin
  - Shared Control
  - Interactive Learning
links:
  - label: IEEE Xplore
    url: https://ieeexplore.ieee.org/abstract/document/10536512
  - label: Project page
    url: https://sano.science/research/hilotel-virtual-reality-robot-interface-based-human-in-the-loop-task-execution-and-learning-in-the-physical-world-through-its-digital-twin/
  - label: Code
    url: https://github.com/AmanuelErgogo/hilotel
related_publications:
  - hilotel
  - ros2-vr-env
---

## Overview

HiLoTEL is a virtual reality framework for learning and executing tasks across virtual and physical environments. It allows human experts to collaborate with learning agents and intervene when needed, using human-in-the-loop interactive learning.

The goal is to reduce how often a person has to carry out repetitive tasks themselves, while still giving them an intuitive supervision interface for the moments when the policy is not good enough.

## System

The project uses Unity3D to construct a digital twin that runs on a virtual reality headset, with ROS handling communication between the headset and the robot's local controller. The interface supports two modes:

- **Passthrough mode** — the operator interacts with the physical robot on site, with the virtual overlay registered to the real workspace.
- **Teleoperation mode** — the operator drives the robot through the synchronized digital twin, which also serves as the demonstration-collection channel for imitation learning.

A later standalone ROS 2 version of the environment was presented as a poster at the IEEE UK and Ireland RAS Chapter Conference in Sheffield.

## Results

The demonstrations cover pick-and-place, stacking, and insertion. Multimodal sensing — RGB-D and force — feeds both the operator's view and the training data, and policies trained from these demonstrations were deployed to a 7-DOF UFactory xArm.

---
title: Explaining visuomotor policy failures
order: 0
featured: true
eyebrow: Current work · RARE Lab · Explainable embodied AI
subtitle: Characterizing how generative visuomotor policies fail in human-robot collaboration
summary: Ongoing work at the RARE Lab on why action-chunking transformer and diffusion policies fail, how those failures can be surfaced to a collaborator, and what that means for safety-critical deployment.
tags:
  - ACT
  - Diffusion Policy
  - Failure Analysis
  - Explainability
  - Human-Robot Collaboration
links:
  - label: Workshop abstract
    url: https://therarelab.com/publications/icra25hcrl-towards-embodied-agent-intent-explanation-in-human-robot-collaboration-act-error-analysis-and-solution-conceptualization/
related_publications:
  - hrc-failures
  - intent-explanation
---

## Overview

Generative visuomotor models — action-chunking transformers, diffusion policies — are strong enough to deploy and opaque enough to be unnerving. When one fails mid-task in front of a human collaborator, neither the robot nor the person has a good account of what went wrong.

This work is about closing that gap: designing tasks and datasets that expose characteristic failure modes, training ACT and diffusion-based imitation models on them, and studying what a robot would need to communicate for a person to anticipate and recover from the failure.

## Direction

- Design tasks and collect datasets that make policy evaluation diagnostic rather than just a success rate.
- Train and compare action-chunking transformer and diffusion-based imitation policies.
- Characterize error modes in collaborative settings, where a failure costs the human's time and trust, not just a reset.
- Work toward intent explanation: surfacing what the policy is about to do, and why, before it does it.

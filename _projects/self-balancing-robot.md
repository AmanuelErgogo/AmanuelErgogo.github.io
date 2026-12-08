---
title: Model-based control of a two-wheeled self-balancing robot
order: 5
featured: false
eyebrow: 2020 · Modeling and control
subtitle: Physical modeling, controller design, and hardware bring-up for an inverted-pendulum robot
summary: An end-to-end modeling and control project — from a SolidWorks model and Simscape Multibody dynamics through sensor fusion and controller tuning to a robot that balances and drives on two wheels.
video: DwmuxPYIgAw
video_caption: The robot balancing and driving under the model-based control law.
tags:
  - MATLAB/Simulink
  - Simscape Multibody
  - Sensor Fusion
  - Embedded Control
  - Arduino
links: []
# The old Google Site linked these Drive files. They sat behind a sign-in wall there,
# so check each one's sharing setting before uncommenting — this site is public.
# links:
#   - label: Report (PDF)
#     url: https://drive.google.com/file/d/1LTlVjubrGzydYPxuFcAdBosA3-oV9i5j/view?usp=sharing
#   - label: Code
#     url: https://drive.google.com/file/d/1pTUmprNt9ox9IZQsEviJPmueIydR4wR3/view?usp=sharing
#   - label: Bill of materials
#     url: https://docs.google.com/document/d/1TN0IXvRQK6I9zY6luF7F1gT1tD3bPB97yy74-DgYj2A/edit?usp=sharing
---

## Introduction

A two-wheeled self-balancing robot sits in the mobile robotics category with two independently actuated wheels and a centre of mass above the wheel axis — mechanically, a variation on the classical inverted pendulum.

That makes it an unstable, multivariable, nonlinear control problem: without active control it simply falls over. It is a compact setting in which to design a controller, model the plant honestly, and then find out what the model left out.

## Objectives

- Design and build the physical structure of the robot.
- Design and build a controller that makes the robot balance itself.
- Enable the robot to move in a straight line without falling.
- *Stretch goal:* enable the robot to follow a given path.

## Approach

- **Physical modeling** to derive the dynamical model from the SolidWorks design, imported as a Simscape Multibody model.
- **Equation-based modeling** for the parts of the robot that could not be imported from SolidWorks.
- **Data-driven identification** to find and optimize the model parameters that could not be measured directly.

The controller was designed against the physical Simulink model and then deployed to the embedded target.

## Sensing

Accelerometer readings drift over time and the gyroscope is not perfect on its own, so the tilt estimate comes from fusing both. A complementary filter was used here; a Kalman filter is the natural alternative for the same signal.

## Tools and hardware

MATLAB and Simulink, Simscape Multibody, Keil MDK-ARM, the Arduino IDE, and SolidWorks. The hardware is an Arduino controller board, geared DC motors, an accelerometer/gyroscope motion sensor, and an infrared sensor.

## Results

The robot balances on two wheels under the model-based control law and drives without falling. The hardest parts were exactly the predicted ones: identifying model parameters that were not directly measurable, and achieving forward motion when the same actuators have to maintain balance at the same time.

<div class="video-frame">
  <iframe src="https://www.youtube-nocookie.com/embed/eHIxdDJoAnc" title="Controller tuning trials" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>
<p class="video-caption">Controller tuning trials.</p>

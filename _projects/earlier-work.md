---
title: Earlier work
order: 6
featured: false
eyebrow: 2014 – 2018 · Undergraduate projects
subtitle: Where it started — analog circuits, embedded controllers, and problems worth solving locally
summary: Undergraduate and internship projects in analog and embedded design, each one a response to a problem in front of me at the time.
tags:
  - Analog Circuit Design
  - Embedded Systems
  - Sensing
  - ATmega
links: []
---

Before robot learning there were transistors. These are undergraduate and internship projects from Wolaita Sodo University and the years around it. I'm keeping them here because the through-line still holds: find a problem in front of you, build the smallest thing that answers it, then show someone.

## Automatic street light control system — 2014

**Objective.** Design a controller built from transistors that switches street lights based on information from photoresistor sensors.

**What I learned.** Analog circuit design and construction, NI Multisim, circuit analysis, and sensory signal conditioning and processing.

**Result.** Successfully demonstrated an automatic street light controller as part of the bachelor's half-life celebration.

<div class="video-frame">
  <iframe src="https://www.youtube-nocookie.com/embed/IvDruwaXDy8" title="Automatic Street Lighting System" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

## Wind turbine generator — 2016

A response to the electricity shortages I was watching around me. DC was generated using permanent-magnet DC generators (PMDCGs). The interesting problem was regulation: generated voltage is hard to control because the air-gap behavior of the generator is itself uncontrollable under varying wind.

<div class="video-frame">
  <iframe src="https://www.youtube-nocookie.com/embed/kxFXGV5f9Kc" title="Wind turbine generator" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

## Theft detection and alerting system for window break-ins — 2017

**Objective.** Design and implement a special-purpose controller from discrete semiconductor devices, as a hardwired controller rather than a programmed one — a useful constraint for understanding what a processor actually buys you.

## Cable insulation eccentricity measuring and correcting system — 2017

Proposed during an internship, in response to a real fault in the plant's cable extruder line: insulation that is thicker on one side of the conductor than the other.

- Designed a system to measure and correct insulation thickness non-uniformity in wire and cable extrusion.
- Designed and experimented with the sensing and signal-conditioning stage, using a capacitive depth sensor and an ATmega.
- The correcting stage (stepper-driven die adjustment) was simulated rather than deployed — there was no opportunity to interface with the running production line.

## Classroom projector app — 2018

**Objective.** Solve the projector scarcity problem at my university without waiting for new projectors.

The app let me communicate with and give instructions to students from their own devices, controlling questions, answers, and instructions in real time. Beyond replacing the projector, it meant I could collect feedback and comments from students during the session rather than afterwards.

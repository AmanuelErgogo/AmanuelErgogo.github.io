---
title: Mobile Robot Localization Based on Extended Kalman Filter
layout: portfolio
description: Master's thesis by Amanuel Ergogo, Wrocław University of Science and Technology, 2021. LiDAR odometry, inertial measurements, encoder-based motion prediction and EKF localization.
permalink: /publications/msc-mobile-robot-localization/
---
{% assign thesis_pdf = '/assets/portfolio/msc-localization/msc-thesis.pdf' | relative_url %}
<style>
  .thesis-contents { columns: 2; column-gap: 2rem; padding-left: 1.25rem; }
  .thesis-contents li { break-inside: avoid; margin: .4rem 0; }
  .thesis-reader { display: block; width: 100%; height: min(1000px, 85vh); min-height: 520px; border: 1px solid var(--line, #ddd); border-radius: 7px; background: #fff; }
  @media (max-width: 680px) { .thesis-contents { columns: 1; } .thesis-reader { min-height: 420px; } }
</style>

<p class="item-meta">Master of Science thesis · 2021</p>
<h1>Mobile Robot Localization Based on Extended Kalman Filter</h1>
<p><strong>Amanuel Ergogo</strong><br>Wrocław University of Science and Technology · Faculty of Electronics<br>Automatics and Robotics · Embedded Robotics<br>Supervisor: Dr. Eng. Mateusz Cholewiński</p>
<div class="link-row">
  <a class="btn btn-outline-primary btn-sm" href="{{ thesis_pdf }}" target="_blank" rel="noopener">Open PDF</a>
  <a class="btn btn-outline-primary btn-sm" href="{{ thesis_pdf }}" download>Download PDF</a>
  <a class="btn btn-outline-primary btn-sm" href="{{ '/projects/#mobile-localization' | relative_url }}">Project overview</a>
</div>

<h2>Abstract</h2>
<p>Mobile robot localization is a fundamental challenge in robotics, particularly in unknown, GPS-denied indoor environments, where accurate determination of the robot’s position and orientation is crucial for autonomous navigation. This thesis presents a method for localizing a non-holonomic differential-drive robot equipped with a 2D laser rangefinder, an inertial measurement unit (IMU), and encoders. The 2D laser scanner captures range measurement data to detect environmental features and compute the robot’s relative configuration. This external sensory information is then used to correct the robot’s predicted position and orientation based on its motion model. The robot’s pose is estimated by combining the pose obtained from LiDAR odometry, the motion model, and IMU measurements using an Extended Kalman Filter (EKF). To achieve this, various Iterative Closest Point (ICP) algorithm variants are employed for laser scan matching and are tested under different environmental conditions. Experimental results are evaluated by comparing the robot’s estimated poses against ground-truth values, with the experiments conducted in a simulated environment using a differential-drive robot model in CoppeliaSim.</p>

<h2>Contents</h2>
<ul class="thesis-contents">
  <li><a href="{{ thesis_pdf }}#page=3" target="thesis-reader">Abstract</a></li>
  <li><a href="{{ thesis_pdf }}#page=4" target="thesis-reader">Acknowledgment</a></li>
  <li><a href="{{ thesis_pdf }}#page=5" target="thesis-reader">Table of contents</a></li>
  <li><a href="{{ thesis_pdf }}#page=7" target="thesis-reader">List of figures</a></li>
  <li><a href="{{ thesis_pdf }}#page=9" target="thesis-reader">1. Introduction</a></li>
  <li><a href="{{ thesis_pdf }}#page=12" target="thesis-reader">2. Robot Kinematics</a></li>
  <li><a href="{{ thesis_pdf }}#page=17" target="thesis-reader">3. LiDAR Odometry</a></li>
  <li><a href="{{ thesis_pdf }}#page=27" target="thesis-reader">4. Kalman Filter</a></li>
  <li><a href="{{ thesis_pdf }}#page=34" target="thesis-reader">5. Experimental Setup</a></li>
  <li><a href="{{ thesis_pdf }}#page=36" target="thesis-reader">6. Result</a></li>
  <li><a href="{{ thesis_pdf }}#page=43" target="thesis-reader">7. Conclusion</a></li>
  <li><a href="{{ thesis_pdf }}#page=44" target="thesis-reader">Bibliography</a></li>
</ul>

<h2 id="full-thesis">Full thesis</h2>
<p>The complete thesis is provided in its original PDF format, including all equations, figures and references. If the reader is not supported on your device, <a href="{{ thesis_pdf }}" target="_blank" rel="noopener">open the PDF directly</a>.</p>
<iframe class="thesis-reader" name="thesis-reader" title="Full text of Mobile Robot Localization Based on Extended Kalman Filter" src="{{ thesis_pdf }}#view=FitH"></iframe>

<h2>Citation</h2>
<p>Ergogo, A. (2021). <em>Mobile Robot Localization Based on Extended Kalman Filter</em> [Master’s thesis, Wrocław University of Science and Technology].</p>
<details class="citation"><summary>BibTeX</summary>
<pre>@mastersthesis{ergogo2021localization,
  author = {Ergogo, Amanuel},
  title = {Mobile Robot Localization Based on Extended Kalman Filter},
  school = {Wrocław University of Science and Technology},
  year = {2021},
  url = {https://amanuelergogo.com/publications/msc-mobile-robot-localization/}
}</pre>
</details>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"Thesis","name":"Mobile Robot Localization Based on Extended Kalman Filter","author":{"@type":"Person","name":"Amanuel Ergogo","url":"https://amanuelergogo.com/"},"inSupportOf":"Master of Science","datePublished":"2021","sourceOrganization":{"@type":"CollegeOrUniversity","name":"Wrocław University of Science and Technology"},"url":"https://amanuelergogo.com/publications/msc-mobile-robot-localization/","encoding":{"@type":"MediaObject","contentUrl":"https://amanuelergogo.com/assets/portfolio/msc-localization/msc-thesis.pdf","encodingFormat":"application/pdf"}}
</script>

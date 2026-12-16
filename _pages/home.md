---
title: Home
layout: portfolio
permalink: /
---
<section class="intro intro-v4" aria-labelledby="intro-name">
  <div class="intro-copy">
    <h1 id="intro-name">Amanuel Ergogo</h1>
    <p class="role">Ph.D. student · <a href="https://therarelab.com/people/amanuel-ergogo/">RARE Lab</a> · University of South Florida</p>
    <p class="mission">Robot learning for reliable human–robot collaboration.</p>
    <p>I study how robots learn from people, how learned skills fail, and how robots can adapt during shared tasks. I work with <a href="https://zhaohanphd.com/">Zhao Han</a> and previously developed healthcare robotics at <a href="https://sano.science/">Sano</a> in Poland.</p>
    <div class="contact-links"><a class="primary-link" href="{{ '/Resume_AE.pdf' | relative_url }}">Download CV</a><a href="mailto:aergogo@usf.edu">Email</a><a href="https://github.com/AmanuelErgogo">GitHub</a><a href="https://www.linkedin.com/in/amanuel-ergogo-9506631a8/">LinkedIn</a><a href="https://dblp.org/pid/376/9305.html">DBLP</a></div>
  </div>
  <div class="portrait-wrap"><img class="portrait" src="/assets/portfolio/portrait.jpg" alt="Amanuel Ergogo" width="360" height="360" fetchpriority="high"></div>
</section>
<section class="section selected-research" id="research">
  <div class="section-heading"><h2>Selected research</h2><a href="{{ '/publications/' | relative_url }}">All publications →</a></div>
  <article class="feature">
    <div class="feature-copy">
      <p class="venue">ACM/IEEE HRI 2027 · Accepted full paper</p>
      <h3><a href="https://robot-learning-failure-analysis.therarelab.com/">How do learned robot policies perform when collaborating with people?</a></h3>
      <p>We studied ACT and Diffusion Policy in 288 collaborative manipulation trials with 32 participants. The failure taxonomy reveals where robot behavior breaks down and informs the design of more reliable partners.</p>
      <div class="results" role="group" aria-label="Task success rates reported in the study">
        <p class="results-heading">Task success <span>Human–human vs. human–robot</span></p>
        <div class="result-row"><span>Human–human</span><span class="result-track"><span style="width:99%"></span></span><strong>99%</strong></div>
        <div class="result-row"><span>ACT</span><span class="result-track"><span style="width:81%"></span></span><strong>81%</strong></div>
        <div class="result-row"><span>Diffusion</span><span class="result-track"><span style="width:75%"></span></span><strong>75%</strong></div>
      </div>
      <div class="work-links"><a class="action-main" href="https://robot-learning-failure-analysis.therarelab.com/">Project &amp; results →</a><a href="https://arxiv.org/abs/2612.19197">Paper</a><a href="https://github.com/TheRARELab/robot-learning-failure-analysis">Code &amp; data</a><a href="https://huggingface.co/spaces/therarelab/hrc-experiment-explorer">Data explorer</a></div>
    </div>
    <figure class="feature-figure"><a href="https://robot-learning-failure-analysis.therarelab.com/" aria-label="Explore human–robot collaboration study"><img src="/assets/portfolio/hrc-collaboration.jpg" alt="Participant and robot arm retrieving medicine bottles at the same shared workstation" width="900" height="1200"></a><figcaption>Human–robot collaboration in a medication kitting task.</figcaption></figure>
  </article>
  <div class="research-grid">
    <article class="research-card">
      <a class="research-image" href="https://amanuelergogo.github.io/VERAGMIL/" aria-label="Explore VERAGMIL"><img src="/assets/portfolio/veragmil-scooping.jpg" alt="Simulated robot scooping green beans from a bowl" width="1280" height="720" loading="lazy"></a>
      <div class="research-card-copy"><p class="venue">IEEE/RSJ IROS 2025</p><h3><a href="https://amanuelergogo.github.io/VERAGMIL/">VERAGMIL</a></h3><p class="card-subtitle">Learning contact-rich manipulation</p><p>VR demonstrations improved learning for granular scooping and transport compared with 3D space mouse demonstrations.</p><div class="work-links"><a class="action-main" href="https://amanuelergogo.github.io/VERAGMIL/">Project →</a><a href="https://arxiv.org/abs/2608.18258">Paper</a><a href="https://github.com/AmanuelErgogo/VERAGMIL">Code</a></div></div>
    </article>
    <article class="research-card">
      <a class="research-image" href="https://amanuelergogo.github.io/vr-robot-control-interface/" aria-label="Explore VR robot control interface"><img src="/assets/portfolio/vr.png" alt="Physical xArm robot, simulated workspace on a monitor, and operator using VR controllers" width="980" height="506" loading="lazy"></a>
      <div class="research-card-copy"><p class="venue">Research software · IEEE RAS poster</p><h3><a href="https://amanuelergogo.github.io/vr-robot-control-interface/">VR Robot Control Interface</a></h3><p class="card-subtitle">Teaching robots through immersive interfaces</p><p>Unity and ROS interface for demonstration collection, tested in simulation and on a physical xArm7. Research prototype.</p><div class="work-links"><a class="action-main" href="https://amanuelergogo.github.io/vr-robot-control-interface/">Project →</a><a href="https://github.com/AmanuelErgogo/vr-robot-control-interface">Code</a><a href="https://www.youtube.com/watch?v=nnZ88tiQztM">Demo</a></div></div>
    </article>
  </div>
  <article class="compact-work"><div><p class="venue">IEEE VR 2024</p><h3><a href="https://doi.org/10.1109/VRW62533.2024.00137">HiLoTEL</a></h3><p>Human-in-the-loop robot learning and intervention through a digital twin.</p></div><div class="work-links"><a href="https://doi.org/10.1109/VRW62533.2024.00137">Paper</a><a href="https://github.com/AmanuelErgogo/hilotel">Code</a></div></article>
</section>
<section class="section" id="directions"><div class="section-heading"><h2>Research directions</h2><a href="{{ '/research/' | relative_url }}">Research agenda →</a></div><div class="direction-grid">
  <article><span class="direction-num">01 / Learn</span><h3>Robot learning from people</h3><p>Demonstrations, simulation and contact-rich manipulation.</p></article>
  <article><span class="direction-num">02 / Evaluate</span><h3>Collaborative policy reliability</h3><p>Empirical evaluation, failure analysis and intent explanation.</p></article>
  <article><span class="direction-num">03 / Adapt</span><h3>Adaptive robot coordination</h3><p>Progress monitoring, recovery and long-horizon collaboration.</p></article>
</div></section>
<section class="section" id="news"><div class="section-heading"><h2>Recent updates</h2></div><dl class="news">
<dt>Dec 2026</dt><dd><a href="https://arxiv.org/abs/2612.19197">Collaboration performance and failure taxonomy paper</a> accepted to HRI 2027.</dd>
<dt>May 2026</dt><dd><a href="https://therarelab.com/publications/icra26srra-towards-contextual-robot-intent-explanation-for-hierarchical-visionlanguageaction-collaboration/">Contextual robot intent explanation</a> at the ICRA SRRA workshop.</dd>
<dt>2025</dt><dd><a href="https://arxiv.org/abs/2608.18258">VERAGMIL</a> at IROS 2025; embodied-agent intent explanation at the ICRA HCRL workshop.</dd>
</dl></section>
<section class="section contact-section" id="contact"><h2>Let's collaborate</h2><p>Interested in reliable robot learning, collaborative manipulation, or adaptive autonomy?</p><div class="contact-links"><a class="primary-link" href="mailto:aergogo@usf.edu">Email me</a><a href="{{ '/resources/' | relative_url }}">Code &amp; datasets</a><a href="{{ '/experience/' | relative_url }}">Experience</a></div></section>

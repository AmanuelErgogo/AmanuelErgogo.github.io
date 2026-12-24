---
title: Home
description: Amanuel Ergogo researches robot learning, human–robot interaction, and reliable long-horizon collaborative manipulation at the University of South Florida.
layout: portfolio
permalink: /
---
<div class="portfolio-home">
<section class="intro portfolio-hero" aria-labelledby="intro-name">
  <div class="intro-identity">
    <h1 id="intro-name">Amanuel Ergogo</h1>
    <p class="role">PhD student · <a href="https://therarelab.com/people/amanuel-ergogo/">RARE Lab</a> · University of South Florida</p>
  </div>
  <div class="portrait-wrap"><img class="portrait" src="/assets/portfolio/portrait.jpg" alt="Amanuel Ergogo" width="360" height="360" fetchpriority="high"></div>
  <div class="intro-bio">
    <h2 class="mission">Robot learning for reliable manipulation</h2>
    <p>I develop vision–language–action (VLA) systems for long-horizon collaborative manipulation. I study how robots can use execution history to recover from failures and recognize when a person or another robot has already completed a step.</p>
    <p>I’ve spent over four years at <a href="https://sano.science/">Sano</a> and USF building simulators and teleoperation tools, collecting demonstrations and <a href="/about/#robot-learning">evaluating robot policies</a>. At USF, I trained and deployed π0.5, SmolVLA, ACT and Diffusion Policy on a robot arm to assemble medication kits.</p>
  </div>
  <div class="contact-links"><a class="primary-link" href="{{ '/Resume_AE.pdf' | relative_url }}">Résumé (PDF)</a><a href="mailto:aergogo@usf.edu">Email</a><a href="https://github.com/AmanuelErgogo">GitHub</a><a href="https://www.linkedin.com/in/amanuel-ergogo-9506631a8/">LinkedIn</a><a href="https://scholar.google.com/citations?user=dVzqfFkAAAAJ&amp;hl=en">Google Scholar</a></div>
  <div class="intro-adoption portfolio-impact">
    <a class="impact-number" href="/resources/#open-source-impact"><strong data-hub="downloads-short">56K+</strong><span>Lifetime downloads</span></a>
    <div class="impact-context"><p>Across RARE Lab datasets and models I contributed to. Hugging Face used datasets I developed to pretrain <a href="https://arxiv.org/html/2506.01844">SmolVLA</a>.</p><a href="/resources/#downstream-research">See how others use this work →</a></div>
  </div>
</section>

<section class="section selected-research" id="research" aria-labelledby="selected-title">
  <div class="section-heading"><h2 id="selected-title">Selected projects</h2><a href="/projects/">All projects →</a></div>
  <article class="feature portfolio-parc" id="parc">
    <div class="feature-copy">
      <p class="venue">PARC · Ongoing research</p>
      <h3><a href="/projects/#adaptive-execution">Adaptive execution for long-horizon manipulation</a></h3>
      <p>I developed PARC to help robots recover from skill failures and adapt to changes made by people or other robots. Its vision–language planner uses execution history and verified task outcomes to decide whether to retry a skill, skip a completed subtask or revise the plan.</p>
      <div class="work-links"><a href="/projects/#adaptive-execution">Progress-VLA and PARC-Sim →</a></div>
    </div>
    <div class="parc-result">
      <strong>19.4%</strong>
      <span class="result-label">Improvement in task progress</span>
      <p>Preliminary experiments compared with a VLA baseline without execution history.</p>
    </div>
  </article>
  <article class="feature portfolio-hrc">
    <div class="hrc-top">
      <div class="feature-copy">
        <p class="venue">ACM/IEEE HRI 2027 · Accepted full paper</p>
        <h3><a href="https://robot-learning-failure-analysis.therarelab.com/">How do learned robot policies perform alongside people?</a></h3>
        <p>I evaluated ACT and Diffusion Policy with 32 participants across 288 medication-kitting trials. On successful trials, human–robot teams finished faster than human pairs.</p>
      <div class="work-links"><a class="action-main" href="https://robot-learning-failure-analysis.therarelab.com/">Project page</a><a href="https://arxiv.org/abs/2612.19197">Paper</a><a href="https://github.com/TheRARELab/robot-learning-failure-analysis"><img class="link-icon" src="/assets/portfolio/github.svg" alt="" width="16" height="16">Code</a><a href="https://huggingface.co/collections/therarelab/collaboration-failures-hri-2027-6b171997607c3c0b24aa9fb2" title="Hugging Face collection"><span class="link-icon" aria-hidden="true">🤗</span>Datasets &amp; models</a></div>
      </div>
      <figure class="success-figure" aria-labelledby="success-title">
        <figcaption id="success-title">Task success by team</figcaption>
        <div class="success-chart">
          <div class="success-row"><span>Human–human</span><span class="success-track" aria-hidden="true"><i style="width:99%"></i></span><strong>99%</strong></div>
          <div class="success-row"><span>Human–ACT</span><span class="success-track" aria-hidden="true"><i style="width:81%"></i></span><strong>81%</strong></div>
          <div class="success-row"><span>Human–Diffusion</span><span class="success-track" aria-hidden="true"><i style="width:75%"></i></span><strong>75%</strong></div>
        </div>
        <div class="chart-scale" aria-hidden="true"><span>0%</span><span>100%</span></div>
      </figure>
    </div>
    <figure class="feature-figure taxonomy-figure">
      {% assign hrc = site.data.projects | where: "id", "policy-evaluation" | first %}
      {% include portfolio-preview.html preview=hrc.preview %}
      <figcaption>We identified six types of collaboration failure from video recordings.</figcaption>
    </figure>
  </article>
  <div class="portfolio-project-grid">
    <article class="research-card portfolio-card">
      <div class="research-image">
        {% assign veragmil = site.data.projects | where: "id", "veragmil" | first %}
        {% include portfolio-preview.html preview=veragmil.preview %}
      </div>
      <div class="research-card-copy"><p class="venue">IEEE/RSJ IROS 2025</p><h3><a href="https://amanuelergogo.com/VERAGMIL/">VERAGMIL</a></h3><p class="card-subtitle">Learning contact-rich manipulation</p><p>I built an Isaac Sim environment for granular scooping and transport. Policies trained on VR demonstrations outperformed those trained on 3D mouse demonstrations.</p><div class="work-links"><a class="action-main" href="https://amanuelergogo.com/VERAGMIL/">Project page</a><a href="https://arxiv.org/abs/2608.18258">Paper</a><a href="https://github.com/AmanuelErgogo/VERAGMIL"><img class="link-icon" src="/assets/portfolio/github.svg" alt="" width="16" height="16">Code</a></div></div>
    </article>
  <article class="feature feature-secondary portfolio-card bloom-card">
    <figure class="feature-figure research-image"><a class="figure-link" href="https://therarelab.com/publications/hri27bloom-alpha-a-sociofunctional-robot-platform-for-robot-learning-and-projected-ar/" aria-label="Open the Bloom Alpha paper page"><img src="https://i0.wp.com/therarelab.com/wp-content/uploads/2026/12/Bloom-Alpha.jpg?w=1600&amp;ssl=1" alt="Bloom Alpha robot with labeled expressive head, forehead camera, chest touchscreen, two arms and wrist cameras, next to panels on embodied social interaction, learned physical interaction and situated communication" width="1600" height="451" loading="lazy"></a></figure>
    <div class="feature-copy">
      <p class="venue">ACM/IEEE HRI 2027 · Interactivity demonstration paper, accepted</p>
      <h3><a href="https://therarelab.com/publications/hri27bloom-alpha-a-sociofunctional-robot-platform-for-robot-learning-and-projected-ar/">Bloom Alpha</a></h3>
      <p class="card-subtitle">Bimanual manipulation and projected augmented reality</p>
      <p>Bloom Alpha learns two-arm manipulation tasks from demonstrations. A head-mounted projector highlights the object the robot will act on next.</p>
      <div class="work-links"><a class="action-main" href="https://therarelab.com/publications/hri27bloom-alpha-a-sociofunctional-robot-platform-for-robot-learning-and-projected-ar/">Project overview</a></div>
    </div>

  </article>
  <article class="hilotel-project portfolio-card">
    <div class="research-image">
      {% assign hilotel = site.data.projects | where: "id", "hilotel" | first %}
      {% include portfolio-preview.html preview=hilotel.preview %}
    </div>
    <div class="hilotel-copy"><p class="venue">IEEE VR Workshops 2024 · Poster</p><h3><a href="https://doi.org/10.1109/VRW62533.2024.00137">HiLoTEL</a></h3><p>I built a VR interface that lets an operator intervene through a digital twin. With assistance, the robot completed 14 of 15 trials, matching manual teleoperation while leaving the operator hands-free for 71% of execution time.</p><div class="work-links"><a class="action-main" href="https://sites.google.com/view/hilotel/home">Project page</a><a href="https://doi.org/10.1109/VRW62533.2024.00137">Paper</a><a href="https://github.com/AmanuelErgogo/hilotel"><img class="link-icon" src="/assets/portfolio/github.svg" alt="" width="16" height="16">Code</a></div></div>
  </article>
    <article class="research-card portfolio-card">
      <div class="research-image">
        {% assign teleoperation = site.data.projects | where: "id", "teleoperation" | first %}
        {% include portfolio-preview.html preview=teleoperation.preview %}
      </div>
      <div class="research-card-copy"><p class="venue">Research software · IEEE RAS poster</p><h3><a href="https://amanuelergogo.com/vr-robot-control-interface/">VR Robot Control Interface</a></h3><p class="card-subtitle">Teaching robots through immersive interfaces</p><p>I built a Unity and ROS 2 interface for collecting manipulation demonstrations in simulation and on a physical xArm7.</p><div class="work-links"><a class="action-main" href="https://amanuelergogo.com/vr-robot-control-interface/">Project page</a><a href="https://github.com/AmanuelErgogo/vr-robot-control-interface/blob/main/docs/poster.pdf">Poster</a><a href="https://github.com/AmanuelErgogo/vr-robot-control-interface"><img class="link-icon" src="/assets/portfolio/github.svg" alt="" width="16" height="16">Code</a></div></div>
    </article>
  </div>
</section>

<section class="section" id="news"><div class="section-heading"><h2>Recent updates</h2></div><dl class="news">
<dt>Dec 2026</dt><dd><a href="https://therarelab.com/publications/hri27bloom-alpha-a-sociofunctional-robot-platform-for-robot-learning-and-projected-ar/">Bloom Alpha</a> accepted to the HRI 2027 Interactivity track.</dd>
<dt>Dec 2026</dt><dd><a href="https://arxiv.org/abs/2612.19197">Collaboration performance and failure taxonomy paper</a> accepted to HRI 2027 (24.8% acceptance rate).</dd>
<dt>May 2026</dt><dd><a href="https://therarelab.com/publications/icra26srra-towards-contextual-robot-intent-explanation-for-hierarchical-visionlanguageaction-collaboration/">Contextual robot intent explanation</a> at the ICRA SRRA workshop.</dd>
<dt>2025</dt><dd><a href="https://arxiv.org/abs/2608.18258">VERAGMIL</a> at IROS 2025; embodied-agent intent explanation at the ICRA HCRL workshop.</dd>
</dl></section>
<section class="section contact-section" id="contact"><h2>Contact</h2><p>I’m interested in research internships in robot learning and manipulation. I also welcome collaborations on policy evaluation and failure recovery.</p><div class="contact-links"><a class="primary-link" href="mailto:aergogo@usf.edu">Email me</a><a href="{{ '/resources/' | relative_url }}">Code, data &amp; models</a></div></section>

</div>

<script defer src="{{ '/assets/portfolio/hub-stats.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
<script defer src="{{ '/assets/portfolio/project-motion.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>

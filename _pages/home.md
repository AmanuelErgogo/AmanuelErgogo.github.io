---
title: Home
description: Amanuel Ergogo researches robot learning, human–robot interaction, and reliable long-horizon collaborative manipulation at the University of South Florida.
layout: portfolio
permalink: /
---
<section class="intro intro-v4 intro-profile" aria-labelledby="intro-name">
  <div class="intro-identity">
    <h1 id="intro-name">Amanuel Ergogo</h1>
    <p class="role">Ph.D. student · <a href="https://therarelab.com/people/amanuel-ergogo/">RARE Lab</a> · University of South Florida</p>
  </div>
  <div class="portrait-wrap"><img class="portrait" src="/assets/portfolio/portrait.jpg" alt="Amanuel Ergogo" width="360" height="360" fetchpriority="high"></div>
  <div class="intro-bio">
    <h2 class="mission">Robot learning and human–robot interaction</h2>
    <p>My research aims to enable reliable long-horizon collaborative manipulation, with a focus on the failure modes of learned policies in dynamic, interactive environments. I develop adaptive execution and failure recovery methods for vision–language–action (VLA) systems.</p>
    <p>My work spans robot learning datasets, simulation environments, imitation and reinforcement learning, real-world policy deployment, benchmarking, and human–robot studies.</p>
    <p class="intro-background">Advised by <a href="https://zhaohanphd.com/">Zhao Han</a>. Previously, I worked on healthcare robotics at <a href="https://sano.science/">Sano</a> in Poland.</p>
  </div>
  <div class="intro-adoption">
    <p><strong>Dataset and model downloads:</strong> <a href="{{ '/resources/#open-source-impact' | relative_url }}" data-hub="downloads-short">55K+</a></p>
    <p><strong>Notable uses by others:</strong> <a href="https://arxiv.org/html/2506.01844">SmolVLA</a> pretraining (Hugging Face) · <a href="https://huggingface.co/mcobzarenco/bijou-checkpoints">Bijou VLA</a> training (former CTO of <a href="https://github.com/reinfer">Re:infer</a>, acquired by UiPath) · <a href="https://github.com/chinsengi/depi">DePi</a> training dataset selection (<a href="https://topreward.github.io/webpage/">UW &amp; Ai2 affiliations</a>) · <a href="https://github.com/shoggi211/demodyne">Demodyne</a> independent evaluation.</p>
  </div>
  <div class="contact-links"><a class="primary-link" href="{{ '/Resume_AE.pdf' | relative_url }}">Download CV</a><a href="mailto:aergogo@usf.edu">Email</a><a href="https://github.com/AmanuelErgogo">GitHub</a><a href="https://www.linkedin.com/in/amanuel-ergogo-9506631a8/">LinkedIn</a><a href="https://scholar.google.com/citations?user=dVzqfFkAAAAJ&amp;hl=en">Google Scholar</a></div>
</section>
<section class="section selected-research" id="research">
  <div class="section-heading"><h2>Projects</h2></div>
  <article class="feature">
    <div class="feature-copy">
      <p class="venue">ACM/IEEE HRI 2027 · Accepted full paper</p>
      <h3><a href="https://robot-learning-failure-analysis.therarelab.com/">How do learned robot policies perform alongside people?</a></h3>
      <p>In 288 medication-kitting trials with 32 participants, human pairs succeeded 99% of the time, compared with 81% for teams using ACT and 75% for those using Diffusion Policy. Human–robot teams were faster on successful trials. We identified six types of collaboration failure.</p>
      <div class="work-links"><a class="action-main" href="https://robot-learning-failure-analysis.therarelab.com/">Project page</a><a href="https://arxiv.org/abs/2612.19197">Paper</a><a href="https://github.com/TheRARELab/robot-learning-failure-analysis"><img class="link-icon" src="/assets/portfolio/github.svg" alt="" width="16" height="16">Code</a><a href="https://huggingface.co/collections/therarelab/hrc-failures-hri-2027" title="Hugging Face collection"><span class="link-icon" aria-hidden="true">🤗</span>Datasets &amp; models</a></div>
    </div>
    <figure class="feature-figure taxonomy-figure">
      <a class="taxonomy-media" href="https://robot-learning-failure-analysis.therarelab.com/" aria-label="Explore the failure taxonomy project"><img id="failure-preview" src="/assets/portfolio/failure-taxonomy.webp" data-still="/assets/portfolio/failure-taxonomy.webp" data-animation="https://robot-learning-failure-analysis.therarelab.com/assets/failure-preview.gif" alt="Six collaboration failure categories shown through sequences of robot and human manipulation during medication kitting" width="1160" height="495"></a>
      <figcaption>Six collaboration failure categories.</figcaption>
    </figure>
  </article>
  <article class="feature feature-secondary">
    <div class="feature-copy">
      <p class="venue">ACM/IEEE HRI 2027 · Interactivity demonstration paper, accepted</p>
      <h3><a href="https://therarelab.com/publications/hri27bloom-alpha-a-sociofunctional-robot-platform-for-robot-learning-and-projected-ar/">Bloom Alpha</a></h3>
      <p class="card-subtitle">A sociofunctional robot platform for robot learning and projected AR</p>
      <p>Bloom Alpha combines conversation, two arms that learn manipulation tasks from demonstration, and a head-mounted projector that highlights objects before the robot acts. We demonstrate it in companionship, recipe, and medication-dispensing scenarios.</p>
      <div class="work-links"><a class="action-main" href="https://therarelab.com/publications/hri27bloom-alpha-a-sociofunctional-robot-platform-for-robot-learning-and-projected-ar/">Paper</a></div>
    </div>
    <figure class="feature-figure"><a class="figure-link" href="https://therarelab.com/publications/hri27bloom-alpha-a-sociofunctional-robot-platform-for-robot-learning-and-projected-ar/" aria-label="Open the Bloom Alpha paper page"><img src="https://i0.wp.com/therarelab.com/wp-content/uploads/2026/12/Bloom-Alpha.jpg?w=1600&amp;ssl=1" alt="Bloom Alpha robot with labeled expressive head, forehead camera, chest touchscreen, two arms and wrist cameras, next to panels on embodied social interaction, learned physical interaction and situated communication" width="1600" height="451" loading="lazy"></a></figure>
  </article>
  <div class="research-grid">
    <article class="research-card">
      <div class="research-image project-clip"><video muted playsinline loop preload="none" tabindex="0" data-autoplay="true" poster="/assets/portfolio/veragmil.jpg" width="1280" height="720" aria-label="VERAGMIL project overview showing robotic scooping and transport of different granular materials"><source src="https://raw.githubusercontent.com/AmanuelErgogo/VERAGMIL/0710bbc2d5b579f736bb13f26a1a81a4e68456b7/docs/assets/veragmil-overview.mp4" type="video/mp4"><a href="https://amanuelergogo.github.io/VERAGMIL/">Watch the project demonstration</a></video></div>
      <div class="research-card-copy"><p class="venue">IEEE/RSJ IROS 2025</p><h3><a href="https://amanuelergogo.github.io/VERAGMIL/">VERAGMIL</a></h3><p class="card-subtitle">Learning contact-rich manipulation</p><p>Robots learned to scoop and transport granular materials more successfully from VR demonstrations than from demonstrations recorded with a 3D mouse.</p><div class="work-links"><a class="action-main" href="https://amanuelergogo.github.io/VERAGMIL/">Project page</a><a href="https://arxiv.org/abs/2608.18258">Paper</a><a href="https://github.com/AmanuelErgogo/VERAGMIL"><img class="link-icon" src="/assets/portfolio/github.svg" alt="" width="16" height="16">Code</a></div></div>
    </article>
    <article class="research-card">
      <div class="research-image project-clip"><video muted playsinline loop preload="none" tabindex="0" data-autoplay="true" poster="/assets/portfolio/vr.webp" width="980" height="506" aria-label="VR robot control project collage: real-time control, pick and place, stacking and insertion"><source src="https://raw.githubusercontent.com/AmanuelErgogo/vr-robot-control-interface/f69ff946c207673531c68e9ffee232b226e72a49/assets/vr-robot-collage-realtime.mp4" type="video/mp4"><a href="https://www.youtube.com/watch?v=nnZ88tiQztM">Watch the demonstration</a></video></div>
      <div class="research-card-copy"><p class="venue">Research software · IEEE RAS poster</p><h3><a href="https://amanuelergogo.github.io/vr-robot-control-interface/">VR Robot Control Interface</a></h3><p class="card-subtitle">Teaching robots through immersive interfaces</p><p>I built a Unity and ROS 2 interface for collecting manipulation demonstrations in simulation and on a physical xArm7.</p><div class="work-links"><a class="action-main" href="https://amanuelergogo.github.io/vr-robot-control-interface/">Project page</a><a href="https://github.com/AmanuelErgogo/vr-robot-control-interface/blob/main/docs/poster.pdf">Poster</a><a href="https://github.com/AmanuelErgogo/vr-robot-control-interface"><img class="link-icon" src="/assets/portfolio/github.svg" alt="" width="16" height="16">Code</a></div></div>
    </article>
  </div>
  <article class="hilotel-project">
    <div class="hilotel-figures hilotel-single">
      <figure><img src="/assets/portfolio/hilotel_experimental_setup_super_bold.webp" alt="Physical robot workspace and virtual environment with labeled pick and place positions" width="1903" height="985" loading="eager" onerror="this.closest('figure').hidden=true"><figcaption>Physical and virtual experimental environments.</figcaption></figure>
      
    </div>
    <div class="hilotel-copy"><p class="venue">IEEE VR Workshops 2024 · Poster</p><h3><a href="https://doi.org/10.1109/VRW62533.2024.00137">HiLoTEL</a></h3><p>HiLoTEL lets a person supervise a physical robot through its digital twin and take control in VR when the robot needs help.</p><div class="work-links"><a class="action-main" href="https://sites.google.com/view/hilotel/home">Project page</a><a href="https://doi.org/10.1109/VRW62533.2024.00137">Paper</a><a href="https://github.com/AmanuelErgogo/hilotel"><img class="link-icon" src="/assets/portfolio/github.svg" alt="" width="16" height="16">Code</a></div></div>
  </article>
</section>
{% comment %} Hidden until the Research and Experience pages are ready. Remove this line and the matching endcomment line to restore.
<section class="section" id="directions"><div class="section-heading"><h2>Research directions</h2><a href="{{ '/research/' | relative_url }}">Research agenda →</a></div><div class="direction-grid">
  <article><span class="direction-num">01 / Learn</span><h3>Robot learning from people</h3><p>I build VR interfaces and robot learning datasets to study how demonstration quality affects imitation learning.</p></article>
  <article><span class="direction-num">02 / Evaluate</span><h3>Policy evaluation in shared tasks</h3><p>I combine controlled benchmarks with user studies to identify where policies fail and how people respond.</p></article>
  <article><span class="direction-num">03 / Adapt</span><h3>Long-horizon execution</h3><p>I investigate how robots can use execution history to decide when to retry an action or revise a plan.</p></article>
</div></section>
<section class="section" id="robotics-systems">
  <div class="section-heading"><h2>Robotics engineering</h2><a href="{{ '/experience/' | relative_url }}">Experience →</a></div>
  <p>I’ve integrated robot hardware and sensors, developed state estimation and perception algorithms, and built simulators and Gym environments for training custom robots with reinforcement learning.</p>
</section>
{% endcomment %}
<section class="section" id="news"><div class="section-heading"><h2>Recent updates</h2></div><dl class="news">
<dt>Dec 2026</dt><dd><a href="https://therarelab.com/publications/hri27bloom-alpha-a-sociofunctional-robot-platform-for-robot-learning-and-projected-ar/">Bloom Alpha</a> accepted to the HRI 2027 Interactivity track.</dd>
<dt>Dec 2026</dt><dd><a href="https://arxiv.org/abs/2612.19197">Collaboration performance and failure taxonomy paper</a> accepted to HRI 2027 (24.8% acceptance rate).</dd>
<dt>May 2026</dt><dd><a href="https://therarelab.com/publications/icra26srra-towards-contextual-robot-intent-explanation-for-hierarchical-visionlanguageaction-collaboration/">Contextual robot intent explanation</a> at the ICRA SRRA workshop.</dd>
<dt>2025</dt><dd><a href="https://arxiv.org/abs/2608.18258">VERAGMIL</a> at IROS 2025; embodied-agent intent explanation at the ICRA HCRL workshop.</dd>
</dl></section>
<section class="section contact-section" id="contact"><h2>Let's collaborate</h2><p>Interested in reliable robot learning, collaborative manipulation, or adaptive autonomy?</p><div class="contact-links"><a class="primary-link" href="mailto:aergogo@usf.edu">Email me</a><a href="{{ '/resources/' | relative_url }}">Code &amp; datasets</a></div></section>

<script defer src="{{ '/assets/portfolio/hub-stats.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
<script>
(function(){const img=document.getElementById('failure-preview');const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');if(img){let playing=false,failed=false;function setPlaying(next){if(next===playing)return;playing=next;img.src=next?img.dataset.animation:img.dataset.still;}img.addEventListener('error',()=>{if(playing){failed=true;setPlaying(false);}});let inView=true;function sync(){setPlaying(inView&&!reduced.matches&&!failed);}if('IntersectionObserver' in window){inView=false;const obs=new IntersectionObserver(items=>{for(const item of items){inView=item.isIntersecting;sync();}},{threshold:.15});obs.observe(img);}else sync();reduced.addEventListener?.('change',sync);}const clips=[...document.querySelectorAll('.project-clip video[data-autoplay]')];const visible=new Set(),userPaused=new WeakSet(),autoPause=new WeakSet();function pauseOffscreen(v){if(!v.paused){autoPause.add(v);v.pause();}}function maybePlay(v){if(!reduced.matches&&!userPaused.has(v)){v.muted=true;v.play().catch(()=>{});}}clips.forEach(v=>{const toggle=()=>{if(v.paused){userPaused.delete(v);v.play().catch(()=>{});}else v.pause();};v.addEventListener('click',toggle);v.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});v.addEventListener('pause',()=>{if(autoPause.has(v)){autoPause.delete(v);return;}if(visible.has(v))userPaused.add(v);});v.addEventListener('play',()=>userPaused.delete(v));});if('IntersectionObserver'in window){const clipObserver=new IntersectionObserver(items=>items.forEach(item=>{const v=item.target;if(item.isIntersecting){visible.add(v);maybePlay(v);}else{visible.delete(v);pauseOffscreen(v);}}),{threshold:.15});clips.forEach(v=>clipObserver.observe(v));}else{clips.forEach(v=>{visible.add(v);maybePlay(v);});}reduced.addEventListener?.('change',()=>{clips.forEach(v=>{if(reduced.matches)pauseOffscreen(v);else if(visible.has(v))maybePlay(v);});});})();
</script>

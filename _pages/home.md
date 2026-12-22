---
title: Home
description: Amanuel Ergogo researches robot learning, human–robot interaction, and reliable long-horizon collaborative manipulation at the University of South Florida.
layout: portfolio
permalink: /
---
<section class="intro intro-v4 intro-profile" aria-labelledby="intro-name">
  <div class="intro-identity">
    <h1 id="intro-name">Amanuel Ergogo</h1>
    <p class="role">PhD student · <a href="https://therarelab.com/people/amanuel-ergogo/">RARE Lab</a> · University of South Florida · Expected Dec 2027</p>
  </div>
  <div class="portrait-wrap"><img class="portrait" src="/assets/portfolio/portrait.jpg" alt="Amanuel Ergogo" width="360" height="360" fetchpriority="high"></div>
  <div class="intro-bio">
    <h2 class="mission">Robot learning for reliable manipulation</h2>
    <p>I develop vision–language–action (VLA) systems for long-horizon collaborative manipulation. I study how robots can recover from failed actions and adapt when a person or another robot changes the task.</p>
    <p>I have over four years of experience across the <a href="/about/#robot-learning">robot learning pipeline</a> at <a href="https://sano.science/">Sano</a> in Poland and at USF. I use simulation to improve reachability and dexterity, build teleoperation interfaces and datasets for custom tasks, and train policies for real robots. At USF, I deployed π0.5, SmolVLA, ACT and Diffusion Policy on a physical arm and studied how ACT and Diffusion Policy fail during collaborative manipulation.</p>
  </div>
  <div class="intro-adoption">
    <p>Hugging Face used datasets I developed to pretrain <a href="https://arxiv.org/html/2506.01844">SmolVLA</a>. RARE Lab datasets and models I contributed to have reached <a href="/resources/#open-source-impact"><strong data-hub="downloads-short">56K+</strong> downloads</a>. <a href="/resources/#downstream-research">See how others use this work</a></p>
  </div>
  <div class="contact-links"><a class="primary-link" href="{{ '/Resume_AE.pdf' | relative_url }}">Résumé (PDF)</a><a href="mailto:aergogo@usf.edu">Email</a><a href="https://github.com/AmanuelErgogo">GitHub</a><a href="https://www.linkedin.com/in/amanuel-ergogo-9506631a8/">LinkedIn</a><a href="https://scholar.google.com/citations?user=dVzqfFkAAAAJ&amp;hl=en">Google Scholar</a></div>
</section>
<section class="section selected-research" id="research">
  <div class="section-heading"><h2>Selected projects</h2><a href="/projects/">All projects →</a></div>
  <article class="feature" id="parc">
    <div class="feature-copy">
      <p class="venue">PARC · Ongoing research</p>
      <h3>Should a robot retry a failed step or move on?</h3>
      <p>If a robot misses a grasp and a teammate picks up the object, retrying the grasp would duplicate work. I developed PARC to help a vision–language planner use execution history to decide what to do next.</p>
      <p>In preliminary experiments, PARC improved <strong>task progress by 19.4%</strong> over a VLA baseline without execution history.</p>
      <div class="work-links"><a href="/projects/#adaptive-execution">Progress-VLA and PARC-Sim</a></div>
    </div>
  </article>
  <article class="feature">
    <div class="feature-copy">
      <p class="venue">ACM/IEEE HRI 2027 · Accepted full paper</p>
      <h3><a href="https://robot-learning-failure-analysis.therarelab.com/">How do learned robot policies perform alongside people?</a></h3>
      <p>I evaluated ACT and Diffusion Policy with 32 participants across 288 medication-kitting trials. Human pairs succeeded in 99% of trials, compared with 81% for human–ACT teams and 75% for human–Diffusion Policy teams. On successful trials, human–robot teams finished faster.</p>
      <div class="work-links"><a class="action-main" href="https://robot-learning-failure-analysis.therarelab.com/">Project page</a><a href="https://arxiv.org/abs/2612.19197">Paper</a><a href="https://github.com/TheRARELab/robot-learning-failure-analysis"><img class="link-icon" src="/assets/portfolio/github.svg" alt="" width="16" height="16">Code</a><a href="https://huggingface.co/collections/therarelab/collaboration-failures-hri-2027-6b171997607c3c0b24aa9fb2" title="Hugging Face collection"><span class="link-icon" aria-hidden="true">🤗</span>Datasets &amp; models</a></div>
    </div>
    <figure class="feature-figure taxonomy-figure">
      <a class="taxonomy-media" href="https://robot-learning-failure-analysis.therarelab.com/" aria-label="Explore the failure taxonomy project"><img id="failure-preview" src="/assets/portfolio/failure-taxonomy.webp" data-still="/assets/portfolio/failure-taxonomy.webp" data-animation="https://robot-learning-failure-analysis.therarelab.com/assets/failure-preview.gif" alt="Six collaboration failure categories shown through sequences of robot and human manipulation during medication kitting" width="1160" height="495"></a>
      <figcaption>We identified six types of collaboration failure from video recordings.</figcaption>
    </figure>
  </article>
  <div class="research-grid">
    <article class="research-card">
      <div class="research-image project-clip"><video muted playsinline loop preload="none" tabindex="0" data-autoplay="true" poster="/assets/portfolio/veragmil.jpg" width="1280" height="720" aria-label="VERAGMIL project overview showing robotic scooping and transport of different granular materials"><source src="https://raw.githubusercontent.com/AmanuelErgogo/VERAGMIL/0710bbc2d5b579f736bb13f26a1a81a4e68456b7/docs/assets/veragmil-overview.mp4" type="video/mp4"><a href="https://amanuelergogo.com/VERAGMIL/">Watch the project demonstration</a></video></div>
      <div class="research-card-copy"><p class="venue">IEEE/RSJ IROS 2025</p><h3><a href="https://amanuelergogo.com/VERAGMIL/">VERAGMIL</a></h3><p class="card-subtitle">Learning contact-rich manipulation</p><p>I built an Isaac Sim environment for granular scooping and transport. Policies trained on VR demonstrations outperformed those trained on 3D mouse demonstrations.</p><div class="work-links"><a class="action-main" href="https://amanuelergogo.com/VERAGMIL/">Project page</a><a href="https://arxiv.org/abs/2608.18258">Paper</a><a href="https://github.com/AmanuelErgogo/VERAGMIL"><img class="link-icon" src="/assets/portfolio/github.svg" alt="" width="16" height="16">Code</a></div></div>
    </article>
</div>
  <article class="feature feature-secondary">
    <div class="feature-copy">
      <p class="venue">ACM/IEEE HRI 2027 · Interactivity demonstration paper, accepted</p>
      <h3><a href="https://therarelab.com/publications/hri27bloom-alpha-a-sociofunctional-robot-platform-for-robot-learning-and-projected-ar/">Bloom Alpha</a></h3>
      <p class="card-subtitle">Bimanual manipulation and projected augmented reality</p>
      <p>Bloom Alpha learns two-arm manipulation tasks from demonstrations. A head-mounted projector highlights the object the robot will act on next.</p>
      <div class="work-links"><a class="action-main" href="https://therarelab.com/publications/hri27bloom-alpha-a-sociofunctional-robot-platform-for-robot-learning-and-projected-ar/">Project overview</a></div>
    </div>
    <figure class="feature-figure"><a class="figure-link" href="https://therarelab.com/publications/hri27bloom-alpha-a-sociofunctional-robot-platform-for-robot-learning-and-projected-ar/" aria-label="Open the Bloom Alpha paper page"><img src="https://i0.wp.com/therarelab.com/wp-content/uploads/2026/12/Bloom-Alpha.jpg?w=1600&amp;ssl=1" alt="Bloom Alpha robot with labeled expressive head, forehead camera, chest touchscreen, two arms and wrist cameras, next to panels on embodied social interaction, learned physical interaction and situated communication" width="1600" height="451" loading="lazy"></a></figure>
  </article>
  <article class="hilotel-project">
    <div class="hilotel-figures hilotel-single">
      <figure><img src="/assets/portfolio/hilotel_experimental_setup_super_bold.webp" alt="Physical robot workspace and virtual environment with labeled pick and place positions" width="1903" height="985" loading="lazy" onerror="this.closest('figure').hidden=true"><figcaption>Physical and virtual experimental environments.</figcaption></figure>
      
    </div>
    <div class="hilotel-copy"><p class="venue">IEEE VR Workshops 2024 · Poster</p><h3><a href="https://doi.org/10.1109/VRW62533.2024.00137">HiLoTEL</a></h3><p>I built a VR interface that lets an operator intervene through a digital twin. With assistance, the robot completed 14 of 15 trials, matching manual teleoperation while leaving the operator hands-free for 71% of execution time.</p><div class="work-links"><a class="action-main" href="https://sites.google.com/view/hilotel/home">Project page</a><a href="https://doi.org/10.1109/VRW62533.2024.00137">Paper</a><a href="https://github.com/AmanuelErgogo/hilotel"><img class="link-icon" src="/assets/portfolio/github.svg" alt="" width="16" height="16">Code</a></div></div>
  </article>
  <div class="research-grid">
    <article class="research-card">
      <div class="research-image project-clip"><video muted playsinline loop preload="none" tabindex="0" data-autoplay="true" poster="/assets/portfolio/vr.webp" width="980" height="506" aria-label="VR robot control project collage: real-time control, pick and place, stacking and insertion"><source src="https://raw.githubusercontent.com/AmanuelErgogo/vr-robot-control-interface/f69ff946c207673531c68e9ffee232b226e72a49/assets/vr-robot-collage-realtime.mp4" type="video/mp4"><a href="https://www.youtube.com/watch?v=nnZ88tiQztM">Watch the demonstration</a></video></div>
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

<script defer src="{{ '/assets/portfolio/hub-stats.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
<script>
(function(){const img=document.getElementById('failure-preview');const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');if(img){let playing=false,failed=false;function setPlaying(next){if(next===playing)return;playing=next;img.src=next?img.dataset.animation:img.dataset.still;}img.addEventListener('error',()=>{if(playing){failed=true;setPlaying(false);}});let inView=true;function sync(){setPlaying(inView&&!reduced.matches&&!failed);}if('IntersectionObserver' in window){inView=false;const obs=new IntersectionObserver(items=>{for(const item of items){inView=item.isIntersecting;sync();}},{threshold:.15});obs.observe(img);}else sync();reduced.addEventListener?.('change',sync);}const clips=[...document.querySelectorAll('.project-clip video[data-autoplay]')];const visible=new Set(),userPaused=new WeakSet(),autoPause=new WeakSet();function pauseOffscreen(v){if(!v.paused){autoPause.add(v);v.pause();}}function maybePlay(v){if(!reduced.matches&&!userPaused.has(v)){v.muted=true;v.play().catch(()=>{});}}clips.forEach(v=>{const toggle=()=>{if(v.paused){userPaused.delete(v);v.play().catch(()=>{});}else v.pause();};v.addEventListener('click',toggle);v.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});v.addEventListener('pause',()=>{if(autoPause.has(v)){autoPause.delete(v);return;}if(visible.has(v))userPaused.add(v);});v.addEventListener('play',()=>userPaused.delete(v));});if('IntersectionObserver'in window){const clipObserver=new IntersectionObserver(items=>items.forEach(item=>{const v=item.target;if(item.isIntersecting){visible.add(v);maybePlay(v);}else{visible.delete(v);pauseOffscreen(v);}}),{threshold:.15});clips.forEach(v=>clipObserver.observe(v));}else{clips.forEach(v=>{visible.add(v);maybePlay(v);});}reduced.addEventListener?.('change',()=>{clips.forEach(v=>{if(reduced.matches)pauseOffscreen(v);else if(visible.has(v))maybePlay(v);});});})();
</script>

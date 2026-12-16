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
    <figure class="feature-figure taxonomy-figure">
      <a class="taxonomy-media" href="https://robot-learning-failure-analysis.therarelab.com/" aria-label="Explore the failure taxonomy project"><img id="failure-preview" src="/assets/portfolio/failure-taxonomy.png" data-still="/assets/portfolio/failure-taxonomy.png" data-animation="https://robot-learning-failure-analysis.therarelab.com/assets/failure-preview.gif" alt="Six collaboration failure categories shown through sequences of robot and human manipulation during medication kitting" width="1160" height="495"></a>
      <figcaption>Six collaboration failure categories · original project visualization.</figcaption>
      <button id="failure-toggle" class="media-toggle" type="button" aria-controls="failure-preview" aria-pressed="false" hidden>Play animation</button>
    </figure>
  </article>
  <div class="research-grid">
    <article class="research-card">
      <div class="research-image project-clip"><video controls muted playsinline loop preload="none" data-autoplay="true" poster="/assets/portfolio/veragmil.jpg" width="1280" height="720" aria-label="VERAGMIL project overview showing robotic scooping and transport of different granular materials"><source src="https://raw.githubusercontent.com/AmanuelErgogo/VERAGMIL/0710bbc2d5b579f736bb13f26a1a81a4e68456b7/docs/assets/veragmil-overview.mp4" type="video/mp4"><a href="https://amanuelergogo.github.io/VERAGMIL/">Watch the project demonstration</a></video></div>
      <div class="research-card-copy"><p class="venue">IEEE/RSJ IROS 2025</p><h3><a href="https://amanuelergogo.github.io/VERAGMIL/">VERAGMIL</a></h3><p class="card-subtitle">Learning contact-rich manipulation</p><p>VR demonstrations improved learning for granular scooping and transport compared with 3D space mouse demonstrations.</p><div class="work-links"><a class="action-main" href="https://amanuelergogo.github.io/VERAGMIL/">Project →</a><a href="https://arxiv.org/abs/2608.18258">Paper</a><a href="https://github.com/AmanuelErgogo/VERAGMIL">Code</a></div></div>
    </article>
    <article class="research-card">
      <div class="research-image project-clip"><video controls muted playsinline loop preload="none" data-autoplay="true" poster="/assets/portfolio/vr.png" width="980" height="506" aria-label="VR robot control project collage: real-time control, pick and place, stacking and insertion"><source src="https://raw.githubusercontent.com/AmanuelErgogo/vr-robot-control-interface/f69ff946c207673531c68e9ffee232b226e72a49/assets/vr-robot-collage-realtime.mp4" type="video/mp4"><a href="https://www.youtube.com/watch?v=nnZ88tiQztM">Watch the demonstration</a></video></div>
      <div class="research-card-copy"><p class="venue">Research software · IEEE RAS poster</p><h3><a href="https://amanuelergogo.github.io/vr-robot-control-interface/">VR Robot Control Interface</a></h3><p class="card-subtitle">Teaching robots through immersive interfaces</p><p>Unity and ROS interface for demonstration collection, tested in simulation and on a physical xArm7. Research prototype.</p><div class="work-links"><a class="action-main" href="https://amanuelergogo.github.io/vr-robot-control-interface/">Project →</a><a href="https://github.com/AmanuelErgogo/vr-robot-control-interface">Code</a><a href="https://www.youtube.com/watch?v=nnZ88tiQztM">Demo</a></div></div>
    </article>
  </div>
  <article class="work hilotel-work"><a class="work-media hilotel-media" href="https://sites.google.com/view/hilotel/home" hidden><img src="/assets/portfolio/hilotel_experimental_setup_super_bold.png" alt="Physical xArm robot and its virtual environment, showing the pick and place positions and distractor objects" width="1903" height="985" loading="lazy"></a><div><p class="venue">IEEE VR 2024</p><h3><a href="https://doi.org/10.1109/VRW62533.2024.00137">HiLoTEL</a></h3><p>Human-in-the-loop robot learning and intervention through a digital twin.</p><div class="work-links"><a href="https://doi.org/10.1109/VRW62533.2024.00137">Paper</a><a href="https://github.com/AmanuelErgogo/hilotel">Code</a><a href="https://sites.google.com/view/hilotel/home">Project &amp; video</a></div></div></article>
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

<script>
(function(){const img=document.getElementById('failure-preview'),btn=document.getElementById('failure-toggle');if(!img||!btn)return;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');let playing=false,manual=false;function setPlaying(next){playing=next;img.src=next?img.dataset.animation:img.dataset.still;btn.textContent=next?'Pause animation':'Play animation';btn.setAttribute('aria-pressed',String(next));}btn.hidden=false;btn.addEventListener('click',()=>{manual=true;setPlaying(!playing);});img.addEventListener('error',()=>{if(playing){manual=true;setPlaying(false);}});if(!reduced.matches){if('IntersectionObserver' in window){const obs=new IntersectionObserver(items=>{for(const item of items){if(!manual&&item.isIntersecting&&!playing)setPlaying(true);else if(!item.isIntersecting&&playing&&!manual)setPlaying(false);}},{threshold:.15});obs.observe(img);}else setPlaying(true);}const clips=[...document.querySelectorAll('.project-clip video[data-autoplay]')];const visible=new Set(),userPaused=new WeakSet(),autoPause=new WeakSet();function pauseOffscreen(v){if(!v.paused){autoPause.add(v);v.pause();}}function maybePlay(v){if(!reduced.matches&&!userPaused.has(v)){v.muted=true;v.play().catch(()=>{});}}clips.forEach(v=>{v.addEventListener('pause',()=>{if(autoPause.has(v)){autoPause.delete(v);return;}if(visible.has(v))userPaused.add(v);});v.addEventListener('play',()=>userPaused.delete(v));});if('IntersectionObserver'in window){const clipObserver=new IntersectionObserver(items=>items.forEach(item=>{const v=item.target;if(item.isIntersecting){visible.add(v);maybePlay(v);}else{visible.delete(v);pauseOffscreen(v);}}),{threshold:.15});clips.forEach(v=>clipObserver.observe(v));}else{clips.forEach(v=>{visible.add(v);maybePlay(v);});}reduced.addEventListener?.('change',()=>{clips.forEach(v=>{if(reduced.matches)pauseOffscreen(v);else if(visible.has(v))maybePlay(v);});});const hi=document.querySelector('.hilotel-media img');if(hi){const reveal=()=>{if(hi.naturalWidth){hi.parentElement.hidden=false;hi.closest('article').classList.add('has-media');}};hi.addEventListener('load',reveal);if(hi.complete)reveal();}})();
</script>

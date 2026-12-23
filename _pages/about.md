---
title: About
description: Amanuel Ergogo’s robotics research at USF and Sano, education, technical skills, mentoring and professional service.
layout: portfolio
permalink: /about/
---
<h1>About</h1>
<p>I’m a PhD student in Computer Science and Engineering at the University of South Florida, advised by <a href="https://zhaohanphd.com/">Zhao Han</a>. My research asks how robots can finish multi-step tasks when people or other robots change the workspace.</p>
<div class="work-links"><a href="/Resume_AE.pdf">Résumé (PDF)</a><a href="mailto:aergogo@usf.edu">Email</a><a href="https://github.com/AmanuelErgogo">GitHub</a><a href="https://www.linkedin.com/in/amanuel-ergogo-9506631a8/">LinkedIn</a></div>
<h2>Research experience</h2>
{% for job in site.data.experience %}
<article class="section-card">
  <div class="experience-header"><h3>{{ job.role }}</h3><span class="date-pill">{{ job.dates }}</span></div>
  <p class="item-meta">{{ job.organization }} · {{ job.location }}</p>
  <p>{{ job.summary }}</p>
</article>
{% endfor %}
<h2>Education</h2>
<ul class="clean-list">
  <li><strong>PhD in Computer Science and Engineering</strong> · University of South Florida · Expected December 2027</li>
  <li><strong>M.S. in Control Engineering and Robotics</strong> · Wrocław University of Science and Technology · 2021<br>Thesis on indoor mobile robot localization using LiDAR, inertial sensing and wheel encoders.</li>
  <li><strong>BS in Electrical and Computer Engineering</strong> · Wolaita Sodo University · 2018</li>
</ul>
<h2 id="robot-learning">How I build and evaluate robot learning systems</h2>
<p><strong>Robot design and control.</strong> I use kinematic analysis and simulation to identify limits on reachability and dexterity, then refine motion plans and controllers for the task.</p>
<p><strong>Demonstrations and data quality.</strong> I build teleoperation interfaces for custom robots and tasks, collect demonstrations and assess how the collection method affects the policies trained on them. In <a href="/projects/#veragmil">VERAGMIL</a>, I compared VR controllers with a 3D mouse.</p>
<p><strong>Policy learning.</strong> I train policies with imitation learning and offline reinforcement learning, and fine-tune pretrained VLAs for manipulation. My datasets also contributed to <a href="/resources/#downstream-research">SmolVLA pretraining</a>.</p>
<p><strong>Planning and memory.</strong> In <a href="/projects/#adaptive-execution">PARC</a>, a vision–language model uses a record of completed and failed actions to decide when to retry a step, skip it or revise the plan.</p>
<p><strong>Evaluation and learning from failure.</strong> I benchmark policies in simulation and on physical robots, analyze failed trials and use operator corrections to improve policies. I’m also exploring how reward models could turn human judgments of failed attempts into training feedback.</p>
<h2>Technical skills</h2>
<dl class="skill-list">
{% for skill in site.data.skills %}
  <dt>{{ skill.category }}</dt><dd>{{ skill.tools }}</dd>
{% endfor %}
</dl>
<h2>Mentoring, service and awards</h2>
<ul class="clean-list">
  <li>Mentored undergraduate researchers on the Bloom Alpha robot platform. Completed <a href="https://therarelab.com/news/2025-summer-cra-ur2phd/">CRA UR2PhD graduate student mentorship training</a> in 2025.</li>
  <li>Peer reviewer for ICRA (2026, 2027), HRI (2026) and RO-MAN (2026).</li>
  <li><a href="https://blackinrobotics.org/bir-student-conference-travel">Black in Robotics Student Conference Travel Award</a> · IROS 2025</li>
  <li><a href="https://nawa.gov.pl/en/students/foreign-students/the-banach-scholarship-programme">NAWA Stefan Banach Scholarship</a> · 2019</li>
</ul>

---
title: "About"
layout: gridlay
sitemap: false
permalink: /about/
---

{% assign member = site.data.pi[0] %}

<h1>About</h1>

<div class="jumbotron section-card">
  <div class="row align-items-center">
    <div class="col-md-4 text-center">
      {% if member.photo %}
        <img src="/assets/portfolio/portrait.jpg" width="100%" style="max-width:250px" alt="{{ member.name }}">
      {% else %}
        <div class="profile-placeholder profile-placeholder-large">{{ member.initials }}</div>
      {% endif %}
    </div>
    <div class="col-md-8">
      <h3>{{ member.name }}</h3>
      <p class="item-meta">{{ member.info }}</p>
      {% for paragraph in member.summary %}
        <p>{{ paragraph }}</p>
      {% endfor %}
      <div class="link-row">
        <a class="btn btn-primary btn-sm" href="{{ member.cv | relative_url }}" target="_blank" rel="noreferrer">Resume</a>
        <a class="btn btn-outline-primary btn-sm" href="{{ member.github }}" target="_blank" rel="noreferrer">GitHub</a>
        <a class="btn btn-outline-primary btn-sm" href="{{ member.linkedin }}" target="_blank" rel="noreferrer">LinkedIn</a>
        <a class="btn btn-outline-primary btn-sm" href="mailto:{{ member.email }}">Email</a>
      </div>
    </div>
  </div>
</div>

<h2>Education</h2>

<div class="jumbotron section-card">
  <ul class="clean-list">
    {% for education in member.education %}
      <li>{{ education }}</li>
    {% endfor %}
  </ul>
</div>

<h2>Professional service &amp; recognition</h2>

<div class="jumbotron section-card">
  <ul class="clean-list">
    <li>Peer reviewer: ICRA (2026, 2027), HRI and RO-MAN (2026).</li>
    <li><a href="https://blackinrobotics.org/bir-student-conference-travel">Black in Robotics Student Conference Travel Award</a>, IROS 2025.</li>
    <li><a href="https://nawa.gov.pl/en/students/foreign-students/the-banach-scholarship-programme">NAWA Stefan Banach Scholarship</a>, 2019.</li>
    <li>Undergraduate research mentoring; <a href="https://therarelab.com/news/2025-summer-cra-ur2phd/">CRA UR2PhD Graduate Student Mentorship Training</a>, 2025.</li>
  </ul>
</div>

<h2>Skills</h2>

<div class="row">
  {% for skill in site.data.skills %}
  <div class="col-md-6">
    <div class="jumbotron section-card">
      <h4>{{ skill.category }}</h4>
      <div class="tag-row">
        {% for item in skill.items %}
          <span class="tag-pill">{{ item }}</span>
        {% endfor %}
      </div>
    </div>
  </div>
  {% endfor %}
</div>

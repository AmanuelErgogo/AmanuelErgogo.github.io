---
title: "Home"
layout: homelay
sitemap: false
permalink: /
---

{% assign member = site.data.pi[0] %}

<div class="jumbotron hero-card">
  <p class="eyebrow">Robot learning · simulation · teleoperation · sim-to-real</p>
  <h1 class="hero-title">{{ member.name }}</h1>
  <p class="hero-lead">PhD student in Computer Science and Engineering at the University of South Florida building robot learning systems across simulation, VR teleoperation, imitation learning, reinforcement learning, and real-robot deployment.</p>
  <p>My work sits at the intersection of robotics, embodied AI, and human-centered learning systems. I am especially interested in building practical pipelines that connect data collection, simulation, policy training, evaluation, and deployment on physical robots.</p>
  <div class="link-row">
    <a class="btn btn-primary" href="{{ '/Resume_AE.pdf' | relative_url }}" target="_blank" rel="noreferrer">Resume</a>
    <a class="btn btn-outline-primary" href="https://github.com/AmanuelErgogo" target="_blank" rel="noreferrer">GitHub</a>
    <a class="btn btn-outline-primary" href="https://www.linkedin.com/in/amanuel-ergogo-9506631a8/" target="_blank" rel="noreferrer">LinkedIn</a>
    <a class="btn btn-outline-primary" href="mailto:aergogo@usf.edu">Email</a>
  </div>
</div>

## News

<div class="jumbotron section-card news-list">
  {% for item in site.data.news %}
  <div class="news-item">
    <span class="date-pill">{{ item.date }}</span>
    <p>{{ item.text }}{% if item.link_url %} <a href="{% if item.link_url contains '://' %}{{ item.link_url }}{% else %}{{ item.link_url | relative_url }}{% endif %}"{% if item.link_url contains '://' %} target="_blank" rel="noreferrer"{% endif %}>{{ item.link_label }}</a>{% endif %}</p>
  </div>
  {% endfor %}
</div>

## Featured projects

<p class="section-copy">A few projects that best represent the robotics and machine learning work I want this site to emphasize.</p>

{% assign featured = site.projects | where: "featured", true | sort: "order" %}
{% for project in featured %}
<div class="jumbotron section-card">
  <h3><a class="no-underline" href="{{ project.url | relative_url }}">{{ project.title }}</a></h3>
  <p class="item-meta">{{ project.eyebrow }}</p>
  <p>{{ project.summary }}</p>
  <div class="tag-row">
    {% for tag in project.tags %}
      <span class="tag-pill">{{ tag }}</span>
    {% endfor %}
  </div>
  <div class="link-row">
    <a class="btn btn-outline-primary btn-sm" href="{{ project.url | relative_url }}">Read more</a>
  </div>
</div>
{% endfor %}

<p class="section-copy"><a href="{{ '/projects/' | relative_url }}">See all projects &rarr;</a></p>

## Selected publications

{% for publication in site.data.publications limit:4 %}
<div class="jumbotron publication-entry">
  <h4>{{ publication.title }}</h4>
  <p class="item-meta">{{ publication.venue }} {{ publication.year }}{% unless publication.status == "Published" %} | {{ publication.status }}{% endunless %}</p>
  <p>{{ publication.authors }}</p>
  {% if publication.links.size > 0 %}
  <div class="link-row">
    {% for link in publication.links %}
      <a class="btn btn-outline-primary btn-sm" href="{{ link.url }}" target="_blank" rel="noreferrer">{{ link.label }}</a>
    {% endfor %}
  </div>
  {% endif %}
</div>
{% endfor %}

## Research direction

<div class="jumbotron section-card">
  <p>I focus on human-in-the-loop robot learning, simulation-driven manipulation, and explainable embodied AI. The common thread is practical robotics: collect better demonstrations, train more capable policies, inspect their failures, and deploy them on real hardware with fewer surprises.</p>
  <div class="link-row">
    <a class="btn btn-outline-primary btn-sm" href="{{ '/research/' | relative_url }}">Research themes</a>
    <a class="btn btn-outline-primary btn-sm" href="{{ '/experience/' | relative_url }}">Experience</a>
    <a class="btn btn-outline-primary btn-sm" href="{{ '/projects/' | relative_url }}">All projects</a>
  </div>
</div>

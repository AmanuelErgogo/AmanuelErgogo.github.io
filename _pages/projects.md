---
title: "Projects"
layout: gridlay
sitemap: false
permalink: /projects/
---

## Projects

<p class="section-copy">Selected work spanning simulation, teleoperation, imitation learning, reinforcement learning, and real-world robot deployment. Each project has its own page with videos, results, and links.</p>

{% assign projects = site.projects | sort: "order" %}
{% for project in projects %}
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
    <a class="btn btn-primary btn-sm" href="{{ project.url | relative_url }}">Read more</a>
    {% for link in project.links %}
      <a class="btn btn-outline-primary btn-sm" href="{{ link.url }}" target="_blank" rel="noreferrer">{{ link.label }}</a>
    {% endfor %}
  </div>
</div>
{% endfor %}

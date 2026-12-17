---
title: "Projects"
layout: gridlay
sitemap: false
permalink: /projects/
---

<h1>Projects</h1>

<p class="section-copy">Selected research and engineering projects. See the <a href="/">homepage</a> for visual research highlights or <a href="/resources/">code and data</a> for reusable artifacts.</p>

{% for project in site.data.projects %}
<div class="jumbotron section-card">
  <h3>{{ project.title }}</h3>
  <p class="item-meta">{{ project.subtitle }}</p>
  <p>{{ project.description }}</p>
  {% if project.images %}
  <div class="project-media-grid" aria-label="{{ project.title }} project images">
    {% for image in project.images %}
      <figure class="project-media-item{% if forloop.first %} project-media-main{% endif %}">
        <img src="{{ image.src | relative_url }}" alt="{{ image.alt }}" loading="lazy">
        {% if image.caption %}<figcaption>{{ image.caption }}</figcaption>{% endif %}
      </figure>
    {% endfor %}
  </div>
  {% endif %}
  <div class="tag-row">
    {% for tag in project.tags %}
      <span class="tag-pill">{{ tag }}</span>
    {% endfor %}
  </div>
  <ul class="clean-list">
    {% for highlight in project.highlights %}
      <li>{{ highlight }}</li>
    {% endfor %}
  </ul>
  {% if project.links.size > 0 %}
  <div class="link-row">
    {% for link in project.links %}
      <a class="btn btn-outline-primary btn-sm" href="{{ link.url }}" target="_blank" rel="noreferrer">{{ link.label }}</a>
    {% endfor %}
  </div>
  {% endif %}
</div>
{% endfor %}

---
title: "Projects"
layout: gridlay
sitemap: false
permalink: /projects/
---

<style>
  .project-media-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: .9rem;
    margin: 1rem 0 1.15rem;
  }
  .project-media-item {
    margin: 0;
    min-width: 0;
    border: 1px solid var(--line);
    border-radius: 7px;
    overflow: hidden;
    background: var(--soft);
  }
  .project-media-main { grid-row: span 2; }
  .project-media-item img {
    width: 100%;
    height: 100%;
    max-height: 300px;
    object-fit: contain;
    background: #fff;
  }
  .project-media-main img { max-height: 430px; }
  .project-media-item figcaption {
    padding: .45rem .65rem;
    font-size: .78rem;
    line-height: 1.4;
    color: var(--muted);
    background: var(--soft);
  }
  @media (max-width: 680px) {
    .project-media-grid { grid-template-columns: 1fr; }
    .project-media-main { grid-row: auto; }
    .project-media-item img,
    .project-media-main img {
      height: auto;
      max-height: none;
    }
  }
</style>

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

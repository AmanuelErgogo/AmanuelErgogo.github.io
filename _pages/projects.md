---
title: "Projects"
layout: portfolio
description: Robot learning projects by Amanuel Ergogo, from VLA failure recovery and physical robot evaluation to simulation, teleoperation and embedded control.
permalink: /projects/
---

<style>
  .project-media-grid {
    display: grid;
    gap: .9rem;
    margin: 1rem 0 1.15rem;
  }
  .project-media-count-1 { display: flex; align-items: flex-start; }
  .project-media-count-1 figure { max-width: 100%; }
  .project-media-count-1 .project-media-item img { width: auto; }
  .project-media-count-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .project-media-count-3 {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  }
  .project-media-item {
    display: flex;
    flex-direction: column;
    margin: 0;
    min-width: 0;
    border: 1px solid var(--line);
    border-radius: 7px;
    overflow: hidden;
    background: var(--soft);
  }
  .project-media-count-3 .project-media-main { grid-row: span 2; }
  .project-media-item img {
    display: block;
    width: 100%;
    height: 230px;
    object-fit: contain;
    background: #fff;
  }
  .project-media-count-1 .project-media-item img { height: auto; max-height: 340px; }
  .project-media-count-3 .project-media-main img { height: 410px; }
  .project-media-count-3 .project-media-item:not(.project-media-main) img { height: 180px; }
  .project-media-item figcaption {
    padding: .45rem .65rem;
    font-size: .78rem;
    line-height: 1.4;
    color: var(--muted);
    background: var(--soft);
  }
  .project-video-heading {
    margin: 1.1rem 0 .65rem;
    font-size: .95rem;
  }
  .project-video-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: .9rem;
    margin: 0 0 1.15rem;
  }
  .project-video-item {
    min-width: 0;
    border: 1px solid var(--line);
    border-radius: 7px;
    overflow: hidden;
    background: var(--soft);
  }
  .project-video-frame {
    aspect-ratio: 16 / 9;
    background: #111;
  }
  .project-video-frame iframe {
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
  }
  .project-video-caption {
    padding: .5rem .65rem;
    font-size: .78rem;
    line-height: 1.4;
  }
  @media (max-width: 680px) {
    .project-media-grid,
    .project-media-count-2,
    .project-media-count-3,
    .project-video-grid { grid-template-columns: 1fr; }
    .project-media-count-3 .project-media-main { grid-row: auto; }
    .project-media-item img,
    .project-media-count-1 .project-media-item img,
    .project-media-count-3 .project-media-main img,
    .project-media-count-3 .project-media-item:not(.project-media-main) img {
      height: auto;
      max-height: none;
    }
  }
</style>

<h1>Projects</h1>

<nav class="project-index" aria-label="Jump to a project">{% for project in site.data.projects %}<a href="#{{ project.id }}">{{ project.short }}</a>{% endfor %}</nav>

{% for project in site.data.projects %}
<div class="section-card project-detail" id="{{ project.id }}">
  <h2>{{ project.title }}</h2>
  <p class="item-meta">{{ project.subtitle }}</p>
  <p>{{ project.description }}</p>
  <ul class="clean-list">{% for highlight in project.highlights %}<li>{{ highlight }}</li>{% endfor %}</ul>
  {% if project.images %}
  <div class="project-media-grid project-media-count-{{ project.images.size }}" aria-label="{{ project.title }} project images">
    {% for image in project.images %}
      <figure class="project-media-item{% if forloop.first and project.images.size == 3 %} project-media-main{% endif %}">
        <img src="{{ image.src | relative_url | escape }}" alt="{{ image.alt }}" loading="lazy">
        {% if image.caption %}<figcaption>{{ image.caption }}</figcaption>{% endif %}
      </figure>
    {% endfor %}
  </div>
  {% endif %}
  {% if project.videos %}
  <h3 class="project-video-heading">Original test videos</h3>
  <div class="project-video-grid" aria-label="{{ project.title }} project videos">
    {% for video in project.videos %}
      <div class="project-video-item">
        <div class="project-video-frame">
          <iframe src="{{ video.embed_url }}" title="{{ video.title }}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
        </div>
        <div class="project-video-caption"><a href="{{ video.url }}" >{{ video.title }}</a></div>
      </div>
    {% endfor %}
  </div>
  {% endif %}
  {% if project.links.size > 0 %}
  <div class="link-row">
    {% for link in project.links %}
      <a class="btn btn-outline-primary btn-sm" href="{{ link.url }}" target="_blank" rel="noreferrer">{{ link.label }}</a>
    {% endfor %}
  </div>
  {% endif %}
</div>
{% endfor %}

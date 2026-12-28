---
title: "Projects"
layout: portfolio
description: Physical AI and robot learning projects by Amanuel Ergogo, including robot foundation models, long-horizon collaborative manipulation, policy evaluation, failure recovery, demonstration learning and real-world deployment.
permalink: /projects/
---

<div class="portfolio-projects">
  <h1>Projects</h1>
  <div class="project-directory">
    <nav class="project-index" aria-label="Jump to a project">
      {% for project in site.data.projects %}
      <a href="#{{ project.id }}">{{ project.short }}</a>
      {% endfor %}
    </nav>
    <div class="project-list">
      {% for project in site.data.projects %}
      <article class="section-card project-detail{% if project.images.size == 1 and project.id != 'bloom' and project.preview == nil %} project-compact{% endif %}" id="{{ project.id }}" aria-labelledby="{{ project.id }}-title">
        <header class="project-heading">
          <p class="venue">{{ project.subtitle }}</p>
          <h2 id="{{ project.id }}-title">{{ project.title }}</h2>
        </header>
        <div class="project-copy">
          <p>{{ project.description }}</p>
          {% if project.keywords %}<p class="item-meta project-keywords">{{ project.keywords | escape }}</p>{% endif %}
          {% if project.highlights.size > 0 %}
          <ul class="clean-list">
            {% for highlight in project.highlights %}<li>{{ highlight }}</li>{% endfor %}
          </ul>
          {% endif %}
          {% if project.links.size > 0 %}
          <div class="work-links project-links">
            {% for link in project.links %}
              <a href="{{ link.url | escape }}"{% if link.url contains '://' %} target="_blank" rel="noreferrer"{% endif %}>{{ link.label }}{% if forloop.first %} <span aria-hidden="true">→</span>{% endif %}</a>
            {% endfor %}
          </div>
          {% endif %}
        </div>
        {% if project.preview %}
        <figure class="project-motion-figure">
          {% include portfolio-preview.html preview=project.preview %}
          {% if project.preview.caption %}<figcaption>{% if project.preview.type == 'youtube' %}<a href="{{ project.preview.url | escape }}">{{ project.preview.caption }}</a>{% else %}{{ project.preview.caption }}{% endif %}</figcaption>{% endif %}
        </figure>
        {% endif %}
        {% if project.images.size > 0 %}
        <div class="project-media-grid project-media-count-{{ project.images.size }}" aria-label="{{ project.title | escape }} project images">
          {% for image in project.images %}
          <figure class="project-media-item{% if forloop.first and project.images.size == 3 %} project-media-main{% endif %}">
            <a href="{{ image.src | relative_url | escape }}" target="_blank" rel="noreferrer" aria-label="Open full-size image: {{ image.alt | escape }}">
              <img src="{{ image.src | relative_url | escape }}" alt="{{ image.alt | escape }}" loading="lazy" decoding="async">
            </a>
            {% if image.caption %}<figcaption>{{ image.caption }}</figcaption>{% endif %}
          </figure>
          {% endfor %}
        </div>
        {% endif %}
        {% if project.videos.size > 0 %}
        <div class="project-videos">
          <h3 class="project-video-heading">Original test videos</h3>
          <div class="project-video-grid" aria-label="{{ project.title | escape }} project videos">
            {% for video in project.videos %}
            {% if project.preview == nil or video.url != project.preview.url %}
            <div class="project-video-item">
              <div class="project-video-frame">
                <iframe src="{{ video.embed_url | escape }}" title="{{ video.title | escape }}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
              </div>
              <div class="project-video-caption"><a href="{{ video.url | escape }}">{{ video.title }}</a></div>
            </div>
            {% endif %}
            {% endfor %}
          </div>
        </div>
        {% endif %}
      </article>
      {% endfor %}
    </div>
  </div>
</div>
<script>
(function(){
  const links=[...document.querySelectorAll('.portfolio-projects .project-index a')];
  const sections=links.map(link=>document.getElementById(link.hash.slice(1))).filter(Boolean);
  if(!sections.length)return;
  let frame=0;
  function update(){
    frame=0;
    const threshold=Math.min(180,window.innerHeight*.3);
    let active=sections[0];
    for(const section of sections){if(section.getBoundingClientRect().top<=threshold)active=section;else break;}
    for(const link of links){if(link.hash==='#'+active.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  update();
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  window.addEventListener('load',schedule);
})();
</script>

<script defer src="{{ '/assets/portfolio/project-motion.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>

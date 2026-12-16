---
title: Publications
description: Conference papers, workshop papers and posters by Amanuel Ergogo in robot learning and human–robot collaboration.
layout: portfolio
permalink: /publications/
---
<h1>Publications</h1><p>Conference papers, workshop papers and research posters. For formal citations, use the linked publisher or arXiv records.</p><p><a href="https://scholar.google.com/scholar?q=author%3A%22Amanuel+Ergogo%22">Google Scholar</a> · <a href="{{ '/resources/' | relative_url }}">Code and datasets</a></p>
<div class="pub-list">
{% assign groups = site.data.publications | group_by: "type" %}
{% for group in groups %}
<section class="section"><h2>{{ group.name }}</h2>
{% for pub in group.items %}
<article><p class="venue">{{ pub.venue }} {{ pub.year }} · {{ pub.status }}</p><h3>{{ pub.title }}</h3><p class="authors">{{ pub.authors | replace: "Amanuel Ergogo", "<strong>Amanuel Ergogo</strong>" }}</p>{% if pub.summary %}<p>{{ pub.summary }}</p>{% endif %}<div class="work-links">{% for link in pub.links %}<a href="{{ link.url }}">{{ link.label }}</a>{% endfor %}</div></article>
{% endfor %}
</section>
{% endfor %}
</div>

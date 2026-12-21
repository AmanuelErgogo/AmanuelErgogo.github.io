---
title: Publications
description: Conference papers, workshop papers and posters by Amanuel Ergogo in robot learning and human–robot collaboration.
layout: portfolio
permalink: /publications/
---
<h1>Publications</h1>
<div class="pub-list">
{% for pub in site.data.publications %}
<article><p class="venue">{{ pub.venue }} {{ pub.year }} · {{ pub.status }}</p><h2>{{ pub.title }}</h2><p class="authors">{{ pub.authors | replace: "Amanuel Ergogo", "<strong>Amanuel Ergogo</strong>" }}</p>{% if pub.summary %}<p>{{ pub.summary }}</p>{% endif %}<div class="work-links">{% for link in pub.links %}<a href="{{ link.url }}">{{ link.label }}</a>{% endfor %}</div></article>
{% endfor %}
</div>

---
title: Publications
description: Papers, demonstrations and posters by Amanuel Ergogo on robot learning, human–robot collaboration and manipulation.
layout: portfolio
permalink: /publications/
---
<h1>Publications</h1>
<a href="https://scholar.google.com/citations?user=dVzqfFkAAAAJ&amp;hl=en">Google Scholar</a>
{% assign groups = "Conference papers|Demonstration papers|Workshops and posters|Theses" | split: "|" %}
{% for group in groups %}
<h2>{{ group }}</h2>
<div class="pub-list">
{% for pub in site.data.publications %}
{% if pub.type == group %}
<article>
  <h3>{{ pub.title | escape }}</h3>
  <p class="authors">{{ pub.authors | escape | replace: "Amanuel Ergogo", "<strong>Amanuel Ergogo</strong>" }}</p>
  <p class="venue">{{ pub.venue }} {{ pub.year }} · {{ pub.status }}</p>
  {% if pub.summary %}<p>{{ pub.summary }}</p>{% endif %}
  <div class="work-links">{% for link in pub.links %}<a href="{{ link.url }}">{{ link.label }}</a>{% endfor %}</div>
  {% if pub.bibtex %}<details class="citation"><summary>BibTeX{% if pub.year == 2027 %} (preprint){% endif %}</summary><pre>{{ pub.bibtex | escape }}</pre><button class="btn" type="button">Copy BibTeX</button><span role="status"></span></details>{% endif %}
</article>
{% endif %}
{% endfor %}
</div>
{% endfor %}
<script>
document.querySelectorAll('.citation button').forEach(button => {
  button.addEventListener('click', async () => {
    const pre = button.previousElementSibling;
    const status = button.nextElementSibling;
    try {
      await navigator.clipboard.writeText(pre.textContent.trim());
      status.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(pre);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Text selected. Use your device’s Copy command.';
    }
  });
});
</script>

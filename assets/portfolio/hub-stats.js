/* Live Hugging Face numbers for elements marked data-hub="…" (homepage and /resources/).
   Counts public RARE Lab datasets and models with at least MIN lifetime downloads.
   The numbers and date written in the HTML are the fallback: they change together,
   and only when both the dataset and the model lists were read completely. */
(async () => {
  const ORG = 'therarelab', MIN = 50;
  const list = async kind => {
    let url = `https://huggingface.co/api/${kind}?author=${ORG}&expand%5B%5D=downloadsAllTime&limit=200`;
    const all = [];
    while (url) {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${kind}: HTTP ${res.status}`);
      all.push(...await res.json());
      const next = /<([^>]+)>;\s*rel="next"/.exec(res.headers.get('Link') || '');
      url = next && next[1];
    }
    if (all.some(r => typeof r.downloadsAllTime !== 'number')) throw new Error(`${kind}: download count missing`);
    return all.map(r => r.downloadsAllTime).filter(n => n >= MIN);
  };
  try {
    const [datasets, models] = await Promise.all([list('datasets'), list('models')]);
    if (!datasets.length || !models.length) throw new Error('empty list');
    const downloads = [...datasets, ...models].reduce((a, b) => a + b, 0);
    const text = {
      downloads: downloads.toLocaleString('en-US'),
      'downloads-short': `${Math.floor(downloads / 1000)}K+`,
      repositories: datasets.length + models.length,
      datasets: datasets.length,
      models: models.length,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    };
    for (const [key, value] of Object.entries(text))
      document.querySelectorAll(`[data-hub="${key}"]`).forEach(el => { el.textContent = value; });
    document.querySelectorAll('[data-hub-bar]').forEach(el => { el.style.flex = text[el.dataset.hubBar]; });
  } catch (err) {
    console.warn('Hugging Face numbers not refreshed; showing the saved ones.', err);
  }
})();

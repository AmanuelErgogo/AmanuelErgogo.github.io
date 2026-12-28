# World models and world-action models in robotics

[Read the guide](https://amanuelergogo.github.io/world-models/) · [Graph](https://amanuelergogo.github.io/world-models/#graph) · [Glossary](https://amanuelergogo.github.io/world-models/#glossary) · [Research updates](https://amanuelergogo.github.io/world-models/#updates)

Serve the repository over HTTP with `python3 -m http.server 8000` and visit /world-models/. The static guide needs no build or external JavaScript dependencies.

## Editorial workflow

Preserve existing deep links. The guide separates explanation and reference following [Diátaxis](https://diataxis.fr/). The graph borrows the distinction between concepts, labels and semantic relations from [SKOS](https://www.w3.org/TR/skos-primer/). It is a curated teaching graph, not an RDF export or a standardized taxonomy.

- concepts.txt uses topic rows beginning with @ and default comma-separated reading IDs. Term rows contain name, definition and optional source IDs separated by pipes. The slug is derived from the name before a parenthetical abbreviation. Avoid renaming existing keys.
- links.txt contains directed subject, relation and object triples separated by pipes. Source and target use the concept slugs. Search and both traversal directions are automatic.
- sources.txt lists ID, attribution, title, reading focus and HTTPS link. The first seven entries are the core survey reading sequence.
- updates.json contains newest additions first. Use an ISO addition date, title, original summary, primary HTTPS source, label including publication date and status, and an existing concept slug. Check for duplicate preprint and conference versions. Keep evidence and interpretation distinct. Include evaluation setting and limitations. Never insert HTML.
- Check the graph, search, source links and updates after edits. Substantive taxonomy changes should explain the evidence and preserve previous links.

The collaborative example illustrates design choices. It reports no participant data or new experimental results.

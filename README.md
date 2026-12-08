# Amanuel Ergogo Portfolio

This repository contains Amanuel Ergogo's GitHub Pages portfolio, rebuilt on top of the `sbryngelson/academic-website-template` structure and adapted for direct GitHub Pages publishing.

## Stack

- Jekyll
- Liquid templates
- Bootstrap-based theme and custom Sass
- YAML data files for projects, experience, publications, and skills

## Local preview

1. Install Ruby and Bundler.
2. Run `bundle install`
3. Run `bundle exec jekyll serve`
4. Open `http://127.0.0.1:4000`

## Content model

All content lives in data files and the `_projects` collection, not in the templates:

- `_data/pi.yml` - name, affiliation, links, education
- `_data/news.yml` - the news feed on the home page
- `_data/publications.yml` - publications, keyed by `key` so projects can reference them
- `_data/experience.yml`, `_data/skills.yml`, `_data/research_areas.yml`
- `_projects/*.md` - one file per project. Front matter drives the cards on `/` and
  `/projects/`; the body is the project page itself. `order` sorts them, `featured: true`
  surfaces one on the home page, `related_publications` pulls entries from
  `_data/publications.yml` by key.

To add a project, drop a new file in `_projects/`. Nothing else needs editing.

## Publishing

This repository builds with GitHub Actions (`.github/workflows/pages.yml`) so the
deployed site uses the Jekyll version pinned in the `Gemfile`.

In GitHub:

1. Open `Settings -> Pages`
2. Under `Build and deployment`, set `Source` to `GitHub Actions`

The site publishes at `https://amanuelergogo.github.io/` on every push to `main`.

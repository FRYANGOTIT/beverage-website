# Beverage company website

Static website (HTML, CSS, JavaScript, images) for a carbonated-drinks wholesaler based in Oman.

- Edited by ChatGPT (Codex) through pull requests. Its rules are in [AGENTS.md](AGENTS.md).
- Merging to `main` publishes the site: [.github/workflows/deploy.yml](.github/workflows/deploy.yml)
  copies the files to the server (Caddy, `/var/www/sites/<domain>`) within about a minute.
- Until the domain is ready, the site is also published at
  https://fryangotit.github.io/beverage-website/ by
  [.github/workflows/pages.yml](.github/workflows/pages.yml) on every merge to `main`.
- Undo a change: open its pull request on GitHub and click **Revert**, then merge the revert.
- Photos: upload them on GitHub into `images/` (Add file > Upload files).

# AI Engineering Monthly

Landing page for Superoptimal's AI Engineering Monthly: the most useful 55 minutes of your month.
One online, hands-on session a month for AI engineers. Live at https://aiengineeringmonthly.com/

Static, no build step: open `index.html`. Pushing to `main` deploys to GitHub Pages
(`.github/workflows/pages.yml`). The custom domain is set in the repo's Settings → Pages;
DNS for `aiengineeringmonthly.com` is at GoDaddy (four A records to GitHub Pages, `www` CNAME
to `superoptimal.github.io`).

## Editing

Everything lives near the bottom of `index.html`:

- `SESSIONS`: upcoming Zoom sessions. The first one that hasn't ended fills the Next session
  card, countdown, hero chips and calendar file. A session can have `parts`, each with a speaker.
- `SPEAKERS`: name, role, photo (`img/speakers/`), company logo (`img/logos/`), LinkedIn.
- `EVENTS` and `PAST_TALKS`: past in-person sessions; `PRIORITY` and `SHORTLIST` decide which
  show before "View all".
- `MOTIFS`: the line drawings behind each card's headline.
- `SIGNUP_ENDPOINT`: still empty, so signups are only acknowledged on the page. Set it to the
  mailing-list provider's endpoint.
- `og.png`: the link-preview image, 1200×630.

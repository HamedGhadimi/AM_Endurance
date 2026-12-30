# AM Endurance: context for Claude Code

Jekyll site for AM Endurance: interactive Kumu knowledge maps on metal
additive manufacturing (powder bed fusion). Owner: Hamed Ghadimi.

Hosting: classic GitHub Pages, deployed from `main`. Jekyll version pinned by
the `github-pages` gem (currently 3.10.x). Theme: Minimal Mistakes via `remote_theme`.
Served at the custom domain https://am-endurance.com (`CNAME` file at the
repo root) with an empty `baseurl`. Local preview: http://127.0.0.1:4000/

Project Phoenix: staged site rebuild. The master plan lives in Hamed's
claude.ai Project; each session Hamed pastes a brief.

## Rules

- Work only on `phoenix`. Never commit to, push, or merge into `main`.
  Never force-push.
- Exception: when a brief asks, create a short-lived `article/*` or
  `style/*` branch from an up-to-date `main`, push it, and let Hamed
  merge it by pull request. Still never commit to or push `main`
  directly.
- Never change the visible body text of articles in `_posts/`. Front
  matter and non-visible markup change only when a brief says so.
- Use only plugins supported by GitHub Pages.
- Hamed delivers new files in one folder, `_incoming/`, in the repo
  root. Copy each file to its place, check that the copies are
  identical, then delete `_incoming/` without asking. Articles go in
  `_posts/`. The repo root must end each session with no leftover
  files. For any other deletion, list the files and wait for
  confirmation.
- Explain changes briefly in plain language.
- Before any Ruby/bundle command in the shell, run
  `eval "$(rbenv init - zsh)"` (in the same shell invocation).
- After changes, run `bundle exec jekyll build` and report the result.
- One logical change per commit, with clear messages.
- Internal files (CLAUDE.md, README, LICENSE, Gemfile, etc.) must stay
  in the `exclude` list in _config.yml so they are not published.
- End each session with a concise summary Hamed can paste back.
- If any step needs Hamed's password or sudo, stop and give Hamed the
  exact command to run in the terminal.
- Stop any preview server you start before the session ends; Hamed runs
  his own previews.

## Site conventions (approved)

- Navigation: Maps (/maps/), About (/about/), Subscribe (LinkedIn
  newsletter: https://www.linkedin.com/newsletters/am-endurance-7325356841809375233/).
- Planned URLs: /maps/, /series/melt-pool/, /series/inspection/,
  /series/as-built-microstructure/, /series/heat-treatment/,
  /about/, /about/project/. Article permalinks never
  change (except an approved typo fix, always with a redirect).
- Series (in `_data/series.yml`): four, Melt Pool, Inspection &
  Characterization, As-Built Microstructure, and Post-Build Heat
  Treatment. The last two cover stainless steels, titanium, aluminum
  and nickel alloys, in that order. A series is a deliberately designed
  reading sequence only; do not create one just to group related maps.
  Planned maps that belong to no series go in the `planned:` list of
  their topic in `_data/topics.yml` (shown under "Coming soon" on /maps/).
- Topics, exactly one per map in `categories`: Feedstock, Process
  Physics, Defects, Materials & Microstructure, Post-Processing,
  Inspection & Characterization.
- Tags, controlled list only: l-pbf, eb-pbf, plus material family
  (e.g. stainless-steel, ti-6al-4v).
- Title convention: "[Topic] in Metal Additive Manufacturing
  ([Process]) — [Subtitle]", plus a `short_title` field. Use EB-PBF,
  never EBM.
- Front-matter fields for maps: title, short_title, excerpt,
  categories, tags, series, series_order, map_url (Portolan maps) or
  kumu_url (Kumu maps), pdf_url,
  header (overlay_image, teaser, og_image), last_modified_at.

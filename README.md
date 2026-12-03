# tgm

Platform for game scoring.

TGM prototype: registration, check-in and scoring, as a static web app (no build step, no dependencies).

## Run locally

Any static file server works, for example:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly in a browser also works.

## Structure

```
index.html        App shell; loads the scripts below in order
css/styles.css    All styles
js/config.js      Configuration
js/i18n.js        Translations
js/state.js       App state
js/avatars.js     Avatar rendering
js/joker.js       Joker mechanic
js/theme.js       Light/dark theme
js/consent.js     Consent flow
js/register.js    Registration
js/judges.js      Judges / scoring
js/intro.js       Welcome intro
js/auth.js        Sign-in
js/map.js         Map view
js/ideas.js       Ideas
js/mykids.js      "My kids" view
js/dashboard.js   Dashboard
js/shell.js       Navigation and routing (loaded last)
```

## Deploy

Because it is fully static, it can be published with GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.

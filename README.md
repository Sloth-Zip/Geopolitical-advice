# World Briefing

An automatic briefing on world affairs, rebuilt three times a day.

**[Read it](https://sloth-zip.github.io/Geopolitical-advice/)**

- Headlines from world, specialist, tech and science outlets
- The latest story from every part of the world
- **Under the radar:** stories the big outlets are not headlining
- A tech and science section
- Save stories to read later, share them, or listen to the top stories
- Stories that several outlets report are shown first
- Filter by region, topic or any word
- Short pointers on why a topic can matter
- Optional written summary by AI

## How it works

A scheduled GitHub Action runs `build.js`, which reads the news feeds, tags each story by keyword and publishes one page with GitHub Pages.

## Optional AI summary

Under **Settings, Secrets and variables, Actions**, add a secret named `GEMINI_API_KEY`. The next run adds "Today in short". Headlines are then sent to Google.

## Run it yourself

```
node tests.js
node build.js
```

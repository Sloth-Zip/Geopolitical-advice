# World Briefing

An automatic briefing on world affairs, rebuilt three times a day.

**[Read it](https://sloth-zip.github.io/Geopolitical-advice/)**

- Headlines from BBC, Al Jazeera, DW, France 24, The Guardian, The Hindu, NPR and UN News
- The latest story from every part of the world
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

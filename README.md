<div align="center">

# LexFilters

**The four filter lists behind LexVeil**

Maintained by [Outseen Digital](https://github.com/LexOutseen)

[![Live feed](docs/buttons/feed.svg)](https://raw.githubusercontent.com/LexOutseen/LexFilters/refs/heads/lexveil-feed/filters.json) &nbsp; [![Report an issue](docs/buttons/report.svg)](https://github.com/LexOutseen/LexFilters/issues/new) &nbsp; [![Privacy](docs/buttons/privacy.svg)](https://github.com/LexOutseen/LexFilters/blob/main/PRIVACY.md)

</div>

## Filter lists

| List | What it does | Browse | Plain text |
| :--- | :--- | :---: | :---: |
| **Core** | Blocks ad requests and hides ad slots. | [![View Core](docs/buttons/view.svg)](core.txt) | [![Raw Core](docs/buttons/raw.svg)](https://raw.githubusercontent.com/LexOutseen/LexFilters/main/core.txt) |
| **Privacy** | Blocks tracking pixels and email tracking requests. | [![View Privacy](docs/buttons/view.svg)](privacy.txt) | [![Raw Privacy](docs/buttons/raw.svg)](https://raw.githubusercontent.com/LexOutseen/LexFilters/main/privacy.txt) |
| **Annoyances** | Hides selected login and app prompts and blocks unwanted widgets. | [![View Annoyances](docs/buttons/view.svg)](annoyances.txt) | [![Raw Annoyances](docs/buttons/raw.svg)](https://raw.githubusercontent.com/LexOutseen/LexFilters/main/annoyances.txt) |
| **Unbreak** | Lets a site load a specific resource it needs to work. | [![View Unbreak](docs/buttons/view.svg)](unbreak.txt) | [![Raw Unbreak](docs/buttons/raw.svg)](https://raw.githubusercontent.com/LexOutseen/LexFilters/main/unbreak.txt) |

## Update LexVeil

Open **Dashboard → Filter lists → Update all lists**. Turn on **Daily updates** to check for changes every 24 hours. Reload the affected tab to see the result.

LexVeil includes all four lists. You can inspect the source using **View** or open the text using **Raw**. Other blockers may ignore LexVeil-specific directives such as `!#site` and `!#login`. Older LexVeil builds also skip directives they don’t recognize.

## Report a missed ad or broken page

[Open an issue](https://github.com/LexOutseen/LexFilters/issues/new) with the public page URL, browser, LexVeil version and protection mode. Describe what you expected and what happened. For example, “The sign-in button disappears on the article page in Strict mode.”

Remove private links, session tokens and account details from URLs and screenshots before posting.

<details>
<summary><strong>Contribute a filter</strong></summary>

Edit the matching text file. Use lowercase domains and narrow the rule to a path when a host also serves useful content.

| Purpose | Example |
| --- | --- |
| Block a dedicated ad host | <code>\|\|ads.example.org^</code> |
| Block one tracking path | <code>\|\|cdn.example.org/ads/pixel.js^</code> |
| Allow a script on one site | <code>@@\|\|cdn.example.org/widget.js^$script,domain=shop.example.org</code> |
| Hide an app prompt | <code>!#login example.org##.app-prompt</code> |

Core supports slot and sponsor markers. Annoyances accepts comma-separated domains and a restricted CSS selector after `##`. Login rules apply to the main frame on matching sites and subdomains. Test intentional sign-in, scrolling, media playback and an unrelated site.

Run `node publish.mjs --check` with Node.js 22 before opening a pull request. [GitHub Actions](https://github.com/LexOutseen/LexFilters/actions/workflows/filters.yml) validates all four files and publishes the approved main-branch snapshot to [lexveil-feed](https://github.com/LexOutseen/LexFilters/tree/lexveil-feed). The feed contains data. New scriptlet implementations require an extension release.

</details>

---

<table>
<tr><td align="center">

### Support Outseen Digital

We build LexVeil and maintain LexFilters. A page link and a few steps to reproduce a problem help us fix broken sites. If you’d like to support ongoing testing, you can also buy us a coffee.

[![Buy Me a Coffee](docs/buttons/coffee.svg)](https://buymeacoffee.com/outseendigital) &nbsp; [![Outseen on GitHub](docs/buttons/github.svg)](https://github.com/LexOutseen)

</td></tr>
</table>

# BodhiArts 菩提藝術瑜珈 - website prototype

Prototype v3: 2026-12-19, new look (cream, serif, terracotta) and logo options in `design/logo-options.html`. v2 is kept as `v2.html`. First version: 2026-11-02.

A static prototype of the BodhiArts website, made by Hypha. It is not the live site yet. The planned domain is bodhiartsyoga.com, which has not been bought yet.

- The site is one page: `index.html`. Open it in a browser, or view it on GitHub Pages.
- Languages: Traditional Chinese, Simplified Chinese and English. The visitor switches with the 繁 / 简 / EN buttons.
- Photos (including the community centre and classroom photos), logo and the Certified Iyengar Yoga Teacher mark are from Ting Ting.
- The booking form does not send anything yet. At launch it will send to bodhiarts.yoga@gmail.com.
- The page is set to noindex, so search engines don't list it.

## Editing

Edit `build/src.html`, not `index.html`. The source holds Simplified Chinese (`.zh`) and English (`.en`). The build script adds the Traditional Chinese (`.tc`) text with OpenCC (Taiwan wording) and writes `index.html`:

```
cd build
npm install
node build.js ../index.html
```

Preview locally with `node build/serve.js . 5178` from the site folder.

## Still to confirm with Ting Ting

- Chinese of the lineage section is translated by Hypha (Ting Ting to check)
- More blog articles (the first one, "The Wonder of Water", is up)
- Instagram: she has none yet. Once it exists, link it next to Facebook.

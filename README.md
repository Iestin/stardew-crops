# Stardew Crop Margins

Profit tables for every Stardew Valley crop, plus custom planting plans.

**Live:** https://iestin.com/p/stardew-crops/

- Season tables (Spring, Summer, Fall), sortable by any column
- Fruit trees per season: multi-year profit, first-season fruit, payback date, greenhouse option
- Custom tables: crops (plant day, plots, fertilizer, seed source) and fruit trees
  (plant date, count, greenhouse, years), with Agriculturist and Tiller
- Everything is saved in your browser only; export/import a JSON file to back up or move devices

## Development

```sh
npm install
npm run dev     # local server
npm test        # unit tests (Vitest)
npm run check   # type check
npm run build   # production build in dist/
```

Built with Svelte 5, TypeScript and Vite.

## Deployment

- Every push to `main` is type-checked, tested, built and deployed to GitHub Pages
  (`iestin.github.io/stardew-crops/`) by `.github/workflows/deploy.yml`.
- A Cloudflare Worker serves that at `iestin.com/p/stardew-crops/`; see [`worker/`](worker/README.md).

## License

Free to use, share and modify for **non-commercial** purposes under the
[PolyForm Noncommercial License 1.0.0](LICENSE.md).

Required Notice: Copyright 2026 Iestin (https://iestin.com)

Stardew Valley is a trademark of ConcernedApe LLC. This is a fan project, not affiliated with or
endorsed by ConcernedApe.

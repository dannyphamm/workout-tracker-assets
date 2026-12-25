# workout-tracker-assets

Public exercise figures for [Workout Tracker](https://github.com/dannyphamm/workout-tracker): one unisex mannequin, with the target muscle in red.

## Layout

| Path | Used for |
|---|---|
| `figures/icon/{exerciseId}_{dark\|light}.webp` | List icons, 192×192, transparent |
| `figures/motion/{exerciseId}.json` | Detail animation, drawn by the app |
| `figures/svg/{exerciseId}.svg` | The same animation as a standalone SVG |
| `generator/` | Draws all of the above from pose data |

## CDN

Pin a commit. The app does, and `@main` is cached.

```
https://cdn.jsdelivr.net/gh/dannyphamm/workout-tracker-assets@<commit>/figures/icon/ex-001_dark.webp
```

**Do not rewrite this repo's history.** Older app versions load the previous PNG artwork from commit `ea57cd9`.

## Adding an exercise

1. Add its `id`, `name` and `target` to `generator/catalog.json`.
2. Add its poses to `generator/lib.mjs`, usually by reusing a movement that is already there.
3. Run `node generator/generate.mjs "<path to Chrome or Edge>"`, then `python generator/icons.py`.
4. Commit, then update the pinned commit in the app's `lib/exerciseImages.ts`.

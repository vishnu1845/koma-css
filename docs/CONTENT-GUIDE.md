# How to write a page

A page is one object in `src/app/volume/NN-chapter.ts`. The format is in `src/app/engine/level.ts`.

## The rules

1. **One page, one idea.** The idea must fix something you can see.
2. **The story and the CSS say the same thing.** Hakushi hides a panel but leaves its space: that is `visibility: hidden`. If the story would work with any other property, look for a better story.
3. **Simple English.** Short sentences, no idioms, no jokes that need a dictionary.
4. **Two hints.** The first one says how to think about it, the second nearly gives it away.
5. **`why` explains the result the reader just saw.** `learn.trap` is the mistake people make at work.
6. **At least three wrong answers** that a real person would try. They must fail. If one of them passes and it really solves the page, it is a right answer: change the task or accept it.
7. **All art is original.** No characters, names or poses from existing manga or anime.

## The steps

```bash
npm run check:levels -- blade/flex                  # prove one page
npm run check:levels -- blade --shots=shots         # and take a picture of each finished page
npm run facts                                       # after changing learn.docs or learn.feature
```

`learn.docs` is a key of MDN's browser-compat-data (`css.properties.margin`) or a full address. `learn.feature` is an id of the `web-features` package.

A page is 600 × 840. Give `data-k` to every box that should be compared. Use `noDraft` when nothing moves, `look` when a computed style matters, `front` for stacking.

If you use Japanese letters that no other page uses, the font files need them too: they are subsets (`public/fonts`).

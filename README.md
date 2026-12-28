# Himekuri Calendar Builder

Design a Japanese daily tear-off calendar (日めくり) in the browser and print it, or save it as a PDF. Everything runs locally: dates, holidays, moon phases, rokuyō, solar terms and sunrise times are computed in the page.

## Run

```sh
npm install
npm run dev
```

`npm run build` writes a static site to `dist/`. `npm test` runs the tests.

## Themes

| Theme | Style |
|---|---|
| Himekuri | The classic: large red numeral, full almanac details and a memo box |
| Shōwa Retro | Heavy letterpress boxes; red Sundays and holidays, blue Saturdays |
| Swiss Minimal | Huge cropped numeral and lots of white space |
| Sumi Ink | Vertical brush lettering with a red seal |
| Moonlight | Each night's moon on a dark sky; uses a lot of ink |
| Wagara | A different traditional pattern every month |

To add one, create a folder in `src/templates/` that exports a `Template` and list it in `src/templates/index.ts`.

## Make a calendar

1. Pick a theme, then set the year or date range, paper, accent colour and city on the left.
2. Browse days with the arrows. Edit a day's text or add events on the right.
3. Press **Export PDF** and, in the print dialog, choose *Save as PDF*, margins *None*, scale *100%*. Chrome or Edge is recommended.

Your work is saved in the browser. Use **Export JSON** for a backup or to move it to another computer.

## Print and bind

Print single-sided at 100%, then clip or staple along the top strip, above the dotted line.

With 2 or 4 pages per sheet, the pages are arranged for cutting as one stack, so dates on the same sheet are not consecutive. The first sheet of the PDF is a picture guide; set it aside, then:

1. Keep the printed sheets in order, first sheet on top.
2. Cut the whole stack at once along the edge marks.
3. Stack the piles in this order, top to bottom: top left, top right, bottom left, bottom right. With 2 per sheet: left, then right.

The days are then in order, with any blanks at the back.

Supported dates are 2020 to 2049.

# Himekuri Studio

Design a Japanese daily tear-off calendar (日めくり) in the browser and print it, or save it as a PDF. Everything runs locally: dates, holidays, moon phases, rokuyō, solar terms and sunrise times are computed in the page.

**[Open Himekuri Studio →](https://himekuri-studio.vercel.app)**

![The editor: settings on the left, a live page preview in the middle, and the day's text and events on the right](docs/images/editor.png)

## Themes

The same day, 19 May 2027, in all six:

<table>
<tr>
<td width="33%" valign="top"><img src="docs/images/theme-himekuri.png" alt="Himekuri daily page"><br><b>Himekuri</b><br>The classic: large red numeral, full almanac details and a memo box</td>
<td width="33%" valign="top"><img src="docs/images/theme-showa.png" alt="Shōwa Retro daily page"><br><b>Shōwa Retro</b><br>Heavy letterpress boxes; red Sundays and holidays, blue Saturdays</td>
<td width="33%" valign="top"><img src="docs/images/theme-swiss.png" alt="Swiss Minimal daily page"><br><b>Swiss Minimal</b><br>Huge cropped numeral and lots of white space</td>
</tr>
<tr>
<td width="33%" valign="top"><img src="docs/images/theme-sumi.png" alt="Sumi Ink daily page"><br><b>Sumi Ink</b><br>Vertical brush lettering with a red seal</td>
<td width="33%" valign="top"><img src="docs/images/theme-moonlight.png" alt="Moonlight daily page"><br><b>Moonlight</b><br>Each night's moon on a dark sky; uses a lot of ink</td>
<td width="33%" valign="top"><img src="docs/images/theme-wagara.png" alt="Wagara daily page"><br><b>Wagara</b><br>A different traditional pattern every month</td>
</tr>
</table>

Each has a matching cover:

![Covers of the six themes](docs/images/covers.png)

## Make a calendar

1. Pick a theme, then set the year or date range, paper, accent colour and city on the left.
2. Browse days with the arrows. Edit a day's text or add events on the right.
3. Press **Export PDF** and, in the print dialog, choose *Save as PDF*, margins *None*, scale *100%*. Chrome or Edge is recommended.

Your work is saved in the browser. Use **Export JSON** for a backup or to move it to another computer. Supported dates are 2020 to 2049.

## Tear it off on screen

Press **Today** in the editor, or open [himekuri-studio.vercel.app/#today](https://himekuri-studio.vercel.app/#today), for a calendar you can tear without printing. Each morning yesterday's page is waiting: drag it down, press the space bar or use the button to reveal today. It uses your theme, events and edits.

<img src="docs/images/tear-off.gif" width="460" alt="Animation: the 31 December page is pulled down, tears loose and drops onto a pile, revealing 1 January">

## Print and bind

Before printing the whole calendar, press **Print test sheet**. It prints only the sheet with the page you are viewing, plus a 5 cm line: measure it to check that your printer is not scaling the page.

Print single-sided at 100%, then clip or staple along the top strip, above the dotted line.

| Pages per sheet | Page size on A4 | Sheets for 2027 with a cover |
|---|---|---|
| 1 | 21 × 29.7 cm | 366 |
| 2 | 14.8 × 21 cm | 184 |
| 4 | 10.5 × 14.8 cm | 93 |
| 8 | 7.4 × 10.5 cm; small text is hard to read | 47 |

Counts for 2, 4 and 8 include the guide sheet.

### Cut and stack

<img src="docs/images/cut-and-stack.gif" width="360" alt="Animation: a stack of sheets is cut into four numbered piles, which are stacked with 1 on top">

With 2, 4 or 8 pages per sheet, the pages are arranged for cutting as one stack, so dates on the same sheet are not consecutive. The first sheet of the PDF is a picture guide; set it aside, then:

1. Keep the printed sheets in order, first sheet on top.
2. Cut the whole stack at once along the edge marks.
3. Stack the piles in this order, top to bottom: left to right along the top row, then left to right along the bottom row.

The days are then in order, with any blanks at the back.

### What comes out

The sheets as they are laid out for printing: the guide, Shōwa Retro at 4 per sheet, and Swiss Minimal at 8 per sheet.

<p>
<img src="docs/images/guide.png" width="49%" alt="Printed guide sheet with four illustrated steps">
<img src="docs/images/sheet-4.png" width="49%" alt="Shōwa Retro sheet with the cover and three days">
</p>

![Swiss Minimal sheet with the cover and seven days](docs/images/sheet-8.png)

## Development

```sh
npm install
npm run dev
```

`npm run build` writes a static site to `dist/`. `npm test` runs the tests.

To add a theme, create a folder in `src/templates/` that exports a `Template` and list it in `src/templates/index.ts`.

## Licence

The code is under the [MIT licence](LICENSE). The bundled fonts keep their own licence, the [SIL Open Font License 1.1](https://openfontlicense.org).

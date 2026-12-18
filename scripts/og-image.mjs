// Builds public/og-image.png, the link preview shown in chat apps, as a contact
// card. Run `pnpm og` after changing it; the PNG is checked in.
import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";

const require = createRequire(import.meta.url);
const WIDTH = 1200;
const HEIGHT = 630;

const INK = "#0c1421";
const NAVY = "#233952";
const STEEL = "#425e7f";
const LINE = "#80a6cc";
const TEXT = "#0f1b2b";
const MUTED = "#465a72";

const h = (type, style, ...children) => ({
  type,
  props: { style, children: children.length === 1 ? children[0] : children },
});
const dataUri = (svg) =>
  `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

const font = (weight) =>
  readFile(
    require.resolve(`@fontsource/inter/files/inter-latin-${weight}-normal.woff`),
  );
const remix = require("@iconify-json/ri/icons.json").icons;
const icon = (name) =>
  dataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${STEEL}">${remix[name].body}</svg>`,
  );

const [regular, medium, semibold, photo, svgjs] = await Promise.all([
  font(400),
  font(500),
  font(600),
  readFile("src/og/portrait.jpg"),
  readFile("src/icons/svgjs.svg", "utf8"),
]);

const line = (name, text) =>
  h(
    "div",
    { display: "flex", alignItems: "center", gap: 16 },
    { type: "img", props: { src: icon(name), width: 28, height: 28 } },
    h("span", { fontSize: 26, color: TEXT }, text),
  );

const cardHeight = 534;
const photoWidth = Math.round(cardHeight * 0.8);

const card = h(
  "div",
  {
    width: WIDTH,
    height: HEIGHT,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: INK,
    backgroundImage: `linear-gradient(135deg, ${NAVY} 0%, ${INK} 60%)`,
    fontFamily: "Inter",
  },
  h(
    "div",
    {
      width: 1104,
      height: cardHeight,
      display: "flex",
      backgroundColor: "#ffffff",
      borderRadius: 22,
      overflow: "hidden",
      boxShadow: "0 24px 60px rgba(0, 0, 0, 0.45)",
    },
    {
      type: "img",
      props: {
        src: `data:image/jpeg;base64,${photo.toString("base64")}`,
        width: photoWidth,
        height: cardHeight,
        style: { objectFit: "cover" },
      },
    },
    h(
      "div",
      {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "50px 56px 46px",
      },
      h(
        "div",
        { display: "flex", flexDirection: "column" },
        h(
          "div",
          { fontSize: 20, fontWeight: 600, letterSpacing: 3, color: STEEL },
          "FUZZYMA.DE",
        ),
        h(
          "div",
          {
            marginTop: 18,
            fontSize: 45,
            fontWeight: 600,
            letterSpacing: -1,
            color: TEXT,
            lineHeight: 1.1,
          },
          "Ulrich-Matthias Schäfer",
        ),
        h(
          "div",
          {
            display: "flex",
            alignItems: "center",
            marginTop: 16,
            fontSize: 25,
            color: MUTED,
          },
          h("span", {}, "Product Engineer and maintainer of"),
          {
            type: "img",
            props: {
              src: dataUri(svgjs),
              width: 30,
              height: 30,
              style: { marginLeft: 9, marginRight: 5 },
            },
          },
          h("span", {}, "SVG.js"),
        ),
        h("div", {
          marginTop: 28,
          width: 72,
          height: 4,
          borderRadius: 2,
          backgroundColor: LINE,
        }),
      ),
      h(
        "div",
        { display: "flex", flexDirection: "column", gap: 15 },
        line("mail-line", "mail@fuzzyma.de"),
        line("linkedin-box-fill", "linkedin.com/in/ulima"),
        line("github-fill", "github.com/Fuzzyma"),
      ),
    ),
  ),
);

const svg = await satori(card, {
  width: WIDTH,
  height: HEIGHT,
  fonts: [
    { name: "Inter", data: regular, weight: 400, style: "normal" },
    { name: "Inter", data: medium, weight: 500, style: "normal" },
    { name: "Inter", data: semibold, weight: 600, style: "normal" },
  ],
});
const png = new Resvg(svg, { fitTo: { mode: "width", value: WIDTH } })
  .render()
  .asPng();
await writeFile("public/og-image.png", png);
console.log(`public/og-image.png ${png.length} bytes`);

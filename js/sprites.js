// Pixel-art sprites.
//
// Each sprite is a grid of characters. Each character is one pixel, and its
// color comes from COLORS below ("." means transparent). To change the art,
// edit the grids. To use a sprite on the page, add an element like:
//   <span data-sprite="mug" data-scale="4"></span>
// where data-scale is how many screen pixels each art pixel takes up.

const COLORS = {
  k: "#2b1d14", // outline
  s: "#d8d0c2", // light grey
  S: "#8a8378", // dark grey
  G: "#1f2e2c", // screen background
  g: "#8fd16a", // green
  y: "#f5c542", // gold
  b: "#6ec1e4", // blue
  B: "#4f7cc4", // deep blue
  r: "#e2725b", // coral red
  c: "#f7ecd0", // cream
  m: "#6b3e1c", // coffee
  d: "#dbe9f2", // cloud shade
  w: "#ffffff", // white
  p: "#f2d79a", // parchment
  P: "#c99a55", // parchment shade
  C: "#f7ecd0", // blinking cursor
  v: "#ffffff", // steam
};

// Characters that get a CSS class: outlines follow the day/night theme,
// and the cursor and steam pixels animate
const CLASSES = { k: "px-ink", C: "px-blink", v: "px-steam" };

const SPRITES = {
  monitor: [
    "kkkkkkkkkkkkkkkkkkkkkkkk",
    "kssssssssssssssssssssssk",
    "ksGGGGGGGGGGGGGGGGGGGGsk",
    "ksGrrrGyyyyyGGGGGGGGGGsk",
    "ksGGGGbbbbGgggggggGGGGsk",
    "ksGGGGbbbbbbGgggGGGGGGsk",
    "ksGGGGGGGGGGGGGGGGGGGGsk",
    "ksGrrrrGyyyyyyyGGGGGGGsk",
    "ksGGGGgggggGbbbbGGGGGGsk",
    "ksGGGGCCGGGGGGGGGGGGGGsk",
    "ksGGGGCCGGGGGGGGGGGGGGsk",
    "ksGGGGGGGGGGGGGGGGGGGGsk",
    "ksssssssssssssssssssgssk",
    "kkkkkkkkkkkkkkkkkkkkkkkk",
    "..........kSSk..........",
    "..........kSSk..........",
    "......kkkkkkkkkkkk......",
    "......kSSSSSSSSSSk......",
    "......kkkkkkkkkkkk......",
  ],
  mug: [
    "...v...v....",
    "..v...v.....",
    "...v...v....",
    "............",
    ".kkkkkkkk...",
    ".kmmmmmmk...",
    ".kcccccckkk.",
    ".kcrrrrck.k.",
    ".kcccccck.k.",
    ".kcccccckkk.",
    ".kcccccck...",
    "..kkkkkk....",
  ],
  bug: [
    "..k......k..",
    "...k....k...",
    "....kkkk....",
    "...kSSSSk...",
    "k.kkkkkkkk.k",
    ".krrrkkrrrk.",
    "kkrcrkkrrrkk",
    ".krrrkkrcrk.",
    "kkrrrkkrrrkk",
    ".krrrkkrrrk.",
    "..kkkkkkkk..",
  ],
  floppy: [
    "kkkkkkkkkkk.",
    "kBBssssSBBkk",
    "kBBssssSBBBk",
    "kBBssssSBBBk",
    "kBBBBBBBBBBk",
    "kBBBBBBBBBBk",
    "kBccccccccBk",
    "kBcSSSSSScBk",
    "kBccccccccBk",
    "kBcSSSScccBk",
    "kBccccccccBk",
    "kkkkkkkkkkkk",
  ],
  branch: [
    "............",
    ".kk......kk.",
    "kyyk....kyyk",
    "kyyk....kyyk",
    ".kk......kk.",
    ".kk.....kk..",
    ".kk...kk....",
    ".kkkkk......",
    ".kk.........",
    "kggk........",
    "kggk........",
    ".kk.........",
  ],
  terminal: [
    "kkkkkkkkkkkk",
    "kSrSySgSSSSk",
    "kkkkkkkkkkkk",
    "kGGGGGGGGGGk",
    "kGgGGGGGGGGk",
    "kGGgGGGGGGGk",
    "kGgGGCCCGGGk",
    "kGGGGGGGGGGk",
    "kGccccGcccGk",
    "kGGGGGGGGGGk",
    "kGcccGGGGGGk",
    "kkkkkkkkkkkk",
  ],
  chat: [
    "............",
    ".kkkkkkkkkk.",
    "kcccccccccck",
    "kcbbcbbbccck",
    "kcccccccccck",
    "kcbbbbcbbcck",
    "kcccccccccck",
    ".kkkcckkkkk.",
    "...kck......",
    "...kk.......",
    "............",
    "............",
  ],
  cap: [
    "............",
    ".....kk.....",
    "...kkBBkk...",
    ".kkBBBBBBkk.",
    "kBBBBBBBBBBk",
    ".kkBBBBBBkky",
    "..kBBBBBBk.y",
    "..kBBBBBBk.y",
    "..kkkkkkkk.y",
    "..........yy",
    "............",
    "............",
  ],
  scroll: [
    "..kkkkkkkk..",
    ".kPppppppPk.",
    "..kppppppk..",
    "..kpSSSSpk..",
    "..kppppppk..",
    "..kpSSSppk..",
    "..kppppppk..",
    "..kpSSSSpk..",
    "..kppppppk..",
    ".kPppppppPk.",
    "..kkkkkkkk..",
    "............",
  ],
  cloud: [
    "....wwww........",
    "..wwwwwwww..ww..",
    ".wwwwwwwwwwwwww.",
    "wwwwwwwwwwwwwwww",
    "..dddddddddddd..",
  ],
  sun: [
    "....yy....",
    ".y.yyyy.y.",
    "..yyyyyy..",
    ".yyyyyyyy.",
    "yyyyyyyyyy",
    "yyyyyyyyyy",
    ".yyyyyyyy.",
    "..yyyyyy..",
    ".y.yyyy.y.",
    "....yy....",
  ],
  moon: [
    "...cccc...",
    ".cccc.....",
    ".ccc......",
    "cccc......",
    "cccc......",
    "cccc......",
    "cccc......",
    ".ccc......",
    ".cccc.....",
    "...cccc...",
  ],
  pause: [
    "..........",
    ".ccc..ccc.",
    ".ccc..ccc.",
    ".ccc..ccc.",
    ".ccc..ccc.",
    ".ccc..ccc.",
    ".ccc..ccc.",
    ".ccc..ccc.",
    ".ccc..ccc.",
    "..........",
  ],
  play: [
    "..........",
    ".cc.......",
    ".cccc.....",
    ".cccccc...",
    ".cccccccc.",
    ".cccccccc.",
    ".cccccc...",
    ".cccc.....",
    ".cc.......",
    "..........",
  ],
};

function renderSprite(name, scale) {
  const rows = SPRITES[name];
  if (!rows) return "";
  const height = rows.length;
  const width = Math.max(...rows.map((r) => r.length));
  let rects = "";

  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let run = 1;
      while (row[x + run] === ch) run++;
      if (ch !== "." && COLORS[ch]) {
        const cls = CLASSES[ch] ? ` class="${CLASSES[ch]}"` : "";
        rects += `<rect x="${x}" y="${y}" width="${run}" height="1" fill="${COLORS[ch]}"${cls}/>`;
      }
      x += run;
    }
  });

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" ` +
    `width="${width * scale}" height="${height * scale}" shape-rendering="crispEdges" ` +
    `aria-hidden="true" focusable="false">${rects}</svg>`
  );
}

document.querySelectorAll("[data-sprite]").forEach((el) => {
  el.innerHTML = renderSprite(el.dataset.sprite, Number(el.dataset.scale) || 4);
});

(function (global) {
  "use strict";

  /* =========================================================================
     1. 16x16 Pixel-Art Sprite Library (Preserves Game A Aesthetic)
     ========================================================================= */
  var PALETTE = {
    ".": null,
    "K": "#231710", // deep ink
    "W": "#fff9eb", // warm white
    "S": "#efe0b9", // sand
    "B": "#8c5a32", // wood brown
    "D": "#54321c", // dark brown
    "L": "#c68b52", // light wood
    "G": "#d39a2b", // muted gold
    "Y": "#f4d263", // bright gold
    "O": "#e07a2c", // forge orange
    "R": "#b3382c", // crimson
    "C": "#4ea5bd", // ocean cyan
    "U": "#235c7a", // deep ocean
    "I": "#a9b7c2", // iron mid
    "H": "#dce6ee", // iron highlight
    "M": "#5d6a75", // iron shadow
    "E": "#478342", // leaf green
    "P": "#79b45d", // bright green
    "F": "#e8b48a", // skin light
    "T": "#c6865c", // skin tan
    "V": "#8b4b7a"  // karawo/royal violet
  };

  var SPRITES = {
    salt: [
      "................",
      "......KKKK......",
      ".....KWWWWK.....",
      ".....KSSSSK.....",
      "......KKKK......",
      "....KKGGGGKK....",
      "...KWWWWWWWWK...",
      "..KWWWWSSWWWWK..",
      "..KWWWSSSSWWWK..",
      "..KWWSSSSSSWWK..",
      "..KWWSSSSSSWWK..",
      "..KWWWSSSSWWWK..",
      "...KWWWWWWWWK...",
      "...KSSSSSSSSK...",
      "....KKKKKKKK....",
      "................"
    ],
    fish: [
      "................",
      "................",
      "..........KKK...",
      "........KKCCCK..",
      "..KK..KKCHHHCK..",
      ".KCCKKCHHHHCK...",
      ".KCCCHHHWKHHCK..",
      "..KCCHHHKKHCK...",
      "..KCCHHHHHCCK...",
      ".KCCKKCCCCCK....",
      ".KCK..KKCCK.....",
      "..K.....KK......",
      "................",
      "................",
      "................",
      "................"
    ],
    firewood: [
      "................",
      ".......KKKK.....",
      "......KLLLLK....",
      "....KKDDDDLLK...",
      "...KBBBBBBDDK...",
      "..KLLLLBBBBKK...",
      ".KLLSSKBBBBK....",
      ".KSSSKBBDDK.....",
      ".KLLKBBBBKLLK...",
      "..KKKBBBKLSSSK..",
      "....KDDKBBLLK...",
      ".....KKKBBBBK...",
      "........KKKK....",
      "................",
      "................",
      "................"
    ],
    sword: [
      "................",
      "............KKK.",
      "...........KHHK.",
      "..........KHIIK.",
      ".........KHIIK..",
      "........KHIIK...",
      ".......KHIIK....",
      "......KHIIK.....",
      "...KKKHIIK......",
      "..KGGGHIK.......",
      "...KGYGK........",
      "...KBDK.........",
      "..KBDK..........",
      ".KGGK...........",
      ".KKK............",
      "................"
    ],
    water: [
      "................",
      ".....KKKKKK.....",
      ".....KLLLLK.....",
      "......KBBK......",
      ".....KCCCCK.....",
      "...KKCHHHCCKK...",
      "..KCCCHHCCCCCK..",
      "..KCCCCCCCCCCK..",
      "..KCCUUUUUUCCK..",
      "..KCCUUUUUUCCK..",
      "..KBBBBBBBBBBK..",
      "...KDDDDDDDDK...",
      "....KDDDDDDK....",
      ".....KKKKKK.....",
      "................",
      "................"
    ],
    rice: [
      "................",
      "................",
      ".....KKKKKK.....",
      "....KWWWWWWK....",
      "...KWWWSWWWWK...",
      "..KWWSSSSSWWWK..",
      "..KWWWWWWWWWWK..",
      "..KLLLLLLLLLLK..",
      "..KBBBBBBBBBBK..",
      "...KBBGGGGGBK...",
      "...KBBBBBBBBK...",
      "....KDDDDDDK....",
      ".....KKKKKK.....",
      "................",
      "................",
      "................"
    ],
    cloth: [
      "................",
      "................",
      "...KKKKKKKKKK...",
      "..KWWWWWWWWWWK..",
      "..KWSSSSSSSSWK..",
      "..KWWWWWWWWWWK..",
      "..KCCCCCCCCCCK..",
      "..KCCUUUUUUCCK..",
      "..KWWWWWWWWWWK..",
      "..KWSSSSSSSSWK..",
      "..KWWWWWWWWWWK..",
      "...KKKKKKKKKK...",
      "................",
      "................",
      "................",
      "................"
    ],
    karawo: [
      "................",
      "..KKKKKKKKKKKK..",
      ".KVVVVVVVVVVVVK.",
      ".KVYYYYYYYYYYVK.",
      ".KVYVVVYYVVVYVK.",
      ".KVYVYVYYVYVYVK.",
      ".KVYYYYVVYYYYVK.",
      ".KVYVYVYYVYVYVK.",
      ".KVYVVVYYVVVYVK.",
      ".KVYYYYYYYYYYVK.",
      ".KVVVVVVVVVVVVK.",
      "..KKKKKKKKKKKK..",
      "................",
      "................",
      "................",
      "................"
    ],
    pepper: [
      "................",
      ".......KK.......",
      "......KEEK......",
      ".....KEPPK......",
      "....KKDDDK......",
      "...KDDDDDDK.....",
      "..KDDKKKKDDK....",
      "..KDKGGGGKDK....",
      "..KDDKGGKDDK....",
      "...KDDDDDDK.....",
      "....KDDDDK......",
      ".....KKKK.......",
      "................",
      "................",
      "................",
      "................"
    ],
    cap: [
      "................",
      "................",
      ".....KKKKKK.....",
      "...KKBBBBBBKK...",
      "..KBBLLBBLLBBK..",
      "..KBLBBLBBLBBK..",
      "..KBBLLBBLLBBK..",
      "..KGGGGGGGGGGK..",
      ".KDDDDDDDDDDDDK.",
      ".KKKKKKKKKKKKKK.",
      "................",
      "................",
      "................",
      "................",
      "................",
      "................"
    ],
    jar: [
      "................",
      ".....KKKKKK.....",
      "....KYYYYYYK....",
      ".....KGGGGK.....",
      "....KCCUUCCK....",
      "...KCCCHHCCCK...",
      "..KCCUUUUUUCCK..",
      "..KCCYYUUYYCCK..",
      "..KCCUUUUUUCCK..",
      "...KCUUUUUUCK...",
      "...KCUUUUUUCK...",
      "....KDDDDDDK....",
      ".....KKKKKK.....",
      "................",
      "................",
      "................"
    ],
    clove: [
      "................",
      "......KKKK......",
      "....KKOOOOKK....",
      "...KOORRRROOK...",
      "..KORRYYYYRROK..",
      "..KORYYYYYYROK..",
      "..KBBBBBBBBBBK..",
      "..KBBDDDDDDBBK..",
      "...KDDDDDDDDK...",
      "....KDDDDDDK....",
      ".....KKKKKK.....",
      "................",
      "................",
      "................",
      "................",
      "................"
    ],
    sun: [
      ".......YY.......",
      "..Y....YY....Y..",
      "...Y..KKKK..Y...",
      "....KKYYYYKK....",
      "...KYYYYYYYYK...",
      "..KYYGGGGGGYYK..",
      "YYKYYGYYYYGYYKYY",
      "YYKYYGYYYYGYYKYY",
      "..KYYGGGGGGYYK..",
      "...KYYYYYYYYK...",
      "....KKYYYYKK....",
      "...Y..KKKK..Y...",
      "..Y....YY....Y..",
      ".......YY.......",
      "................",
      "................"
    ],
    rain: [
      "................",
      ".....KKKKKK.....",
      "...KKHHHHHHKK...",
      "..KHHHHHHHHHHK..",
      ".KHHIIIIIIIIHHK.",
      ".KMMMMMMMMMMMMK.",
      "..KKKKKKKKKKKK..",
      "................",
      "...CC..CC..CC...",
      "..CC..CC..CC....",
      "................",
      "....CC..CC..CC..",
      "...CC..CC..CC...",
      "................",
      "................",
      "................"
    ],
    hourglass: [
      "................",
      "..KKKKKKKKKKKK..",
      "..KGGGGGGGGGGK..",
      "...KWWWWWWWWK...",
      "...KWYYYYYYWK...",
      "....KWYYYYWK....",
      ".....KWYYWK.....",
      "......KKKK......",
      ".....KWYYWK.....",
      "....KWWYYWWK....",
      "...KWWYYYYWWK...",
      "...KWYYYYYYWK...",
      "..KGGGGGGGGGGK..",
      "..KKKKKKKKKKKK..",
      "................",
      "................"
    ],
    star: [
      ".......KK.......",
      "......KYYK......",
      "......KYYK......",
      ".KKKKKKYYKKKKKK.",
      "KYYYYYYYYYYYYYYK",
      ".KYYYYYYYYYYYYK.",
      "..KYYYYGGGGYYK..",
      "...KYYYGGGGYK...",
      "...KYYYYYYYYK...",
      "..KYYYYKKYYYYK..",
      ".KYYYYK..KYYYYK.",
      ".KYYKK....KKYYK.",
      ".KKK........KKK.",
      "................",
      "................",
      "................"
    ],
    starEmpty: [
      ".......KK.......",
      "......KMMK......",
      "......KMMK......",
      ".KKKKKKMMKKKKKK.",
      "KMMMMMMMMMMMMMMK",
      ".KMMMMMMMMMMMMK.",
      "..KMMMMMMMMMMK..",
      "...KMMMMMMMMK...",
      "...KMMMMMMMMK...",
      "..KMMMMKKMMMMK..",
      ".KMMMMK..KMMMMK.",
      ".KMMKK....KKMMK.",
      ".KKK........KKK.",
      "................",
      "................",
      "................"
    ],
    book: [
      "................",
      "..KKKKKKKKKKK...",
      ".KRRRRRRRRRRWK..",
      ".KRRRRRRRRRRWK..",
      ".KRRRRGGGRRRWK..",
      ".KRRRRGYGRRRWK..",
      ".KRRRRGGGRRRWK..",
      ".KRRRRRRRRRRWK..",
      ".KRRRRRRRRRRWK..",
      ".KRRRRRRRRRRWK..",
      ".KDDDDDDDDDDWK..",
      ".KWWWWWWWWWWWK..",
      "..KKKKKKKKKKK...",
      "................",
      "................",
      "................"
    ],
    gear: [
      "................",
      "......KKKK......",
      "....KKIIIIKK....",
      "...KIIKKKKIIK...",
      "..KIIK....KIIK..",
      ".KIIK..KK..KIIK.",
      ".KIIK.KMMK.KIIK.",
      ".KIIK..KK..KIIK.",
      "..KIIK....KIIK..",
      "...KIIKKKKIIK...",
      "....KKIIIIKK....",
      "......KKKK......",
      "................",
      "................",
      "................",
      "................"
    ],
    scroll: [
      "................",
      "....KKKKKKKKK...",
      "...KSSSSSSSSSK..",
      "..KSSKKKKKKSSK..",
      "..KSSSSSSSSSSK..",
      "..KSSKKKKKSSSK..",
      "..KSSSSSSSSSSK..",
      "..KSSKKKKKKSSK..",
      "..KSSSSSSSSSSK..",
      "..KGGGGGGGGGGK..",
      "...KKKKKKKKKK...",
      "................",
      "................",
      "................",
      "................",
      "................"
    ],
    map: [
      "................",
      ".KKKKKKKKKKKKKK.",
      ".KSSSEEEESSSSUK.",
      ".KSSEPPPPESSUUK.",
      ".KSSERRRESSSUUK.",
      ".KSSSEEEESSUUUK.",
      ".KSSSSGGSSSUUUK.",
      ".KSGGGGSSSUUUUK.",
      ".KSSGGGGSSUUUUK.",
      ".KSSSSSSSUUUUUK.",
      ".KKKKKKKKKKKKKK.",
      "................",
      "................",
      "................",
      "................",
      "................"
    ],
    soundOn: [
      "................",
      ".......KK.......",
      "......KIIK..Y...",
      "....KKIIIK...Y..",
      "..KKIIIIIK.Y..Y.",
      ".KIIIIIIIK..Y.Y.",
      ".KIIIIIIIK..Y.Y.",
      ".KIIIIIIIK..Y.Y.",
      "..KKIIIIIK.Y..Y.",
      "....KKIIIK...Y..",
      "......KIIK..Y...",
      ".......KK.......",
      "................",
      "................",
      "................",
      "................"
    ],
    soundOff: [
      "................",
      ".......KK.......",
      "......KMMK.R..R.",
      "....KKMMMK..RR..",
      "..KKMMMMMK..RR..",
      ".KMMMMMMMK.R..R.",
      ".KMMMMMMMK......",
      ".KMMMMMMMK.R..R.",
      "..KKMMMMMK..RR..",
      "....KKMMMK..RR..",
      "......KMMK.R..R.",
      ".......KK.......",
      "................",
      "................",
      "................",
      "................"
    ],
    fisherman: [
      "......KKKK......",
      "....KKGGGGKK....",
      "...KGGGGGGGGK...",
      "..KKKKKKKKKKKK..",
      "...KFFFFFFFFK...",
      "...KFKFFFFKFK...",
      "...KFFFFFFFFK...",
      "....KTTTTTTK....",
      "...KKCCCCCCKK...",
      "..KCCCCCCCCCCK..",
      "..KCCUUUUUUCCK..",
      "..KTTCCCCCCCTK..",
      "...KKDDDDDDKK...",
      "...KDDK..KDDK...",
      "...KKK....KKK...",
      "................"
    ],
    woodcutter: [
      ".....KKKKKK.....",
      "....KEEEEEEK....",
      "...KEEEEEEEEK...",
      "...KKKKKKKKKK...",
      "...KTTTTTTTTK...",
      "...KTKTTTTKTK...",
      "...KTTTTTTTTK...",
      "....KDDDDDDK....",
      "..KKBBBBBBBBKK..",
      ".KBBBBGGGGGBBBK.",
      ".KBBDDDDDDDDBBK.",
      ".KTTBBBBBBBBTTK.",
      "...KKDDDDDDKK...",
      "...KDDK..KDDK...",
      "...KKK....KKK...",
      "................"
    ],
    blacksmith: [
      ".....KKKKKK.....",
      "....KDDDDDDK....",
      "...KRRRRRRRRK...",
      "...KKKKKKKKKK...",
      "...KTTTTTTTTK...",
      "...KTKTTTTKTK...",
      "...KTTTTTTTTK...",
      "....KDDDDDDK....",
      "..KKMMMMMMMMKK..",
      ".KMMDDDDDDDDMMK.",
      ".KMMDDDDDDDDMMK.",
      ".KTTMMMMMMMMTTK.",
      "...KKDDDDDDKK...",
      "...KDDK..KDDK...",
      "...KKK....KKK...",
      "................"
    ],
    kaani: [
      ".....KKKKKK.....",
      "....KGGGGGGK....",
      "...KRRRRRRRRK...",
      "...KKKKKKKKKK...",
      "...KFFFFFFFFK...",
      "...KFKFFFFKFK...",
      "...KFFFFFFFFK...",
      "....KTTTTTTK....",
      "..KKYYYYYYYYKK..",
      ".KYYCCCCCCCCYYK.",
      ".KYYCCCCCCCCYYK.",
      ".KFFYYYYYYYYFFK.",
      "...KKUUUUUUKK...",
      "...KUUK..KUUK...",
      "...KKK....KKK...",
      "................"
    ],
    tia: [
      ".....KKKKKK.....",
      "....KDDDDDDK....",
      "...KDDDDDDDDK...",
      "...KKKKKKKKKK...",
      "...KFFFFFFFFK...",
      "...KFKFFFFKFK...",
      "...KFFFFFFFFK...",
      "....KTTTTTTK....",
      "..KKEEEEEEEEKK..",
      ".KEEEYYYYYYEEEK.",
      ".KEEEYYYYYYEEEK.",
      ".KFFEEEEEEEEFFK.",
      "...KKDDDDDDKK...",
      "...KDDK..KDDK...",
      "...KKK....KKK...",
      "................"
    ],
    ina: [
      ".....KKKKKK.....",
      "....KDDDDDDK....",
      "...KVVVVVVVVK...",
      "...KKKKKKKKKK...",
      "...KFFFFFFFFK...",
      "...KFKFFFFKFK...",
      "...KFFFFFFFFK...",
      "....KTTTTTTK....",
      "..KKVVVVVVVVKK..",
      ".KVVVYYYYYYVVVK.",
      ".KVVVYYYYYYVVVK.",
      ".KFFVVVVVVVVFFK.",
      "...KKDDDDDDKK...",
      "...KDDK..KDDK...",
      "...KKK....KKK...",
      "................"
    ],
    bela: [
      ".....KKKKKK.....",
      "....KDDDDDDK....",
      "...KCCCCCCCCK...",
      "...KKKKKKKKKK...",
      "...KFFFFFFFFK...",
      "...KFKFFFFKFK...",
      "...KFFFFFFFFK...",
      "....KTTTTTTK....",
      "..KKRRRRRRRRKK..",
      ".KRRRGGGGGGGRRK.",
      ".KRRRGGGGGGGRRK.",
      ".KFFRRRRRRRRFFK.",
      "...KKUUUUUUKK...",
      "...KUUK..KUUK...",
      "...KKK....KKK...",
      "................"
    ],
    sani: [
      "......KKKK......",
      "....KKWWWWKK....",
      "...KUUUUUUUUK...",
      "..KKKKKKKKKKKK..",
      "...KTTTTTTTTK...",
      "...KTKTTTTKTK...",
      "...KTTTTTTTTK...",
      "....KDDDDDDK....",
      "..KKUUUUUUUUKK..",
      ".KUUUGGGGGGUUUK.",
      ".KUUUWWWWWWUUUK.",
      ".KTTUUUUUUUUTTK.",
      "...KKDDDDDDKK...",
      "...KDDK..KDDK...",
      "...KKK....KKK...",
      "................"
    ],
    ari: [
      ".....KKKKKK.....",
      "....KBBBBBBK....",
      "...KGGGGGGGGK...",
      "...KKKKKKKKKK...",
      "...KTTTTTTTTK...",
      "...KTKTTTTKTK...",
      "...KTTTTTTTTK...",
      "....KDDDDDDK....",
      "..KKEEEEEEEEKK..",
      ".KEEEGGGGGGEEEK.",
      ".KEEEWWWWWWEEEK.",
      ".KTTEEEEEEEEETK.",
      "...KKDDDDDDKK...",
      "...KDDK..KDDK...",
      "...KKK....KKK...",
      "................"
    ]
  };

  function drawSpriteOnCanvas(canvas, spriteKey, customScale) {
    if (!canvas) return;
    var matrix = SPRITES[spriteKey] || SPRITES.scroll;
    var ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var scale = customScale || Math.floor(Math.min(canvas.width, canvas.height) / 16);
    var ox = Math.floor((canvas.width - 16 * scale) / 2);
    var oy = Math.floor((canvas.height - 16 * scale) / 2);
    for (var y = 0; y < matrix.length; y++) {
      var row = matrix[y];
      for (var x = 0; x < row.length; x++) {
        var color = PALETTE[row[x]];
        if (color) {
          ctx.fillStyle = color;
          ctx.fillRect(ox + x * scale, oy + y * scale, scale, scale);
        }
      }
    }
  }

  function renderAllStaticSprites() {
    var nodes = document.querySelectorAll("canvas[data-sprite]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-sprite");
      var scale = parseFloat(el.getAttribute("data-scale")) || 2;
      drawSpriteOnCanvas(el, key, scale);
    }
    drawSpriteOnCanvas(document.getElementById("companion-canvas"), "kaani", 3);
  }

  /* =========================================================================
     2. MarketSceneRenderer — Multi-Region 16-bit Pixel-Art Canvas
     ========================================================================= */
  var MarketSceneRenderer = (function () {
    var marketCanvas = null;
    var titleCanvas = null;
    var storyCanvas = null;
    var mCtx = null;
    var tCtx = null;
    var sCtx = null;
    var animTime = 0;
    var lastTs = 0;
    var particles = [];
    var embers = [];
    var raindrops = [];
    var splashes = [];
    var seagulls = [];
    var seagullSpawnTimer = 1.2;
    var stateProvider = null;

    for (var e = 0; e < 14; e++) {
      embers.push({ speed: 8 + (e % 4) * 4, phase: e * 0.7 });
    }
    for (var r = 0; r < 85; r++) {
      raindrops.push({
        x: (r * 37) % 480,
        y: (r * 23) % 210,
        speed: 135 + (r % 5) * 20,
        len: 5 + (r % 3) * 2
      });
    }

    function spawnTradeBurst(merchant) {
      var cx = merchant.boothX + Math.floor(merchant.boothW / 2);
      var cy = merchant.boothY + 26;
      for (var i = 0; i < 16; i++) {
        var angle = (Math.PI * 2 * i) / 16;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * (18 + (i % 3) * 10),
          vy: Math.sin(angle) * (14 + (i % 2) * 8) - 20,
          life: 0.75,
          color: i % 2 === 0 ? "#f4d263" : "#fff9eb"
        });
      }
    }

    function drawPixelPalm(ctx, baseX, baseY, swayOffset, dry) {
      for (var seg = 0; seg < 10; seg++) {
        var tx = baseX + Math.floor(Math.sin(seg * 0.25) * 3 + (seg > 6 ? swayOffset * 0.4 : 0));
        var ty = baseY - seg * 5;
        ctx.fillStyle = seg % 2 === 0 ? "#6b4226" : "#80502f";
        ctx.fillRect(tx, ty, 5, 5);
        ctx.fillStyle = "#231710";
        ctx.fillRect(tx - 1, ty, 1, 5);
        ctx.fillRect(tx + 5, ty, 1, 5);
      }
      var topX = baseX + 2 + Math.floor(swayOffset * 0.6);
      var topY = baseY - 50;
      ctx.fillStyle = "#4a2c18";
      ctx.fillRect(topX - 2, topY + 3, 3, 3);
      ctx.fillRect(topX + 2, topY + 4, 3, 3);
      var fronds = [[-18, 4], [-14, -4], [-4, -9], [8, -8], [16, -2], [18, 6]];
      for (var f = 0; f < fronds.length; f++) {
        var fx = fronds[f][0];
        var fy = fronds[f][1];
        for (var s = 1; s <= 6; s++) {
          var px = topX + Math.floor((fx * s) / 6);
          var py = topY + Math.floor((fy * s) / 6 + (s * s) * 0.14);
          ctx.fillStyle = dry
            ? (s % 2 === 0 ? "#7c6b32" : "#a88f46")
            : (s % 2 === 0 ? "#478342" : "#6ca653");
          ctx.fillRect(px - 2, py - 1, 4, 3);
        }
      }
    }

    function drawPerahuBoat(ctx, x, y, bob, bigShip) {
      var by = Math.floor(y + bob);
      if (bigShip) {
        // Larger Nusantara trading ship (Kapal Seberang)
        ctx.fillStyle = "#231710";
        ctx.fillRect(x - 1, by + 2, 56, 12);
        ctx.fillStyle = "#6b4226";
        ctx.fillRect(x, by + 3, 54, 10);
        ctx.fillStyle = "#d39a2b";
        ctx.fillRect(x + 2, by + 5, 50, 2);
        ctx.fillStyle = "#4a2c18";
        ctx.fillRect(x + 20, by - 22, 3, 25);
        ctx.fillRect(x + 38, by - 16, 2, 19);
        ctx.fillStyle = "#fff6dc";
        ctx.fillRect(x + 8, by - 19, 14, 16);
        ctx.fillRect(x + 28, by - 14, 11, 12);
        ctx.fillStyle = "#b3382c";
        ctx.fillRect(x + 20, by - 25, 9, 3);
        return;
      }
      ctx.fillStyle = "#231710";
      ctx.fillRect(x - 1, by + 4, 34, 6);
      ctx.fillStyle = "#8c5a32";
      ctx.fillRect(x, by + 4, 32, 5);
      ctx.fillStyle = "#d39a2b";
      ctx.fillRect(x + 2, by + 5, 28, 2);
      ctx.fillStyle = "#4a2c18";
      ctx.fillRect(x + 15, by - 14, 2, 18);
      ctx.fillStyle = "#fff6dc";
      for (var row = 0; row < 12; row++) {
        ctx.fillRect(x + 17, by - 13 + row, Math.max(1, 12 - row), 1);
      }
      ctx.fillStyle = "#b3382c";
      ctx.fillRect(x + 17, by - 13, 12, 2);
    }

    function drawDulohupaHouse(ctx, x, y, w, h) {
      ctx.fillStyle = "#4a2c18";
      ctx.fillRect(x + 4, y + h - 8, 4, 10);
      ctx.fillRect(x + w - 8, y + h - 8, 4, 10);
      ctx.fillStyle = "#231710";
      ctx.fillRect(x - 1, y - 1, w + 2, h - 6);
      ctx.fillStyle = "#a36c40";
      ctx.fillRect(x, y, w, h - 8);
      ctx.fillStyle = "#7a4c2a";
      ctx.fillRect(x, y + 10, w, 2);
      ctx.fillStyle = "#352014";
      ctx.fillRect(x + 8, y + 6, 8, 8);
      ctx.fillStyle = "#f4d263";
      ctx.fillRect(x + 10, y + 8, 4, 4);
      for (var r = 0; r < 14; r++) {
        ctx.fillStyle = r % 3 === 0 ? "#8a3622" : "#a8482e";
        ctx.fillRect(x - 6 + r, y - 14 + r, w + 12 - r * 2, 2);
      }
      ctx.fillStyle = "#d39a2b";
      ctx.fillRect(x + Math.floor(w / 2) - 2, y - 16, 4, 3);
    }

    function drawOtanahaFort(ctx, x, y) {
      // Three stone fortress towers of Otanaha on the ridge
      ctx.fillStyle = "#5d6a75";
      ctx.fillRect(x, y, 42, 22);
      ctx.fillStyle = "#7a8691";
      ctx.fillRect(x + 2, y + 2, 38, 18);
      // Battlements
      for (var bx = 0; bx < 42; bx += 8) {
        ctx.fillStyle = "#3e4852";
        ctx.fillRect(x + bx, y - 4, 5, 4);
      }
      // Arch gate
      ctx.fillStyle = "#231710";
      ctx.fillRect(x + 16, y + 10, 10, 12);
    }

    function drawBackdropScene(ctx, width, height, t, isRainy, region, shipDocked) {
      var isValley = region === "valley";
      var isHot = region === "harbor_hot";
      var isOtanaha = region === "otanaha";
      var isFestival = region === "festival";
      var isHarbor = region === "harbor" || isHot;

      // 1. Sky
      if (isRainy) {
        ctx.fillStyle = "#4e7185";
        ctx.fillRect(0, 0, width, 46);
        ctx.fillStyle = "#65889c";
        ctx.fillRect(0, 46, width, 24);
      } else if (isValley || isHot) {
        ctx.fillStyle = "#e89c4a";
        ctx.fillRect(0, 0, width, 46);
        ctx.fillStyle = "#f4cb77";
        ctx.fillRect(0, 46, width, 24);
      } else {
        ctx.fillStyle = "#88cfe0";
        ctx.fillRect(0, 0, width, 46);
        ctx.fillStyle = "#a8dfec";
        ctx.fillRect(0, 46, width, 24);
      }

      if (!isRainy) {
        ctx.fillStyle = isValley || isHot ? "#ffdf6b" : "#f4d263";
        ctx.fillRect(416, 10, 20, 20);
        ctx.fillStyle = "#fff6dc";
        ctx.fillRect(420, 14, 12, 12);
      }

      // Clouds
      var cloudSpeed = isRainy ? 10 : 5;
      var c1 = Math.floor((t * cloudSpeed) % (width + 60)) - 50;
      var c2 = Math.floor((t * (cloudSpeed * 0.7) + 220) % (width + 60)) - 50;
      ctx.fillStyle = isRainy ? "#8fa2ad" : (isValley ? "#ffe8bf" : "#fff9eb");
      ctx.fillRect(c1, 14, 38, 10);
      ctx.fillRect(c1 + 6, 10, 24, 6);
      ctx.fillRect(c2, 24, 32, 8);
      ctx.fillRect(c2 + 5, 20, 18, 5);

      // Hills
      ctx.fillStyle = isValley ? "#8c6d3b" : (isRainy ? "#2f5b44" : "#3f7a52");
      for (var hx = 0; hx < width; hx += 4) {
        var hh = (isOtanaha ? 20 : 14) + Math.floor(Math.sin(hx * 0.025) * 6 + Math.cos(hx * 0.05) * 4);
        ctx.fillRect(hx, 64 - hh, 4, hh);
      }

      if (isOtanaha) {
        drawOtanahaFort(ctx, 195, 36);
        drawOtanahaFort(ctx, 315, 42);
      }

      // 2. Water / Dry Riverbed
      if (isValley) {
        ctx.fillStyle = "#c9a66b";
        ctx.fillRect(0, 64, width, 28);
        ctx.fillStyle = "#9c7c48";
        ctx.fillRect(0, 76, width, 16);
        // Cracked riverbed stones
        for (var rx = 16; rx < width; rx += 32) {
          ctx.fillStyle = "#7a5e32";
          ctx.fillRect(rx, 80, 14, 4);
        }
      } else {
        ctx.fillStyle = isRainy ? "#18465e" : (isOtanaha ? "#1d6b7a" : "#1d5e7d");
        ctx.fillRect(0, 64, width, 28);
        ctx.fillStyle = isRainy ? "#245d78" : (isOtanaha ? "#2d8aa0" : "#2b7fa1");
        ctx.fillRect(0, 74, width, 18);

        var waveShift = Math.floor(t * (isRainy ? 16 : 10));
        ctx.fillStyle = isRainy ? "#6ca4b5" : "#8ad4df";
        for (var wx = 0; wx < width; wx += 24) {
          var px = (wx + waveShift) % width;
          ctx.fillRect(px, 68, 8, 2);
          ctx.fillRect((px + 12) % width, 80, 10, 2);
        }

        var boatAmp = isRainy ? 2.4 : 1.5;
        drawPerahuBoat(ctx, 48, 62, Math.sin(t * 2.4) * boatAmp, false);
        if (shipDocked) {
          drawPerahuBoat(ctx, 290, 56, Math.sin(t * 1.8) * 1.2, true);
        } else if (!isHarbor) {
          drawPerahuBoat(ctx, 312, 60, Math.cos(t * 2.1) * boatAmp, false);
        } else {
          // Distant ship approaching on horizon
          drawPerahuBoat(ctx, 390, 58, Math.cos(t * 1.8) * 1.0, false);
        }

        // Harbor Pier
        var pierW = isHarbor || isFestival ? 136 : 92;
        ctx.fillStyle = "#4a2c18";
        ctx.fillRect(10, 82, pierW, 6);
        ctx.fillStyle = "#8c5a32";
        ctx.fillRect(12, 80, pierW - 4, 4);
        for (var p = 18; p <= pierW; p += 18) {
          ctx.fillStyle = "#3a2112";
          ctx.fillRect(p, 84, 4, 12);
        }
      }

      // 3. Plaza / Ground
      ctx.fillStyle = isValley ? "#cfa76e" : (isRainy ? "#b8a378" : "#d9c290");
      ctx.fillRect(0, 92, width, 14);
      ctx.fillStyle = isValley ? "#e3c58e" : (isRainy ? "#cfb98e" : "#efe0b9");
      ctx.fillRect(0, 102, width, height - 102);

      // Path
      ctx.fillStyle = isValley ? "#b38c52" : (isRainy ? "#a38d62" : "#c9ae78");
      ctx.fillRect(0, 166, width, 34);
      ctx.fillStyle = isValley ? "#8f6d3b" : (isRainy ? "#8c754d" : "#b5965d");
      for (var sx = 12; sx < width; sx += 26) {
        ctx.fillRect(sx, 172, 14, 6);
        ctx.fillRect(sx + 10, 184, 12, 6);
      }

      if (isRainy) {
        ctx.fillStyle = "#5c99ad";
        ctx.fillRect(142, 178, 16, 4);
        ctx.fillRect(298, 184, 18, 4);
      }

      drawDulohupaHouse(ctx, 134, 70, 44, 30);
      drawDulohupaHouse(ctx, 278, 70, 46, 30);

      if (isFestival) {
        // Festive pixel bunting flags across upper plaza
        var flagColors = ["#b3382c", "#f4d263", "#2a7b9b", "#478342", "#8b4b7a"];
        for (var fx = 40; fx < width - 40; fx += 14) {
          ctx.fillStyle = "#231710";
          ctx.fillRect(fx, 86, 14, 1);
          ctx.fillStyle = flagColors[(fx / 14) % flagColors.length];
          ctx.fillRect(fx + 2, 87, 8, 6);
        }
      }

      var sway = Math.sin(t * (isRainy ? 3.2 : 1.6)) * (isRainy ? 3.5 : 2);
      drawPixelPalm(ctx, 18, 104, sway, isValley);
      drawPixelPalm(ctx, 456, 106, -sway, isValley);
    }

    function drawMerchantBooth(ctx, merchant, isSelected, t, isOpen) {
      var x = merchant.boothX;
      var y = merchant.boothY;
      var w = merchant.boothW;
      var h = merchant.boothH;

      ctx.save();
      if (!isOpen) ctx.globalAlpha = 0.45;

      ctx.fillStyle = "rgba(35, 23, 16, 0.22)";
      ctx.fillRect(x + 4, y + h - 6, w - 8, 8);

      ctx.fillStyle = "#3a2112";
      ctx.fillRect(x + 8, y + 20, 6, h - 26);
      ctx.fillRect(x + w - 14, y + 20, 6, h - 26);

      var stripeA = (merchant.awning && merchant.awning[0]) || "#2a7b9b";
      var stripeB = (merchant.awning && merchant.awning[1]) || "#fff6dc";

      ctx.fillStyle = "#231710";
      ctx.fillRect(x + 2, y + 8, w - 4, 18);
      for (var i = 0; i < w - 8; i += 8) {
        ctx.fillStyle = (Math.floor(i / 8) % 2 === 0) ? stripeA : stripeB;
        ctx.fillRect(x + 4 + i, y + 10, Math.min(8, w - 8 - i), 14);
      }

      // Blacksmith furnace & animated embers
      if (merchant.id === "blacksmith") {
        ctx.fillStyle = "#4d5259";
        ctx.fillRect(x + w - 38, y + 24, 26, 38);
        ctx.fillStyle = "#231710";
        ctx.fillRect(x + w - 33, y + 38, 16, 16);
        var flicker = Math.floor(t * 10) % 3;
        ctx.fillStyle = "#d94b27";
        ctx.fillRect(x + w - 31, y + 44 - flicker, 12, 10 + flicker);
        ctx.fillStyle = "#f4d263";
        ctx.fillRect(x + w - 28, y + 47 - (flicker % 2), 6, 7);
        for (var eb = 0; eb < embers.length; eb++) {
          var em = embers[eb];
          var ey = y + 36 - ((t * em.speed + eb * 5) % 24);
          var ex = x + w - 26 + Math.floor(Math.sin(t * 4 + em.phase) * 4);
          ctx.fillStyle = eb % 2 === 0 ? "#f4d263" : "#e07a2c";
          ctx.fillRect(ex, Math.floor(ey), 2, 2);
        }
      }

      // Merchant NPC sprite
      var bobY = isOpen ? Math.round(Math.sin(t * 3 + x) * 1) : 0;
      var npcMatrix = SPRITES[merchant.sprite] || SPRITES.kaani;
      var npcX = x + Math.floor(w / 2) - 16;
      var npcY = y + 28 + bobY;
      for (var ry = 0; ry < npcMatrix.length; ry++) {
        var row = npcMatrix[ry];
        for (var rx = 0; rx < row.length; rx++) {
          var col = PALETTE[row[rx]];
          if (col) {
            ctx.fillStyle = col;
            ctx.fillRect(npcX + rx * 2, npcY + ry * 2, 2, 2);
          }
        }
      }

      // Wooden Counter Front
      ctx.fillStyle = "#231710";
      ctx.fillRect(x + 4, y + 64, w - 8, 28);
      ctx.fillStyle = "#8c5a32";
      ctx.fillRect(x + 6, y + 66, w - 12, 24);
      ctx.fillStyle = "#b9824f";
      ctx.fillRect(x + 4, y + 64, w - 8, 5);

      // Offered item icon sitting on counter
      if (isOpen && merchant.stock > 0 && merchant.gives && merchant.gives[0]) {
        var itemMatrix = SPRITES[merchant.gives[0].item] || SPRITES.salt;
        var ix = x + Math.floor(w / 2) - 8;
        var iy = y + 52;
        for (var iyRow = 0; iyRow < itemMatrix.length; iyRow++) {
          var iLine = itemMatrix[iyRow];
          for (var ixCol = 0; ixCol < iLine.length; ixCol++) {
            var iColor = PALETTE[iLine[ixCol]];
            if (iColor) {
              ctx.fillStyle = iColor;
              ctx.fillRect(ix + ixCol, iy + iyRow, 1, 1);
            }
          }
        }
      }

      ctx.restore();

      if (isSelected) {
        ctx.strokeStyle = "#f4d263";
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
        var arrowY = y - 6 + Math.round(Math.sin(t * 6) * 2);
        var ax = x + Math.floor(w / 2);
        ctx.fillStyle = "#231710";
        ctx.fillRect(ax - 5, arrowY - 5, 10, 7);
        ctx.fillStyle = "#f4d263";
        ctx.fillRect(ax - 4, arrowY - 4, 8, 3);
        ctx.fillRect(ax - 2, arrowY - 1, 4, 2);
        ctx.fillRect(ax - 1, arrowY + 1, 2, 1);
      }
    }

    function drawRainWeather(ctx, width, height, dt) {
      ctx.fillStyle = "rgba(24, 52, 72, 0.14)";
      ctx.fillRect(0, 0, width, height);
      for (var i = 0; i < raindrops.length; i++) {
        var d = raindrops[i];
        d.y += d.speed * dt;
        d.x -= (d.speed * 0.18) * dt;
        if (d.y > height - 8) {
          if (splashes.length < 28 && i % 3 === 0) {
            splashes.push({ x: d.x, y: Math.max(106, d.y), life: 0.24 });
          }
          d.y = -4;
          d.x = ((d.x + 60) % width);
        }
        if (d.x < 0) d.x += width;
        ctx.fillStyle = i % 2 === 0 ? "rgba(182, 229, 245, 0.72)" : "rgba(138, 212, 223, 0.52)";
        ctx.fillRect(Math.floor(d.x), Math.floor(d.y), 1, Math.min(3, d.len));
      }
      for (var s = splashes.length - 1; s >= 0; s--) {
        var sp = splashes[s];
        sp.life -= dt;
        if (sp.life <= 0) { splashes.splice(s, 1); continue; }
        ctx.fillStyle = "rgba(218, 245, 255, 0.65)";
        ctx.fillRect(Math.floor(sp.x) - 2, Math.floor(sp.y), 1, 1);
        ctx.fillRect(Math.floor(sp.x) + 2, Math.floor(sp.y), 1, 1);
      }
    }

    function updateSeagulls(dt, width, isRainy) {
      seagullSpawnTimer -= dt;
      if (seagullSpawnTimer <= 0) {
        var count = isRainy ? 1 : (1 + Math.floor(Math.random() * 2));
        var fromLeft = Math.random() > 0.45;
        var baseY = 10 + Math.floor(Math.random() * 26);
        var baseSpeed = 20 + Math.random() * 14;
        for (var c = 0; c < count; c++) {
          seagulls.push({
            x: fromLeft ? (-12 - c * 16) : (width + 12 + c * 16),
            y: baseY + c * 4,
            vx: fromLeft ? baseSpeed : -baseSpeed,
            flapPhase: Math.random() * Math.PI * 2,
            flapSpeed: 6 + Math.random() * 2,
            bobPhase: Math.random() * Math.PI * 2
          });
        }
        seagullSpawnTimer = isRainy ? 6.0 : 3.2;
      }
      for (var i = seagulls.length - 1; i >= 0; i--) {
        var g = seagulls[i];
        g.x += g.vx * dt;
        g.flapPhase += g.flapSpeed * dt;
        g.bobPhase += 2.2 * dt;
        if ((g.vx > 0 && g.x > width + 24) || (g.vx < 0 && g.x < -24)) {
          seagulls.splice(i, 1);
        }
      }
    }

    function drawSeagulls(ctx, isRainy) {
      var bodyColor = isRainy ? "#dce6ee" : "#fff9eb";
      var outlineColor = isRainy ? "#2b3e4c" : "#4a3324";
      for (var i = 0; i < seagulls.length; i++) {
        var g = seagulls[i];
        var gx = Math.floor(g.x);
        var gy = Math.floor(g.y + Math.sin(g.bobPhase) * 1.5);
        var flap = Math.sin(g.flapPhase);
        ctx.fillStyle = outlineColor;
        ctx.fillRect(gx, gy + 1, 3, 1);
        ctx.fillStyle = bodyColor;
        ctx.fillRect(gx, gy, 3, 1);
        if (flap > 0.25) {
          ctx.fillRect(gx - 2, gy - 1, 2, 1);
          ctx.fillRect(gx + 3, gy - 1, 2, 1);
        } else {
          ctx.fillRect(gx - 2, gy + 1, 2, 1);
          ctx.fillRect(gx + 3, gy + 1, 2, 1);
        }
      }
    }

    function drawParticles(ctx, dt) {
      for (var i = particles.length - 1; i >= 0; i--) {
        var p = particles[i];
        p.life -= dt;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 45 * dt;
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.floor(p.x), Math.floor(p.y), 3, 3);
      }
    }

    function tick(ts) {
      if (!lastTs) lastTs = ts;
      var rawDt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;

      var state = stateProvider ? stateProvider() : null;
      var reduced = state && state.reducedMotion;
      var dt = reduced ? 0 : rawDt;
      animTime += dt;

      var isRainy = state ? state.weather === "rainy" : false;
      var region = state ? state.region : "coastal";
      var shipDocked = state ? state.shipDocked : false;
      if (!reduced) updateSeagulls(dt, 480, isRainy);

      var titleScreen = document.getElementById("title-screen");
      if (titleCanvas && titleScreen && titleScreen.style.display !== "none") {
        tCtx.imageSmoothingEnabled = false;
        drawBackdropScene(tCtx, titleCanvas.width, titleCanvas.height, animTime, false, "coastal", true);
        if (region !== "valley") drawSeagulls(tCtx, false);
      }

      var storyScreen = document.getElementById("story-screen");
      if (storyCanvas && storyScreen && storyScreen.style.display !== "none") {
        sCtx.imageSmoothingEnabled = false;
        var sRegion = storyCanvas.dataset.region || "coastal";
        drawBackdropScene(sCtx, storyCanvas.width, storyCanvas.height, animTime, false, sRegion, true);
        if (sRegion !== "valley") drawSeagulls(sCtx, false);
      }

      if (marketCanvas && mCtx && state && state.merchants && state.merchants.length) {
        mCtx.imageSmoothingEnabled = false;
        drawBackdropScene(mCtx, marketCanvas.width, marketCanvas.height, animTime, isRainy, region, shipDocked);
        if (region !== "valley") drawSeagulls(mCtx, isRainy);
        for (var i = 0; i < state.merchants.length; i++) {
          var m = state.merchants[i];
          var isOpen = state.turnsUsed >= (m.opensAtTurn || 0);
          drawMerchantBooth(mCtx, m, m.id === state.selectedMerchantId, animTime, isOpen);
        }
        drawParticles(mCtx, dt);
        if (isRainy && !reduced) {
          drawRainWeather(mCtx, marketCanvas.width, marketCanvas.height, dt);
        }
      }

      window.requestAnimationFrame(tick);
    }

    function renderRegionThumbnail(canvas, region, shipDocked) {
      if (!canvas) return;
      var ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      drawBackdropScene(ctx, canvas.width, canvas.height, 1.2, region === "coastal_windy", region, !!shipDocked);
    }

    return {
      init: function (getStateFn, onBoothClick) {
        stateProvider = getStateFn;
        marketCanvas = document.getElementById("market-canvas");
        titleCanvas = document.getElementById("title-bg-canvas");
        storyCanvas = document.getElementById("story-scene-canvas");
        mCtx = marketCanvas.getContext("2d");
        tCtx = titleCanvas.getContext("2d");
        sCtx = storyCanvas ? storyCanvas.getContext("2d") : null;

        marketCanvas.addEventListener("click", function (ev) {
          var state = stateProvider ? stateProvider() : null;
          if (!state || !state.merchants) return;
          var rect = marketCanvas.getBoundingClientRect();
          var cx = (ev.clientX - rect.left) * (marketCanvas.width / rect.width);
          var cy = (ev.clientY - rect.top) * (marketCanvas.height / rect.height);
          for (var i = 0; i < state.merchants.length; i++) {
            var m = state.merchants[i];
            if (cx >= m.boothX && cx <= m.boothX + m.boothW && cy >= m.boothY - 10 && cy <= m.boothY + m.boothH) {
              if (typeof onBoothClick === "function") onBoothClick(m.id);
              return;
            }
          }
        });

        window.requestAnimationFrame(tick);
      },
      spawnTradeBurst: spawnTradeBurst,
      renderRegionThumbnail: renderRegionThumbnail
    };
  })();

  global.AMRenderer = {
    drawSpriteOnCanvas: drawSpriteOnCanvas,
    renderAllStaticSprites: renderAllStaticSprites,
    MarketSceneRenderer: MarketSceneRenderer
  };
})(window);

(function (global) {
  "use strict";

  var Data = global.AMData;
  var Engine = global.AMEngine;
  var AudioFX = global.AMAudio;
  var Renderer = global.AMRenderer;

  var SaveManager = Engine.SaveManager;
  var InventoryManager = Engine.InventoryManager;
  var TradeManager = Engine.TradeManager;
  var LevelManager = Engine.LevelManager;
  var ProgressManager = Engine.ProgressManager;

  function createMiniSprite(spriteKey, scale, size) {
    var c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    Renderer.drawSpriteOnCanvas(c, spriteKey, scale);
    return c;
  }

  /* =========================================================================
     UIManager — Renders All Screens, Panels, Cards, and Modals
     ========================================================================= */
  var UIManager = (function () {
    var lastInventorySnapshot = {};
    var journalFilter = "all";

    function openModal(id) {
      var el = document.getElementById(id);
      if (el) el.classList.add("open");
    }

    function closeModal(id) {
      var el = document.getElementById(id);
      if (el) el.classList.remove("open");
    }

    function closeAllModals() {
      var modals = document.querySelectorAll(".modal-backdrop.open");
      for (var i = 0; i < modals.length; i++) {
        modals[i].classList.remove("open");
      }
    }

    function showScreen(screenName) {
      var screens = ["title-screen", "story-screen", "map-screen", "game-shell"];
      for (var i = 0; i < screens.length; i++) {
        var el = document.getElementById(screens[i]);
        if (!el) continue;
        if (screens[i] === screenName) {
          el.style.display = "flex";
          el.classList.add("active");
        } else {
          el.style.display = "none";
          el.classList.remove("active");
        }
      }
    }

    function renderTitleScreen(saveData) {
      var hasProgress = saveData.completedLevels.length > 0 || Object.keys(saveData.activeRuns || {}).length > 0;
      var contBtn = document.getElementById("btn-continue-game");
      if (contBtn) {
        contBtn.style.display = hasProgress ? "inline-flex" : "none";
      }
    }

    function renderStoryScreen(kind, stepIndex) {
      var lines = kind === "prologue" ? Data.PROLOGUE_LINES : Data.EPILOGUE_LINES;
      var item = lines[stepIndex] || lines[0];
      document.getElementById("story-kicker").textContent = kind === "prologue" ? "Prolog Perjalanan" : "Epilog Saudagar";
      document.getElementById("story-title").textContent = kind === "prologue" ? "Mimpi Dua Takar Garam" : "Catatan Pertama Nusantara";
      document.getElementById("story-speaker").textContent = item.speaker + " · " + (stepIndex + 1) + " / " + lines.length;
      document.getElementById("story-line").textContent = item.text;
      var sceneCanvas = document.getElementById("story-scene-canvas");
      if (sceneCanvas) sceneCanvas.dataset.region = item.scene || "coastal";

      var speakerAvatar = document.getElementById("story-avatar");
      speakerAvatar.innerHTML = "";
      speakerAvatar.appendChild(createMiniSprite(item.speaker === "Ka'ani" ? "kaani" : "bela", 2.5, 40));

      var nextBtn = document.getElementById("btn-story-next");
      var isLast = stepIndex >= lines.length - 1;
      nextBtn.textContent = isLast ? (kind === "prologue" ? "Masuk Peta Perjalanan" : "Kembali ke Peta") : "Lanjut";
      document.getElementById("btn-story-skip").style.display = kind === "prologue" ? "inline-flex" : "none";
    }

    function renderMapScreen(saveData) {
      var levels = LevelManager.getAllLevels();
      var doneCount = saveData.completedLevels.length;
      var questCount = saveData.completedQuests.length;
      document.getElementById("map-summary-text").textContent =
        doneCount + " / " + levels.length + " Bab Selesai · " +
        questCount + " / " + levels.length + " Lencana Belajar · " +
        (saveData.pkdPoints || 0) + " PKD";

      var grid = document.getElementById("map-grid");
      grid.innerHTML = "";

      for (var i = 0; i < levels.length; i++) {
        (function (lvl) {
          var unlocked = ProgressManager.isLevelUnlocked(saveData, lvl.id);
          var completed = saveData.completedLevels.indexOf(lvl.id) !== -1;
          var questDone = saveData.completedQuests.indexOf(lvl.id) !== -1;
          var stats = saveData.levelStats[lvl.id] || { bestScore: 0, bestStars: 0 };
          var hasSavedRun = !!(saveData.activeRuns && saveData.activeRuns[lvl.id]);

          var card = document.createElement("article");
          card.className = "map-card" + (completed ? " completed" : unlocked ? " available" : " locked");

          var thumbWrap = document.createElement("div");
          thumbWrap.className = "map-thumb-wrap";
          var thumb = document.createElement("canvas");
          thumb.width = 240;
          thumb.height = 96;
          thumb.className = "map-thumb-canvas";
          Renderer.MarketSceneRenderer.renderRegionThumbnail(thumb, lvl.region, completed);
          thumbWrap.appendChild(thumb);

          var body = document.createElement("div");
          body.className = "map-card-body";

          var meta = document.createElement("div");
          meta.className = "map-card-meta";
          meta.textContent = lvl.chapter + " · " + lvl.topic;

          var title = document.createElement("h3");
          title.className = "map-card-title";
          title.textContent = lvl.title;

          var statusLine = document.createElement("div");
          statusLine.className = "map-card-status tabular";
          if (!unlocked) {
            statusLine.textContent = "Terkunci · Selesaikan bab sebelumnya";
          } else if (completed) {
            statusLine.textContent = "Selesai · Skor " + stats.bestScore + " · " + stats.bestStars + "/3 Bintang" + (questDone ? " · Lencana" : "");
          } else if (hasSavedRun) {
            statusLine.textContent = "Tersedia · Progres tersimpan siap dilanjutkan";
          } else {
            statusLine.textContent = "Tersedia · Target: " + lvl.targetQty + " " + Data.ITEMS[lvl.targetItem].name;
          }

          var starsRow = document.createElement("div");
          starsRow.className = "map-card-stars";
          for (var s = 1; s <= 3; s++) {
            starsRow.appendChild(createMiniSprite(s <= stats.bestStars ? "star" : "starEmpty", 1.25, 20));
          }

          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "pixel-btn " + (unlocked ? "pixel-btn-gold" : "");
          btn.disabled = !unlocked;
          btn.textContent = !unlocked ? "Terkunci" : hasSavedRun ? "Lanjutkan" : completed ? "Main Lagi" : "Mulai Bab";
          btn.addEventListener("click", function () {
            GameManager.startLevel(lvl.id, !hasSavedRun);
          });

          var footer = document.createElement("div");
          footer.className = "map-card-footer";
          footer.appendChild(starsRow);
          footer.appendChild(btn);

          body.appendChild(meta);
          body.appendChild(title);
          body.appendChild(statusLine);
          body.appendChild(footer);

          card.appendChild(thumbWrap);
          card.appendChild(body);
          grid.appendChild(card);
        })(levels[i]);
      }
    }

    function renderTopHud(state, level) {
      var weatherCfg = Data.WEATHER_TYPES[state.weather] || Data.WEATHER_TYPES.sunny;
      var weatherBtn = document.getElementById("btn-weather-toggle");
      var weatherEl = document.getElementById("hud-weather");
      weatherEl.textContent = weatherCfg.label;
      weatherEl.classList.toggle("rainy", state.weather === "rainy");
      weatherBtn.title = level.allowWeatherToggle
        ? "Klik untuk mengganti cuaca pasar (Cerah / Hujan)"
        : "Kondisi cuaca bab ini tetap sesuai skenario";
      Renderer.drawSpriteOnCanvas(
        document.getElementById("hud-weather-icon"),
        state.weather === "rainy" ? "rain" : "sun",
        1.5
      );

      var turnsEl = document.getElementById("hud-turns");
      turnsEl.textContent = state.turnsRemaining + " / " + state.maxTurns;
      turnsEl.classList.toggle("warn", state.turnsRemaining <= 1 && state.outcome === "playing");

      var targetItem = Data.ITEMS[level.targetItem];
      var haveTarget = InventoryManager.getCount(level.targetItem);
      document.getElementById("hud-target").textContent =
        targetItem.name + " (" + haveTarget + "/" + level.targetQty + ")";

      document.getElementById("hud-subtitle").textContent = level.chapter + " · " + level.title;

      // Sidebar Mission Details
      document.getElementById("side-chapter-badge").textContent = "TAHAP " + level.id;
      document.getElementById("side-level-name").textContent = level.title;
      document.getElementById("side-mission-goal").textContent = "Dapatkan " + level.targetQty + " " + targetItem.name;
      document.getElementById("side-turns").textContent = state.turnsRemaining + " Tersisa";
      document.getElementById("side-weather").textContent = weatherCfg.detail;
      document.getElementById("side-topic").textContent = level.topic;
      document.getElementById("side-reward").textContent = level.rewardLabel;

      var targetCard = document.getElementById("target-card");
      targetCard.classList.toggle("complete", haveTarget >= level.targetQty);
      var targetSpriteEl = document.getElementById("side-target-sprite");
      Renderer.drawSpriteOnCanvas(targetSpriteEl, level.targetItem, 2);
      document.getElementById("side-target-name").textContent = targetItem.name;
      document.getElementById("side-target-progress").textContent =
        "Progres: " + haveTarget + " / " + level.targetQty;

      var soundOn = AudioFX.isEnabled();
      document.getElementById("hud-sound-label").textContent = soundOn ? "Suara Aktif" : "Bisu";
      Renderer.drawSpriteOnCanvas(document.getElementById("hud-sound-icon"), soundOn ? "soundOn" : "soundOff", 1.5);
    }

    function renderMarketConditionBanner(state, level) {
      var banner = document.getElementById("market-condition-bar");
      var cond = level.marketCondition;
      if (!cond) {
        banner.style.display = "none";
        return;
      }
      banner.style.display = "flex";
      var titleEl = document.getElementById("market-cond-title");
      var reasonEl = document.getElementById("market-cond-reason");
      var badgeEl = document.getElementById("market-cond-badge");
      var compEl = document.getElementById("market-cond-comp");

      if (level.events && level.events.length > 0 && state.shipDocked) {
        var lastEv = level.events[level.events.length - 1];
        titleEl.textContent = lastEv.title;
        reasonEl.textContent = lastEv.message;
        badgeEl.textContent = "Event Aktif";
      } else {
        titleEl.textContent = cond.title;
        reasonEl.textContent = cond.reason;
        badgeEl.textContent = cond.badge;
      }

      if (cond.comparison) {
        compEl.style.display = "flex";
        compEl.innerHTML =
          "<span><strong>" + cond.comparison.title + ":</strong></span>" +
          "<span>" + cond.comparison.normal + "</span>" +
          "<span aria-hidden='true'>·</span>" +
          "<span class='comp-highlight'>" + cond.comparison.current + "</span>";
      } else {
        compEl.style.display = "none";
      }
    }

    function renderBoothStrip(state) {
      var strip = document.getElementById("booth-strip");
      strip.innerHTML = "";
      strip.style.gridTemplateColumns = "repeat(" + Math.min(state.merchants.length, 5) + ", minmax(0, 1fr))";

      for (var i = 0; i < state.merchants.length; i++) {
        (function (m) {
          var isOpen = TradeManager.isMerchantOpen(m, state.turnsUsed);
          var card = document.createElement("button");
          card.type = "button";
          card.className = "booth-card" +
            (m.id === state.selectedMerchantId ? " selected" : "") +
            (!isOpen ? " locked-booth" : m.stock <= 0 ? " sold-out" : "");
          card.setAttribute("role", "option");
          card.setAttribute("aria-selected", m.id === state.selectedMerchantId ? "true" : "false");

          var top = document.createElement("div");
          top.className = "booth-card-top";

          var nameEl = document.createElement("span");
          nameEl.className = "booth-name";
          nameEl.textContent = m.name;

          var stockEl = document.createElement("span");
          stockEl.className = "booth-stock tabular";
          if (!isOpen) {
            stockEl.textContent = "Tiba Giliran " + ((m.opensAtTurn || 1) + 1);
          } else {
            stockEl.textContent = m.stock > 0 ? "Stok: " + m.stock : "Habis";
          }

          top.appendChild(nameEl);
          top.appendChild(stockEl);

          var offerRow = document.createElement("div");
          offerRow.className = "booth-offer-row";

          var reqSide = document.createElement("span");
          reqSide.className = "booth-offer-side";
          for (var r = 0; r < m.requires.length; r++) {
            if (r > 0) {
              var plus = document.createElement("span");
              plus.textContent = "+";
              reqSide.appendChild(plus);
            }
            reqSide.appendChild(createMiniSprite(m.requires[r].item, 1, 16));
            var rTxt = document.createElement("span");
            rTxt.textContent = m.requires[r].qty + " " + Data.ITEMS[m.requires[r].item].name;
            reqSide.appendChild(rTxt);
          }

          var arrow = document.createElement("span");
          arrow.className = "booth-arrow";
          arrow.textContent = "->";

          var giveSide = document.createElement("span");
          giveSide.className = "booth-offer-side";
          for (var g = 0; g < m.gives.length; g++) {
            giveSide.appendChild(createMiniSprite(m.gives[g].item, 1, 16));
            var gTxt = document.createElement("span");
            gTxt.textContent = m.gives[g].qty + " " + Data.ITEMS[m.gives[g].item].name;
            giveSide.appendChild(gTxt);
          }

          offerRow.appendChild(reqSide);
          offerRow.appendChild(arrow);
          offerRow.appendChild(giveSide);

          card.appendChild(top);
          card.appendChild(offerRow);
          card.addEventListener("click", function () {
            GameManager.selectMerchant(m.id);
          });
          strip.appendChild(card);
        })(state.merchants[i]);
      }
    }

    function renderInventory(level) {
      var inv = InventoryManager.getAll();
      var grid = document.getElementById("inventory-grid");
      grid.innerHTML = "";
      var keys = level.relevantItems || Object.keys(inv);
      for (var i = 0; i < keys.length; i++) {
        var id = keys[i];
        var qty = inv[id] || 0;
        var changed = qty !== (lastInventorySnapshot[id] || 0);
        var minFresh = InventoryManager.getMinFreshness(id);

        var slot = document.createElement("div");
        slot.className = "inv-slot " + (qty > 0 ? "has-item" : "empty-item") + (changed ? " flash" : "");

        var iconBox = document.createElement("div");
        iconBox.className = "inv-icon-box";
        iconBox.appendChild(createMiniSprite(id, 1.75, 28));

        var meta = document.createElement("div");
        meta.className = "inv-meta";

        var nameEl = document.createElement("span");
        nameEl.className = "inv-name";
        nameEl.textContent = Data.ITEMS[id].name;

        var qtyEl = document.createElement("span");
        qtyEl.className = "inv-qty tabular";
        qtyEl.textContent = "x" + qty;

        meta.appendChild(nameEl);
        meta.appendChild(qtyEl);

        if (qty > 0 && minFresh !== null) {
          var freshEl = document.createElement("span");
          freshEl.className = "inv-freshness tabular";
          freshEl.textContent = "Sisa " + minFresh + " giliran";
          meta.appendChild(freshEl);
        }

        slot.appendChild(iconBox);
        slot.appendChild(meta);
        grid.appendChild(slot);
      }
      document.getElementById("inv-total-count").textContent = InventoryManager.totalCount() + " barang";
      lastInventorySnapshot = inv;
    }

    function renderTradePanel(state, level) {
      var body = document.getElementById("trade-panel-body");
      body.innerHTML = "";

      var merchant = null;
      for (var i = 0; i < state.merchants.length; i++) {
        if (state.merchants[i].id === state.selectedMerchantId) {
          merchant = state.merchants[i];
          break;
        }
      }

      if (!merchant) {
        var emptyMsg = document.createElement("div");
        emptyMsg.style.padding = "20px 8px";
        emptyMsg.style.textAlign = "center";
        emptyMsg.style.color = "var(--ink-soft)";
        emptyMsg.textContent = "Pilih salah satu kios pedagang di atas untuk memeriksa penawaran barter.";
        body.appendChild(emptyMsg);
        return;
      }

      var isOpen = TradeManager.isMerchantOpen(merchant, state.turnsUsed);
      var check = TradeManager.canTrade(merchant, state.turnsRemaining, state.turnsUsed);

      var head = document.createElement("div");
      head.className = "trade-merchant-header";

      var idWrap = document.createElement("div");
      idWrap.className = "trade-merchant-id";

      var pBox = document.createElement("div");
      pBox.className = "merchant-portrait-box";
      pBox.appendChild(createMiniSprite(merchant.sprite, 2.5, 40));

      var info = document.createElement("div");
      var mName = document.createElement("div");
      mName.className = "trade-merchant-name";
      mName.textContent = merchant.name;
      var mRole = document.createElement("div");
      mRole.className = "trade-merchant-role";
      mRole.textContent = merchant.role;
      info.appendChild(mName);
      info.appendChild(mRole);

      idWrap.appendChild(pBox);
      idWrap.appendChild(info);

      var stockBadge = document.createElement("div");
      stockBadge.className = "trade-stock-text tabular" + (!isOpen || merchant.stock <= 0 ? " out" : "");
      stockBadge.textContent = !isOpen
        ? "Buka Setelah Giliran " + merchant.opensAtTurn
        : (merchant.stock > 0 ? "Stok Tersedia: " + merchant.stock : "Stok Habis");

      head.appendChild(idWrap);
      head.appendChild(stockBadge);
      body.appendChild(head);

      var quoteBox = document.createElement("div");
      quoteBox.className = "trade-merchant-quote";
      quoteBox.textContent = "“" + (isOpen ? merchant.greeting : (merchant.lockedGreeting || merchant.greeting)) + "”";
      body.appendChild(quoteBox);

      var exRow = document.createElement("div");
      exRow.className = "trade-exchange-row";

      var giveBox = document.createElement("div");
      giveBox.className = "trade-box";
      var giveLbl = document.createElement("div");
      giveLbl.className = "trade-box-label";
      giveLbl.textContent = "Anda Berikan";
      giveBox.appendChild(giveLbl);

      var reqList = document.createElement("div");
      reqList.className = "trade-item-list";
      for (var r = 0; r < merchant.requires.length; r++) {
        var req = merchant.requires[r];
        var have = InventoryManager.getCount(req.item);
        var enough = have >= req.qty;

        var line = document.createElement("div");
        line.className = "trade-item-line";

        var left = document.createElement("span");
        left.className = "trade-item-left";
        left.appendChild(createMiniSprite(req.item, 1.25, 20));
        var txt = document.createElement("span");
        txt.textContent = req.qty + " " + Data.ITEMS[req.item].name;
        left.appendChild(txt);

        var stat = document.createElement("span");
        stat.className = "trade-req-status tabular " + (enough ? "ok" : "missing");
        stat.textContent = enough ? "Punya " + have : "Perlu " + req.qty + " (Punya " + have + ")";

        line.appendChild(left);
        line.appendChild(stat);
        reqList.appendChild(line);
      }
      giveBox.appendChild(reqList);

      var centerArrow = document.createElement("div");
      centerArrow.className = "trade-center-arrow";
      centerArrow.textContent = "=>";

      var recBox = document.createElement("div");
      recBox.className = "trade-box";
      var recLbl = document.createElement("div");
      recLbl.className = "trade-box-label";
      recLbl.textContent = "Anda Terima";
      recBox.appendChild(recLbl);

      var recList = document.createElement("div");
      recList.className = "trade-item-list";
      for (var g = 0; g < merchant.gives.length; g++) {
        var gv = merchant.gives[g];
        var gLine = document.createElement("div");
        gLine.className = "trade-item-line";
        var gLeft = document.createElement("span");
        gLeft.className = "trade-item-left";
        gLeft.appendChild(createMiniSprite(gv.item, 1.25, 20));
        var gTxt = document.createElement("span");
        gTxt.textContent = gv.qty + " " + Data.ITEMS[gv.item].name;
        gLeft.appendChild(gTxt);
        gLine.appendChild(gLeft);
        if (InventoryManager.isPerishableActive(gv.item)) {
          var pNote = document.createElement("span");
          pNote.className = "trade-req-status missing";
          pNote.textContent = "Mudah rusak";
          gLine.appendChild(pNote);
        }
        recList.appendChild(gLine);
      }
      recBox.appendChild(recList);

      exRow.appendChild(giveBox);
      exRow.appendChild(centerArrow);
      exRow.appendChild(recBox);
      body.appendChild(exRow);

      var footer = document.createElement("div");
      footer.className = "trade-footer";

      var fb = document.createElement("div");
      fb.className = "trade-feedback" + (state.feedbackType ? " " + state.feedbackType : "");
      fb.textContent = state.feedbackMessage || check.reason;

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pixel-btn pixel-btn-gold trade-confirm-btn";
      btn.textContent = "Periksa Barter";
      btn.disabled = !check.valid || state.outcome !== "playing";
      btn.addEventListener("click", function () {
        GameManager.openTradePreview();
      });

      footer.appendChild(fb);
      footer.appendChild(btn);
      body.appendChild(footer);

      var weatherCfg = Data.WEATHER_TYPES[state.weather] || Data.WEATHER_TYPES.sunny;
      document.getElementById("trade-efficiency-badge").textContent =
        "Efisiensi: " + Math.round(weatherCfg.efficiency * 100) + "% · 1 Giliran";
    }

    function renderCompanionDialogue(state, level) {
      var targetCount = InventoryManager.getCount(level.targetItem);
      var text = "";
      if (targetCount >= level.targetQty) {
        text = "Luar biasa! " + Data.ITEMS[level.targetItem].name + " sudah lengkap. " + level.storyEnding;
      } else if (state.turnsRemaining <= 0) {
        text = "Giliran habis sebelum target tercapai. Jangan menyerah—klik Ulangi dan susun urutan transaksi baru!";
      } else if (state.lastEventNotice) {
        text = state.lastEventNotice;
      } else {
        text = level.storyIntro;
      }
      document.getElementById("companion-dialogue").textContent = text;
    }

    function renderTradePreviewModal(preview) {
      var m = preview.merchant;
      document.getElementById("preview-merchant-name").textContent = m.name + " · " + m.role;
      var giveStr = m.requires.map(function (r) { return r.qty + " " + Data.ITEMS[r.item].name; }).join(" + ");
      var recStr = m.gives.map(function (g) { return g.qty + " " + Data.ITEMS[g.item].name; }).join(" + ");
      document.getElementById("preview-exchange-text").textContent =
        "Serahkan " + giveStr + " untuk menerima " + recStr + ". Transaksi ini memakai 1 giliran.";

      var afterList = document.getElementById("preview-after-list");
      afterList.innerHTML = "";
      var keys = Object.keys(preview.afterItems);
      var hasAny = false;
      for (var i = 0; i < keys.length; i++) {
        var id = keys[i];
        var qty = preview.afterItems[id];
        if (qty > 0) {
          hasAny = true;
          var chip = document.createElement("div");
          chip.className = "preview-item-chip";
          chip.appendChild(createMiniSprite(id, 1.25, 20));
          var txt = document.createElement("span");
          txt.className = "tabular";
          txt.textContent = Data.ITEMS[id].name + " x" + qty;
          chip.appendChild(txt);
          afterList.appendChild(chip);
        }
      }
      if (!hasAny) {
        afterList.textContent = "Tas menjadi kosong.";
      }

      var warnBox = document.getElementById("preview-perish-warn");
      if (preview.spoilWarnings.length > 0) {
        var names = preview.spoilWarnings.map(function (id) { return Data.ITEMS[id].name; }).join(", ");
        warnBox.style.display = "block";
        warnBox.textContent = "Peringatan Daya Simpan: " + names + " di tasmu akan membusuk pada akhir giliran ini jika tidak dipakai dalam barter ini!";
      } else {
        warnBox.style.display = "none";
      }

      openModal("modal-trade-preview");
    }

    function renderHistoryModal(state) {
      var list = document.getElementById("history-list");
      list.innerHTML = "";
      if (!state.history || state.history.length === 0) {
        list.innerHTML = "<p style='font-size:13px;color:var(--ink-soft);'>Belum ada transaksi yang dilakukan pada bab ini.</p>";
      } else {
        for (var i = 0; i < state.history.length; i++) {
          var h = state.history[i];
          var row = document.createElement("div");
          row.className = "tutorial-step";
          var num = document.createElement("div");
          num.className = "tutorial-num";
          num.textContent = String(i + 1);
          var copy = document.createElement("div");
          copy.innerHTML =
            "<strong>" + h.merchantName + "</strong>" +
            "<p style='font-size:13px;color:var(--ink-soft);margin-top:2px;'>Memberikan " + h.giveText + " -> Menerima " + h.receiveText + "</p>";
          row.appendChild(num);
          row.appendChild(copy);
          list.appendChild(row);
        }
      }
      openModal("modal-history");
    }

    function renderHintsModal(level, unlockedTier) {
      var container = document.getElementById("hints-container");
      container.innerHTML = "";
      var labels = ["Petunjuk Ringan (Gratis)", "Petunjuk Strategi (Gratis)", "Solusi Lengkap (-100 Skor Bonus)"];
      for (var i = 0; i < level.hints.length; i++) {
        var box = document.createElement("div");
        box.className = "tutorial-step";
        var num = document.createElement("div");
        num.className = "tutorial-num";
        num.textContent = String(i + 1);

        var content = document.createElement("div");
        content.style.flex = "1";
        var title = document.createElement("strong");
        title.textContent = labels[i];
        content.appendChild(title);

        if (i < unlockedTier) {
          var p = document.createElement("p");
          p.style.fontSize = "13px";
          p.style.color = "var(--ink-soft)";
          p.style.marginTop = "4px";
          p.textContent = level.hints[i];
          content.appendChild(p);
        } else if (i === unlockedTier) {
          var btnWrap = document.createElement("div");
          btnWrap.style.marginTop = "6px";
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "pixel-btn pixel-btn-gold";
          btn.textContent = "Buka Tahap " + (i + 1);
          btn.addEventListener("click", function () {
            GameManager.unlockNextHint();
          });
          btnWrap.appendChild(btn);
          content.appendChild(btnWrap);
        } else {
          var lockedP = document.createElement("p");
          lockedP.style.fontSize = "12px";
          lockedP.style.color = "var(--ink-soft)";
          lockedP.style.marginTop = "4px";
          lockedP.textContent = "Buka petunjuk sebelumnya terlebih dahulu.";
          content.appendChild(lockedP);
        }

        box.appendChild(num);
        box.appendChild(content);
        container.appendChild(box);
      }
      openModal("modal-hints");
    }

    function renderQuestModal(level, saveData, feedbackHtml, selectedChoice) {
      var q = level.quest;
      var completed = saveData.completedQuests.indexOf(level.id) !== -1;
      document.getElementById("quest-modal-title").textContent = "Misi Sampingan · " + q.title;
      document.getElementById("quest-prompt").textContent = q.prompt;

      var choicesWrap = document.getElementById("quest-choices");
      choicesWrap.innerHTML = "";
      for (var i = 0; i < q.choices.length; i++) {
        (function (idx) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "pixel-btn quest-choice-btn" + (selectedChoice === idx ? " pixel-btn-gold" : "");
          btn.textContent = q.choices[idx];
          btn.addEventListener("click", function () {
            GameManager.answerSideQuest(idx);
          });
          choicesWrap.appendChild(btn);
        })(i);
      }

      var fb = document.getElementById("quest-feedback");
      if (feedbackHtml) {
        fb.innerHTML = feedbackHtml;
        fb.style.display = "block";
      } else if (completed) {
        fb.textContent = "Selesai! " + q.why + " (Lencana Penjelajah sudah diperoleh).";
        fb.style.display = "block";
      } else {
        fb.style.display = "none";
      }

      var readJournalBtn = document.getElementById("btn-quest-open-journal");
      readJournalBtn.style.display = q.journalId ? "inline-flex" : "none";
      openModal("modal-quest");
    }

    function renderEncyclopedia(saveData, filterCat) {
      if (filterCat) journalFilter = filterCat;
      var tabs = document.querySelectorAll("[data-journal-filter]");
      for (var t = 0; t < tabs.length; t++) {
        var active = tabs[t].getAttribute("data-journal-filter") === journalFilter;
        tabs[t].className = "pixel-btn " + (active ? "pixel-btn-gold" : "");
      }

      var grid = document.getElementById("encyclopedia-grid");
      grid.innerHTML = "";
      var entries = Data.JOURNAL_ENTRIES;
      for (var i = 0; i < entries.length; i++) {
        var entry = entries[i];
        if (journalFilter === "culture" && entry.category.indexOf("Kerajinan") === -1 && entry.category.indexOf("Sejarah") === -1) continue;
        if (journalFilter === "commodity" && entry.category.indexOf("Pangan") === -1 && entry.category.indexOf("Laut") === -1 && entry.category.indexOf("Rempah") === -1) continue;
        if (journalFilter === "economy" && entry.category !== "Konsep Ekonomi") continue;

        var unlocked = saveData.unlockedJournal.indexOf(entry.id) !== -1;
        var card = document.createElement("div");
        card.className = "ency-card" + (unlocked ? "" : " ency-locked");

        var top = document.createElement("div");
        top.className = "ency-top";

        var sWrap = document.createElement("div");
        sWrap.className = "ency-sprite-wrap";
        sWrap.appendChild(createMiniSprite(entry.sprite, 2.25, 36));

        var meta = document.createElement("div");
        var title = document.createElement("div");
        title.className = "ency-item-title";
        title.textContent = entry.name;
        var sub = document.createElement("div");
        sub.className = "ency-item-sub";
        sub.textContent = entry.category + " · " + entry.region;
        meta.appendChild(title);
        meta.appendChild(sub);

        top.appendChild(sWrap);
        top.appendChild(meta);
        card.appendChild(top);

        var body = document.createElement("div");
        body.className = "ency-desc";
        if (unlocked) {
          body.innerHTML =
            "<p><strong>Kegunaan:</strong> " + entry.usage + "</p>" +
            "<p style='margin-top:4px;'><strong>Fakta:</strong> " + entry.history + "</p>" +
            "<p style='margin-top:4px;'><strong>Konsep Ekonomi:</strong> " + entry.economy + "</p>" +
            "<p style='margin-top:4px;font-size:11px;color:var(--wood-mid);'><strong>Sumber:</strong> " + entry.source + " (" + entry.verifiedAt + ")</p>";
        } else {
          body.innerHTML = "<p><em>Entri terkunci — mainkan bab terkait atau selesaikan misi sampingan untuk membuka catatan lengkapnya.</em></p>";
        }
        card.appendChild(body);
        grid.appendChild(card);
      }
    }

    function renderVillageModal(saveData) {
      document.getElementById("village-pkd-count").textContent = (saveData.pkdPoints || 0) + " PKD Tersedia";
      var bGrid = document.getElementById("village-buildings-grid");
      bGrid.innerHTML = "";
      for (var i = 0; i < Data.VILLAGE_BUILDINGS.length; i++) {
        (function (b) {
          var built = saveData.builtBuildings.indexOf(b.id) !== -1;
          var canAfford = (saveData.pkdPoints || 0) >= b.cost;
          var card = document.createElement("div");
          card.className = "ency-card";

          var top = document.createElement("div");
          top.className = "ency-top";
          var iconWrap = document.createElement("div");
          iconWrap.className = "ency-sprite-wrap";
          iconWrap.appendChild(createMiniSprite(b.sprite, 2.25, 36));
          var meta = document.createElement("div");
          meta.innerHTML =
            "<div class='ency-item-title'>" + b.name + "</div>" +
            "<div class='ency-item-sub'>" + (built ? "Sudah Dibangun" : "Biaya: " + b.cost + " PKD") + "</div>";
          top.appendChild(iconWrap);
          top.appendChild(meta);

          var desc = document.createElement("p");
          desc.className = "ency-desc";
          desc.textContent = b.desc + " " + b.benefit;

          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "pixel-btn " + (built ? "pixel-btn-green" : "pixel-btn-gold");
          btn.disabled = built || !canAfford;
          btn.textContent = built ? "Terbangun" : canAfford ? "Bangun (" + b.cost + " PKD)" : "Perlu " + b.cost + " PKD";
          btn.addEventListener("click", function () {
            GameManager.buildVillageBuilding(b.id);
          });

          card.appendChild(top);
          card.appendChild(desc);
          card.appendChild(btn);
          bGrid.appendChild(card);
        })(Data.VILLAGE_BUILDINGS[i]);
      }

      var achGrid = document.getElementById("achievements-list");
      achGrid.innerHTML = "";
      for (var a = 0; a < Data.ACHIEVEMENTS.length; a++) {
        var ach = Data.ACHIEVEMENTS[a];
        var got = saveData.achievements.indexOf(ach.id) !== -1;
        var row = document.createElement("div");
        row.className = "tutorial-step" + (got ? "" : " empty-item");
        var icon = document.createElement("div");
        icon.className = "inv-icon-box";
        icon.appendChild(createMiniSprite(got ? "star" : "starEmpty", 1.5, 24));
        var txt = document.createElement("div");
        txt.innerHTML = "<strong>" + ach.title + "</strong><p style='font-size:12px;color:var(--ink-soft);'>" + ach.desc + "</p>";
        row.appendChild(icon);
        row.appendChild(txt);
        achGrid.appendChild(row);
      }
    }

    function renderSettingsControls(saveData, activeWeather, allowWeatherToggle, inGame) {
      var soundBtn = document.getElementById("btn-toggle-sound");
      soundBtn.textContent = AudioFX.isEnabled() ? "Aktif" : "Mati";
      soundBtn.className = "pixel-btn " + (AudioFX.isEnabled() ? "pixel-btn-green" : "");

      var musicBtn = document.getElementById("btn-toggle-music");
      musicBtn.textContent = AudioFX.isMusicEnabled() ? "Aktif" : "Mati";
      musicBtn.className = "pixel-btn " + (AudioFX.isMusicEnabled() ? "pixel-btn-green" : "");

      var ambBtn = document.getElementById("btn-toggle-ambience");
      ambBtn.textContent = AudioFX.isAmbienceEnabled() ? "Aktif" : "Mati";
      ambBtn.className = "pixel-btn " + (AudioFX.isAmbienceEnabled() ? "pixel-btn-green" : "");

      var volRange = document.getElementById("settings-volume");
      volRange.value = String(saveData.volume);
      document.getElementById("settings-volume-val").textContent = saveData.volume + "%";

      var motionBtn = document.getElementById("btn-toggle-motion");
      motionBtn.textContent = saveData.reducedMotion ? "Hemat Gerak" : "Normal";
      motionBtn.className = "pixel-btn " + (saveData.reducedMotion ? "pixel-btn-wood" : "pixel-btn-green");

      var weatherBtn = document.getElementById("btn-toggle-weather-settings");
      weatherBtn.disabled = !inGame || !allowWeatherToggle;
      weatherBtn.textContent = activeWeather === "rainy" ? "Hujan" : "Cerah";
      weatherBtn.className = "pixel-btn " + (activeWeather === "rainy" ? "pixel-btn-wood" : "pixel-btn-gold");

      var restartSettingsBtn = document.getElementById("btn-restart-from-settings");
      if (restartSettingsBtn) {
        restartSettingsBtn.style.display = inGame ? "inline-flex" : "none";
      }
    }

    function showVictoryModal(payload) {
      var lvl = payload.level;
      document.getElementById("victory-item-title").textContent = Data.ITEMS[lvl.targetItem].name + " Diperoleh!";
      Renderer.drawSpriteOnCanvas(document.getElementById("victory-target-sprite"), lvl.targetItem, 3.25);
      document.getElementById("victory-summary-desc").textContent = lvl.storyEnding;
      document.getElementById("victory-lesson").textContent = "Pembelajaran Ekonomi: " + lvl.lesson;
      document.getElementById("victory-score").textContent = String(payload.score);
      document.getElementById("victory-turns-used").textContent = payload.turnsUsed + " / " + lvl.maxTurns;
      document.getElementById("victory-best-score").textContent = String(payload.bestScore);
      document.getElementById("victory-pkd").textContent = "+" + payload.pkdEarned + " PKD";

      var starsWrap = document.getElementById("victory-stars");
      starsWrap.innerHTML = "";
      starsWrap.setAttribute("aria-label", payload.stars + " dari 3 Bintang Diraih");
      for (var s = 1; s <= 3; s++) {
        starsWrap.appendChild(createMiniSprite(s <= payload.stars ? "star" : "starEmpty", 2.25, 36));
      }

      var histWrap = document.getElementById("victory-history");
      histWrap.innerHTML = "";
      for (var h = 0; h < payload.history.length; h++) {
        var li = document.createElement("li");
        li.textContent = payload.history[h].merchantName + ": " + payload.history[h].giveText + " -> " + payload.history[h].receiveText;
        histWrap.appendChild(li);
      }

      var nextBtn = document.getElementById("btn-victory-next");
      var isFinal = lvl.id >= Data.LEVELS.length;
      nextBtn.textContent = isFinal ? "Lihat Epilog" : "Bab Berikutnya";

      var questBtn = document.getElementById("btn-victory-quest");
      questBtn.textContent = payload.questCompleted ? "Lihat Misi Sampingan" : "Jawab Misi Sampingan (+PKD)";

      openModal("modal-victory");
    }

    function showFailureModal(reason) {
      document.getElementById("failure-reason").textContent = reason;
      openModal("modal-failure");
    }

    return {
      openModal: openModal,
      closeModal: closeModal,
      closeAllModals: closeAllModals,
      showScreen: showScreen,
      renderTitleScreen: renderTitleScreen,
      renderStoryScreen: renderStoryScreen,
      renderMapScreen: renderMapScreen,
      renderTopHud: renderTopHud,
      renderMarketConditionBanner: renderMarketConditionBanner,
      renderBoothStrip: renderBoothStrip,
      renderInventory: renderInventory,
      renderTradePanel: renderTradePanel,
      renderCompanionDialogue: renderCompanionDialogue,
      renderTradePreviewModal: renderTradePreviewModal,
      renderHistoryModal: renderHistoryModal,
      renderHintsModal: renderHintsModal,
      renderQuestModal: renderQuestModal,
      renderEncyclopedia: renderEncyclopedia,
      renderVillageModal: renderVillageModal,
      renderSettingsControls: renderSettingsControls,
      showVictoryModal: showVictoryModal,
      showFailureModal: showFailureModal
    };
  })();

  /* =========================================================================
     GameManager — Central State Machine & Coordinator
     ========================================================================= */
  var GameManager = (function () {
    var saveData = SaveManager.load();
    var activeLevel = LevelManager.getLevelConfig(1);
    var storyState = { kind: "prologue", step: 0 };
    var clearSaveArmed = false;

    var state = {
      levelId: 1,
      region: "coastal",
      weather: "sunny",
      maxTurns: 3,
      turnsRemaining: 3,
      turnsUsed: 0,
      merchants: [],
      selectedMerchantId: null,
      rumorIndex: 0,
      history: [],
      triggeredEventIdx: [],
      shipDocked: false,
      lastEventNotice: "",
      hintsUnlocked: 0,
      usedSolutionHint: false,
      feedbackMessage: "",
      feedbackType: "",
      reducedMotion: !!saveData.reducedMotion,
      outcome: "playing"
    };

    function persistActiveRun() {
      if (state.outcome === "playing") {
        saveData.activeRuns[state.levelId] = {
          turnsRemaining: state.turnsRemaining,
          turnsUsed: state.turnsUsed,
          weather: state.weather,
          inventorySnapshot: InventoryManager.getSnapshot(),
          merchantsState: state.merchants.map(function (m) {
            return { id: m.id, stock: m.stock, gives: m.gives, requires: m.requires, greeting: m.greeting };
          }),
          selectedMerchantId: state.selectedMerchantId,
          history: state.history,
          triggeredEventIdx: state.triggeredEventIdx,
          shipDocked: state.shipDocked,
          hintsUnlocked: state.hintsUnlocked,
          usedSolutionHint: state.usedSolutionHint
        };
      } else {
        delete saveData.activeRuns[state.levelId];
      }
      saveData.lastLevelId = state.levelId;
      SaveManager.save(saveData);
    }

    function isInGameScreen() {
      var gameShell = document.getElementById("game-shell");
      return !!(gameShell && gameShell.classList.contains("active"));
    }

    function renderActiveScreen() {
      UIManager.renderTopHud(state, activeLevel);
      UIManager.renderMarketConditionBanner(state, activeLevel);
      UIManager.renderBoothStrip(state);
      UIManager.renderInventory(activeLevel);
      UIManager.renderTradePanel(state, activeLevel);
      UIManager.renderCompanionDialogue(state, activeLevel);
      UIManager.renderSettingsControls(saveData, state.weather, activeLevel.allowWeatherToggle, isInGameScreen());
    }

    function startLevel(levelId, forceReset) {
      var lvl = LevelManager.getLevelConfig(levelId);
      activeLevel = lvl;
      TradeManager.resetLock();

      var savedRun = !forceReset && saveData.activeRuns && saveData.activeRuns[lvl.id];
      var enablePerishable = lvl.id === 6;

      if (savedRun) {
        InventoryManager.restoreSnapshot(savedRun.inventorySnapshot, enablePerishable);
        state.levelId = lvl.id;
        state.region = lvl.region;
        state.weather = savedRun.weather || lvl.weather;
        state.maxTurns = lvl.maxTurns;
        state.turnsRemaining = savedRun.turnsRemaining;
        state.turnsUsed = savedRun.turnsUsed || (lvl.maxTurns - savedRun.turnsRemaining);
        state.merchants = lvl.merchants.map(function (m) {
          m.stock = m.maxStock;
          for (var i = 0; i < (savedRun.merchantsState || []).length; i++) {
            var sm = savedRun.merchantsState[i];
            if (sm.id === m.id) {
              m.stock = sm.stock;
              if (sm.gives) m.gives = sm.gives;
              if (sm.requires) m.requires = sm.requires;
              if (sm.greeting) m.greeting = sm.greeting;
            }
          }
          return m;
        });
        state.selectedMerchantId = savedRun.selectedMerchantId || lvl.merchants[0].id;
        state.history = savedRun.history || [];
        state.triggeredEventIdx = savedRun.triggeredEventIdx || [];
        state.shipDocked = !!savedRun.shipDocked;
        state.hintsUnlocked = savedRun.hintsUnlocked || 0;
        state.usedSolutionHint = !!savedRun.usedSolutionHint;
        state.feedbackMessage = "Melanjutkan progres tersimpan pada " + lvl.title + ".";
      } else {
        InventoryManager.init(lvl.startingInventory, enablePerishable);
        state.levelId = lvl.id;
        state.region = lvl.region;
        state.weather = lvl.weather;
        state.maxTurns = lvl.maxTurns;
        state.turnsRemaining = lvl.maxTurns;
        state.turnsUsed = 0;
        state.merchants = lvl.merchants.map(function (m) {
          m.stock = m.maxStock;
          return m;
        });
        state.selectedMerchantId = lvl.merchants[0].id;
        state.history = [];
        state.triggeredEventIdx = [];
        state.shipDocked = false;
        state.hintsUnlocked = 0;
        state.usedSolutionHint = false;
        state.feedbackMessage = "Pilih pedagang dan klik Periksa Barter untuk melihat pratinjau.";
      }

      state.rumorIndex = 0;
      state.lastEventNotice = "";
      state.feedbackType = "";
      state.outcome = "playing";

      UIManager.closeAllModals();
      UIManager.showScreen("game-shell");
      var rumorEl = document.getElementById("rumor-text");
      if (rumorEl && lvl.rumors && lvl.rumors.length) {
        rumorEl.textContent = lvl.rumors[0];
      }
      AudioFX.updateContext("playing", state.weather, state.region, true);
      renderActiveScreen();
      persistActiveRun();

      if (!saveData.tutorialSeen) {
        saveData.tutorialSeen = true;
        SaveManager.save(saveData);
        UIManager.openModal("modal-tutorial");
      }
    }

    function getSelectedMerchant() {
      for (var i = 0; i < state.merchants.length; i++) {
        if (state.merchants[i].id === state.selectedMerchantId) {
          return state.merchants[i];
        }
      }
      return null;
    }

    function checkOutcome(spoiledItems) {
      var targetQty = activeLevel.targetQty || 1;
      if (InventoryManager.getCount(activeLevel.targetItem) >= targetQty) {
        state.outcome = "victory";
        var weatherCfg = Data.WEATHER_TYPES[state.weather] || Data.WEATHER_TYPES.sunny;
        var baseScore = 600 + state.turnsRemaining * 150 + (state.usedSolutionHint ? 0 : 100);
        var questBonus = saveData.completedQuests.indexOf(activeLevel.id) !== -1 ? 100 : 0;
        var score = Math.round((baseScore + questBonus) * weatherCfg.efficiency);
        var stars = (state.usedSolutionHint || state.weather === "rainy") ? 2 : 3;

        var prev = saveData.levelStats[activeLevel.id] || { bestScore: 0, bestStars: 0 };
        var isFirstCompletion = saveData.completedLevels.indexOf(activeLevel.id) === -1;
        var pkdEarned = isFirstCompletion ? 2 : 0;
        if (isFirstCompletion) saveData.completedLevels.push(activeLevel.id);
        saveData.pkdPoints = (saveData.pkdPoints || 0) + pkdEarned;
        saveData.levelStats[activeLevel.id] = {
          bestScore: Math.max(prev.bestScore, score),
          bestStars: Math.max(prev.bestStars, stars)
        };
        ProgressManager.unlockJournalForLevel(saveData, activeLevel);
        ProgressManager.evaluateAchievements(saveData);
        delete saveData.activeRuns[activeLevel.id];
        SaveManager.save(saveData);

        AudioFX.playVictory();
        renderActiveScreen();
        window.setTimeout(function () {
          UIManager.showVictoryModal({
            level: activeLevel,
            score: score,
            stars: stars,
            turnsUsed: state.turnsUsed,
            bestScore: saveData.levelStats[activeLevel.id].bestScore,
            pkdEarned: pkdEarned,
            history: state.history,
            questCompleted: saveData.completedQuests.indexOf(activeLevel.id) !== -1
          });
        }, 280);
        return;
      }

      if (spoiledItems && spoiledItems.length > 0) {
        state.outcome = "failure";
        delete saveData.activeRuns[activeLevel.id];
        SaveManager.save(saveData);
        AudioFX.playDefeat();
        renderActiveScreen();
        var spoiledNames = spoiledItems.map(function (s) { return Data.ITEMS[s.item].name; }).join(", ");
        window.setTimeout(function () {
          UIManager.showFailureModal(
            spoiledNames + " membusuk karena tidak segera ditukarkan pada giliran berikutnya! Atur urutan barter agar barang tahan lama diambil lebih dulu."
          );
        }, 240);
        return;
      }

      if (state.turnsRemaining <= 0) {
        state.outcome = "failure";
        delete saveData.activeRuns[activeLevel.id];
        SaveManager.save(saveData);
        AudioFX.playDefeat();
        renderActiveScreen();
        window.setTimeout(function () {
          UIManager.showFailureModal(
            "Seluruh " + state.maxTurns + " giliran telah habis sebelum " + Data.ITEMS[activeLevel.targetItem].name + " diperoleh."
          );
        }, 240);
        return;
      }

      if (!TradeManager.hasAnyValidTrade(state.merchants, state.turnsRemaining, state.turnsUsed)) {
        state.outcome = "failure";
        delete saveData.activeRuns[activeLevel.id];
        SaveManager.save(saveData);
        AudioFX.playDefeat();
        renderActiveScreen();
        window.setTimeout(function () {
          UIManager.showFailureModal(
            "Tidak ada lagi transaksi yang dapat dilakukan dengan persediaan saat ini. Ulangi bab dan periksa urutan penukaranmu!"
          );
        }, 240);
      }
    }

    function openStory(kind) {
      storyState.kind = kind;
      storyState.step = 0;
      UIManager.closeAllModals();
      UIManager.showScreen("story-screen");
      UIManager.renderStoryScreen(storyState.kind, storyState.step);
      AudioFX.updateContext("story", "sunny", "coastal", true);
    }

    function openJourneyMap() {
      UIManager.closeAllModals();
      UIManager.renderMapScreen(saveData);
      UIManager.showScreen("map-screen");
      AudioFX.updateContext("map", "sunny", "coastal", false);
    }

    function toggleWeather() {
      if (state.outcome !== "playing" || !activeLevel.allowWeatherToggle) return;
      state.weather = state.weather === "sunny" ? "rainy" : "sunny";
      state.feedbackMessage = state.weather === "rainy"
        ? "Cuaca berubah menjadi Hujan! Efisiensi skor barter menjadi 75%."
        : "Cuaca kembali Cerah! Efisiensi barter kembali optimal (100%).";
      state.feedbackType = "";
      AudioFX.playSelect();
      AudioFX.updateContext("playing", state.weather, state.region, true);
      persistActiveRun();
      renderActiveScreen();
    }

    function bindEvents() {
      document.getElementById("btn-start-game").addEventListener("click", function () {
        AudioFX.playSelect();
        if (!saveData.prologueSeen) {
          openStory("prologue");
        } else {
          openJourneyMap();
        }
      });

      document.getElementById("btn-continue-game").addEventListener("click", function () {
        AudioFX.playSelect();
        var runIds = Object.keys(saveData.activeRuns || {});
        if (runIds.length > 0) {
          startLevel(Number(runIds[0]), false);
        } else {
          openJourneyMap();
        }
      });

      document.getElementById("btn-title-map").addEventListener("click", function () {
        AudioFX.playSelect();
        openJourneyMap();
      });

      document.getElementById("btn-title-ency").addEventListener("click", function () {
        AudioFX.playSelect();
        UIManager.renderEncyclopedia(saveData, "all");
        UIManager.openModal("modal-encyclopedia");
      });

      document.getElementById("btn-title-tutorial").addEventListener("click", function () {
        AudioFX.playSelect();
        UIManager.openModal("modal-tutorial");
      });

      document.getElementById("btn-title-settings").addEventListener("click", function () {
        AudioFX.playSelect();
        clearSaveArmed = false;
        document.getElementById("btn-clear-save").textContent = "Hapus Data";
        UIManager.renderSettingsControls(saveData, state.weather, false, false);
        UIManager.openModal("modal-settings");
      });

      // Story controls
      document.getElementById("btn-story-skip").addEventListener("click", function () {
        AudioFX.playSelect();
        saveData.prologueSeen = true;
        SaveManager.save(saveData);
        startLevel(1, true);
      });

      document.getElementById("btn-story-next").addEventListener("click", function () {
        AudioFX.playSelect();
        var lines = storyState.kind === "prologue" ? Data.PROLOGUE_LINES : Data.EPILOGUE_LINES;
        if (storyState.step + 1 < lines.length) {
          storyState.step += 1;
          UIManager.renderStoryScreen(storyState.kind, storyState.step);
        } else if (storyState.kind === "prologue") {
          saveData.prologueSeen = true;
          SaveManager.save(saveData);
          openJourneyMap();
        } else {
          openJourneyMap();
        }
      });

      // Map screen controls
      document.getElementById("btn-map-back-title").addEventListener("click", function () {
        AudioFX.playSelect();
        UIManager.renderTitleScreen(saveData);
        UIManager.showScreen("title-screen");
        AudioFX.updateContext("title", "sunny", "coastal", false);
      });

      document.getElementById("btn-map-village").addEventListener("click", function () {
        AudioFX.playSelect();
        UIManager.renderVillageModal(saveData);
        UIManager.openModal("modal-village");
      });

      document.getElementById("btn-map-ency").addEventListener("click", function () {
        AudioFX.playSelect();
        UIManager.renderEncyclopedia(saveData, "all");
        UIManager.openModal("modal-encyclopedia");
      });

      // HUD & Market controls
      document.getElementById("btn-hud-map").addEventListener("click", function () {
        AudioFX.playSelect();
        openJourneyMap();
      });

      document.getElementById("btn-weather-toggle").addEventListener("click", toggleWeather);
      document.getElementById("btn-toggle-weather-settings").addEventListener("click", toggleWeather);

      document.getElementById("btn-next-rumor").addEventListener("click", function () {
        AudioFX.playSelect();
        var list = activeLevel.rumors || [];
        if (list.length === 0) return;
        state.rumorIndex = (state.rumorIndex + 1) % list.length;
        document.getElementById("rumor-text").textContent = list[state.rumorIndex];
      });

      document.getElementById("btn-sound-quick").addEventListener("click", function () {
        var next = !AudioFX.isEnabled();
        AudioFX.setEnabled(next);
        saveData.soundEnabled = next;
        SaveManager.save(saveData);
        if (next) AudioFX.playSelect();
        renderActiveScreen();
      });

      document.getElementById("btn-encyclopedia").addEventListener("click", function () {
        AudioFX.playSelect();
        UIManager.renderEncyclopedia(saveData, "all");
        UIManager.openModal("modal-encyclopedia");
      });

      document.getElementById("btn-settings").addEventListener("click", function () {
        AudioFX.playSelect();
        clearSaveArmed = false;
        document.getElementById("btn-clear-save").textContent = "Hapus Data";
        UIManager.renderSettingsControls(saveData, state.weather, activeLevel.allowWeatherToggle, true);
        UIManager.openModal("modal-settings");
      });

      document.getElementById("btn-hints").addEventListener("click", function () {
        AudioFX.playSelect();
        UIManager.renderHintsModal(activeLevel, state.hintsUnlocked);
      });

      document.getElementById("btn-history").addEventListener("click", function () {
        AudioFX.playSelect();
        UIManager.renderHistoryModal(state);
      });

      document.getElementById("btn-side-quest").addEventListener("click", function () {
        AudioFX.playSelect();
        UIManager.renderQuestModal(activeLevel, saveData, "", null);
      });

      document.getElementById("btn-restart-side").addEventListener("click", function () {
        AudioFX.playSelect();
        startLevel(activeLevel.id, true);
      });

      // Trade preview confirmation
      document.getElementById("btn-confirm-trade-modal").addEventListener("click", function () {
        UIManager.closeModal("modal-trade-preview");
        GameManager.confirmTrade();
      });

      // Quest modal journal shortcut
      document.getElementById("btn-quest-open-journal").addEventListener("click", function () {
        AudioFX.playSelect();
        UIManager.closeModal("modal-quest");
        UIManager.renderEncyclopedia(saveData, "all");
        UIManager.openModal("modal-encyclopedia");
      });

      // Encyclopedia filter tabs
      var jTabs = document.querySelectorAll("[data-journal-filter]");
      for (var jt = 0; jt < jTabs.length; jt++) {
        jTabs[jt].addEventListener("click", function () {
          AudioFX.playSelect();
          UIManager.renderEncyclopedia(saveData, this.getAttribute("data-journal-filter"));
        });
      }

      // Settings controls
      document.getElementById("btn-toggle-sound").addEventListener("click", function () {
        var next = !AudioFX.isEnabled();
        AudioFX.setEnabled(next);
        saveData.soundEnabled = next;
        SaveManager.save(saveData);
        if (next) AudioFX.playSelect();
        renderActiveScreen();
      });

      document.getElementById("btn-toggle-music").addEventListener("click", function () {
        var next = !AudioFX.isMusicEnabled();
        AudioFX.setMusicEnabled(next);
        saveData.musicEnabled = next;
        SaveManager.save(saveData);
        if (next) AudioFX.playSelect();
        renderActiveScreen();
      });

      document.getElementById("btn-toggle-ambience").addEventListener("click", function () {
        var next = !AudioFX.isAmbienceEnabled();
        AudioFX.setAmbienceEnabled(next);
        saveData.ambienceEnabled = next;
        SaveManager.save(saveData);
        if (next) AudioFX.playSelect();
        renderActiveScreen();
      });

      document.getElementById("settings-volume").addEventListener("input", function () {
        var val = Number(this.value);
        saveData.volume = val;
        AudioFX.setVolume(val);
        SaveManager.save(saveData);
        document.getElementById("settings-volume-val").textContent = val + "%";
      });

      document.getElementById("btn-toggle-motion").addEventListener("click", function () {
        saveData.reducedMotion = !saveData.reducedMotion;
        state.reducedMotion = saveData.reducedMotion;
        SaveManager.save(saveData);
        AudioFX.playSelect();
        renderActiveScreen();
      });

      document.getElementById("btn-open-tutorial-from-settings").addEventListener("click", function () {
        UIManager.closeModal("modal-settings");
        UIManager.openModal("modal-tutorial");
      });

      document.getElementById("btn-restart-from-settings").addEventListener("click", function () {
        AudioFX.playSelect();
        startLevel(activeLevel.id, true);
      });

      document.getElementById("btn-clear-save").addEventListener("click", function () {
        if (!clearSaveArmed) {
          clearSaveArmed = true;
          this.textContent = "Klik Lagi untuk Hapus!";
          return;
        }
        clearSaveArmed = false;
        this.textContent = "Hapus Data";
        SaveManager.clear();
        saveData = SaveManager.load();
        state.reducedMotion = !!saveData.reducedMotion;
        AudioFX.setEnabled(saveData.soundEnabled);
        AudioFX.setMusicEnabled(saveData.musicEnabled);
        AudioFX.setAmbienceEnabled(saveData.ambienceEnabled);
        AudioFX.setVolume(saveData.volume);
        UIManager.closeModal("modal-settings");
        UIManager.renderTitleScreen(saveData);
        UIManager.showScreen("title-screen");
      });

      document.getElementById("btn-back-title").addEventListener("click", function () {
        UIManager.closeAllModals();
        UIManager.renderTitleScreen(saveData);
        UIManager.showScreen("title-screen");
        AudioFX.updateContext("title", "sunny", "coastal", false);
      });

      // Victory & Failure controls
      document.getElementById("btn-victory-quest").addEventListener("click", function () {
        AudioFX.playSelect();
        UIManager.renderQuestModal(activeLevel, saveData, "", null);
      });

      document.getElementById("btn-victory-play-again").addEventListener("click", function () {
        AudioFX.playSelect();
        startLevel(activeLevel.id, true);
      });

      document.getElementById("btn-victory-next").addEventListener("click", function () {
        AudioFX.playSelect();
        if (activeLevel.id >= Data.LEVELS.length) {
          openStory("epilogue");
        } else {
          startLevel(activeLevel.id + 1, true);
        }
      });

      document.getElementById("btn-victory-map").addEventListener("click", function () {
        AudioFX.playSelect();
        openJourneyMap();
      });

      document.getElementById("btn-failure-retry").addEventListener("click", function () {
        AudioFX.playSelect();
        startLevel(activeLevel.id, true);
      });

      document.getElementById("btn-failure-hint").addEventListener("click", function () {
        AudioFX.playSelect();
        UIManager.closeModal("modal-failure");
        UIManager.renderHintsModal(activeLevel, Math.max(1, state.hintsUnlocked));
      });

      // Close modals
      var closeButtons = document.querySelectorAll("[data-close-modal]");
      for (var i = 0; i < closeButtons.length; i++) {
        closeButtons[i].addEventListener("click", function () {
          var id = this.getAttribute("data-close-modal");
          UIManager.closeModal(id);
          if (id === "modal-hints" && state.outcome === "failure" && isInGameScreen()) {
            UIManager.openModal("modal-failure");
          }
        });
      }

      var backdrops = document.querySelectorAll(".modal-backdrop");
      for (var j = 0; j < backdrops.length; j++) {
        backdrops[j].addEventListener("click", function (ev) {
          if (ev.target === this && this.id !== "modal-victory" && this.id !== "modal-failure") {
            var closedId = this.id;
            this.classList.remove("open");
            if (closedId === "modal-hints" && state.outcome === "failure" && isInGameScreen()) {
              UIManager.openModal("modal-failure");
            }
          }
        });
      }

      window.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") {
          var openModals = document.querySelectorAll(".modal-backdrop.open");
          if (openModals.length > 0) {
            var topModal = openModals[openModals.length - 1];
            if (topModal.id !== "modal-victory" && topModal.id !== "modal-failure") {
              UIManager.closeModal(topModal.id);
              if (topModal.id === "modal-hints" && state.outcome === "failure" && isInGameScreen()) {
                UIManager.openModal("modal-failure");
              }
            }
          } else if (isInGameScreen()) {
            clearSaveArmed = false;
            document.getElementById("btn-clear-save").textContent = "Hapus Data";
            UIManager.renderSettingsControls(saveData, state.weather, activeLevel.allowWeatherToggle, true);
            UIManager.openModal("modal-settings");
          }
        }
      });
    }

    return {
      init: function () {
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          saveData.reducedMotion = true;
          state.reducedMotion = true;
        }
        AudioFX.setEnabled(saveData.soundEnabled);
        AudioFX.setMusicEnabled(saveData.musicEnabled !== false);
        AudioFX.setAmbienceEnabled(saveData.ambienceEnabled !== false);
        AudioFX.setVolume(saveData.volume !== undefined ? saveData.volume : 65);

        Renderer.renderAllStaticSprites();
        UIManager.renderTitleScreen(saveData);

        var initLvl = LevelManager.getLevelConfig(1);
        InventoryManager.init(initLvl.startingInventory, false);
        state.merchants = initLvl.merchants.map(function (m) { m.stock = m.maxStock; return m; });
        state.selectedMerchantId = state.merchants[0].id;

        Renderer.MarketSceneRenderer.init(
          function () { return state; },
          function (merchantId) { GameManager.selectMerchant(merchantId); }
        );
        bindEvents();
        UIManager.showScreen("title-screen");
        AudioFX.updateContext("title", "sunny", "coastal", false);
      },
      startLevel: startLevel,
      selectMerchant: function (merchantId) {
        if (state.outcome !== "playing") return;
        state.selectedMerchantId = merchantId;
        var m = getSelectedMerchant();
        var isOpen = m && TradeManager.isMerchantOpen(m, state.turnsUsed);
        state.feedbackMessage = m ? (isOpen ? m.greeting : (m.lockedGreeting || m.greeting)) : "";
        state.feedbackType = "";
        AudioFX.playSelect();
        renderActiveScreen();
      },
      openTradePreview: function () {
        if (state.outcome !== "playing") return;
        var merchant = getSelectedMerchant();
        var check = TradeManager.canTrade(merchant, state.turnsRemaining, state.turnsUsed);
        if (!check.valid) {
          state.feedbackMessage = check.reason;
          state.feedbackType = "error";
          AudioFX.playError();
          renderActiveScreen();
          return;
        }
        var preview = TradeManager.buildPreview(merchant);
        if (!preview) return;
        AudioFX.playSelect();
        UIManager.renderTradePreviewModal(preview);
      },
      confirmTrade: function () {
        if (state.outcome !== "playing") return;
        var merchant = getSelectedMerchant();
        var spoiled = [];
        var result = TradeManager.executeTrade(
          merchant,
          state.turnsRemaining,
          state.turnsUsed,
          function (tradedMerchant) {
            state.turnsRemaining = Math.max(0, state.turnsRemaining - 1);
            state.turnsUsed += 1;

            var reqText = tradedMerchant.requires.map(function (r) {
              return r.qty + " " + Data.ITEMS[r.item].name;
            }).join(" + ");
            var giveText = tradedMerchant.gives.map(function (g) {
              return g.qty + " " + Data.ITEMS[g.item].name;
            }).join(" + ");

            state.history.push({
              merchantId: tradedMerchant.id,
              merchantName: tradedMerchant.name,
              giveText: reqText,
              receiveText: giveText
            });

            // End-of-turn sequence: (1) Perishable decay, (2) Scheduled events
            spoiled = InventoryManager.tickPerishables();
            var triggeredEvents = LevelManager.applyScheduledEvents(activeLevel, state);

            if (triggeredEvents.length > 0) {
              state.lastEventNotice = triggeredEvents[0].title + " — " + triggeredEvents[0].message;
              AudioFX.playEvent();
            } else {
              state.lastEventNotice = "";
              AudioFX.playTrade();
            }

            state.feedbackMessage = "Berhasil menukar " + reqText + " -> " + giveText + "!";
            state.feedbackType = "success";
            Renderer.MarketSceneRenderer.spawnTradeBurst(tradedMerchant);
            persistActiveRun();
            renderActiveScreen();
            checkOutcome(spoiled);
          },
          function () {
            renderActiveScreen();
          }
        );

        if (!result.ok) {
          state.feedbackMessage = result.message;
          state.feedbackType = "error";
          AudioFX.playError();
          renderActiveScreen();
        }
      },
      unlockNextHint: function () {
        if (state.hintsUnlocked < activeLevel.hints.length) {
          state.hintsUnlocked += 1;
          if (state.hintsUnlocked >= 3) {
            state.usedSolutionHint = true;
          }
          AudioFX.playSelect();
          persistActiveRun();
          UIManager.renderHintsModal(activeLevel, state.hintsUnlocked);
        }
      },
      answerSideQuest: function (choiceIdx) {
        var q = activeLevel.quest;
        var isRight = choiceIdx === q.answer;
        var fbHtml = "";
        if (isRight) {
          var firstQuest = saveData.completedQuests.indexOf(activeLevel.id) === -1;
          if (firstQuest) {
            saveData.completedQuests.push(activeLevel.id);
            saveData.pkdPoints = (saveData.pkdPoints || 0) + 1;
          }
          if (q.journalId && saveData.unlockedJournal.indexOf(q.journalId) === -1) {
            saveData.unlockedJournal.push(q.journalId);
          }
          ProgressManager.evaluateAchievements(saveData);
          SaveManager.save(saveData);
          var questBtn = document.getElementById("btn-victory-quest");
          if (questBtn) questBtn.textContent = "Lihat Misi Sampingan";
          AudioFX.playVictory();
          fbHtml = "<strong>Tepat!</strong> " + q.why + (firstQuest ? " (+1 PKD & Lencana Penjelajah)" : "");
        } else {
          AudioFX.playError();
          fbHtml = "<strong>Belum tepat.</strong> Perhatikan kembali kondisi pasar atau buka Jurnal Komoditas.";
        }
        UIManager.renderQuestModal(activeLevel, saveData, fbHtml, choiceIdx);
      },
      buildVillageBuilding: function (buildingId) {
        var b = null;
        for (var i = 0; i < Data.VILLAGE_BUILDINGS.length; i++) {
          if (Data.VILLAGE_BUILDINGS[i].id === buildingId) { b = Data.VILLAGE_BUILDINGS[i]; break; }
        }
        if (!b) return;
        if (saveData.builtBuildings.indexOf(b.id) !== -1) return;
        if ((saveData.pkdPoints || 0) < b.cost) return;
        saveData.pkdPoints -= b.cost;
        saveData.builtBuildings.push(b.id);
        ProgressManager.evaluateAchievements(saveData);
        SaveManager.save(saveData);
        AudioFX.playVictory();
        UIManager.renderVillageModal(saveData);
        UIManager.renderMapScreen(saveData);
      }
    };
  })();

  global.AMGame = GameManager;

  window.addEventListener("DOMContentLoaded", function () {
    GameManager.init();
  });
})(window);

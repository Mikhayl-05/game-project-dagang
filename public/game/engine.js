(function (global) {
  "use strict";

  var Data = global.AMData;

  /* =========================================================================
     1. SaveManager — Versioned LocalStorage Persistence
     ========================================================================= */
  var SaveManager = (function () {
    var STORAGE_KEY = "ancient_merchant_gorontalo_save_v2";
    var LEGACY_KEY = "ancient_merchant_gorontalo_save_v1";

    function defaultData() {
      return {
        version: 2,
        soundEnabled: true,
        musicEnabled: true,
        ambienceEnabled: true,
        volume: 65,
        reducedMotion: false,
        prologueSeen: false,
        tutorialSeen: false,
        completedLevels: [],
        completedQuests: [],
        levelStats: {}, // { [levelId]: { bestScore, bestStars } }
        unlockedJournal: ["salt", "fish", "concept_scarcity"],
        pkdPoints: 0,
        builtBuildings: [],
        achievements: [],
        activeRuns: {}, // { [levelId]: runState }
        lastLevelId: 1
      };
    }

    function load() {
      try {
        var raw = window.localStorage.getItem(STORAGE_KEY);
        var base = defaultData();
        if (!raw) {
          var legacyRaw = window.localStorage.getItem(LEGACY_KEY);
          if (legacyRaw) {
            var legacy = JSON.parse(legacyRaw);
            if (legacy && typeof legacy === "object") {
              base.soundEnabled = legacy.soundEnabled !== false;
              base.ambienceEnabled = legacy.ambienceEnabled !== false;
              base.tutorialSeen = !!legacy.tutorialSeen;
              if (Array.isArray(legacy.completedLevels) && legacy.completedLevels.indexOf(1) !== -1) {
                base.completedLevels = [1];
                base.levelStats[1] = {
                  bestScore: legacy.bestScore || 0,
                  bestStars: legacy.bestStars || 1
                };
                base.pkdPoints = 1;
              }
            }
          }
          return base;
        }
        var parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") return base;
        for (var k in parsed) {
          if (Object.prototype.hasOwnProperty.call(parsed, k)) {
            base[k] = parsed[k];
          }
        }
        return base;
      } catch (e) {
        return defaultData();
      }
    }

    function save(data) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (e) {
        // Safe fallback when storage is disabled
      }
    }

    function clear() {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
        window.localStorage.removeItem(LEGACY_KEY);
      } catch (e) {
        // Safe fallback
      }
    }

    return {
      load: load,
      save: save,
      clear: clear,
      defaultData: defaultData
    };
  })();

  /* =========================================================================
     2. InventoryManager — Strict Non-Negative State + Perishable Freshness
     ========================================================================= */
  var InventoryManager = (function () {
    var items = {};
    var perishables = {}; // { [itemId]: [freshnessRemaining, ...] }
    var perishableEnabled = false;

    function resetAll() {
      items = {};
      perishables = {};
      var keys = Object.keys(Data.ITEMS);
      for (var i = 0; i < keys.length; i++) {
        items[keys[i]] = 0;
      }
    }

    resetAll();

    return {
      init: function (initial, enablePerishables) {
        resetAll();
        perishableEnabled = !!enablePerishables;
        if (initial) {
          for (var key in initial) {
            if (Object.prototype.hasOwnProperty.call(initial, key) && Data.ITEMS[key]) {
              var qty = Math.max(0, Math.floor(initial[key] || 0));
              items[key] = qty;
              if (perishableEnabled && Data.ITEMS[key].perishable && qty > 0) {
                perishables[key] = [];
                for (var c = 0; c < qty; c++) {
                  perishables[key].push(Data.ITEMS[key].shelfLife || 1);
                }
              }
            }
          }
        }
      },
      restoreSnapshot: function (snapshot, enablePerishables) {
        resetAll();
        perishableEnabled = !!enablePerishables;
        if (snapshot && snapshot.items) {
          for (var k in snapshot.items) {
            if (Object.prototype.hasOwnProperty.call(snapshot.items, k) && Data.ITEMS[k]) {
              items[k] = Math.max(0, Math.floor(snapshot.items[k] || 0));
            }
          }
        }
        if (snapshot && snapshot.perishables) {
          perishables = JSON.parse(JSON.stringify(snapshot.perishables));
        }
      },
      getSnapshot: function () {
        return {
          items: this.getAll(),
          perishables: JSON.parse(JSON.stringify(perishables))
        };
      },
      isPerishableActive: function (itemId) {
        return perishableEnabled && !!(Data.ITEMS[itemId] && Data.ITEMS[itemId].perishable);
      },
      getMinFreshness: function (itemId) {
        if (!this.isPerishableActive(itemId)) return null;
        var list = perishables[itemId];
        if (!list || list.length === 0) return null;
        return Math.min.apply(null, list);
      },
      getAll: function () {
        var copy = {};
        for (var k in items) {
          if (Object.prototype.hasOwnProperty.call(items, k)) {
            copy[k] = items[k];
          }
        }
        return copy;
      },
      getCount: function (itemId) {
        return items[itemId] || 0;
      },
      hasAll: function (requirements) {
        if (!Array.isArray(requirements)) return false;
        for (var i = 0; i < requirements.length; i++) {
          var req = requirements[i];
          if (req.qty < 0 || (items[req.item] || 0) < req.qty) {
            return false;
          }
        }
        return true;
      },
      simulateExchange: function (requires, gives) {
        var next = this.getAll();
        for (var i = 0; i < requires.length; i++) {
          var r = requires[i];
          next[r.item] = (next[r.item] || 0) - r.qty;
          if (next[r.item] < 0) return null;
        }
        for (var j = 0; j < gives.length; j++) {
          var g = gives[j];
          next[g.item] = (next[g.item] || 0) + g.qty;
        }
        return next;
      },
      applyExchange: function (requires, gives) {
        if (!this.hasAll(requires)) return false;
        var sim = this.simulateExchange(requires, gives);
        if (!sim) return false;

        for (var i = 0; i < requires.length; i++) {
          var r = requires[i];
          items[r.item] -= r.qty;
          if (this.isPerishableActive(r.item) && perishables[r.item]) {
            // Consume oldest units first
            perishables[r.item].sort(function (a, b) { return a - b; });
            perishables[r.item].splice(0, r.qty);
          }
        }
        for (var j = 0; j < gives.length; j++) {
          var g = gives[j];
          items[g.item] = (items[g.item] || 0) + g.qty;
          if (this.isPerishableActive(g.item)) {
            if (!perishables[g.item]) perishables[g.item] = [];
            var shelf = (Data.ITEMS[g.item].shelfLife || 1) + 1;
            // +1 because end-of-turn immediately ticks after the turn they are acquired;
            // Blueprint §5.6: newly acquired starts counting after the next turn -> +1 ensures
            // after acquisition turn ends it shows shelfLife (e.g. 1 turn remaining).
            for (var c = 0; c < g.qty; c++) {
              perishables[g.item].push(shelf);
            }
          }
        }
        return true;
      },
      tickPerishables: function () {
        if (!perishableEnabled) return [];
        var spoiled = [];
        for (var itemId in perishables) {
          if (!Object.prototype.hasOwnProperty.call(perishables, itemId)) continue;
          var list = perishables[itemId];
          if (!list || list.length === 0) continue;
          var surviving = [];
          var lostCount = 0;
          for (var i = 0; i < list.length; i++) {
            var nextVal = list[i] - 1;
            if (nextVal <= 0) {
              lostCount += 1;
            } else {
              surviving.push(nextVal);
            }
          }
          perishables[itemId] = surviving;
          items[itemId] = surviving.length;
          if (lostCount > 0) {
            spoiled.push({ item: itemId, qty: lostCount });
          }
        }
        return spoiled;
      },
      wouldSpoilOtherItems: function (merchant) {
        if (!perishableEnabled) return [];
        var atRisk = [];
        var consumedMap = {};
        for (var r = 0; r < merchant.requires.length; r++) {
          consumedMap[merchant.requires[r].item] = (consumedMap[merchant.requires[r].item] || 0) + merchant.requires[r].qty;
        }
        for (var itemId in perishables) {
          if (!Object.prototype.hasOwnProperty.call(perishables, itemId)) continue;
          var list = perishables[itemId].slice().sort(function (a, b) { return a - b; });
          var used = consumedMap[itemId] || 0;
          var remaining = list.slice(used);
          for (var i = 0; i < remaining.length; i++) {
            if (remaining[i] <= 1) {
              atRisk.push(itemId);
              break;
            }
          }
        }
        return atRisk;
      },
      totalCount: function () {
        var total = 0;
        for (var k in items) {
          if (Object.prototype.hasOwnProperty.call(items, k)) {
            total += items[k] || 0;
          }
        }
        return total;
      }
    };
  })();

  /* =========================================================================
     3. TradeManager — Atomic Validation & Preview Builder
     ========================================================================= */
  var TradeManager = (function () {
    var isLocked = false;

    return {
      isMerchantOpen: function (merchant, turnsUsed) {
        if (!merchant) return false;
        var opensAt = merchant.opensAtTurn || 0;
        return turnsUsed >= opensAt;
      },
      canTrade: function (merchant, turnsRemaining, turnsUsed) {
        if (!merchant) {
          return { valid: false, reason: "Pilih kios pedagang terlebih dahulu." };
        }
        if (isLocked) {
          return { valid: false, reason: "Sedang memproses barter..." };
        }
        if (!this.isMerchantOpen(merchant, turnsUsed)) {
          return {
            valid: false,
            reason: merchant.name + " baru buka setelah transaksi ke-" + merchant.opensAtTurn + "."
          };
        }
        if (turnsRemaining <= 0) {
          return { valid: false, reason: "Giliran transaksi sudah habis." };
        }
        if (merchant.stock <= 0) {
          return { valid: false, reason: "Stok " + merchant.name + " sudah habis." };
        }
        if (!InventoryManager.hasAll(merchant.requires)) {
          var missing = [];
          for (var i = 0; i < merchant.requires.length; i++) {
            var r = merchant.requires[i];
            var have = InventoryManager.getCount(r.item);
            if (have < r.qty) {
              missing.push((r.qty - have) + " " + Data.ITEMS[r.item].name);
            }
          }
          return { valid: false, reason: "Kurang: " + missing.join(" + ") + "." };
        }
        return { valid: true, reason: "Siap bertransaksi dengan " + merchant.name + "." };
      },
      buildPreview: function (merchant) {
        var afterItems = InventoryManager.simulateExchange(merchant.requires, merchant.gives);
        if (!afterItems) return null;
        var spoilWarnings = InventoryManager.wouldSpoilOtherItems(merchant);
        return {
          merchant: merchant,
          afterItems: afterItems,
          spoilWarnings: spoilWarnings
        };
      },
      hasAnyValidTrade: function (merchants, turnsRemaining, turnsUsed) {
        if (turnsRemaining <= 0) return false;
        for (var i = 0; i < merchants.length; i++) {
          var m = merchants[i];
          if (this.isMerchantOpen(m, turnsUsed) && m.stock > 0 && InventoryManager.hasAll(m.requires)) {
            return true;
          }
        }
        return false;
      },
      executeTrade: function (merchant, turnsRemaining, turnsUsed, onSuccess, onUnlock) {
        var check = this.canTrade(merchant, turnsRemaining, turnsUsed);
        if (!check.valid) {
          return { ok: false, message: check.reason };
        }
        isLocked = true;
        var applied = InventoryManager.applyExchange(merchant.requires, merchant.gives);
        if (!applied) {
          isLocked = false;
          return { ok: false, message: "Transaksi tidak valid dicegah." };
        }
        merchant.stock = Math.max(0, merchant.stock - 1);
        if (typeof onSuccess === "function") {
          onSuccess(merchant);
        }
        window.setTimeout(function () {
          isLocked = false;
          if (typeof onUnlock === "function") {
            onUnlock();
          }
        }, 280);
        return { ok: true, message: "Barter berhasil!" };
      },
      resetLock: function () {
        isLocked = false;
      }
    };
  })();

  /* =========================================================================
     4. LevelManager & EventManager
     ========================================================================= */
  var LevelManager = (function () {
    function getLevelById(id) {
      for (var i = 0; i < Data.LEVELS.length; i++) {
        if (Data.LEVELS[i].id === id) {
          return JSON.parse(JSON.stringify(Data.LEVELS[i]));
        }
      }
      return JSON.parse(JSON.stringify(Data.LEVELS[0]));
    }

    function computeBoothLayout(merchants) {
      var n = merchants.length;
      var canvasW = 480;
      var boothW = n >= 5 ? 86 : n === 4 ? 104 : 118;
      var boothH = n >= 5 ? 96 : 104;
      var totalW = n * boothW;
      var gap = Math.floor((canvasW - 24 - totalW) / Math.max(1, n - 1));
      var startX = Math.floor((canvasW - (totalW + gap * (n - 1))) / 2);
      for (var i = 0; i < n; i++) {
        merchants[i].boothX = startX + i * (boothW + gap);
        merchants[i].boothY = n >= 5 ? 96 : 90;
        merchants[i].boothW = boothW;
        merchants[i].boothH = boothH;
      }
      return merchants;
    }

    function getRelevantItemIds(level) {
      var seen = {};
      var list = [];
      function add(id) {
        if (id && Data.ITEMS[id] && !seen[id]) {
          seen[id] = true;
          list.push(id);
        }
      }
      for (var s in level.startingInventory) {
        if (Object.prototype.hasOwnProperty.call(level.startingInventory, s)) add(s);
      }
      for (var i = 0; i < level.merchants.length; i++) {
        var m = level.merchants[i];
        for (var r = 0; r < m.requires.length; r++) add(m.requires[r].item);
        for (var g = 0; g < m.gives.length; g++) add(m.gives[g].item);
      }
      add(level.targetItem);
      return list;
    }

    function applyScheduledEvents(level, state) {
      var triggered = [];
      if (!level.events || !level.events.length) return triggered;
      for (var i = 0; i < level.events.length; i++) {
        var ev = level.events[i];
        if (state.turnsUsed >= ev.triggerAfterTurn && state.triggeredEventIdx.indexOf(i) === -1) {
          state.triggeredEventIdx.push(i);
          if (ev.shipDocked) state.shipDocked = true;
          if (Array.isArray(ev.merchantUpdates)) {
            for (var u = 0; u < ev.merchantUpdates.length; u++) {
              var upd = ev.merchantUpdates[u];
              for (var m = 0; m < state.merchants.length; m++) {
                if (state.merchants[m].id === upd.id) {
                  if (upd.gives) state.merchants[m].gives = JSON.parse(JSON.stringify(upd.gives));
                  if (upd.requires) state.merchants[m].requires = JSON.parse(JSON.stringify(upd.requires));
                  if (upd.greeting) state.merchants[m].greeting = upd.greeting;
                }
              }
            }
          }
          triggered.push(ev);
        }
      }
      return triggered;
    }

    return {
      getAllLevels: function () {
        return Data.LEVELS;
      },
      getLevelConfig: function (id) {
        var lvl = getLevelById(id);
        computeBoothLayout(lvl.merchants);
        lvl.relevantItems = getRelevantItemIds(lvl);
        return lvl;
      },
      applyScheduledEvents: applyScheduledEvents
    };
  })();

  /* =========================================================================
     5. ProgressManager — Unlocks, PKD, Village, Achievements
     ========================================================================= */
  var ProgressManager = (function () {
    function isLevelUnlocked(saveData, levelId) {
      if (levelId === 1) return true;
      if (saveData.completedLevels.indexOf(levelId) !== -1) return true;
      return saveData.completedLevels.indexOf(levelId - 1) !== -1;
    }

    function unlockJournalForLevel(saveData, level) {
      var added = [];
      function addEntry(id) {
        if (id && saveData.unlockedJournal.indexOf(id) === -1) {
          saveData.unlockedJournal.push(id);
          added.push(id);
        }
      }
      if (level.quest && level.quest.journalId) addEntry(level.quest.journalId);
      if (level.id === 1) { addEntry("salt"); addEntry("fish"); }
      if (level.id === 2) { addEntry("karawo"); addEntry("concept_scarcity"); }
      if (level.id === 3) { addEntry("upiya"); addEntry("concept_opportunity"); }
      if (level.id === 4) { addEntry("concept_scarcity"); }
      if (level.id === 5) { addEntry("karawo"); }
      if (level.id === 6) { addEntry("pepper_clove"); addEntry("fish"); }
      if (level.id === 7) { addEntry("otanaha"); }
      return added;
    }

    function evaluateAchievements(saveData) {
      var newlyUnlocked = [];
      function grant(id) {
        if (saveData.achievements.indexOf(id) === -1) {
          saveData.achievements.push(id);
          newlyUnlocked.push(id);
        }
      }
      if (saveData.completedLevels.length >= 1) grant("first_trade");
      for (var lid in saveData.levelStats) {
        if (Object.prototype.hasOwnProperty.call(saveData.levelStats, lid)) {
          if (saveData.levelStats[lid].bestStars >= 3) grant("three_stars");
        }
      }
      if (saveData.completedQuests.length >= 3) grant("scholar_3");
      if (saveData.completedLevels.length >= Data.LEVELS.length) grant("master_merchant");
      if (saveData.builtBuildings.length >= 2) grant("village_builder");
      return newlyUnlocked;
    }

    return {
      isLevelUnlocked: isLevelUnlocked,
      unlockJournalForLevel: unlockJournalForLevel,
      evaluateAchievements: evaluateAchievements
    };
  })();

  global.AMEngine = {
    SaveManager: SaveManager,
    InventoryManager: InventoryManager,
    TradeManager: TradeManager,
    LevelManager: LevelManager,
    ProgressManager: ProgressManager
  };
})(window);

(function (global) {
  "use strict";

  /* =========================================================================
     AudioFX — Procedural 16-bit Chiptune Music, SFX & Coastal/Valley Ambience
     ========================================================================= */
  var AudioFX = (function () {
    var ctx = null;
    var enabled = true;
    var musicEnabled = true;
    var ambienceEnabled = true;
    var volume = 0.65;
    var currentScreen = "title";
    var currentWeather = "sunny";
    var currentRegion = "coastal";

    var masterGain = null;
    var musicGain = null;
    var ambienceBus = null;
    var waveGainNode = null;
    var rainGainNode = null;
    var ambienceStarted = false;
    var chatterTimer = null;
    var musicTimer = null;
    var musicStep = 0;

    // Gentle Nusantara pentatonic scales per region (16-bit flute/lute feel)
    var SCALES = {
      coastal: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25],
      valley: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0],
      harbor: [293.66, 329.63, 392.0, 440.0, 493.88, 587.33],
      coastal_windy: [246.94, 293.66, 329.63, 392.0, 440.0, 493.88],
      festival: [293.66, 329.63, 369.99, 440.0, 493.88, 587.33],
      harbor_hot: [261.63, 311.13, 349.23, 392.0, 466.16, 523.25],
      otanaha: [220.0, 261.63, 329.63, 349.23, 440.0, 523.25]
    };

    var MELODY_PATTERN = [0, 2, 3, 4, 3, 2, 1, 2, 0, 3, 5, 4, 3, 2, 1, 0];

    function ensureCtx() {
      if (!enabled) return null;
      if (!ctx) {
        var AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
          ctx = new AudioContext();
        }
      }
      if (!ctx) return null;
      if (!masterGain && typeof ctx.createGain === "function") {
        masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(enabled ? volume : 0.0001, ctx.currentTime);
        masterGain.connect(ctx.destination);

        musicGain = ctx.createGain();
        musicGain.gain.setValueAtTime(musicEnabled ? 0.28 : 0.0001, ctx.currentTime);
        musicGain.connect(masterGain);
      }
      if (ctx.state === "suspended" && typeof ctx.resume === "function") {
        ctx.resume().catch(function () {});
      }
      return ctx;
    }

    function syncLevels() {
      if (!ctx || !masterGain) return;
      var now = ctx.currentTime;
      var active = enabled && !document.hidden;
      masterGain.gain.setTargetAtTime(active ? Math.max(0.0001, volume) : 0.0001, now, 0.08);
      if (musicGain) {
        var mActive = active && musicEnabled && currentScreen === "playing";
        musicGain.gain.setTargetAtTime(mActive ? 0.25 : 0.0001, now, 0.2);
      }
      if (ambienceBus && waveGainNode && rainGainNode) {
        var aActive = active && ambienceEnabled && currentScreen === "playing";
        ambienceBus.gain.setTargetAtTime(aActive ? 0.9 : 0.0001, now, 0.15);
        var isSea = currentRegion !== "valley";
        waveGainNode.gain.setTargetAtTime(isSea ? (currentWeather === "rainy" ? 0.042 : 0.032) : 0.012, now, 0.35);
        rainGainNode.gain.setTargetAtTime(currentWeather === "rainy" ? 0.025 : 0.0001, now, 0.35);
      }
    }

    function createLoopNoiseBuffer(ac, seconds, smoothFactor) {
      var sampleRate = ac.sampleRate || 44100;
      var length = Math.floor(sampleRate * seconds);
      var buffer = ac.createBuffer(1, length, sampleRate);
      var data = buffer.getChannelData(0);
      var lastOut = 0;
      for (var i = 0; i < length; i++) {
        var white = Math.random() * 2 - 1;
        lastOut = (lastOut + smoothFactor * white) / (1 + smoothFactor);
        data[i] = lastOut * 2.3;
      }
      var fadeLen = Math.min(2048, Math.floor(length * 0.08));
      for (var f = 0; f < fadeLen; f++) {
        var t = f / fadeLen;
        var tailIdx = length - fadeLen + f;
        data[f] = data[f] * t + data[tailIdx] * (1 - t);
      }
      return buffer;
    }

    function playChatterBurst() {
      var ac = ensureCtx();
      if (!ac || !ambienceBus || typeof ac.createBiquadFilter !== "function") return;
      var now = ac.currentTime;
      var roll = Math.random();
      var dest = ambienceBus;
      if (typeof ac.createStereoPanner === "function") {
        var panner = ac.createStereoPanner();
        panner.pan.setValueAtTime((Math.random() * 1.3) - 0.65, now);
        panner.connect(ambienceBus);
        dest = panner;
      }

      if (roll < 0.72) {
        var syllables = 2 + Math.floor(Math.random() * 2);
        var basePitch = 190 + Math.random() * 150;
        for (var i = 0; i < syllables; i++) {
          var t0 = now + i * 0.08;
          var dur = 0.05;
          var osc = ac.createOscillator();
          var filter = ac.createBiquadFilter();
          var g = ac.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(basePitch * (0.9 + Math.random() * 0.2), t0);
          filter.type = "bandpass";
          filter.frequency.setValueAtTime(700 + Math.random() * 400, t0);
          filter.Q.setValueAtTime(2.0, t0);
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.linearRampToValueAtTime(0.009, t0 + 0.01);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
          osc.connect(filter);
          filter.connect(g);
          g.connect(dest);
          osc.start(t0);
          osc.stop(t0 + dur + 0.015);
        }
      } else if (currentWeather !== "rainy") {
        var gull = ac.createOscillator();
        var gg = ac.createGain();
        gull.type = "sine";
        gull.frequency.setValueAtTime(1450, now);
        gull.frequency.exponentialRampToValueAtTime(1820, now + 0.08);
        gull.frequency.exponentialRampToValueAtTime(1320, now + 0.17);
        gg.gain.setValueAtTime(0.0001, now);
        gg.gain.linearRampToValueAtTime(0.007, now + 0.03);
        gg.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
        gull.connect(gg);
        gg.connect(dest);
        gull.start(now);
        gull.stop(now + 0.21);
      }
    }

    function scheduleChatter() {
      if (chatterTimer) window.clearTimeout(chatterTimer);
      chatterTimer = window.setTimeout(function () {
        if (enabled && ambienceEnabled && currentScreen === "playing" && !document.hidden) {
          playChatterBurst();
        }
        scheduleChatter();
      }, 900 + Math.floor(Math.random() * 1400));
    }

    function scheduleMusicStep() {
      if (musicTimer) window.clearTimeout(musicTimer);
      musicTimer = window.setTimeout(function () {
        if (enabled && musicEnabled && currentScreen === "playing" && !document.hidden) {
          var ac = ensureCtx();
          if (ac && musicGain) {
            var scale = SCALES[currentRegion] || SCALES.coastal;
            var idx = MELODY_PATTERN[musicStep % MELODY_PATTERN.length];
            var freq = scale[idx % scale.length];
            var now = ac.currentTime;

            // Plucked pentatonic voice
            var osc = ac.createOscillator();
            var g = ac.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(freq, now);
            g.gain.setValueAtTime(0.0001, now);
            g.gain.linearRampToValueAtTime(0.045, now + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
            osc.connect(g);
            g.connect(musicGain);
            osc.start(now);
            osc.stop(now + 0.38);

            // Soft bass pulse every 4 steps
            if (musicStep % 4 === 0) {
              var bass = ac.createOscillator();
              var bg = ac.createGain();
              bass.type = "sine";
              bass.frequency.setValueAtTime(scale[0] * 0.5, now);
              bg.gain.setValueAtTime(0.0001, now);
              bg.gain.linearRampToValueAtTime(0.04, now + 0.02);
              bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
              bass.connect(bg);
              bg.connect(musicGain);
              bass.start(now);
              bass.stop(now + 0.54);
            }
            musicStep += 1;
          }
        }
        scheduleMusicStep();
      }, 420);
    }

    function startAmbienceAndMusic() {
      var ac = ensureCtx();
      if (!ac || typeof ac.createBuffer !== "function") return;
      if (ambienceStarted) {
        syncLevels();
        return;
      }
      ambienceStarted = true;

      ambienceBus = ac.createGain();
      ambienceBus.gain.setValueAtTime(0.0001, ac.currentTime);
      ambienceBus.connect(masterGain);

      var waveBuffer = createLoopNoiseBuffer(ac, 4.0, 0.06);
      var waveSource = ac.createBufferSource();
      waveSource.buffer = waveBuffer;
      waveSource.loop = true;

      var waveFilter = ac.createBiquadFilter();
      waveFilter.type = "lowpass";
      waveFilter.frequency.setValueAtTime(400, ac.currentTime);

      waveGainNode = ac.createGain();
      waveGainNode.gain.setValueAtTime(0.03, ac.currentTime);

      waveSource.connect(waveFilter);
      waveFilter.connect(waveGainNode);
      waveGainNode.connect(ambienceBus);
      waveSource.start(0);

      var rainBuffer = createLoopNoiseBuffer(ac, 3.0, 0.45);
      var rainSource = ac.createBufferSource();
      rainSource.buffer = rainBuffer;
      rainSource.loop = true;

      var rainFilter = ac.createBiquadFilter();
      rainFilter.type = "bandpass";
      rainFilter.frequency.setValueAtTime(1750, ac.currentTime);

      rainGainNode = ac.createGain();
      rainGainNode.gain.setValueAtTime(0.0001, ac.currentTime);

      rainSource.connect(rainFilter);
      rainFilter.connect(rainGainNode);
      rainGainNode.connect(ambienceBus);
      rainSource.start(0);

      scheduleChatter();
      scheduleMusicStep();
      syncLevels();
    }

    function tone(freq, duration, type, delay, vol) {
      var ac = ensureCtx();
      if (!ac) return;
      var start = ac.currentTime + (delay || 0);
      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = type || "square";
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(vol || 0.06, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      osc.connect(gain);
      gain.connect(masterGain || ac.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    }

    if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
      document.addEventListener("visibilitychange", syncLevels);
    }

    return {
      setEnabled: function (val) {
        enabled = !!val;
        if (enabled && currentScreen === "playing") startAmbienceAndMusic();
        syncLevels();
      },
      isEnabled: function () { return enabled; },
      setMusicEnabled: function (val) {
        musicEnabled = !!val;
        if (musicEnabled && enabled && currentScreen === "playing") startAmbienceAndMusic();
        syncLevels();
      },
      isMusicEnabled: function () { return musicEnabled; },
      setAmbienceEnabled: function (val) {
        ambienceEnabled = !!val;
        if (ambienceEnabled && enabled && currentScreen === "playing") startAmbienceAndMusic();
        syncLevels();
      },
      isAmbienceEnabled: function () { return ambienceEnabled; },
      setVolume: function (pct) {
        volume = Math.max(0, Math.min(100, Number(pct) || 0)) / 100;
        syncLevels();
      },
      getVolumePercent: function () { return Math.round(volume * 100); },
      updateContext: function (screen, weather, region, fromUserGesture) {
        if (screen) currentScreen = screen;
        if (weather) currentWeather = weather;
        if (region) currentRegion = region;
        if (fromUserGesture && enabled) {
          startAmbienceAndMusic();
        } else {
          syncLevels();
        }
      },
      playSelect: function () {
        tone(523.25, 0.065, "triangle", 0, 0.055);
      },
      playTrade: function () {
        tone(523.25, 0.075, "square", 0, 0.05);
        tone(659.25, 0.075, "square", 0.065, 0.05);
        tone(783.99, 0.13, "square", 0.13, 0.06);
      },
      playEvent: function () {
        tone(392.0, 0.1, "triangle", 0, 0.06);
        tone(523.25, 0.12, "triangle", 0.09, 0.06);
        tone(659.25, 0.18, "triangle", 0.18, 0.07);
      },
      playError: function () {
        tone(196, 0.11, "sawtooth", 0, 0.05);
        tone(164.8, 0.14, "sawtooth", 0.09, 0.05);
      },
      playVictory: function () {
        tone(523.25, 0.1, "square", 0, 0.06);
        tone(659.25, 0.1, "square", 0.1, 0.06);
        tone(783.99, 0.1, "square", 0.2, 0.06);
        tone(1046.5, 0.3, "square", 0.3, 0.07);
      },
      playDefeat: function () {
        tone(392, 0.15, "triangle", 0, 0.06);
        tone(349.2, 0.15, "triangle", 0.15, 0.06);
        tone(293.7, 0.28, "triangle", 0.3, 0.06);
      }
    };
  })();

  global.AMAudio = AudioFX;
})(window);

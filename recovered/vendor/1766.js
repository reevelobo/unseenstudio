// webpack module 1766
const __module = function (t, e, n) {
  var r;
  !(function () {
    "use strict";
    var i = function () {
      this.init();
    };
    i.prototype = {
      init: function () {
        var t = this || o;
        return (
          (t._counter = 1e3),
          (t._html5AudioPool = []),
          (t.html5PoolSize = 10),
          (t._codecs = {}),
          (t._howls = []),
          (t._muted = !1),
          (t._volume = 1),
          (t._canPlayEvent = "canplaythrough"),
          (t._navigator =
            "undefined" != typeof window && window.navigator ? window.navigator : null),
          (t.masterGain = null),
          (t.noAudio = !1),
          (t.usingWebAudio = !0),
          (t.autoSuspend = !0),
          (t.ctx = null),
          (t.autoUnlock = !0),
          t._setup(),
          t
        );
      },
      volume: function (t) {
        var e = this || o;
        if (((t = parseFloat(t)), e.ctx || p(), void 0 !== t && t >= 0 && t <= 1)) {
          if (((e._volume = t), e._muted)) return e;
          e.usingWebAudio && e.masterGain.gain.setValueAtTime(t, o.ctx.currentTime);
          for (var n = 0; n < e._howls.length; n++)
            if (!e._howls[n]._webAudio)
              for (var r = e._howls[n]._getSoundIds(), i = 0; i < r.length; i++) {
                var s = e._howls[n]._soundById(r[i]);
                s && s._node && (s._node.volume = s._volume * t);
              }
          return e;
        }
        return e._volume;
      },
      mute: function (t) {
        var e = this || o;
        e.ctx || p(),
          (e._muted = t),
          e.usingWebAudio && e.masterGain.gain.setValueAtTime(t ? 0 : e._volume, o.ctx.currentTime);
        for (var n = 0; n < e._howls.length; n++)
          if (!e._howls[n]._webAudio)
            for (var r = e._howls[n]._getSoundIds(), i = 0; i < r.length; i++) {
              var s = e._howls[n]._soundById(r[i]);
              s && s._node && (s._node.muted = !!t || s._muted);
            }
        return e;
      },
      stop: function () {
        for (var t = this || o, e = 0; e < t._howls.length; e++) t._howls[e].stop();
        return t;
      },
      unload: function () {
        for (var t = this || o, e = t._howls.length - 1; e >= 0; e--) t._howls[e].unload();
        return (
          t.usingWebAudio &&
            t.ctx &&
            void 0 !== t.ctx.close &&
            (t.ctx.close(), (t.ctx = null), p()),
          t
        );
      },
      codecs: function (t) {
        return (this || o)._codecs[t.replace(/^x-/, "")];
      },
      _setup: function () {
        var t = this || o;
        if (((t.state = (t.ctx && t.ctx.state) || "suspended"), t._autoSuspend(), !t.usingWebAudio))
          if ("undefined" != typeof Audio)
            try {
              void 0 === new Audio().oncanplaythrough && (t._canPlayEvent = "canplay");
            } catch (e) {
              t.noAudio = !0;
            }
          else t.noAudio = !0;
        try {
          new Audio().muted && (t.noAudio = !0);
        } catch (t) {}
        return t.noAudio || t._setupCodecs(), t;
      },
      _setupCodecs: function () {
        var t = this || o,
          e = null;
        try {
          e = "undefined" != typeof Audio ? new Audio() : null;
        } catch (e) {
          return t;
        }
        if (!e || "function" != typeof e.canPlayType) return t;
        var n = e.canPlayType("audio/mpeg;").replace(/^no$/, ""),
          r = t._navigator ? t._navigator.userAgent : "",
          i = r.match(/OPR\/([0-6].)/g),
          s = i && parseInt(i[0].split("/")[1], 10) < 33,
          a = -1 !== r.indexOf("Safari") && -1 === r.indexOf("Chrome"),
          l = r.match(/Version\/(.*?) /),
          u = a && l && parseInt(l[1], 10) < 15;
        return (
          (t._codecs = {
            mp3: !(s || (!n && !e.canPlayType("audio/mp3;").replace(/^no$/, ""))),
            mpeg: !!n,
            opus: !!e.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!e.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!e.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(e.canPlayType('audio/wav; codecs="1"') || e.canPlayType("audio/wav")).replace(
              /^no$/,
              "",
            ),
            aac: !!e.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!e.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(
              e.canPlayType("audio/x-m4a;") ||
              e.canPlayType("audio/m4a;") ||
              e.canPlayType("audio/aac;")
            ).replace(/^no$/, ""),
            m4b: !!(
              e.canPlayType("audio/x-m4b;") ||
              e.canPlayType("audio/m4b;") ||
              e.canPlayType("audio/aac;")
            ).replace(/^no$/, ""),
            mp4: !!(
              e.canPlayType("audio/x-mp4;") ||
              e.canPlayType("audio/mp4;") ||
              e.canPlayType("audio/aac;")
            ).replace(/^no$/, ""),
            weba: !(u || !e.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(u || !e.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!e.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(e.canPlayType("audio/x-flac;") || e.canPlayType("audio/flac;")).replace(
              /^no$/,
              "",
            ),
          }),
          t
        );
      },
      _unlockAudio: function () {
        var t = this || o;
        if (!t._audioUnlocked && t.ctx) {
          (t._audioUnlocked = !1),
            (t.autoUnlock = !1),
            t._mobileUnloaded ||
              44100 === t.ctx.sampleRate ||
              ((t._mobileUnloaded = !0), t.unload()),
            (t._scratchBuffer = t.ctx.createBuffer(1, 1, 22050));
          var e = function (n) {
            for (; t._html5AudioPool.length < t.html5PoolSize; )
              try {
                var r = new Audio();
                (r._unlocked = !0), t._releaseHtml5Audio(r);
              } catch (n) {
                t.noAudio = !0;
                break;
              }
            for (var i = 0; i < t._howls.length; i++)
              if (!t._howls[i]._webAudio)
                for (var o = t._howls[i]._getSoundIds(), s = 0; s < o.length; s++) {
                  var a = t._howls[i]._soundById(o[s]);
                  a && a._node && !a._node._unlocked && ((a._node._unlocked = !0), a._node.load());
                }
            t._autoResume();
            var l = t.ctx.createBufferSource();
            (l.buffer = t._scratchBuffer),
              l.connect(t.ctx.destination),
              void 0 === l.start ? l.noteOn(0) : l.start(0),
              "function" == typeof t.ctx.resume && t.ctx.resume(),
              (l.onended = function () {
                l.disconnect(0),
                  (t._audioUnlocked = !0),
                  document.removeEventListener("touchstart", e, !0),
                  document.removeEventListener("touchend", e, !0),
                  document.removeEventListener("click", e, !0),
                  document.removeEventListener("keydown", e, !0);
                for (var n = 0; n < t._howls.length; n++) t._howls[n]._emit("unlock");
              });
          };
          return (
            document.addEventListener("touchstart", e, !0),
            document.addEventListener("touchend", e, !0),
            document.addEventListener("click", e, !0),
            document.addEventListener("keydown", e, !0),
            t
          );
        }
      },
      _obtainHtml5Audio: function () {
        var t = this || o;
        if (t._html5AudioPool.length) return t._html5AudioPool.pop();
        var e = new Audio().play();
        return (
          e &&
            "undefined" != typeof Promise &&
            (e instanceof Promise || "function" == typeof e.then) &&
            e.catch(function () {
              console.warn(
                "HTML5 Audio pool exhausted, returning potentially locked audio object.",
              );
            }),
          new Audio()
        );
      },
      _releaseHtml5Audio: function (t) {
        var e = this || o;
        return t._unlocked && e._html5AudioPool.push(t), e;
      },
      _autoSuspend: function () {
        var t = this;
        if (t.autoSuspend && t.ctx && void 0 !== t.ctx.suspend && o.usingWebAudio) {
          for (var e = 0; e < t._howls.length; e++)
            if (t._howls[e]._webAudio)
              for (var n = 0; n < t._howls[e]._sounds.length; n++)
                if (!t._howls[e]._sounds[n]._paused) return t;
          return (
            t._suspendTimer && clearTimeout(t._suspendTimer),
            (t._suspendTimer = setTimeout(function () {
              if (t.autoSuspend) {
                (t._suspendTimer = null), (t.state = "suspending");
                var e = function () {
                  (t.state = "suspended"),
                    t._resumeAfterSuspend && (delete t._resumeAfterSuspend, t._autoResume());
                };
                t.ctx.suspend().then(e, e);
              }
            }, 3e4)),
            t
          );
        }
      },
      _autoResume: function () {
        var t = this;
        if (t.ctx && void 0 !== t.ctx.resume && o.usingWebAudio)
          return (
            "running" === t.state && "interrupted" !== t.ctx.state && t._suspendTimer
              ? (clearTimeout(t._suspendTimer), (t._suspendTimer = null))
              : "suspended" === t.state || ("running" === t.state && "interrupted" === t.ctx.state)
                ? (t.ctx.resume().then(function () {
                    t.state = "running";
                    for (var e = 0; e < t._howls.length; e++) t._howls[e]._emit("resume");
                  }),
                  t._suspendTimer && (clearTimeout(t._suspendTimer), (t._suspendTimer = null)))
                : "suspending" === t.state && (t._resumeAfterSuspend = !0),
            t
          );
      },
    };
    var o = new i(),
      s = function (t) {
        t.src && 0 !== t.src.length
          ? this.init(t)
          : console.error("An array of source files must be passed with any new Howl.");
      };
    s.prototype = {
      init: function (t) {
        var e = this;
        return (
          o.ctx || p(),
          (e._autoplay = t.autoplay || !1),
          (e._format = "string" != typeof t.format ? t.format : [t.format]),
          (e._html5 = t.html5 || !1),
          (e._muted = t.mute || !1),
          (e._loop = t.loop || !1),
          (e._pool = t.pool || 5),
          (e._preload = ("boolean" != typeof t.preload && "metadata" !== t.preload) || t.preload),
          (e._rate = t.rate || 1),
          (e._sprite = t.sprite || {}),
          (e._src = "string" != typeof t.src ? t.src : [t.src]),
          (e._volume = void 0 !== t.volume ? t.volume : 1),
          (e._xhr = {
            method: t.xhr && t.xhr.method ? t.xhr.method : "GET",
            headers: t.xhr && t.xhr.headers ? t.xhr.headers : null,
            withCredentials: !(!t.xhr || !t.xhr.withCredentials) && t.xhr.withCredentials,
          }),
          (e._duration = 0),
          (e._state = "unloaded"),
          (e._sounds = []),
          (e._endTimers = {}),
          (e._queue = []),
          (e._playLock = !1),
          (e._onend = t.onend ? [{ fn: t.onend }] : []),
          (e._onfade = t.onfade ? [{ fn: t.onfade }] : []),
          (e._onload = t.onload ? [{ fn: t.onload }] : []),
          (e._onloaderror = t.onloaderror ? [{ fn: t.onloaderror }] : []),
          (e._onplayerror = t.onplayerror ? [{ fn: t.onplayerror }] : []),
          (e._onpause = t.onpause ? [{ fn: t.onpause }] : []),
          (e._onplay = t.onplay ? [{ fn: t.onplay }] : []),
          (e._onstop = t.onstop ? [{ fn: t.onstop }] : []),
          (e._onmute = t.onmute ? [{ fn: t.onmute }] : []),
          (e._onvolume = t.onvolume ? [{ fn: t.onvolume }] : []),
          (e._onrate = t.onrate ? [{ fn: t.onrate }] : []),
          (e._onseek = t.onseek ? [{ fn: t.onseek }] : []),
          (e._onunlock = t.onunlock ? [{ fn: t.onunlock }] : []),
          (e._onresume = []),
          (e._webAudio = o.usingWebAudio && !e._html5),
          void 0 !== o.ctx && o.ctx && o.autoUnlock && o._unlockAudio(),
          o._howls.push(e),
          e._autoplay &&
            e._queue.push({
              event: "play",
              action: function () {
                e.play();
              },
            }),
          e._preload && "none" !== e._preload && e.load(),
          e
        );
      },
      load: function () {
        var t = this,
          e = null;
        if (o.noAudio) t._emit("loaderror", null, "No audio support.");
        else {
          "string" == typeof t._src && (t._src = [t._src]);
          for (var n = 0; n < t._src.length; n++) {
            var r, i;
            if (t._format && t._format[n]) r = t._format[n];
            else {
              if ("string" != typeof (i = t._src[n])) {
                t._emit(
                  "loaderror",
                  null,
                  "Non-string found in selected audio sources - ignoring.",
                );
                continue;
              }
              (r = /^data:audio\/([^;,]+);/i.exec(i)) ||
                (r = /\.([^.]+)$/.exec(i.split("?", 1)[0])),
                r && (r = r[1].toLowerCase());
            }
            if (
              (r ||
                console.warn(
                  'No file extension was found. Consider using the "format" property or specify an extension.',
                ),
              r && o.codecs(r))
            ) {
              e = t._src[n];
              break;
            }
          }
          if (e)
            return (
              (t._src = e),
              (t._state = "loading"),
              "https:" === window.location.protocol &&
                "http:" === e.slice(0, 5) &&
                ((t._html5 = !0), (t._webAudio = !1)),
              new a(t),
              t._webAudio && u(t),
              t
            );
          t._emit("loaderror", null, "No codec support for selected audio sources.");
        }
      },
      play: function (t, e) {
        var n = this,
          r = null;
        if ("number" == typeof t) (r = t), (t = null);
        else {
          if ("string" == typeof t && "loaded" === n._state && !n._sprite[t]) return null;
          if (void 0 === t && ((t = "__default"), !n._playLock)) {
            for (var i = 0, s = 0; s < n._sounds.length; s++)
              n._sounds[s]._paused && !n._sounds[s]._ended && (i++, (r = n._sounds[s]._id));
            1 === i ? (t = null) : (r = null);
          }
        }
        var a = r ? n._soundById(r) : n._inactiveSound();
        if (!a) return null;
        if ((r && !t && (t = a._sprite || "__default"), "loaded" !== n._state)) {
          (a._sprite = t), (a._ended = !1);
          var l = a._id;
          return (
            n._queue.push({
              event: "play",
              action: function () {
                n.play(l);
              },
            }),
            l
          );
        }
        if (r && !a._paused) return e || n._loadQueue("play"), a._id;
        n._webAudio && o._autoResume();
        var u = Math.max(0, a._seek > 0 ? a._seek : n._sprite[t][0] / 1e3),
          c = Math.max(0, (n._sprite[t][0] + n._sprite[t][1]) / 1e3 - u),
          h = (1e3 * c) / Math.abs(a._rate),
          d = n._sprite[t][0] / 1e3,
          p = (n._sprite[t][0] + n._sprite[t][1]) / 1e3;
        (a._sprite = t), (a._ended = !1);
        var f = function () {
          (a._paused = !1),
            (a._seek = u),
            (a._start = d),
            (a._stop = p),
            (a._loop = !(!a._loop && !n._sprite[t][2]));
        };
        if (!(u >= p)) {
          var m = a._node;
          if (n._webAudio) {
            var v = function () {
              (n._playLock = !1), f(), n._refreshBuffer(a);
              var t = a._muted || n._muted ? 0 : a._volume;
              m.gain.setValueAtTime(t, o.ctx.currentTime),
                (a._playStart = o.ctx.currentTime),
                void 0 === m.bufferSource.start
                  ? a._loop
                    ? m.bufferSource.noteGrainOn(0, u, 86400)
                    : m.bufferSource.noteGrainOn(0, u, c)
                  : a._loop
                    ? m.bufferSource.start(0, u, 86400)
                    : m.bufferSource.start(0, u, c),
                h !== 1 / 0 && (n._endTimers[a._id] = setTimeout(n._ended.bind(n, a), h)),
                e ||
                  setTimeout(function () {
                    n._emit("play", a._id), n._loadQueue();
                  }, 0);
            };
            "running" === o.state && "interrupted" !== o.ctx.state
              ? v()
              : ((n._playLock = !0), n.once("resume", v), n._clearTimer(a._id));
          } else {
            var g = function () {
              (m.currentTime = u),
                (m.muted = a._muted || n._muted || o._muted || m.muted),
                (m.volume = a._volume * o.volume()),
                (m.playbackRate = a._rate);
              try {
                var r = m.play();
                if (
                  (r &&
                  "undefined" != typeof Promise &&
                  (r instanceof Promise || "function" == typeof r.then)
                    ? ((n._playLock = !0),
                      f(),
                      r
                        .then(function () {
                          (n._playLock = !1),
                            (m._unlocked = !0),
                            e ? n._loadQueue() : n._emit("play", a._id);
                        })
                        .catch(function () {
                          (n._playLock = !1),
                            n._emit(
                              "playerror",
                              a._id,
                              "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.",
                            ),
                            (a._ended = !0),
                            (a._paused = !0);
                        }))
                    : e || ((n._playLock = !1), f(), n._emit("play", a._id)),
                  (m.playbackRate = a._rate),
                  m.paused)
                )
                  return void n._emit(
                    "playerror",
                    a._id,
                    "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.",
                  );
                "__default" !== t || a._loop
                  ? (n._endTimers[a._id] = setTimeout(n._ended.bind(n, a), h))
                  : ((n._endTimers[a._id] = function () {
                      n._ended(a), m.removeEventListener("ended", n._endTimers[a._id], !1);
                    }),
                    m.addEventListener("ended", n._endTimers[a._id], !1));
              } catch (t) {
                n._emit("playerror", a._id, t);
              }
            };
            "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" ===
              m.src && ((m.src = n._src), m.load());
            var _ = (window && window.ejecta) || (!m.readyState && o._navigator.isCocoonJS);
            if (m.readyState >= 3 || _) g();
            else {
              (n._playLock = !0), (n._state = "loading");
              var b = function () {
                (n._state = "loaded"), g(), m.removeEventListener(o._canPlayEvent, b, !1);
              };
              m.addEventListener(o._canPlayEvent, b, !1), n._clearTimer(a._id);
            }
          }
          return a._id;
        }
        n._ended(a);
      },
      pause: function (t) {
        var e = this;
        if ("loaded" !== e._state || e._playLock)
          return (
            e._queue.push({
              event: "pause",
              action: function () {
                e.pause(t);
              },
            }),
            e
          );
        for (var n = e._getSoundIds(t), r = 0; r < n.length; r++) {
          e._clearTimer(n[r]);
          var i = e._soundById(n[r]);
          if (
            i &&
            !i._paused &&
            ((i._seek = e.seek(n[r])),
            (i._rateSeek = 0),
            (i._paused = !0),
            e._stopFade(n[r]),
            i._node)
          )
            if (e._webAudio) {
              if (!i._node.bufferSource) continue;
              void 0 === i._node.bufferSource.stop
                ? i._node.bufferSource.noteOff(0)
                : i._node.bufferSource.stop(0),
                e._cleanBuffer(i._node);
            } else (isNaN(i._node.duration) && i._node.duration !== 1 / 0) || i._node.pause();
          arguments[1] || e._emit("pause", i ? i._id : null);
        }
        return e;
      },
      stop: function (t, e) {
        var n = this;
        if ("loaded" !== n._state || n._playLock)
          return (
            n._queue.push({
              event: "stop",
              action: function () {
                n.stop(t);
              },
            }),
            n
          );
        for (var r = n._getSoundIds(t), i = 0; i < r.length; i++) {
          n._clearTimer(r[i]);
          var o = n._soundById(r[i]);
          o &&
            ((o._seek = o._start || 0),
            (o._rateSeek = 0),
            (o._paused = !0),
            (o._ended = !0),
            n._stopFade(r[i]),
            o._node &&
              (n._webAudio
                ? o._node.bufferSource &&
                  (void 0 === o._node.bufferSource.stop
                    ? o._node.bufferSource.noteOff(0)
                    : o._node.bufferSource.stop(0),
                  n._cleanBuffer(o._node))
                : (isNaN(o._node.duration) && o._node.duration !== 1 / 0) ||
                  ((o._node.currentTime = o._start || 0),
                  o._node.pause(),
                  o._node.duration === 1 / 0 && n._clearSound(o._node))),
            e || n._emit("stop", o._id));
        }
        return n;
      },
      mute: function (t, e) {
        var n = this;
        if ("loaded" !== n._state || n._playLock)
          return (
            n._queue.push({
              event: "mute",
              action: function () {
                n.mute(t, e);
              },
            }),
            n
          );
        if (void 0 === e) {
          if ("boolean" != typeof t) return n._muted;
          n._muted = t;
        }
        for (var r = n._getSoundIds(e), i = 0; i < r.length; i++) {
          var s = n._soundById(r[i]);
          s &&
            ((s._muted = t),
            s._interval && n._stopFade(s._id),
            n._webAudio && s._node
              ? s._node.gain.setValueAtTime(t ? 0 : s._volume, o.ctx.currentTime)
              : s._node && (s._node.muted = !!o._muted || t),
            n._emit("mute", s._id));
        }
        return n;
      },
      volume: function () {
        var t,
          e,
          n,
          r = this,
          i = arguments;
        if (0 === i.length) return r._volume;
        if (1 === i.length || (2 === i.length && void 0 === i[1])) {
          var s = r._getSoundIds(),
            a = s.indexOf(i[0]);
          a >= 0 ? (e = parseInt(i[0], 10)) : (t = parseFloat(i[0]));
        } else i.length >= 2 && ((t = parseFloat(i[0])), (e = parseInt(i[1], 10)));
        if (!(void 0 !== t && t >= 0 && t <= 1))
          return (n = e ? r._soundById(e) : r._sounds[0]) ? n._volume : 0;
        if ("loaded" !== r._state || r._playLock)
          return (
            r._queue.push({
              event: "volume",
              action: function () {
                r.volume.apply(r, i);
              },
            }),
            r
          );
        void 0 === e && (r._volume = t), (e = r._getSoundIds(e));
        for (var l = 0; l < e.length; l++)
          (n = r._soundById(e[l])) &&
            ((n._volume = t),
            i[2] || r._stopFade(e[l]),
            r._webAudio && n._node && !n._muted
              ? n._node.gain.setValueAtTime(t, o.ctx.currentTime)
              : n._node && !n._muted && (n._node.volume = t * o.volume()),
            r._emit("volume", n._id));
        return r;
      },
      fade: function (t, e, n, r) {
        var i = this;
        if ("loaded" !== i._state || i._playLock)
          return (
            i._queue.push({
              event: "fade",
              action: function () {
                i.fade(t, e, n, r);
              },
            }),
            i
          );
        (t = Math.min(Math.max(0, parseFloat(t)), 1)),
          (e = Math.min(Math.max(0, parseFloat(e)), 1)),
          (n = parseFloat(n)),
          i.volume(t, r);
        for (var s = i._getSoundIds(r), a = 0; a < s.length; a++) {
          var l = i._soundById(s[a]);
          if (l) {
            if ((r || i._stopFade(s[a]), i._webAudio && !l._muted)) {
              var u = o.ctx.currentTime,
                c = u + n / 1e3;
              (l._volume = t),
                l._node.gain.setValueAtTime(t, u),
                l._node.gain.linearRampToValueAtTime(e, c);
            }
            i._startFadeInterval(l, t, e, n, s[a], void 0 === r);
          }
        }
        return i;
      },
      _startFadeInterval: function (t, e, n, r, i, o) {
        var s = this,
          a = e,
          l = n - e,
          u = Math.abs(l / 0.01),
          c = Math.max(4, u > 0 ? r / u : r),
          h = Date.now();
        (t._fadeTo = n),
          (t._interval = setInterval(function () {
            var i = (Date.now() - h) / r;
            (h = Date.now()),
              (a += l * i),
              (a = Math.round(100 * a) / 100),
              (a = l < 0 ? Math.max(n, a) : Math.min(n, a)),
              s._webAudio ? (t._volume = a) : s.volume(a, t._id, !0),
              o && (s._volume = a),
              ((n < e && a <= n) || (n > e && a >= n)) &&
                (clearInterval(t._interval),
                (t._interval = null),
                (t._fadeTo = null),
                s.volume(n, t._id),
                s._emit("fade", t._id));
          }, c));
      },
      _stopFade: function (t) {
        var e = this,
          n = e._soundById(t);
        return (
          n &&
            n._interval &&
            (e._webAudio && n._node.gain.cancelScheduledValues(o.ctx.currentTime),
            clearInterval(n._interval),
            (n._interval = null),
            e.volume(n._fadeTo, t),
            (n._fadeTo = null),
            e._emit("fade", t)),
          e
        );
      },
      loop: function () {
        var t,
          e,
          n,
          r = this,
          i = arguments;
        if (0 === i.length) return r._loop;
        if (1 === i.length) {
          if ("boolean" != typeof i[0]) return !!(n = r._soundById(parseInt(i[0], 10))) && n._loop;
          (t = i[0]), (r._loop = t);
        } else 2 === i.length && ((t = i[0]), (e = parseInt(i[1], 10)));
        for (var o = r._getSoundIds(e), s = 0; s < o.length; s++)
          (n = r._soundById(o[s])) &&
            ((n._loop = t),
            r._webAudio &&
              n._node &&
              n._node.bufferSource &&
              ((n._node.bufferSource.loop = t),
              t &&
                ((n._node.bufferSource.loopStart = n._start || 0),
                (n._node.bufferSource.loopEnd = n._stop),
                r.playing(o[s]) && (r.pause(o[s], !0), r.play(o[s], !0)))));
        return r;
      },
      rate: function () {
        var t,
          e,
          n,
          r = this,
          i = arguments;
        if (0 === i.length) e = r._sounds[0]._id;
        else if (1 === i.length) {
          var s = r._getSoundIds(),
            a = s.indexOf(i[0]);
          a >= 0 ? (e = parseInt(i[0], 10)) : (t = parseFloat(i[0]));
        } else 2 === i.length && ((t = parseFloat(i[0])), (e = parseInt(i[1], 10)));
        if ("number" != typeof t) return (n = r._soundById(e)) ? n._rate : r._rate;
        if ("loaded" !== r._state || r._playLock)
          return (
            r._queue.push({
              event: "rate",
              action: function () {
                r.rate.apply(r, i);
              },
            }),
            r
          );
        void 0 === e && (r._rate = t), (e = r._getSoundIds(e));
        for (var l = 0; l < e.length; l++)
          if ((n = r._soundById(e[l]))) {
            r.playing(e[l]) &&
              ((n._rateSeek = r.seek(e[l])),
              (n._playStart = r._webAudio ? o.ctx.currentTime : n._playStart)),
              (n._rate = t),
              r._webAudio && n._node && n._node.bufferSource
                ? n._node.bufferSource.playbackRate.setValueAtTime(t, o.ctx.currentTime)
                : n._node && (n._node.playbackRate = t);
            var u = r.seek(e[l]),
              c = (r._sprite[n._sprite][0] + r._sprite[n._sprite][1]) / 1e3 - u,
              h = (1e3 * c) / Math.abs(n._rate);
            (!r._endTimers[e[l]] && n._paused) ||
              (r._clearTimer(e[l]), (r._endTimers[e[l]] = setTimeout(r._ended.bind(r, n), h))),
              r._emit("rate", n._id);
          }
        return r;
      },
      seek: function () {
        var t,
          e,
          n = this,
          r = arguments;
        if (0 === r.length) n._sounds.length && (e = n._sounds[0]._id);
        else if (1 === r.length) {
          var i = n._getSoundIds(),
            s = i.indexOf(r[0]);
          s >= 0
            ? (e = parseInt(r[0], 10))
            : n._sounds.length && ((e = n._sounds[0]._id), (t = parseFloat(r[0])));
        } else 2 === r.length && ((t = parseFloat(r[0])), (e = parseInt(r[1], 10)));
        if (void 0 === e) return 0;
        if ("number" == typeof t && ("loaded" !== n._state || n._playLock))
          return (
            n._queue.push({
              event: "seek",
              action: function () {
                n.seek.apply(n, r);
              },
            }),
            n
          );
        var a = n._soundById(e);
        if (a) {
          if (!("number" == typeof t && t >= 0)) {
            if (n._webAudio) {
              var l = n.playing(e) ? o.ctx.currentTime - a._playStart : 0,
                u = a._rateSeek ? a._rateSeek - a._seek : 0;
              return a._seek + (u + l * Math.abs(a._rate));
            }
            return a._node.currentTime;
          }
          var c = n.playing(e);
          c && n.pause(e, !0),
            (a._seek = t),
            (a._ended = !1),
            n._clearTimer(e),
            n._webAudio || !a._node || isNaN(a._node.duration) || (a._node.currentTime = t);
          var h = function () {
            c && n.play(e, !0), n._emit("seek", e);
          };
          if (c && !n._webAudio) {
            var d = function () {
              n._playLock ? setTimeout(d, 0) : h();
            };
            setTimeout(d, 0);
          } else h();
        }
        return n;
      },
      playing: function (t) {
        var e = this;
        if ("number" == typeof t) {
          var n = e._soundById(t);
          return !!n && !n._paused;
        }
        for (var r = 0; r < e._sounds.length; r++) if (!e._sounds[r]._paused) return !0;
        return !1;
      },
      duration: function (t) {
        var e = this,
          n = e._duration,
          r = e._soundById(t);
        return r && (n = e._sprite[r._sprite][1] / 1e3), n;
      },
      state: function () {
        return this._state;
      },
      unload: function () {
        for (var t = this, e = t._sounds, n = 0; n < e.length; n++)
          e[n]._paused || t.stop(e[n]._id),
            t._webAudio ||
              (t._clearSound(e[n]._node),
              e[n]._node.removeEventListener("error", e[n]._errorFn, !1),
              e[n]._node.removeEventListener(o._canPlayEvent, e[n]._loadFn, !1),
              e[n]._node.removeEventListener("ended", e[n]._endFn, !1),
              o._releaseHtml5Audio(e[n]._node)),
            delete e[n]._node,
            t._clearTimer(e[n]._id);
        var r = o._howls.indexOf(t);
        r >= 0 && o._howls.splice(r, 1);
        var i = !0;
        for (n = 0; n < o._howls.length; n++)
          if (o._howls[n]._src === t._src || t._src.indexOf(o._howls[n]._src) >= 0) {
            i = !1;
            break;
          }
        return (
          l && i && delete l[t._src],
          (o.noAudio = !1),
          (t._state = "unloaded"),
          (t._sounds = []),
          (t = null),
          null
        );
      },
      on: function (t, e, n, r) {
        var i = this["_on" + t];
        return (
          "function" == typeof e && i.push(r ? { id: n, fn: e, once: r } : { id: n, fn: e }), this
        );
      },
      off: function (t, e, n) {
        var r = this,
          i = r["_on" + t],
          o = 0;
        if (("number" == typeof e && ((n = e), (e = null)), e || n))
          for (o = 0; o < i.length; o++) {
            var s = n === i[o].id;
            if ((e === i[o].fn && s) || (!e && s)) {
              i.splice(o, 1);
              break;
            }
          }
        else if (t) r["_on" + t] = [];
        else {
          var a = Object.keys(r);
          for (o = 0; o < a.length; o++)
            0 === a[o].indexOf("_on") && Array.isArray(r[a[o]]) && (r[a[o]] = []);
        }
        return r;
      },
      once: function (t, e, n) {
        return this.on(t, e, n, 1), this;
      },
      _emit: function (t, e, n) {
        for (var r = this, i = r["_on" + t], o = i.length - 1; o >= 0; o--)
          (i[o].id && i[o].id !== e && "load" !== t) ||
            (setTimeout(
              function (t) {
                t.call(this, e, n);
              }.bind(r, i[o].fn),
              0,
            ),
            i[o].once && r.off(t, i[o].fn, i[o].id));
        return r._loadQueue(t), r;
      },
      _loadQueue: function (t) {
        var e = this;
        if (e._queue.length > 0) {
          var n = e._queue[0];
          n.event === t && (e._queue.shift(), e._loadQueue()), t || n.action();
        }
        return e;
      },
      _ended: function (t) {
        var e = this,
          n = t._sprite;
        if (
          !e._webAudio &&
          t._node &&
          !t._node.paused &&
          !t._node.ended &&
          t._node.currentTime < t._stop
        )
          return setTimeout(e._ended.bind(e, t), 100), e;
        var r = !(!t._loop && !e._sprite[n][2]);
        if (
          (e._emit("end", t._id),
          !e._webAudio && r && e.stop(t._id, !0).play(t._id),
          e._webAudio && r)
        ) {
          e._emit("play", t._id),
            (t._seek = t._start || 0),
            (t._rateSeek = 0),
            (t._playStart = o.ctx.currentTime);
          var i = (1e3 * (t._stop - t._start)) / Math.abs(t._rate);
          e._endTimers[t._id] = setTimeout(e._ended.bind(e, t), i);
        }
        return (
          e._webAudio &&
            !r &&
            ((t._paused = !0),
            (t._ended = !0),
            (t._seek = t._start || 0),
            (t._rateSeek = 0),
            e._clearTimer(t._id),
            e._cleanBuffer(t._node),
            o._autoSuspend()),
          e._webAudio || r || e.stop(t._id, !0),
          e
        );
      },
      _clearTimer: function (t) {
        var e = this;
        if (e._endTimers[t]) {
          if ("function" != typeof e._endTimers[t]) clearTimeout(e._endTimers[t]);
          else {
            var n = e._soundById(t);
            n && n._node && n._node.removeEventListener("ended", e._endTimers[t], !1);
          }
          delete e._endTimers[t];
        }
        return e;
      },
      _soundById: function (t) {
        for (var e = this, n = 0; n < e._sounds.length; n++)
          if (t === e._sounds[n]._id) return e._sounds[n];
        return null;
      },
      _inactiveSound: function () {
        var t = this;
        t._drain();
        for (var e = 0; e < t._sounds.length; e++)
          if (t._sounds[e]._ended) return t._sounds[e].reset();
        return new a(t);
      },
      _drain: function () {
        var t = this,
          e = t._pool,
          n = 0,
          r = 0;
        if (!(t._sounds.length < e)) {
          for (r = 0; r < t._sounds.length; r++) t._sounds[r]._ended && n++;
          for (r = t._sounds.length - 1; r >= 0; r--) {
            if (n <= e) return;
            t._sounds[r]._ended &&
              (t._webAudio && t._sounds[r]._node && t._sounds[r]._node.disconnect(0),
              t._sounds.splice(r, 1),
              n--);
          }
        }
      },
      _getSoundIds: function (t) {
        if (void 0 === t) {
          for (var e = [], n = 0; n < this._sounds.length; n++) e.push(this._sounds[n]._id);
          return e;
        }
        return [t];
      },
      _refreshBuffer: function (t) {
        return (
          (t._node.bufferSource = o.ctx.createBufferSource()),
          (t._node.bufferSource.buffer = l[this._src]),
          t._panner
            ? t._node.bufferSource.connect(t._panner)
            : t._node.bufferSource.connect(t._node),
          (t._node.bufferSource.loop = t._loop),
          t._loop &&
            ((t._node.bufferSource.loopStart = t._start || 0),
            (t._node.bufferSource.loopEnd = t._stop || 0)),
          t._node.bufferSource.playbackRate.setValueAtTime(t._rate, o.ctx.currentTime),
          this
        );
      },
      _cleanBuffer: function (t) {
        var e = o._navigator && o._navigator.vendor.indexOf("Apple") >= 0;
        if (
          o._scratchBuffer &&
          t.bufferSource &&
          ((t.bufferSource.onended = null), t.bufferSource.disconnect(0), e)
        )
          try {
            t.bufferSource.buffer = o._scratchBuffer;
          } catch (t) {}
        return (t.bufferSource = null), this;
      },
      _clearSound: function (t) {
        /MSIE |Trident\//.test(o._navigator && o._navigator.userAgent) ||
          (t.src =
            "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA");
      },
    };
    var a = function (t) {
      (this._parent = t), this.init();
    };
    a.prototype = {
      init: function () {
        var t = this,
          e = t._parent;
        return (
          (t._muted = e._muted),
          (t._loop = e._loop),
          (t._volume = e._volume),
          (t._rate = e._rate),
          (t._seek = 0),
          (t._paused = !0),
          (t._ended = !0),
          (t._sprite = "__default"),
          (t._id = ++o._counter),
          e._sounds.push(t),
          t.create(),
          t
        );
      },
      create: function () {
        var t = this,
          e = t._parent,
          n = o._muted || t._muted || t._parent._muted ? 0 : t._volume;
        return (
          e._webAudio
            ? ((t._node =
                void 0 === o.ctx.createGain ? o.ctx.createGainNode() : o.ctx.createGain()),
              t._node.gain.setValueAtTime(n, o.ctx.currentTime),
              (t._node.paused = !0),
              t._node.connect(o.masterGain))
            : o.noAudio ||
              ((t._node = o._obtainHtml5Audio()),
              (t._errorFn = t._errorListener.bind(t)),
              t._node.addEventListener("error", t._errorFn, !1),
              (t._loadFn = t._loadListener.bind(t)),
              t._node.addEventListener(o._canPlayEvent, t._loadFn, !1),
              (t._endFn = t._endListener.bind(t)),
              t._node.addEventListener("ended", t._endFn, !1),
              (t._node.src = e._src),
              (t._node.preload = !0 === e._preload ? "auto" : e._preload),
              (t._node.volume = n * o.volume()),
              t._node.load()),
          t
        );
      },
      reset: function () {
        var t = this,
          e = t._parent;
        return (
          (t._muted = e._muted),
          (t._loop = e._loop),
          (t._volume = e._volume),
          (t._rate = e._rate),
          (t._seek = 0),
          (t._rateSeek = 0),
          (t._paused = !0),
          (t._ended = !0),
          (t._sprite = "__default"),
          (t._id = ++o._counter),
          t
        );
      },
      _errorListener: function () {
        var t = this;
        t._parent._emit("loaderror", t._id, t._node.error ? t._node.error.code : 0),
          t._node.removeEventListener("error", t._errorFn, !1);
      },
      _loadListener: function () {
        var t = this,
          e = t._parent;
        (e._duration = Math.ceil(10 * t._node.duration) / 10),
          0 === Object.keys(e._sprite).length &&
            (e._sprite = { __default: [0, 1e3 * e._duration] }),
          "loaded" !== e._state && ((e._state = "loaded"), e._emit("load"), e._loadQueue()),
          t._node.removeEventListener(o._canPlayEvent, t._loadFn, !1);
      },
      _endListener: function () {
        var t = this,
          e = t._parent;
        e._duration === 1 / 0 &&
          ((e._duration = Math.ceil(10 * t._node.duration) / 10),
          e._sprite.__default[1] === 1 / 0 && (e._sprite.__default[1] = 1e3 * e._duration),
          e._ended(t)),
          t._node.removeEventListener("ended", t._endFn, !1);
      },
    };
    var l = {},
      u = function (t) {
        var e = t._src;
        if (l[e]) return (t._duration = l[e].duration), void d(t);
        if (/^data:[^;]+;base64,/.test(e)) {
          for (
            var n = atob(e.split(",")[1]), r = new Uint8Array(n.length), i = 0;
            i < n.length;
            ++i
          )
            r[i] = n.charCodeAt(i);
          h(r.buffer, t);
        } else {
          var o = new XMLHttpRequest();
          o.open(t._xhr.method, e, !0),
            (o.withCredentials = t._xhr.withCredentials),
            (o.responseType = "arraybuffer"),
            t._xhr.headers &&
              Object.keys(t._xhr.headers).forEach(function (e) {
                o.setRequestHeader(e, t._xhr.headers[e]);
              }),
            (o.onload = function () {
              var e = (o.status + "")[0];
              "0" === e || "2" === e || "3" === e
                ? h(o.response, t)
                : t._emit(
                    "loaderror",
                    null,
                    "Failed loading audio file with status: " + o.status + ".",
                  );
            }),
            (o.onerror = function () {
              t._webAudio &&
                ((t._html5 = !0), (t._webAudio = !1), (t._sounds = []), delete l[e], t.load());
            }),
            c(o);
        }
      },
      c = function (t) {
        try {
          t.send();
        } catch (e) {
          t.onerror();
        }
      },
      h = function (t, e) {
        var n = function () {
            e._emit("loaderror", null, "Decoding audio data failed.");
          },
          r = function (t) {
            t && e._sounds.length > 0 ? ((l[e._src] = t), d(e, t)) : n();
          };
        "undefined" != typeof Promise && 1 === o.ctx.decodeAudioData.length
          ? o.ctx.decodeAudioData(t).then(r).catch(n)
          : o.ctx.decodeAudioData(t, r, n);
      },
      d = function (t, e) {
        e && !t._duration && (t._duration = e.duration),
          0 === Object.keys(t._sprite).length &&
            (t._sprite = { __default: [0, 1e3 * t._duration] }),
          "loaded" !== t._state && ((t._state = "loaded"), t._emit("load"), t._loadQueue());
      },
      p = function () {
        if (o.usingWebAudio) {
          try {
            "undefined" != typeof AudioContext
              ? (o.ctx = new AudioContext())
              : "undefined" != typeof webkitAudioContext
                ? (o.ctx = new webkitAudioContext())
                : (o.usingWebAudio = !1);
          } catch (t) {
            o.usingWebAudio = !1;
          }
          o.ctx || (o.usingWebAudio = !1);
          var t = /iP(hone|od|ad)/.test(o._navigator && o._navigator.platform),
            e = o._navigator && o._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
            n = e ? parseInt(e[1], 10) : null;
          if (t && n && n < 9) {
            var r = /safari/.test(o._navigator && o._navigator.userAgent.toLowerCase());
            o._navigator && !r && (o.usingWebAudio = !1);
          }
          o.usingWebAudio &&
            ((o.masterGain =
              void 0 === o.ctx.createGain ? o.ctx.createGainNode() : o.ctx.createGain()),
            o.masterGain.gain.setValueAtTime(o._muted ? 0 : o._volume, o.ctx.currentTime),
            o.masterGain.connect(o.ctx.destination)),
            o._setup();
        }
      };
    void 0 ===
      (r = function () {
        return { Howler: o, Howl: s };
      }.apply(e, [])) || (t.exports = r),
      (e.Howler = o),
      (e.Howl = s),
      void 0 !== n.g
        ? ((n.g.HowlerGlobal = i), (n.g.Howler = o), (n.g.Howl = s), (n.g.Sound = a))
        : "undefined" != typeof window &&
          ((window.HowlerGlobal = i), (window.Howler = o), (window.Howl = s), (window.Sound = a));
  })(),
    (function () {
      "use strict";
      var t;
      (HowlerGlobal.prototype._pos = [0, 0, 0]),
        (HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0]),
        (HowlerGlobal.prototype.stereo = function (t) {
          var e = this;
          if (!e.ctx || !e.ctx.listener) return e;
          for (var n = e._howls.length - 1; n >= 0; n--) e._howls[n].stereo(t);
          return e;
        }),
        (HowlerGlobal.prototype.pos = function (t, e, n) {
          var r = this;
          return r.ctx && r.ctx.listener
            ? ((e = "number" != typeof e ? r._pos[1] : e),
              (n = "number" != typeof n ? r._pos[2] : n),
              "number" != typeof t
                ? r._pos
                : ((r._pos = [t, e, n]),
                  void 0 !== r.ctx.listener.positionX
                    ? (r.ctx.listener.positionX.setTargetAtTime(
                        r._pos[0],
                        Howler.ctx.currentTime,
                        0.1,
                      ),
                      r.ctx.listener.positionY.setTargetAtTime(
                        r._pos[1],
                        Howler.ctx.currentTime,
                        0.1,
                      ),
                      r.ctx.listener.positionZ.setTargetAtTime(
                        r._pos[2],
                        Howler.ctx.currentTime,
                        0.1,
                      ))
                    : r.ctx.listener.setPosition(r._pos[0], r._pos[1], r._pos[2]),
                  r))
            : r;
        }),
        (HowlerGlobal.prototype.orientation = function (t, e, n, r, i, o) {
          var s = this;
          if (!s.ctx || !s.ctx.listener) return s;
          var a = s._orientation;
          return (
            (e = "number" != typeof e ? a[1] : e),
            (n = "number" != typeof n ? a[2] : n),
            (r = "number" != typeof r ? a[3] : r),
            (i = "number" != typeof i ? a[4] : i),
            (o = "number" != typeof o ? a[5] : o),
            "number" != typeof t
              ? a
              : ((s._orientation = [t, e, n, r, i, o]),
                void 0 !== s.ctx.listener.forwardX
                  ? (s.ctx.listener.forwardX.setTargetAtTime(t, Howler.ctx.currentTime, 0.1),
                    s.ctx.listener.forwardY.setTargetAtTime(e, Howler.ctx.currentTime, 0.1),
                    s.ctx.listener.forwardZ.setTargetAtTime(n, Howler.ctx.currentTime, 0.1),
                    s.ctx.listener.upX.setTargetAtTime(r, Howler.ctx.currentTime, 0.1),
                    s.ctx.listener.upY.setTargetAtTime(i, Howler.ctx.currentTime, 0.1),
                    s.ctx.listener.upZ.setTargetAtTime(o, Howler.ctx.currentTime, 0.1))
                  : s.ctx.listener.setOrientation(t, e, n, r, i, o),
                s)
          );
        }),
        (Howl.prototype.init =
          ((t = Howl.prototype.init),
          function (e) {
            var n = this;
            return (
              (n._orientation = e.orientation || [1, 0, 0]),
              (n._stereo = e.stereo || null),
              (n._pos = e.pos || null),
              (n._pannerAttr = {
                coneInnerAngle: void 0 !== e.coneInnerAngle ? e.coneInnerAngle : 360,
                coneOuterAngle: void 0 !== e.coneOuterAngle ? e.coneOuterAngle : 360,
                coneOuterGain: void 0 !== e.coneOuterGain ? e.coneOuterGain : 0,
                distanceModel: void 0 !== e.distanceModel ? e.distanceModel : "inverse",
                maxDistance: void 0 !== e.maxDistance ? e.maxDistance : 1e4,
                panningModel: void 0 !== e.panningModel ? e.panningModel : "HRTF",
                refDistance: void 0 !== e.refDistance ? e.refDistance : 1,
                rolloffFactor: void 0 !== e.rolloffFactor ? e.rolloffFactor : 1,
              }),
              (n._onstereo = e.onstereo ? [{ fn: e.onstereo }] : []),
              (n._onpos = e.onpos ? [{ fn: e.onpos }] : []),
              (n._onorientation = e.onorientation ? [{ fn: e.onorientation }] : []),
              t.call(this, e)
            );
          })),
        (Howl.prototype.stereo = function (t, n) {
          var r = this;
          if (!r._webAudio) return r;
          if ("loaded" !== r._state)
            return (
              r._queue.push({
                event: "stereo",
                action: function () {
                  r.stereo(t, n);
                },
              }),
              r
            );
          var i = void 0 === Howler.ctx.createStereoPanner ? "spatial" : "stereo";
          if (void 0 === n) {
            if ("number" != typeof t) return r._stereo;
            (r._stereo = t), (r._pos = [t, 0, 0]);
          }
          for (var o = r._getSoundIds(n), s = 0; s < o.length; s++) {
            var a = r._soundById(o[s]);
            if (a) {
              if ("number" != typeof t) return a._stereo;
              (a._stereo = t),
                (a._pos = [t, 0, 0]),
                a._node &&
                  ((a._pannerAttr.panningModel = "equalpower"),
                  (a._panner && a._panner.pan) || e(a, i),
                  "spatial" === i
                    ? void 0 !== a._panner.positionX
                      ? (a._panner.positionX.setValueAtTime(t, Howler.ctx.currentTime),
                        a._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime),
                        a._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime))
                      : a._panner.setPosition(t, 0, 0)
                    : a._panner.pan.setValueAtTime(t, Howler.ctx.currentTime)),
                r._emit("stereo", a._id);
            }
          }
          return r;
        }),
        (Howl.prototype.pos = function (t, n, r, i) {
          var o = this;
          if (!o._webAudio) return o;
          if ("loaded" !== o._state)
            return (
              o._queue.push({
                event: "pos",
                action: function () {
                  o.pos(t, n, r, i);
                },
              }),
              o
            );
          if (
            ((n = "number" != typeof n ? 0 : n),
            (r = "number" != typeof r ? -0.5 : r),
            void 0 === i)
          ) {
            if ("number" != typeof t) return o._pos;
            o._pos = [t, n, r];
          }
          for (var s = o._getSoundIds(i), a = 0; a < s.length; a++) {
            var l = o._soundById(s[a]);
            if (l) {
              if ("number" != typeof t) return l._pos;
              (l._pos = [t, n, r]),
                l._node &&
                  ((l._panner && !l._panner.pan) || e(l, "spatial"),
                  void 0 !== l._panner.positionX
                    ? (l._panner.positionX.setValueAtTime(t, Howler.ctx.currentTime),
                      l._panner.positionY.setValueAtTime(n, Howler.ctx.currentTime),
                      l._panner.positionZ.setValueAtTime(r, Howler.ctx.currentTime))
                    : l._panner.setPosition(t, n, r)),
                o._emit("pos", l._id);
            }
          }
          return o;
        }),
        (Howl.prototype.orientation = function (t, n, r, i) {
          var o = this;
          if (!o._webAudio) return o;
          if ("loaded" !== o._state)
            return (
              o._queue.push({
                event: "orientation",
                action: function () {
                  o.orientation(t, n, r, i);
                },
              }),
              o
            );
          if (
            ((n = "number" != typeof n ? o._orientation[1] : n),
            (r = "number" != typeof r ? o._orientation[2] : r),
            void 0 === i)
          ) {
            if ("number" != typeof t) return o._orientation;
            o._orientation = [t, n, r];
          }
          for (var s = o._getSoundIds(i), a = 0; a < s.length; a++) {
            var l = o._soundById(s[a]);
            if (l) {
              if ("number" != typeof t) return l._orientation;
              (l._orientation = [t, n, r]),
                l._node &&
                  (l._panner || (l._pos || (l._pos = o._pos || [0, 0, -0.5]), e(l, "spatial")),
                  void 0 !== l._panner.orientationX
                    ? (l._panner.orientationX.setValueAtTime(t, Howler.ctx.currentTime),
                      l._panner.orientationY.setValueAtTime(n, Howler.ctx.currentTime),
                      l._panner.orientationZ.setValueAtTime(r, Howler.ctx.currentTime))
                    : l._panner.setOrientation(t, n, r)),
                o._emit("orientation", l._id);
            }
          }
          return o;
        }),
        (Howl.prototype.pannerAttr = function () {
          var t,
            n,
            r,
            i = this,
            o = arguments;
          if (!i._webAudio) return i;
          if (0 === o.length) return i._pannerAttr;
          if (1 === o.length) {
            if ("object" != typeof o[0])
              return (r = i._soundById(parseInt(o[0], 10))) ? r._pannerAttr : i._pannerAttr;
            (t = o[0]),
              void 0 === n &&
                (t.pannerAttr ||
                  (t.pannerAttr = {
                    coneInnerAngle: t.coneInnerAngle,
                    coneOuterAngle: t.coneOuterAngle,
                    coneOuterGain: t.coneOuterGain,
                    distanceModel: t.distanceModel,
                    maxDistance: t.maxDistance,
                    refDistance: t.refDistance,
                    rolloffFactor: t.rolloffFactor,
                    panningModel: t.panningModel,
                  }),
                (i._pannerAttr = {
                  coneInnerAngle:
                    void 0 !== t.pannerAttr.coneInnerAngle
                      ? t.pannerAttr.coneInnerAngle
                      : i._coneInnerAngle,
                  coneOuterAngle:
                    void 0 !== t.pannerAttr.coneOuterAngle
                      ? t.pannerAttr.coneOuterAngle
                      : i._coneOuterAngle,
                  coneOuterGain:
                    void 0 !== t.pannerAttr.coneOuterGain
                      ? t.pannerAttr.coneOuterGain
                      : i._coneOuterGain,
                  distanceModel:
                    void 0 !== t.pannerAttr.distanceModel
                      ? t.pannerAttr.distanceModel
                      : i._distanceModel,
                  maxDistance:
                    void 0 !== t.pannerAttr.maxDistance ? t.pannerAttr.maxDistance : i._maxDistance,
                  refDistance:
                    void 0 !== t.pannerAttr.refDistance ? t.pannerAttr.refDistance : i._refDistance,
                  rolloffFactor:
                    void 0 !== t.pannerAttr.rolloffFactor
                      ? t.pannerAttr.rolloffFactor
                      : i._rolloffFactor,
                  panningModel:
                    void 0 !== t.pannerAttr.panningModel
                      ? t.pannerAttr.panningModel
                      : i._panningModel,
                }));
          } else 2 === o.length && ((t = o[0]), (n = parseInt(o[1], 10)));
          for (var s = i._getSoundIds(n), a = 0; a < s.length; a++)
            if ((r = i._soundById(s[a]))) {
              var l = r._pannerAttr;
              l = {
                coneInnerAngle: void 0 !== t.coneInnerAngle ? t.coneInnerAngle : l.coneInnerAngle,
                coneOuterAngle: void 0 !== t.coneOuterAngle ? t.coneOuterAngle : l.coneOuterAngle,
                coneOuterGain: void 0 !== t.coneOuterGain ? t.coneOuterGain : l.coneOuterGain,
                distanceModel: void 0 !== t.distanceModel ? t.distanceModel : l.distanceModel,
                maxDistance: void 0 !== t.maxDistance ? t.maxDistance : l.maxDistance,
                refDistance: void 0 !== t.refDistance ? t.refDistance : l.refDistance,
                rolloffFactor: void 0 !== t.rolloffFactor ? t.rolloffFactor : l.rolloffFactor,
                panningModel: void 0 !== t.panningModel ? t.panningModel : l.panningModel,
              };
              var u = r._panner;
              u
                ? ((u.coneInnerAngle = l.coneInnerAngle),
                  (u.coneOuterAngle = l.coneOuterAngle),
                  (u.coneOuterGain = l.coneOuterGain),
                  (u.distanceModel = l.distanceModel),
                  (u.maxDistance = l.maxDistance),
                  (u.refDistance = l.refDistance),
                  (u.rolloffFactor = l.rolloffFactor),
                  (u.panningModel = l.panningModel))
                : (r._pos || (r._pos = i._pos || [0, 0, -0.5]), e(r, "spatial"));
            }
          return i;
        }),
        (Sound.prototype.init = (function (t) {
          return function () {
            var e = this,
              n = e._parent;
            (e._orientation = n._orientation),
              (e._stereo = n._stereo),
              (e._pos = n._pos),
              (e._pannerAttr = n._pannerAttr),
              t.call(this),
              e._stereo
                ? n.stereo(e._stereo)
                : e._pos && n.pos(e._pos[0], e._pos[1], e._pos[2], e._id);
          };
        })(Sound.prototype.init)),
        (Sound.prototype.reset = (function (t) {
          return function () {
            var e = this,
              n = e._parent;
            return (
              (e._orientation = n._orientation),
              (e._stereo = n._stereo),
              (e._pos = n._pos),
              (e._pannerAttr = n._pannerAttr),
              e._stereo
                ? n.stereo(e._stereo)
                : e._pos
                  ? n.pos(e._pos[0], e._pos[1], e._pos[2], e._id)
                  : e._panner &&
                    (e._panner.disconnect(0), (e._panner = void 0), n._refreshBuffer(e)),
              t.call(this)
            );
          };
        })(Sound.prototype.reset));
      var e = function (t, e) {
        "spatial" === (e = e || "spatial")
          ? ((t._panner = Howler.ctx.createPanner()),
            (t._panner.coneInnerAngle = t._pannerAttr.coneInnerAngle),
            (t._panner.coneOuterAngle = t._pannerAttr.coneOuterAngle),
            (t._panner.coneOuterGain = t._pannerAttr.coneOuterGain),
            (t._panner.distanceModel = t._pannerAttr.distanceModel),
            (t._panner.maxDistance = t._pannerAttr.maxDistance),
            (t._panner.refDistance = t._pannerAttr.refDistance),
            (t._panner.rolloffFactor = t._pannerAttr.rolloffFactor),
            (t._panner.panningModel = t._pannerAttr.panningModel),
            void 0 !== t._panner.positionX
              ? (t._panner.positionX.setValueAtTime(t._pos[0], Howler.ctx.currentTime),
                t._panner.positionY.setValueAtTime(t._pos[1], Howler.ctx.currentTime),
                t._panner.positionZ.setValueAtTime(t._pos[2], Howler.ctx.currentTime))
              : t._panner.setPosition(t._pos[0], t._pos[1], t._pos[2]),
            void 0 !== t._panner.orientationX
              ? (t._panner.orientationX.setValueAtTime(t._orientation[0], Howler.ctx.currentTime),
                t._panner.orientationY.setValueAtTime(t._orientation[1], Howler.ctx.currentTime),
                t._panner.orientationZ.setValueAtTime(t._orientation[2], Howler.ctx.currentTime))
              : t._panner.setOrientation(t._orientation[0], t._orientation[1], t._orientation[2]))
          : ((t._panner = Howler.ctx.createStereoPanner()),
            t._panner.pan.setValueAtTime(t._stereo, Howler.ctx.currentTime)),
          t._panner.connect(t._node),
          t._paused || t._parent.pause(t._id, !0).play(t._id, !0);
      };
    })();
};

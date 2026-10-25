// webpack module 9240
const __module = function (t, e, n) {
  "use strict";
  n.d(e, {
    xv: function () {
      return et;
    },
    C5: function () {
      return X;
    },
  });
  var r = n(9477);
  n(4155);
  function i() {
    var t,
      e = 0,
      n = [],
      r = 0,
      o = 0;
    var s = p(function (t) {
        o || l(1, t);
      }),
      a = p(function (t) {
        o || l(-1, t);
      });
    function l(n, r) {
      o++;
      var i = 0;
      try {
        r === v && f();
        var s = n > 0 && d(r);
        s
          ? s.call(
              r,
              p(function (t) {
                i++, l(1, t);
              }),
              p(function (t) {
                i++, l(-1, t);
              }),
            )
          : ((e = n), (t = r), u());
      } catch (t) {
        e || i || l(-1, t);
      }
    }
    function u() {
      r || (setTimeout(c, 0), (r = 1));
    }
    function c() {
      var t = n;
      (r = 0), (n = []), t.forEach(h);
    }
    function h(t) {
      t();
    }
    function d(t) {
      var e = t && (m(t) || "object" == typeof t) && t.then;
      return m(e) && e;
    }
    function p(t) {
      var e = 0;
      return function () {
        for (var n = [], r = arguments.length; r--; ) n[r] = arguments[r];
        e++ || t.apply(this, n);
      };
    }
    function f() {
      throw new TypeError("Chaining cycle detected");
    }
    var m = function (t) {
        return "function" == typeof t;
      },
      v = {
        then: function (r, o) {
          var s = i();
          return (
            n.push(function () {
              var n = e > 0 ? r : o;
              if (m(n))
                try {
                  var i = n(t);
                  i === s && f();
                  var a = d(i);
                  a ? a.call(i, s.resolve, s.reject) : s.resolve(i);
                } catch (t) {
                  s.reject(t);
                }
              else s[e > 0 ? "resolve" : "reject"](t);
            }),
            e && u(),
            s
          );
        },
        resolve: s,
        reject: a,
      };
    return v;
  }
  function o() {
    var t,
      e,
      n = new Promise(function (n, r) {
        (t = n), (e = r);
      });
    return { then: n.then.bind(n), resolve: t, reject: e };
  }
  i.all = o.all = function (t) {
    var e = 0,
      n = [],
      r = s();
    return (
      0 === t.length
        ? r.resolve([])
        : t.forEach(function (i, o) {
            var a = s();
            a.resolve(i),
              a.then(function (i) {
                e++, (n[o] = i), e === t.length && r.resolve(n);
              }, r.reject);
          }),
      r
    );
  };
  var s = "function" == typeof Promise ? o : i;
  function a() {
    var t = Object.create(null);
    function e(r, i) {
      var o = r.id,
        s = r.name,
        a = r.dependencies;
      void 0 === a && (a = []);
      var l = r.init;
      void 0 === l && (l = function () {});
      var u = r.getTransferables;
      if ((void 0 === u && (u = null), !t[o]))
        try {
          (a = a.map(function (n) {
            return (
              n &&
                n.isWorkerModule &&
                (e(n, function (t) {
                  if (t instanceof Error) throw t;
                }),
                (n = t[n.id].value)),
              n
            );
          })),
            (l = n("<" + s + ">.init", l)),
            u && (u = n("<" + s + ">.getTransferables", u));
          var c = null;
          "function" == typeof l
            ? (c = l.apply(void 0, a))
            : console.error("worker module init function failed to rehydrate"),
            (t[o] = { id: o, value: c, getTransferables: u }),
            i(c);
        } catch (t) {
          (t && t.noLog) || console.error(t), i(t);
        }
    }
    function n(t, e) {
      var n = void 0;
      self.troikaDefine = function (t) {
        return (n = t);
      };
      var r = URL.createObjectURL(
        new Blob(["/** " + t.replace(/\*/g, "") + " **/\n\ntroikaDefine(\n" + e + "\n)"], {
          type: "application/javascript",
        }),
      );
      try {
        importScripts(r);
      } catch (t) {
        console.error(t);
      }
      return URL.revokeObjectURL(r), delete self.troikaDefine, n;
    }
    self.addEventListener("message", function (n) {
      var r = n.data,
        i = r.messageId,
        o = r.action,
        s = r.data;
      try {
        "registerModule" === o &&
          e(s, function (t) {
            t instanceof Error
              ? postMessage({ messageId: i, success: !1, error: t.message })
              : postMessage({
                  messageId: i,
                  success: !0,
                  result: { isCallable: "function" == typeof t },
                });
          }),
          "callModule" === o &&
            (function (e, n) {
              var r,
                i = e.id,
                o = e.args;
              (t[i] && "function" == typeof t[i].value) ||
                n(
                  new Error(
                    "Worker module " + i + ": not found or its 'init' did not return a function",
                  ),
                );
              try {
                var s = (r = t[i]).value.apply(r, o);
                s && "function" == typeof s.then
                  ? s.then(a, function (t) {
                      return n(t instanceof Error ? t : new Error("" + t));
                    })
                  : a(s);
              } catch (t) {
                n(t);
              }
              function a(e) {
                try {
                  var r = t[i].getTransferables && t[i].getTransferables(e);
                  (r && Array.isArray(r) && r.length) || (r = void 0), n(e, r);
                } catch (t) {
                  console.error(t), n(t);
                }
              }
            })(s, function (t, e) {
              t instanceof Error
                ? postMessage({ messageId: i, success: !1, error: t.message })
                : postMessage({ messageId: i, success: !0, result: t }, e || void 0);
            });
      } catch (t) {
        postMessage({ messageId: i, success: !1, error: t.stack });
      }
    });
  }
  var l = function () {
      var t = !1;
      if ("undefined" != typeof window && void 0 !== window.document)
        try {
          new Worker(
            URL.createObjectURL(new Blob([""], { type: "application/javascript" })),
          ).terminate(),
            (t = !0);
        } catch (t) {
          console.log(
            "Troika createWorkerModule: web workers not allowed; falling back to main thread execution. Cause: [" +
              t.message +
              "]",
          );
        }
      return (
        (l = function () {
          return t;
        }),
        t
      );
    },
    u = 0,
    c = 0,
    h = !1,
    d = Object.create(null),
    p = Object.create(null),
    f = Object.create(null);
  function m(t) {
    if (!((t && "function" == typeof t.init) || h))
      throw new Error("requires `options.init` function");
    var e = t.dependencies,
      n = t.init,
      r = t.getTransferables,
      i = t.workerId;
    if (!l())
      return (function (t) {
        var e = function () {
          for (var t = [], n = arguments.length; n--; ) t[n] = arguments[n];
          return e._getInitResult().then(function (e) {
            if ("function" == typeof e) return e.apply(void 0, t);
            throw new Error(
              "Worker module function was called but `init` did not return a callable function",
            );
          });
        };
        return (
          (e._getInitResult = function () {
            var n = t.dependencies,
              r = t.init;
            n = Array.isArray(n)
              ? n.map(function (t) {
                  return t && t._getInitResult ? t._getInitResult() : t;
                })
              : [];
            var i = s.all(n).then(function (t) {
              return r.apply(null, t);
            });
            return (
              (e._getInitResult = function () {
                return i;
              }),
              i
            );
          }),
          e
        );
      })(t);
    null == i && (i = "#default");
    var o = "workerModule" + ++u,
      a = t.name || o,
      c = null;
    function d() {
      for (var t = [], e = arguments.length; e--; ) t[e] = arguments[e];
      if (!c) {
        c = g(i, "registerModule", d.workerModuleData);
        var n = function () {
          (c = null), p[i].delete(n);
        };
        (p[i] || (p[i] = new Set())).add(n);
      }
      return c.then(function (e) {
        if (e.isCallable) return g(i, "callModule", { id: o, args: t });
        throw new Error(
          "Worker module function was called but `init` did not return a callable function",
        );
      });
    }
    return (
      (e =
        e &&
        e.map(function (t) {
          return (
            "function" != typeof t ||
              t.workerModuleData ||
              ((h = !0),
              (t = m({
                workerId: i,
                name: "<" + a + "> function dependency: " + t.name,
                init: "function(){return (\n" + v(t) + "\n)}",
              })),
              (h = !1)),
            t && t.workerModuleData && (t = t.workerModuleData),
            t
          );
        })),
      (d.workerModuleData = {
        isWorkerModule: !0,
        id: o,
        name: a,
        dependencies: e,
        init: v(n),
        getTransferables: r && v(r),
      }),
      d
    );
  }
  function v(t) {
    var e = t.toString();
    return !/^function/.test(e) && /^\w+\s*\(/.test(e) && (e = "function " + e), e;
  }
  function g(t, e, n) {
    var r = s(),
      i = ++c;
    return (
      (f[i] = function (t) {
        t.success
          ? r.resolve(t.result)
          : r.reject(new Error("Error in worker " + e + " call: " + t.error));
      }),
      (function (t) {
        var e = d[t];
        if (!e) {
          var n = v(a);
          (e = d[t] =
            new Worker(
              URL.createObjectURL(
                new Blob(
                  [
                    "/** Worker Module Bootstrap: " +
                      t.replace(/\*/g, "") +
                      " **/\n\n;(" +
                      n +
                      ")()",
                  ],
                  { type: "application/javascript" },
                ),
              ),
            )).onmessage = function (t) {
            var e = t.data,
              n = e.messageId,
              r = f[n];
            if (!r) throw new Error("WorkerModule response with empty or unknown messageId");
            delete f[n], r(e);
          };
        }
        return e;
      })(t).postMessage({ messageId: i, action: e, data: n }),
      r
    );
  }
  var _ = m({
    name: "Thenable",
    dependencies: [s],
    init: function (t) {
      return t;
    },
  });
  function b() {
    var t = (function (t) {
      function e(t, e, n, r, i, o, s, a, l, u) {
        var c = 1 - l;
        (u.x = c * c * c * t + 3 * c * c * l * n + 3 * c * l * l * i + l * l * l * s),
          (u.y = c * c * c * e + 3 * c * c * l * r + 3 * c * l * l * o + l * l * l * a);
      }
      function n(t, e) {
        for (var n, r, i, o, s, a = /([MLQCZ])([^MLQCZ]*)/g; (n = a.exec(t)); ) {
          var l = n[2]
            .replace(/^\s*|\s*$/g, "")
            .split(/[,\s]+/)
            .map(function (t) {
              return parseFloat(t);
            });
          switch (n[1]) {
            case "M":
              (o = r = l[0]), (s = i = l[1]);
              break;
            case "L":
              (l[0] === o && l[1] === s) || e("L", o, s, (o = l[0]), (s = l[1]));
              break;
            case "Q":
              e("Q", o, s, (o = l[2]), (s = l[3]), l[0], l[1]);
              break;
            case "C":
              e("C", o, s, (o = l[4]), (s = l[5]), l[0], l[1], l[2], l[3]);
              break;
            case "Z":
              (o === r && s === i) || e("L", o, s, r, i);
          }
        }
      }
      function r(t, r, i) {
        void 0 === i && (i = 16);
        var o = { x: 0, y: 0 };
        n(t, function (t, n, s, a, l, u, c, h, d) {
          switch (t) {
            case "L":
              r(n, s, a, l);
              break;
            case "Q":
              for (var p = n, f = s, m = 1; m < i; m++)
                (b = s),
                  (y = c),
                  (x = l),
                  (M = void 0),
                  (M = 1 - (w = m / (i - 1))),
                  ((S = o).x = M * M * n + 2 * M * w * u + w * w * a),
                  (S.y = M * M * b + 2 * M * w * y + w * w * x),
                  r(p, f, o.x, o.y),
                  (p = o.x),
                  (f = o.y);
              break;
            case "C":
              for (var v = n, g = s, _ = 1; _ < i; _++)
                e(n, s, u, c, h, d, a, l, _ / (i - 1), o), r(v, g, o.x, o.y), (v = o.x), (g = o.y);
          }
          var b, y, x, w, S, M;
        });
      }
      var i =
          "precision highp float;attribute vec2 aUV;varying vec2 vUV;void main(){vUV=aUV;gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",
        o = new WeakMap(),
        s = { premultipliedAlpha: !1, preserveDrawingBuffer: !0, antialias: !1, depth: !1 };
      function a(t, e) {
        var n = t.getContext ? t.getContext("webgl", s) : t,
          r = o.get(n);
        if (!r) {
          var i =
              "undefined" != typeof WebGL2RenderingContext && n instanceof WebGL2RenderingContext,
            a = {},
            l = {},
            u = {},
            c = -1,
            h = [];
          function d(t) {
            var e = a[t];
            if (!e && !(e = a[t] = n.getExtension(t))) throw new Error(t + " not supported");
            return e;
          }
          function p(t, e) {
            var r = n.createShader(e);
            return n.shaderSource(r, t), n.compileShader(r), r;
          }
          function f(t, e, r, o) {
            if (!l[t]) {
              var s = {},
                a = {},
                u = n.createProgram();
              n.attachShader(u, p(e, n.VERTEX_SHADER)),
                n.attachShader(u, p(r, n.FRAGMENT_SHADER)),
                n.linkProgram(u),
                (l[t] = {
                  program: u,
                  transaction: function (t) {
                    n.useProgram(u),
                      t({
                        setUniform: function (t, e) {
                          for (var r = [], i = arguments.length - 2; i-- > 0; )
                            r[i] = arguments[i + 2];
                          var o = a[e] || (a[e] = n.getUniformLocation(u, e));
                          n["uniform" + t].apply(n, [o].concat(r));
                        },
                        setAttribute: function (t, e, r, o, a) {
                          var l = s[t];
                          l ||
                            (l = s[t] =
                              {
                                buf: n.createBuffer(),
                                loc: n.getAttribLocation(u, t),
                                data: null,
                              }),
                            n.bindBuffer(n.ARRAY_BUFFER, l.buf),
                            n.vertexAttribPointer(l.loc, e, n.FLOAT, !1, 0, 0),
                            n.enableVertexAttribArray(l.loc),
                            i
                              ? n.vertexAttribDivisor(l.loc, o)
                              : d("ANGLE_instanced_arrays").vertexAttribDivisorANGLE(l.loc, o),
                            a !== l.data && (n.bufferData(n.ARRAY_BUFFER, a, r), (l.data = a));
                        },
                      });
                  },
                });
            }
            l[t].transaction(o);
          }
          function m(t, e) {
            c++;
            try {
              n.activeTexture(n.TEXTURE0 + c);
              var r = u[t];
              r ||
                ((r = u[t] = n.createTexture()),
                n.bindTexture(n.TEXTURE_2D, r),
                n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.NEAREST),
                n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.NEAREST)),
                n.bindTexture(n.TEXTURE_2D, r),
                e(r, c);
            } finally {
              c--;
            }
          }
          function v(t, e, r) {
            var i = n.createFramebuffer();
            h.push(i),
              n.bindFramebuffer(n.FRAMEBUFFER, i),
              n.activeTexture(n.TEXTURE0 + e),
              n.bindTexture(n.TEXTURE_2D, t),
              n.framebufferTexture2D(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, t, 0);
            try {
              r(i);
            } finally {
              n.deleteFramebuffer(i), n.bindFramebuffer(n.FRAMEBUFFER, h[--h.length - 1] || null);
            }
          }
          function g() {
            (a = {}), (l = {}), (u = {}), (c = -1), (h.length = 0);
          }
          n.canvas.addEventListener(
            "webglcontextlost",
            function (t) {
              g(), t.preventDefault();
            },
            !1,
          ),
            o.set(
              n,
              (r = {
                gl: n,
                isWebGL2: i,
                getExtension: d,
                withProgram: f,
                withTexture: m,
                withTextureFramebuffer: v,
                handleContextLoss: g,
              }),
            );
        }
        e(r);
      }
      function l(t, e, n, r, o, s, l, u) {
        void 0 === l && (l = 15),
          void 0 === u && (u = null),
          a(t, function (t) {
            var a = t.gl,
              c = t.withProgram;
            (0, t.withTexture)("copy", function (t, h) {
              a.texImage2D(a.TEXTURE_2D, 0, a.RGBA, o, s, 0, a.RGBA, a.UNSIGNED_BYTE, e),
                c(
                  "copy",
                  i,
                  "precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){gl_FragColor=texture2D(tex,vUV);}",
                  function (t) {
                    var e = t.setUniform;
                    (0, t.setAttribute)(
                      "aUV",
                      2,
                      a.STATIC_DRAW,
                      0,
                      new Float32Array([0, 0, 2, 0, 0, 2]),
                    ),
                      e("1i", "image", h),
                      a.bindFramebuffer(a.FRAMEBUFFER, u || null),
                      a.disable(a.BLEND),
                      a.colorMask(8 & l, 4 & l, 2 & l, 1 & l),
                      a.viewport(n, r, o, s),
                      a.scissor(n, r, o, s),
                      a.drawArrays(a.TRIANGLES, 0, 3);
                  },
                );
            });
          });
      }
      var u = Object.freeze({
        __proto__: null,
        withWebGLContext: a,
        renderImageData: l,
        resizeWebGLCanvasWithoutClearing: function (t, e, n) {
          var r = t.width,
            i = t.height;
          a(t, function (o) {
            var s = o.gl,
              a = new Uint8Array(r * i * 4);
            s.readPixels(0, 0, r, i, s.RGBA, s.UNSIGNED_BYTE, a),
              (t.width = e),
              (t.height = n),
              l(s, a, 0, 0, r, i);
          });
        },
      });
      function c(t, e, n, i, o, s) {
        void 0 === s && (s = 1);
        var a = new Uint8Array(t * e),
          l = i[2] - i[0],
          u = i[3] - i[1],
          c = [];
        r(n, function (t, e, n, r) {
          c.push({
            x1: t,
            y1: e,
            x2: n,
            y2: r,
            minX: Math.min(t, n),
            minY: Math.min(e, r),
            maxX: Math.max(t, n),
            maxY: Math.max(e, r),
          });
        }),
          c.sort(function (t, e) {
            return t.maxX - e.maxX;
          });
        for (var h = 0; h < t; h++)
          for (var d = 0; d < e; d++) {
            var f = v(i[0] + (l * (h + 0.5)) / t, i[1] + (u * (d + 0.5)) / e),
              m = Math.pow(1 - Math.abs(f) / o, s) / 2;
            f < 0 && (m = 1 - m),
              (m = Math.max(0, Math.min(255, Math.round(255 * m)))),
              (a[d * t + h] = m);
          }
        return a;
        function v(t, e) {
          for (var n = 1 / 0, r = 1 / 0, i = c.length; i--; ) {
            var o = c[i];
            if (o.maxX + r <= t) break;
            if (t + r > o.minX && e - r < o.maxY && e + r > o.minY) {
              var s = p(t, e, o.x1, o.y1, o.x2, o.y2);
              s < n && ((n = s), (r = Math.sqrt(n)));
            }
          }
          return (
            (function (t, e) {
              for (var n = 0, r = c.length; r--; ) {
                var i = c[r];
                if (i.maxX <= t) break;
                i.y1 > e != i.y2 > e &&
                  t < ((i.x2 - i.x1) * (e - i.y1)) / (i.y2 - i.y1) + i.x1 &&
                  (n += i.y1 < i.y2 ? 1 : -1);
              }
              return 0 !== n;
            })(t, e) && (r = -r),
            r
          );
        }
      }
      function h(t, e, n, r, i, o, s, a, l, u) {
        void 0 === o && (o = 1),
          void 0 === a && (a = 0),
          void 0 === l && (l = 0),
          void 0 === u && (u = 0),
          d(t, e, n, r, i, o, s, null, a, l, u);
      }
      function d(t, e, n, r, i, o, s, a, u, h, d) {
        void 0 === o && (o = 1),
          void 0 === u && (u = 0),
          void 0 === h && (h = 0),
          void 0 === d && (d = 0);
        for (
          var p = c(t, e, n, r, i, o), f = new Uint8Array(4 * p.length), m = 0;
          m < p.length;
          m++
        )
          f[4 * m + d] = p[m];
        l(s, f, u, h, t, e, 1 << (3 - d), a);
      }
      function p(t, e, n, r, i, o) {
        var s = i - n,
          a = o - r,
          l = s * s + a * a,
          u = l ? Math.max(0, Math.min(1, ((t - n) * s + (e - r) * a) / l)) : 0,
          c = t - (n + u * s),
          h = e - (r + u * a);
        return c * c + h * h;
      }
      var f = Object.freeze({
          __proto__: null,
          generate: c,
          generateIntoCanvas: h,
          generateIntoFramebuffer: d,
        }),
        m = new Float32Array([0, 0, 2, 0, 0, 2]),
        v = null,
        g = !1,
        _ = {},
        b = new WeakMap();
      function y(t) {
        if (!g && !M(t)) throw new Error("WebGL generation not supported");
      }
      function x(t, e, n, r, i, o, s) {
        if ((void 0 === o && (o = 1), void 0 === s && (s = null), !s && !(s = v))) {
          var l =
            "function" == typeof OffscreenCanvas
              ? new OffscreenCanvas(1, 1)
              : "undefined" != typeof document
                ? document.createElement("canvas")
                : null;
          if (!l) throw new Error("OffscreenCanvas or DOM canvas not supported");
          s = v = l.getContext("webgl", { depth: !1 });
        }
        y(s);
        var u = new Uint8Array(t * e * 4);
        a(s, function (s) {
          var a = s.gl,
            l = s.withTexture,
            c = s.withTextureFramebuffer;
          l("readable", function (s, l) {
            a.texImage2D(a.TEXTURE_2D, 0, a.RGBA, t, e, 0, a.RGBA, a.UNSIGNED_BYTE, null),
              c(s, l, function (s) {
                S(t, e, n, r, i, o, a, s, 0, 0, 0),
                  a.readPixels(0, 0, t, e, a.RGBA, a.UNSIGNED_BYTE, u);
              });
          });
        });
        for (var c = new Uint8Array(t * e), h = 0, d = 0; h < u.length; h += 4) c[d++] = u[h];
        return c;
      }
      function w(t, e, n, r, i, o, s, a, l, u) {
        void 0 === o && (o = 1),
          void 0 === a && (a = 0),
          void 0 === l && (l = 0),
          void 0 === u && (u = 0),
          S(t, e, n, r, i, o, s, null, a, l, u);
      }
      function S(t, e, n, o, s, l, u, c, h, d, p) {
        void 0 === l && (l = 1),
          void 0 === h && (h = 0),
          void 0 === d && (d = 0),
          void 0 === p && (p = 0),
          y(u);
        var f = [];
        r(n, function (t, e, n, r) {
          f.push(t, e, n, r);
        }),
          (f = new Float32Array(f)),
          a(u, function (n) {
            var r = n.gl,
              a = n.isWebGL2,
              u = n.getExtension,
              v = n.withProgram,
              g = n.withTexture,
              _ = n.withTextureFramebuffer,
              b = n.handleContextLoss;
            if (
              (g("rawDistances", function (n, g) {
                (t === n._lastWidth && e === n._lastHeight) ||
                  r.texImage2D(
                    r.TEXTURE_2D,
                    0,
                    r.RGBA,
                    (n._lastWidth = t),
                    (n._lastHeight = e),
                    0,
                    r.RGBA,
                    r.UNSIGNED_BYTE,
                    null,
                  ),
                  v(
                    "main",
                    "precision highp float;uniform vec4 uGlyphBounds;attribute vec2 aUV;attribute vec4 aLineSegment;varying vec4 vLineSegment;varying vec2 vGlyphXY;void main(){vLineSegment=aLineSegment;vGlyphXY=mix(uGlyphBounds.xy,uGlyphBounds.zw,aUV);gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",
                    "precision highp float;uniform vec4 uGlyphBounds;uniform float uMaxDistance;uniform float uExponent;varying vec4 vLineSegment;varying vec2 vGlyphXY;float absDistToSegment(vec2 point,vec2 lineA,vec2 lineB){vec2 lineDir=lineB-lineA;float lenSq=dot(lineDir,lineDir);float t=lenSq==0.0 ? 0.0 : clamp(dot(point-lineA,lineDir)/lenSq,0.0,1.0);vec2 linePt=lineA+t*lineDir;return distance(point,linePt);}void main(){vec4 seg=vLineSegment;vec2 p=vGlyphXY;float dist=absDistToSegment(p,seg.xy,seg.zw);float val=pow(1.0-clamp(dist/uMaxDistance,0.0,1.0),uExponent)*0.5;bool crossing=(seg.y>p.y!=seg.w>p.y)&&(p.x<(seg.z-seg.x)*(p.y-seg.y)/(seg.w-seg.y)+seg.x);bool crossingUp=crossing&&vLineSegment.y<vLineSegment.w;gl_FragColor=vec4(crossingUp ? 1.0/255.0 : 0.0,crossing&&!crossingUp ? 1.0/255.0 : 0.0,0.0,val);}",
                    function (i) {
                      var c = i.setAttribute,
                        h = i.setUniform,
                        d = !a && u("ANGLE_instanced_arrays"),
                        p = !a && u("EXT_blend_minmax");
                      c("aUV", 2, r.STATIC_DRAW, 0, m),
                        c("aLineSegment", 4, r.DYNAMIC_DRAW, 1, f),
                        h.apply(void 0, ["4f", "uGlyphBounds"].concat(o)),
                        h("1f", "uMaxDistance", s),
                        h("1f", "uExponent", l),
                        _(n, g, function (n) {
                          r.enable(r.BLEND),
                            r.colorMask(!0, !0, !0, !0),
                            r.viewport(0, 0, t, e),
                            r.scissor(0, 0, t, e),
                            r.blendFunc(r.ONE, r.ONE),
                            r.blendEquationSeparate(r.FUNC_ADD, a ? r.MAX : p.MAX_EXT),
                            r.clear(r.COLOR_BUFFER_BIT),
                            a
                              ? r.drawArraysInstanced(r.TRIANGLES, 0, 3, f.length / 4)
                              : d.drawArraysInstancedANGLE(r.TRIANGLES, 0, 3, f.length / 4);
                        });
                    },
                  ),
                  v(
                    "post",
                    i,
                    "precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){vec4 color=texture2D(tex,vUV);bool inside=color.r!=color.g;float val=inside ? 1.0-color.a : color.a;gl_FragColor=vec4(val);}",
                    function (n) {
                      n.setAttribute("aUV", 2, r.STATIC_DRAW, 0, m),
                        n.setUniform("1i", "tex", g),
                        r.bindFramebuffer(r.FRAMEBUFFER, c),
                        r.disable(r.BLEND),
                        r.colorMask(0 === p, 1 === p, 2 === p, 3 === p),
                        r.viewport(h, d, t, e),
                        r.scissor(h, d, t, e),
                        r.drawArrays(r.TRIANGLES, 0, 3);
                    },
                  );
              }),
              r.isContextLost())
            )
              throw (b(), new Error("webgl context lost"));
          });
      }
      function M(t) {
        var e = t && t !== v ? t.canvas || t : _,
          n = b.get(e);
        if (void 0 === n) {
          g = !0;
          var r = null;
          try {
            var i = [97, 106, 97, 61, 99, 137, 118, 80, 80, 118, 137, 99, 61, 97, 106, 97],
              o = x(4, 4, "M8,8L16,8L24,24L16,24Z", [0, 0, 32, 32], 24, 1, t);
            (n =
              o &&
              i.length === o.length &&
              o.every(function (t, e) {
                return t === i[e];
              })) || ((r = "bad trial run results"), console.info(i, o));
          } catch (t) {
            (n = !1), (r = t.message);
          }
          r && console.warn("WebGL SDF generation not supported:", r), (g = !1), b.set(e, n);
        }
        return n;
      }
      var T = Object.freeze({
        __proto__: null,
        generate: x,
        generateIntoCanvas: w,
        generateIntoFramebuffer: S,
        isSupported: M,
      });
      return (
        (t.forEachPathCommand = n),
        (t.generate = function (t, e, n, r, i, o) {
          void 0 === i && (i = Math.max(r[2] - r[0], r[3] - r[1]) / 2), void 0 === o && (o = 1);
          try {
            return x.apply(T, arguments);
          } catch (t) {
            return (
              console.info("WebGL SDF generation failed, falling back to JS", t),
              c.apply(f, arguments)
            );
          }
        }),
        (t.generateIntoCanvas = function (t, e, n, r, i, o, s, a, l, u) {
          void 0 === i && (i = Math.max(r[2] - r[0], r[3] - r[1]) / 2),
            void 0 === o && (o = 1),
            void 0 === a && (a = 0),
            void 0 === l && (l = 0),
            void 0 === u && (u = 0);
          try {
            return w.apply(T, arguments);
          } catch (t) {
            return (
              console.info("WebGL SDF generation failed, falling back to JS", t),
              h.apply(f, arguments)
            );
          }
        }),
        (t.javascript = f),
        (t.pathToLineSegments = r),
        (t.webgl = T),
        (t.webglUtils = u),
        Object.defineProperty(t, "__esModule", { value: !0 }),
        t
      );
    })({});
    return t;
  }
  var y = function () {
    return (function (t) {
      var e = {
          R: "13k,1a,2,3,3,2+1j,ch+16,a+1,5+2,2+n,5,a,4,6+16,4+3,h+1b,4mo,179q,2+9,2+11,2i9+7y,2+68,4,3+4,5+13,4+3,2+4k,3+29,8+cf,1t+7z,w+17,3+3m,1t+3z,16o1+5r,8+30,8+mc,29+1r,29+4v,75+73",
          EN: "1c+9,3d+1,6,187+9,513,4+5,7+9,sf+j,175h+9,qw+q,161f+1d,4xt+a,25i+9",
          ES: "17,2,6dp+1,f+1,av,16vr,mx+1,4o,2",
          ET: "z+2,3h+3,b+1,ym,3e+1,2o,p4+1,8,6u,7c,g6,1wc,1n9+4,30+1b,2n,6d,qhx+1,h0m,a+1,49+2,63+1,4+1,6bb+3,12jj",
          AN: "16o+5,2j+9,2+1,35,ed,1ff2+9,87+u",
          CS: "18,2+1,b,2u,12k,55v,l,17v0,2,3,53,2+1,b",
          B: "a,3,f+2,2v,690",
          S: "9,2,k",
          WS: "c,k,4f4,1vk+a,u,1j,335",
          ON: "x+1,4+4,h+5,r+5,r+3,z,5+3,2+1,2+1,5,2+2,3+4,o,w,ci+1,8+d,3+d,6+8,2+g,39+1,9,6+1,2,33,b8,3+1,3c+1,7+1,5r,b,7h+3,sa+5,2,3i+6,jg+3,ur+9,2v,ij+1,9g+9,7+a,8m,4+1,49+x,14u,2+2,c+2,e+2,e+2,e+1,i+n,e+e,2+p,u+2,e+2,36+1,2+3,2+1,b,2+2,6+5,2,2,2,h+1,5+4,6+3,3+f,16+2,5+3l,3+81,1y+p,2+40,q+a,m+13,2r+ch,2+9e,75+hf,3+v,2+2w,6e+5,f+6,75+2a,1a+p,2+2g,d+5x,r+b,6+3,4+o,g,6+1,6+2,2k+1,4,2j,5h+z,1m+1,1e+f,t+2,1f+e,d+3,4o+3,2s+1,w,535+1r,h3l+1i,93+2,2s,b+1,3l+x,2v,4g+3,21+3,kz+1,g5v+1,5a,j+9,n+v,2,3,2+8,2+1,3+2,2,3,46+1,4+4,h+5,r+5,r+a,3h+2,4+6,b+4,78,1r+24,4+c,4,1hb,ey+6,103+j,16j+c,1ux+7,5+g,fsh,jdq+1t,4,57+2e,p1,1m,1m,1m,1m,4kt+1,7j+17,5+2r,d+e,3+e,2+e,2+10,m+4,w,1n+5,1q,4z+5,4b+rb,9+c,4+c,4+37,d+2g,8+b,l+b,5+1j,9+9,7+13,9+t,3+1,27+3c,2+29,2+3q,d+d,3+4,4+2,6+6,a+o,8+6,a+2,e+6,16+42,2+1i",
          BN: "0+8,6+d,2s+5,2+p,e,4m9,1kt+2,2b+5,5+5,17q9+v,7k,6p+8,6+1,119d+3,440+7,96s+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+75,6p+2rz,1ben+1,1ekf+1,1ekf+1",
          NSM: "lc+33,7o+6,7c+18,2,2+1,2+1,2,21+a,1d+k,h,2u+6,3+5,3+1,2+3,10,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,g+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+g,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,k1+w,2db+2,3y,2p+v,ff+3,30+1,n9x+3,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,r2,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+5,3+1,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2d+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,f0c+4,1o+6,t5,1s+3,2a,f5l+1,43t+2,i+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,gzhy+6n",
          AL: "16w,3,2,e+1b,z+2,2+2s,g+1,8+1,b+m,2+t,s+2i,c+e,4h+f,1d+1e,1bwe+dp,3+3z,x+c,2+1,35+3y,2rm+z,5+7,b+5,dt+l,c+u,17nl+27,1t+27,4x+6n,3+d",
          LRO: "6ct",
          RLO: "6cu",
          LRE: "6cq",
          RLE: "6cr",
          PDF: "6cs",
          LRI: "6ee",
          RLI: "6ef",
          FSI: "6eg",
          PDI: "6eh",
        },
        n = {},
        r = {};
      (n.L = 1),
        (r[1] = "L"),
        Object.keys(e).forEach(function (t, e) {
          (n[t] = 1 << (e + 1)), (r[n[t]] = t);
        }),
        Object.freeze(n);
      var i = n.LRI | n.RLI | n.FSI,
        o = n.L | n.R | n.AL,
        s = n.B | n.S | n.WS | n.ON | n.FSI | n.LRI | n.RLI | n.PDI,
        a = n.BN | n.RLE | n.LRE | n.RLO | n.LRO | n.PDF,
        l = n.S | n.WS | n.B | i | n.PDI | a,
        u = null;
      function c(t) {
        return (
          (function () {
            if (!u) {
              u = new Map();
              var t = function (t) {
                if (e.hasOwnProperty(t)) {
                  var r = 0;
                  e[t].split(",").forEach(function (e) {
                    var i = e.split("+"),
                      o = i[0],
                      s = i[1];
                    (o = parseInt(o, 36)), (s = s ? parseInt(s, 36) : 0), u.set((r += o), n[t]);
                    for (var a = 0; a < s; a++) u.set(++r, n[t]);
                  });
                }
              };
              for (var r in e) t(r);
            }
          })(),
          u.get(t.codePointAt(0)) || n.L
        );
      }
      var h,
        d,
        p,
        f =
          "14>1,1e>2,u>2,2wt>1,1>1,1ge>1,1wp>1,1j>1,f>1,hm>1,1>1,u>1,u6>1,1>1,+5,28>1,w>1,1>1,+3,b8>1,1>1,+3,1>3,-1>-1,3>1,1>1,+2,1s>1,1>1,x>1,th>1,1>1,+2,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,4q>1,1e>2,u>2,2>1,+1",
        m =
          "6f1>-6dx,6dy>-6dx,6ec>-6ed,6ee>-6ed,6ww>2jj,-2ji>2jj,14r4>-1e7l,1e7m>-1e7l,1e7m>-1e5c,1e5d>-1e5b,1e5c>-14qx,14qy>-14qx,14vn>-1ecg,1ech>-1ecg,1edu>-1ecg,1eci>-1ecg,1eda>-1ecg,1eci>-1ecg,1eci>-168q,168r>-168q,168s>-14ye,14yf>-14ye";
      function v(t, e) {
        var n,
          r = 0,
          i = new Map(),
          o = e && new Map();
        return (
          t.split(",").forEach(function t(s) {
            if (-1 !== s.indexOf("+")) for (var a = +s; a--; ) t(n);
            else {
              n = s;
              var l = s.split(">"),
                u = l[0],
                c = l[1];
              (u = String.fromCodePoint((r += parseInt(u, 36)))),
                (c = String.fromCodePoint((r += parseInt(c, 36)))),
                i.set(u, c),
                e && o.set(c, u);
            }
          }),
          { map: i, reverseMap: o }
        );
      }
      function g() {
        if (!h) {
          var t = v(f, !0),
            e = t.map,
            n = t.reverseMap;
          (h = e), (d = n), (p = v(m, !1).map);
        }
      }
      function _(t) {
        return g(), h.get(t) || null;
      }
      function b(t) {
        return g(), d.get(t) || null;
      }
      function y(t) {
        return g(), p.get(t) || null;
      }
      var x = n.L,
        w = n.R,
        S = n.EN,
        M = n.ES,
        T = n.ET,
        E = n.AN,
        A = n.CS,
        C = n.B,
        P = n.S,
        R = n.ON,
        L = n.BN,
        k = n.NSM,
        O = n.AL,
        D = n.LRO,
        I = n.RLO,
        U = n.LRE,
        F = n.RLE,
        N = n.PDF,
        B = n.LRI,
        V = n.RLI,
        z = n.FSI,
        G = n.PDI;
      var H;
      function j(t) {
        return (
          (function () {
            if (!H) {
              var t = v(
                  "14>1,j>2,t>2,u>2,1a>g,2v3>1,1>1,1ge>1,1wd>1,b>1,1j>1,f>1,ai>3,-2>3,+1,8>1k0,-1jq>1y7,-1y6>1hf,-1he>1h6,-1h5>1ha,-1h8>1qi,-1pu>1,6>3u,-3s>7,6>1,1>1,f>1,1>1,+2,3>1,1>1,+13,4>1,1>1,6>1eo,-1ee>1,3>1mg,-1me>1mk,-1mj>1mi,-1mg>1mi,-1md>1,1>1,+2,1>10k,-103>1,1>1,4>1,5>1,1>1,+10,3>1,1>8,-7>8,+1,-6>7,+1,a>1,1>1,u>1,u6>1,1>1,+5,26>1,1>1,2>1,2>2,8>1,7>1,4>1,1>1,+5,b8>1,1>1,+3,1>3,-2>1,2>1,1>1,+2,c>1,3>1,1>1,+2,h>1,3>1,a>1,1>1,2>1,3>1,1>1,d>1,f>1,3>1,1a>1,1>1,6>1,7>1,13>1,k>1,1>1,+19,4>1,1>1,+2,2>1,1>1,+18,m>1,a>1,1>1,lk>1,1>1,4>1,2>1,f>1,3>1,1>1,+3,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,6>1,4j>1,j>2,t>2,u>2,2>1,+1",
                  !0,
                ),
                e = t.map;
              t.reverseMap.forEach(function (t, n) {
                e.set(n, t);
              }),
                (H = e);
            }
          })(),
          H.get(t) || null
        );
      }
      function W(t, e, n, r) {
        var i = t.length;
        (n = Math.max(0, null == n ? 0 : +n)), (r = Math.min(i - 1, null == r ? i - 1 : +r));
        var o = [];
        return (
          e.paragraphs.forEach(function (i) {
            var s = Math.max(n, i.start),
              a = Math.min(r, i.end);
            if (s < a) {
              for (var u = e.levels.slice(s, a + 1), h = a; h >= s && c(t[h]) & l; h--)
                u[h] = i.level;
              for (var d = i.level, p = 1 / 0, f = 0; f < u.length; f++) {
                var m = u[f];
                m > d && (d = m), m < p && (p = 1 | m);
              }
              for (var v = d; v >= p; v--)
                for (var g = 0; g < u.length; g++)
                  if (u[g] >= v) {
                    for (var _ = g; g + 1 < u.length && u[g + 1] >= v; ) g++;
                    g > _ && o.push([_ + n, g + n]);
                  }
            }
          }),
          o
        );
      }
      function K(t, e, n, r) {
        for (var i = W(t, e, n, r), o = [], s = 0; s < t.length; s++) o[s] = s;
        return (
          i.forEach(function (t) {
            for (var e = t[0], n = t[1], r = o.slice(e, n + 1), i = r.length; i--; )
              o[n - i] = r[i];
          }),
          o
        );
      }
      return (
        (t.closingToOpeningBracket = b),
        (t.getBidiCharType = c),
        (t.getBidiCharTypeName = function (t) {
          return r[c(t)];
        }),
        (t.getCanonicalBracket = y),
        (t.getEmbeddingLevels = function (t, e) {
          for (var n = new Uint32Array(t.length), r = 0; r < t.length; r++) n[r] = c(t[r]);
          var u = new Map();
          function h(t, e) {
            var r = n[t];
            (n[t] = e),
              u.set(r, u.get(r) - 1),
              r & s && u.set(s, u.get(s) - 1),
              u.set(e, (u.get(e) || 0) + 1),
              e & s && u.set(s, (u.get(s) || 0) + 1);
          }
          for (
            var d = new Uint8Array(t.length), p = new Map(), f = [], m = null, v = 0;
            v < t.length;
            v++
          )
            m ||
              f.push(
                (m = {
                  start: v,
                  end: t.length - 1,
                  level: "rtl" === e ? 1 : "ltr" === e ? 0 : ze(v, !1),
                }),
              ),
              n[v] & C && ((m.end = v), (m = null));
          for (
            var g = F | U | I | D | i | G | N | C,
              H = function (t) {
                return t + (1 & t ? 1 : 2);
              },
              j = function (t) {
                return t + (1 & t ? 2 : 1);
              },
              W = 0;
            W < f.length;
            W++
          ) {
            var K = [{ _level: (m = f[W]).level, _override: 0, _isolate: 0 }],
              q = void 0,
              X = 0,
              Y = 0,
              $ = 0;
            u.clear();
            for (var Z = m.start; Z <= m.end; Z++) {
              var J = n[Z];
              if (
                ((q = K[K.length - 1]),
                u.set(J, (u.get(J) || 0) + 1),
                J & s && u.set(s, (u.get(s) || 0) + 1),
                J & g)
              )
                if (J & (F | U)) {
                  d[Z] = q._level;
                  var Q = (J === F ? j : H)(q._level);
                  Q <= 125 && !X && !Y
                    ? K.push({ _level: Q, _override: 0, _isolate: 0 })
                    : X || Y++;
                } else if (J & (I | D)) {
                  d[Z] = q._level;
                  var tt = (J === I ? j : H)(q._level);
                  tt <= 125 && !X && !Y
                    ? K.push({ _level: tt, _override: J & I ? w : x, _isolate: 0 })
                    : X || Y++;
                } else if (J & i) {
                  J & z && (J = 1 === ze(Z + 1, !0) ? V : B),
                    (d[Z] = q._level),
                    q._override && h(Z, q._override);
                  var et = (J === V ? j : H)(q._level);
                  et <= 125 && 0 === X && 0 === Y
                    ? ($++, K.push({ _level: et, _override: 0, _isolate: 1, _isolInitIndex: Z }))
                    : X++;
                } else if (J & G) {
                  if (X > 0) X--;
                  else if ($ > 0) {
                    for (Y = 0; !K[K.length - 1]._isolate; ) K.pop();
                    var nt = K[K.length - 1]._isolInitIndex;
                    null != nt && (p.set(nt, Z), p.set(Z, nt)), K.pop(), $--;
                  }
                  (q = K[K.length - 1]), (d[Z] = q._level), q._override && h(Z, q._override);
                } else
                  J & N
                    ? (0 === X &&
                        (Y > 0
                          ? Y--
                          : !q._isolate && K.length > 1 && (K.pop(), (q = K[K.length - 1]))),
                      (d[Z] = q._level))
                    : J & C && (d[Z] = m.level);
              else (d[Z] = q._level), q._override && J !== L && h(Z, q._override);
            }
            for (var rt = [], it = null, ot = m.start; ot <= m.end; ot++) {
              var st = n[ot];
              if (!(st & a)) {
                var at = d[ot],
                  lt = st & i,
                  ut = st === G;
                it && at === it._level
                  ? ((it._end = ot), (it._endsWithIsolInit = lt))
                  : rt.push(
                      (it = {
                        _start: ot,
                        _end: ot,
                        _level: at,
                        _startsWithPDI: ut,
                        _endsWithIsolInit: lt,
                      }),
                    );
              }
            }
            for (var ct = [], ht = 0; ht < rt.length; ht++) {
              var dt = rt[ht];
              if (!dt._startsWithPDI || (dt._startsWithPDI && !p.has(dt._start))) {
                for (
                  var pt = [(it = dt)], ft = void 0;
                  it && it._endsWithIsolInit && null != (ft = p.get(it._end));

                )
                  for (var mt = ht + 1; mt < rt.length; mt++)
                    if (rt[mt]._start === ft) {
                      pt.push((it = rt[mt]));
                      break;
                    }
                for (var vt = [], gt = 0; gt < pt.length; gt++)
                  for (var _t = pt[gt], bt = _t._start; bt <= _t._end; bt++) vt.push(bt);
                for (var yt = d[vt[0]], xt = m.level, wt = vt[0] - 1; wt >= 0; wt--)
                  if (!(n[wt] & a)) {
                    xt = d[wt];
                    break;
                  }
                var St = vt[vt.length - 1],
                  Mt = d[St],
                  Tt = m.level;
                if (!(n[St] & i))
                  for (var Et = St + 1; Et <= m.end; Et++)
                    if (!(n[Et] & a)) {
                      Tt = d[Et];
                      break;
                    }
                ct.push({
                  _seqIndices: vt,
                  _sosType: Math.max(xt, yt) % 2 ? w : x,
                  _eosType: Math.max(Tt, Mt) % 2 ? w : x,
                });
              }
            }
            for (var At = 0; At < ct.length; At++) {
              var Ct = ct[At],
                Pt = Ct._seqIndices,
                Rt = Ct._sosType,
                Lt = Ct._eosType;
              if (u.get(k))
                for (var kt = 0; kt < Pt.length; kt++) {
                  var Ot = Pt[kt];
                  if (n[Ot] & k) {
                    for (var Dt = Rt, It = kt - 1; It >= 0; It--)
                      if (!(n[Pt[It]] & a)) {
                        Dt = n[Pt[It]];
                        break;
                      }
                    h(Ot, Dt & (i | G) ? R : Dt);
                  }
                }
              if (u.get(S))
                for (var Ut = 0; Ut < Pt.length; Ut++) {
                  var Ft = Pt[Ut];
                  if (n[Ft] & S)
                    for (var Nt = Ut - 1; Nt >= -1; Nt--) {
                      var Bt = -1 === Nt ? Rt : n[Pt[Nt]];
                      if (Bt & o) {
                        Bt === O && h(Ft, E);
                        break;
                      }
                    }
                }
              if (u.get(O))
                for (var Vt = 0; Vt < Pt.length; Vt++) {
                  var zt = Pt[Vt];
                  n[zt] & O && h(zt, w);
                }
              if (u.get(M) || u.get(A))
                for (var Gt = 1; Gt < Pt.length - 1; Gt++) {
                  var Ht = Pt[Gt];
                  if (n[Ht] & (M | A)) {
                    for (var jt = 0, Wt = 0, Kt = Gt - 1; Kt >= 0 && (jt = n[Pt[Kt]]) & a; Kt--);
                    for (var qt = Gt + 1; qt < Pt.length && (Wt = n[Pt[qt]]) & a; qt++);
                    jt === Wt && (n[Ht] === M ? jt === S : jt & (S | E)) && h(Ht, jt);
                  }
                }
              if (u.get(S))
                for (var Xt = 0; Xt < Pt.length; Xt++) {
                  var Yt = Pt[Xt];
                  if (n[Yt] & S) {
                    for (var $t = Xt - 1; $t >= 0 && n[Pt[$t]] & (T | a); $t--) h(Pt[$t], S);
                    for (var Zt = Xt + 1; Zt < Pt.length && n[Pt[Zt]] & (T | a); Zt++) h(Pt[Zt], S);
                  }
                }
              if (u.get(T) || u.get(M) || u.get(A))
                for (var Jt = 0; Jt < Pt.length; Jt++) {
                  var Qt = Pt[Jt];
                  if (n[Qt] & (T | M | A)) {
                    h(Qt, R);
                    for (var te = Jt - 1; te >= 0 && n[Pt[te]] & a; te--) h(Pt[te], R);
                    for (var ee = Jt + 1; ee < Pt.length && n[Pt[ee]] & a; ee++) h(Pt[ee], R);
                  }
                }
              if (u.get(S))
                for (var ne = 0, re = Rt; ne < Pt.length; ne++) {
                  var ie = Pt[ne],
                    oe = n[ie];
                  oe & S ? re === x && h(ie, x) : oe & o && (re = oe);
                }
              if (u.get(s)) {
                for (
                  var se = w | S | E, ae = se | x, le = [], ue = [], ce = 0;
                  ce < Pt.length;
                  ce++
                )
                  if (n[Pt[ce]] & s) {
                    var he = t[Pt[ce]],
                      de = void 0;
                    if (null !== _(he)) {
                      if (!(ue.length < 63)) break;
                      ue.push({ char: he, seqIndex: ce });
                    } else if (null !== (de = b(he)))
                      for (var pe = ue.length - 1; pe >= 0; pe--) {
                        var fe = ue[pe].char;
                        if (fe === de || fe === b(y(he)) || _(y(fe)) === he) {
                          le.push([ue[pe].seqIndex, ce]), (ue.length = pe);
                          break;
                        }
                      }
                  }
                le.sort(function (t, e) {
                  return t[0] - e[0];
                });
                for (var me = 0; me < le.length; me++) {
                  for (
                    var ve = le[me], ge = ve[0], _e = ve[1], be = !1, ye = 0, xe = ge + 1;
                    xe < _e;
                    xe++
                  ) {
                    var we = Pt[xe];
                    if (n[we] & ae) {
                      be = !0;
                      var Se = n[we] & se ? w : x;
                      if (Se === He(we)) {
                        ye = Se;
                        break;
                      }
                    }
                  }
                  if (be && !ye) {
                    ye = Rt;
                    for (var Me = ge - 1; Me >= 0; Me--) {
                      var Te = Pt[Me];
                      if (n[Te] & ae) {
                        var Ee = n[Te] & se ? w : x;
                        ye = Ee !== He(Te) ? Ee : He(Te);
                        break;
                      }
                    }
                  }
                  if (ye) {
                    if (((n[Pt[ge]] = n[Pt[_e]] = ye), ye !== He(Pt[ge])))
                      for (var Ae = ge + 1; Ae < Pt.length; Ae++)
                        if (!(n[Pt[Ae]] & a)) {
                          c(t[Pt[Ae]]) & k && (n[Pt[Ae]] = ye);
                          break;
                        }
                    if (ye !== He(Pt[_e]))
                      for (var Ce = _e + 1; Ce < Pt.length; Ce++)
                        if (!(n[Pt[Ce]] & a)) {
                          c(t[Pt[Ce]]) & k && (n[Pt[Ce]] = ye);
                          break;
                        }
                  }
                }
                for (var Pe = 0; Pe < Pt.length; Pe++)
                  if (n[Pt[Pe]] & s) {
                    for (var Re = Pe, Le = Pe, ke = Rt, Oe = Pe - 1; Oe >= 0; Oe--) {
                      if (!(n[Pt[Oe]] & a)) {
                        ke = n[Pt[Oe]] & se ? w : x;
                        break;
                      }
                      Re = Oe;
                    }
                    for (var De = Lt, Ie = Pe + 1; Ie < Pt.length; Ie++) {
                      if (!(n[Pt[Ie]] & (s | a))) {
                        De = n[Pt[Ie]] & se ? w : x;
                        break;
                      }
                      Le = Ie;
                    }
                    for (var Ue = Re; Ue <= Le; Ue++) n[Pt[Ue]] = ke === De ? ke : He(Pt[Ue]);
                    Pe = Le;
                  }
              }
            }
            for (var Fe = m.start; Fe <= m.end; Fe++) {
              var Ne = d[Fe],
                Be = n[Fe];
              if (
                (1 & Ne
                  ? Be & (x | S | E) && d[Fe]++
                  : Be & w
                    ? d[Fe]++
                    : Be & (E | S) && (d[Fe] += 2),
                Be & a && (d[Fe] = 0 === Fe ? m.level : d[Fe - 1]),
                Fe === m.end || c(t[Fe]) & (P | C))
              )
                for (var Ve = Fe; Ve >= 0 && c(t[Ve]) & l; Ve--) d[Ve] = m.level;
            }
          }
          return { levels: d, paragraphs: f };
          function ze(e, r) {
            for (var o = e; o < t.length; o++) {
              var s = n[o];
              if (s & (w | O)) return 1;
              if (s & (C | x) || (r && s === G)) return 0;
              if (s & i) {
                var a = Ge(o);
                o = -1 === a ? t.length : a;
              }
            }
            return 0;
          }
          function Ge(e) {
            for (var r = 1, o = e + 1; o < t.length; o++) {
              var s = n[o];
              if (s & C) break;
              if (s & G) {
                if (0 == --r) return o;
              } else s & i && r++;
            }
            return -1;
          }
          function He(t) {
            return 1 & d[t] ? w : x;
          }
        }),
        (t.getMirroredCharacter = j),
        (t.getMirroredCharactersMap = function (t, e, n, r) {
          var i = t.length;
          (n = Math.max(0, null == n ? 0 : +n)), (r = Math.min(i - 1, null == r ? i - 1 : +r));
          for (var o = new Map(), s = n; s <= r; s++)
            if (1 & e[s]) {
              var a = j(t[s]);
              null !== a && o.set(s, a);
            }
          return o;
        }),
        (t.getReorderSegments = W),
        (t.getReorderedIndices = K),
        (t.getReorderedString = function (t, e, n, r) {
          var i = K(t, e, n, r),
            o = [].concat(t);
          return (
            i.forEach(function (n, r) {
              o[r] = (1 & e.levels[n] ? j(t[n]) : null) || t[n];
            }),
            o.join("")
          );
        }),
        (t.openingToClosingBracket = _),
        Object.defineProperty(t, "__esModule", { value: !0 }),
        t
      );
    })({});
  };
  const x = /\bvoid\s+main\s*\(\s*\)\s*{/g;
  function w(t) {
    return t.replace(/^[ \t]*#include +<([\w\d./]+)>/gm, function (t, e) {
      let n = r.WdD[e];
      return n ? w(n) : t;
    });
  }
  const S = [];
  for (let t = 0; t < 256; t++) S[t] = (t < 16 ? "0" : "") + t.toString(16);
  const M =
      Object.assign ||
      function () {
        let t = arguments[0];
        for (let e = 1, n = arguments.length; e < n; e++) {
          let n = arguments[e];
          if (n) for (let e in n) n.hasOwnProperty(e) && (t[e] = n[e]);
        }
        return t;
      },
    T = Date.now(),
    E = new WeakMap(),
    A = new Map();
  let C = 1e10;
  function P(t, e) {
    const n = (function (t) {
      const e = JSON.stringify(t, L);
      let n = O.get(e);
      null == n && O.set(e, (n = ++k));
      return n;
    })(e);
    let i = E.get(t);
    if ((i || E.set(t, (i = Object.create(null))), i[n])) return new i[n]();
    const o = `_onBeforeCompile${n}`,
      s = function (r) {
        t.onBeforeCompile.call(this, r);
        const i = this.customProgramCacheKey() + "|" + r.vertexShader + "|" + r.fragmentShader;
        let s = A[i];
        if (!s) {
          const t = (function ({ vertexShader: t, fragmentShader: e }, n, r) {
            let {
              vertexDefs: i,
              vertexMainIntro: o,
              vertexMainOutro: s,
              vertexTransform: a,
              fragmentDefs: l,
              fragmentMainIntro: u,
              fragmentMainOutro: c,
              fragmentColorTransform: h,
              customRewriter: d,
              timeUniform: p,
            } = n;
            (i = i || ""),
              (o = o || ""),
              (s = s || ""),
              (l = l || ""),
              (u = u || ""),
              (c = c || ""),
              (a || d) && (t = w(t));
            (h || d) &&
              (e = w(
                (e = e.replace(
                  /^[ \t]*#include <((?:tonemapping|encodings|fog|premultiplied_alpha|dithering)_fragment)>/gm,
                  "\n//!BEGIN_POST_CHUNK $1\n$&\n//!END_POST_CHUNK\n",
                )),
              ));
            if (d) {
              let n = d({ vertexShader: t, fragmentShader: e });
              (t = n.vertexShader), (e = n.fragmentShader);
            }
            if (h) {
              let t = [];
              (e = e.replace(
                /^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,
                (e) => (t.push(e), ""),
              )),
                (c = `${h}\n${t.join("\n")}\n${c}`);
            }
            if (p) {
              const t = `\nuniform float ${p};\n`;
              (i = t + i), (l = t + l);
            }
            a &&
              ((i = `${i}\nvoid troikaVertexTransform${r}(inout vec3 position, inout vec3 normal, inout vec2 uv) {\n  ${a}\n}\n`),
              (o = `\ntroika_position_${r} = vec3(position);\ntroika_normal_${r} = vec3(normal);\ntroika_uv_${r} = vec2(uv);\ntroikaVertexTransform${r}(troika_position_${r}, troika_normal_${r}, troika_uv_${r});\n${o}\n`),
              (t =
                (t = `vec3 troika_position_${r};\nvec3 troika_normal_${r};\nvec2 troika_uv_${r};\n${t}\n`).replace(
                  /\b(position|normal|uv)\b/g,
                  (t, e, n, i) =>
                    /\battribute\s+vec[23]\s+$/.test(i.substr(0, n)) ? e : `troika_${e}_${r}`,
                )));
            return (
              (t = R(t, r, i, o, s)), (e = R(e, r, l, u, c)), { vertexShader: t, fragmentShader: e }
            );
          })(r, e, n);
          s = A[i] = t;
        }
        (r.vertexShader = s.vertexShader),
          (r.fragmentShader = s.fragmentShader),
          M(r.uniforms, this.uniforms),
          e.timeUniform &&
            (r.uniforms[e.timeUniform] = {
              get value() {
                return Date.now() - T;
              },
            }),
          this[o] && this[o](r);
      },
      a = function () {
        return l(e.chained ? t : t.clone());
      },
      l = function (r) {
        const i = Object.create(r, u);
        return (
          Object.defineProperty(i, "baseMaterial", { value: t }),
          Object.defineProperty(i, "id", { value: C++ }),
          (i.uuid = (function () {
            const t = (4294967295 * Math.random()) | 0,
              e = (4294967295 * Math.random()) | 0,
              n = (4294967295 * Math.random()) | 0,
              r = (4294967295 * Math.random()) | 0;
            return (
              S[255 & t] +
              S[(t >> 8) & 255] +
              S[(t >> 16) & 255] +
              S[(t >> 24) & 255] +
              "-" +
              S[255 & e] +
              S[(e >> 8) & 255] +
              "-" +
              S[((e >> 16) & 15) | 64] +
              S[(e >> 24) & 255] +
              "-" +
              S[(63 & n) | 128] +
              S[(n >> 8) & 255] +
              "-" +
              S[(n >> 16) & 255] +
              S[(n >> 24) & 255] +
              S[255 & r] +
              S[(r >> 8) & 255] +
              S[(r >> 16) & 255] +
              S[(r >> 24) & 255]
            ).toUpperCase();
          })()),
          (i.uniforms = M({}, r.uniforms, e.uniforms)),
          (i.defines = M({}, r.defines, e.defines)),
          (i.defines[`TROIKA_DERIVED_MATERIAL_${n}`] = ""),
          (i.extensions = M({}, r.extensions, e.extensions)),
          (i._listeners = void 0),
          i
        );
      },
      u = {
        constructor: { value: a },
        isDerivedMaterial: { value: !0 },
        customProgramCacheKey: {
          writable: !0,
          configurable: !0,
          value: function () {
            return t.customProgramCacheKey() + "|" + n;
          },
        },
        onBeforeCompile: {
          get() {
            return s;
          },
          set(t) {
            this[o] = t;
          },
        },
        copy: {
          writable: !0,
          configurable: !0,
          value: function (e) {
            return (
              t.copy.call(this, e),
              t.isShaderMaterial ||
                t.isDerivedMaterial ||
                (M(this.extensions, e.extensions),
                M(this.defines, e.defines),
                M(this.uniforms, r.rDY.clone(e.uniforms))),
              this
            );
          },
        },
        clone: {
          writable: !0,
          configurable: !0,
          value: function () {
            const e = new t.constructor();
            return l(e).copy(this);
          },
        },
        getDepthMaterial: {
          writable: !0,
          configurable: !0,
          value: function () {
            let n = this._depthMaterial;
            return (
              n ||
                ((n = this._depthMaterial =
                  P(
                    t.isDerivedMaterial ? t.getDepthMaterial() : new r.lRF({ depthPacking: r.mSO }),
                    e,
                  )),
                (n.defines.IS_DEPTH_MATERIAL = ""),
                (n.uniforms = this.uniforms)),
              n
            );
          },
        },
        getDistanceMaterial: {
          writable: !0,
          configurable: !0,
          value: function () {
            let n = this._distanceMaterial;
            return (
              n ||
                ((n = this._distanceMaterial =
                  P(t.isDerivedMaterial ? t.getDistanceMaterial() : new r.Lun(), e)),
                (n.defines.IS_DISTANCE_MATERIAL = ""),
                (n.uniforms = this.uniforms)),
              n
            );
          },
        },
        dispose: {
          writable: !0,
          configurable: !0,
          value() {
            const { _depthMaterial: e, _distanceMaterial: n } = this;
            e && e.dispose(), n && n.dispose(), t.dispose.call(this);
          },
        },
      };
    return (i[n] = a), new a();
  }
  function R(t, e, n, r, i) {
    return (
      (r || i || n) &&
        ((t = t.replace(x, `\n${n}\nvoid troikaOrigMain${e}() {`)),
        (t += `\nvoid main() {\n  ${r}\n  troikaOrigMain${e}();\n  ${i}\n}`)),
      t
    );
  }
  function L(t, e) {
    return "uniforms" === t ? void 0 : "function" == typeof e ? e.toString() : e;
  }
  let k = 0;
  const O = new Map();
  r.ehD;
  const D = () => (self.performance || Date).now(),
    I = b();
  let U;
  const F = (function () {
      const t = [];
      let e = 0;
      function n() {
        const r = D();
        for (; t.length && D() - r < 5; ) t.shift()();
        e = t.length ? setTimeout(n, 0) : 0;
      }
      return (...r) => {
        const i = s();
        return (
          t.push(() => {
            const t = D();
            try {
              I.webgl.generateIntoCanvas(...r), i.resolve({ timing: D() - t });
            } catch (t) {
              i.reject(t);
            }
          }),
          e || (e = setTimeout(n, 0)),
          i
        );
      };
    })(),
    N = (function () {
      const t = {};
      let e = 0;
      return function (n, r, i, o, s, a, l, u, c, h) {
        const f = "TroikaTextSDFGenerator_JS_" + (e++ % 4);
        let v = t[f];
        return (
          v ||
            (v = t[f] =
              {
                workerModule: m({
                  name: f,
                  workerId: f,
                  dependencies: [b, D],
                  init(t, e) {
                    const n = t().javascript.generate;
                    return function (...t) {
                      const r = e();
                      return { textureData: n(...t), timing: e() - r };
                    };
                  },
                  getTransferables(t) {
                    return [t.textureData.buffer];
                  },
                }),
                requests: 0,
                idleTimer: null,
              }),
          v.requests++,
          clearTimeout(v.idleTimer),
          v.workerModule(n, r, i, o, s, a).then(({ textureData: t, timing: e }) => {
            const i = D(),
              o = new Uint8Array(4 * t.length);
            for (let e = 0; e < t.length; e++) o[4 * e + h] = t[e];
            return (
              I.webglUtils.renderImageData(l, o, u, c, n, r, 1 << (3 - h)),
              (e += D() - i),
              0 == --v.requests &&
                (v.idleTimer = setTimeout(() => {
                  !(function (t) {
                    p[t] &&
                      p[t].forEach(function (t) {
                        t();
                      }),
                      d[t] && (d[t].terminate(), delete d[t]);
                  })(f);
                }, 2e3)),
              { timing: e }
            );
          })
        );
      };
    })();
  const B = I.webglUtils.resizeWebGLCanvasWithoutClearing;
  const V = m({
      name: "Typr Font Parser",
      dependencies: [
        function () {
          return (
            "undefined" == typeof window && (self.window = self),
            (function (t) {
              var e = {
                parse: function (t) {
                  var n = e._bin,
                    r = new Uint8Array(t);
                  if ("ttcf" == n.readASCII(r, 0, 4)) {
                    var i = 4;
                    n.readUshort(r, i), (i += 2), n.readUshort(r, i), (i += 2);
                    var o = n.readUint(r, i);
                    i += 4;
                    for (var s = [], a = 0; a < o; a++) {
                      var l = n.readUint(r, i);
                      (i += 4), s.push(e._readFont(r, l));
                    }
                    return s;
                  }
                  return [e._readFont(r, 0)];
                },
                _readFont: function (t, n) {
                  var r = e._bin,
                    i = n;
                  r.readFixed(t, n), (n += 4);
                  var o = r.readUshort(t, n);
                  (n += 2),
                    r.readUshort(t, n),
                    (n += 2),
                    r.readUshort(t, n),
                    (n += 2),
                    r.readUshort(t, n),
                    (n += 2);
                  for (
                    var s = [
                        "cmap",
                        "head",
                        "hhea",
                        "maxp",
                        "hmtx",
                        "name",
                        "OS/2",
                        "post",
                        "loca",
                        "glyf",
                        "kern",
                        "CFF ",
                        "GPOS",
                        "GSUB",
                        "SVG ",
                      ],
                      a = { _data: t, _offset: i },
                      l = {},
                      u = 0;
                    u < o;
                    u++
                  ) {
                    var c = r.readASCII(t, n, 4);
                    (n += 4), r.readUint(t, n), (n += 4);
                    var h = r.readUint(t, n);
                    n += 4;
                    var d = r.readUint(t, n);
                    (n += 4), (l[c] = { offset: h, length: d });
                  }
                  for (u = 0; u < s.length; u++) {
                    var p = s[u];
                    l[p] && (a[p.trim()] = e[p.trim()].parse(t, l[p].offset, l[p].length, a));
                  }
                  return a;
                },
                _tabOffset: function (t, n, r) {
                  for (var i = e._bin, o = i.readUshort(t, r + 4), s = r + 12, a = 0; a < o; a++) {
                    var l = i.readASCII(t, s, 4);
                    (s += 4), i.readUint(t, s), (s += 4);
                    var u = i.readUint(t, s);
                    if (((s += 4), i.readUint(t, s), (s += 4), l == n)) return u;
                  }
                  return 0;
                },
              };
              (e._bin = {
                readFixed: function (t, e) {
                  return ((t[e] << 8) | t[e + 1]) + ((t[e + 2] << 8) | t[e + 3]) / 65540;
                },
                readF2dot14: function (t, n) {
                  return e._bin.readShort(t, n) / 16384;
                },
                readInt: function (t, n) {
                  return e._bin._view(t).getInt32(n);
                },
                readInt8: function (t, n) {
                  return e._bin._view(t).getInt8(n);
                },
                readShort: function (t, n) {
                  return e._bin._view(t).getInt16(n);
                },
                readUshort: function (t, n) {
                  return e._bin._view(t).getUint16(n);
                },
                readUshorts: function (t, n, r) {
                  for (var i = [], o = 0; o < r; o++) i.push(e._bin.readUshort(t, n + 2 * o));
                  return i;
                },
                readUint: function (t, n) {
                  return e._bin._view(t).getUint32(n);
                },
                readUint64: function (t, n) {
                  return 4294967296 * e._bin.readUint(t, n) + e._bin.readUint(t, n + 4);
                },
                readASCII: function (t, e, n) {
                  for (var r = "", i = 0; i < n; i++) r += String.fromCharCode(t[e + i]);
                  return r;
                },
                readUnicode: function (t, e, n) {
                  for (var r = "", i = 0; i < n; i++) {
                    var o = (t[e++] << 8) | t[e++];
                    r += String.fromCharCode(o);
                  }
                  return r;
                },
                _tdec:
                  "undefined" != typeof window && window.TextDecoder
                    ? new window.TextDecoder()
                    : null,
                readUTF8: function (t, n, r) {
                  var i = e._bin._tdec;
                  return i && 0 == n && r == t.length ? i.decode(t) : e._bin.readASCII(t, n, r);
                },
                readBytes: function (t, e, n) {
                  for (var r = [], i = 0; i < n; i++) r.push(t[e + i]);
                  return r;
                },
                readASCIIArray: function (t, e, n) {
                  for (var r = [], i = 0; i < n; i++) r.push(String.fromCharCode(t[e + i]));
                  return r;
                },
                _view: function (t) {
                  return (
                    t._dataView ||
                    (t._dataView = t.buffer
                      ? new DataView(t.buffer, t.byteOffset, t.byteLength)
                      : new DataView(new Uint8Array(t).buffer))
                  );
                },
              }),
                (e._lctf = {}),
                (e._lctf.parse = function (t, n, r, i, o) {
                  var s = e._bin,
                    a = {},
                    l = n;
                  s.readFixed(t, n), (n += 4);
                  var u = s.readUshort(t, n);
                  n += 2;
                  var c = s.readUshort(t, n);
                  n += 2;
                  var h = s.readUshort(t, n);
                  return (
                    (n += 2),
                    (a.scriptList = e._lctf.readScriptList(t, l + u)),
                    (a.featureList = e._lctf.readFeatureList(t, l + c)),
                    (a.lookupList = e._lctf.readLookupList(t, l + h, o)),
                    a
                  );
                }),
                (e._lctf.readLookupList = function (t, n, r) {
                  var i = e._bin,
                    o = n,
                    s = [],
                    a = i.readUshort(t, n);
                  n += 2;
                  for (var l = 0; l < a; l++) {
                    var u = i.readUshort(t, n);
                    n += 2;
                    var c = e._lctf.readLookupTable(t, o + u, r);
                    s.push(c);
                  }
                  return s;
                }),
                (e._lctf.readLookupTable = function (t, n, r) {
                  var i = e._bin,
                    o = n,
                    s = { tabs: [] };
                  (s.ltype = i.readUshort(t, n)), (n += 2), (s.flag = i.readUshort(t, n)), (n += 2);
                  var a = i.readUshort(t, n);
                  n += 2;
                  for (var l = s.ltype, u = 0; u < a; u++) {
                    var c = i.readUshort(t, n);
                    n += 2;
                    var h = r(t, l, o + c, s);
                    s.tabs.push(h);
                  }
                  return s;
                }),
                (e._lctf.numOfOnes = function (t) {
                  for (var e = 0, n = 0; n < 32; n++) 0 != ((t >>> n) & 1) && e++;
                  return e;
                }),
                (e._lctf.readClassDef = function (t, n) {
                  var r = e._bin,
                    i = [],
                    o = r.readUshort(t, n);
                  if (((n += 2), 1 == o)) {
                    var s = r.readUshort(t, n);
                    n += 2;
                    var a = r.readUshort(t, n);
                    n += 2;
                    for (var l = 0; l < a; l++)
                      i.push(s + l), i.push(s + l), i.push(r.readUshort(t, n)), (n += 2);
                  }
                  if (2 == o) {
                    var u = r.readUshort(t, n);
                    for (n += 2, l = 0; l < u; l++)
                      i.push(r.readUshort(t, n)),
                        (n += 2),
                        i.push(r.readUshort(t, n)),
                        (n += 2),
                        i.push(r.readUshort(t, n)),
                        (n += 2);
                  }
                  return i;
                }),
                (e._lctf.getInterval = function (t, e) {
                  for (var n = 0; n < t.length; n += 3) {
                    var r = t[n],
                      i = t[n + 1];
                    if ((t[n + 2], r <= e && e <= i)) return n;
                  }
                  return -1;
                }),
                (e._lctf.readCoverage = function (t, n) {
                  var r = e._bin,
                    i = {};
                  (i.fmt = r.readUshort(t, n)), (n += 2);
                  var o = r.readUshort(t, n);
                  return (
                    (n += 2),
                    1 == i.fmt && (i.tab = r.readUshorts(t, n, o)),
                    2 == i.fmt && (i.tab = r.readUshorts(t, n, 3 * o)),
                    i
                  );
                }),
                (e._lctf.coverageIndex = function (t, n) {
                  var r = t.tab;
                  if (1 == t.fmt) return r.indexOf(n);
                  if (2 == t.fmt) {
                    var i = e._lctf.getInterval(r, n);
                    if (-1 != i) return r[i + 2] + (n - r[i]);
                  }
                  return -1;
                }),
                (e._lctf.readFeatureList = function (t, n) {
                  var r = e._bin,
                    i = n,
                    o = [],
                    s = r.readUshort(t, n);
                  n += 2;
                  for (var a = 0; a < s; a++) {
                    var l = r.readASCII(t, n, 4);
                    n += 4;
                    var u = r.readUshort(t, n);
                    n += 2;
                    var c = e._lctf.readFeatureTable(t, i + u);
                    (c.tag = l.trim()), o.push(c);
                  }
                  return o;
                }),
                (e._lctf.readFeatureTable = function (t, n) {
                  var r = e._bin,
                    i = n,
                    o = {},
                    s = r.readUshort(t, n);
                  (n += 2), s > 0 && (o.featureParams = i + s);
                  var a = r.readUshort(t, n);
                  (n += 2), (o.tab = []);
                  for (var l = 0; l < a; l++) o.tab.push(r.readUshort(t, n + 2 * l));
                  return o;
                }),
                (e._lctf.readScriptList = function (t, n) {
                  var r = e._bin,
                    i = n,
                    o = {},
                    s = r.readUshort(t, n);
                  n += 2;
                  for (var a = 0; a < s; a++) {
                    var l = r.readASCII(t, n, 4);
                    n += 4;
                    var u = r.readUshort(t, n);
                    (n += 2), (o[l.trim()] = e._lctf.readScriptTable(t, i + u));
                  }
                  return o;
                }),
                (e._lctf.readScriptTable = function (t, n) {
                  var r = e._bin,
                    i = n,
                    o = {},
                    s = r.readUshort(t, n);
                  (n += 2), (o.default = e._lctf.readLangSysTable(t, i + s));
                  var a = r.readUshort(t, n);
                  n += 2;
                  for (var l = 0; l < a; l++) {
                    var u = r.readASCII(t, n, 4);
                    n += 4;
                    var c = r.readUshort(t, n);
                    (n += 2), (o[u.trim()] = e._lctf.readLangSysTable(t, i + c));
                  }
                  return o;
                }),
                (e._lctf.readLangSysTable = function (t, n) {
                  var r = e._bin,
                    i = {};
                  r.readUshort(t, n), (n += 2), (i.reqFeature = r.readUshort(t, n)), (n += 2);
                  var o = r.readUshort(t, n);
                  return (n += 2), (i.features = r.readUshorts(t, n, o)), i;
                }),
                (e.CFF = {}),
                (e.CFF.parse = function (t, n, r) {
                  var i = e._bin;
                  (t = new Uint8Array(t.buffer, n, r))[(n = 0)], t[++n], t[++n], t[++n], n++;
                  var o = [];
                  n = e.CFF.readIndex(t, n, o);
                  for (var s = [], a = 0; a < o.length - 1; a++)
                    s.push(i.readASCII(t, n + o[a], o[a + 1] - o[a]));
                  n += o[o.length - 1];
                  var l = [];
                  n = e.CFF.readIndex(t, n, l);
                  var u = [];
                  for (a = 0; a < l.length - 1; a++)
                    u.push(e.CFF.readDict(t, n + l[a], n + l[a + 1]));
                  n += l[l.length - 1];
                  var c = u[0],
                    h = [];
                  n = e.CFF.readIndex(t, n, h);
                  var d = [];
                  for (a = 0; a < h.length - 1; a++)
                    d.push(i.readASCII(t, n + h[a], h[a + 1] - h[a]));
                  if (((n += h[h.length - 1]), e.CFF.readSubrs(t, n, c), c.CharStrings)) {
                    (n = c.CharStrings), (h = []), (n = e.CFF.readIndex(t, n, h));
                    var p = [];
                    for (a = 0; a < h.length - 1; a++)
                      p.push(i.readBytes(t, n + h[a], h[a + 1] - h[a]));
                    c.CharStrings = p;
                  }
                  if (c.ROS) {
                    n = c.FDArray;
                    var f = [];
                    for (
                      n = e.CFF.readIndex(t, n, f), c.FDArray = [], a = 0;
                      a < f.length - 1;
                      a++
                    ) {
                      var m = e.CFF.readDict(t, n + f[a], n + f[a + 1]);
                      e.CFF._readFDict(t, m, d), c.FDArray.push(m);
                    }
                    (n += f[f.length - 1]), (n = c.FDSelect), (c.FDSelect = []);
                    var v = t[n];
                    if ((n++, 3 != v)) throw v;
                    var g = i.readUshort(t, n);
                    for (n += 2, a = 0; a < g + 1; a++)
                      c.FDSelect.push(i.readUshort(t, n), t[n + 2]), (n += 3);
                  }
                  return (
                    c.Encoding &&
                      (c.Encoding = e.CFF.readEncoding(t, c.Encoding, c.CharStrings.length)),
                    c.charset &&
                      (c.charset = e.CFF.readCharset(t, c.charset, c.CharStrings.length)),
                    e.CFF._readFDict(t, c, d),
                    c
                  );
                }),
                (e.CFF._readFDict = function (t, n, r) {
                  var i;
                  for (var o in (n.Private &&
                    ((i = n.Private[1]),
                    (n.Private = e.CFF.readDict(t, i, i + n.Private[0])),
                    n.Private.Subrs && e.CFF.readSubrs(t, i + n.Private.Subrs, n.Private)),
                  n))
                    -1 !=
                      [
                        "FamilyName",
                        "FontName",
                        "FullName",
                        "Notice",
                        "version",
                        "Copyright",
                      ].indexOf(o) && (n[o] = r[n[o] - 426 + 35]);
                }),
                (e.CFF.readSubrs = function (t, n, r) {
                  var i = e._bin,
                    o = [];
                  n = e.CFF.readIndex(t, n, o);
                  var s,
                    a = o.length;
                  (s = a < 1240 ? 107 : a < 33900 ? 1131 : 32768), (r.Bias = s), (r.Subrs = []);
                  for (var l = 0; l < o.length - 1; l++)
                    r.Subrs.push(i.readBytes(t, n + o[l], o[l + 1] - o[l]));
                }),
                (e.CFF.tableSE = [
                  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                  0, 0, 0, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
                  20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39,
                  40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59,
                  60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79,
                  80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 0, 0, 0, 0, 0, 0,
                  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                  0, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 0, 111,
                  112, 113, 114, 0, 115, 116, 117, 118, 119, 120, 121, 122, 0, 123, 0, 124, 125,
                  126, 127, 128, 129, 130, 131, 0, 132, 133, 0, 134, 135, 136, 137, 0, 0, 0, 0, 0,
                  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 138, 0, 139, 0, 0, 0, 0, 140, 141, 142, 143, 0,
                  0, 0, 0, 0, 144, 0, 0, 0, 145, 0, 0, 146, 147, 148, 149, 0, 0, 0, 0,
                ]),
                (e.CFF.glyphByUnicode = function (t, e) {
                  for (var n = 0; n < t.charset.length; n++) if (t.charset[n] == e) return n;
                  return -1;
                }),
                (e.CFF.glyphBySE = function (t, n) {
                  return n < 0 || n > 255 ? -1 : e.CFF.glyphByUnicode(t, e.CFF.tableSE[n]);
                }),
                (e.CFF.readEncoding = function (t, n, r) {
                  e._bin;
                  var i = [".notdef"],
                    o = t[n];
                  if ((n++, 0 != o)) throw "error: unknown encoding format: " + o;
                  var s = t[n];
                  n++;
                  for (var a = 0; a < s; a++) i.push(t[n + a]);
                  return i;
                }),
                (e.CFF.readCharset = function (t, n, r) {
                  var i = e._bin,
                    o = [".notdef"],
                    s = t[n];
                  if ((n++, 0 == s))
                    for (var a = 0; a < r; a++) {
                      var l = i.readUshort(t, n);
                      (n += 2), o.push(l);
                    }
                  else {
                    if (1 != s && 2 != s) throw "error: format: " + s;
                    for (; o.length < r; ) {
                      (l = i.readUshort(t, n)), (n += 2);
                      var u = 0;
                      for (
                        1 == s ? ((u = t[n]), n++) : ((u = i.readUshort(t, n)), (n += 2)), a = 0;
                        a <= u;
                        a++
                      )
                        o.push(l), l++;
                    }
                  }
                  return o;
                }),
                (e.CFF.readIndex = function (t, n, r) {
                  var i = e._bin,
                    o = i.readUshort(t, n) + 1,
                    s = t[(n += 2)];
                  if ((n++, 1 == s)) for (var a = 0; a < o; a++) r.push(t[n + a]);
                  else if (2 == s) for (a = 0; a < o; a++) r.push(i.readUshort(t, n + 2 * a));
                  else if (3 == s)
                    for (a = 0; a < o; a++) r.push(16777215 & i.readUint(t, n + 3 * a - 1));
                  else if (1 != o) throw "unsupported offset size: " + s + ", count: " + o;
                  return (n += o * s) - 1;
                }),
                (e.CFF.getCharString = function (t, n, r) {
                  var i = e._bin,
                    o = t[n],
                    s = t[n + 1];
                  t[n + 2], t[n + 3], t[n + 4];
                  var a = 1,
                    l = null,
                    u = null;
                  o <= 20 && ((l = o), (a = 1)),
                    12 == o && ((l = 100 * o + s), (a = 2)),
                    21 <= o && o <= 27 && ((l = o), (a = 1)),
                    28 == o && ((u = i.readShort(t, n + 1)), (a = 3)),
                    29 <= o && o <= 31 && ((l = o), (a = 1)),
                    32 <= o && o <= 246 && ((u = o - 139), (a = 1)),
                    247 <= o && o <= 250 && ((u = 256 * (o - 247) + s + 108), (a = 2)),
                    251 <= o && o <= 254 && ((u = 256 * -(o - 251) - s - 108), (a = 2)),
                    255 == o && ((u = i.readInt(t, n + 1) / 65535), (a = 5)),
                    (r.val = null != u ? u : "o" + l),
                    (r.size = a);
                }),
                (e.CFF.readCharString = function (t, n, r) {
                  for (var i = n + r, o = e._bin, s = []; n < i; ) {
                    var a = t[n],
                      l = t[n + 1];
                    t[n + 2], t[n + 3], t[n + 4];
                    var u = 1,
                      c = null,
                      h = null;
                    a <= 20 && ((c = a), (u = 1)),
                      12 == a && ((c = 100 * a + l), (u = 2)),
                      (19 != a && 20 != a) || ((c = a), (u = 2)),
                      21 <= a && a <= 27 && ((c = a), (u = 1)),
                      28 == a && ((h = o.readShort(t, n + 1)), (u = 3)),
                      29 <= a && a <= 31 && ((c = a), (u = 1)),
                      32 <= a && a <= 246 && ((h = a - 139), (u = 1)),
                      247 <= a && a <= 250 && ((h = 256 * (a - 247) + l + 108), (u = 2)),
                      251 <= a && a <= 254 && ((h = 256 * -(a - 251) - l - 108), (u = 2)),
                      255 == a && ((h = o.readInt(t, n + 1) / 65535), (u = 5)),
                      s.push(null != h ? h : "o" + c),
                      (n += u);
                  }
                  return s;
                }),
                (e.CFF.readDict = function (t, n, r) {
                  for (var i = e._bin, o = {}, s = []; n < r; ) {
                    var a = t[n],
                      l = t[n + 1];
                    t[n + 2], t[n + 3], t[n + 4];
                    var u = 1,
                      c = null,
                      h = null;
                    if (
                      (28 == a && ((h = i.readShort(t, n + 1)), (u = 3)),
                      29 == a && ((h = i.readInt(t, n + 1)), (u = 5)),
                      32 <= a && a <= 246 && ((h = a - 139), (u = 1)),
                      247 <= a && a <= 250 && ((h = 256 * (a - 247) + l + 108), (u = 2)),
                      251 <= a && a <= 254 && ((h = 256 * -(a - 251) - l - 108), (u = 2)),
                      255 == a)
                    )
                      throw ((h = i.readInt(t, n + 1) / 65535), (u = 5), "unknown number");
                    if (30 == a) {
                      var d = [];
                      for (u = 1; ; ) {
                        var p = t[n + u];
                        u++;
                        var f = p >> 4,
                          m = 15 & p;
                        if ((15 != f && d.push(f), 15 != m && d.push(m), 15 == m)) break;
                      }
                      for (
                        var v = "",
                          g = [
                            0,
                            1,
                            2,
                            3,
                            4,
                            5,
                            6,
                            7,
                            8,
                            9,
                            ".",
                            "e",
                            "e-",
                            "reserved",
                            "-",
                            "endOfNumber",
                          ],
                          _ = 0;
                        _ < d.length;
                        _++
                      )
                        v += g[d[_]];
                      h = parseFloat(v);
                    }
                    a <= 21 &&
                      ((c = [
                        "version",
                        "Notice",
                        "FullName",
                        "FamilyName",
                        "Weight",
                        "FontBBox",
                        "BlueValues",
                        "OtherBlues",
                        "FamilyBlues",
                        "FamilyOtherBlues",
                        "StdHW",
                        "StdVW",
                        "escape",
                        "UniqueID",
                        "XUID",
                        "charset",
                        "Encoding",
                        "CharStrings",
                        "Private",
                        "Subrs",
                        "defaultWidthX",
                        "nominalWidthX",
                      ][a]),
                      (u = 1),
                      12 == a &&
                        ((c = [
                          "Copyright",
                          "isFixedPitch",
                          "ItalicAngle",
                          "UnderlinePosition",
                          "UnderlineThickness",
                          "PaintType",
                          "CharstringType",
                          "FontMatrix",
                          "StrokeWidth",
                          "BlueScale",
                          "BlueShift",
                          "BlueFuzz",
                          "StemSnapH",
                          "StemSnapV",
                          "ForceBold",
                          0,
                          0,
                          "LanguageGroup",
                          "ExpansionFactor",
                          "initialRandomSeed",
                          "SyntheticBase",
                          "PostScript",
                          "BaseFontName",
                          "BaseFontBlend",
                          0,
                          0,
                          0,
                          0,
                          0,
                          0,
                          "ROS",
                          "CIDFontVersion",
                          "CIDFontRevision",
                          "CIDFontType",
                          "CIDCount",
                          "UIDBase",
                          "FDArray",
                          "FDSelect",
                          "FontName",
                        ][l]),
                        (u = 2))),
                      null != c ? ((o[c] = 1 == s.length ? s[0] : s), (s = [])) : s.push(h),
                      (n += u);
                  }
                  return o;
                }),
                (e.cmap = {}),
                (e.cmap.parse = function (t, n, r) {
                  (t = new Uint8Array(t.buffer, n, r)), (n = 0);
                  var i = e._bin,
                    o = {};
                  i.readUshort(t, n), (n += 2);
                  var s = i.readUshort(t, n);
                  n += 2;
                  var a = [];
                  o.tables = [];
                  for (var l = 0; l < s; l++) {
                    var u = i.readUshort(t, n);
                    n += 2;
                    var c = i.readUshort(t, n);
                    n += 2;
                    var h = i.readUint(t, n);
                    n += 4;
                    var d = "p" + u + "e" + c,
                      p = a.indexOf(h);
                    if (-1 == p) {
                      var f;
                      (p = o.tables.length), a.push(h);
                      var m = i.readUshort(t, h);
                      0 == m
                        ? (f = e.cmap.parse0(t, h))
                        : 4 == m
                          ? (f = e.cmap.parse4(t, h))
                          : 6 == m
                            ? (f = e.cmap.parse6(t, h))
                            : 12 == m
                              ? (f = e.cmap.parse12(t, h))
                              : console.debug("unknown format: " + m, u, c, h),
                        o.tables.push(f);
                    }
                    if (null != o[d]) throw "multiple tables for one platform+encoding";
                    o[d] = p;
                  }
                  return o;
                }),
                (e.cmap.parse0 = function (t, n) {
                  var r = e._bin,
                    i = {};
                  (i.format = r.readUshort(t, n)), (n += 2);
                  var o = r.readUshort(t, n);
                  (n += 2), r.readUshort(t, n), (n += 2), (i.map = []);
                  for (var s = 0; s < o - 6; s++) i.map.push(t[n + s]);
                  return i;
                }),
                (e.cmap.parse4 = function (t, n) {
                  var r = e._bin,
                    i = n,
                    o = {};
                  (o.format = r.readUshort(t, n)), (n += 2);
                  var s = r.readUshort(t, n);
                  (n += 2), r.readUshort(t, n), (n += 2);
                  var a = r.readUshort(t, n);
                  n += 2;
                  var l = a / 2;
                  (o.searchRange = r.readUshort(t, n)),
                    (n += 2),
                    (o.entrySelector = r.readUshort(t, n)),
                    (n += 2),
                    (o.rangeShift = r.readUshort(t, n)),
                    (n += 2),
                    (o.endCount = r.readUshorts(t, n, l)),
                    (n += 2 * l),
                    (n += 2),
                    (o.startCount = r.readUshorts(t, n, l)),
                    (n += 2 * l),
                    (o.idDelta = []);
                  for (var u = 0; u < l; u++) o.idDelta.push(r.readShort(t, n)), (n += 2);
                  for (
                    o.idRangeOffset = r.readUshorts(t, n, l), n += 2 * l, o.glyphIdArray = [];
                    n < i + s;

                  )
                    o.glyphIdArray.push(r.readUshort(t, n)), (n += 2);
                  return o;
                }),
                (e.cmap.parse6 = function (t, n) {
                  var r = e._bin,
                    i = {};
                  (i.format = r.readUshort(t, n)),
                    (n += 2),
                    r.readUshort(t, n),
                    (n += 2),
                    r.readUshort(t, n),
                    (n += 2),
                    (i.firstCode = r.readUshort(t, n)),
                    (n += 2);
                  var o = r.readUshort(t, n);
                  (n += 2), (i.glyphIdArray = []);
                  for (var s = 0; s < o; s++) i.glyphIdArray.push(r.readUshort(t, n)), (n += 2);
                  return i;
                }),
                (e.cmap.parse12 = function (t, n) {
                  var r = e._bin,
                    i = {};
                  (i.format = r.readUshort(t, n)),
                    (n += 2),
                    (n += 2),
                    r.readUint(t, n),
                    (n += 4),
                    r.readUint(t, n),
                    (n += 4);
                  var o = r.readUint(t, n);
                  (n += 4), (i.groups = []);
                  for (var s = 0; s < o; s++) {
                    var a = n + 12 * s,
                      l = r.readUint(t, a + 0),
                      u = r.readUint(t, a + 4),
                      c = r.readUint(t, a + 8);
                    i.groups.push([l, u, c]);
                  }
                  return i;
                }),
                (e.glyf = {}),
                (e.glyf.parse = function (t, e, n, r) {
                  for (var i = [], o = 0; o < r.maxp.numGlyphs; o++) i.push(null);
                  return i;
                }),
                (e.glyf._parseGlyf = function (t, n) {
                  var r = e._bin,
                    i = t._data,
                    o = e._tabOffset(i, "glyf", t._offset) + t.loca[n];
                  if (t.loca[n] == t.loca[n + 1]) return null;
                  var s = {};
                  if (
                    ((s.noc = r.readShort(i, o)),
                    (o += 2),
                    (s.xMin = r.readShort(i, o)),
                    (o += 2),
                    (s.yMin = r.readShort(i, o)),
                    (o += 2),
                    (s.xMax = r.readShort(i, o)),
                    (o += 2),
                    (s.yMax = r.readShort(i, o)),
                    (o += 2),
                    s.xMin >= s.xMax || s.yMin >= s.yMax)
                  )
                    return null;
                  if (s.noc > 0) {
                    s.endPts = [];
                    for (var a = 0; a < s.noc; a++) s.endPts.push(r.readUshort(i, o)), (o += 2);
                    var l = r.readUshort(i, o);
                    if (((o += 2), i.length - o < l)) return null;
                    (s.instructions = r.readBytes(i, o, l)), (o += l);
                    var u = s.endPts[s.noc - 1] + 1;
                    for (s.flags = [], a = 0; a < u; a++) {
                      var c = i[o];
                      if ((o++, s.flags.push(c), 0 != (8 & c))) {
                        var h = i[o];
                        o++;
                        for (var d = 0; d < h; d++) s.flags.push(c), a++;
                      }
                    }
                    for (s.xs = [], a = 0; a < u; a++) {
                      var p = 0 != (2 & s.flags[a]),
                        f = 0 != (16 & s.flags[a]);
                      p
                        ? (s.xs.push(f ? i[o] : -i[o]), o++)
                        : f
                          ? s.xs.push(0)
                          : (s.xs.push(r.readShort(i, o)), (o += 2));
                    }
                    for (s.ys = [], a = 0; a < u; a++)
                      (p = 0 != (4 & s.flags[a])),
                        (f = 0 != (32 & s.flags[a])),
                        p
                          ? (s.ys.push(f ? i[o] : -i[o]), o++)
                          : f
                            ? s.ys.push(0)
                            : (s.ys.push(r.readShort(i, o)), (o += 2));
                    var m = 0,
                      v = 0;
                    for (a = 0; a < u; a++)
                      (m += s.xs[a]), (v += s.ys[a]), (s.xs[a] = m), (s.ys[a] = v);
                  } else {
                    var g;
                    s.parts = [];
                    do {
                      (g = r.readUshort(i, o)), (o += 2);
                      var _ = { m: { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0 }, p1: -1, p2: -1 };
                      if ((s.parts.push(_), (_.glyphIndex = r.readUshort(i, o)), (o += 2), 1 & g)) {
                        var b = r.readShort(i, o);
                        o += 2;
                        var y = r.readShort(i, o);
                        o += 2;
                      } else (b = r.readInt8(i, o)), o++, (y = r.readInt8(i, o)), o++;
                      2 & g ? ((_.m.tx = b), (_.m.ty = y)) : ((_.p1 = b), (_.p2 = y)),
                        8 & g
                          ? ((_.m.a = _.m.d = r.readF2dot14(i, o)), (o += 2))
                          : 64 & g
                            ? ((_.m.a = r.readF2dot14(i, o)),
                              (o += 2),
                              (_.m.d = r.readF2dot14(i, o)),
                              (o += 2))
                            : 128 & g &&
                              ((_.m.a = r.readF2dot14(i, o)),
                              (o += 2),
                              (_.m.b = r.readF2dot14(i, o)),
                              (o += 2),
                              (_.m.c = r.readF2dot14(i, o)),
                              (o += 2),
                              (_.m.d = r.readF2dot14(i, o)),
                              (o += 2));
                    } while (32 & g);
                    if (256 & g) {
                      var x = r.readUshort(i, o);
                      for (o += 2, s.instr = [], a = 0; a < x; a++) s.instr.push(i[o]), o++;
                    }
                  }
                  return s;
                }),
                (e.GPOS = {}),
                (e.GPOS.parse = function (t, n, r, i) {
                  return e._lctf.parse(t, n, r, i, e.GPOS.subt);
                }),
                (e.GPOS.subt = function (t, n, r, i) {
                  var o = e._bin,
                    s = r,
                    a = {};
                  if (
                    ((a.fmt = o.readUshort(t, r)),
                    (r += 2),
                    1 == n || 2 == n || 3 == n || 7 == n || (8 == n && a.fmt <= 2))
                  ) {
                    var l = o.readUshort(t, r);
                    (r += 2), (a.coverage = e._lctf.readCoverage(t, l + s));
                  }
                  if (1 == n && 1 == a.fmt) {
                    var u = o.readUshort(t, r);
                    r += 2;
                    var c = e._lctf.numOfOnes(u);
                    0 != u && (a.pos = e.GPOS.readValueRecord(t, r, u));
                  } else if (2 == n && a.fmt >= 1 && a.fmt <= 2) {
                    (u = o.readUshort(t, r)), (r += 2);
                    var h = o.readUshort(t, r);
                    (r += 2), (c = e._lctf.numOfOnes(u));
                    var d = e._lctf.numOfOnes(h);
                    if (1 == a.fmt) {
                      a.pairsets = [];
                      var p = o.readUshort(t, r);
                      r += 2;
                      for (var f = 0; f < p; f++) {
                        var m = s + o.readUshort(t, r);
                        r += 2;
                        var v = o.readUshort(t, m);
                        m += 2;
                        for (var g = [], _ = 0; _ < v; _++) {
                          var b = o.readUshort(t, m);
                          (m += 2),
                            0 != u && ((T = e.GPOS.readValueRecord(t, m, u)), (m += 2 * c)),
                            0 != h && ((E = e.GPOS.readValueRecord(t, m, h)), (m += 2 * d)),
                            g.push({ gid2: b, val1: T, val2: E });
                        }
                        a.pairsets.push(g);
                      }
                    }
                    if (2 == a.fmt) {
                      var y = o.readUshort(t, r);
                      r += 2;
                      var x = o.readUshort(t, r);
                      r += 2;
                      var w = o.readUshort(t, r);
                      r += 2;
                      var S = o.readUshort(t, r);
                      for (
                        r += 2,
                          a.classDef1 = e._lctf.readClassDef(t, s + y),
                          a.classDef2 = e._lctf.readClassDef(t, s + x),
                          a.matrix = [],
                          f = 0;
                        f < w;
                        f++
                      ) {
                        var M = [];
                        for (_ = 0; _ < S; _++) {
                          var T = null,
                            E = null;
                          0 != u && ((T = e.GPOS.readValueRecord(t, r, u)), (r += 2 * c)),
                            0 != h && ((E = e.GPOS.readValueRecord(t, r, h)), (r += 2 * d)),
                            M.push({ val1: T, val2: E });
                        }
                        a.matrix.push(M);
                      }
                    }
                  } else {
                    if (9 == n && 1 == a.fmt) {
                      var A = o.readUshort(t, r);
                      r += 2;
                      var C = o.readUint(t, r);
                      if (((r += 4), 9 == i.ltype)) i.ltype = A;
                      else if (i.ltype != A) throw "invalid extension substitution";
                      return e.GPOS.subt(t, i.ltype, s + C);
                    }
                    console.debug("unsupported GPOS table LookupType", n, "format", a.fmt);
                  }
                  return a;
                }),
                (e.GPOS.readValueRecord = function (t, n, r) {
                  var i = e._bin,
                    o = [];
                  return (
                    o.push(1 & r ? i.readShort(t, n) : 0),
                    (n += 1 & r ? 2 : 0),
                    o.push(2 & r ? i.readShort(t, n) : 0),
                    (n += 2 & r ? 2 : 0),
                    o.push(4 & r ? i.readShort(t, n) : 0),
                    (n += 4 & r ? 2 : 0),
                    o.push(8 & r ? i.readShort(t, n) : 0),
                    (n += 8 & r ? 2 : 0),
                    o
                  );
                }),
                (e.GSUB = {}),
                (e.GSUB.parse = function (t, n, r, i) {
                  return e._lctf.parse(t, n, r, i, e.GSUB.subt);
                }),
                (e.GSUB.subt = function (t, n, r, i) {
                  var o = e._bin,
                    s = r,
                    a = {};
                  if (
                    ((a.fmt = o.readUshort(t, r)), (r += 2), 1 != n && 4 != n && 5 != n && 6 != n)
                  )
                    return null;
                  if (1 == n || 4 == n || (5 == n && a.fmt <= 2) || (6 == n && a.fmt <= 2)) {
                    var l = o.readUshort(t, r);
                    (r += 2), (a.coverage = e._lctf.readCoverage(t, s + l));
                  }
                  if (1 == n && a.fmt >= 1 && a.fmt <= 2) {
                    if (1 == a.fmt) (a.delta = o.readShort(t, r)), (r += 2);
                    else if (2 == a.fmt) {
                      var u = o.readUshort(t, r);
                      (r += 2), (a.newg = o.readUshorts(t, r, u)), (r += 2 * a.newg.length);
                    }
                  } else if (4 == n) {
                    (a.vals = []), (u = o.readUshort(t, r)), (r += 2);
                    for (var c = 0; c < u; c++) {
                      var h = o.readUshort(t, r);
                      (r += 2), a.vals.push(e.GSUB.readLigatureSet(t, s + h));
                    }
                  } else if (5 == n && 2 == a.fmt) {
                    if (2 == a.fmt) {
                      var d = o.readUshort(t, r);
                      (r += 2), (a.cDef = e._lctf.readClassDef(t, s + d)), (a.scset = []);
                      var p = o.readUshort(t, r);
                      for (r += 2, c = 0; c < p; c++) {
                        var f = o.readUshort(t, r);
                        (r += 2), a.scset.push(0 == f ? null : e.GSUB.readSubClassSet(t, s + f));
                      }
                    }
                  } else if (6 == n && 3 == a.fmt) {
                    if (3 == a.fmt) {
                      for (c = 0; c < 3; c++) {
                        (u = o.readUshort(t, r)), (r += 2);
                        for (var m = [], v = 0; v < u; v++)
                          m.push(e._lctf.readCoverage(t, s + o.readUshort(t, r + 2 * v)));
                        (r += 2 * u),
                          0 == c && (a.backCvg = m),
                          1 == c && (a.inptCvg = m),
                          2 == c && (a.ahedCvg = m);
                      }
                      (u = o.readUshort(t, r)),
                        (r += 2),
                        (a.lookupRec = e.GSUB.readSubstLookupRecords(t, r, u));
                    }
                  } else {
                    if (7 == n && 1 == a.fmt) {
                      var g = o.readUshort(t, r);
                      r += 2;
                      var _ = o.readUint(t, r);
                      if (((r += 4), 9 == i.ltype)) i.ltype = g;
                      else if (i.ltype != g) throw "invalid extension substitution";
                      return e.GSUB.subt(t, i.ltype, s + _);
                    }
                    console.debug("unsupported GSUB table LookupType", n, "format", a.fmt);
                  }
                  return a;
                }),
                (e.GSUB.readSubClassSet = function (t, n) {
                  var r = e._bin.readUshort,
                    i = n,
                    o = [],
                    s = r(t, n);
                  n += 2;
                  for (var a = 0; a < s; a++) {
                    var l = r(t, n);
                    (n += 2), o.push(e.GSUB.readSubClassRule(t, i + l));
                  }
                  return o;
                }),
                (e.GSUB.readSubClassRule = function (t, n) {
                  var r = e._bin.readUshort,
                    i = {},
                    o = r(t, n),
                    s = r(t, (n += 2));
                  (n += 2), (i.input = []);
                  for (var a = 0; a < o - 1; a++) i.input.push(r(t, n)), (n += 2);
                  return (i.substLookupRecords = e.GSUB.readSubstLookupRecords(t, n, s)), i;
                }),
                (e.GSUB.readSubstLookupRecords = function (t, n, r) {
                  for (var i = e._bin.readUshort, o = [], s = 0; s < r; s++)
                    o.push(i(t, n), i(t, n + 2)), (n += 4);
                  return o;
                }),
                (e.GSUB.readChainSubClassSet = function (t, n) {
                  var r = e._bin,
                    i = n,
                    o = [],
                    s = r.readUshort(t, n);
                  n += 2;
                  for (var a = 0; a < s; a++) {
                    var l = r.readUshort(t, n);
                    (n += 2), o.push(e.GSUB.readChainSubClassRule(t, i + l));
                  }
                  return o;
                }),
                (e.GSUB.readChainSubClassRule = function (t, n) {
                  for (
                    var r = e._bin, i = {}, o = ["backtrack", "input", "lookahead"], s = 0;
                    s < o.length;
                    s++
                  ) {
                    var a = r.readUshort(t, n);
                    (n += 2),
                      1 == s && a--,
                      (i[o[s]] = r.readUshorts(t, n, a)),
                      (n += 2 * i[o[s]].length);
                  }
                  return (
                    (a = r.readUshort(t, n)),
                    (n += 2),
                    (i.subst = r.readUshorts(t, n, 2 * a)),
                    (n += 2 * i.subst.length),
                    i
                  );
                }),
                (e.GSUB.readLigatureSet = function (t, n) {
                  var r = e._bin,
                    i = n,
                    o = [],
                    s = r.readUshort(t, n);
                  n += 2;
                  for (var a = 0; a < s; a++) {
                    var l = r.readUshort(t, n);
                    (n += 2), o.push(e.GSUB.readLigature(t, i + l));
                  }
                  return o;
                }),
                (e.GSUB.readLigature = function (t, n) {
                  var r = e._bin,
                    i = { chain: [] };
                  (i.nglyph = r.readUshort(t, n)), (n += 2);
                  var o = r.readUshort(t, n);
                  n += 2;
                  for (var s = 0; s < o - 1; s++) i.chain.push(r.readUshort(t, n)), (n += 2);
                  return i;
                }),
                (e.head = {}),
                (e.head.parse = function (t, n, r) {
                  var i = e._bin,
                    o = {};
                  return (
                    i.readFixed(t, n),
                    (n += 4),
                    (o.fontRevision = i.readFixed(t, n)),
                    (n += 4),
                    i.readUint(t, n),
                    (n += 4),
                    i.readUint(t, n),
                    (n += 4),
                    (o.flags = i.readUshort(t, n)),
                    (n += 2),
                    (o.unitsPerEm = i.readUshort(t, n)),
                    (n += 2),
                    (o.created = i.readUint64(t, n)),
                    (n += 8),
                    (o.modified = i.readUint64(t, n)),
                    (n += 8),
                    (o.xMin = i.readShort(t, n)),
                    (n += 2),
                    (o.yMin = i.readShort(t, n)),
                    (n += 2),
                    (o.xMax = i.readShort(t, n)),
                    (n += 2),
                    (o.yMax = i.readShort(t, n)),
                    (n += 2),
                    (o.macStyle = i.readUshort(t, n)),
                    (n += 2),
                    (o.lowestRecPPEM = i.readUshort(t, n)),
                    (n += 2),
                    (o.fontDirectionHint = i.readShort(t, n)),
                    (n += 2),
                    (o.indexToLocFormat = i.readShort(t, n)),
                    (n += 2),
                    (o.glyphDataFormat = i.readShort(t, n)),
                    (n += 2),
                    o
                  );
                }),
                (e.hhea = {}),
                (e.hhea.parse = function (t, n, r) {
                  var i = e._bin,
                    o = {};
                  return (
                    i.readFixed(t, n),
                    (n += 4),
                    (o.ascender = i.readShort(t, n)),
                    (n += 2),
                    (o.descender = i.readShort(t, n)),
                    (n += 2),
                    (o.lineGap = i.readShort(t, n)),
                    (n += 2),
                    (o.advanceWidthMax = i.readUshort(t, n)),
                    (n += 2),
                    (o.minLeftSideBearing = i.readShort(t, n)),
                    (n += 2),
                    (o.minRightSideBearing = i.readShort(t, n)),
                    (n += 2),
                    (o.xMaxExtent = i.readShort(t, n)),
                    (n += 2),
                    (o.caretSlopeRise = i.readShort(t, n)),
                    (n += 2),
                    (o.caretSlopeRun = i.readShort(t, n)),
                    (n += 2),
                    (o.caretOffset = i.readShort(t, n)),
                    (n += 2),
                    (n += 8),
                    (o.metricDataFormat = i.readShort(t, n)),
                    (n += 2),
                    (o.numberOfHMetrics = i.readUshort(t, n)),
                    (n += 2),
                    o
                  );
                }),
                (e.hmtx = {}),
                (e.hmtx.parse = function (t, n, r, i) {
                  for (
                    var o = e._bin, s = { aWidth: [], lsBearing: [] }, a = 0, l = 0, u = 0;
                    u < i.maxp.numGlyphs;
                    u++
                  )
                    u < i.hhea.numberOfHMetrics &&
                      ((a = o.readUshort(t, n)), (n += 2), (l = o.readShort(t, n)), (n += 2)),
                      s.aWidth.push(a),
                      s.lsBearing.push(l);
                  return s;
                }),
                (e.kern = {}),
                (e.kern.parse = function (t, n, r, i) {
                  var o = e._bin,
                    s = o.readUshort(t, n);
                  if (((n += 2), 1 == s)) return e.kern.parseV1(t, n - 2, r, i);
                  var a = o.readUshort(t, n);
                  n += 2;
                  for (var l = { glyph1: [], rval: [] }, u = 0; u < a; u++) {
                    (n += 2), (r = o.readUshort(t, n)), (n += 2);
                    var c = o.readUshort(t, n);
                    n += 2;
                    var h = c >>> 8;
                    if (0 != (h &= 15)) throw "unknown kern table format: " + h;
                    n = e.kern.readFormat0(t, n, l);
                  }
                  return l;
                }),
                (e.kern.parseV1 = function (t, n, r, i) {
                  var o = e._bin;
                  o.readFixed(t, n), (n += 4);
                  var s = o.readUint(t, n);
                  n += 4;
                  for (var a = { glyph1: [], rval: [] }, l = 0; l < s; l++) {
                    o.readUint(t, n), (n += 4);
                    var u = o.readUshort(t, n);
                    (n += 2), o.readUshort(t, n), (n += 2);
                    var c = u >>> 8;
                    if (0 != (c &= 15)) throw "unknown kern table format: " + c;
                    n = e.kern.readFormat0(t, n, a);
                  }
                  return a;
                }),
                (e.kern.readFormat0 = function (t, n, r) {
                  var i = e._bin,
                    o = -1,
                    s = i.readUshort(t, n);
                  (n += 2),
                    i.readUshort(t, n),
                    (n += 2),
                    i.readUshort(t, n),
                    (n += 2),
                    i.readUshort(t, n),
                    (n += 2);
                  for (var a = 0; a < s; a++) {
                    var l = i.readUshort(t, n);
                    n += 2;
                    var u = i.readUshort(t, n);
                    n += 2;
                    var c = i.readShort(t, n);
                    (n += 2), l != o && (r.glyph1.push(l), r.rval.push({ glyph2: [], vals: [] }));
                    var h = r.rval[r.rval.length - 1];
                    h.glyph2.push(u), h.vals.push(c), (o = l);
                  }
                  return n;
                }),
                (e.loca = {}),
                (e.loca.parse = function (t, n, r, i) {
                  var o = e._bin,
                    s = [],
                    a = i.head.indexToLocFormat,
                    l = i.maxp.numGlyphs + 1;
                  if (0 == a)
                    for (var u = 0; u < l; u++) s.push(o.readUshort(t, n + (u << 1)) << 1);
                  if (1 == a) for (u = 0; u < l; u++) s.push(o.readUint(t, n + (u << 2)));
                  return s;
                }),
                (e.maxp = {}),
                (e.maxp.parse = function (t, n, r) {
                  var i = e._bin,
                    o = {},
                    s = i.readUint(t, n);
                  return (
                    (n += 4),
                    (o.numGlyphs = i.readUshort(t, n)),
                    (n += 2),
                    65536 == s &&
                      ((o.maxPoints = i.readUshort(t, n)),
                      (n += 2),
                      (o.maxContours = i.readUshort(t, n)),
                      (n += 2),
                      (o.maxCompositePoints = i.readUshort(t, n)),
                      (n += 2),
                      (o.maxCompositeContours = i.readUshort(t, n)),
                      (n += 2),
                      (o.maxZones = i.readUshort(t, n)),
                      (n += 2),
                      (o.maxTwilightPoints = i.readUshort(t, n)),
                      (n += 2),
                      (o.maxStorage = i.readUshort(t, n)),
                      (n += 2),
                      (o.maxFunctionDefs = i.readUshort(t, n)),
                      (n += 2),
                      (o.maxInstructionDefs = i.readUshort(t, n)),
                      (n += 2),
                      (o.maxStackElements = i.readUshort(t, n)),
                      (n += 2),
                      (o.maxSizeOfInstructions = i.readUshort(t, n)),
                      (n += 2),
                      (o.maxComponentElements = i.readUshort(t, n)),
                      (n += 2),
                      (o.maxComponentDepth = i.readUshort(t, n)),
                      (n += 2)),
                    o
                  );
                }),
                (e.name = {}),
                (e.name.parse = function (t, n, r) {
                  var i = e._bin,
                    o = {};
                  i.readUshort(t, n), (n += 2);
                  var s = i.readUshort(t, n);
                  (n += 2), i.readUshort(t, n);
                  for (
                    var a,
                      l = [
                        "copyright",
                        "fontFamily",
                        "fontSubfamily",
                        "ID",
                        "fullName",
                        "version",
                        "postScriptName",
                        "trademark",
                        "manufacturer",
                        "designer",
                        "description",
                        "urlVendor",
                        "urlDesigner",
                        "licence",
                        "licenceURL",
                        "---",
                        "typoFamilyName",
                        "typoSubfamilyName",
                        "compatibleFull",
                        "sampleText",
                        "postScriptCID",
                        "wwsFamilyName",
                        "wwsSubfamilyName",
                        "lightPalette",
                        "darkPalette",
                      ],
                      u = (n += 2),
                      c = 0;
                    c < s;
                    c++
                  ) {
                    var h = i.readUshort(t, n);
                    n += 2;
                    var d = i.readUshort(t, n);
                    n += 2;
                    var p = i.readUshort(t, n);
                    n += 2;
                    var f = i.readUshort(t, n);
                    n += 2;
                    var m = i.readUshort(t, n);
                    n += 2;
                    var v = i.readUshort(t, n);
                    n += 2;
                    var g,
                      _ = l[f],
                      b = u + 12 * s + v;
                    if (0 == h) g = i.readUnicode(t, b, m / 2);
                    else if (3 == h && 0 == d) g = i.readUnicode(t, b, m / 2);
                    else if (0 == d) g = i.readASCII(t, b, m);
                    else if (1 == d) g = i.readUnicode(t, b, m / 2);
                    else if (3 == d) g = i.readUnicode(t, b, m / 2);
                    else {
                      if (1 != h) throw "unknown encoding " + d + ", platformID: " + h;
                      (g = i.readASCII(t, b, m)),
                        console.debug("reading unknown MAC encoding " + d + " as ASCII");
                    }
                    var y = "p" + h + "," + p.toString(16);
                    null == o[y] && (o[y] = {}), (o[y][void 0 !== _ ? _ : f] = g), (o[y]._lang = p);
                  }
                  for (var x in o)
                    if (null != o[x].postScriptName && 1033 == o[x]._lang) return o[x];
                  for (var x in o) if (null != o[x].postScriptName && 0 == o[x]._lang) return o[x];
                  for (var x in o)
                    if (null != o[x].postScriptName && 3084 == o[x]._lang) return o[x];
                  for (var x in o) if (null != o[x].postScriptName) return o[x];
                  for (var x in o) {
                    a = x;
                    break;
                  }
                  return console.debug("returning name table with languageID " + o[a]._lang), o[a];
                }),
                (e["OS/2"] = {}),
                (e["OS/2"].parse = function (t, n, r) {
                  var i = e._bin.readUshort(t, n);
                  n += 2;
                  var o = {};
                  if (0 == i) e["OS/2"].version0(t, n, o);
                  else if (1 == i) e["OS/2"].version1(t, n, o);
                  else if (2 == i || 3 == i || 4 == i) e["OS/2"].version2(t, n, o);
                  else {
                    if (5 != i) throw "unknown OS/2 table version: " + i;
                    e["OS/2"].version5(t, n, o);
                  }
                  return o;
                }),
                (e["OS/2"].version0 = function (t, n, r) {
                  var i = e._bin;
                  return (
                    (r.xAvgCharWidth = i.readShort(t, n)),
                    (n += 2),
                    (r.usWeightClass = i.readUshort(t, n)),
                    (n += 2),
                    (r.usWidthClass = i.readUshort(t, n)),
                    (n += 2),
                    (r.fsType = i.readUshort(t, n)),
                    (n += 2),
                    (r.ySubscriptXSize = i.readShort(t, n)),
                    (n += 2),
                    (r.ySubscriptYSize = i.readShort(t, n)),
                    (n += 2),
                    (r.ySubscriptXOffset = i.readShort(t, n)),
                    (n += 2),
                    (r.ySubscriptYOffset = i.readShort(t, n)),
                    (n += 2),
                    (r.ySuperscriptXSize = i.readShort(t, n)),
                    (n += 2),
                    (r.ySuperscriptYSize = i.readShort(t, n)),
                    (n += 2),
                    (r.ySuperscriptXOffset = i.readShort(t, n)),
                    (n += 2),
                    (r.ySuperscriptYOffset = i.readShort(t, n)),
                    (n += 2),
                    (r.yStrikeoutSize = i.readShort(t, n)),
                    (n += 2),
                    (r.yStrikeoutPosition = i.readShort(t, n)),
                    (n += 2),
                    (r.sFamilyClass = i.readShort(t, n)),
                    (n += 2),
                    (r.panose = i.readBytes(t, n, 10)),
                    (n += 10),
                    (r.ulUnicodeRange1 = i.readUint(t, n)),
                    (n += 4),
                    (r.ulUnicodeRange2 = i.readUint(t, n)),
                    (n += 4),
                    (r.ulUnicodeRange3 = i.readUint(t, n)),
                    (n += 4),
                    (r.ulUnicodeRange4 = i.readUint(t, n)),
                    (n += 4),
                    (r.achVendID = [
                      i.readInt8(t, n),
                      i.readInt8(t, n + 1),
                      i.readInt8(t, n + 2),
                      i.readInt8(t, n + 3),
                    ]),
                    (n += 4),
                    (r.fsSelection = i.readUshort(t, n)),
                    (n += 2),
                    (r.usFirstCharIndex = i.readUshort(t, n)),
                    (n += 2),
                    (r.usLastCharIndex = i.readUshort(t, n)),
                    (n += 2),
                    (r.sTypoAscender = i.readShort(t, n)),
                    (n += 2),
                    (r.sTypoDescender = i.readShort(t, n)),
                    (n += 2),
                    (r.sTypoLineGap = i.readShort(t, n)),
                    (n += 2),
                    (r.usWinAscent = i.readUshort(t, n)),
                    (n += 2),
                    (r.usWinDescent = i.readUshort(t, n)),
                    n + 2
                  );
                }),
                (e["OS/2"].version1 = function (t, n, r) {
                  var i = e._bin;
                  return (
                    (n = e["OS/2"].version0(t, n, r)),
                    (r.ulCodePageRange1 = i.readUint(t, n)),
                    (n += 4),
                    (r.ulCodePageRange2 = i.readUint(t, n)),
                    n + 4
                  );
                }),
                (e["OS/2"].version2 = function (t, n, r) {
                  var i = e._bin;
                  return (
                    (n = e["OS/2"].version1(t, n, r)),
                    (r.sxHeight = i.readShort(t, n)),
                    (n += 2),
                    (r.sCapHeight = i.readShort(t, n)),
                    (n += 2),
                    (r.usDefault = i.readUshort(t, n)),
                    (n += 2),
                    (r.usBreak = i.readUshort(t, n)),
                    (n += 2),
                    (r.usMaxContext = i.readUshort(t, n)),
                    n + 2
                  );
                }),
                (e["OS/2"].version5 = function (t, n, r) {
                  var i = e._bin;
                  return (
                    (n = e["OS/2"].version2(t, n, r)),
                    (r.usLowerOpticalPointSize = i.readUshort(t, n)),
                    (n += 2),
                    (r.usUpperOpticalPointSize = i.readUshort(t, n)),
                    n + 2
                  );
                }),
                (e.post = {}),
                (e.post.parse = function (t, n, r) {
                  var i = e._bin,
                    o = {};
                  return (
                    (o.version = i.readFixed(t, n)),
                    (n += 4),
                    (o.italicAngle = i.readFixed(t, n)),
                    (n += 4),
                    (o.underlinePosition = i.readShort(t, n)),
                    (n += 2),
                    (o.underlineThickness = i.readShort(t, n)),
                    (n += 2),
                    o
                  );
                }),
                null == e && (e = {}),
                null == e.U && (e.U = {}),
                (e.U.codeToGlyph = function (t, e) {
                  var n = t.cmap,
                    r = -1;
                  if (
                    (null != n.p0e4
                      ? (r = n.p0e4)
                      : null != n.p3e1
                        ? (r = n.p3e1)
                        : null != n.p1e0
                          ? (r = n.p1e0)
                          : null != n.p0e3 && (r = n.p0e3),
                    -1 == r)
                  )
                    throw "no familiar platform and encoding!";
                  var i = n.tables[r];
                  if (0 == i.format) return e >= i.map.length ? 0 : i.map[e];
                  if (4 == i.format) {
                    for (var o = -1, s = 0; s < i.endCount.length; s++)
                      if (e <= i.endCount[s]) {
                        o = s;
                        break;
                      }
                    return -1 == o || i.startCount[o] > e
                      ? 0
                      : 65535 &
                          (0 != i.idRangeOffset[o]
                            ? i.glyphIdArray[
                                e -
                                  i.startCount[o] +
                                  (i.idRangeOffset[o] >> 1) -
                                  (i.idRangeOffset.length - o)
                              ]
                            : e + i.idDelta[o]);
                  }
                  if (12 == i.format) {
                    if (e > i.groups[i.groups.length - 1][1]) return 0;
                    for (s = 0; s < i.groups.length; s++) {
                      var a = i.groups[s];
                      if (a[0] <= e && e <= a[1]) return a[2] + (e - a[0]);
                    }
                    return 0;
                  }
                  throw "unknown cmap table format " + i.format;
                }),
                (e.U.glyphToPath = function (t, n) {
                  var r = { cmds: [], crds: [] };
                  if (t.SVG && t.SVG.entries[n]) {
                    var i = t.SVG.entries[n];
                    return null == i
                      ? r
                      : ("string" == typeof i && ((i = e.SVG.toPath(i)), (t.SVG.entries[n] = i)),
                        i);
                  }
                  if (t.CFF) {
                    var o = {
                        x: 0,
                        y: 0,
                        stack: [],
                        nStems: 0,
                        haveWidth: !1,
                        width: t.CFF.Private ? t.CFF.Private.defaultWidthX : 0,
                        open: !1,
                      },
                      s = t.CFF,
                      a = t.CFF.Private;
                    if (s.ROS) {
                      for (var l = 0; s.FDSelect[l + 2] <= n; ) l += 2;
                      a = s.FDArray[s.FDSelect[l + 1]].Private;
                    }
                    e.U._drawCFF(t.CFF.CharStrings[n], o, s, a, r);
                  } else t.glyf && e.U._drawGlyf(n, t, r);
                  return r;
                }),
                (e.U._drawGlyf = function (t, n, r) {
                  var i = n.glyf[t];
                  null == i && (i = n.glyf[t] = e.glyf._parseGlyf(n, t)),
                    null != i && (i.noc > -1 ? e.U._simpleGlyph(i, r) : e.U._compoGlyph(i, n, r));
                }),
                (e.U._simpleGlyph = function (t, n) {
                  for (var r = 0; r < t.noc; r++) {
                    for (
                      var i = 0 == r ? 0 : t.endPts[r - 1] + 1, o = t.endPts[r], s = i;
                      s <= o;
                      s++
                    ) {
                      var a = s == i ? o : s - 1,
                        l = s == o ? i : s + 1,
                        u = 1 & t.flags[s],
                        c = 1 & t.flags[a],
                        h = 1 & t.flags[l],
                        d = t.xs[s],
                        p = t.ys[s];
                      if (s == i)
                        if (u) {
                          if (!c) {
                            e.U.P.moveTo(n, d, p);
                            continue;
                          }
                          e.U.P.moveTo(n, t.xs[a], t.ys[a]);
                        } else
                          c
                            ? e.U.P.moveTo(n, t.xs[a], t.ys[a])
                            : e.U.P.moveTo(n, (t.xs[a] + d) / 2, (t.ys[a] + p) / 2);
                      u
                        ? c && e.U.P.lineTo(n, d, p)
                        : h
                          ? e.U.P.qcurveTo(n, d, p, t.xs[l], t.ys[l])
                          : e.U.P.qcurveTo(n, d, p, (d + t.xs[l]) / 2, (p + t.ys[l]) / 2);
                    }
                    e.U.P.closePath(n);
                  }
                }),
                (e.U._compoGlyph = function (t, n, r) {
                  for (var i = 0; i < t.parts.length; i++) {
                    var o = { cmds: [], crds: [] },
                      s = t.parts[i];
                    e.U._drawGlyf(s.glyphIndex, n, o);
                    for (var a = s.m, l = 0; l < o.crds.length; l += 2) {
                      var u = o.crds[l],
                        c = o.crds[l + 1];
                      r.crds.push(u * a.a + c * a.b + a.tx), r.crds.push(u * a.c + c * a.d + a.ty);
                    }
                    for (l = 0; l < o.cmds.length; l++) r.cmds.push(o.cmds[l]);
                  }
                }),
                (e.U._getGlyphClass = function (t, n) {
                  var r = e._lctf.getInterval(n, t);
                  return -1 == r ? 0 : n[r + 2];
                }),
                (e.U.getPairAdjustment = function (t, n, r) {
                  var i = 0,
                    o = !1;
                  if (t.GPOS)
                    for (
                      var s = t.GPOS, a = s.lookupList, l = s.featureList, u = [], c = 0;
                      c < l.length;
                      c++
                    ) {
                      var h = l[c];
                      if ("kern" == h.tag) {
                        o = !0;
                        for (var d = 0; d < h.tab.length; d++)
                          if (!u[h.tab[d]]) {
                            u[h.tab[d]] = !0;
                            for (var p = a[h.tab[d]], f = 0; f < p.tabs.length; f++)
                              if (null != p.tabs[f]) {
                                var m,
                                  v = p.tabs[f];
                                if (!v.coverage || -1 != (m = e._lctf.coverageIndex(v.coverage, n)))
                                  if (1 == p.ltype);
                                  else if (2 == p.ltype) {
                                    var g;
                                    if (1 == v.fmt) {
                                      var _ = v.pairsets[m];
                                      for (c = 0; c < _.length; c++) _[c].gid2 == r && (g = _[c]);
                                    } else if (2 == v.fmt) {
                                      var b = e.U._getGlyphClass(n, v.classDef1),
                                        y = e.U._getGlyphClass(r, v.classDef2);
                                      g = v.matrix[b][y];
                                    }
                                    g && g.val1 && g.val1[2] && (i += g.val1[2]),
                                      g && g.val2 && g.val2[0] && (i += g.val2[0]);
                                  }
                              }
                          }
                      }
                    }
                  if (t.kern && !o) {
                    var x = t.kern.glyph1.indexOf(n);
                    if (-1 != x) {
                      var w = t.kern.rval[x].glyph2.indexOf(r);
                      -1 != w && (i += t.kern.rval[x].vals[w]);
                    }
                  }
                  return i;
                }),
                (e.U._applySubs = function (t, n, r, i) {
                  for (var o = t.length - n - 1, s = 0; s < r.tabs.length; s++)
                    if (null != r.tabs[s]) {
                      var a,
                        l = r.tabs[s];
                      if (!l.coverage || -1 != (a = e._lctf.coverageIndex(l.coverage, t[n])))
                        if (1 == r.ltype)
                          t[n], 1 == l.fmt ? (t[n] = t[n] + l.delta) : (t[n] = l.newg[a]);
                        else if (4 == r.ltype)
                          for (var u = l.vals[a], c = 0; c < u.length; c++) {
                            var h = u[c],
                              d = h.chain.length;
                            if (!(d > o)) {
                              for (var p = !0, f = 0, m = 0; m < d; m++) {
                                for (; -1 == t[n + f + (1 + m)]; ) f++;
                                h.chain[m] != t[n + f + (1 + m)] && (p = !1);
                              }
                              if (p) {
                                for (t[n] = h.nglyph, m = 0; m < d + f; m++) t[n + m + 1] = -1;
                                break;
                              }
                            }
                          }
                        else if (5 == r.ltype && 2 == l.fmt)
                          for (
                            var v = e._lctf.getInterval(l.cDef, t[n]),
                              g = l.cDef[v + 2],
                              _ = l.scset[g],
                              b = 0;
                            b < _.length;
                            b++
                          ) {
                            var y = _[b],
                              x = y.input;
                            if (!(x.length > o)) {
                              for (p = !0, m = 0; m < x.length; m++) {
                                var w = e._lctf.getInterval(l.cDef, t[n + 1 + m]);
                                if (-1 == v && l.cDef[w + 2] != x[m]) {
                                  p = !1;
                                  break;
                                }
                              }
                              if (p) {
                                var S = y.substLookupRecords;
                                for (c = 0; c < S.length; c += 2) S[c], S[c + 1];
                              }
                            }
                          }
                        else if (6 == r.ltype && 3 == l.fmt) {
                          if (!e.U._glsCovered(t, l.backCvg, n - l.backCvg.length)) continue;
                          if (!e.U._glsCovered(t, l.inptCvg, n)) continue;
                          if (!e.U._glsCovered(t, l.ahedCvg, n + l.inptCvg.length)) continue;
                          var M = l.lookupRec;
                          for (b = 0; b < M.length; b += 2) {
                            v = M[b];
                            var T = i[M[b + 1]];
                            e.U._applySubs(t, n + v, T, i);
                          }
                        }
                    }
                }),
                (e.U._glsCovered = function (t, n, r) {
                  for (var i = 0; i < n.length; i++)
                    if (-1 == e._lctf.coverageIndex(n[i], t[r + i])) return !1;
                  return !0;
                }),
                (e.U.glyphsToPath = function (t, n, r) {
                  for (var i = { cmds: [], crds: [] }, o = 0, s = 0; s < n.length; s++) {
                    var a = n[s];
                    if (-1 != a) {
                      for (
                        var l = s < n.length - 1 && -1 != n[s + 1] ? n[s + 1] : 0,
                          u = e.U.glyphToPath(t, a),
                          c = 0;
                        c < u.crds.length;
                        c += 2
                      )
                        i.crds.push(u.crds[c] + o), i.crds.push(u.crds[c + 1]);
                      for (r && i.cmds.push(r), c = 0; c < u.cmds.length; c++)
                        i.cmds.push(u.cmds[c]);
                      r && i.cmds.push("X"),
                        (o += t.hmtx.aWidth[a]),
                        s < n.length - 1 && (o += e.U.getPairAdjustment(t, a, l));
                    }
                  }
                  return i;
                }),
                (e.U.P = {}),
                (e.U.P.moveTo = function (t, e, n) {
                  t.cmds.push("M"), t.crds.push(e, n);
                }),
                (e.U.P.lineTo = function (t, e, n) {
                  t.cmds.push("L"), t.crds.push(e, n);
                }),
                (e.U.P.curveTo = function (t, e, n, r, i, o, s) {
                  t.cmds.push("C"), t.crds.push(e, n, r, i, o, s);
                }),
                (e.U.P.qcurveTo = function (t, e, n, r, i) {
                  t.cmds.push("Q"), t.crds.push(e, n, r, i);
                }),
                (e.U.P.closePath = function (t) {
                  t.cmds.push("Z");
                }),
                (e.U._drawCFF = function (t, n, r, i, o) {
                  for (
                    var s = n.stack,
                      a = n.nStems,
                      l = n.haveWidth,
                      u = n.width,
                      c = n.open,
                      h = 0,
                      d = n.x,
                      p = n.y,
                      f = 0,
                      m = 0,
                      v = 0,
                      g = 0,
                      _ = 0,
                      b = 0,
                      y = 0,
                      x = 0,
                      w = 0,
                      S = 0,
                      M = { val: 0, size: 0 };
                    h < t.length;

                  ) {
                    e.CFF.getCharString(t, h, M);
                    var T = M.val;
                    if (((h += M.size), "o1" == T || "o18" == T))
                      s.length % 2 != 0 && !l && (u = s.shift() + i.nominalWidthX),
                        (a += s.length >> 1),
                        (s.length = 0),
                        (l = !0);
                    else if ("o3" == T || "o23" == T)
                      s.length % 2 != 0 && !l && (u = s.shift() + i.nominalWidthX),
                        (a += s.length >> 1),
                        (s.length = 0),
                        (l = !0);
                    else if ("o4" == T)
                      s.length > 1 && !l && ((u = s.shift() + i.nominalWidthX), (l = !0)),
                        c && e.U.P.closePath(o),
                        (p += s.pop()),
                        e.U.P.moveTo(o, d, p),
                        (c = !0);
                    else if ("o5" == T)
                      for (; s.length > 0; )
                        (d += s.shift()), (p += s.shift()), e.U.P.lineTo(o, d, p);
                    else if ("o6" == T || "o7" == T)
                      for (var E = s.length, A = "o6" == T, C = 0; C < E; C++) {
                        var P = s.shift();
                        A ? (d += P) : (p += P), (A = !A), e.U.P.lineTo(o, d, p);
                      }
                    else if ("o8" == T || "o24" == T) {
                      E = s.length;
                      for (var R = 0; R + 6 <= E; )
                        (f = d + s.shift()),
                          (m = p + s.shift()),
                          (v = f + s.shift()),
                          (g = m + s.shift()),
                          (d = v + s.shift()),
                          (p = g + s.shift()),
                          e.U.P.curveTo(o, f, m, v, g, d, p),
                          (R += 6);
                      "o24" == T && ((d += s.shift()), (p += s.shift()), e.U.P.lineTo(o, d, p));
                    } else {
                      if ("o11" == T) break;
                      if ("o1234" == T || "o1235" == T || "o1236" == T || "o1237" == T)
                        "o1234" == T &&
                          ((m = p),
                          (v = (f = d + s.shift()) + s.shift()),
                          (S = g = m + s.shift()),
                          (b = g),
                          (x = p),
                          (d = (y = (_ = (w = v + s.shift()) + s.shift()) + s.shift()) + s.shift()),
                          e.U.P.curveTo(o, f, m, v, g, w, S),
                          e.U.P.curveTo(o, _, b, y, x, d, p)),
                          "o1235" == T &&
                            ((f = d + s.shift()),
                            (m = p + s.shift()),
                            (v = f + s.shift()),
                            (g = m + s.shift()),
                            (w = v + s.shift()),
                            (S = g + s.shift()),
                            (_ = w + s.shift()),
                            (b = S + s.shift()),
                            (y = _ + s.shift()),
                            (x = b + s.shift()),
                            (d = y + s.shift()),
                            (p = x + s.shift()),
                            s.shift(),
                            e.U.P.curveTo(o, f, m, v, g, w, S),
                            e.U.P.curveTo(o, _, b, y, x, d, p)),
                          "o1236" == T &&
                            ((f = d + s.shift()),
                            (m = p + s.shift()),
                            (v = f + s.shift()),
                            (S = g = m + s.shift()),
                            (b = g),
                            (y = (_ = (w = v + s.shift()) + s.shift()) + s.shift()),
                            (x = b + s.shift()),
                            (d = y + s.shift()),
                            e.U.P.curveTo(o, f, m, v, g, w, S),
                            e.U.P.curveTo(o, _, b, y, x, d, p)),
                          "o1237" == T &&
                            ((f = d + s.shift()),
                            (m = p + s.shift()),
                            (v = f + s.shift()),
                            (g = m + s.shift()),
                            (w = v + s.shift()),
                            (S = g + s.shift()),
                            (_ = w + s.shift()),
                            (b = S + s.shift()),
                            (y = _ + s.shift()),
                            (x = b + s.shift()),
                            Math.abs(y - d) > Math.abs(x - p)
                              ? (d = y + s.shift())
                              : (p = x + s.shift()),
                            e.U.P.curveTo(o, f, m, v, g, w, S),
                            e.U.P.curveTo(o, _, b, y, x, d, p));
                      else if ("o14" == T) {
                        if (
                          (s.length > 0 && !l && ((u = s.shift() + r.nominalWidthX), (l = !0)),
                          4 == s.length)
                        ) {
                          var L = s.shift(),
                            k = s.shift(),
                            O = s.shift(),
                            D = s.shift(),
                            I = e.CFF.glyphBySE(r, O),
                            U = e.CFF.glyphBySE(r, D);
                          e.U._drawCFF(r.CharStrings[I], n, r, i, o),
                            (n.x = L),
                            (n.y = k),
                            e.U._drawCFF(r.CharStrings[U], n, r, i, o);
                        }
                        c && (e.U.P.closePath(o), (c = !1));
                      } else if ("o19" == T || "o20" == T)
                        s.length % 2 != 0 && !l && (u = s.shift() + i.nominalWidthX),
                          (a += s.length >> 1),
                          (s.length = 0),
                          (l = !0),
                          (h += (a + 7) >> 3);
                      else if ("o21" == T)
                        s.length > 2 && !l && ((u = s.shift() + i.nominalWidthX), (l = !0)),
                          (p += s.pop()),
                          (d += s.pop()),
                          c && e.U.P.closePath(o),
                          e.U.P.moveTo(o, d, p),
                          (c = !0);
                      else if ("o22" == T)
                        s.length > 1 && !l && ((u = s.shift() + i.nominalWidthX), (l = !0)),
                          (d += s.pop()),
                          c && e.U.P.closePath(o),
                          e.U.P.moveTo(o, d, p),
                          (c = !0);
                      else if ("o25" == T) {
                        for (; s.length > 6; )
                          (d += s.shift()), (p += s.shift()), e.U.P.lineTo(o, d, p);
                        (f = d + s.shift()),
                          (m = p + s.shift()),
                          (v = f + s.shift()),
                          (g = m + s.shift()),
                          (d = v + s.shift()),
                          (p = g + s.shift()),
                          e.U.P.curveTo(o, f, m, v, g, d, p);
                      } else if ("o26" == T)
                        for (s.length % 2 && (d += s.shift()); s.length > 0; )
                          (f = d),
                            (m = p + s.shift()),
                            (d = v = f + s.shift()),
                            (p = (g = m + s.shift()) + s.shift()),
                            e.U.P.curveTo(o, f, m, v, g, d, p);
                      else if ("o27" == T)
                        for (s.length % 2 && (p += s.shift()); s.length > 0; )
                          (m = p),
                            (v = (f = d + s.shift()) + s.shift()),
                            (g = m + s.shift()),
                            (d = v + s.shift()),
                            (p = g),
                            e.U.P.curveTo(o, f, m, v, g, d, p);
                      else if ("o10" == T || "o29" == T) {
                        var F = "o10" == T ? i : r;
                        if (0 == s.length) console.debug("error: empty stack");
                        else {
                          var N = s.pop(),
                            B = F.Subrs[N + F.Bias];
                          (n.x = d),
                            (n.y = p),
                            (n.nStems = a),
                            (n.haveWidth = l),
                            (n.width = u),
                            (n.open = c),
                            e.U._drawCFF(B, n, r, i, o),
                            (d = n.x),
                            (p = n.y),
                            (a = n.nStems),
                            (l = n.haveWidth),
                            (u = n.width),
                            (c = n.open);
                        }
                      } else if ("o30" == T || "o31" == T) {
                        var V = s.length,
                          z = ((R = 0), "o31" == T);
                        for (R += V - (E = -3 & V); R < E; )
                          z
                            ? ((m = p),
                              (v = (f = d + s.shift()) + s.shift()),
                              (p = (g = m + s.shift()) + s.shift()),
                              E - R == 5 ? ((d = v + s.shift()), R++) : (d = v),
                              (z = !1))
                            : ((f = d),
                              (m = p + s.shift()),
                              (v = f + s.shift()),
                              (g = m + s.shift()),
                              (d = v + s.shift()),
                              E - R == 5 ? ((p = g + s.shift()), R++) : (p = g),
                              (z = !0)),
                            e.U.P.curveTo(o, f, m, v, g, d, p),
                            (R += 4);
                      } else {
                        if ("o" == (T + "").charAt(0))
                          throw (console.debug("Unknown operation: " + T, t), T);
                        s.push(T);
                      }
                    }
                  }
                  (n.x = d),
                    (n.y = p),
                    (n.nStems = a),
                    (n.haveWidth = l),
                    (n.width = u),
                    (n.open = c);
                });
              var n = e,
                r = { Typr: n };
              return (
                (t.Typr = n),
                (t.default = r),
                Object.defineProperty(t, "__esModule", { value: !0 }),
                t
              );
            })({}).Typr
          );
        },
        function () {
          return (function (t) {
            var e = Uint8Array,
              n = Uint16Array,
              r = Uint32Array,
              i = new e([
                0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5,
                0, 0, 0, 0,
              ]),
              o = new e([
                0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11,
                12, 12, 13, 13, 0, 0,
              ]),
              s = new e([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
              a = function (t, e) {
                for (var i = new n(31), o = 0; o < 31; ++o) i[o] = e += 1 << t[o - 1];
                var s = new r(i[30]);
                for (o = 1; o < 30; ++o)
                  for (var a = i[o]; a < i[o + 1]; ++a) s[a] = ((a - i[o]) << 5) | o;
                return [i, s];
              },
              l = a(i, 2),
              u = l[0],
              c = l[1];
            (u[28] = 258), (c[258] = 28);
            for (var h = a(o, 0)[0], d = new n(32768), p = 0; p < 32768; ++p) {
              var f = ((43690 & p) >>> 1) | ((21845 & p) << 1);
              (f =
                ((61680 & (f = ((52428 & f) >>> 2) | ((13107 & f) << 2))) >>> 4) |
                ((3855 & f) << 4)),
                (d[p] = (((65280 & f) >>> 8) | ((255 & f) << 8)) >>> 1);
            }
            var m = function (t, e, r) {
                for (var i = t.length, o = 0, s = new n(e); o < i; ++o) ++s[t[o] - 1];
                var a,
                  l = new n(e);
                for (o = 0; o < e; ++o) l[o] = (l[o - 1] + s[o - 1]) << 1;
                if (r) {
                  a = new n(1 << e);
                  var u = 15 - e;
                  for (o = 0; o < i; ++o)
                    if (t[o])
                      for (
                        var c = (o << 4) | t[o],
                          h = e - t[o],
                          p = l[t[o] - 1]++ << h,
                          f = p | ((1 << h) - 1);
                        p <= f;
                        ++p
                      )
                        a[d[p] >>> u] = c;
                } else
                  for (a = new n(i), o = 0; o < i; ++o)
                    t[o] && (a[o] = d[l[t[o] - 1]++] >>> (15 - t[o]));
                return a;
              },
              v = new e(288);
            for (p = 0; p < 144; ++p) v[p] = 8;
            for (p = 144; p < 256; ++p) v[p] = 9;
            for (p = 256; p < 280; ++p) v[p] = 7;
            for (p = 280; p < 288; ++p) v[p] = 8;
            var g = new e(32);
            for (p = 0; p < 32; ++p) g[p] = 5;
            var _ = m(v, 9, 1),
              b = m(g, 5, 1),
              y = function (t) {
                for (var e = t[0], n = 1; n < t.length; ++n) t[n] > e && (e = t[n]);
                return e;
              },
              x = function (t, e, n) {
                var r = (e / 8) | 0;
                return ((t[r] | (t[r + 1] << 8)) >> (7 & e)) & n;
              },
              w = function (t, e) {
                var n = (e / 8) | 0;
                return (t[n] | (t[n + 1] << 8) | (t[n + 2] << 16)) >> (7 & e);
              },
              S = [
                "unexpected EOF",
                "invalid block type",
                "invalid length/literal",
                "invalid distance",
                "stream finished",
                "no stream handler",
                ,
                "no callback",
                "invalid UTF-8 data",
                "extra field too long",
                "date not in range 1980-2099",
                "filename too long",
                "stream finishing",
                "invalid zip data",
              ],
              M = function (t, e, n) {
                var r = new Error(e || S[t]);
                if (((r.code = t), Error.captureStackTrace && Error.captureStackTrace(r, M), !n))
                  throw r;
                return r;
              },
              T = function (t, a, l) {
                var c = t.length;
                if (!c || (l && !l.l && c < 5)) return a || new e(0);
                var d = !a || l,
                  p = !l || l.i;
                l || (l = {}), a || (a = new e(3 * c));
                var f,
                  v = function (t) {
                    var n = a.length;
                    if (t > n) {
                      var r = new e(Math.max(2 * n, t));
                      r.set(a), (a = r);
                    }
                  },
                  g = l.f || 0,
                  S = l.p || 0,
                  T = l.b || 0,
                  E = l.l,
                  A = l.d,
                  C = l.m,
                  P = l.n,
                  R = 8 * c;
                do {
                  if (!E) {
                    l.f = g = x(t, S, 1);
                    var L = x(t, S + 1, 3);
                    if (((S += 3), !L)) {
                      var k = t[(H = (((f = S) / 8) | 0) + (7 & f && 1) + 4) - 4] | (t[H - 3] << 8),
                        O = H + k;
                      if (O > c) {
                        p && M(0);
                        break;
                      }
                      d && v(T + k), a.set(t.subarray(H, O), T), (l.b = T += k), (l.p = S = 8 * O);
                      continue;
                    }
                    if (1 == L) (E = _), (A = b), (C = 9), (P = 5);
                    else if (2 == L) {
                      var D = x(t, S, 31) + 257,
                        I = x(t, S + 10, 15) + 4,
                        U = D + x(t, S + 5, 31) + 1;
                      S += 14;
                      for (var F = new e(U), N = new e(19), B = 0; B < I; ++B)
                        N[s[B]] = x(t, S + 3 * B, 7);
                      S += 3 * I;
                      var V = y(N),
                        z = (1 << V) - 1,
                        G = m(N, V, 1);
                      for (B = 0; B < U; ) {
                        var H,
                          j = G[x(t, S, z)];
                        if (((S += 15 & j), (H = j >>> 4) < 16)) F[B++] = H;
                        else {
                          var W = 0,
                            K = 0;
                          for (
                            16 == H
                              ? ((K = 3 + x(t, S, 3)), (S += 2), (W = F[B - 1]))
                              : 17 == H
                                ? ((K = 3 + x(t, S, 7)), (S += 3))
                                : 18 == H && ((K = 11 + x(t, S, 127)), (S += 7));
                            K--;

                          )
                            F[B++] = W;
                        }
                      }
                      var q = F.subarray(0, D),
                        X = F.subarray(D);
                      (C = y(q)), (P = y(X)), (E = m(q, C, 1)), (A = m(X, P, 1));
                    } else M(1);
                    if (S > R) {
                      p && M(0);
                      break;
                    }
                  }
                  d && v(T + 131072);
                  for (var Y = (1 << C) - 1, $ = (1 << P) - 1, Z = S; ; Z = S) {
                    var J = (W = E[w(t, S) & Y]) >>> 4;
                    if ((S += 15 & W) > R) {
                      p && M(0);
                      break;
                    }
                    if ((W || M(2), J < 256)) a[T++] = J;
                    else {
                      if (256 == J) {
                        (Z = S), (E = null);
                        break;
                      }
                      var Q = J - 254;
                      if (J > 264) {
                        var tt = i[(B = J - 257)];
                        (Q = x(t, S, (1 << tt) - 1) + u[B]), (S += tt);
                      }
                      var et = A[w(t, S) & $],
                        nt = et >>> 4;
                      if (
                        (et || M(3),
                        (S += 15 & et),
                        (X = h[nt]),
                        nt > 3 && ((tt = o[nt]), (X += w(t, S) & ((1 << tt) - 1)), (S += tt)),
                        S > R)
                      ) {
                        p && M(0);
                        break;
                      }
                      d && v(T + 131072);
                      for (var rt = T + Q; T < rt; T += 4)
                        (a[T] = a[T - X]),
                          (a[T + 1] = a[T + 1 - X]),
                          (a[T + 2] = a[T + 2 - X]),
                          (a[T + 3] = a[T + 3 - X]);
                      T = rt;
                    }
                  }
                  (l.l = E), (l.p = Z), (l.b = T), E && ((g = 1), (l.m = C), (l.d = A), (l.n = P));
                } while (!g);
                return T == a.length
                  ? a
                  : (function (t, i, o) {
                      (null == i || i < 0) && (i = 0),
                        (null == o || o > t.length) && (o = t.length);
                      var s = new (t instanceof n ? n : t instanceof r ? r : e)(o - i);
                      return s.set(t.subarray(i, o)), s;
                    })(a, 0, T);
              },
              E = new e(0),
              A = "undefined" != typeof TextDecoder && new TextDecoder();
            try {
              A.decode(E, { stream: !0 });
            } catch (t) {}
            return (
              (t.convert_streams = function (t) {
                var e = new DataView(t),
                  n = 0;
                function r() {
                  var t = e.getUint16(n);
                  return (n += 2), t;
                }
                function i() {
                  var t = e.getUint32(n);
                  return (n += 4), t;
                }
                function o(t) {
                  g.setUint16(_, t), (_ += 2);
                }
                function s(t) {
                  g.setUint32(_, t), (_ += 4);
                }
                for (
                  var a = {
                      signature: i(),
                      flavor: i(),
                      length: i(),
                      numTables: r(),
                      reserved: r(),
                      totalSfntSize: i(),
                      majorVersion: r(),
                      minorVersion: r(),
                      metaOffset: i(),
                      metaLength: i(),
                      metaOrigLength: i(),
                      privOffset: i(),
                      privLength: i(),
                    },
                    l = 0;
                  Math.pow(2, l) <= a.numTables;

                )
                  l++;
                l--;
                for (
                  var u = 16 * Math.pow(2, l), c = 16 * a.numTables - u, h = 12, d = [], p = 0;
                  p < a.numTables;
                  p++
                )
                  d.push({
                    tag: i(),
                    offset: i(),
                    compLength: i(),
                    origLength: i(),
                    origChecksum: i(),
                  }),
                    (h += 16);
                var f,
                  m = new Uint8Array(
                    12 +
                      16 * d.length +
                      d.reduce(function (t, e) {
                        return t + e.origLength + 4;
                      }, 0),
                  ),
                  v = m.buffer,
                  g = new DataView(v),
                  _ = 0;
                return (
                  s(a.flavor),
                  o(a.numTables),
                  o(u),
                  o(l),
                  o(c),
                  d.forEach(function (t) {
                    s(t.tag),
                      s(t.origChecksum),
                      s(h),
                      s(t.origLength),
                      (t.outOffset = h),
                      (h += t.origLength) % 4 != 0 && (h += 4 - (h % 4));
                  }),
                  d.forEach(function (e) {
                    var n,
                      r = t.slice(e.offset, e.offset + e.compLength);
                    if (e.compLength != e.origLength) {
                      var i = new Uint8Array(e.origLength);
                      (n = new Uint8Array(r, 2)), T(n, i);
                    } else i = new Uint8Array(r);
                    m.set(i, e.outOffset);
                    var o = 0;
                    (h = e.outOffset + e.origLength) % 4 != 0 && (o = 4 - (h % 4)),
                      m.set(new Uint8Array(o).buffer, e.outOffset + e.origLength),
                      (f = h + o);
                  }),
                  v.slice(0, f)
                );
              }),
              Object.defineProperty(t, "__esModule", { value: !0 }),
              t
            );
          })({}).convert_streams;
        },
        function (t, e) {
          const n = { M: 2, L: 2, Q: 4, C: 6, Z: 0 },
            r = {
              C: "18g,ca,368,1kz",
              D: "17k,6,2,2+4,5+c,2+6,2+1,10+1,9+f,j+11,2+1,a,2,2+1,15+2,3,j+2,6+3,2+8,2,2,2+1,w+a,4+e,3+3,2,3+2,3+5,23+w,2f+4,3,2+9,2,b,2+3,3,1k+9,6+1,3+1,2+2,2+d,30g,p+y,1,1+1g,f+x,2,sd2+1d,jf3+4,f+3,2+4,2+2,b+3,42,2,4+2,2+1,2,3,t+1,9f+w,2,el+2,2+g,d+2,2l,2+1,5,3+1,2+1,2,3,6,16wm+1v",
              R: "17m+3,2,2,6+3,m,15+2,2+2,h+h,13,3+8,2,2,3+1,2,p+1,x,5+4,5,a,2,2,3,u,c+2,g+1,5,2+1,4+1,5j,6+1,2,b,2+2,f,2+1,1s+2,2,3+1,7,1ez0,2,2+1,4+4,b,4,3,b,42,2+2,4,3,2+1,2,o+3,ae,ep,x,2o+2,3+1,3,5+1,6",
              L: "x9u,jff,a,fd,jv",
              T: "4t,gj+33,7o+4,1+1,7c+18,2,2+1,2+1,2,21+a,2,1b+k,h,2u+6,3+5,3+1,2+3,y,2,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,3,7,6+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+d,1,1+1,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,ek,3+1,r+4,1e+4,6+5,2p+c,1+3,1,1+2,1+b,2db+2,3y,2p+v,ff+3,30+1,n9x,1+2,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,5s,6y+2,ea,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+9,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2,2b+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,470+8,at4+4,1o+6,t5,1s+3,2a,f5l+1,2+3,43o+2,a+7,1+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,1,gzau,v+2n,3l+6n",
            };
          let i;
          function o(t) {
            if (!i) {
              const t = { R: 2, L: 1, D: 4, C: 16, U: 32, T: 8 };
              i = new Map();
              for (let e in r) {
                let n = 0;
                r[e].split(",").forEach((r) => {
                  let [o, s] = r.split("+");
                  (o = parseInt(o, 36)), (s = s ? parseInt(s, 36) : 0), i.set((n += o), t[e]);
                  for (let r = s; r--; ) i.set(++n, t[e]);
                });
              }
            }
            return i.get(t) || 32;
          }
          const s = [null, "isol", "init", "fina", "medi"];
          function a(t) {
            const e = new Uint8Array(t.length);
            let n = 32,
              r = 1,
              i = -1;
            for (let s = 0; s < t.length; s++) {
              const a = t.codePointAt(s);
              let l = 0 | o(a),
                u = 1;
              8 & l ||
                (21 & n
                  ? 22 & l
                    ? ((u = 3), (1 !== r && 3 !== r) || e[i]++)
                    : 33 & l && ((2 !== r && 4 !== r) || e[i]--)
                  : 34 & n && ((2 !== r && 4 !== r) || e[i]--),
                (r = e[s] = u),
                (n = l),
                (i = s),
                a > 65535 && s++);
            }
            return e;
          }
          function l(e) {
            const r = Object.create(null),
              i = {
                unitsPerEm: e.head.unitsPerEm,
                ascender: e.hhea.ascender,
                descender: e.hhea.descender,
                forEachGlyph(o, l, u, c) {
                  let h = 0;
                  const d = (1 / i.unitsPerEm) * l,
                    p = (function (e, n) {
                      const r = [];
                      for (let i = 0; i < n.length; i++) {
                        const o = n.codePointAt(i);
                        o > 65535 && i++, r.push(t.U.codeToGlyph(e, o));
                      }
                      const i = e.GSUB;
                      if (i) {
                        const { lookupList: e, featureList: o } = i;
                        let l;
                        const u = /^(rlig|liga|mset|isol|init|fina|medi|half|pres|blws)$/,
                          c = [];
                        o.forEach((i) => {
                          if (u.test(i.tag))
                            for (let o = 0; o < i.tab.length; o++) {
                              if (c[i.tab[o]]) continue;
                              c[i.tab[o]] = !0;
                              const u = e[i.tab[o]],
                                h = /^(isol|init|fina|medi)$/.test(i.tag);
                              h && !l && (l = a(n));
                              for (let n = 0; n < r.length; n++)
                                (l && h && s[l[n]] !== i.tag) || t.U._applySubs(r, n, u, e);
                            }
                        });
                      }
                      return r;
                    })(e, o);
                  let f = 0,
                    m = -1;
                  return (
                    p.forEach((i, s) => {
                      if (-1 !== i) {
                        let o = r[i];
                        if (!o) {
                          const { cmds: s, crds: a } = t.U.glyphToPath(e, i);
                          let l,
                            u,
                            c,
                            h,
                            d = "",
                            p = 0;
                          for (let t = 0, e = s.length; t < e; t++) {
                            const e = n[s[t]];
                            d += s[t];
                            for (let t = 1; t <= e; t++) d += (t > 1 ? "," : "") + a[p++];
                          }
                          if (a.length) {
                            (l = u = 1 / 0), (c = h = -1 / 0);
                            for (let t = 0, e = a.length; t < e; t += 2) {
                              let e = a[t],
                                n = a[t + 1];
                              e < l && (l = e),
                                n < u && (u = n),
                                e > c && (c = e),
                                n > h && (h = n);
                            }
                          } else l = c = u = h = 0;
                          o = r[i] = {
                            index: i,
                            advanceWidth: e.hmtx.aWidth[i],
                            xMin: l,
                            yMin: u,
                            xMax: c,
                            yMax: h,
                            path: d,
                            pathCommandCount: s.length,
                          };
                        }
                        -1 !== m && (h += t.U.getPairAdjustment(e, m, i) * d),
                          c.call(null, o, h, f),
                          o.advanceWidth && (h += o.advanceWidth * d),
                          u && (h += u * l),
                          (m = i);
                      }
                      f += o.codePointAt(f) > 65535 ? 2 : 1;
                    }),
                    h
                  );
                },
              };
            return i;
          }
          return function (n) {
            const r = new Uint8Array(n, 0, 4),
              i = t._bin.readASCII(r, 0, 4);
            if ("wOFF" === i) n = e(n);
            else if ("wOF2" === i) throw new Error("woff2 fonts not supported");
            return l(t.parse(n)[0]);
          };
        },
      ],
      init(t, e, n) {
        return n(t(), e());
      },
    }),
    z = {
      defaultFontURL: "https://fonts.gstatic.com/s/roboto/v18/KFOmCnqEu92Fr1Mu4mxM.woff",
      sdfGlyphSize: 64,
      sdfMargin: 1 / 16,
      sdfExponent: 9,
      textureWidth: 2048,
    },
    G = new r.Ilk();
  let H = !1;
  function j() {
    return (self.performance || Date).now();
  }
  const W = Object.create(null);
  function K(t, e) {
    (H = !0), (t = Y({}, t));
    const n = j();
    if (
      ((t.font = (function (t) {
        $ || ($ = "undefined" == typeof document ? {} : document.createElement("a"));
        return ($.href = t), $.href;
      })(t.font || z.defaultFontURL)),
      (t.text = "" + t.text),
      (t.sdfGlyphSize = t.sdfGlyphSize || z.sdfGlyphSize),
      null != t.colorRanges)
    ) {
      let e = {};
      for (let n in t.colorRanges)
        if (t.colorRanges.hasOwnProperty(n)) {
          let r = t.colorRanges[n];
          "number" != typeof r && (r = G.set(r).getHex()), (e[n] = r);
        }
      t.colorRanges = e;
    }
    Object.freeze(t);
    const { textureWidth: i, sdfExponent: o } = z,
      { sdfGlyphSize: a } = t,
      l = (i / a) * 4;
    let u = W[a];
    if (!u) {
      const t = document.createElement("canvas");
      (t.width = i),
        (t.height = (256 * a) / l),
        (u = W[a] =
          {
            glyphCount: 0,
            sdfGlyphSize: a,
            sdfCanvas: t,
            sdfTexture: new r.xEZ(t, void 0, void 0, void 0, r.wem, r.wem),
            contextLost: !1,
            glyphsByFont: new Map(),
          }),
        (u.sdfTexture.generateMipmaps = !1),
        (function (t) {
          const e = t.sdfCanvas;
          e.addEventListener("webglcontextlost", (e) => {
            console.log("Context Lost", e), e.preventDefault(), (t.contextLost = !0);
          }),
            e.addEventListener("webglcontextrestored", (e) => {
              console.log("Context Restored", e), (t.contextLost = !1);
              const n = [];
              t.glyphsByFont.forEach((e) => {
                e.forEach((e) => {
                  n.push(q(e, t, !0));
                });
              }),
                s.all(n).then(() => {
                  Z(t), (t.sdfTexture.needsUpdate = !0);
                });
            });
        })(u);
    }
    const { sdfTexture: c, sdfCanvas: h } = u;
    let d = u.glyphsByFont.get(t.font);
    d || u.glyphsByFont.set(t.font, (d = new Map())),
      Q(t).then((r) => {
        const { glyphIds: p, glyphPositions: f, fontSize: m, unitsPerEm: v, timings: g } = r,
          _ = [],
          b = new Float32Array(4 * p.length),
          y = m / v;
        let x = 0,
          w = 0;
        const S = j();
        p.forEach((t, e) => {
          let n = d.get(t);
          if (!n) {
            const { path: e, pathBounds: i } = r.glyphData[t],
              o = (Math.max(i[2] - i[0], i[3] - i[1]) / a) * (z.sdfMargin * a + 0.5),
              s = u.glyphCount++,
              l = [i[0] - o, i[1] - o, i[2] + o, i[3] + o];
            d.set(t, (n = { path: e, atlasIndex: s, sdfViewBox: l })), _.push(n);
          }
          const { sdfViewBox: i } = n,
            o = f[w++],
            s = f[w++];
          (b[x++] = o + i[0] * y),
            (b[x++] = s + i[1] * y),
            (b[x++] = o + i[2] * y),
            (b[x++] = s + i[3] * y),
            (p[e] = n.atlasIndex);
        }),
          (g.quads = (g.quads || 0) + (j() - S));
        const M = j();
        g.sdf = {};
        const T = h.height,
          E = Math.ceil(u.glyphCount / l),
          A = Math.pow(2, Math.ceil(Math.log2(E * a)));
        A > T && (console.info(`Increasing SDF texture size ${T}->${A}`), B(h, i, A), c.dispose()),
          s
            .all(
              _.map((e) =>
                q(e, u, t.gpuAccelerateSDF).then(({ timing: t }) => {
                  g.sdf[e.atlasIndex] = t;
                }),
              ),
            )
            .then(() => {
              _.length && !u.contextLost && (Z(u), (c.needsUpdate = !0)),
                (g.sdfTotal = j() - M),
                (g.total = j() - n),
                e(
                  Object.freeze({
                    parameters: t,
                    sdfTexture: c,
                    sdfGlyphSize: a,
                    sdfExponent: o,
                    glyphBounds: b,
                    glyphAtlasIndices: p,
                    glyphColors: r.glyphColors,
                    caretPositions: r.caretPositions,
                    caretHeight: r.caretHeight,
                    chunkedBounds: r.chunkedBounds,
                    ascender: r.ascender,
                    descender: r.descender,
                    lineHeight: r.lineHeight,
                    topBaseline: r.topBaseline,
                    blockBounds: r.blockBounds,
                    visibleBounds: r.visibleBounds,
                    timings: r.timings,
                    get totalBounds() {
                      return (
                        console.log("totalBounds deprecated, use blockBounds instead"),
                        r.blockBounds
                      );
                    },
                    get totalBlockSize() {
                      console.log("totalBlockSize deprecated, use blockBounds instead");
                      const [t, e, n, i] = r.blockBounds;
                      return [n - t, i - e];
                    },
                  }),
                );
            });
      }),
      s.all([]).then(() => {
        var t;
        u.contextLost || (t = h)._warm || (I.webgl.isSupported(t), (t._warm = !0));
      });
  }
  function q(
    { path: t, atlasIndex: e, sdfViewBox: n },
    { sdfGlyphSize: r, sdfCanvas: i, contextLost: o },
    s,
  ) {
    if (o) return Promise.resolve({ timing: -1 });
    const { textureWidth: a, sdfExponent: l } = z,
      u = Math.max(n[2] - n[0], n[3] - n[1]),
      c = Math.floor(e / 4);
    return (function (t, e, n, r, i, o, s, a, l, u, c = !0) {
      return c
        ? F(t, e, n, r, i, o, s, a, l, u).then(
            null,
            (c) => (
              U || (console.warn("WebGL SDF generation failed, falling back to JS", c), (U = !0)),
              N(t, e, n, r, i, o, s, a, l, u)
            ),
          )
        : N(t, e, n, r, i, o, s, a, l, u);
    })(r, r, t, n, u, l, i, (c % (a / r)) * r, Math.floor(c / (a / r)) * r, e % 4, s);
  }
  function X({ font: t, characters: e, sdfGlyphSize: n }, r) {
    K({ font: t, sdfGlyphSize: n, text: Array.isArray(e) ? e.join("\n") : "" + e }, r);
  }
  function Y(t, e) {
    for (let n in e) e.hasOwnProperty(n) && (t[n] = e[n]);
    return t;
  }
  let $;
  function Z(t) {
    if ("function" != typeof createImageBitmap) {
      console.info("Safari<15: applying SDF canvas workaround");
      const { sdfCanvas: e, sdfTexture: n } = t,
        { width: r, height: i } = e,
        o = t.sdfCanvas.getContext("webgl");
      let s = n.image.data;
      (s && s.length === r * i * 4) ||
        ((s = new Uint8Array(r * i * 4)),
        (n.image = { width: r, height: i, data: s }),
        (n.flipY = !1),
        (n.isDataTexture = !0)),
        o.readPixels(0, 0, r, i, o.RGBA, o.UNSIGNED_BYTE, s);
    }
  }
  const J = m({
      name: "Typesetter",
      dependencies: [
        z,
        V,
        function (t, e, n) {
          const { defaultFontURL: r } = n,
            i = Object.create(null),
            o = 1 / 0,
            s =
              /[\u00AD\u034F\u061C\u115F-\u1160\u17B4-\u17B5\u180B-\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFF8]/,
            a = /[\s\-\u007C\u00AD\u2010\u2012-\u2014\u2027\u2056\u2E17\u2E40]/;
          function l(e, n) {
            e || (e = r);
            let o = i[e];
            o
              ? o.pending
                ? o.pending.push(n)
                : n(o)
              : ((i[e] = { pending: [n] }),
                (function (e, n) {
                  !(function i() {
                    const o = (t) => {
                      console.error(
                        `Failure loading font ${e}${e === r ? "" : "; trying fallback"}`,
                        t,
                      ),
                        e !== r && ((e = r), i());
                    };
                    try {
                      const r = new XMLHttpRequest();
                      r.open("get", e, !0),
                        (r.responseType = "arraybuffer"),
                        (r.onload = function () {
                          if (r.status >= 400) o(new Error(r.statusText));
                          else if (r.status > 0)
                            try {
                              const e = t(r.response);
                              n(e);
                            } catch (t) {
                              o(t);
                            }
                        }),
                        (r.onerror = o),
                        r.send();
                    } catch (t) {
                      o(t);
                    }
                  })();
                })(e, (t) => {
                  let n = i[e].pending;
                  (i[e] = t), n.forEach((e) => e(t));
                }));
          }
          function u(
            {
              text: t = "",
              font: n = r,
              sdfGlyphSize: i = 64,
              fontSize: u = 1,
              letterSpacing: f = 0,
              lineHeight: m = "normal",
              maxWidth: v = o,
              direction: g,
              textAlign: _ = "left",
              textIndent: b = 0,
              whiteSpace: y = "normal",
              overflowWrap: x = "normal",
              anchorX: w = 0,
              anchorY: S = 0,
              includeCaretPositions: M = !1,
              chunkedBoundsSize: T = 8192,
              colorRanges: E = null,
            },
            A,
            C = !1,
          ) {
            const P = d(),
              R = { fontLoad: 0, typesetting: 0 };
            t.indexOf("\r") > -1 &&
              (console.info("Typesetter: got text with \\r chars; normalizing to \\n"),
              (t = t.replace(/\r\n/g, "\n").replace(/\r/g, "\n"))),
              (u = +u),
              (f = +f),
              (v = +v),
              (m = m || "normal"),
              (b = +b),
              l(n, (n) => {
                const r = isFinite(v);
                let i = null,
                  l = null,
                  L = null,
                  k = null,
                  O = null,
                  D = null,
                  I = null,
                  U = 0,
                  F = 0,
                  N = "nowrap" !== y;
                const { ascender: B, descender: V, unitsPerEm: z } = n;
                R.fontLoad = d() - P;
                const G = d(),
                  H = u / z;
                "normal" === m && (m = (B - V) / z);
                const j = ((m *= u) - (B - V) * H) / 2,
                  W = -(B * H + j),
                  K = Math.min(m, (B - V) * H),
                  q = ((B + V) / 2) * H - K / 2;
                let X = b,
                  Y = new p();
                const $ = [Y];
                n.forEachGlyph(t, u, f, (e, n, i) => {
                  const o = t.charAt(i),
                    l = e.advanceWidth * H,
                    c = Y.count;
                  let h;
                  if (
                    ("isEmpty" in e ||
                      ((e.isWhitespace = !!o && /\s/.test(o)),
                      (e.canBreakAfter = !!o && a.test(o)),
                      (e.isEmpty = e.xMin === e.xMax || e.yMin === e.yMax || s.test(o))),
                    e.isWhitespace || e.isEmpty || F++,
                    N && r && !e.isWhitespace && n + l + X > v && c)
                  ) {
                    if (Y.glyphAt(c - 1).glyphObj.canBreakAfter) (h = new p()), (X = -n);
                    else
                      for (let t = c; t--; ) {
                        if (0 === t && "break-word" === x) {
                          (h = new p()), (X = -n);
                          break;
                        }
                        if (Y.glyphAt(t).glyphObj.canBreakAfter) {
                          h = Y.splitAt(t + 1);
                          const e = h.glyphAt(0).x;
                          X -= e;
                          for (let t = h.count; t--; ) h.glyphAt(t).x -= e;
                          break;
                        }
                      }
                    h && ((Y.isSoftWrapped = !0), (Y = h), $.push(Y), (U = v));
                  }
                  let d = Y.glyphAt(Y.count);
                  (d.glyphObj = e),
                    (d.x = n + X),
                    (d.width = l),
                    (d.charIndex = i),
                    "\n" === o && ((Y = new p()), $.push(Y), (X = -(n + l + f * u) + b));
                }),
                  $.forEach((t) => {
                    for (let e = t.count; e--; ) {
                      let { glyphObj: n, x: r, width: i } = t.glyphAt(e);
                      if (!n.isWhitespace)
                        return (t.width = r + i), void (t.width > U && (U = t.width));
                    }
                  });
                let Z = 0,
                  J = 0;
                if (
                  (w &&
                    ("number" == typeof w
                      ? (Z = -w)
                      : "string" == typeof w &&
                        (Z =
                          -U *
                          ("left" === w ? 0 : "center" === w ? 0.5 : "right" === w ? 1 : c(w)))),
                  S)
                )
                  if ("number" == typeof S) J = -S;
                  else if ("string" == typeof S) {
                    let t = $.length * m;
                    J =
                      "top" === S
                        ? 0
                        : "top-baseline" === S
                          ? -W
                          : "middle" === S
                            ? t / 2
                            : "bottom" === S
                              ? t
                              : "bottom-baseline" === S
                                ? t - j + V * H
                                : c(S) * t;
                  }
                if (!C) {
                  const r = e.getEmbeddingLevels(t, g);
                  (i = new Uint16Array(F)),
                    (l = new Float32Array(2 * F)),
                    (L = {}),
                    (D = [o, o, -1 / 0, -1 / 0]),
                    (I = []);
                  let s = W;
                  M && (O = new Float32Array(3 * t.length)), E && (k = new Uint8Array(3 * F));
                  let a,
                    u,
                    c = 0,
                    d = -1,
                    p = -1;
                  if (
                    ($.forEach((f, v) => {
                      let { count: g, width: b } = f;
                      if (g > 0) {
                        let m = 0;
                        for (let t = g; t-- && f.glyphAt(t).glyphObj.isWhitespace; ) m++;
                        let v = 0,
                          y = 0;
                        if ("center" === _) v = (U - b) / 2;
                        else if ("right" === _) v = U - b;
                        else if ("justify" === _ && f.isSoftWrapped) {
                          let t = 0;
                          for (let e = g - m; e--; ) f.glyphAt(e).glyphObj.isWhitespace && t++;
                          y = (U - b) / t;
                        }
                        if (y || v) {
                          let t = 0;
                          for (let e = 0; e < g; e++) {
                            let n = f.glyphAt(e);
                            const r = n.glyphObj;
                            (n.x += v + t),
                              0 !== y && r.isWhitespace && e < g - m && ((t += y), (n.width += y));
                          }
                        }
                        const x = e.getReorderSegments(
                          t,
                          r,
                          f.glyphAt(0).charIndex,
                          f.glyphAt(f.count - 1).charIndex,
                        );
                        for (let t = 0; t < x.length; t++) {
                          const [e, n] = x[t];
                          let r = 1 / 0,
                            i = -1 / 0;
                          for (let t = 0; t < g; t++)
                            if (f.glyphAt(t).charIndex >= e) {
                              let e = t,
                                o = t;
                              for (; o < g; o++) {
                                let t = f.glyphAt(o);
                                if (t.charIndex > n) break;
                                o < g - m &&
                                  ((r = Math.min(r, t.x)), (i = Math.max(i, t.x + t.width)));
                              }
                              for (let t = e; t < o; t++) {
                                const e = f.glyphAt(t);
                                e.x = i - (e.x + e.width - r);
                              }
                              break;
                            }
                        }
                        let w;
                        const S = (t) => (w = t);
                        for (let m = 0; m < g; m++) {
                          let v = f.glyphAt(m);
                          w = v.glyphObj;
                          const g = w.index,
                            _ = 1 & r.levels[v.charIndex];
                          if (_) {
                            const r = e.getMirroredCharacter(t[v.charIndex]);
                            r && n.forEachGlyph(r, 0, 0, S);
                          }
                          if (M) {
                            const { charIndex: t } = v,
                              e = v.x + Z,
                              n = v.x + v.width + Z;
                            (O[3 * t] = _ ? n : e),
                              (O[3 * t + 1] = _ ? e : n),
                              (O[3 * t + 2] = s + q + J);
                            const r = t - d;
                            r > 1 && h(O, d, r), (d = t);
                          }
                          if (E) {
                            const { charIndex: t } = v;
                            for (; t > p; ) p++, E.hasOwnProperty(p) && (u = E[p]);
                          }
                          if (!w.isWhitespace && !w.isEmpty) {
                            const t = c++;
                            L[g] ||
                              (L[g] = {
                                path: w.path,
                                pathBounds: [w.xMin, w.yMin, w.xMax, w.yMax],
                              });
                            const e = v.x + Z,
                              n = s + J;
                            (l[2 * t] = e), (l[2 * t + 1] = n);
                            const r = e + w.xMin * H,
                              h = n + w.yMin * H,
                              d = e + w.xMax * H,
                              p = n + w.yMax * H;
                            r < D[0] && (D[0] = r),
                              h < D[1] && (D[1] = h),
                              d > D[2] && (D[2] = d),
                              p > D[3] && (D[3] = p),
                              t % T == 0 &&
                                ((a = { start: t, end: t, rect: [o, o, -1 / 0, -1 / 0] }),
                                I.push(a)),
                              a.end++;
                            const f = a.rect;
                            if (
                              (r < f[0] && (f[0] = r),
                              h < f[1] && (f[1] = h),
                              d > f[2] && (f[2] = d),
                              p > f[3] && (f[3] = p),
                              (i[t] = g),
                              E)
                            ) {
                              const e = 3 * t;
                              (k[e] = (u >> 16) & 255),
                                (k[e + 1] = (u >> 8) & 255),
                                (k[e + 2] = 255 & u);
                            }
                          }
                        }
                      }
                      s -= m;
                    }),
                    O)
                  ) {
                    const e = t.length - d;
                    e > 1 && h(O, d, e);
                  }
                }
                (R.typesetting = d() - G),
                  A({
                    glyphIds: i,
                    glyphPositions: l,
                    glyphData: L,
                    caretPositions: O,
                    caretHeight: K,
                    glyphColors: k,
                    chunkedBounds: I,
                    fontSize: u,
                    unitsPerEm: z,
                    ascender: B * H,
                    descender: V * H,
                    lineHeight: m,
                    topBaseline: W,
                    blockBounds: [Z, J - $.length * m, Z + U, J],
                    visibleBounds: D,
                    timings: R,
                  });
              });
          }
          function c(t) {
            let e = t.match(/^([\d.]+)%$/),
              n = e ? parseFloat(e[1]) : NaN;
            return isNaN(n) ? 0 : n / 100;
          }
          function h(t, e, n) {
            const r = t[3 * e],
              i = t[3 * e + 1],
              o = t[3 * e + 2],
              s = (i - r) / n;
            for (let i = 0; i < n; i++) {
              const n = 3 * (e + i);
              (t[n] = r + s * i), (t[n + 1] = r + s * (i + 1)), (t[n + 2] = o);
            }
          }
          function d() {
            return (self.performance || Date).now();
          }
          function p() {
            this.data = [];
          }
          const f = ["glyphObj", "x", "width", "charIndex"];
          return (
            (p.prototype = {
              width: 0,
              isSoftWrapped: !1,
              get count() {
                return Math.ceil(this.data.length / f.length);
              },
              glyphAt(t) {
                let e = p.flyweight;
                return (e.data = this.data), (e.index = t), e;
              },
              splitAt(t) {
                let e = new p();
                return (e.data = this.data.splice(t * f.length)), e;
              },
            }),
            (p.flyweight = f.reduce(
              (t, e, n, r) => (
                Object.defineProperty(t, e, {
                  get() {
                    return this.data[this.index * f.length + n];
                  },
                  set(t) {
                    this.data[this.index * f.length + n] = t;
                  },
                }),
                t
              ),
              { data: null, index: 0 },
            )),
            {
              typeset: u,
              measure: function (t, e) {
                u(
                  t,
                  (t) => {
                    const [n, r, i, o] = t.blockBounds;
                    e({ width: i - n, height: o - r });
                  },
                  { metricsOnly: !0 },
                );
              },
              loadFont: l,
            }
          );
        },
        y,
      ],
      init(t, e, n, r) {
        const { defaultFontURL: i } = t;
        return n(e, r(), { defaultFontURL: i });
      },
    }),
    Q = m({
      name: "Typesetter",
      dependencies: [J, _],
      init(t, e) {
        return function (n) {
          const r = new e();
          return t.typeset(n, r.resolve), r;
        };
      },
      getTransferables(t) {
        const e = [t.glyphPositions.buffer, t.glyphIds.buffer];
        return (
          t.caretPositions && e.push(t.caretPositions.buffer),
          t.glyphColors && e.push(t.glyphColors.buffer),
          e
        );
      },
    });
  const tt = (() => {
    const t = {};
    const e = "aTroikaGlyphIndex";
    class n extends r.L5s {
      constructor() {
        super(),
          (this.detail = 1),
          (this.curveRadius = 0),
          (this.groups = [
            { start: 0, count: 1 / 0, materialIndex: 0 },
            { start: 0, count: 1 / 0, materialIndex: 1 },
          ]),
          (this.boundingSphere = new r.aLr()),
          (this.boundingBox = new r.ZzF());
      }
      computeBoundingSphere() {}
      computeBoundingBox() {}
      setSide(t) {
        const e = this.getIndex().count;
        this.setDrawRange(t === r._Li ? e / 2 : 0, t === r.ehD ? e : e / 2);
      }
      set detail(e) {
        if (e !== this._detail) {
          (this._detail = e), ("number" != typeof e || e < 1) && (e = 1);
          let n = (function (e) {
            let n = t[e];
            if (!n) {
              const i = new r.BKK(1, 1, e, e),
                o = i.clone(),
                s = i.attributes,
                a = o.attributes,
                l = new r.u9r(),
                u = s.uv.count;
              for (let t = 0; t < u; t++)
                (a.position.array[3 * t] *= -1), (a.normal.array[3 * t + 2] *= -1);
              ["position", "normal", "uv"].forEach((t) => {
                l.setAttribute(t, new r.a$l([...s[t].array, ...a[t].array], s[t].itemSize));
              }),
                l.setIndex([...i.index.array, ...o.index.array.map((t) => t + u)]),
                l.translate(0.5, 0.5, 0),
                (n = t[e] = l);
            }
            return n;
          })(e);
          ["position", "normal", "uv"].forEach((t) => {
            this.attributes[t] = n.attributes[t].clone();
          }),
            this.setIndex(n.getIndex().clone());
        }
      }
      get detail() {
        return this._detail;
      }
      set curveRadius(t) {
        t !== this._curveRadius && ((this._curveRadius = t), this._updateBounds());
      }
      get curveRadius() {
        return this._curveRadius;
      }
      updateGlyphs(t, n, r, s, a) {
        i(this, "aTroikaGlyphBounds", t, 4),
          i(this, e, n, 1),
          i(this, "aTroikaGlyphColor", a, 3),
          (this._blockBounds = r),
          (this._chunkedBounds = s),
          o(this, n.length),
          this._updateBounds();
      }
      _updateBounds() {
        const t = this._blockBounds;
        if (t) {
          const { curveRadius: e, boundingBox: n } = this;
          if (e) {
            const { PI: r, floor: i, min: o, max: s, sin: a, cos: l } = Math,
              u = r / 2,
              c = 2 * r,
              h = Math.abs(e),
              d = t[0] / h,
              p = t[2] / h,
              f = i((d + u) / c) !== i((p + u) / c) ? -h : o(a(d) * h, a(p) * h),
              m = i((d - u) / c) !== i((p - u) / c) ? h : s(a(d) * h, a(p) * h),
              v = i((d + r) / c) !== i((p + r) / c) ? 2 * h : s(h - l(d) * h, h - l(p) * h);
            n.min.set(f, t[1], e < 0 ? -v : 0), n.max.set(m, t[3], e < 0 ? 0 : v);
          } else n.min.set(t[0], t[1], 0), n.max.set(t[2], t[3], 0);
          n.getBoundingSphere(this.boundingSphere);
        }
      }
      applyClipRect(t) {
        let n = this.getAttribute(e).count,
          r = this._chunkedBounds;
        if (r)
          for (let e = r.length; e--; ) {
            n = r[e].end;
            let i = r[e].rect;
            if (i[1] < t.w && i[3] > t.y && i[0] < t.z && i[2] > t.x) break;
          }
        o(this, n);
      }
    }
    function i(t, e, n, i) {
      const o = t.getAttribute(e);
      n
        ? o && o.array.length === n.length
          ? (o.array.set(n), (o.needsUpdate = !0))
          : (t.setAttribute(e, new r.lb7(n, i)), delete t._maxInstanceCount, t.dispose())
        : o && t.deleteAttribute(e);
    }
    function o(t, e) {
      t[t.hasOwnProperty("instanceCount") ? "instanceCount" : "maxInstancedCount"] = e;
    }
    return (
      n.prototype.setAttribute ||
        (n.prototype.setAttribute = function (t, e) {
          return (this.attributes[t] = e), this;
        }),
      n
    );
  })();
  const et = (() => {
    const t = new r.vBJ({ color: 16777215, side: r.ehD, transparent: !0 }),
      e = 8421504,
      n = new r.yGw(),
      i = new r.Pa4(),
      o = new r.Pa4(),
      s = [],
      a = new r.Pa4(),
      l = "+x+y";
    function u(t) {
      return Array.isArray(t) ? t[0] : t;
    }
    let c = () => {
        const e = new r.Kj0(new r.BKK(1, 1), t);
        return (c = () => e), e;
      },
      h = () => {
        const e = new r.Kj0(new r.BKK(1, 1, 32, 1), t);
        return (h = () => e), e;
      };
    const d = { type: "syncstart" },
      p = { type: "synccomplete" },
      f = [
        "font",
        "fontSize",
        "letterSpacing",
        "lineHeight",
        "maxWidth",
        "overflowWrap",
        "text",
        "direction",
        "textAlign",
        "textIndent",
        "whiteSpace",
        "anchorX",
        "anchorY",
        "colorRanges",
        "sdfGlyphSize",
      ],
      m = f.concat(
        "material",
        "color",
        "depthOffset",
        "clipRect",
        "curveRadius",
        "orientation",
        "glyphGeometryDetail",
      );
    class v extends r.Kj0 {
      constructor() {
        super(new tt(), null),
          (this.text = ""),
          (this.anchorX = 0),
          (this.anchorY = 0),
          (this.curveRadius = 0),
          (this.direction = "auto"),
          (this.font = null),
          (this.fontSize = 0.1),
          (this.letterSpacing = 0),
          (this.lineHeight = "normal"),
          (this.maxWidth = 1 / 0),
          (this.overflowWrap = "normal"),
          (this.textAlign = "left"),
          (this.textIndent = 0),
          (this.whiteSpace = "normal"),
          (this.material = null),
          (this.color = null),
          (this.colorRanges = null),
          (this.outlineWidth = 0),
          (this.outlineColor = 0),
          (this.outlineOpacity = 1),
          (this.outlineBlur = 0),
          (this.outlineOffsetX = 0),
          (this.outlineOffsetY = 0),
          (this.strokeWidth = 0),
          (this.strokeColor = e),
          (this.strokeOpacity = 1),
          (this.fillOpacity = 1),
          (this.depthOffset = 0),
          (this.clipRect = null),
          (this.orientation = l),
          (this.glyphGeometryDetail = 1),
          (this.sdfGlyphSize = null),
          (this.gpuAccelerateSDF = !0),
          (this.debugSDF = !1);
      }
      sync(t) {
        this._needsSync &&
          ((this._needsSync = !1),
          this._isSyncing
            ? (this._queuedSyncs || (this._queuedSyncs = [])).push(t)
            : ((this._isSyncing = !0),
              this.dispatchEvent(d),
              K(
                {
                  text: this.text,
                  font: this.font,
                  fontSize: this.fontSize || 0.1,
                  letterSpacing: this.letterSpacing || 0,
                  lineHeight: this.lineHeight || "normal",
                  maxWidth: this.maxWidth,
                  direction: this.direction || "auto",
                  textAlign: this.textAlign,
                  textIndent: this.textIndent,
                  whiteSpace: this.whiteSpace,
                  overflowWrap: this.overflowWrap,
                  anchorX: this.anchorX,
                  anchorY: this.anchorY,
                  colorRanges: this.colorRanges,
                  includeCaretPositions: !0,
                  sdfGlyphSize: this.sdfGlyphSize,
                  gpuAccelerateSDF: this.gpuAccelerateSDF,
                },
                (e) => {
                  (this._isSyncing = !1),
                    (this._textRenderInfo = e),
                    this.geometry.updateGlyphs(
                      e.glyphBounds,
                      e.glyphAtlasIndices,
                      e.blockBounds,
                      e.chunkedBounds,
                      e.glyphColors,
                    );
                  const n = this._queuedSyncs;
                  n &&
                    ((this._queuedSyncs = null),
                    (this._needsSync = !0),
                    this.sync(() => {
                      n.forEach((t) => t && t());
                    })),
                    this.dispatchEvent(p),
                    t && t();
                },
              )));
      }
      onBeforeRender(t, e, n, i, o, s) {
        this.sync(),
          o.isTroikaTextMaterial && this._prepareForRender(o),
          (o._hadOwnSide = o.hasOwnProperty("side")),
          this.geometry.setSide((o._actualSide = o.side)),
          (o.side = r.Wl3);
      }
      onAfterRender(t, e, n, r, i, o) {
        i._hadOwnSide ? (i.side = i._actualSide) : delete i.side;
      }
      dispose() {
        this.geometry.dispose();
      }
      get textRenderInfo() {
        return this._textRenderInfo || null;
      }
      get material() {
        let e = this._derivedMaterial;
        const n =
          this._baseMaterial || this._defaultMaterial || (this._defaultMaterial = t.clone());
        if (
          ((e && e.baseMaterial === n) ||
            ((e = this._derivedMaterial =
              (function (t) {
                const e = P(t, {
                  chained: !0,
                  extensions: { derivatives: !0 },
                  uniforms: {
                    uTroikaSDFTexture: { value: null },
                    uTroikaSDFTextureSize: { value: new r.FM8() },
                    uTroikaSDFGlyphSize: { value: 0 },
                    uTroikaSDFExponent: { value: 0 },
                    uTroikaTotalBounds: { value: new r.Ltg(0, 0, 0, 0) },
                    uTroikaClipRect: { value: new r.Ltg(0, 0, 0, 0) },
                    uTroikaDistanceOffset: { value: 0 },
                    uTroikaOutlineOpacity: { value: 0 },
                    uTroikaFillOpacity: { value: 1 },
                    uTroikaPositionOffset: { value: new r.FM8() },
                    uTroikaCurveRadius: { value: 0 },
                    uTroikaBlurRadius: { value: 0 },
                    uTroikaStrokeWidth: { value: 0 },
                    uTroikaStrokeColor: { value: new r.Ilk() },
                    uTroikaStrokeOpacity: { value: 1 },
                    uTroikaOrient: { value: new r.Vkp() },
                    uTroikaUseGlyphColors: { value: !0 },
                    uTroikaSDFDebug: { value: !1 },
                  },
                  vertexDefs:
                    "\nuniform vec2 uTroikaSDFTextureSize;\nuniform float uTroikaSDFGlyphSize;\nuniform vec4 uTroikaTotalBounds;\nuniform vec4 uTroikaClipRect;\nuniform mat3 uTroikaOrient;\nuniform bool uTroikaUseGlyphColors;\nuniform float uTroikaDistanceOffset;\nuniform float uTroikaBlurRadius;\nuniform vec2 uTroikaPositionOffset;\nuniform float uTroikaCurveRadius;\nattribute vec4 aTroikaGlyphBounds;\nattribute float aTroikaGlyphIndex;\nattribute vec3 aTroikaGlyphColor;\nvarying vec2 vTroikaGlyphUV;\nvarying vec4 vTroikaTextureUVBounds;\nvarying float vTroikaTextureChannel;\nvarying vec3 vTroikaGlyphColor;\nvarying vec2 vTroikaGlyphDimensions;\n",
                  vertexTransform:
                    "\nvec4 bounds = aTroikaGlyphBounds;\nbounds.xz += uTroikaPositionOffset.x;\nbounds.yw -= uTroikaPositionOffset.y;\n\nvec4 outlineBounds = vec4(\n  bounds.xy - uTroikaDistanceOffset - uTroikaBlurRadius,\n  bounds.zw + uTroikaDistanceOffset + uTroikaBlurRadius\n);\nvec4 clippedBounds = vec4(\n  clamp(outlineBounds.xy, uTroikaClipRect.xy, uTroikaClipRect.zw),\n  clamp(outlineBounds.zw, uTroikaClipRect.xy, uTroikaClipRect.zw)\n);\n\nvec2 clippedXY = (mix(clippedBounds.xy, clippedBounds.zw, position.xy) - bounds.xy) / (bounds.zw - bounds.xy);\n\nposition.xy = mix(bounds.xy, bounds.zw, clippedXY);\n\nuv = (position.xy - uTroikaTotalBounds.xy) / (uTroikaTotalBounds.zw - uTroikaTotalBounds.xy);\n\nfloat rad = uTroikaCurveRadius;\nif (rad != 0.0) {\n  float angle = position.x / rad;\n  position.xz = vec2(sin(angle) * rad, rad - cos(angle) * rad);\n  normal.xz = vec2(sin(angle), cos(angle));\n}\n  \nposition = uTroikaOrient * position;\nnormal = uTroikaOrient * normal;\n\nvTroikaGlyphUV = clippedXY.xy;\nvTroikaGlyphDimensions = vec2(bounds[2] - bounds[0], bounds[3] - bounds[1]);\n\n\nfloat txCols = uTroikaSDFTextureSize.x / uTroikaSDFGlyphSize;\nvec2 txUvPerSquare = uTroikaSDFGlyphSize / uTroikaSDFTextureSize;\nvec2 txStartUV = txUvPerSquare * vec2(\n  mod(floor(aTroikaGlyphIndex / 4.0), txCols),\n  floor(floor(aTroikaGlyphIndex / 4.0) / txCols)\n);\nvTroikaTextureUVBounds = vec4(txStartUV, vec2(txStartUV) + txUvPerSquare);\nvTroikaTextureChannel = mod(aTroikaGlyphIndex, 4.0);\n",
                  fragmentDefs:
                    "\nuniform sampler2D uTroikaSDFTexture;\nuniform vec2 uTroikaSDFTextureSize;\nuniform float uTroikaSDFGlyphSize;\nuniform float uTroikaSDFExponent;\nuniform float uTroikaDistanceOffset;\nuniform float uTroikaFillOpacity;\nuniform float uTroikaOutlineOpacity;\nuniform float uTroikaBlurRadius;\nuniform vec3 uTroikaStrokeColor;\nuniform float uTroikaStrokeWidth;\nuniform float uTroikaStrokeOpacity;\nuniform bool uTroikaSDFDebug;\nvarying vec2 vTroikaGlyphUV;\nvarying vec4 vTroikaTextureUVBounds;\nvarying float vTroikaTextureChannel;\nvarying vec2 vTroikaGlyphDimensions;\n\nfloat troikaSdfValueToSignedDistance(float alpha) {\n  // Inverse of exponential encoding in webgl-sdf-generator\n  \n  float maxDimension = max(vTroikaGlyphDimensions.x, vTroikaGlyphDimensions.y);\n  float absDist = (1.0 - pow(2.0 * (alpha > 0.5 ? 1.0 - alpha : alpha), 1.0 / uTroikaSDFExponent)) * maxDimension;\n  float signedDist = absDist * (alpha > 0.5 ? -1.0 : 1.0);\n  return signedDist;\n}\n\nfloat troikaGlyphUvToSdfValue(vec2 glyphUV) {\n  vec2 textureUV = mix(vTroikaTextureUVBounds.xy, vTroikaTextureUVBounds.zw, glyphUV);\n  vec4 rgba = texture2D(uTroikaSDFTexture, textureUV);\n  float ch = floor(vTroikaTextureChannel + 0.5); //NOTE: can't use round() in WebGL1\n  return ch == 0.0 ? rgba.r : ch == 1.0 ? rgba.g : ch == 2.0 ? rgba.b : rgba.a;\n}\n\nfloat troikaGlyphUvToDistance(vec2 uv) {\n  return troikaSdfValueToSignedDistance(troikaGlyphUvToSdfValue(uv));\n}\n\nfloat troikaGetAADist() {\n  \n  #if defined(GL_OES_standard_derivatives) || __VERSION__ >= 300\n  return length(fwidth(vTroikaGlyphUV * vTroikaGlyphDimensions)) * 0.5;\n  #else\n  return vTroikaGlyphDimensions.x / 64.0;\n  #endif\n}\n\nfloat troikaGetFragDistValue() {\n  vec2 clampedGlyphUV = clamp(vTroikaGlyphUV, 0.5 / uTroikaSDFGlyphSize, 1.0 - 0.5 / uTroikaSDFGlyphSize);\n  float distance = troikaGlyphUvToDistance(clampedGlyphUV);\n \n  // Extrapolate distance when outside bounds:\n  distance += clampedGlyphUV == vTroikaGlyphUV ? 0.0 : \n    length((vTroikaGlyphUV - clampedGlyphUV) * vTroikaGlyphDimensions);\n\n  \n\n  return distance;\n}\n\nfloat troikaGetEdgeAlpha(float distance, float distanceOffset, float aaDist) {\n  #if defined(IS_DEPTH_MATERIAL) || defined(IS_DISTANCE_MATERIAL)\n  float alpha = step(-distanceOffset, -distance);\n  #else\n\n  float alpha = smoothstep(\n    distanceOffset + aaDist,\n    distanceOffset - aaDist,\n    distance\n  );\n  #endif\n\n  return alpha;\n}\n",
                  fragmentColorTransform:
                    "\nfloat aaDist = troikaGetAADist();\nfloat fragDistance = troikaGetFragDistValue();\nfloat edgeAlpha = uTroikaSDFDebug ?\n  troikaGlyphUvToSdfValue(vTroikaGlyphUV) :\n  troikaGetEdgeAlpha(fragDistance, uTroikaDistanceOffset, max(aaDist, uTroikaBlurRadius));\n\n#if !defined(IS_DEPTH_MATERIAL) && !defined(IS_DISTANCE_MATERIAL)\nvec4 fillRGBA = gl_FragColor;\nfillRGBA.a *= uTroikaFillOpacity;\nvec4 strokeRGBA = uTroikaStrokeWidth == 0.0 ? fillRGBA : vec4(uTroikaStrokeColor, uTroikaStrokeOpacity);\nif (fillRGBA.a == 0.0) fillRGBA.rgb = strokeRGBA.rgb;\ngl_FragColor = mix(fillRGBA, strokeRGBA, smoothstep(\n  -uTroikaStrokeWidth - aaDist,\n  -uTroikaStrokeWidth + aaDist,\n  fragDistance\n));\ngl_FragColor.a *= edgeAlpha;\n#endif\n\nif (edgeAlpha == 0.0) {\n  discard;\n}\n",
                  customRewriter({ vertexShader: t, fragmentShader: e }) {
                    let n = /\buniform\s+vec3\s+diffuse\b/;
                    return (
                      n.test(e) &&
                        ((e = e
                          .replace(n, "varying vec3 vTroikaGlyphColor")
                          .replace(/\bdiffuse\b/g, "vTroikaGlyphColor")),
                        n.test(t) ||
                          (t = t.replace(
                            x,
                            "uniform vec3 diffuse;\n$&\nvTroikaGlyphColor = uTroikaUseGlyphColors ? aTroikaGlyphColor / 255.0 : diffuse;\n",
                          ))),
                      { vertexShader: t, fragmentShader: e }
                    );
                  },
                });
                return (
                  (e.transparent = !0),
                  Object.defineProperties(e, {
                    isTroikaTextMaterial: { value: !0 },
                    shadowSide: {
                      get() {
                        return this.side;
                      },
                      set() {},
                    },
                  }),
                  e
                );
              })(n)),
            n.addEventListener("dispose", function t() {
              n.removeEventListener("dispose", t), e.dispose();
            })),
          this.outlineWidth || this.outlineBlur || this.outlineOffsetX || this.outlineOffsetY)
        ) {
          let t = e._outlineMtl;
          return (
            t ||
              ((t = e._outlineMtl = Object.create(e, { id: { value: e.id + 0.1 } })),
              (t.isTextOutlineMaterial = !0),
              (t.depthWrite = !1),
              (t.map = null),
              e.addEventListener("dispose", function n() {
                e.removeEventListener("dispose", n), t.dispose();
              })),
            [t, e]
          );
        }
        return e;
      }
      set material(t) {
        t && t.isTroikaTextMaterial
          ? ((this._derivedMaterial = t), (this._baseMaterial = t.baseMaterial))
          : (this._baseMaterial = t);
      }
      get glyphGeometryDetail() {
        return this.geometry.detail;
      }
      set glyphGeometryDetail(t) {
        this.geometry.detail = t;
      }
      get curveRadius() {
        return this.geometry.curveRadius;
      }
      set curveRadius(t) {
        this.geometry.curveRadius = t;
      }
      get customDepthMaterial() {
        return u(this.material).getDepthMaterial();
      }
      get customDistanceMaterial() {
        return u(this.material).getDistanceMaterial();
      }
      _prepareForRender(t) {
        const s = t.isTextOutlineMaterial,
          u = t.uniforms,
          c = this.textRenderInfo;
        if (c) {
          const { sdfTexture: t, blockBounds: n } = c;
          (u.uTroikaSDFTexture.value = t),
            u.uTroikaSDFTextureSize.value.set(t.image.width, t.image.height),
            (u.uTroikaSDFGlyphSize.value = c.sdfGlyphSize),
            (u.uTroikaSDFExponent.value = c.sdfExponent),
            u.uTroikaTotalBounds.value.fromArray(n),
            (u.uTroikaUseGlyphColors.value = !s && !!c.glyphColors);
          let r,
            i,
            o,
            a = 0,
            l = 0,
            h = 0,
            d = 0,
            p = 0;
          if (s) {
            let {
              outlineWidth: t,
              outlineOffsetX: e,
              outlineOffsetY: n,
              outlineBlur: i,
              outlineOpacity: o,
            } = this;
            (a = this._parsePercent(t) || 0),
              (l = Math.max(0, this._parsePercent(i) || 0)),
              (r = o),
              (d = this._parsePercent(e) || 0),
              (p = this._parsePercent(n) || 0);
          } else
            (h = Math.max(0, this._parsePercent(this.strokeWidth) || 0)),
              h &&
                ((o = this.strokeColor),
                u.uTroikaStrokeColor.value.set(null == o ? e : o),
                (i = this.strokeOpacity),
                null == i && (i = 1)),
              (r = this.fillOpacity);
          (u.uTroikaDistanceOffset.value = a),
            u.uTroikaPositionOffset.value.set(d, p),
            (u.uTroikaBlurRadius.value = l),
            (u.uTroikaStrokeWidth.value = h),
            (u.uTroikaStrokeOpacity.value = i),
            (u.uTroikaFillOpacity.value = null == r ? 1 : r),
            (u.uTroikaCurveRadius.value = this.curveRadius || 0);
          let f = this.clipRect;
          if (f && Array.isArray(f) && 4 === f.length) u.uTroikaClipRect.value.fromArray(f);
          else {
            const t = 100 * (this.fontSize || 0.1);
            u.uTroikaClipRect.value.set(n[0] - t, n[1] - t, n[2] + t, n[3] + t);
          }
          this.geometry.applyClipRect(u.uTroikaClipRect.value);
        }
        (u.uTroikaSDFDebug.value = !!this.debugSDF),
          (t.polygonOffset = !!this.depthOffset),
          (t.polygonOffsetFactor = t.polygonOffsetUnits = this.depthOffset || 0);
        const h = s ? this.outlineColor || 0 : this.color;
        if (null == h) delete t.color;
        else {
          const e = t.hasOwnProperty("color") ? t.color : (t.color = new r.Ilk());
          (h === e._input && "object" != typeof h) || e.set((e._input = h));
        }
        let d = this.orientation || l;
        if (d !== t._orientation) {
          let e = u.uTroikaOrient.value;
          d = d.replace(/[^-+xyz]/g, "");
          let r = d !== l && d.match(/^([-+])([xyz])([-+])([xyz])$/);
          if (r) {
            let [, t, s, l, u] = r;
            (i.set(0, 0, 0)[s] = "-" === t ? 1 : -1),
              (o.set(0, 0, 0)[u] = "-" === l ? -1 : 1),
              n.lookAt(a, i.cross(o), o),
              e.setFromMatrix4(n);
          } else e.identity();
          t._orientation = d;
        }
      }
      _parsePercent(t) {
        if ("string" == typeof t) {
          let e = t.match(/^(-?[\d.]+)%$/),
            n = e ? parseFloat(e[1]) : NaN;
          t = (isNaN(n) ? 0 : n / 100) * this.fontSize;
        }
        return t;
      }
      localPositionToTextCoords(t, e = new r.FM8()) {
        e.copy(t);
        const n = this.curveRadius;
        return n && (e.x = Math.atan2(t.x, Math.abs(n) - Math.abs(t.z)) * Math.abs(n)), e;
      }
      worldPositionToTextCoords(t, e = new r.FM8()) {
        return i.copy(t), this.localPositionToTextCoords(this.worldToLocal(i), e);
      }
      raycast(t, e) {
        const { textRenderInfo: n, curveRadius: r } = this;
        if (n) {
          const i = n.blockBounds,
            o = r ? h() : c(),
            a = o.geometry,
            { position: l, uv: u } = a.attributes;
          for (let t = 0; t < u.count; t++) {
            let e = i[0] + u.getX(t) * (i[2] - i[0]);
            const n = i[1] + u.getY(t) * (i[3] - i[1]);
            let o = 0;
            r && ((o = r - Math.cos(e / r) * r), (e = Math.sin(e / r) * r)), l.setXYZ(t, e, n, o);
          }
          (a.boundingSphere = this.geometry.boundingSphere),
            (a.boundingBox = this.geometry.boundingBox),
            (o.matrixWorld = this.matrixWorld),
            (o.material.side = this.material.side),
            (s.length = 0),
            o.raycast(t, s);
          for (let t = 0; t < s.length; t++) (s[t].object = this), e.push(s[t]);
        }
      }
      copy(t) {
        const e = this.geometry;
        return (
          super.copy(t),
          (this.geometry = e),
          m.forEach((e) => {
            this[e] = t[e];
          }),
          this
        );
      }
      clone() {
        return new this.constructor().copy(this);
      }
    }
    f.forEach((t) => {
      const e = "_private_" + t;
      Object.defineProperty(v.prototype, t, {
        get() {
          return this[e];
        },
        set(t) {
          t !== this[e] && ((this[e] = t), (this._needsSync = !0));
        },
      });
    });
    let g = !1;
    return (
      Object.defineProperty(v.prototype, "anchor", {
        get() {
          return this._deprecated_anchor;
        },
        set(t) {
          (this._deprecated_anchor = t),
            g ||
              (console.warn(
                "TextMesh: `anchor` has been deprecated; use `anchorX` and `anchorY` instead.",
              ),
              (g = !0)),
            Array.isArray(t)
              ? ((this.anchorX = 100 * (+t[0] || 0) + "%"),
                (this.anchorY = 100 * (+t[1] || 0) + "%"))
              : (this.anchorX = this.anchorY = 0);
        },
      }),
      v
    );
  })();
  new WeakMap();
  new WeakMap();
};

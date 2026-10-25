// source: 3329.js lines 6553-6849
let xi,
    yi,
    wi,
    Pi = /(?:\r|\n|\t\t)/g,
    bi = /(?:\s\s+)/g,
    Si = (e) => yi.getComputedStyle(e),
    Ti = Array.isArray,
    _i = [].slice,
    Mi = (e, t) => {
      let i;
      return Ti(e)
        ? e
        : "string" == (i = typeof e) && !t && e
          ? _i.call(xi.querySelectorAll(e), 0)
          : e && "object" === i && "length" in e
            ? _i.call(e, 0)
            : e
              ? [e]
              : [];
    },
    Ci = (e) => "absolute" === e.position || !0 === e.absolute,
    ji = (e, t) => {
      let i,
        s = t.length;
      for (; --s > -1; ) if (((i = t[s]), e.substr(0, i.length) === i)) return i.length;
    },
    Ai = (e = "", t) => {
      let i = ~e.indexOf("++"),
        s = 1;
      return (
        i && (e = e.split("++").join("")),
        () =>
          "<" +
          t +
          " style='position:relative;display:inline-block;'" +
          (e ? " class='" + e + (i ? s++ : "") + "'>" : ">")
      );
    },
    Li = (e, t, i) => {
      let s = e.nodeType;
      if (1 === s || 9 === s || 11 === s) for (e = e.firstChild; e; e = e.nextSibling) Li(e, t, i);
      else (3 !== s && 4 !== s) || (e.nodeValue = e.nodeValue.split(t).join(i));
    },
    Ei = (e, t) => {
      let i = t.length;
      for (; --i > -1; ) e.push(t[i]);
    },
    Oi = (e, t, i) => {
      let s;
      for (; e && e !== t; ) {
        if (((s = e._next || e.nextSibling), s)) return s.textContent.charAt(0) === i;
        e = e.parentNode || e._parent;
      }
    },
    Ri = (e) => {
      let t,
        i,
        s = Mi(e.childNodes),
        o = s.length;
      for (t = 0; t < o; t++)
        (i = s[t]),
          i._isSplit
            ? Ri(i)
            : (t && 3 === i.previousSibling.nodeType
                ? (i.previousSibling.nodeValue +=
                    3 === i.nodeType ? i.nodeValue : i.firstChild.nodeValue)
                : 3 !== i.nodeType && e.insertBefore(i.firstChild, i),
              e.removeChild(i));
    },
    ki = (e, t) => parseFloat(t[e]) || 0,
    Ii = (e, t, i, s, o, n, r) => {
      let a,
        l,
        c,
        h,
        u,
        d,
        m,
        p,
        f,
        g,
        v,
        x,
        y = Si(e),
        w = ki("paddingLeft", y),
        P = -999,
        b = ki("borderBottomWidth", y) + ki("borderTopWidth", y),
        S = ki("borderLeftWidth", y) + ki("borderRightWidth", y),
        T = ki("paddingTop", y) + ki("paddingBottom", y),
        _ = ki("paddingLeft", y) + ki("paddingRight", y),
        M = 0.2 * ki("fontSize", y),
        C = y.textAlign,
        j = [],
        A = [],
        L = [],
        E = t.wordDelimiter || " ",
        O = t.tag ? t.tag : t.span ? "span" : "div",
        R = t.type || t.split || "chars,words,lines",
        k = o && ~R.indexOf("lines") ? [] : null,
        I = ~R.indexOf("words"),
        F = ~R.indexOf("chars"),
        D = Ci(t),
        z = t.linesClass,
        G = ~(z || "").indexOf("++"),
        U = [];
      for (
        G && (z = z.split("++").join("")),
          l = e.getElementsByTagName("*"),
          c = l.length,
          u = [],
          a = 0;
        a < c;
        a++
      )
        u[a] = l[a];
      if (k || D)
        for (a = 0; a < c; a++)
          (h = u[a]),
            (d = h.parentNode === e),
            (d || D || (F && !I)) &&
              ((x = h.offsetTop),
              k &&
                d &&
                Math.abs(x - P) > M &&
                ("BR" !== h.nodeName || 0 === a) &&
                ((m = []), k.push(m), (P = x)),
              D &&
                ((h._x = h.offsetLeft),
                (h._y = x),
                (h._w = h.offsetWidth),
                (h._h = h.offsetHeight)),
              k &&
                (((h._isSplit && d) ||
                  (!F && d) ||
                  (I && d) ||
                  (!I && h.parentNode.parentNode === e && !h.parentNode._isSplit)) &&
                  (m.push(h), (h._x -= w), Oi(h, e, E) && (h._wordEnd = !0)),
                "BR" === h.nodeName &&
                  ((h.nextSibling && "BR" === h.nextSibling.nodeName) || 0 === a) &&
                  k.push([])));
      for (a = 0; a < c; a++)
        (h = u[a]),
          (d = h.parentNode === e),
          "BR" !== h.nodeName
            ? (D &&
                ((f = h.style),
                I || d || ((h._x += h.parentNode._x), (h._y += h.parentNode._y)),
                (f.left = h._x + "px"),
                (f.top = h._y + "px"),
                (f.position = "absolute"),
                (f.display = "block"),
                (f.width = h._w + 1 + "px"),
                (f.height = h._h + "px")),
              !I && F
                ? h._isSplit
                  ? ((h._next = h.nextSibling), h.parentNode.appendChild(h))
                  : h.parentNode._isSplit
                    ? ((h._parent = h.parentNode),
                      !h.previousSibling && h.firstChild && (h.firstChild._isFirst = !0),
                      h.nextSibling &&
                        " " === h.nextSibling.textContent &&
                        !h.nextSibling.nextSibling &&
                        U.push(h.nextSibling),
                      (h._next = h.nextSibling && h.nextSibling._isFirst ? null : h.nextSibling),
                      h.parentNode.removeChild(h),
                      u.splice(a--, 1),
                      c--)
                    : d ||
                      ((x = !h.nextSibling && Oi(h.parentNode, e, E)),
                      h.parentNode._parent && h.parentNode._parent.appendChild(h),
                      x && h.parentNode.appendChild(xi.createTextNode(" ")),
                      "span" === O && (h.style.display = "inline"),
                      j.push(h))
                : h.parentNode._isSplit && !h._isSplit && "" !== h.innerHTML
                  ? A.push(h)
                  : F && !h._isSplit && ("span" === O && (h.style.display = "inline"), j.push(h)))
            : k || D
              ? (h.parentNode && h.parentNode.removeChild(h), u.splice(a--, 1), c--)
              : I || e.appendChild(h);
      for (a = U.length; --a > -1; ) U[a].parentNode.removeChild(U[a]);
      if (k) {
        for (
          D &&
            ((g = xi.createElement(O)),
            e.appendChild(g),
            (v = g.offsetWidth + "px"),
            (x = g.offsetParent === e ? 0 : e.offsetLeft),
            e.removeChild(g)),
            f = e.style.cssText,
            e.style.cssText = "display:none;";
          e.firstChild;

        )
          e.removeChild(e.firstChild);
        for (p = " " === E && (!D || (!I && !F)), a = 0; a < k.length; a++) {
          for (
            m = k[a],
              g = xi.createElement(O),
              g.style.cssText =
                "display:block;text-align:" + C + ";position:" + (D ? "absolute;" : "relative;"),
              z && (g.className = z + (G ? a + 1 : "")),
              L.push(g),
              c = m.length,
              l = 0;
            l < c;
            l++
          )
            "BR" !== m[l].nodeName &&
              ((h = m[l]),
              g.appendChild(h),
              p && h._wordEnd && g.appendChild(xi.createTextNode(" ")),
              D &&
                (0 === l && ((g.style.top = h._y + "px"), (g.style.left = w + x + "px")),
                (h.style.top = "0px"),
                x && (h.style.left = h._x - x + "px")));
          0 === c
            ? (g.innerHTML = "&nbsp;")
            : I || F || (Ri(g), Li(g, String.fromCharCode(160), " ")),
            D && ((g.style.width = v), (g.style.height = h._h + "px")),
            e.appendChild(g);
        }
        e.style.cssText = f;
      }
      D &&
        (r > e.clientHeight &&
          ((e.style.height = r - T + "px"), e.clientHeight < r && (e.style.height = r + b + "px")),
        n > e.clientWidth &&
          ((e.style.width = n - _ + "px"), e.clientWidth < n && (e.style.width = n + S + "px"))),
        Ei(i, j),
        I && Ei(s, A),
        Ei(o, L);
    },
    Fi = (e, t, i, s) => {
      let o,
        n,
        r,
        a,
        l,
        c,
        h,
        u = t.tag ? t.tag : t.span ? "span" : "div",
        d = ~(t.type || t.split || "chars,words,lines").indexOf("chars"),
        m = Ci(t),
        p = t.wordDelimiter || " ",
        f = " " !== p ? "" : m ? "&#173; " : " ",
        g = "</" + u + ">",
        v = 1,
        x = t.specialChars ? ("function" == typeof t.specialChars ? t.specialChars : ji) : null,
        y = xi.createElement("div"),
        w = e.parentNode;
      for (
        w.insertBefore(y, e),
          y.textContent = e.nodeValue,
          w.removeChild(e),
          o = vi((e = y)),
          c = -1 !== o.indexOf("<"),
          !1 !== t.reduceWhiteSpace && (o = o.replace(bi, " ").replace(Pi, "")),
          c && (o = o.split("<").join("{{LT}}")),
          a = o.length,
          n = (" " === o.charAt(0) ? f : "") + i(),
          r = 0;
        r < a;
        r++
      )
        if (((l = o.charAt(r)), x && (h = x(o.substr(r), t.specialChars))))
          (l = o.substr(r, h || 1)),
            (n += d && " " !== l ? s() + l + "</" + u + ">" : l),
            (r += h - 1);
        else if (l === p && o.charAt(r - 1) !== p && r) {
          for (n += v ? g : "", v = 0; o.charAt(r + 1) === p; ) (n += f), r++;
          r === a - 1 ? (n += f) : ")" !== o.charAt(r + 1) && ((n += f + i()), (v = 1));
        } else
          "{" === l && "{{LT}}" === o.substr(r, 6)
            ? ((n += d ? s() + "{{LT}}</" + u + ">" : "{{LT}}"), (r += 5))
            : (n += d && " " !== l ? s() + l + "</" + u + ">" : l);
      (e.outerHTML = n + (v ? g : "")), c && Li(w, "{{LT}}", "<");
    },
    Di = (e, t, i, s) => {
      let o,
        n,
        r = Mi(e.childNodes),
        a = r.length,
        l = Ci(t);
      if (3 !== e.nodeType || a > 1) {
        for (t.absolute = !1, o = 0; o < a; o++)
          (n = r[o]),
            (3 !== n.nodeType || /\S+/.test(n.nodeValue)) &&
              (l &&
                3 !== n.nodeType &&
                "inline" === Si(n).display &&
                ((n.style.display = "inline-block"), (n.style.position = "relative")),
              (n._isSplit = !0),
              Di(n, t, i, s));
        return (t.absolute = l), void (e._isSplit = !0);
      }
      Fi(e, t, i, s);
    };

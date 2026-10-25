// source: 3329.js lines 6850-6899
class zi {
    constructor(e, t) {
      wi || ((xi = document), (yi = window), (wi = 1)),
        (this.elements = Mi(e)),
        (this.chars = []),
        (this.words = []),
        (this.lines = []),
        (this._originals = []),
        (this.vars = t || {}),
        this.split(t);
    }
    split(e) {
      this.isSplit && this.revert(),
        (this.vars = e = e || this.vars),
        (this._originals.length = this.chars.length = this.words.length = this.lines.length = 0);
      let t,
        i,
        s,
        o = this.elements.length,
        n = e.tag ? e.tag : e.span ? "span" : "div",
        r = Ai(e.wordsClass, n),
        a = Ai(e.charsClass, n);
      for (; --o > -1; )
        (s = this.elements[o]),
          (this._originals[o] = s.innerHTML),
          (t = s.clientHeight),
          (i = s.clientWidth),
          Di(s, e, r, a),
          Ii(s, e, this.chars, this.words, this.lines, i, t);
      return (
        this.chars.reverse(), this.words.reverse(), this.lines.reverse(), (this.isSplit = !0), this
      );
    }
    revert() {
      let e = this._originals;
      if (!e) throw "revert() call wasn't scoped properly.";
      return (
        this.elements.forEach((t, i) => (t.innerHTML = e[i])),
        (this.chars = []),
        (this.words = []),
        (this.lines = []),
        (this.isSplit = !1),
        this
      );
    }
    static create(e, t) {
      return new zi(e, t);
    }
  }

zi.version = "3.0.5";

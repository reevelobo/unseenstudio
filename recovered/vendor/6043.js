// webpack module 6043
const __module = function (t, e, n) {
  "use strict";
  n.d(e, {
    C: function () {
      return r;
    },
  });
  const r = {
    enabled: !1,
    files: {},
    add: function (t, e) {
      !1 !== this.enabled && (this.files[t] = e);
    },
    get: function (t) {
      if (!1 !== this.enabled) return this.files[t];
    },
    remove: function (t) {
      delete this.files[t];
    },
    clear: function () {
      this.files = {};
    },
  };
};

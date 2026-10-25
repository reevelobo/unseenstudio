// webpack module 7392
const __module = function (t, e, n) {
  var r,
    i,
    o = n(7854),
    s = n(8113),
    a = o.process,
    l = a && a.versions,
    u = l && l.v8;
  u
    ? (i = (r = u.split("."))[0] + r[1])
    : s &&
      (!(r = s.match(/Edge\/(\d+)/)) || r[1] >= 74) &&
      (r = s.match(/Chrome\/(\d+)/)) &&
      (i = r[1]),
    (t.exports = i && +i);
};

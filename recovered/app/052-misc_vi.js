// source: 3329.js lines 6544-6552
function vi(e) {
    let t = e.nodeType,
      i = "";
    if (1 === t || 9 === t || 11 === t) {
      if ("string" == typeof e.textContent) return e.textContent;
      for (e = e.firstChild; e; e = e.nextSibling) i += vi(e);
    } else if (3 === t || 4 === t) return e.nodeValue;
    return i;
  }

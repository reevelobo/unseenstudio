// source: 3329.js lines 3261-3313
function Ae(e, t) {
    let i = e.getIndex();
    if (null === i) {
      const t = [],
        s = e.getAttribute("position");
      if (void 0 === s)
        return (
          console.error(
            "THREE.GLTFLoader.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.",
          ),
          e
        );
      for (let e = 0; e < s.count; e++) t.push(e);
      e.setIndex(t), (i = e.getIndex());
    }
    const o = i.count - 2,
      n = [];
    if (t === s.z$h)
      for (let e = 1; e <= o; e++) n.push(i.getX(0)), n.push(i.getX(e)), n.push(i.getX(e + 1));
    else
      for (let e = 0; e < o; e++)
        e % 2 == 0
          ? (n.push(i.getX(e)), n.push(i.getX(e + 1)), n.push(i.getX(e + 2)))
          : (n.push(i.getX(e + 2)), n.push(i.getX(e + 1)), n.push(i.getX(e)));
    n.length / 3 !== o &&
      console.error(
        "THREE.GLTFLoader.toTrianglesDrawMode(): Unable to generate correct amount of triangles.",
      );
    const r = e.clone();
    return r.setIndex(n), r;
  }

var Le = i(5479),
    Ee = i(7150);

const {
      read: Oe,
      KHR_DF_FLAG_ALPHA_PREMULTIPLIED: Re,
      KHR_DF_TRANSFER_SRGB: ke,
      VK_FORMAT_UNDEFINED: Ie,
      VK_FORMAT_R16_SFLOAT: Fe,
      VK_FORMAT_R16G16_SFLOAT: De,
      VK_FORMAT_R16G16B16A16_SFLOAT: ze,
      VK_FORMAT_R32_SFLOAT: Ge,
      VK_FORMAT_R32G32_SFLOAT: Ue,
      VK_FORMAT_R32G32B32A32_SFLOAT: He,
      VK_FORMAT_R8_SRGB: Ne,
      VK_FORMAT_R8_UNORM: Be,
      VK_FORMAT_R8G8_SRGB: We,
      VK_FORMAT_R8G8_UNORM: Ze,
      VK_FORMAT_R8G8B8A8_SRGB: qe,
      VK_FORMAT_R8G8B8A8_UNORM: Ve,
    } = Ee,
    Ye = new WeakMap();

let Ke = 0;

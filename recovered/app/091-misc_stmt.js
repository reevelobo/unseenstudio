// source: 3329.js lines 12135-12151
window.requestIdleCallback =
    window.requestIdleCallback ||
    function (e) {
      const t = Date.now();
      return setTimeout(() => {
        e({ didTimeout: !1, timeRemaining: () => Math.max(0, lo - (Date.now() - t)) });
      }, 1);
    };

var ho = i(1766);

const uo = {
    audio: JSON.parse(
      '{"E":{"backing":[0,30747.16553287982,true],"click":[31200,500],"contact_swoosh":[32400,4500],"hover":[37600,500],"menu_close":[38800.00000000001,1000],"menu_swoosh":[40000.00000000001,1071.020408163264],"navlinks_hover":[42200,1567.3469387755076],"new_water_projects":[44400,2500],"ratchet":[47600,61.609977324259546],"world_static":[48800,5294.8526077097495],"world-intro":[54999.99999999999,12800.000000000004],"world-loop":[68200,12799.999999999996,true]}}',
    ).E,
  };

function mo(e) {
    return e.split(".");
  }

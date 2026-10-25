// webpack module 5479
const __module = function (t, e, n) {
  "use strict";
  n.d(e, {
    h: function () {
      return r;
    },
  });
  class r {
    constructor(t = 4) {
      (this.pool = t),
        (this.queue = []),
        (this.workers = []),
        (this.workersResolve = []),
        (this.workerStatus = 0);
    }
    _initWorker(t) {
      if (!this.workers[t]) {
        const e = this.workerCreator();
        e.addEventListener("message", this._onMessage.bind(this, t)), (this.workers[t] = e);
      }
    }
    _getIdleWorker() {
      for (let t = 0; t < this.pool; t++) if (!(this.workerStatus & (1 << t))) return t;
      return -1;
    }
    _onMessage(t, e) {
      const n = this.workersResolve[t];
      if ((n && n(e), this.queue.length)) {
        const { resolve: e, msg: n, transfer: r } = this.queue.shift();
        (this.workersResolve[t] = e), this.workers[t].postMessage(n, r);
      } else this.workerStatus ^= 1 << t;
    }
    setWorkerCreator(t) {
      this.workerCreator = t;
    }
    setWorkerLimit(t) {
      this.pool = t;
    }
    postMessage(t, e) {
      return new Promise((n) => {
        const r = this._getIdleWorker();
        -1 !== r
          ? (this._initWorker(r),
            (this.workerStatus |= 1 << r),
            (this.workersResolve[r] = n),
            this.workers[r].postMessage(t, e))
          : this.queue.push({ resolve: n, msg: t, transfer: e });
      });
    }
    dispose() {
      this.workers.forEach((t) => t.terminate()),
        (this.workersResolve.length = 0),
        (this.workers.length = 0),
        (this.queue.length = 0),
        (this.workerStatus = 0);
    }
  }
};

// source: 3329.js lines 12079-12134
class co {
    constructor() {
      var e, t, i;
      (i = (e) => {
        for (
          ;
          (e.timeRemaining() > 0 || e.didTimeout) &&
          this.taskList.length &&
          this.currentTaskNumber - this.tasksCompleted < this.concurrency;

        ) {
          const e = this.taskList.shift();
          (this.currentTaskNumber += 1), e.task(), e.resolve(), (this.tasksCompleted += 1);
        }
        this.taskList.length
          ? (this.taskHandle = requestIdleCallback(this.runTaskQueue, { timeout: lo }))
          : (this.taskHandle = 0);
      }),
        (t = "runTaskQueue") in (e = this)
          ? Object.defineProperty(e, t, {
              value: i,
              enumerable: !0,
              configurable: !0,
              writable: !0,
            })
          : (e[t] = i),
        (this.taskList = []),
        (this.tasksCompleted = 0),
        (this.currentTaskNumber = 0),
        (this.taskHandle = null),
        (this.maxConcurrency = 1),
        (this.concurrency = 1),
        (this.promises = []),
        (this.finished = !1);
    }
    enqueueTask(e) {
      this.promises.push(
        new Promise((t) => {
          this.taskList.push({ task: e, resolve: t });
        }),
      ),
        this.taskHandle ||
          (this.taskHandle = requestIdleCallback(this.runTaskQueue, { timeout: lo }));
    }
    get queueFinished() {
      return (
        this.finished ||
          (this.finished = new Promise((e) => {
            Promise.all(this.promises).then(() => {
              (this.finished = !1), (this.promises = []), e();
            });
          })),
        this.finished
      );
    }
  }

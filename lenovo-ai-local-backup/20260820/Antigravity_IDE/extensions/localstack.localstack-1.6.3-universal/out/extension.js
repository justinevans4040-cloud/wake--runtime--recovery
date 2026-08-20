"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/.pnpm/ms@2.1.3/node_modules/ms/index.js
var require_ms = __commonJS({
  "node_modules/.pnpm/ms@2.1.3/node_modules/ms/index.js"(exports2, module2) {
    var s = 1e3;
    var m = s * 60;
    var h = m * 60;
    var d = h * 24;
    var w = d * 7;
    var y = d * 365.25;
    module2.exports = function(val, options) {
      options = options || {};
      var type = typeof val;
      if (type === "string" && val.length > 0) {
        return parse2(val);
      } else if (type === "number" && isFinite(val)) {
        return options.long ? fmtLong(val) : fmtShort(val);
      }
      throw new Error(
        "val is not a non-empty string or a valid number. val=" + JSON.stringify(val)
      );
    };
    function parse2(str) {
      str = String(str);
      if (str.length > 100) {
        return;
      }
      var match = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
        str
      );
      if (!match) {
        return;
      }
      var n = parseFloat(match[1]);
      var type = (match[2] || "ms").toLowerCase();
      switch (type) {
        case "years":
        case "year":
        case "yrs":
        case "yr":
        case "y":
          return n * y;
        case "weeks":
        case "week":
        case "w":
          return n * w;
        case "days":
        case "day":
        case "d":
          return n * d;
        case "hours":
        case "hour":
        case "hrs":
        case "hr":
        case "h":
          return n * h;
        case "minutes":
        case "minute":
        case "mins":
        case "min":
        case "m":
          return n * m;
        case "seconds":
        case "second":
        case "secs":
        case "sec":
        case "s":
          return n * s;
        case "milliseconds":
        case "millisecond":
        case "msecs":
        case "msec":
        case "ms":
          return n;
        default:
          return void 0;
      }
    }
    function fmtShort(ms5) {
      var msAbs = Math.abs(ms5);
      if (msAbs >= d) {
        return Math.round(ms5 / d) + "d";
      }
      if (msAbs >= h) {
        return Math.round(ms5 / h) + "h";
      }
      if (msAbs >= m) {
        return Math.round(ms5 / m) + "m";
      }
      if (msAbs >= s) {
        return Math.round(ms5 / s) + "s";
      }
      return ms5 + "ms";
    }
    function fmtLong(ms5) {
      var msAbs = Math.abs(ms5);
      if (msAbs >= d) {
        return plural(ms5, msAbs, d, "day");
      }
      if (msAbs >= h) {
        return plural(ms5, msAbs, h, "hour");
      }
      if (msAbs >= m) {
        return plural(ms5, msAbs, m, "minute");
      }
      if (msAbs >= s) {
        return plural(ms5, msAbs, s, "second");
      }
      return ms5 + " ms";
    }
    function plural(ms5, msAbs, n, name) {
      var isPlural = msAbs >= n * 1.5;
      return Math.round(ms5 / n) + " " + name + (isPlural ? "s" : "");
    }
  }
});

// node_modules/.pnpm/universalify@2.0.1/node_modules/universalify/index.js
var require_universalify = __commonJS({
  "node_modules/.pnpm/universalify@2.0.1/node_modules/universalify/index.js"(exports2) {
    "use strict";
    exports2.fromCallback = function(fn) {
      return Object.defineProperty(function(...args) {
        if (typeof args[args.length - 1] === "function") fn.apply(this, args);
        else {
          return new Promise((resolve4, reject) => {
            args.push((err, res) => err != null ? reject(err) : resolve4(res));
            fn.apply(this, args);
          });
        }
      }, "name", { value: fn.name });
    };
    exports2.fromPromise = function(fn) {
      return Object.defineProperty(function(...args) {
        const cb = args[args.length - 1];
        if (typeof cb !== "function") return fn.apply(this, args);
        else {
          args.pop();
          fn.apply(this, args).then((r) => cb(null, r), cb);
        }
      }, "name", { value: fn.name });
    };
  }
});

// node_modules/.pnpm/graceful-fs@4.2.11/node_modules/graceful-fs/polyfills.js
var require_polyfills = __commonJS({
  "node_modules/.pnpm/graceful-fs@4.2.11/node_modules/graceful-fs/polyfills.js"(exports2, module2) {
    var constants2 = require("constants");
    var origCwd = process.cwd;
    var cwd = null;
    var platform3 = process.env.GRACEFUL_FS_PLATFORM || process.platform;
    process.cwd = function() {
      if (!cwd)
        cwd = origCwd.call(process);
      return cwd;
    };
    try {
      process.cwd();
    } catch (er) {
    }
    if (typeof process.chdir === "function") {
      chdir = process.chdir;
      process.chdir = function(d) {
        cwd = null;
        chdir.call(process, d);
      };
      if (Object.setPrototypeOf) Object.setPrototypeOf(process.chdir, chdir);
    }
    var chdir;
    module2.exports = patch;
    function patch(fs3) {
      if (constants2.hasOwnProperty("O_SYMLINK") && process.version.match(/^v0\.6\.[0-2]|^v0\.5\./)) {
        patchLchmod(fs3);
      }
      if (!fs3.lutimes) {
        patchLutimes(fs3);
      }
      fs3.chown = chownFix(fs3.chown);
      fs3.fchown = chownFix(fs3.fchown);
      fs3.lchown = chownFix(fs3.lchown);
      fs3.chmod = chmodFix(fs3.chmod);
      fs3.fchmod = chmodFix(fs3.fchmod);
      fs3.lchmod = chmodFix(fs3.lchmod);
      fs3.chownSync = chownFixSync(fs3.chownSync);
      fs3.fchownSync = chownFixSync(fs3.fchownSync);
      fs3.lchownSync = chownFixSync(fs3.lchownSync);
      fs3.chmodSync = chmodFixSync(fs3.chmodSync);
      fs3.fchmodSync = chmodFixSync(fs3.fchmodSync);
      fs3.lchmodSync = chmodFixSync(fs3.lchmodSync);
      fs3.stat = statFix(fs3.stat);
      fs3.fstat = statFix(fs3.fstat);
      fs3.lstat = statFix(fs3.lstat);
      fs3.statSync = statFixSync(fs3.statSync);
      fs3.fstatSync = statFixSync(fs3.fstatSync);
      fs3.lstatSync = statFixSync(fs3.lstatSync);
      if (fs3.chmod && !fs3.lchmod) {
        fs3.lchmod = function(path6, mode, cb) {
          if (cb) process.nextTick(cb);
        };
        fs3.lchmodSync = function() {
        };
      }
      if (fs3.chown && !fs3.lchown) {
        fs3.lchown = function(path6, uid, gid, cb) {
          if (cb) process.nextTick(cb);
        };
        fs3.lchownSync = function() {
        };
      }
      if (platform3 === "win32") {
        fs3.rename = typeof fs3.rename !== "function" ? fs3.rename : (function(fs$rename) {
          function rename(from, to, cb) {
            var start = Date.now();
            var backoff = 0;
            fs$rename(from, to, function CB(er) {
              if (er && (er.code === "EACCES" || er.code === "EPERM" || er.code === "EBUSY") && Date.now() - start < 6e4) {
                setTimeout(function() {
                  fs3.stat(to, function(stater, st) {
                    if (stater && stater.code === "ENOENT")
                      fs$rename(from, to, CB);
                    else
                      cb(er);
                  });
                }, backoff);
                if (backoff < 100)
                  backoff += 10;
                return;
              }
              if (cb) cb(er);
            });
          }
          if (Object.setPrototypeOf) Object.setPrototypeOf(rename, fs$rename);
          return rename;
        })(fs3.rename);
      }
      fs3.read = typeof fs3.read !== "function" ? fs3.read : (function(fs$read) {
        function read(fd, buffer, offset, length, position, callback_) {
          var callback;
          if (callback_ && typeof callback_ === "function") {
            var eagCounter = 0;
            callback = function(er, _, __) {
              if (er && er.code === "EAGAIN" && eagCounter < 10) {
                eagCounter++;
                return fs$read.call(fs3, fd, buffer, offset, length, position, callback);
              }
              callback_.apply(this, arguments);
            };
          }
          return fs$read.call(fs3, fd, buffer, offset, length, position, callback);
        }
        if (Object.setPrototypeOf) Object.setPrototypeOf(read, fs$read);
        return read;
      })(fs3.read);
      fs3.readSync = typeof fs3.readSync !== "function" ? fs3.readSync : /* @__PURE__ */ (function(fs$readSync) {
        return function(fd, buffer, offset, length, position) {
          var eagCounter = 0;
          while (true) {
            try {
              return fs$readSync.call(fs3, fd, buffer, offset, length, position);
            } catch (er) {
              if (er.code === "EAGAIN" && eagCounter < 10) {
                eagCounter++;
                continue;
              }
              throw er;
            }
          }
        };
      })(fs3.readSync);
      function patchLchmod(fs4) {
        fs4.lchmod = function(path6, mode, callback) {
          fs4.open(
            path6,
            constants2.O_WRONLY | constants2.O_SYMLINK,
            mode,
            function(err, fd) {
              if (err) {
                if (callback) callback(err);
                return;
              }
              fs4.fchmod(fd, mode, function(err2) {
                fs4.close(fd, function(err22) {
                  if (callback) callback(err2 || err22);
                });
              });
            }
          );
        };
        fs4.lchmodSync = function(path6, mode) {
          var fd = fs4.openSync(path6, constants2.O_WRONLY | constants2.O_SYMLINK, mode);
          var threw = true;
          var ret;
          try {
            ret = fs4.fchmodSync(fd, mode);
            threw = false;
          } finally {
            if (threw) {
              try {
                fs4.closeSync(fd);
              } catch (er) {
              }
            } else {
              fs4.closeSync(fd);
            }
          }
          return ret;
        };
      }
      function patchLutimes(fs4) {
        if (constants2.hasOwnProperty("O_SYMLINK") && fs4.futimes) {
          fs4.lutimes = function(path6, at, mt, cb) {
            fs4.open(path6, constants2.O_SYMLINK, function(er, fd) {
              if (er) {
                if (cb) cb(er);
                return;
              }
              fs4.futimes(fd, at, mt, function(er2) {
                fs4.close(fd, function(er22) {
                  if (cb) cb(er2 || er22);
                });
              });
            });
          };
          fs4.lutimesSync = function(path6, at, mt) {
            var fd = fs4.openSync(path6, constants2.O_SYMLINK);
            var ret;
            var threw = true;
            try {
              ret = fs4.futimesSync(fd, at, mt);
              threw = false;
            } finally {
              if (threw) {
                try {
                  fs4.closeSync(fd);
                } catch (er) {
                }
              } else {
                fs4.closeSync(fd);
              }
            }
            return ret;
          };
        } else if (fs4.futimes) {
          fs4.lutimes = function(_a2, _b, _c, cb) {
            if (cb) process.nextTick(cb);
          };
          fs4.lutimesSync = function() {
          };
        }
      }
      function chmodFix(orig) {
        if (!orig) return orig;
        return function(target, mode, cb) {
          return orig.call(fs3, target, mode, function(er) {
            if (chownErOk(er)) er = null;
            if (cb) cb.apply(this, arguments);
          });
        };
      }
      function chmodFixSync(orig) {
        if (!orig) return orig;
        return function(target, mode) {
          try {
            return orig.call(fs3, target, mode);
          } catch (er) {
            if (!chownErOk(er)) throw er;
          }
        };
      }
      function chownFix(orig) {
        if (!orig) return orig;
        return function(target, uid, gid, cb) {
          return orig.call(fs3, target, uid, gid, function(er) {
            if (chownErOk(er)) er = null;
            if (cb) cb.apply(this, arguments);
          });
        };
      }
      function chownFixSync(orig) {
        if (!orig) return orig;
        return function(target, uid, gid) {
          try {
            return orig.call(fs3, target, uid, gid);
          } catch (er) {
            if (!chownErOk(er)) throw er;
          }
        };
      }
      function statFix(orig) {
        if (!orig) return orig;
        return function(target, options, cb) {
          if (typeof options === "function") {
            cb = options;
            options = null;
          }
          function callback(er, stats) {
            if (stats) {
              if (stats.uid < 0) stats.uid += 4294967296;
              if (stats.gid < 0) stats.gid += 4294967296;
            }
            if (cb) cb.apply(this, arguments);
          }
          return options ? orig.call(fs3, target, options, callback) : orig.call(fs3, target, callback);
        };
      }
      function statFixSync(orig) {
        if (!orig) return orig;
        return function(target, options) {
          var stats = options ? orig.call(fs3, target, options) : orig.call(fs3, target);
          if (stats) {
            if (stats.uid < 0) stats.uid += 4294967296;
            if (stats.gid < 0) stats.gid += 4294967296;
          }
          return stats;
        };
      }
      function chownErOk(er) {
        if (!er)
          return true;
        if (er.code === "ENOSYS")
          return true;
        var nonroot = !process.getuid || process.getuid() !== 0;
        if (nonroot) {
          if (er.code === "EINVAL" || er.code === "EPERM")
            return true;
        }
        return false;
      }
    }
  }
});

// node_modules/.pnpm/graceful-fs@4.2.11/node_modules/graceful-fs/legacy-streams.js
var require_legacy_streams = __commonJS({
  "node_modules/.pnpm/graceful-fs@4.2.11/node_modules/graceful-fs/legacy-streams.js"(exports2, module2) {
    var Stream = require("stream").Stream;
    module2.exports = legacy;
    function legacy(fs3) {
      return {
        ReadStream,
        WriteStream
      };
      function ReadStream(path6, options) {
        if (!(this instanceof ReadStream)) return new ReadStream(path6, options);
        Stream.call(this);
        var self = this;
        this.path = path6;
        this.fd = null;
        this.readable = true;
        this.paused = false;
        this.flags = "r";
        this.mode = 438;
        this.bufferSize = 64 * 1024;
        options = options || {};
        var keys = Object.keys(options);
        for (var index = 0, length = keys.length; index < length; index++) {
          var key = keys[index];
          this[key] = options[key];
        }
        if (this.encoding) this.setEncoding(this.encoding);
        if (this.start !== void 0) {
          if ("number" !== typeof this.start) {
            throw TypeError("start must be a Number");
          }
          if (this.end === void 0) {
            this.end = Infinity;
          } else if ("number" !== typeof this.end) {
            throw TypeError("end must be a Number");
          }
          if (this.start > this.end) {
            throw new Error("start must be <= end");
          }
          this.pos = this.start;
        }
        if (this.fd !== null) {
          process.nextTick(function() {
            self._read();
          });
          return;
        }
        fs3.open(this.path, this.flags, this.mode, function(err, fd) {
          if (err) {
            self.emit("error", err);
            self.readable = false;
            return;
          }
          self.fd = fd;
          self.emit("open", fd);
          self._read();
        });
      }
      function WriteStream(path6, options) {
        if (!(this instanceof WriteStream)) return new WriteStream(path6, options);
        Stream.call(this);
        this.path = path6;
        this.fd = null;
        this.writable = true;
        this.flags = "w";
        this.encoding = "binary";
        this.mode = 438;
        this.bytesWritten = 0;
        options = options || {};
        var keys = Object.keys(options);
        for (var index = 0, length = keys.length; index < length; index++) {
          var key = keys[index];
          this[key] = options[key];
        }
        if (this.start !== void 0) {
          if ("number" !== typeof this.start) {
            throw TypeError("start must be a Number");
          }
          if (this.start < 0) {
            throw new Error("start must be >= zero");
          }
          this.pos = this.start;
        }
        this.busy = false;
        this._queue = [];
        if (this.fd === null) {
          this._open = fs3.open;
          this._queue.push([this._open, this.path, this.flags, this.mode, void 0]);
          this.flush();
        }
      }
    }
  }
});

// node_modules/.pnpm/graceful-fs@4.2.11/node_modules/graceful-fs/clone.js
var require_clone = __commonJS({
  "node_modules/.pnpm/graceful-fs@4.2.11/node_modules/graceful-fs/clone.js"(exports2, module2) {
    "use strict";
    module2.exports = clone2;
    var getPrototypeOf = Object.getPrototypeOf || function(obj) {
      return obj.__proto__;
    };
    function clone2(obj) {
      if (obj === null || typeof obj !== "object")
        return obj;
      if (obj instanceof Object)
        var copy2 = { __proto__: getPrototypeOf(obj) };
      else
        var copy2 = /* @__PURE__ */ Object.create(null);
      Object.getOwnPropertyNames(obj).forEach(function(key) {
        Object.defineProperty(copy2, key, Object.getOwnPropertyDescriptor(obj, key));
      });
      return copy2;
    }
  }
});

// node_modules/.pnpm/graceful-fs@4.2.11/node_modules/graceful-fs/graceful-fs.js
var require_graceful_fs = __commonJS({
  "node_modules/.pnpm/graceful-fs@4.2.11/node_modules/graceful-fs/graceful-fs.js"(exports2, module2) {
    var fs3 = require("fs");
    var polyfills = require_polyfills();
    var legacy = require_legacy_streams();
    var clone2 = require_clone();
    var util2 = require("util");
    var gracefulQueue;
    var previousSymbol;
    if (typeof Symbol === "function" && typeof Symbol.for === "function") {
      gracefulQueue = /* @__PURE__ */ Symbol.for("graceful-fs.queue");
      previousSymbol = /* @__PURE__ */ Symbol.for("graceful-fs.previous");
    } else {
      gracefulQueue = "___graceful-fs.queue";
      previousSymbol = "___graceful-fs.previous";
    }
    function noop() {
    }
    function publishQueue(context, queue2) {
      Object.defineProperty(context, gracefulQueue, {
        get: function() {
          return queue2;
        }
      });
    }
    var debug = noop;
    if (util2.debuglog)
      debug = util2.debuglog("gfs4");
    else if (/\bgfs4\b/i.test(process.env.NODE_DEBUG || ""))
      debug = function() {
        var m = util2.format.apply(util2, arguments);
        m = "GFS4: " + m.split(/\n/).join("\nGFS4: ");
        console.error(m);
      };
    if (!fs3[gracefulQueue]) {
      queue = global[gracefulQueue] || [];
      publishQueue(fs3, queue);
      fs3.close = (function(fs$close) {
        function close(fd, cb) {
          return fs$close.call(fs3, fd, function(err) {
            if (!err) {
              resetQueue();
            }
            if (typeof cb === "function")
              cb.apply(this, arguments);
          });
        }
        Object.defineProperty(close, previousSymbol, {
          value: fs$close
        });
        return close;
      })(fs3.close);
      fs3.closeSync = (function(fs$closeSync) {
        function closeSync(fd) {
          fs$closeSync.apply(fs3, arguments);
          resetQueue();
        }
        Object.defineProperty(closeSync, previousSymbol, {
          value: fs$closeSync
        });
        return closeSync;
      })(fs3.closeSync);
      if (/\bgfs4\b/i.test(process.env.NODE_DEBUG || "")) {
        process.on("exit", function() {
          debug(fs3[gracefulQueue]);
          require("assert").equal(fs3[gracefulQueue].length, 0);
        });
      }
    }
    var queue;
    if (!global[gracefulQueue]) {
      publishQueue(global, fs3[gracefulQueue]);
    }
    module2.exports = patch(clone2(fs3));
    if (process.env.TEST_GRACEFUL_FS_GLOBAL_PATCH && !fs3.__patched) {
      module2.exports = patch(fs3);
      fs3.__patched = true;
    }
    function patch(fs4) {
      polyfills(fs4);
      fs4.gracefulify = patch;
      fs4.createReadStream = createReadStream;
      fs4.createWriteStream = createWriteStream;
      var fs$readFile = fs4.readFile;
      fs4.readFile = readFile5;
      function readFile5(path6, options, cb) {
        if (typeof options === "function")
          cb = options, options = null;
        return go$readFile(path6, options, cb);
        function go$readFile(path7, options2, cb2, startTime) {
          return fs$readFile(path7, options2, function(err) {
            if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
              enqueue([go$readFile, [path7, options2, cb2], err, startTime || Date.now(), Date.now()]);
            else {
              if (typeof cb2 === "function")
                cb2.apply(this, arguments);
            }
          });
        }
      }
      var fs$writeFile = fs4.writeFile;
      fs4.writeFile = writeFile3;
      function writeFile3(path6, data, options, cb) {
        if (typeof options === "function")
          cb = options, options = null;
        return go$writeFile(path6, data, options, cb);
        function go$writeFile(path7, data2, options2, cb2, startTime) {
          return fs$writeFile(path7, data2, options2, function(err) {
            if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
              enqueue([go$writeFile, [path7, data2, options2, cb2], err, startTime || Date.now(), Date.now()]);
            else {
              if (typeof cb2 === "function")
                cb2.apply(this, arguments);
            }
          });
        }
      }
      var fs$appendFile = fs4.appendFile;
      if (fs$appendFile)
        fs4.appendFile = appendFile3;
      function appendFile3(path6, data, options, cb) {
        if (typeof options === "function")
          cb = options, options = null;
        return go$appendFile(path6, data, options, cb);
        function go$appendFile(path7, data2, options2, cb2, startTime) {
          return fs$appendFile(path7, data2, options2, function(err) {
            if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
              enqueue([go$appendFile, [path7, data2, options2, cb2], err, startTime || Date.now(), Date.now()]);
            else {
              if (typeof cb2 === "function")
                cb2.apply(this, arguments);
            }
          });
        }
      }
      var fs$copyFile = fs4.copyFile;
      if (fs$copyFile)
        fs4.copyFile = copyFile;
      function copyFile(src, dest, flags, cb) {
        if (typeof flags === "function") {
          cb = flags;
          flags = 0;
        }
        return go$copyFile(src, dest, flags, cb);
        function go$copyFile(src2, dest2, flags2, cb2, startTime) {
          return fs$copyFile(src2, dest2, flags2, function(err) {
            if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
              enqueue([go$copyFile, [src2, dest2, flags2, cb2], err, startTime || Date.now(), Date.now()]);
            else {
              if (typeof cb2 === "function")
                cb2.apply(this, arguments);
            }
          });
        }
      }
      var fs$readdir = fs4.readdir;
      fs4.readdir = readdir3;
      var noReaddirOptionVersions = /^v[0-5]\./;
      function readdir3(path6, options, cb) {
        if (typeof options === "function")
          cb = options, options = null;
        var go$readdir = noReaddirOptionVersions.test(process.version) ? function go$readdir2(path7, options2, cb2, startTime) {
          return fs$readdir(path7, fs$readdirCallback(
            path7,
            options2,
            cb2,
            startTime
          ));
        } : function go$readdir2(path7, options2, cb2, startTime) {
          return fs$readdir(path7, options2, fs$readdirCallback(
            path7,
            options2,
            cb2,
            startTime
          ));
        };
        return go$readdir(path6, options, cb);
        function fs$readdirCallback(path7, options2, cb2, startTime) {
          return function(err, files) {
            if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
              enqueue([
                go$readdir,
                [path7, options2, cb2],
                err,
                startTime || Date.now(),
                Date.now()
              ]);
            else {
              if (files && files.sort)
                files.sort();
              if (typeof cb2 === "function")
                cb2.call(this, err, files);
            }
          };
        }
      }
      if (process.version.substr(0, 4) === "v0.8") {
        var legStreams = legacy(fs4);
        ReadStream = legStreams.ReadStream;
        WriteStream = legStreams.WriteStream;
      }
      var fs$ReadStream = fs4.ReadStream;
      if (fs$ReadStream) {
        ReadStream.prototype = Object.create(fs$ReadStream.prototype);
        ReadStream.prototype.open = ReadStream$open;
      }
      var fs$WriteStream = fs4.WriteStream;
      if (fs$WriteStream) {
        WriteStream.prototype = Object.create(fs$WriteStream.prototype);
        WriteStream.prototype.open = WriteStream$open;
      }
      Object.defineProperty(fs4, "ReadStream", {
        get: function() {
          return ReadStream;
        },
        set: function(val) {
          ReadStream = val;
        },
        enumerable: true,
        configurable: true
      });
      Object.defineProperty(fs4, "WriteStream", {
        get: function() {
          return WriteStream;
        },
        set: function(val) {
          WriteStream = val;
        },
        enumerable: true,
        configurable: true
      });
      var FileReadStream = ReadStream;
      Object.defineProperty(fs4, "FileReadStream", {
        get: function() {
          return FileReadStream;
        },
        set: function(val) {
          FileReadStream = val;
        },
        enumerable: true,
        configurable: true
      });
      var FileWriteStream = WriteStream;
      Object.defineProperty(fs4, "FileWriteStream", {
        get: function() {
          return FileWriteStream;
        },
        set: function(val) {
          FileWriteStream = val;
        },
        enumerable: true,
        configurable: true
      });
      function ReadStream(path6, options) {
        if (this instanceof ReadStream)
          return fs$ReadStream.apply(this, arguments), this;
        else
          return ReadStream.apply(Object.create(ReadStream.prototype), arguments);
      }
      function ReadStream$open() {
        var that = this;
        open3(that.path, that.flags, that.mode, function(err, fd) {
          if (err) {
            if (that.autoClose)
              that.destroy();
            that.emit("error", err);
          } else {
            that.fd = fd;
            that.emit("open", fd);
            that.read();
          }
        });
      }
      function WriteStream(path6, options) {
        if (this instanceof WriteStream)
          return fs$WriteStream.apply(this, arguments), this;
        else
          return WriteStream.apply(Object.create(WriteStream.prototype), arguments);
      }
      function WriteStream$open() {
        var that = this;
        open3(that.path, that.flags, that.mode, function(err, fd) {
          if (err) {
            that.destroy();
            that.emit("error", err);
          } else {
            that.fd = fd;
            that.emit("open", fd);
          }
        });
      }
      function createReadStream(path6, options) {
        return new fs4.ReadStream(path6, options);
      }
      function createWriteStream(path6, options) {
        return new fs4.WriteStream(path6, options);
      }
      var fs$open = fs4.open;
      fs4.open = open3;
      function open3(path6, flags, mode, cb) {
        if (typeof mode === "function")
          cb = mode, mode = null;
        return go$open(path6, flags, mode, cb);
        function go$open(path7, flags2, mode2, cb2, startTime) {
          return fs$open(path7, flags2, mode2, function(err, fd) {
            if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
              enqueue([go$open, [path7, flags2, mode2, cb2], err, startTime || Date.now(), Date.now()]);
            else {
              if (typeof cb2 === "function")
                cb2.apply(this, arguments);
            }
          });
        }
      }
      return fs4;
    }
    function enqueue(elem) {
      debug("ENQUEUE", elem[0].name, elem[1]);
      fs3[gracefulQueue].push(elem);
      retry();
    }
    var retryTimer;
    function resetQueue() {
      var now = Date.now();
      for (var i = 0; i < fs3[gracefulQueue].length; ++i) {
        if (fs3[gracefulQueue][i].length > 2) {
          fs3[gracefulQueue][i][3] = now;
          fs3[gracefulQueue][i][4] = now;
        }
      }
      retry();
    }
    function retry() {
      clearTimeout(retryTimer);
      retryTimer = void 0;
      if (fs3[gracefulQueue].length === 0)
        return;
      var elem = fs3[gracefulQueue].shift();
      var fn = elem[0];
      var args = elem[1];
      var err = elem[2];
      var startTime = elem[3];
      var lastTime = elem[4];
      if (startTime === void 0) {
        debug("RETRY", fn.name, args);
        fn.apply(null, args);
      } else if (Date.now() - startTime >= 6e4) {
        debug("TIMEOUT", fn.name, args);
        var cb = args.pop();
        if (typeof cb === "function")
          cb.call(null, err);
      } else {
        var sinceAttempt = Date.now() - lastTime;
        var sinceStart = Math.max(lastTime - startTime, 1);
        var desiredDelay = Math.min(sinceStart * 1.2, 100);
        if (sinceAttempt >= desiredDelay) {
          debug("RETRY", fn.name, args);
          fn.apply(null, args.concat([startTime]));
        } else {
          fs3[gracefulQueue].push(elem);
        }
      }
      if (retryTimer === void 0) {
        retryTimer = setTimeout(retry, 0);
      }
    }
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/fs/index.js
var require_fs = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/fs/index.js"(exports2) {
    "use strict";
    var u = require_universalify().fromCallback;
    var fs3 = require_graceful_fs();
    var api = [
      "access",
      "appendFile",
      "chmod",
      "chown",
      "close",
      "copyFile",
      "cp",
      "fchmod",
      "fchown",
      "fdatasync",
      "fstat",
      "fsync",
      "ftruncate",
      "futimes",
      "glob",
      "lchmod",
      "lchown",
      "lutimes",
      "link",
      "lstat",
      "mkdir",
      "mkdtemp",
      "open",
      "opendir",
      "readdir",
      "readFile",
      "readlink",
      "realpath",
      "rename",
      "rm",
      "rmdir",
      "stat",
      "statfs",
      "symlink",
      "truncate",
      "unlink",
      "utimes",
      "writeFile"
    ].filter((key) => {
      return typeof fs3[key] === "function";
    });
    Object.assign(exports2, fs3);
    api.forEach((method) => {
      exports2[method] = u(fs3[method]);
    });
    exports2.exists = function(filename, callback) {
      if (typeof callback === "function") {
        return fs3.exists(filename, callback);
      }
      return new Promise((resolve4) => {
        return fs3.exists(filename, resolve4);
      });
    };
    exports2.read = function(fd, buffer, offset, length, position, callback) {
      if (typeof callback === "function") {
        return fs3.read(fd, buffer, offset, length, position, callback);
      }
      return new Promise((resolve4, reject) => {
        fs3.read(fd, buffer, offset, length, position, (err, bytesRead, buffer2) => {
          if (err) return reject(err);
          resolve4({ bytesRead, buffer: buffer2 });
        });
      });
    };
    exports2.write = function(fd, buffer, ...args) {
      if (typeof args[args.length - 1] === "function") {
        return fs3.write(fd, buffer, ...args);
      }
      return new Promise((resolve4, reject) => {
        fs3.write(fd, buffer, ...args, (err, bytesWritten, buffer2) => {
          if (err) return reject(err);
          resolve4({ bytesWritten, buffer: buffer2 });
        });
      });
    };
    exports2.readv = function(fd, buffers, ...args) {
      if (typeof args[args.length - 1] === "function") {
        return fs3.readv(fd, buffers, ...args);
      }
      return new Promise((resolve4, reject) => {
        fs3.readv(fd, buffers, ...args, (err, bytesRead, buffers2) => {
          if (err) return reject(err);
          resolve4({ bytesRead, buffers: buffers2 });
        });
      });
    };
    exports2.writev = function(fd, buffers, ...args) {
      if (typeof args[args.length - 1] === "function") {
        return fs3.writev(fd, buffers, ...args);
      }
      return new Promise((resolve4, reject) => {
        fs3.writev(fd, buffers, ...args, (err, bytesWritten, buffers2) => {
          if (err) return reject(err);
          resolve4({ bytesWritten, buffers: buffers2 });
        });
      });
    };
    if (typeof fs3.realpath.native === "function") {
      exports2.realpath.native = u(fs3.realpath.native);
    } else {
      process.emitWarning(
        "fs.realpath.native is not a function. Is fs being monkey-patched?",
        "Warning",
        "fs-extra-WARN0003"
      );
    }
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/mkdirs/utils.js
var require_utils = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/mkdirs/utils.js"(exports2, module2) {
    "use strict";
    var path6 = require("path");
    module2.exports.checkPath = function checkPath(pth) {
      if (process.platform === "win32") {
        const pathHasInvalidWinCharacters = /[<>:"|?*]/.test(pth.replace(path6.parse(pth).root, ""));
        if (pathHasInvalidWinCharacters) {
          const error = new Error(`Path contains invalid characters: ${pth}`);
          error.code = "EINVAL";
          throw error;
        }
      }
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/mkdirs/make-dir.js
var require_make_dir = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/mkdirs/make-dir.js"(exports2, module2) {
    "use strict";
    var fs3 = require_fs();
    var { checkPath } = require_utils();
    var getMode = (options) => {
      const defaults = { mode: 511 };
      if (typeof options === "number") return options;
      return { ...defaults, ...options }.mode;
    };
    module2.exports.makeDir = async (dir, options) => {
      checkPath(dir);
      return fs3.mkdir(dir, {
        mode: getMode(options),
        recursive: true
      });
    };
    module2.exports.makeDirSync = (dir, options) => {
      checkPath(dir);
      return fs3.mkdirSync(dir, {
        mode: getMode(options),
        recursive: true
      });
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/mkdirs/index.js
var require_mkdirs = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/mkdirs/index.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromPromise;
    var { makeDir: _makeDir, makeDirSync } = require_make_dir();
    var makeDir = u(_makeDir);
    module2.exports = {
      mkdirs: makeDir,
      mkdirsSync: makeDirSync,
      // alias
      mkdirp: makeDir,
      mkdirpSync: makeDirSync,
      ensureDir: makeDir,
      ensureDirSync: makeDirSync
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/path-exists/index.js
var require_path_exists = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/path-exists/index.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromPromise;
    var fs3 = require_fs();
    function pathExists2(path6) {
      return fs3.access(path6).then(() => true).catch(() => false);
    }
    module2.exports = {
      pathExists: u(pathExists2),
      pathExistsSync: fs3.existsSync
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/util/utimes.js
var require_utimes = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/util/utimes.js"(exports2, module2) {
    "use strict";
    var fs3 = require_fs();
    var u = require_universalify().fromPromise;
    async function utimesMillis(path6, atime, mtime) {
      const fd = await fs3.open(path6, "r+");
      let closeErr = null;
      try {
        await fs3.futimes(fd, atime, mtime);
      } finally {
        try {
          await fs3.close(fd);
        } catch (e) {
          closeErr = e;
        }
      }
      if (closeErr) {
        throw closeErr;
      }
    }
    function utimesMillisSync(path6, atime, mtime) {
      const fd = fs3.openSync(path6, "r+");
      fs3.futimesSync(fd, atime, mtime);
      return fs3.closeSync(fd);
    }
    module2.exports = {
      utimesMillis: u(utimesMillis),
      utimesMillisSync
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/util/stat.js
var require_stat = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/util/stat.js"(exports2, module2) {
    "use strict";
    var fs3 = require_fs();
    var path6 = require("path");
    var u = require_universalify().fromPromise;
    function getStats(src, dest, opts) {
      const statFunc = opts.dereference ? (file) => fs3.stat(file, { bigint: true }) : (file) => fs3.lstat(file, { bigint: true });
      return Promise.all([
        statFunc(src),
        statFunc(dest).catch((err) => {
          if (err.code === "ENOENT") return null;
          throw err;
        })
      ]).then(([srcStat, destStat]) => ({ srcStat, destStat }));
    }
    function getStatsSync(src, dest, opts) {
      let destStat;
      const statFunc = opts.dereference ? (file) => fs3.statSync(file, { bigint: true }) : (file) => fs3.lstatSync(file, { bigint: true });
      const srcStat = statFunc(src);
      try {
        destStat = statFunc(dest);
      } catch (err) {
        if (err.code === "ENOENT") return { srcStat, destStat: null };
        throw err;
      }
      return { srcStat, destStat };
    }
    async function checkPaths(src, dest, funcName, opts) {
      const { srcStat, destStat } = await getStats(src, dest, opts);
      if (destStat) {
        if (areIdentical(srcStat, destStat)) {
          const srcBaseName = path6.basename(src);
          const destBaseName = path6.basename(dest);
          if (funcName === "move" && srcBaseName !== destBaseName && srcBaseName.toLowerCase() === destBaseName.toLowerCase()) {
            return { srcStat, destStat, isChangingCase: true };
          }
          throw new Error("Source and destination must not be the same.");
        }
        if (srcStat.isDirectory() && !destStat.isDirectory()) {
          throw new Error(`Cannot overwrite non-directory '${dest}' with directory '${src}'.`);
        }
        if (!srcStat.isDirectory() && destStat.isDirectory()) {
          throw new Error(`Cannot overwrite directory '${dest}' with non-directory '${src}'.`);
        }
      }
      if (srcStat.isDirectory() && isSrcSubdir(src, dest)) {
        throw new Error(errMsg(src, dest, funcName));
      }
      return { srcStat, destStat };
    }
    function checkPathsSync(src, dest, funcName, opts) {
      const { srcStat, destStat } = getStatsSync(src, dest, opts);
      if (destStat) {
        if (areIdentical(srcStat, destStat)) {
          const srcBaseName = path6.basename(src);
          const destBaseName = path6.basename(dest);
          if (funcName === "move" && srcBaseName !== destBaseName && srcBaseName.toLowerCase() === destBaseName.toLowerCase()) {
            return { srcStat, destStat, isChangingCase: true };
          }
          throw new Error("Source and destination must not be the same.");
        }
        if (srcStat.isDirectory() && !destStat.isDirectory()) {
          throw new Error(`Cannot overwrite non-directory '${dest}' with directory '${src}'.`);
        }
        if (!srcStat.isDirectory() && destStat.isDirectory()) {
          throw new Error(`Cannot overwrite directory '${dest}' with non-directory '${src}'.`);
        }
      }
      if (srcStat.isDirectory() && isSrcSubdir(src, dest)) {
        throw new Error(errMsg(src, dest, funcName));
      }
      return { srcStat, destStat };
    }
    async function checkParentPaths(src, srcStat, dest, funcName) {
      const srcParent = path6.resolve(path6.dirname(src));
      const destParent = path6.resolve(path6.dirname(dest));
      if (destParent === srcParent || destParent === path6.parse(destParent).root) return;
      let destStat;
      try {
        destStat = await fs3.stat(destParent, { bigint: true });
      } catch (err) {
        if (err.code === "ENOENT") return;
        throw err;
      }
      if (areIdentical(srcStat, destStat)) {
        throw new Error(errMsg(src, dest, funcName));
      }
      return checkParentPaths(src, srcStat, destParent, funcName);
    }
    function checkParentPathsSync(src, srcStat, dest, funcName) {
      const srcParent = path6.resolve(path6.dirname(src));
      const destParent = path6.resolve(path6.dirname(dest));
      if (destParent === srcParent || destParent === path6.parse(destParent).root) return;
      let destStat;
      try {
        destStat = fs3.statSync(destParent, { bigint: true });
      } catch (err) {
        if (err.code === "ENOENT") return;
        throw err;
      }
      if (areIdentical(srcStat, destStat)) {
        throw new Error(errMsg(src, dest, funcName));
      }
      return checkParentPathsSync(src, srcStat, destParent, funcName);
    }
    function areIdentical(srcStat, destStat) {
      return destStat.ino !== void 0 && destStat.dev !== void 0 && destStat.ino === srcStat.ino && destStat.dev === srcStat.dev;
    }
    function isSrcSubdir(src, dest) {
      const srcArr = path6.resolve(src).split(path6.sep).filter((i) => i);
      const destArr = path6.resolve(dest).split(path6.sep).filter((i) => i);
      return srcArr.every((cur, i) => destArr[i] === cur);
    }
    function errMsg(src, dest, funcName) {
      return `Cannot ${funcName} '${src}' to a subdirectory of itself, '${dest}'.`;
    }
    module2.exports = {
      // checkPaths
      checkPaths: u(checkPaths),
      checkPathsSync,
      // checkParent
      checkParentPaths: u(checkParentPaths),
      checkParentPathsSync,
      // Misc
      isSrcSubdir,
      areIdentical
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/util/async.js
var require_async = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/util/async.js"(exports2, module2) {
    "use strict";
    async function asyncIteratorConcurrentProcess(iterator, fn) {
      const promises = [];
      for await (const item of iterator) {
        promises.push(
          fn(item).then(
            () => null,
            (err) => err ?? new Error("unknown error")
          )
        );
      }
      await Promise.all(
        promises.map(
          (promise) => promise.then((possibleErr) => {
            if (possibleErr !== null) throw possibleErr;
          })
        )
      );
    }
    module2.exports = {
      asyncIteratorConcurrentProcess
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/copy/copy.js
var require_copy = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/copy/copy.js"(exports2, module2) {
    "use strict";
    var fs3 = require_fs();
    var path6 = require("path");
    var { mkdirs: mkdirs2 } = require_mkdirs();
    var { pathExists: pathExists2 } = require_path_exists();
    var { utimesMillis } = require_utimes();
    var stat4 = require_stat();
    var { asyncIteratorConcurrentProcess } = require_async();
    async function copy2(src, dest, opts = {}) {
      if (typeof opts === "function") {
        opts = { filter: opts };
      }
      opts.clobber = "clobber" in opts ? !!opts.clobber : true;
      opts.overwrite = "overwrite" in opts ? !!opts.overwrite : opts.clobber;
      if (opts.preserveTimestamps && process.arch === "ia32") {
        process.emitWarning(
          "Using the preserveTimestamps option in 32-bit node is not recommended;\n\n	see https://github.com/jprichardson/node-fs-extra/issues/269",
          "Warning",
          "fs-extra-WARN0001"
        );
      }
      const { srcStat, destStat } = await stat4.checkPaths(src, dest, "copy", opts);
      await stat4.checkParentPaths(src, srcStat, dest, "copy");
      const include = await runFilter(src, dest, opts);
      if (!include) return;
      const destParent = path6.dirname(dest);
      const dirExists = await pathExists2(destParent);
      if (!dirExists) {
        await mkdirs2(destParent);
      }
      await getStatsAndPerformCopy(destStat, src, dest, opts);
    }
    async function runFilter(src, dest, opts) {
      if (!opts.filter) return true;
      return opts.filter(src, dest);
    }
    async function getStatsAndPerformCopy(destStat, src, dest, opts) {
      const statFn = opts.dereference ? fs3.stat : fs3.lstat;
      const srcStat = await statFn(src);
      if (srcStat.isDirectory()) return onDir(srcStat, destStat, src, dest, opts);
      if (srcStat.isFile() || srcStat.isCharacterDevice() || srcStat.isBlockDevice()) return onFile(srcStat, destStat, src, dest, opts);
      if (srcStat.isSymbolicLink()) return onLink(destStat, src, dest, opts);
      if (srcStat.isSocket()) throw new Error(`Cannot copy a socket file: ${src}`);
      if (srcStat.isFIFO()) throw new Error(`Cannot copy a FIFO pipe: ${src}`);
      throw new Error(`Unknown file: ${src}`);
    }
    async function onFile(srcStat, destStat, src, dest, opts) {
      if (!destStat) return copyFile(srcStat, src, dest, opts);
      if (opts.overwrite) {
        await fs3.unlink(dest);
        return copyFile(srcStat, src, dest, opts);
      }
      if (opts.errorOnExist) {
        throw new Error(`'${dest}' already exists`);
      }
    }
    async function copyFile(srcStat, src, dest, opts) {
      await fs3.copyFile(src, dest);
      if (opts.preserveTimestamps) {
        if (fileIsNotWritable(srcStat.mode)) {
          await makeFileWritable(dest, srcStat.mode);
        }
        const updatedSrcStat = await fs3.stat(src);
        await utimesMillis(dest, updatedSrcStat.atime, updatedSrcStat.mtime);
      }
      return fs3.chmod(dest, srcStat.mode);
    }
    function fileIsNotWritable(srcMode) {
      return (srcMode & 128) === 0;
    }
    function makeFileWritable(dest, srcMode) {
      return fs3.chmod(dest, srcMode | 128);
    }
    async function onDir(srcStat, destStat, src, dest, opts) {
      if (!destStat) {
        await fs3.mkdir(dest);
      }
      await asyncIteratorConcurrentProcess(await fs3.opendir(src), async (item) => {
        const srcItem = path6.join(src, item.name);
        const destItem = path6.join(dest, item.name);
        const include = await runFilter(srcItem, destItem, opts);
        if (include) {
          const { destStat: destStat2 } = await stat4.checkPaths(srcItem, destItem, "copy", opts);
          await getStatsAndPerformCopy(destStat2, srcItem, destItem, opts);
        }
      });
      if (!destStat) {
        await fs3.chmod(dest, srcStat.mode);
      }
    }
    async function onLink(destStat, src, dest, opts) {
      let resolvedSrc = await fs3.readlink(src);
      if (opts.dereference) {
        resolvedSrc = path6.resolve(process.cwd(), resolvedSrc);
      }
      if (!destStat) {
        return fs3.symlink(resolvedSrc, dest);
      }
      let resolvedDest = null;
      try {
        resolvedDest = await fs3.readlink(dest);
      } catch (e) {
        if (e.code === "EINVAL" || e.code === "UNKNOWN") return fs3.symlink(resolvedSrc, dest);
        throw e;
      }
      if (opts.dereference) {
        resolvedDest = path6.resolve(process.cwd(), resolvedDest);
      }
      if (resolvedSrc !== resolvedDest) {
        if (stat4.isSrcSubdir(resolvedSrc, resolvedDest)) {
          throw new Error(`Cannot copy '${resolvedSrc}' to a subdirectory of itself, '${resolvedDest}'.`);
        }
        if (stat4.isSrcSubdir(resolvedDest, resolvedSrc)) {
          throw new Error(`Cannot overwrite '${resolvedDest}' with '${resolvedSrc}'.`);
        }
      }
      await fs3.unlink(dest);
      return fs3.symlink(resolvedSrc, dest);
    }
    module2.exports = copy2;
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/copy/copy-sync.js
var require_copy_sync = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/copy/copy-sync.js"(exports2, module2) {
    "use strict";
    var fs3 = require_graceful_fs();
    var path6 = require("path");
    var mkdirsSync2 = require_mkdirs().mkdirsSync;
    var utimesMillisSync = require_utimes().utimesMillisSync;
    var stat4 = require_stat();
    function copySync2(src, dest, opts) {
      if (typeof opts === "function") {
        opts = { filter: opts };
      }
      opts = opts || {};
      opts.clobber = "clobber" in opts ? !!opts.clobber : true;
      opts.overwrite = "overwrite" in opts ? !!opts.overwrite : opts.clobber;
      if (opts.preserveTimestamps && process.arch === "ia32") {
        process.emitWarning(
          "Using the preserveTimestamps option in 32-bit node is not recommended;\n\n	see https://github.com/jprichardson/node-fs-extra/issues/269",
          "Warning",
          "fs-extra-WARN0002"
        );
      }
      const { srcStat, destStat } = stat4.checkPathsSync(src, dest, "copy", opts);
      stat4.checkParentPathsSync(src, srcStat, dest, "copy");
      if (opts.filter && !opts.filter(src, dest)) return;
      const destParent = path6.dirname(dest);
      if (!fs3.existsSync(destParent)) mkdirsSync2(destParent);
      return getStats(destStat, src, dest, opts);
    }
    function getStats(destStat, src, dest, opts) {
      const statSync = opts.dereference ? fs3.statSync : fs3.lstatSync;
      const srcStat = statSync(src);
      if (srcStat.isDirectory()) return onDir(srcStat, destStat, src, dest, opts);
      else if (srcStat.isFile() || srcStat.isCharacterDevice() || srcStat.isBlockDevice()) return onFile(srcStat, destStat, src, dest, opts);
      else if (srcStat.isSymbolicLink()) return onLink(destStat, src, dest, opts);
      else if (srcStat.isSocket()) throw new Error(`Cannot copy a socket file: ${src}`);
      else if (srcStat.isFIFO()) throw new Error(`Cannot copy a FIFO pipe: ${src}`);
      throw new Error(`Unknown file: ${src}`);
    }
    function onFile(srcStat, destStat, src, dest, opts) {
      if (!destStat) return copyFile(srcStat, src, dest, opts);
      return mayCopyFile(srcStat, src, dest, opts);
    }
    function mayCopyFile(srcStat, src, dest, opts) {
      if (opts.overwrite) {
        fs3.unlinkSync(dest);
        return copyFile(srcStat, src, dest, opts);
      } else if (opts.errorOnExist) {
        throw new Error(`'${dest}' already exists`);
      }
    }
    function copyFile(srcStat, src, dest, opts) {
      fs3.copyFileSync(src, dest);
      if (opts.preserveTimestamps) handleTimestamps(srcStat.mode, src, dest);
      return setDestMode(dest, srcStat.mode);
    }
    function handleTimestamps(srcMode, src, dest) {
      if (fileIsNotWritable(srcMode)) makeFileWritable(dest, srcMode);
      return setDestTimestamps(src, dest);
    }
    function fileIsNotWritable(srcMode) {
      return (srcMode & 128) === 0;
    }
    function makeFileWritable(dest, srcMode) {
      return setDestMode(dest, srcMode | 128);
    }
    function setDestMode(dest, srcMode) {
      return fs3.chmodSync(dest, srcMode);
    }
    function setDestTimestamps(src, dest) {
      const updatedSrcStat = fs3.statSync(src);
      return utimesMillisSync(dest, updatedSrcStat.atime, updatedSrcStat.mtime);
    }
    function onDir(srcStat, destStat, src, dest, opts) {
      if (!destStat) return mkDirAndCopy(srcStat.mode, src, dest, opts);
      return copyDir(src, dest, opts);
    }
    function mkDirAndCopy(srcMode, src, dest, opts) {
      fs3.mkdirSync(dest);
      copyDir(src, dest, opts);
      return setDestMode(dest, srcMode);
    }
    function copyDir(src, dest, opts) {
      const dir = fs3.opendirSync(src);
      try {
        let dirent;
        while ((dirent = dir.readSync()) !== null) {
          copyDirItem(dirent.name, src, dest, opts);
        }
      } finally {
        dir.closeSync();
      }
    }
    function copyDirItem(item, src, dest, opts) {
      const srcItem = path6.join(src, item);
      const destItem = path6.join(dest, item);
      if (opts.filter && !opts.filter(srcItem, destItem)) return;
      const { destStat } = stat4.checkPathsSync(srcItem, destItem, "copy", opts);
      return getStats(destStat, srcItem, destItem, opts);
    }
    function onLink(destStat, src, dest, opts) {
      let resolvedSrc = fs3.readlinkSync(src);
      if (opts.dereference) {
        resolvedSrc = path6.resolve(process.cwd(), resolvedSrc);
      }
      if (!destStat) {
        return fs3.symlinkSync(resolvedSrc, dest);
      } else {
        let resolvedDest;
        try {
          resolvedDest = fs3.readlinkSync(dest);
        } catch (err) {
          if (err.code === "EINVAL" || err.code === "UNKNOWN") return fs3.symlinkSync(resolvedSrc, dest);
          throw err;
        }
        if (opts.dereference) {
          resolvedDest = path6.resolve(process.cwd(), resolvedDest);
        }
        if (resolvedSrc !== resolvedDest) {
          if (stat4.isSrcSubdir(resolvedSrc, resolvedDest)) {
            throw new Error(`Cannot copy '${resolvedSrc}' to a subdirectory of itself, '${resolvedDest}'.`);
          }
          if (stat4.isSrcSubdir(resolvedDest, resolvedSrc)) {
            throw new Error(`Cannot overwrite '${resolvedDest}' with '${resolvedSrc}'.`);
          }
        }
        return copyLink(resolvedSrc, dest);
      }
    }
    function copyLink(resolvedSrc, dest) {
      fs3.unlinkSync(dest);
      return fs3.symlinkSync(resolvedSrc, dest);
    }
    module2.exports = copySync2;
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/copy/index.js
var require_copy2 = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/copy/index.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromPromise;
    module2.exports = {
      copy: u(require_copy()),
      copySync: require_copy_sync()
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/remove/index.js
var require_remove = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/remove/index.js"(exports2, module2) {
    "use strict";
    var fs3 = require_graceful_fs();
    var u = require_universalify().fromCallback;
    function remove2(path6, callback) {
      fs3.rm(path6, { recursive: true, force: true }, callback);
    }
    function removeSync2(path6) {
      fs3.rmSync(path6, { recursive: true, force: true });
    }
    module2.exports = {
      remove: u(remove2),
      removeSync: removeSync2
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/empty/index.js
var require_empty = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/empty/index.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromPromise;
    var fs3 = require_fs();
    var path6 = require("path");
    var mkdir4 = require_mkdirs();
    var remove2 = require_remove();
    var emptyDir2 = u(async function emptyDir3(dir) {
      let items;
      try {
        items = await fs3.readdir(dir);
      } catch {
        return mkdir4.mkdirs(dir);
      }
      return Promise.all(items.map((item) => remove2.remove(path6.join(dir, item))));
    });
    function emptyDirSync2(dir) {
      let items;
      try {
        items = fs3.readdirSync(dir);
      } catch {
        return mkdir4.mkdirsSync(dir);
      }
      items.forEach((item) => {
        item = path6.join(dir, item);
        remove2.removeSync(item);
      });
    }
    module2.exports = {
      emptyDirSync: emptyDirSync2,
      emptydirSync: emptyDirSync2,
      emptyDir: emptyDir2,
      emptydir: emptyDir2
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/ensure/file.js
var require_file = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/ensure/file.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromPromise;
    var path6 = require("path");
    var fs3 = require_fs();
    var mkdir4 = require_mkdirs();
    async function createFile2(file) {
      let stats;
      try {
        stats = await fs3.stat(file);
      } catch {
      }
      if (stats && stats.isFile()) return;
      const dir = path6.dirname(file);
      let dirStats = null;
      try {
        dirStats = await fs3.stat(dir);
      } catch (err) {
        if (err.code === "ENOENT") {
          await mkdir4.mkdirs(dir);
          await fs3.writeFile(file, "");
          return;
        } else {
          throw err;
        }
      }
      if (dirStats.isDirectory()) {
        await fs3.writeFile(file, "");
      } else {
        await fs3.readdir(dir);
      }
    }
    function createFileSync2(file) {
      let stats;
      try {
        stats = fs3.statSync(file);
      } catch {
      }
      if (stats && stats.isFile()) return;
      const dir = path6.dirname(file);
      try {
        if (!fs3.statSync(dir).isDirectory()) {
          fs3.readdirSync(dir);
        }
      } catch (err) {
        if (err && err.code === "ENOENT") mkdir4.mkdirsSync(dir);
        else throw err;
      }
      fs3.writeFileSync(file, "");
    }
    module2.exports = {
      createFile: u(createFile2),
      createFileSync: createFileSync2
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/ensure/link.js
var require_link = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/ensure/link.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromPromise;
    var path6 = require("path");
    var fs3 = require_fs();
    var mkdir4 = require_mkdirs();
    var { pathExists: pathExists2 } = require_path_exists();
    var { areIdentical } = require_stat();
    async function createLink2(srcpath, dstpath) {
      let dstStat;
      try {
        dstStat = await fs3.lstat(dstpath);
      } catch {
      }
      let srcStat;
      try {
        srcStat = await fs3.lstat(srcpath);
      } catch (err) {
        err.message = err.message.replace("lstat", "ensureLink");
        throw err;
      }
      if (dstStat && areIdentical(srcStat, dstStat)) return;
      const dir = path6.dirname(dstpath);
      const dirExists = await pathExists2(dir);
      if (!dirExists) {
        await mkdir4.mkdirs(dir);
      }
      await fs3.link(srcpath, dstpath);
    }
    function createLinkSync2(srcpath, dstpath) {
      let dstStat;
      try {
        dstStat = fs3.lstatSync(dstpath);
      } catch {
      }
      try {
        const srcStat = fs3.lstatSync(srcpath);
        if (dstStat && areIdentical(srcStat, dstStat)) return;
      } catch (err) {
        err.message = err.message.replace("lstat", "ensureLink");
        throw err;
      }
      const dir = path6.dirname(dstpath);
      const dirExists = fs3.existsSync(dir);
      if (dirExists) return fs3.linkSync(srcpath, dstpath);
      mkdir4.mkdirsSync(dir);
      return fs3.linkSync(srcpath, dstpath);
    }
    module2.exports = {
      createLink: u(createLink2),
      createLinkSync: createLinkSync2
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/ensure/symlink-paths.js
var require_symlink_paths = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/ensure/symlink-paths.js"(exports2, module2) {
    "use strict";
    var path6 = require("path");
    var fs3 = require_fs();
    var { pathExists: pathExists2 } = require_path_exists();
    var u = require_universalify().fromPromise;
    async function symlinkPaths(srcpath, dstpath) {
      if (path6.isAbsolute(srcpath)) {
        try {
          await fs3.lstat(srcpath);
        } catch (err) {
          err.message = err.message.replace("lstat", "ensureSymlink");
          throw err;
        }
        return {
          toCwd: srcpath,
          toDst: srcpath
        };
      }
      const dstdir = path6.dirname(dstpath);
      const relativeToDst = path6.join(dstdir, srcpath);
      const exists = await pathExists2(relativeToDst);
      if (exists) {
        return {
          toCwd: relativeToDst,
          toDst: srcpath
        };
      }
      try {
        await fs3.lstat(srcpath);
      } catch (err) {
        err.message = err.message.replace("lstat", "ensureSymlink");
        throw err;
      }
      return {
        toCwd: srcpath,
        toDst: path6.relative(dstdir, srcpath)
      };
    }
    function symlinkPathsSync(srcpath, dstpath) {
      if (path6.isAbsolute(srcpath)) {
        const exists2 = fs3.existsSync(srcpath);
        if (!exists2) throw new Error("absolute srcpath does not exist");
        return {
          toCwd: srcpath,
          toDst: srcpath
        };
      }
      const dstdir = path6.dirname(dstpath);
      const relativeToDst = path6.join(dstdir, srcpath);
      const exists = fs3.existsSync(relativeToDst);
      if (exists) {
        return {
          toCwd: relativeToDst,
          toDst: srcpath
        };
      }
      const srcExists = fs3.existsSync(srcpath);
      if (!srcExists) throw new Error("relative srcpath does not exist");
      return {
        toCwd: srcpath,
        toDst: path6.relative(dstdir, srcpath)
      };
    }
    module2.exports = {
      symlinkPaths: u(symlinkPaths),
      symlinkPathsSync
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/ensure/symlink-type.js
var require_symlink_type = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/ensure/symlink-type.js"(exports2, module2) {
    "use strict";
    var fs3 = require_fs();
    var u = require_universalify().fromPromise;
    async function symlinkType(srcpath, type) {
      if (type) return type;
      let stats;
      try {
        stats = await fs3.lstat(srcpath);
      } catch {
        return "file";
      }
      return stats && stats.isDirectory() ? "dir" : "file";
    }
    function symlinkTypeSync(srcpath, type) {
      if (type) return type;
      let stats;
      try {
        stats = fs3.lstatSync(srcpath);
      } catch {
        return "file";
      }
      return stats && stats.isDirectory() ? "dir" : "file";
    }
    module2.exports = {
      symlinkType: u(symlinkType),
      symlinkTypeSync
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/ensure/symlink.js
var require_symlink = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/ensure/symlink.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromPromise;
    var path6 = require("path");
    var fs3 = require_fs();
    var { mkdirs: mkdirs2, mkdirsSync: mkdirsSync2 } = require_mkdirs();
    var { symlinkPaths, symlinkPathsSync } = require_symlink_paths();
    var { symlinkType, symlinkTypeSync } = require_symlink_type();
    var { pathExists: pathExists2 } = require_path_exists();
    var { areIdentical } = require_stat();
    async function createSymlink2(srcpath, dstpath, type) {
      let stats;
      try {
        stats = await fs3.lstat(dstpath);
      } catch {
      }
      if (stats && stats.isSymbolicLink()) {
        let srcStat;
        if (path6.isAbsolute(srcpath)) {
          srcStat = await fs3.stat(srcpath);
        } else {
          const dstdir = path6.dirname(dstpath);
          const relativeToDst = path6.join(dstdir, srcpath);
          try {
            srcStat = await fs3.stat(relativeToDst);
          } catch {
            srcStat = await fs3.stat(srcpath);
          }
        }
        const dstStat = await fs3.stat(dstpath);
        if (areIdentical(srcStat, dstStat)) return;
      }
      const relative3 = await symlinkPaths(srcpath, dstpath);
      srcpath = relative3.toDst;
      const toType = await symlinkType(relative3.toCwd, type);
      const dir = path6.dirname(dstpath);
      if (!await pathExists2(dir)) {
        await mkdirs2(dir);
      }
      return fs3.symlink(srcpath, dstpath, toType);
    }
    function createSymlinkSync2(srcpath, dstpath, type) {
      let stats;
      try {
        stats = fs3.lstatSync(dstpath);
      } catch {
      }
      if (stats && stats.isSymbolicLink()) {
        let srcStat;
        if (path6.isAbsolute(srcpath)) {
          srcStat = fs3.statSync(srcpath);
        } else {
          const dstdir = path6.dirname(dstpath);
          const relativeToDst = path6.join(dstdir, srcpath);
          try {
            srcStat = fs3.statSync(relativeToDst);
          } catch {
            srcStat = fs3.statSync(srcpath);
          }
        }
        const dstStat = fs3.statSync(dstpath);
        if (areIdentical(srcStat, dstStat)) return;
      }
      const relative3 = symlinkPathsSync(srcpath, dstpath);
      srcpath = relative3.toDst;
      type = symlinkTypeSync(relative3.toCwd, type);
      const dir = path6.dirname(dstpath);
      const exists = fs3.existsSync(dir);
      if (exists) return fs3.symlinkSync(srcpath, dstpath, type);
      mkdirsSync2(dir);
      return fs3.symlinkSync(srcpath, dstpath, type);
    }
    module2.exports = {
      createSymlink: u(createSymlink2),
      createSymlinkSync: createSymlinkSync2
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/ensure/index.js
var require_ensure = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/ensure/index.js"(exports2, module2) {
    "use strict";
    var { createFile: createFile2, createFileSync: createFileSync2 } = require_file();
    var { createLink: createLink2, createLinkSync: createLinkSync2 } = require_link();
    var { createSymlink: createSymlink2, createSymlinkSync: createSymlinkSync2 } = require_symlink();
    module2.exports = {
      // file
      createFile: createFile2,
      createFileSync: createFileSync2,
      ensureFile: createFile2,
      ensureFileSync: createFileSync2,
      // link
      createLink: createLink2,
      createLinkSync: createLinkSync2,
      ensureLink: createLink2,
      ensureLinkSync: createLinkSync2,
      // symlink
      createSymlink: createSymlink2,
      createSymlinkSync: createSymlinkSync2,
      ensureSymlink: createSymlink2,
      ensureSymlinkSync: createSymlinkSync2
    };
  }
});

// node_modules/.pnpm/jsonfile@6.1.0/node_modules/jsonfile/utils.js
var require_utils2 = __commonJS({
  "node_modules/.pnpm/jsonfile@6.1.0/node_modules/jsonfile/utils.js"(exports2, module2) {
    function stringify(obj, { EOL = "\n", finalEOL = true, replacer = null, spaces } = {}) {
      const EOF = finalEOL ? EOL : "";
      const str = JSON.stringify(obj, replacer, spaces);
      return str.replace(/\n/g, EOL) + EOF;
    }
    function stripBom(content) {
      if (Buffer.isBuffer(content)) content = content.toString("utf8");
      return content.replace(/^\uFEFF/, "");
    }
    module2.exports = { stringify, stripBom };
  }
});

// node_modules/.pnpm/jsonfile@6.1.0/node_modules/jsonfile/index.js
var require_jsonfile = __commonJS({
  "node_modules/.pnpm/jsonfile@6.1.0/node_modules/jsonfile/index.js"(exports2, module2) {
    var _fs;
    try {
      _fs = require_graceful_fs();
    } catch (_) {
      _fs = require("fs");
    }
    var universalify = require_universalify();
    var { stringify, stripBom } = require_utils2();
    async function _readFile(file, options = {}) {
      if (typeof options === "string") {
        options = { encoding: options };
      }
      const fs3 = options.fs || _fs;
      const shouldThrow = "throws" in options ? options.throws : true;
      let data = await universalify.fromCallback(fs3.readFile)(file, options);
      data = stripBom(data);
      let obj;
      try {
        obj = JSON.parse(data, options ? options.reviver : null);
      } catch (err) {
        if (shouldThrow) {
          err.message = `${file}: ${err.message}`;
          throw err;
        } else {
          return null;
        }
      }
      return obj;
    }
    var readFile5 = universalify.fromPromise(_readFile);
    function readFileSync(file, options = {}) {
      if (typeof options === "string") {
        options = { encoding: options };
      }
      const fs3 = options.fs || _fs;
      const shouldThrow = "throws" in options ? options.throws : true;
      try {
        let content = fs3.readFileSync(file, options);
        content = stripBom(content);
        return JSON.parse(content, options.reviver);
      } catch (err) {
        if (shouldThrow) {
          err.message = `${file}: ${err.message}`;
          throw err;
        } else {
          return null;
        }
      }
    }
    async function _writeFile(file, obj, options = {}) {
      const fs3 = options.fs || _fs;
      const str = stringify(obj, options);
      await universalify.fromCallback(fs3.writeFile)(file, str, options);
    }
    var writeFile3 = universalify.fromPromise(_writeFile);
    function writeFileSync(file, obj, options = {}) {
      const fs3 = options.fs || _fs;
      const str = stringify(obj, options);
      return fs3.writeFileSync(file, str, options);
    }
    var jsonfile = {
      readFile: readFile5,
      readFileSync,
      writeFile: writeFile3,
      writeFileSync
    };
    module2.exports = jsonfile;
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/json/jsonfile.js
var require_jsonfile2 = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/json/jsonfile.js"(exports2, module2) {
    "use strict";
    var jsonFile = require_jsonfile();
    module2.exports = {
      // jsonfile exports
      readJson: jsonFile.readFile,
      readJsonSync: jsonFile.readFileSync,
      writeJson: jsonFile.writeFile,
      writeJsonSync: jsonFile.writeFileSync
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/output-file/index.js
var require_output_file = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/output-file/index.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromPromise;
    var fs3 = require_fs();
    var path6 = require("path");
    var mkdir4 = require_mkdirs();
    var pathExists2 = require_path_exists().pathExists;
    async function outputFile2(file, data, encoding = "utf-8") {
      const dir = path6.dirname(file);
      if (!await pathExists2(dir)) {
        await mkdir4.mkdirs(dir);
      }
      return fs3.writeFile(file, data, encoding);
    }
    function outputFileSync2(file, ...args) {
      const dir = path6.dirname(file);
      if (!fs3.existsSync(dir)) {
        mkdir4.mkdirsSync(dir);
      }
      fs3.writeFileSync(file, ...args);
    }
    module2.exports = {
      outputFile: u(outputFile2),
      outputFileSync: outputFileSync2
    };
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/json/output-json.js
var require_output_json = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/json/output-json.js"(exports2, module2) {
    "use strict";
    var { stringify } = require_utils2();
    var { outputFile: outputFile2 } = require_output_file();
    async function outputJson2(file, data, options = {}) {
      const str = stringify(data, options);
      await outputFile2(file, str, options);
    }
    module2.exports = outputJson2;
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/json/output-json-sync.js
var require_output_json_sync = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/json/output-json-sync.js"(exports2, module2) {
    "use strict";
    var { stringify } = require_utils2();
    var { outputFileSync: outputFileSync2 } = require_output_file();
    function outputJsonSync2(file, data, options) {
      const str = stringify(data, options);
      outputFileSync2(file, str, options);
    }
    module2.exports = outputJsonSync2;
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/json/index.js
var require_json = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/json/index.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromPromise;
    var jsonFile = require_jsonfile2();
    jsonFile.outputJson = u(require_output_json());
    jsonFile.outputJsonSync = require_output_json_sync();
    jsonFile.outputJSON = jsonFile.outputJson;
    jsonFile.outputJSONSync = jsonFile.outputJsonSync;
    jsonFile.writeJSON = jsonFile.writeJson;
    jsonFile.writeJSONSync = jsonFile.writeJsonSync;
    jsonFile.readJSON = jsonFile.readJson;
    jsonFile.readJSONSync = jsonFile.readJsonSync;
    module2.exports = jsonFile;
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/move/move.js
var require_move = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/move/move.js"(exports2, module2) {
    "use strict";
    var fs3 = require_fs();
    var path6 = require("path");
    var { copy: copy2 } = require_copy2();
    var { remove: remove2 } = require_remove();
    var { mkdirp: mkdirp2 } = require_mkdirs();
    var { pathExists: pathExists2 } = require_path_exists();
    var stat4 = require_stat();
    async function move2(src, dest, opts = {}) {
      const overwrite = opts.overwrite || opts.clobber || false;
      const { srcStat, isChangingCase = false } = await stat4.checkPaths(src, dest, "move", opts);
      await stat4.checkParentPaths(src, srcStat, dest, "move");
      const destParent = path6.dirname(dest);
      const parsedParentPath = path6.parse(destParent);
      if (parsedParentPath.root !== destParent) {
        await mkdirp2(destParent);
      }
      return doRename(src, dest, overwrite, isChangingCase);
    }
    async function doRename(src, dest, overwrite, isChangingCase) {
      if (!isChangingCase) {
        if (overwrite) {
          await remove2(dest);
        } else if (await pathExists2(dest)) {
          throw new Error("dest already exists.");
        }
      }
      try {
        await fs3.rename(src, dest);
      } catch (err) {
        if (err.code !== "EXDEV") {
          throw err;
        }
        await moveAcrossDevice(src, dest, overwrite);
      }
    }
    async function moveAcrossDevice(src, dest, overwrite) {
      const opts = {
        overwrite,
        errorOnExist: true,
        preserveTimestamps: true
      };
      await copy2(src, dest, opts);
      return remove2(src);
    }
    module2.exports = move2;
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/move/move-sync.js
var require_move_sync = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/move/move-sync.js"(exports2, module2) {
    "use strict";
    var fs3 = require_graceful_fs();
    var path6 = require("path");
    var copySync2 = require_copy2().copySync;
    var removeSync2 = require_remove().removeSync;
    var mkdirpSync2 = require_mkdirs().mkdirpSync;
    var stat4 = require_stat();
    function moveSync2(src, dest, opts) {
      opts = opts || {};
      const overwrite = opts.overwrite || opts.clobber || false;
      const { srcStat, isChangingCase = false } = stat4.checkPathsSync(src, dest, "move", opts);
      stat4.checkParentPathsSync(src, srcStat, dest, "move");
      if (!isParentRoot(dest)) mkdirpSync2(path6.dirname(dest));
      return doRename(src, dest, overwrite, isChangingCase);
    }
    function isParentRoot(dest) {
      const parent = path6.dirname(dest);
      const parsedPath = path6.parse(parent);
      return parsedPath.root === parent;
    }
    function doRename(src, dest, overwrite, isChangingCase) {
      if (isChangingCase) return rename(src, dest, overwrite);
      if (overwrite) {
        removeSync2(dest);
        return rename(src, dest, overwrite);
      }
      if (fs3.existsSync(dest)) throw new Error("dest already exists.");
      return rename(src, dest, overwrite);
    }
    function rename(src, dest, overwrite) {
      try {
        fs3.renameSync(src, dest);
      } catch (err) {
        if (err.code !== "EXDEV") throw err;
        return moveAcrossDevice(src, dest, overwrite);
      }
    }
    function moveAcrossDevice(src, dest, overwrite) {
      const opts = {
        overwrite,
        errorOnExist: true,
        preserveTimestamps: true
      };
      copySync2(src, dest, opts);
      return removeSync2(src);
    }
    module2.exports = moveSync2;
  }
});

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/move/index.js
var require_move2 = __commonJS({
  "node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/move/index.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromPromise;
    module2.exports = {
      move: u(require_move()),
      moveSync: require_move_sync()
    };
  }
});

// src/extension.ts
var extension_exports = {};
__export(extension_exports, {
  activate: () => activate,
  deactivate: () => deactivate
});
module.exports = __toCommonJS(extension_exports);
var import_ms4 = __toESM(require_ms());
var import_vscode13 = require("vscode");

// src/plugins/app-inspector-webview.ts
var import_promises = require("node:fs/promises");
var import_node_path = __toESM(require("node:path"));
var import_vscode = require("vscode");

// src/plugins.ts
var import_ms = __toESM(require_ms());
var createPlugin = (name, handler) => {
  return {
    name,
    async factory(options) {
      const deactivate2 = await handler(options) ?? (() => {
      });
      return {
        deactivate: deactivate2
      };
    }
  };
};
var PluginManager = class {
  plugins;
  deactivatables;
  constructor(plugins2) {
    this.plugins = plugins2;
    this.deactivatables = [];
  }
  async activate(options) {
    for (const activate2 of this.plugins) {
      const startPlugin = Date.now();
      options.outputChannel.trace(
        `[extension.plugins]: Activating plugin "${activate2.name}"...`
      );
      const deactivatable = await activate2.factory(options);
      this.deactivatables.push(deactivatable);
      const endPlugin = Date.now();
      options.outputChannel.trace(
        `[extension.plugins]: Activated plugin "${activate2.name}" in ${(0, import_ms.default)(
          endPlugin - startPlugin,
          { long: true }
        )}`
      );
    }
  }
  async deactivate() {
    for (const plugin of this.deactivatables) {
      await plugin.deactivate();
    }
  }
};

// src/plugins/app-inspector-webview.ts
var app_inspector_webview_default = createPlugin(
  "app-inspector-webview",
  ({ context, localStackStatusTracker }) => {
    let appInspectorPanel;
    context.subscriptions.push(
      import_vscode.commands.registerCommand("localstack.openAppInspector", async () => {
        if (appInspectorPanel) {
          appInspectorPanel.reveal();
          return;
        }
        const panel = import_vscode.window.createWebviewPanel(
          "localStackAppInspector",
          `App Inspector`,
          import_vscode.ViewColumn.Active,
          {
            enableScripts: true,
            retainContextWhenHidden: true
          }
        );
        appInspectorPanel = panel;
        panel.onDidDispose(() => {
          appInspectorPanel = void 0;
        });
        const appInspectorDist = import_node_path.default.resolve(
          __dirname,
          "../resources/app-inspector/dist"
        );
        const html = await (0, import_promises.readFile)(
          import_node_path.default.join(appInspectorDist, "index.html"),
          "utf-8"
        );
        const extensionVersion = import_vscode.extensions.getExtension("localstack.localstack")?.packageJSON?.version ?? "unknown";
        panel.webview.html = html.replaceAll(/"(\/.*?\.(?:js|css))"/g, (_, asset) => {
          return JSON.stringify(
            panel.webview.asWebviewUri(
              import_vscode.Uri.joinPath(
                context.extensionUri,
                "resources/app-inspector/dist",
                asset
              )
            ).toString()
          );
        }).replace(
          "window.__APP_INSPECTOR_CONTEXT__ = null;",
          `window.__APP_INSPECTOR_CONTEXT__ = ${JSON.stringify({
            source: "vscode",
            ideVersion: import_vscode.version,
            extensionVersion
          })};`
        );
      })
    );
    const provider = new InstancesTreeDataProvider({
      localStackStatusTracker
    });
    const instancesTreeView = import_vscode.window.createTreeView("localstack.instances", {
      treeDataProvider: provider,
      showCollapseAll: false
    });
  }
);
var InstancesTreeItem = class extends import_vscode.TreeItem {
  children;
};
var InstancesTreeDataProvider = class {
  #onDidChangeTreeData = new import_vscode.EventEmitter();
  // biome-ignore lint/suspicious/noConfusingVoidType: void is required by Event
  onDidChangeTreeData = this.#onDidChangeTreeData.event;
  #rootItems = [];
  constructor(options) {
    const appInspectorItem = new InstancesTreeItem(
      "App Inspector",
      import_vscode.TreeItemCollapsibleState.None
    );
    appInspectorItem.description = "Click to open";
    appInspectorItem.command = {
      title: "Open App Inspector",
      command: "localstack.openAppInspector"
    };
    const instanceItem = new InstancesTreeItem(
      "localhost.localstack.cloud:4566",
      import_vscode.TreeItemCollapsibleState.Expanded
    );
    instanceItem.children = [
      (() => {
        const item = new InstancesTreeItem(
          "Status",
          import_vscode.TreeItemCollapsibleState.None
        );
        options.localStackStatusTracker.onChange((status) => {
          item.description = status;
          this.#onDidChangeTreeData.fire(item);
        });
        return item;
      })(),
      appInspectorItem
    ];
    this.#rootItems.push(instanceItem);
    options.localStackStatusTracker.onChange((status) => {
      instanceItem.iconPath = getLocalStackStatusThemeIcon(status);
      this.#onDidChangeTreeData.fire(instanceItem);
    });
  }
  getChildren(element) {
    if (element) {
      return element.children;
    }
    return this.#rootItems;
  }
  getTreeItem(element) {
    return element;
  }
};
function getLocalStackStatusThemeIcon(status) {
  switch (status) {
    case "starting":
      return new import_vscode.ThemeIcon("circle-outline");
    case "running":
      return new import_vscode.ThemeIcon("circle-filled");
    case "stopping":
      return new import_vscode.ThemeIcon(
        "circle-filled",
        new import_vscode.ThemeColor("disabledForeground")
      );
    case "stopped":
      return new import_vscode.ThemeIcon(
        "circle-outline",
        new import_vscode.ThemeColor("disabledForeground")
      );
  }
}

// src/plugins/configure-aws.ts
var import_vscode4 = require("vscode");

// src/utils/configure-aws.ts
var import_promises2 = require("node:dns/promises");
var fs2 = __toESM(require("node:fs/promises"));
var os2 = __toESM(require("node:os"));
var path3 = __toESM(require("node:path"));
var import_vscode3 = require("vscode");

// src/utils/authenticate.ts
var fs = __toESM(require("node:fs/promises"));
var os = __toESM(require("node:os"));
var path2 = __toESM(require("node:path"));
var import_vscode2 = require("vscode");

// src/utils/assert.ts
function assertIsError(error) {
  if (!(error instanceof Error)) {
    throw error;
  }
}

// src/utils/authenticate.ts
async function requestAuthentication(context, cancellationToken) {
  return new Promise((resolve4, reject) => {
    const uriHandler = import_vscode2.window.registerUriHandler({
      handleUri: (uri) => {
        uriHandler.dispose();
        const params = new URLSearchParams(uri.query);
        const authToken = params.get("token");
        if (authToken) {
          resolve4({ authToken });
        } else {
          void import_vscode2.window.showErrorMessage("No token found in URI.");
          reject(new Error("No token found in URI"));
        }
      }
    });
    context.subscriptions.push(uriHandler);
    cancellationToken?.onCancellationRequested(() => {
      uriHandler.dispose();
      resolve4({ cancelled: true });
    });
    void redirectToLocalStack().then(({ cancelled }) => {
      if (cancelled) {
        uriHandler.dispose();
        resolve4({ cancelled: true });
      }
    });
  });
}
async function redirectToLocalStack() {
  const redirectUri = await import_vscode2.env.asExternalUri(
    import_vscode2.Uri.parse(`${import_vscode2.env.uriScheme}://localstack.localstack`)
  );
  const redirectSearchParams = new URLSearchParams(redirectUri.query);
  const url2 = new URL("https://app.localstack.cloud/redirect");
  url2.searchParams.set("name", import_vscode2.env.uriScheme);
  url2.searchParams.set("windowId", redirectSearchParams.get("windowId") ?? "");
  const selection = await import_vscode2.window.showInformationMessage(
    `LocalStack needs to open the browser to continue with the authentication process.`,
    { modal: true },
    "Continue"
  );
  if (!selection) {
    return { cancelled: true };
  }
  const openSuccessful = await import_vscode2.env.openExternal(import_vscode2.Uri.parse(url2.toString()));
  return { cancelled: !openSuccessful };
}
var LOCALSTACK_AUTH_FILENAME = `${os.homedir()}/.localstack/auth.json`;
var LOCALSTACK_AUTH_FILENAME_READABLE = LOCALSTACK_AUTH_FILENAME.replace(
  `${os.homedir()}/`,
  "~/"
);
var AUTH_TOKEN_KEY = "LOCALSTACK_AUTH_TOKEN";
async function saveAuthToken(token, outputChannel) {
  try {
    await fs.mkdir(path2.dirname(LOCALSTACK_AUTH_FILENAME), { recursive: true });
    await fs.writeFile(
      LOCALSTACK_AUTH_FILENAME,
      JSON.stringify({ [AUTH_TOKEN_KEY]: token }, null, 2)
    );
  } catch (error) {
    assertIsError(error);
    outputChannel.error(
      `Failed to save auth token to ${LOCALSTACK_AUTH_FILENAME_READABLE}`
    );
    outputChannel.error(error);
    import_vscode2.window.showErrorMessage(
      `Failed to save auth token to ${LOCALSTACK_AUTH_FILENAME_READABLE}`,
      "View Logs"
    ).then(() => {
      outputChannel.show(true);
    });
  }
}
function isAuthTokenPresent(authObject) {
  return typeof authObject === "object" && authObject !== null && AUTH_TOKEN_KEY in authObject;
}
async function readAuthToken() {
  try {
    const authJson = await fs.readFile(LOCALSTACK_AUTH_FILENAME, "utf-8");
    const authObject = JSON.parse(authJson);
    if (!isAuthTokenPresent(authObject)) {
      return "";
    }
    const authToken = authObject[AUTH_TOKEN_KEY];
    if (typeof authToken !== "string") {
      return "";
    }
    return authToken;
  } catch {
    return "";
  }
}
async function checkIsAuthenticated() {
  return await readAuthToken() !== "";
}

// src/utils/ini-parser.ts
function parseIni(content) {
  const lines = content.split("\n");
  const sections = [];
  const header = [];
  let currentSection = null;
  let inHeader = true;
  for (const line of lines) {
    const trimmedLine = line.trim();
    if (trimmedLine.startsWith("[") && trimmedLine.endsWith("]")) {
      if (currentSection) {
        sections.push(currentSection);
      }
      inHeader = false;
      const sectionHeader = trimmedLine.slice(1, -1);
      currentSection = {
        name: sectionHeader,
        properties: {},
        lines: [line]
      };
    } else if (trimmedLine.includes("=") && currentSection && !trimmedLine.startsWith("#") && !trimmedLine.startsWith(";")) {
      const [key, ...valueParts] = trimmedLine.split("=");
      const value = valueParts.join("=").trim();
      currentSection.properties[key.trim()] = value;
      currentSection.lines.push(line);
    } else {
      if (inHeader) {
        header.push(line);
      } else if (currentSection) {
        currentSection.lines.push(line);
      } else {
        header.push(line);
      }
    }
  }
  if (currentSection) {
    sections.push(currentSection);
  }
  return { sections, header };
}
function serializeIni(iniFile) {
  const result = [];
  result.push(...iniFile.header);
  for (let i = 0; i < iniFile.sections.length; i++) {
    const section = iniFile.sections[i];
    if (i > 0 || iniFile.header.length > 0) {
      const lastLine = result[result.length - 1];
      if (lastLine !== void 0 && lastLine.trim() !== "") {
        result.push("");
      }
    }
    result.push(...section.lines);
  }
  return result.join("\n");
}
function updateIniSection(iniFile, sectionName, properties) {
  const existingIndex = iniFile.sections.findIndex(
    (s) => s.name === sectionName
  );
  if (existingIndex >= 0) {
    const existingSection = iniFile.sections[existingIndex];
    const updatedLines = [];
    const updatedProperties = { ...existingSection.properties };
    const updatedKeys = /* @__PURE__ */ new Set();
    for (const line of existingSection.lines) {
      const trimmedLine = line.trim();
      if (trimmedLine.startsWith("[")) {
        updatedLines.push(line);
      } else if (trimmedLine.includes("=") && !trimmedLine.startsWith("#") && !trimmedLine.startsWith(";")) {
        const [key] = trimmedLine.split("=");
        const cleanKey = key.trim();
        if (cleanKey in properties) {
          const indentation = line.match(/^\s*/)?.[0] || "";
          updatedLines.push(
            `${indentation}${cleanKey} = ${properties[cleanKey]}`
          );
          updatedProperties[cleanKey] = properties[cleanKey];
          updatedKeys.add(cleanKey);
        } else {
          updatedLines.push(line);
        }
      } else {
        updatedLines.push(line);
      }
    }
    for (const [key, value] of Object.entries(properties)) {
      if (!updatedKeys.has(key)) {
        updatedLines.push(`${key} = ${value}`);
        updatedProperties[key] = value;
      }
    }
    const updatedSections = [...iniFile.sections];
    updatedSections[existingIndex] = {
      name: sectionName,
      properties: updatedProperties,
      lines: updatedLines
    };
    return {
      ...iniFile,
      sections: updatedSections
    };
  } else {
    const newSection = {
      name: sectionName,
      properties: { ...properties },
      lines: [
        `[${sectionName}]`,
        ...Object.entries(properties).map(
          ([key, value]) => `${key} = ${value}`
        )
      ]
    };
    return {
      ...iniFile,
      sections: [...iniFile.sections, newSection]
    };
  }
}

// src/utils/configure-aws.ts
var LOCALSTACK_CONFIG_PROFILE_NAME = "profile localstack";
var VALID_HOSTNAMES = [
  "localhost.localstack.cloud",
  "127.0.0.1",
  "localhost"
];
var DEFAULT_PORT = "4566";
var LOCALSTACK_CONFIG_PROPERTIES = {
  region: "us-east-1",
  output: "json"
};
var LOCALSTACK_CREDENTIALS_PROFILE_NAME = "localstack";
var LOCALSTACK_CREDENTIALS_PROPERTIES = {
  aws_access_key_id: "test",
  aws_secret_access_key: "test"
};
var AWS_DIRECTORY = path3.join(os2.homedir(), ".aws");
var AWS_CONFIG_FILENAME = path3.join(AWS_DIRECTORY, "config");
var AWS_CREDENTIALS_FILENAME = path3.join(AWS_DIRECTORY, "credentials");
async function overrideSelection(filesToModify, override = false) {
  if (override === true) {
    return "Override";
  }
  const fileList = filesToModify.join(" and ");
  const selection = await import_vscode3.window.showWarningMessage(
    `The AWS profile named "localstack" in ${fileList} exists, but does not match the expected properties. Do you want to override it?`,
    "Override"
  );
  return selection;
}
function isValidEndpointUrl(url2) {
  if (!url2) return false;
  try {
    const parsed = new URL(url2);
    return (parsed.protocol === "http:" || parsed.protocol === "https:") && VALID_HOSTNAMES.includes(parsed.hostname) && parsed.port !== "";
  } catch {
    return false;
  }
}
async function checkIfConfigNeedsOverride(section) {
  if (!section) {
    return true;
  }
  if (section.properties.endpoint_url === "http://localhost.localstack.cloud:4566") {
    const isDnsResolved = await dnsResolveCheck(void 0);
    if (!isDnsResolved) {
      return true;
    }
  }
  return !(section.properties.region && section.properties.endpoint_url && isValidEndpointUrl(section.properties.endpoint_url));
}
function checkIfCredentialsNeedsOverride(section) {
  if (!section) {
    return true;
  }
  return !(section.properties.aws_access_key_id === LOCALSTACK_CREDENTIALS_PROPERTIES.aws_access_key_id && section.properties.aws_secret_access_key === LOCALSTACK_CREDENTIALS_PROPERTIES.aws_secret_access_key);
}
async function getProfile(filename, profileName) {
  const contents = await readFile4(filename);
  const iniFile = parseIni(contents);
  const section = iniFile.sections.find((s) => s.name === profileName);
  return { contents, iniFile, section };
}
async function dnsResolveCheck(outputChannel) {
  try {
    const addresses = await (0, import_promises2.resolve)("test.localhost.localstack.cloud");
    return addresses.includes("127.0.0.1");
  } catch (error) {
    outputChannel?.warn(
      `[aws-profile]: Could not resolve "test.localhost.localstack.cloud". Falling back to "http://127.0.0.1:4566" for the endpoint_url in AWS profile "localstack". Your system may have DNS Rebind Protection enabled, which can block custom DNS names like "localhost.localstack.cloud"`
    );
    return false;
  }
}
async function configureAwsConfigProfile(awsConfigFilename, contents, iniFile, section, overrideDecision = void 0, outputChannel) {
  const awsConfigFilenameReadable = awsConfigFilename.replace(
    os2.homedir(),
    "~"
  );
  try {
    if (section) {
      if (overrideDecision === "Override") {
        const isDnsResolved2 = await dnsResolveCheck(outputChannel);
        const endpointUrl2 = isDnsResolved2 ? `http://localhost.localstack.cloud:${DEFAULT_PORT}` : `http://127.0.0.1:${DEFAULT_PORT}`;
        const updatedIniFile2 = updateIniSection(
          iniFile,
          LOCALSTACK_CONFIG_PROFILE_NAME,
          {
            region: LOCALSTACK_CONFIG_PROPERTIES.region,
            output: LOCALSTACK_CONFIG_PROPERTIES.output,
            endpoint_url: endpointUrl2
          }
        );
        const updatedContents2 = `${serializeIni(updatedIniFile2)}
`;
        await fs2.writeFile(awsConfigFilename, updatedContents2);
        return true;
      } else if (overrideDecision === void 0) {
        return void 0;
      }
      return false;
    }
    const isDnsResolved = await dnsResolveCheck(outputChannel);
    const endpointUrl = isDnsResolved ? `http://localhost.localstack.cloud:${DEFAULT_PORT}` : `http://127.0.0.1:${DEFAULT_PORT}`;
    const updatedIniFile = updateIniSection(
      iniFile,
      LOCALSTACK_CONFIG_PROFILE_NAME,
      {
        region: LOCALSTACK_CONFIG_PROPERTIES.region,
        output: LOCALSTACK_CONFIG_PROPERTIES.output,
        endpoint_url: endpointUrl
      }
    );
    const updatedContents = contents.trim() === "" ? `${serializeIni(updatedIniFile).trim()}
` : `${serializeIni(updatedIniFile)}
`;
    await fs2.writeFile(awsConfigFilename, updatedContents);
    return true;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    void import_vscode3.window.showErrorMessage(
      `Failed to configure the AWS profile named "localstack" in [${awsConfigFilenameReadable}]: ${errorMessage}`
    );
  }
}
async function configureCredentialsProfile(awsCredentialsFilename, contents, iniFile, section, overrideDecision = void 0) {
  const awsCredentialsFilenameReadable = awsCredentialsFilename.replace(
    os2.homedir(),
    "~"
  );
  try {
    if (section) {
      if (overrideDecision === "Override") {
        const updatedIniFile2 = updateIniSection(
          iniFile,
          LOCALSTACK_CREDENTIALS_PROFILE_NAME,
          LOCALSTACK_CREDENTIALS_PROPERTIES
        );
        const updatedContents2 = `${serializeIni(updatedIniFile2)}
`;
        await fs2.writeFile(awsCredentialsFilename, updatedContents2);
        return true;
      } else if (overrideDecision === void 0) {
        return void 0;
      }
      return false;
    }
    const updatedIniFile = updateIniSection(
      iniFile,
      LOCALSTACK_CREDENTIALS_PROFILE_NAME,
      LOCALSTACK_CREDENTIALS_PROPERTIES
    );
    const updatedContents = contents.trim() === "" ? `${serializeIni(updatedIniFile).trim()}
` : `${serializeIni(updatedIniFile)}
`;
    await fs2.writeFile(awsCredentialsFilename, updatedContents);
    return true;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    void import_vscode3.window.showErrorMessage(
      `Failed to configure the AWS profile named "localstack" in [${awsCredentialsFilenameReadable}]: ${errorMessage}`
    );
  }
  return false;
}
function isErrorWithCode(error, code) {
  return typeof error === "object" && error !== null && "code" in error && error.code === code;
}
async function readFile4(fileName) {
  try {
    const credentials = await fs2.readFile(fileName, "utf-8");
    return credentials;
  } catch (error) {
    if (isErrorWithCode(error, "ENOENT")) {
      return "";
    }
    throw error;
  }
}
async function configureAwsProfiles(options) {
  const trigger = options.origin ?? "manual_trigger";
  const startedAt = (/* @__PURE__ */ new Date()).toISOString();
  const awsDirectory = options.awsDirectory ?? AWS_DIRECTORY;
  await fs2.mkdir(awsDirectory, { recursive: true });
  const awsConfigFilename = path3.join(awsDirectory, "config");
  const awsCredentialsFilename = path3.join(awsDirectory, "credentials");
  const [
    {
      contents: configContents,
      iniFile: configIniFile,
      section: configSection
    },
    {
      contents: credentialsContents,
      iniFile: credentialsIniFile,
      section: credentialsSection
    }
  ] = await Promise.all([
    getProfile(awsConfigFilename, LOCALSTACK_CONFIG_PROFILE_NAME),
    getProfile(awsCredentialsFilename, LOCALSTACK_CREDENTIALS_PROFILE_NAME)
  ]);
  let overrideDecision;
  let configModified;
  let credentialsModified;
  const configNeedsOverride = await checkIfConfigNeedsOverride(configSection);
  const credentialsNeedsOverride = checkIfCredentialsNeedsOverride(credentialsSection);
  const authToken = await readAuthToken();
  if (credentialsSection && configSection) {
    if (!configNeedsOverride && !credentialsNeedsOverride) {
      if (options?.notifyNoChangesMade) {
        void import_vscode3.window.showInformationMessage(
          'The AWS profile named "localstack" was already present, so no changes were made.'
        );
      }
      options.telemetry?.track({
        name: "aws_profile_configured",
        payload: {
          namespace: "onboarding",
          origin: trigger,
          step_order: 4,
          started_at: startedAt,
          ended_at: (/* @__PURE__ */ new Date()).toISOString(),
          status: "COMPLETED",
          auth_token: authToken
        }
      });
      return;
    } else {
      if (options?.forceOverride) {
        overrideDecision = "Override";
      } else {
        const filesToModify = [];
        if (configNeedsOverride) filesToModify.push("~/.aws/config");
        if (credentialsNeedsOverride) filesToModify.push("~/.aws/credentials");
        overrideDecision = await overrideSelection(filesToModify, false);
      }
    }
  } else {
    overrideDecision = "Override";
  }
  if (overrideDecision === void 0) {
    options.telemetry?.track({
      name: "aws_profile_configured",
      payload: {
        namespace: "onboarding",
        origin: trigger,
        step_order: 4,
        started_at: startedAt,
        ended_at: (/* @__PURE__ */ new Date()).toISOString(),
        status: "SKIPPED",
        auth_token: authToken
      }
    });
    return;
  } else if (overrideDecision === "Override") {
    if (configNeedsOverride && credentialsNeedsOverride) {
      [configModified, credentialsModified] = await Promise.all([
        configureAwsConfigProfile(
          awsConfigFilename,
          configContents,
          configIniFile,
          configSection,
          overrideDecision,
          options.outputChannel
        ),
        configureCredentialsProfile(
          awsCredentialsFilename,
          credentialsContents,
          credentialsIniFile,
          credentialsSection,
          overrideDecision
        )
      ]);
      void import_vscode3.window.showInformationMessage(
        'Successfully added the AWS profile named "localstack" to "~/.aws/config" and "~/.aws/credentials".'
      );
      options.telemetry?.track({
        name: "aws_profile_configured",
        payload: {
          namespace: "onboarding",
          origin: trigger,
          step_order: 4,
          started_at: startedAt,
          ended_at: (/* @__PURE__ */ new Date()).toISOString(),
          status: "COMPLETED",
          auth_token: authToken
        }
      });
    } else if (configNeedsOverride) {
      configModified = await configureAwsConfigProfile(
        awsConfigFilename,
        configContents,
        configIniFile,
        configSection,
        overrideDecision,
        options.outputChannel
      );
      void import_vscode3.window.showInformationMessage(
        'Successfully added the AWS profile named "localstack" to "~/.aws/config".'
      );
      options.telemetry?.track({
        name: "aws_profile_configured",
        payload: {
          namespace: "onboarding",
          origin: trigger,
          step_order: 4,
          started_at: startedAt,
          ended_at: (/* @__PURE__ */ new Date()).toISOString(),
          status: "COMPLETED",
          auth_token: authToken
        }
      });
    } else if (credentialsNeedsOverride) {
      credentialsModified = await configureCredentialsProfile(
        awsCredentialsFilename,
        credentialsContents,
        credentialsIniFile,
        credentialsSection,
        overrideDecision
      );
      void import_vscode3.window.showInformationMessage(
        'Successfully added the AWS profile named "localstack" to "~/.aws/credentials".'
      );
      options.telemetry?.track({
        name: "aws_profile_configured",
        payload: {
          namespace: "onboarding",
          origin: trigger,
          step_order: 4,
          started_at: startedAt,
          ended_at: (/* @__PURE__ */ new Date()).toISOString(),
          status: "COMPLETED",
          auth_token: authToken
        }
      });
    }
  }
}
async function checkIsProfileConfigured() {
  try {
    const [{ section: configSection }, { section: credentialsSection }] = await Promise.all([
      getProfile(AWS_CONFIG_FILENAME, LOCALSTACK_CONFIG_PROFILE_NAME),
      getProfile(
        AWS_CREDENTIALS_FILENAME,
        LOCALSTACK_CREDENTIALS_PROFILE_NAME
      )
    ]);
    const configNeedsOverride = await checkIfConfigNeedsOverride(configSection);
    const credentialsNeedsOverride = checkIfCredentialsNeedsOverride(credentialsSection);
    if (configNeedsOverride || credentialsNeedsOverride) {
      return false;
    }
    return true;
  } catch (error) {
    return false;
  }
}

// src/plugins/configure-aws.ts
var configure_aws_default = createPlugin(
  "configure-aws",
  ({ context, telemetry, outputChannel }) => {
    context.subscriptions.push(
      import_vscode4.commands.registerCommand("localstack.configureAwsProfiles", async () => {
        await configureAwsProfiles({
          telemetry,
          notifyNoChangesMade: true,
          outputChannel
        });
      })
    );
  }
);

// src/plugins/logs.ts
var import_node_child_process = require("node:child_process");
var import_vscode5 = require("vscode");

// src/utils/spawn.ts
var childProcess = __toESM(require("node:child_process"));
var import_node_os = __toESM(require("node:os"));
var knownLogTypes = [
  "TRACE",
  "DEBUG",
  "INFO",
  "WARN",
  "WARNING",
  "ERROR",
  "FATAL",
  "CRITICAL"
];
function parseLine(line) {
  const regex = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?)[ ]+([A-Z]+)[ ]+(.*)$/;
  const match = line.match(regex);
  if (match) {
    const [, , logTypeRaw, rest] = match;
    const logType = knownLogTypes.includes(logTypeRaw) ? logTypeRaw : void 0;
    return {
      line: rest.trim(),
      logType
    };
  }
  return {
    line,
    logType: void 0
  };
}
var logTypeToOutputChannelMethod = {
  CRITICAL: "error",
  DEBUG: "debug",
  ERROR: "error",
  FATAL: "error",
  INFO: "info",
  TRACE: "trace",
  WARN: "warn",
  WARNING: "warn"
};
function pipeToLogOutputChannel(child, outputChannel, outputLabel) {
  const writeToOutputChannel = (data, defaultMethod) => {
    const output = data.toString().split("\n").map((line) => line.trim()).filter((line) => line !== "").map((line) => parseLine(line));
    for (const { line, logType } of output) {
      const method = logType ? logTypeToOutputChannelMethod[logType] : defaultMethod;
      outputChannel[method](`${outputLabel}${line.trim()}`);
    }
  };
  child.stdout?.on(
    "data",
    (data) => writeToOutputChannel(data, "info")
  );
  child.stderr?.on(
    "data",
    (data) => writeToOutputChannel(data, "error")
  );
  child.on("close", (code) => {
    if (code === 0) {
      outputChannel.info(`${outputLabel}Process ended (exit code = ${code})`);
    } else {
      outputChannel.error(`${outputLabel}Process ended (exit code = ${code})`);
    }
  });
}
var SpawnError = class extends Error {
  command;
  code;
  signal;
  constructor(options) {
    super(`Command [${options.command}] failed with code [${options.code}]`);
    this.command = options.command;
    this.code = options.code;
    this.signal = options.signal;
  }
};
var spawn2 = (command, args, options) => {
  return new Promise(
    (resolve4, reject) => {
      const { outputChannel } = options;
      const outputLabel = options.outputLabel ? `[${options.outputLabel}]: ` : "";
      const commandLine = [command, ...args].join(" ");
      outputChannel.info(`${outputLabel}$ ${commandLine}`);
      const spawnOptions = {
        shell: true,
        stdio: ["pipe", "pipe", "pipe"],
        env: options.environment
      };
      const child = childProcess.spawn(command, args, spawnOptions);
      const killChild = () => {
        const isWindows2 = import_node_os.default.platform() === "win32";
        if (isWindows2) {
          child.kill("SIGTERM");
        } else {
          child.kill("SIGINT");
        }
      };
      const disposeCancel = options.cancellationToken?.onCancellationRequested(
        () => {
          outputChannel.appendLine(
            `${outputLabel}Command cancelled: ${commandLine}`
          );
          killChild();
          reject(new Error("Command cancelled"));
        }
      );
      pipeToLogOutputChannel(child, outputChannel, outputLabel);
      if (options.onStderr) {
        child.stderr?.on(
          "data",
          (data) => options.onStderr?.(data, {
            abort() {
              killChild();
            }
          })
        );
      }
      child.on("close", (code, signal) => {
        disposeCancel?.dispose();
        if (code === 0) {
          resolve4({ code, signal });
        } else {
          const error = new SpawnError({ command, code, signal });
          reject(error);
        }
      });
      child.on("error", (error) => {
        reject(error);
      });
    }
  );
};

// src/plugins/logs.ts
var logs_default = createPlugin(
  "logs",
  ({ context, outputChannel, containerStatusTracker }) => {
    context.subscriptions.push(
      import_vscode5.commands.registerCommand("localstack.viewLogs", () => {
        outputChannel.show(true);
      })
    );
    let logsProcess;
    const startLogging = () => {
      logsProcess?.kill();
      const now = Math.floor(Date.now() / 1e3);
      logsProcess = (0, import_node_child_process.spawn)(
        "docker",
        ["logs", "localstack-main", "--follow", "--since", String(now)],
        {
          stdio: "pipe"
        }
      );
      pipeToLogOutputChannel(logsProcess, outputChannel, "[localstack.logs]: ");
    };
    const stopLogging = () => {
      logsProcess?.kill();
      logsProcess = void 0;
    };
    containerStatusTracker.onChange((status) => {
      if (status === "running") {
        startLogging();
      } else if (status === "stopped") {
        stopLogging();
      }
    });
    context.subscriptions.push({
      dispose() {
        logsProcess?.kill();
      }
    });
  }
);

// src/plugins/manage.ts
var import_vscode8 = require("vscode");

// node_modules/.pnpm/uuid@14.0.0/node_modules/uuid/dist-node/stringify.js
var byteToHex = [];
for (let i = 0; i < 256; ++i) {
  byteToHex.push((i + 256).toString(16).slice(1));
}
function unsafeStringify(arr, offset = 0) {
  return (byteToHex[arr[offset + 0]] + byteToHex[arr[offset + 1]] + byteToHex[arr[offset + 2]] + byteToHex[arr[offset + 3]] + "-" + byteToHex[arr[offset + 4]] + byteToHex[arr[offset + 5]] + "-" + byteToHex[arr[offset + 6]] + byteToHex[arr[offset + 7]] + "-" + byteToHex[arr[offset + 8]] + byteToHex[arr[offset + 9]] + "-" + byteToHex[arr[offset + 10]] + byteToHex[arr[offset + 11]] + byteToHex[arr[offset + 12]] + byteToHex[arr[offset + 13]] + byteToHex[arr[offset + 14]] + byteToHex[arr[offset + 15]]).toLowerCase();
}

// node_modules/.pnpm/uuid@14.0.0/node_modules/uuid/dist-node/rng.js
var rnds8 = new Uint8Array(16);
function rng() {
  return crypto.getRandomValues(rnds8);
}

// node_modules/.pnpm/uuid@14.0.0/node_modules/uuid/dist-node/v7.js
var _state = {};
function v7(options, buf, offset) {
  let bytes;
  if (options) {
    bytes = v7Bytes(options.random ?? options.rng?.() ?? rng(), options.msecs, options.seq, buf, offset);
  } else {
    const now = Date.now();
    const rnds = rng();
    updateV7State(_state, now, rnds);
    bytes = v7Bytes(rnds, _state.msecs, _state.seq, buf, offset);
  }
  return buf ?? unsafeStringify(bytes);
}
function updateV7State(state, now, rnds) {
  state.msecs ??= -Infinity;
  state.seq ??= 0;
  if (now > state.msecs) {
    state.seq = rnds[6] << 23 | rnds[7] << 16 | rnds[8] << 8 | rnds[9];
    state.msecs = now;
  } else {
    state.seq = state.seq + 1 | 0;
    if (state.seq === 0) {
      state.msecs++;
    }
  }
  return state;
}
function v7Bytes(rnds, msecs, seq, buf, offset = 0) {
  if (rnds.length < 16) {
    throw new Error("Random bytes length must be >= 16");
  }
  if (!buf) {
    buf = new Uint8Array(16);
    offset = 0;
  } else {
    if (offset < 0 || offset + 16 > buf.length) {
      throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
    }
  }
  msecs ??= Date.now();
  seq ??= rnds[6] * 127 << 24 | rnds[7] << 16 | rnds[8] << 8 | rnds[9];
  buf[offset++] = msecs / 1099511627776 & 255;
  buf[offset++] = msecs / 4294967296 & 255;
  buf[offset++] = msecs / 16777216 & 255;
  buf[offset++] = msecs / 65536 & 255;
  buf[offset++] = msecs / 256 & 255;
  buf[offset++] = msecs & 255;
  buf[offset++] = 112 | seq >>> 28 & 15;
  buf[offset++] = seq >>> 20 & 255;
  buf[offset++] = 128 | seq >>> 14 & 63;
  buf[offset++] = seq >>> 6 & 255;
  buf[offset++] = seq << 2 & 255 | rnds[10] & 3;
  buf[offset++] = rnds[11];
  buf[offset++] = rnds[12];
  buf[offset++] = rnds[13];
  buf[offset++] = rnds[14];
  buf[offset++] = rnds[15];
  return buf;
}
var v7_default = v7;

// src/utils/manage.ts
var import_vscode7 = require("vscode");

// src/utils/cli.ts
var import_node_fs = require("node:fs");
var import_promises3 = require("node:fs/promises");
var import_vscode6 = require("vscode");

// src/constants.ts
var import_node_os2 = require("node:os");
var import_node_path2 = require("node:path");
var LOCAL_CLI_INSTALLATION_DIRNAME = (0, import_node_path2.join)(
  (0, import_node_os2.homedir)(),
  ".local",
  "localstack"
);
var systemDrive = process.env.SystemDrive || "C:";
var GLOBAL_CLI_INSTALLATION_DIRNAME = (0, import_node_path2.join)(
  systemDrive,
  "Program Files",
  "localstack"
);
var CLI_UNIX_PATHS = [
  "localstack",
  (0, import_node_path2.join)("/", "usr", "bin", "localstack"),
  (0, import_node_path2.join)("/", "usr", "local", "bin", "localstack"),
  (0, import_node_path2.join)("/", "opt", "homebrew", "bin", "localstack"),
  (0, import_node_path2.join)("/", "home", "linuxbrew", ".linuxbrew", "bin", "localstack"),
  (0, import_node_path2.join)((0, import_node_os2.homedir)(), ".linuxbrew", "bin", "localstack"),
  (0, import_node_path2.join)((0, import_node_os2.homedir)(), ".local", "bin", "localstack"),
  (0, import_node_path2.join)(LOCAL_CLI_INSTALLATION_DIRNAME, "localstack")
];
var CLI_WINDOWS_PATHS = [
  "localstack.exe",
  (0, import_node_path2.join)(GLOBAL_CLI_INSTALLATION_DIRNAME, "localstack", "localstack.exe"),
  (0, import_node_path2.join)(LOCAL_CLI_INSTALLATION_DIRNAME, "localstack.exe")
];
var CLI_PATHS = (0, import_node_os2.platform)() === "win32" ? CLI_WINDOWS_PATHS : CLI_UNIX_PATHS;
var LOCALSTACK_DOCKER_IMAGE_NAME = "localstack/localstack-pro";

// src/utils/exec.ts
var childProcess2 = __toESM(require("node:child_process"));
var util = __toESM(require("node:util"));
var exec2 = util.promisify(childProcess2.exec);

// src/utils/cli.ts
var IMAGE_NAME = LOCALSTACK_DOCKER_IMAGE_NAME;
var LOCALSTACK_LDM_PREVIEW = "1";
var findLocalStack = async () => {
  const config2 = import_vscode6.workspace.getConfiguration("localstack");
  const customLocation = config2.get("cli.location");
  if (customLocation) {
    try {
      await (0, import_promises3.access)(customLocation, import_node_fs.constants.X_OK);
      return customLocation;
    } catch (error) {
      throw new Error(
        `Configured LocalStack CLI location '${customLocation}' is not accessible: ${error instanceof Error ? error.message : String(error)}`,
        { cause: error }
      );
    }
  }
  for (const CLI_PATH of CLI_PATHS) {
    try {
      await (0, import_promises3.access)(CLI_PATH, import_node_fs.constants.X_OK);
      return CLI_PATH;
    } catch {
    }
  }
  throw new Error(
    "LocalStack CLI could not be found in any of the default locations"
  );
};
var execLocalStack = async (args, options) => {
  const cli = await findLocalStack();
  const response = await exec2([`"${cli}"`, ...args].join(" "), {
    env: {
      ...process.env,
      IMAGE_NAME,
      LOCALSTACK_LDM_PREVIEW
    }
  });
  return response;
};
var spawnLocalStack = async (args, options) => {
  const cli = await findLocalStack();
  return spawn2(`"${cli}"`, args, {
    outputChannel: options.outputChannel,
    outputLabel: `localstack.${args[0]}`,
    cancellationToken: options.cancellationToken,
    environment: {
      ...process.env,
      IMAGE_NAME,
      LOCALSTACK_LDM_PREVIEW
    },
    onStderr: options.onStderr
  });
};

// src/utils/license.ts
var import_node_os3 = require("node:os");
var import_node_path3 = require("node:path");
var cacheDirectory = () => {
  switch ((0, import_node_os3.platform)()) {
    case "win32":
      return (0, import_node_path3.join)(process.env.LOCALAPPDATA, "cache");
    case "darwin":
      return (0, import_node_path3.join)((0, import_node_os3.homedir)(), "Library", "Caches");
    default:
      return process.env.XDG_CACHE_HOME ?? (0, import_node_path3.join)((0, import_node_os3.homedir)(), ".cache");
  }
};
var LICENSE_FILENAME = (0, import_node_path3.join)(
  cacheDirectory(),
  "localstack-cli",
  "license.json"
);
var LICENSE_VALIDITY_MARKER = "license validity: valid";
async function checkIsLicenseValid(outputChannel) {
  try {
    const licenseInfoResponse = await execLocalStack(["license", "info"], {
      outputChannel
    });
    return licenseInfoResponse.stdout.includes(LICENSE_VALIDITY_MARKER);
  } catch (error) {
    outputChannel.error(error instanceof Error ? error : String(error));
    return false;
  }
}
async function activateLicense(outputChannel) {
  try {
    await execLocalStack(["license", "activate"], {
      outputChannel
    });
  } catch (error) {
    outputChannel.error(error instanceof Error ? error : String(error));
  }
}
async function activateLicenseUntilValid(outputChannel, cancellationToken) {
  while (true) {
    if (cancellationToken.isCancellationRequested) {
      break;
    }
    const licenseIsValid = await checkIsLicenseValid(outputChannel);
    if (licenseIsValid) {
      break;
    }
    await activateLicense(outputChannel);
    await new Promise((resolve4) => setTimeout(resolve4, 1e3));
  }
}

// src/utils/manage.ts
async function fetchHealth() {
  try {
    const response = await fetch("http://127.0.0.1:4566/_localstack/health");
    return response.ok;
  } catch {
    return false;
  }
}
async function fetchLocalStackSessionId() {
  for (let attempt = 0; attempt < 10; attempt++) {
    try {
      const response = await fetch("http://127.0.0.1:4566/_localstack/info");
      if (response.ok) {
        const json = await response.json();
        if (typeof json === "object" && json !== null && "session_id" in json) {
          return typeof json.session_id === "string" ? json.session_id : "";
        }
      }
    } catch {
    }
    await new Promise((resolve4) => setTimeout(resolve4, 1e3));
  }
  return "";
}
async function startLocalStack(outputChannel, telemetry) {
  void showInformationMessage("Starting LocalStack.", {
    title: "View Logs",
    command: "localstack.viewLogs"
  });
  const authToken = await readAuthToken();
  try {
    await spawnLocalStack(
      [
        "start",
        // DO NOT REMOVE!
        // When spawning localstack in a subprocess from a VSCode extension in Windows, the banner will output the whale emoticon (🐳),
        // and then omething regarding text encoding fails, making the process to stop with the following error:
        // `\u274c Error: 'charmap' codec can't encode character '\U0001f433' in position 35: character maps to <undefined>`.
        "--no-banner",
        // On Windows, use detached so the process doesn't have a chance to print special unicode characters.
        "--detached"
      ],
      {
        outputChannel,
        onStderr(data, context) {
          const text = data.toString();
          if (text.includes(
            "localstack.utils.container_utils.container_client.ContainerException"
          )) {
            context.abort();
            throw new Error("ContainerException");
          }
        }
      }
    );
    const emulatorSessionId = await fetchLocalStackSessionId();
    telemetry.track({
      name: "started",
      payload: {
        namespace: "emulator",
        status: "COMPLETED",
        emulator_session_id: emulatorSessionId,
        auth_token: authToken
      }
    });
  } catch (error) {
    const isLicenseValid = await checkIsLicenseValid(outputChannel);
    if (isLicenseValid === false) {
      void showErrorMessage("No valid LocalStack license found.", {
        title: "Go to License settings",
        command: "localstack.openLicensePage"
      });
    } else {
      void showErrorMessage("Failed to start LocalStack.", {
        title: "View Logs",
        command: "localstack.viewLogs"
      });
      throw error;
    }
    telemetry.track({
      name: "started",
      payload: {
        namespace: "emulator",
        status: "FAILED",
        errors: [String(error)],
        auth_token: authToken
      }
    });
  }
}
async function stopLocalStack(outputChannel, telemetry) {
  void showInformationMessage("Stopping LocalStack.");
  const authToken = await readAuthToken();
  try {
    const emulatorSessionId = await fetchLocalStackSessionId();
    await spawnLocalStack(["stop"], {
      outputChannel
    });
    telemetry.track({
      name: "stopped",
      payload: {
        namespace: "emulator",
        status: "COMPLETED",
        emulator_session_id: emulatorSessionId,
        auth_token: authToken
      }
    });
  } catch (error) {
    void showErrorMessage("Failed to stop LocalStack.", {
      title: "View Logs",
      command: "localstack.viewLogs"
    });
    telemetry.track({
      name: "stopped",
      payload: {
        namespace: "emulator",
        status: "FAILED",
        errors: [String(error)],
        auth_token: authToken
      }
    });
  }
}
async function openLicensePage() {
  const url2 = new URL("https://app.localstack.cloud/settings/auth-tokens");
  const openSuccessful = await import_vscode7.env.openExternal(import_vscode7.Uri.parse(url2.toString()));
  if (!openSuccessful) {
    import_vscode7.window.showErrorMessage(
      `Open LocalStack License page in browser by entering the URL manually: ${url2.toString()}`
    );
  }
}
async function showInformationMessage(message, ...items) {
  const selection = await import_vscode7.window.showInformationMessage(message, ...items);
  if (selection) {
    await import_vscode7.commands.executeCommand(selection.command);
  }
}
async function showErrorMessage(message, ...items) {
  const selection = await import_vscode7.window.showErrorMessage(message, ...items);
  if (selection) {
    await import_vscode7.commands.executeCommand(selection.command);
  }
}
async function getOrCreateExtensionSessionId(context) {
  let sessionId = context.workspaceState.get("session_id");
  if (!sessionId) {
    sessionId = v7_default();
    await context.workspaceState.update("session_id", sessionId);
  }
  return sessionId;
}

// src/plugins/manage.ts
var manage_default = createPlugin(
  "manage",
  ({ context, outputChannel, telemetry, localStackStatusTracker }) => {
    context.subscriptions.push(
      import_vscode8.commands.registerCommand("localstack.start", async () => {
        if (localStackStatusTracker.status() !== "stopped") {
          import_vscode8.window.showInformationMessage("LocalStack is already running.");
          return;
        }
        localStackStatusTracker.forceContainerStatus("running");
        try {
          await startLocalStack(outputChannel, telemetry);
        } catch {
          localStackStatusTracker.forceContainerStatus("stopped");
        }
      })
    );
    context.subscriptions.push(
      import_vscode8.commands.registerCommand("localstack.stop", () => {
        if (localStackStatusTracker.status() !== "running") {
          import_vscode8.window.showInformationMessage("LocalStack is not running.");
          return;
        }
        localStackStatusTracker.forceContainerStatus("stopping");
        void stopLocalStack(outputChannel, telemetry);
      })
    );
    context.subscriptions.push(
      import_vscode8.commands.registerCommand("localstack.openLicensePage", () => {
        void openLicensePage();
      })
    );
  }
);

// src/plugins/setup.ts
var import_vscode11 = require("vscode");

// src/utils/install.ts
var import_promises5 = require("node:fs/promises");
var import_node_os5 = __toESM(require("node:os"));
var import_node_path5 = __toESM(require("node:path"));

// node_modules/.pnpm/fs-extra@11.3.4/node_modules/fs-extra/lib/esm.mjs
var import_copy = __toESM(require_copy2(), 1);
var import_empty = __toESM(require_empty(), 1);
var import_ensure = __toESM(require_ensure(), 1);
var import_json = __toESM(require_json(), 1);
var import_mkdirs = __toESM(require_mkdirs(), 1);
var import_move = __toESM(require_move2(), 1);
var import_output_file = __toESM(require_output_file(), 1);
var import_path_exists = __toESM(require_path_exists(), 1);
var import_remove = __toESM(require_remove(), 1);
var copy = import_copy.default.copy;
var copySync = import_copy.default.copySync;
var emptyDirSync = import_empty.default.emptyDirSync;
var emptydirSync = import_empty.default.emptydirSync;
var emptyDir = import_empty.default.emptyDir;
var emptydir = import_empty.default.emptydir;
var createFile = import_ensure.default.createFile;
var createFileSync = import_ensure.default.createFileSync;
var ensureFile = import_ensure.default.ensureFile;
var ensureFileSync = import_ensure.default.ensureFileSync;
var createLink = import_ensure.default.createLink;
var createLinkSync = import_ensure.default.createLinkSync;
var ensureLink = import_ensure.default.ensureLink;
var ensureLinkSync = import_ensure.default.ensureLinkSync;
var createSymlink = import_ensure.default.createSymlink;
var createSymlinkSync = import_ensure.default.createSymlinkSync;
var ensureSymlink = import_ensure.default.ensureSymlink;
var ensureSymlinkSync = import_ensure.default.ensureSymlinkSync;
var readJson = import_json.default.readJson;
var readJSON = import_json.default.readJSON;
var readJsonSync = import_json.default.readJsonSync;
var readJSONSync = import_json.default.readJSONSync;
var writeJson = import_json.default.writeJson;
var writeJSON = import_json.default.writeJSON;
var writeJsonSync = import_json.default.writeJsonSync;
var writeJSONSync = import_json.default.writeJSONSync;
var outputJson = import_json.default.outputJson;
var outputJSON = import_json.default.outputJSON;
var outputJsonSync = import_json.default.outputJsonSync;
var outputJSONSync = import_json.default.outputJSONSync;
var mkdirs = import_mkdirs.default.mkdirs;
var mkdirsSync = import_mkdirs.default.mkdirsSync;
var mkdirp = import_mkdirs.default.mkdirp;
var mkdirpSync = import_mkdirs.default.mkdirpSync;
var ensureDir = import_mkdirs.default.ensureDir;
var ensureDirSync = import_mkdirs.default.ensureDirSync;
var move = import_move.default.move;
var moveSync = import_move.default.moveSync;
var outputFile = import_output_file.default.outputFile;
var outputFileSync = import_output_file.default.outputFileSync;
var pathExists = import_path_exists.default.pathExists;
var pathExistsSync = import_path_exists.default.pathExistsSync;
var remove = import_remove.default.remove;
var removeSync = import_remove.default.removeSync;
var esm_default = {
  ...import_copy.default,
  ...import_empty.default,
  ...import_ensure.default,
  ...import_json.default,
  ...import_mkdirs.default,
  ...import_move.default,
  ...import_output_file.default,
  ...import_path_exists.default,
  ...import_remove.default
};

// src/utils/install.ts
var import_vscode9 = require("vscode");

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/core.js
var _a;
// @__NO_SIDE_EFFECTS__
function $constructor(name, initializer2, params) {
  function init(inst, def) {
    if (!inst._zod) {
      Object.defineProperty(inst, "_zod", {
        value: {
          def,
          constr: _,
          traits: /* @__PURE__ */ new Set()
        },
        enumerable: false
      });
    }
    if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer2(inst, def);
    const proto = _.prototype;
    const keys = Object.keys(proto);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!(k in inst)) {
        inst[k] = proto[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;
  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    var _a2;
    const inst = params?.Parent ? new Definition() : this;
    init(inst, def);
    (_a2 = inst._zod).deferred ?? (_a2.deferred = []);
    for (const fn of inst._zod.deferred) {
      fn();
    }
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $ZodAsyncError = class extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
};
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
function cached(getter) {
  const set = false;
  return {
    get value() {
      if (!set) {
        const value = getter();
        Object.defineProperty(this, "value", { value });
        return value;
      }
      throw new Error("cached value already set");
    }
  };
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object2, key, getter) {
  let value = void 0;
  Object.defineProperty(object2, key, {
    get() {
      if (value === EVALUATING) {
        return void 0;
      }
      if (value === void 0) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object2, key, {
        value: v
        // configurable: true,
      });
    },
    configurable: true
  });
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {
};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== void 0) {
    if (params?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex; i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex; i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path6, issues) {
  return issues.map((iss) => {
    var _a2;
    (_a2 = iss).path ?? (_a2.path = []);
    iss.path.unshift(path6);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function finalizeIssue(iss, ctx, config2) {
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config2.customError?.(iss)) ?? unwrapMessage(config2.localeError?.(iss)) ?? "Invalid input";
  const { inst: _inst, continue: _continue, input: _input, ...rest } = iss;
  rest.path ?? (rest.path = []);
  rest.message = message;
  if (ctx?.reportInput) {
    rest.input = _input;
  }
  return rest;
}

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/errors.js
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  Object.defineProperty(inst, "_zod", {
    value: inst._zod,
    enumerable: false
  });
  Object.defineProperty(inst, "issues", {
    value: def,
    enumerable: false
  });
  inst.message = JSON.stringify(def, jsonStringifyReplacer, 2);
  Object.defineProperty(inst, "toString", {
    value: () => inst.message,
    enumerable: false
  });
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, { Parent: Error });
function treeifyError(error, mapper = (issue2) => issue2.message) {
  const result = { errors: [] };
  const processError = (error2, path6 = []) => {
    var _a2, _b;
    for (const issue2 of error2.issues) {
      if (issue2.code === "invalid_union" && issue2.errors.length) {
        issue2.errors.map((issues) => processError({ issues }, [...path6, ...issue2.path]));
      } else if (issue2.code === "invalid_key") {
        processError({ issues: issue2.issues }, [...path6, ...issue2.path]);
      } else if (issue2.code === "invalid_element") {
        processError({ issues: issue2.issues }, [...path6, ...issue2.path]);
      } else {
        const fullpath = [...path6, ...issue2.path];
        if (fullpath.length === 0) {
          result.errors.push(mapper(issue2));
          continue;
        }
        let curr = result;
        let i = 0;
        while (i < fullpath.length) {
          const el = fullpath[i];
          const terminal = i === fullpath.length - 1;
          if (typeof el === "string") {
            curr.properties ?? (curr.properties = {});
            (_a2 = curr.properties)[el] ?? (_a2[el] = { errors: [] });
            curr = curr.properties[el];
          } else {
            curr.items ?? (curr.items = []);
            (_b = curr.items)[el] ?? (_b[el] = { errors: [] });
            curr = curr.items[el];
          }
          if (terminal) {
            curr.errors.push(mapper(issue2));
          }
          i++;
        }
      }
    }
  };
  processError(error);
  return result;
}

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/parse.js
var _parse = (_Err) => (schema, value, _ctx, _params) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  if (result.issues.length) {
    const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, _params?.callee);
    throw e;
  }
  return result.value;
};
var parse = /* @__PURE__ */ _parse($ZodRealError);
var _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  if (result.issues.length) {
    const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, params?.callee);
    throw e;
  }
  return result.value;
};
var parseAsync = /* @__PURE__ */ _parseAsync($ZodRealError);
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  return result.issues.length ? {
    success: false,
    error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? {
    success: false,
    error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParseAsync = /* @__PURE__ */ _safeParseAsync($ZodRealError);

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/regexes.js
var httpProtocol = /^https?$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
var date = /* @__PURE__ */ new RegExp(`^${dateSource}$`);
var string = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a2;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a2 = inst._zod).onattach ?? (_a2.onattach = []);
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a2, _b;
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.format = def.format;
    if (def.pattern) {
      bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
      bag.patterns.add(def.pattern);
    }
  });
  if (def.pattern)
    (_a2 = inst._zod).check ?? (_a2.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {
    });
});

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 4,
  patch: 3
};

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a2;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const checks = [...inst._zod.def.checks ?? []];
  if (inst._zod.traits.has("$ZodCheck")) {
    checks.unshift(inst);
  }
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a2 = inst._zod).deferred ?? (_a2.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks2, ctx) => {
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks2) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError();
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError();
        return checkResult.then((checkResult2) => inst._zod.parse(checkResult2, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary2) => {
            return handleCanaryResult(canary2, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError();
        return result.then((result2) => runChecks(result2, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
  defineLazy(inst, "~standard", () => ({
    validate: (value) => {
      try {
        const r = safeParse(inst, value);
        return r.success ? { value: r.data } : { issues: r.error?.issues };
      } catch (_) {
        return safeParseAsync(inst, value).then((r) => r.success ? { value: r.data } : { issues: r.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
});
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string(inst._zod.bag);
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_2) {
      }
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      if (!def.normalize && def.protocol?.source === httpProtocol.source) {
        if (!/^https?:\/\//i.test(trimmed)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid URL format",
            input: payload.value,
            inst,
            continue: !def.abort
          });
          return;
        }
      }
      const url2 = new URL(trimmed);
      if (def.hostname) {
        def.hostname.lastIndex = 0;
        if (!def.hostname.test(url2.hostname)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid hostname",
            pattern: def.hostname.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.protocol) {
        def.protocol.lastIndex = 0;
        if (!def.protocol.test(url2.protocol.endsWith(":") ? url2.protocol.slice(0, -1) : url2.protocol)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid protocol",
            pattern: def.protocol.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.normalize) {
        payload.value = url2.href;
      } else {
        payload.value = trimmed;
      }
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = Array(input.length);
    const proms = [];
    for (let i = 0; i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result2) => handleArrayResult(result2, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
function handlePropertyResult(result, final, key, input, isOptionalIn, isOptionalOut) {
  const isPresent = key in input;
  if (result.issues.length) {
    if (isOptionalIn && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && !isOptionalIn) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [key]
      });
    }
    return;
  }
  if (result.value === void 0) {
    if (isPresent) {
      final.value[key] = void 0;
    }
  } else {
    final.value[key] = result.value;
  }
}
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  for (const k of keys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    keys,
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const isOptionalIn = _catchall.optin === "optional";
  const isOptionalOut = _catchall.optout === "optional";
  for (const key in input) {
    if (key === "__proto__")
      continue;
    if (keySet.has(key))
      continue;
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input, isOptionalIn, isOptionalOut)));
    } else {
      handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  if (!desc?.get) {
    const sh = def.shape;
    Object.defineProperty(def, "shape", {
      get: () => {
        const newSh = { ...sh };
        Object.defineProperty(def, "shape", {
          value: newSh
        });
        return newSh;
      }
    });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazy(inst._zod, "propValues", () => {
    const shape = def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        propValues[key] ?? (propValues[key] = /* @__PURE__ */ new Set());
        for (const v of field.values)
          propValues[key].add(v);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = {};
    const proms = [];
    const shape = value.shape;
    for (const key of value.keys) {
      const el = shape[key];
      const isOptionalIn = el._zod.optin === "optional";
      const isOptionalOut = el._zod.optout === "optional";
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input, isOptionalIn, isOptionalOut)));
      } else {
        handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst);
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  inst._zod.pattern = new RegExp(`^(${values.filter((k) => propertyKeyTypes.has(typeof k)).map((o) => typeof o === "string" ? escapeRegex(o) : o.toString()).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/api.js
// @__NO_SIDE_EFFECTS__
function _string(Class, params) {
  return new Class({
    type: "string",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/mini/schemas.js
var ZodMiniType = /* @__PURE__ */ $constructor("ZodMiniType", (inst, def) => {
  if (!inst._zod)
    throw new Error("Uninitialized schema in ZodMiniType.");
  $ZodType.init(inst, def);
  inst.def = def;
  inst.type = def.type;
  inst.parse = (data, params) => parse(inst, data, params, { callee: inst.parse });
  inst.safeParse = (data, params) => safeParse(inst, data, params);
  inst.parseAsync = async (data, params) => parseAsync(inst, data, params, { callee: inst.parseAsync });
  inst.safeParseAsync = async (data, params) => safeParseAsync(inst, data, params);
  inst.check = (...checks) => {
    return inst.clone({
      ...def,
      checks: [
        ...def.checks ?? [],
        ...checks.map((ch) => typeof ch === "function" ? {
          _zod: { check: ch, def: { check: "custom" }, onattach: [] }
        } : ch)
      ]
    }, { parent: true });
  };
  inst.with = inst.check;
  inst.clone = (_def, params) => clone(inst, _def, params);
  inst.brand = () => inst;
  inst.register = ((reg, meta2) => {
    reg.add(inst, meta2);
    return inst;
  });
  inst.apply = (fn) => fn(inst);
});
var ZodMiniString = /* @__PURE__ */ $constructor("ZodMiniString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodMiniType.init(inst, def);
});
// @__NO_SIDE_EFFECTS__
function string2(params) {
  return _string(ZodMiniString, params);
}
var ZodMiniStringFormat = /* @__PURE__ */ $constructor("ZodMiniStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  ZodMiniString.init(inst, def);
});
var ZodMiniURL = /* @__PURE__ */ $constructor("ZodMiniURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
// @__NO_SIDE_EFFECTS__
function url(params) {
  return _url(ZodMiniURL, params);
}
var ZodMiniArray = /* @__PURE__ */ $constructor("ZodMiniArray", (inst, def) => {
  $ZodArray.init(inst, def);
  ZodMiniType.init(inst, def);
});
// @__NO_SIDE_EFFECTS__
function array(element, params) {
  return new ZodMiniArray({
    type: "array",
    element,
    ...normalizeParams(params)
  });
}
var ZodMiniObject = /* @__PURE__ */ $constructor("ZodMiniObject", (inst, def) => {
  $ZodObject.init(inst, def);
  ZodMiniType.init(inst, def);
  defineLazy(inst, "shape", () => def.shape);
});
// @__NO_SIDE_EFFECTS__
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...normalizeParams(params)
  };
  return new ZodMiniObject(def);
}
var ZodMiniEnum = /* @__PURE__ */ $constructor("ZodMiniEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodMiniType.init(inst, def);
  inst.options = Object.values(def.entries);
});
// @__NO_SIDE_EFFECTS__
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodMiniEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}

// node_modules/.pnpm/yoctodelay@2.0.0/node_modules/yoctodelay/index.js
var yoctodelay_default = (d) => new Promise((r) => setTimeout(r, d));

// node_modules/.pnpm/p-min-delay@4.2.0/node_modules/p-min-delay/index.js
var promiseTry = ((function_) => {
  try {
    return Promise.resolve(function_());
  } catch (error) {
    return Promise.reject(error);
  }
});
async function pMinDelayPromise(promise, minimumDelay, { delayRejection = true } = {}) {
  const delayPromise = yoctodelay_default(minimumDelay);
  if (delayRejection) {
    let result;
    let error;
    try {
      result = await promise;
    } catch (error_) {
      error = error_;
    }
    await delayPromise;
    if (error) {
      throw error;
    }
    return result;
  }
  await Promise.all([promise, delayPromise]);
  return promise;
}
function pMinDelay(input, minimumDelay, options) {
  if (typeof input === "function") {
    return function(...arguments_) {
      return pMinDelayPromise(
        promiseTry(() => input.apply(this, arguments_)),
        minimumDelay,
        options
      );
    };
  }
  return pMinDelayPromise(input, minimumDelay, options);
}

// src/utils/promises.ts
var MIN_TIME_BETWEEN_STEPS_MS = 500;
function minDelay(promiseOrCallback) {
  return pMinDelay(
    typeof promiseOrCallback === "function" ? promiseOrCallback() : promiseOrCallback ?? Promise.resolve(),
    MIN_TIME_BETWEEN_STEPS_MS
  );
}

// src/utils/prompts.ts
var childProcess3 = __toESM(require("node:child_process"));
var import_promises4 = require("node:fs/promises");
var import_node_os4 = require("node:os");
var import_node_path4 = __toESM(require("node:path"));
var vscode = __toESM(require("vscode"));
async function spawnElevatedDarwin(options) {
  try {
    await spawn2(
      "osascript",
      [
        "-e",
        `'do shell script ${JSON.stringify(options.script)} with administrator privileges'`
      ],
      {
        outputChannel: options.outputChannel,
        outputLabel: options.outputLabel,
        cancellationToken: options.cancellationToken
      }
    );
    return {
      cancelled: false
    };
  } catch (error) {
    if (error instanceof SpawnError && error.code === 1) {
      return { cancelled: true };
    }
    options.outputChannel.error(error instanceof Error ? error : String(error));
    throw error;
  }
}
async function tryPkexec(options) {
  const scriptArg = JSON.stringify(options.script);
  try {
    await spawn2("pkexec", ["sh", "-c", scriptArg], {
      outputChannel: options.outputChannel,
      outputLabel: options.outputLabel,
      cancellationToken: options.cancellationToken
    });
    return { success: true, cancelled: false };
  } catch (error) {
    if (error instanceof SpawnError) {
      if (error.code === 126) {
        return { success: true, cancelled: true };
      }
      return { success: false, cancelled: false };
    }
    throw error;
  }
}
async function spawnWithSudoPassword(options) {
  const password = await vscode.window.showInputBox({
    prompt: "Enter your sudo password",
    password: true,
    ignoreFocusOut: true
  });
  if (password === void 0) {
    return { cancelled: true };
  }
  const outputLabel = options.outputLabel ? `[${options.outputLabel}]: ` : "";
  return new Promise((resolve4, reject) => {
    let stderrOutput = "";
    const child = childProcess3.spawn(
      "sudo",
      ["-S", "sh", "-c", options.script],
      {
        stdio: ["pipe", "pipe", "pipe"]
      }
    );
    child.stderr?.on("data", (data) => {
      stderrOutput += data.toString();
    });
    child.stdin.write(`${password}
`);
    child.stdin.end();
    pipeToLogOutputChannel(child, options.outputChannel, outputLabel);
    const disposeCancel = options.cancellationToken?.onCancellationRequested(
      () => {
        child.kill("SIGINT");
        reject(new Error("Command cancelled"));
      }
    );
    child.on("close", (code) => {
      disposeCancel?.dispose();
      if (code === 0) {
        resolve4({ cancelled: false });
      } else {
        const isWrongPassword = stderrOutput.includes("Sorry, try again") || stderrOutput.includes("incorrect password") || stderrOutput.includes("Authentication failure");
        const errorMessage = isWrongPassword ? "Incorrect sudo password" : `sudo command failed with exit code ${code}`;
        reject(new Error(errorMessage));
      }
    });
    child.on("error", (error) => {
      disposeCancel?.dispose();
      reject(error);
    });
  });
}
async function spawnElevatedLinux(options) {
  const pkexecResult = await tryPkexec(options);
  if (pkexecResult.success) {
    return { cancelled: pkexecResult.cancelled };
  }
  options.outputChannel.info(
    "pkexec not available, falling back to sudo password prompt"
  );
  return spawnWithSudoPassword(options);
}
async function spawnElevatedWindows({
  script,
  outputChannel,
  outputLabel,
  cancellationToken
}) {
  const tempScriptPath = import_node_path4.default.join(
    (0, import_node_os4.tmpdir)(),
    `localstack-elevate-${Date.now()}.ps1`
  );
  await (0, import_promises4.appendFile)(tempScriptPath, script);
  const powershellArgs = [
    "-NoProfile",
    "-ExecutionPolicy",
    "Bypass",
    "-Command",
    `$process = Start-Process powershell -Verb RunAs -ArgumentList '-NoProfile -ExecutionPolicy Bypass -File "${tempScriptPath}"' -PassThru; $process.WaitForExit();`
  ];
  await spawn2("powershell", powershellArgs, {
    outputLabel,
    outputChannel,
    cancellationToken
  });
  await (0, import_promises4.rm)(tempScriptPath, { force: true });
  return { cancelled: false };
}

// src/utils/install.ts
async function checkLocalstackInstalled(outputChannel) {
  try {
    await execLocalStack(["--version"], { outputChannel });
    return true;
  } catch (error) {
    return false;
  }
}
async function runInstallProcess(progress, cancellationToken, outputChannel, telemetry, origin) {
  const origin_trigger = origin ? origin : "manual_trigger";
  progress.report({
    message: "Verifying CLI installation..."
  });
  const startedAt = (/* @__PURE__ */ new Date()).toISOString();
  const isLocalStackInstalled = await minDelay(
    checkLocalstackInstalled(outputChannel)
  );
  if (cancellationToken.isCancellationRequested) {
    return { cancelled: true };
  }
  if (isLocalStackInstalled) {
    progress.report({
      message: "Skipping CLI installation..."
    });
    telemetry.track({
      name: "emulator_installed",
      payload: {
        namespace: "onboarding",
        origin: origin_trigger,
        step_order: 1,
        started_at: startedAt,
        ended_at: (/* @__PURE__ */ new Date()).toISOString(),
        status: "SKIPPED"
      }
    });
    await minDelay();
    return { cancelled: false, skipped: true };
  }
  progress.report({ message: "Downloading latest CLI release..." });
  const downloadURL = await getCLIDownloadURL();
  return await withTempDir(async (temporaryDirname) => {
    await minDelay(
      downloadAndUnarchive(downloadURL, temporaryDirname, outputChannel)
    );
    const platform3 = import_node_os5.default.platform();
    progress.report({
      message: "Choose installation scope..."
    });
    const installScope = await import_vscode9.window.showInformationMessage(
      "Choose a LocalStack CLI installation scope",
      {
        modal: true
      },
      {
        title: "Install for current user only",
        value: "local"
      },
      {
        title: "Install for all users",
        value: "global"
      }
    );
    if (!installScope) {
      import_vscode9.window.showErrorMessage("The installation was cancelled by the user");
      return { cancelled: true };
    }
    if (installScope.value === "global") {
      progress.report({
        message: "Waiting for elevated privileges..."
      });
      switch (platform3) {
        case "darwin":
          await installGlobalDarwin(
            progress,
            cancellationToken,
            outputChannel,
            temporaryDirname
          );
          break;
        case "linux":
          await installGlobalLinux(
            progress,
            cancellationToken,
            outputChannel,
            temporaryDirname
          );
          break;
        case "win32":
          await installGlobalWindows(
            progress,
            cancellationToken,
            outputChannel,
            temporaryDirname
          );
          break;
        default:
          telemetry.track({
            name: "emulator_installed",
            payload: {
              namespace: "onboarding",
              origin: origin_trigger,
              step_order: 1,
              started_at: startedAt,
              ended_at: (/* @__PURE__ */ new Date()).toISOString(),
              status: "FAILED",
              installation_scope: "GLOBAL",
              errors: [`Unsupported platform: ${platform3}`]
            }
          });
          throw new Error(`Unsupported platform: ${platform3}`);
      }
    } else if (installScope.value === "local") {
      progress.report({
        message: "Installing LocalStack CLI for current user..."
      });
      switch (platform3) {
        case "darwin":
        case "linux":
          await installLocalDarwinLinux(temporaryDirname);
          break;
        case "win32":
          await installLocalWindows(temporaryDirname);
          break;
        default:
          telemetry.track({
            name: "emulator_installed",
            payload: {
              namespace: "onboarding",
              origin: origin_trigger,
              step_order: 1,
              started_at: startedAt,
              ended_at: (/* @__PURE__ */ new Date()).toISOString(),
              status: "FAILED",
              installation_scope: "LOCAL",
              errors: [`Unsupported platform: ${platform3}`]
            }
          });
          throw new Error(`Unsupported platform: ${platform3}`);
      }
    }
    telemetry.track({
      name: "emulator_installed",
      payload: {
        namespace: "onboarding",
        origin: origin_trigger,
        step_order: 1,
        started_at: startedAt,
        ended_at: (/* @__PURE__ */ new Date()).toISOString(),
        status: "COMPLETED",
        installation_scope: installScope?.value
      }
    });
    return {
      cancelled: false
    };
  });
}
var AssetSchema = object({
  name: string2(),
  browser_download_url: url()
});
var ReleaseSchema = object({
  tag_name: string2(),
  assets: array(AssetSchema)
});
async function fetchLatestCLIRelease() {
  const res = await fetch(
    "https://api.github.com/repos/localstack/localstack-cli/releases/latest",
    {
      headers: {
        Accept: "application/vnd.github+json"
      }
    }
  );
  if (!res.ok) {
    throw new Error(`Failed to fetch release: ${res.status} ${res.statusText}`);
  }
  const data = await res.json();
  const parsed = ReleaseSchema.safeParse(data);
  if (!parsed.success) {
    console.error(treeifyError(parsed.error));
    throw new Error("Invalid GitHub release response");
  }
  return parsed.data;
}
function detectPlatform() {
  const platform3 = import_node_os5.default.platform();
  const arch = import_node_os5.default.arch();
  let osPart;
  switch (platform3) {
    case "darwin":
      osPart = "darwin";
      break;
    case "win32":
      osPart = "windows";
      break;
    case "linux":
      osPart = "linux";
      break;
    default:
      throw new Error(`Unsupported platform: ${platform3}`);
  }
  let archPart;
  switch (arch) {
    case "x64":
      archPart = "amd64";
      break;
    case "arm64":
      archPart = "arm64";
      break;
    default:
      throw new Error(`Unsupported architecture: ${arch}`);
  }
  return `${osPart}-${archPart}`;
}
async function getCLIDownloadURL() {
  const platform3 = detectPlatform();
  const release = await fetchLatestCLIRelease();
  const version2 = release.tag_name.slice(1);
  const asset = release.assets.find(
    (asset2) => asset2.name === `localstack-cli-${version2}-${platform3}.tar.gz` || asset2.name === `localstack-cli-${version2}-${platform3}.zip`
  );
  const url2 = asset?.browser_download_url;
  if (!url2) {
    throw new Error("Download URL not found");
  }
  return url2;
}
async function downloadFile(options) {
  const { url: url2, destinationFilename: destinationPath } = options;
  const res = await fetch(url2);
  if (!res.ok || !res.body) {
    throw new Error(`Failed to download file: ${res.status} ${res.statusText}`);
  }
  const fileHandle = await (0, import_promises5.open)(destinationPath, "w");
  try {
    const writable = fileHandle.createWriteStream();
    await new Promise((resolve4, reject) => {
      const reader = res.body?.getReader();
      function pump() {
        reader?.read().then(({ done, value }) => {
          if (done) {
            writable.end();
            resolve4();
            return;
          }
          writable.write(value, pump);
        }).catch(reject);
      }
      writable.on("error", reject);
      pump();
    });
  } finally {
    await fileHandle.close();
  }
  return destinationPath;
}
async function downloadAndUnarchive(url2, destinationDirname, outputChannel) {
  const extension = url2.endsWith(".tar.gz") ? "tar.gz" : "zip";
  const archiveFilename = `${destinationDirname}/cli.${extension}`;
  await minDelay(async () => {
    await downloadFile({
      url: url2,
      destinationFilename: archiveFilename
    });
    await unarchive(archiveFilename, destinationDirname, outputChannel);
  });
}
async function unarchive(archiveFilename, destinationDirname, outputChannel) {
  await (0, import_promises5.mkdir)(destinationDirname, { recursive: true });
  await spawn2("tar", ["-xzf", archiveFilename, "-C", destinationDirname], {
    outputLabel: "tar",
    outputChannel
  });
  return destinationDirname;
}
async function withTempDir(callback) {
  const tempDirPath = (0, import_node_path5.join)(
    (0, import_node_os5.homedir)(),
    ".localstack",
    `localstack-temp-install-${Math.random().toString(36).substring(0, 5)}`
  );
  await (0, import_promises5.mkdir)(tempDirPath, { recursive: true });
  try {
    return await callback(tempDirPath);
  } finally {
    await (0, import_promises5.rm)(tempDirPath, { recursive: true, force: true });
  }
}
async function ensureLocalBinInPath() {
  try {
    const homeDir = import_node_os5.default.homedir();
    const dotLocalstackDir = ".localstack";
    const profileSetupScriptName = "localstack_setup.sh";
    const setupScriptPath = import_node_path5.default.join(
      homeDir,
      dotLocalstackDir,
      profileSetupScriptName
    );
    const setupScriptContent = `
if [[ ":$PATH:" != *":$HOME/.local/bin:"* ]]; then
	export PATH="$HOME/.local/bin:$PATH"
fi
`.trim();
    await (0, import_promises5.mkdir)(import_node_path5.default.join(homeDir, ".localstack"), { recursive: true });
    const fh = await (0, import_promises5.open)(setupScriptPath, "w");
    await fh.writeFile(setupScriptContent);
    await fh.close();
    const shellPath = process.env.SHELL || "";
    const profileFile = shellPath.endsWith("zsh") ? import_node_path5.default.join(homeDir, ".zshrc") : shellPath.endsWith("bash") ? import_node_path5.default.join(homeDir, ".bashrc") : "";
    const sourceLocalstackInShellProfile = `source $HOME/${dotLocalstackDir}/${profileSetupScriptName}`;
    if (profileFile) {
      const profileContent = await (0, import_promises5.open)(profileFile, "r").then(async (fh2) => {
        try {
          return await fh2.readFile({ encoding: "utf8" });
        } finally {
          await fh2.close();
        }
      });
      if (!profileContent.includes(sourceLocalstackInShellProfile)) {
        await (0, import_promises5.appendFile)(
          profileFile,
          `
# Added by LocalStack installer
${sourceLocalstackInShellProfile}
`
        );
        import_vscode9.window.showInformationMessage(
          `Updated your shell profile (${profileFile}) to include ~/.local/bin in PATH. Restart your terminal to apply changes.`
        );
      }
    } else {
      import_vscode9.window.showInformationMessage(
        `Could not detect your shell profile. To use localstack CLI from terminal ensure ~/.local/bin is in your PATH.`
      );
    }
    const localBinPath = import_node_path5.default.join(homeDir, ".local", "bin");
    const currentPath = process.env.PATH || "";
    if (!currentPath.split(":").includes(localBinPath)) {
      process.env.PATH = `${localBinPath}:${currentPath}`;
    }
  } catch (err) {
    import_vscode9.window.showInformationMessage(
      `Could not update your shell profile. To use localstack CLI from terminal ensure ~/.local/bin is in your PATH.`
    );
  }
}
async function installLocalDarwinLinux(temporaryDirname) {
  const homeDir = import_node_os5.default.homedir();
  const localstackBinary = `${LOCAL_CLI_INSTALLATION_DIRNAME}/localstack`;
  const localBinDir = `${homeDir}/.local/bin`;
  const symlinkToBinary = `${localBinDir}/localstack`;
  await (0, import_promises5.mkdir)(localBinDir, { recursive: true });
  await (0, import_promises5.rm)(symlinkToBinary, { force: true }).catch(() => {
  });
  await (0, import_promises5.rm)(LOCAL_CLI_INSTALLATION_DIRNAME, {
    recursive: true,
    force: true
  }).catch(() => {
  });
  await move(`${temporaryDirname}/localstack`, LOCAL_CLI_INSTALLATION_DIRNAME);
  await (0, import_promises5.symlink)(localstackBinary, symlinkToBinary);
  await ensureLocalBinInPath();
  import_vscode9.window.showInformationMessage("LocalStack CLI installed for current user.");
}
async function installLocalWindows(temporaryDirname) {
  await (0, import_promises5.rm)(LOCAL_CLI_INSTALLATION_DIRNAME, { recursive: true, force: true });
  await move(`${temporaryDirname}/localstack`, LOCAL_CLI_INSTALLATION_DIRNAME);
  await exec2(`setx PATH "%PATH%;${LOCAL_CLI_INSTALLATION_DIRNAME}"`);
  import_vscode9.window.showInformationMessage("LocalStack CLI installed for current user.");
}
async function installGlobalDarwin(progress, cancellationToken, outputChannel, temporaryDirname) {
  const { cancelled } = await spawnElevatedDarwin({
    //TODO consider loading script from a file
    script: `rm -rf /usr/local/localstack && mv ${temporaryDirname}/localstack /usr/local/localstack && ln -sf /usr/local/localstack/localstack /usr/local/bin/localstack`,
    outputChannel,
    outputLabel: "install",
    cancellationToken
  });
  if (cancelled) {
    import_vscode9.window.showErrorMessage("The installation was cancelled by the user");
    return { cancelled: true };
  }
}
async function installGlobalLinux(progress, cancellationToken, outputChannel, temporaryDirname) {
  try {
    const { cancelled } = await spawnElevatedLinux({
      //TODO consider loading script from a file
      script: `rm -rf /usr/local/localstack && mv ${temporaryDirname}/localstack /usr/local/localstack && ln -sf /usr/local/localstack/localstack /usr/local/bin/localstack`,
      outputChannel,
      outputLabel: "install",
      cancellationToken
    });
    if (cancelled) {
      import_vscode9.window.showErrorMessage("The installation was cancelled by the user");
      return { cancelled: true };
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    import_vscode9.window.showErrorMessage(`Installation failed: ${message}`);
    throw error;
  }
}
async function installGlobalWindows(progress, cancellationToken, outputChannel, temporaryDirName) {
  const localstackExecutableDir = import_node_path5.default.join(
    GLOBAL_CLI_INSTALLATION_DIRNAME,
    "localstack"
  );
  const installScript = `
        Write-Host "=== INSTALLATION STARTED ==="

        $localstackPath = '${GLOBAL_CLI_INSTALLATION_DIRNAME}';
		$localstackExecutableDir = '${localstackExecutableDir}';
        Write-Host "Source temp dir: '${temporaryDirName}'"
		Write-Host "Target path: $localstackPath"
		Write-Host "Localstack executable dir: $localstackExecutableDir"

        # 1. Remove directory if it exists
        if (Test-Path $localstackPath) {
          Write-Host "Removing existing directory..."
          Remove-Item -LiteralPath $localstackPath -Recurse -Force -ErrorAction Stop
        } else {
          Write-Host "No existing directory to remove."
        }

        # 2. Move directory from temp to target
        if (Test-Path '${temporaryDirName}') {
          Write-Host "Moving '${temporaryDirName}' to $localstackPath..."
          Move-Item -LiteralPath '${temporaryDirName}' -Destination $localstackPath -ErrorAction Stop
        } else {
          Write-Host "ERROR: Temp directory not found - cannot move." -ForegroundColor Red
          exit 1
        }

        # 3. Add to PATH if missing
        $currentPath = [Environment]::GetEnvironmentVariable('Path', [EnvironmentVariableTarget]::Machine)
        Write-Host "Current PATH: $currentPath"
		if (-not ($currentPath.Split(';') -contains $localstackExecutableDir)) {
          Write-Host "Updating system PATH..."
          $newPath = "\${currentPath};\${localstackExecutableDir}"
          [Environment]::SetEnvironmentVariable('Path', $newPath, [EnvironmentVariableTarget]::Machine)
          Write-Host "PATH updated."
        } else {
          Write-Host "Path already contains $localstackExecutableDir"
        }

        Write-Host "=== INSTALLATION COMPLETED SUCCESSFULLY ==="
      `;
  await spawnElevatedWindows({
    script: installScript,
    outputChannel,
    outputLabel: "install",
    cancellationToken
  });
  import_vscode9.window.showInformationMessage(
    "LocalStack CLI installed globally for all users."
  );
}

// src/utils/setup.ts
async function checkSetupStatus(outputChannel) {
  const [isInstalled] = await Promise.all([
    checkLocalstackInstalled(outputChannel)
  ]);
  return {
    isInstalled
  };
}
async function updateDockerImage(outputChannel, cancellationToken) {
  const imageVersion = await getDockerImageSemverVersion(outputChannel);
  if (!imageVersion) {
    await pullDockerImage(outputChannel, cancellationToken);
  }
}
var InspectSchema = array(
  object({
    Config: object({
      Env: array(string2())
    })
  })
);
async function getDockerImageSemverVersion(outputChannel) {
  try {
    const { stdout } = await exec2(
      `docker inspect ${LOCALSTACK_DOCKER_IMAGE_NAME}`
    );
    const data = JSON.parse(stdout);
    const parsed = InspectSchema.safeParse(data);
    if (!parsed.success) {
      throw new Error(
        `Could not parse "docker inspect" output: ${JSON.stringify(treeifyError(parsed.error))}`
      );
    }
    const env3 = parsed.data[0]?.Config.Env ?? [];
    const imageVersion = env3.find((line) => line.startsWith("LOCALSTACK_BUILD_VERSION="))?.slice("LOCALSTACK_BUILD_VERSION=".length);
    if (!imageVersion) {
      return;
    }
    return imageVersion;
  } catch (error) {
    outputChannel.error("Could not inspect LocalStack docker image");
    outputChannel.error(error instanceof Error ? error : String(error));
    return void 0;
  }
}
async function pullDockerImage(outputChannel, cancellationToken) {
  try {
    await spawn2("docker", ["pull", LOCALSTACK_DOCKER_IMAGE_NAME], {
      outputChannel,
      outputLabel: "docker.pull",
      cancellationToken
    });
  } catch (error) {
    outputChannel.error("Could not pull LocalStack docker image");
    outputChannel.error(error instanceof Error ? error : String(error));
  }
}

// src/utils/telemetry.ts
var import_node_os6 = __toESM(require("node:os"));
var import_vscode10 = require("vscode");
var SCHEMA_VERSION = 2;
var ANALYTICS_API_URL = "https://analytics.localstack.cloud/v1/events";
async function postEvent(extensionVersion, telemetryEvent) {
  try {
    await fetch(ANALYTICS_API_URL, {
      method: "POST",
      headers: {
        "User-Agent": `localstack-vscode/${extensionVersion}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ events: [telemetryEvent] })
    });
  } catch (error) {
  }
}
function createTelemetry(outputChannel, sessionId) {
  return {
    track(event) {
      const telemetryLevel = import_vscode10.workspace.getConfiguration().get("telemetry.telemetryLevel");
      if (telemetryLevel === "off") {
        return;
      }
      const extensionVersion = import_vscode10.extensions.getExtension("localstack.localstack")?.packageJSON?.version ?? "1.0.0";
      const eventPayload = {
        source: "vscode",
        schema_version: SCHEMA_VERSION,
        ide_version: import_vscode10.version,
        extension_version: extensionVersion,
        operating_system: import_node_os6.default.platform(),
        // if anything inside payload include it
        ...event.payload
      };
      const telemetryEvent = {
        name: event.name,
        metadata: {
          session_id: sessionId,
          client_time: (/* @__PURE__ */ new Date()).toISOString()
        },
        payload: eventPayload
      };
      postEvent(extensionVersion, telemetryEvent).catch(() => {
      });
      outputChannel.trace(
        `[telemetry.event]: ${JSON.stringify(telemetryEvent)}`
      );
    }
  };
}
function get_setup_ended(cli_status, authentication_status, license_setup_status, aws_profile_status, overall_status, origin, auth_token = "") {
  return {
    name: "setup_ended",
    payload: {
      namespace: "onboarding",
      origin,
      steps: [
        {
          name: "emulator_installed",
          is_first_step: true,
          is_last_step: false,
          step_order: 1,
          status: cli_status
        },
        {
          name: "auth_token_configured",
          is_first_step: false,
          is_last_step: false,
          step_order: 2,
          status: authentication_status
        },
        {
          name: "license_setup_ended",
          is_first_step: false,
          is_last_step: false,
          step_order: 3,
          status: license_setup_status
        },
        {
          name: "aws_profile_configured",
          is_first_step: false,
          is_last_step: true,
          step_order: 4,
          status: aws_profile_status
        }
      ],
      status: overall_status,
      auth_token
    }
  };
}

// src/plugins/setup.ts
var setup_default = createPlugin(
  "setup",
  ({
    context,
    outputChannel,
    setupStatusTracker,
    localStackStatusTracker,
    telemetry
  }) => {
    context.subscriptions.push(
      import_vscode11.commands.registerCommand(
        "localstack.setup",
        (origin) => {
          const origin_trigger = origin === "extension_startup" ? "extension_startup" : "manual_trigger";
          telemetry.track({
            name: "setup_started",
            payload: {
              namespace: "onboarding",
              origin: origin_trigger
            }
          });
          import_vscode11.window.withProgress(
            {
              location: import_vscode11.ProgressLocation.Notification,
              title: "Setup LocalStack",
              cancellable: true
            },
            async (progress, cancellationToken) => {
              let cliStatus = "COMPLETED";
              let authenticationStatus = "COMPLETED";
              {
                const installationStartedAt = (/* @__PURE__ */ new Date()).toISOString();
                const { cancelled, skipped } = await runInstallProcess(
                  progress,
                  cancellationToken,
                  outputChannel,
                  telemetry,
                  origin_trigger
                );
                cliStatus = skipped === true ? "SKIPPED" : "COMPLETED";
                if (cancelled || cancellationToken.isCancellationRequested) {
                  telemetry.track({
                    name: "emulator_installed",
                    payload: {
                      namespace: "onboarding",
                      origin: origin_trigger,
                      step_order: 1,
                      started_at: installationStartedAt,
                      ended_at: (/* @__PURE__ */ new Date()).toISOString(),
                      status: "CANCELLED"
                    }
                  });
                  telemetry.track(
                    get_setup_ended(
                      cliStatus,
                      "SKIPPED",
                      "SKIPPED",
                      "SKIPPED",
                      "CANCELLED",
                      origin_trigger
                    )
                  );
                  return;
                }
              }
              let imagePulled = false;
              const pullImageProcess = updateDockerImage(
                outputChannel,
                cancellationToken
              ).then(() => {
                imagePulled = true;
              });
              progress.report({
                message: "Verifying authentication..."
              });
              const authStartedAuthAt = (/* @__PURE__ */ new Date()).toISOString();
              const authenticated = await minDelay(checkIsAuthenticated());
              if (cancellationToken.isCancellationRequested) {
                telemetry.track({
                  name: "auth_token_configured",
                  payload: {
                    namespace: "onboarding",
                    origin: origin_trigger,
                    step_order: 2,
                    started_at: authStartedAuthAt,
                    ended_at: (/* @__PURE__ */ new Date()).toISOString(),
                    status: "CANCELLED"
                  }
                });
                telemetry.track(
                  get_setup_ended(
                    cliStatus,
                    "CANCELLED",
                    "SKIPPED",
                    "SKIPPED",
                    "CANCELLED",
                    origin_trigger,
                    await readAuthToken()
                  )
                );
                return;
              }
              if (authenticated) {
                progress.report({
                  message: "Skipping authentication..."
                });
                authenticationStatus = "SKIPPED";
                telemetry.track({
                  name: "auth_token_configured",
                  payload: {
                    namespace: "onboarding",
                    origin: origin_trigger,
                    step_order: 2,
                    started_at: authStartedAuthAt,
                    ended_at: (/* @__PURE__ */ new Date()).toISOString(),
                    status: "SKIPPED"
                  }
                });
                await minDelay(Promise.resolve());
              } else {
                progress.report({
                  message: "Waiting for authentication response from the browser..."
                });
                const { authToken, cancelled } = await minDelay(
                  requestAuthentication(context, cancellationToken)
                );
                if (cancelled) {
                  void import_vscode11.window.showWarningMessage("Authentication cancelled.");
                }
                if (cancelled || cancellationToken.isCancellationRequested) {
                  telemetry.track({
                    name: "auth_token_configured",
                    payload: {
                      namespace: "onboarding",
                      origin: origin_trigger,
                      step_order: 2,
                      auth_token: authToken,
                      started_at: authStartedAuthAt,
                      ended_at: (/* @__PURE__ */ new Date()).toISOString(),
                      status: "CANCELLED"
                    }
                  });
                  telemetry.track(
                    get_setup_ended(
                      cliStatus,
                      "CANCELLED",
                      "SKIPPED",
                      "SKIPPED",
                      "CANCELLED",
                      origin_trigger,
                      await readAuthToken()
                    )
                  );
                  return;
                }
                progress.report({
                  message: "Authenticating to file..."
                });
                await minDelay(saveAuthToken(authToken, outputChannel));
                if (cancellationToken.isCancellationRequested) {
                  telemetry.track({
                    name: "auth_token_configured",
                    payload: {
                      namespace: "onboarding",
                      origin: origin_trigger,
                      step_order: 2,
                      auth_token: authToken,
                      started_at: authStartedAuthAt,
                      ended_at: (/* @__PURE__ */ new Date()).toISOString(),
                      status: "CANCELLED"
                    }
                  });
                  telemetry.track(
                    get_setup_ended(
                      cliStatus,
                      "CANCELLED",
                      "SKIPPED",
                      "SKIPPED",
                      "CANCELLED",
                      origin_trigger,
                      authToken
                    )
                  );
                  return;
                }
              }
              progress.report({ message: "Checking LocalStack license..." });
              const licenseCheckStartedAt = (/* @__PURE__ */ new Date()).toISOString();
              const licenseIsValid = await minDelay(
                activateLicense(outputChannel).then(
                  () => checkIsLicenseValid(outputChannel)
                )
              );
              if (!licenseIsValid) {
                progress.report({
                  message: "License is not valid or not assigned. Open License settings page to activate it."
                });
                await import_vscode11.commands.executeCommand("localstack.openLicensePage");
                await activateLicenseUntilValid(
                  outputChannel,
                  cancellationToken
                );
              }
              if (cancellationToken.isCancellationRequested) {
                telemetry.track({
                  name: "license_setup_ended",
                  payload: {
                    namespace: "onboarding",
                    step_order: 3,
                    origin: origin_trigger,
                    auth_token: await readAuthToken(),
                    started_at: licenseCheckStartedAt,
                    ended_at: (/* @__PURE__ */ new Date()).toISOString(),
                    status: "CANCELLED"
                  }
                });
                telemetry.track(
                  get_setup_ended(
                    cliStatus,
                    authenticationStatus,
                    "CANCELLED",
                    "SKIPPED",
                    "CANCELLED",
                    origin_trigger,
                    await readAuthToken()
                  )
                );
                return;
              }
              telemetry.track({
                name: "license_setup_ended",
                payload: {
                  namespace: "onboarding",
                  step_order: 3,
                  origin: origin_trigger,
                  auth_token: await readAuthToken(),
                  started_at: licenseCheckStartedAt,
                  ended_at: (/* @__PURE__ */ new Date()).toISOString(),
                  status: "COMPLETED"
                }
              });
              progress.report({
                message: "Configuring AWS profile..."
              });
              await minDelay(
                configureAwsProfiles({
                  telemetry,
                  origin: origin_trigger
                })
              );
              progress.report({
                message: 'Finished configuring the AWS profile named "localstack".'
              });
              await minDelay(Promise.resolve());
              if (!imagePulled) {
                progress.report({
                  message: "Downloading LocalStack docker image..."
                });
                await minDelay(pullImageProcess);
              }
              if (cancellationToken.isCancellationRequested) {
                telemetry.track(
                  get_setup_ended(
                    cliStatus,
                    authenticationStatus,
                    "COMPLETED",
                    "COMPLETED",
                    "CANCELLED",
                    origin_trigger,
                    await readAuthToken()
                  )
                );
                return;
              }
              void import_vscode11.commands.executeCommand("localstack.refreshStatusBar");
              if (localStackStatusTracker.status() === "running") {
                import_vscode11.window.showInformationMessage("LocalStack is running.", {
                  title: "View Logs",
                  command: "localstack.viewLogs"
                }).then((selection) => {
                  if (selection) {
                    import_vscode11.commands.executeCommand(selection.command);
                  }
                });
              } else {
                import_vscode11.window.showInformationMessage("LocalStack is ready to start.", {
                  title: "Start LocalStack",
                  command: "localstack.start"
                }).then((selection) => {
                  if (selection) {
                    import_vscode11.commands.executeCommand(selection.command);
                  }
                });
              }
              telemetry.track(
                get_setup_ended(
                  cliStatus,
                  authenticationStatus,
                  "COMPLETED",
                  "COMPLETED",
                  "COMPLETED",
                  origin_trigger,
                  await readAuthToken()
                )
              );
            }
          );
        }
      )
    );
    setupStatusTracker.onChange((status) => {
      if (status === "setup_required") {
        void import_vscode11.window.showInformationMessage("Setup LocalStack to get started.", {
          title: "Setup",
          command: "localstack.setup"
        }).then((selected) => {
          if (selected) {
            void import_vscode11.commands.executeCommand(
              selected.command,
              "extension_startup"
            );
          }
        });
      }
    });
  }
);

// src/plugins/status-bar.ts
var import_vscode12 = require("vscode");
var status_bar_default = createPlugin(
  "status-bar",
  ({
    context,
    statusBarItem,
    localStackStatusTracker,
    setupStatusTracker,
    outputChannel
  }) => {
    context.subscriptions.push(
      import_vscode12.commands.registerCommand("localstack.showCommands", async () => {
        const shouldShowLocalStackStart = () => setupStatusTracker.statuses().isInstalled && localStackStatusTracker.status() === "stopped";
        const shouldShowLocalStackStop = () => setupStatusTracker.statuses().isInstalled && localStackStatusTracker.status() === "running";
        const shouldShowRunSetupWizard = () => setupStatusTracker.status() === "setup_required";
        const getCommands = () => {
          const commands8 = [];
          commands8.push({
            label: "Configure",
            command: "",
            kind: import_vscode12.QuickPickItemKind.Separator
          });
          if (shouldShowRunSetupWizard()) {
            commands8.push({
              label: "Run LocalStack Setup Wizard",
              command: "localstack.setup"
            });
          }
          commands8.push({
            label: "Manage",
            command: "",
            kind: import_vscode12.QuickPickItemKind.Separator
          });
          if (shouldShowLocalStackStart()) {
            commands8.push({
              label: "Start LocalStack",
              command: "localstack.start"
            });
          }
          if (shouldShowLocalStackStop()) {
            commands8.push({
              label: "Stop LocalStack",
              command: "localstack.stop"
            });
          }
          commands8.push({
            label: "View Logs",
            command: "localstack.viewLogs"
          });
          return commands8;
        };
        const selected = await import_vscode12.window.showQuickPick(getCommands(), {
          placeHolder: "Select a LocalStack command"
        });
        if (selected) {
          void import_vscode12.commands.executeCommand(selected.command);
        }
      })
    );
    context.subscriptions.push(
      import_vscode12.commands.registerCommand("localstack.refreshStatusBar", () => {
        const setupStatus = setupStatusTracker.status();
        const localStackStatus = localStackStatusTracker.status();
        const localStackInstalled = setupStatusTracker.statuses().isInstalled;
        statusBarItem.command = "localstack.showCommands";
        statusBarItem.backgroundColor = setupStatus === "setup_required" ? new import_vscode12.ThemeColor("statusBarItem.errorBackground") : void 0;
        const shouldSpin = localStackStatus === "starting" || localStackStatus === "stopping";
        const icon = setupStatus === "setup_required" ? "$(error)" : shouldSpin ? "$(sync~spin)" : "$(localstack-logo)";
        const statusText = localStackInstalled ? `${localStackStatus}` : "not installed";
        statusBarItem.text = `${icon} LocalStack: ${statusText}`;
        statusBarItem.tooltip = "Show LocalStack commands";
        statusBarItem.show();
      })
    );
    let refreshStatusBarImmediateId;
    const refreshStatusBarImmediate = () => {
      if (!refreshStatusBarImmediateId) {
        refreshStatusBarImmediateId = setImmediate(() => {
          void import_vscode12.commands.executeCommand("localstack.refreshStatusBar");
          refreshStatusBarImmediateId = void 0;
        });
      }
    };
    context.subscriptions.push({
      dispose() {
        clearImmediate(refreshStatusBarImmediateId);
      }
    });
    refreshStatusBarImmediate();
    localStackStatusTracker.onChange(() => {
      outputChannel.trace("[status-bar]: localStackStatusTracker changed");
      refreshStatusBarImmediate();
    });
    setupStatusTracker.onChange(() => {
      outputChannel.trace("[status-bar]: setupStatusTracker changed");
      refreshStatusBarImmediate();
    });
  }
);

// src/utils/container-status.ts
var import_node_child_process2 = require("node:child_process");

// src/utils/emitter.ts
function createEmitter(outputChannel) {
  const callbacks = [];
  return {
    on(callback) {
      callbacks.push(callback);
    },
    async emit(value) {
      for (const callback of callbacks) {
        try {
          await callback(value);
        } catch (error) {
          outputChannel.error(error instanceof Error ? error : String(error));
        }
      }
    }
  };
}

// src/utils/json-lines-stream.ts
var import_node_stream = require("node:stream");
function safeJsonParse(str) {
  try {
    return JSON.parse(str);
  } catch {
    return void 0;
  }
}
var JsonLinesStream = class extends import_node_stream.Writable {
  constructor() {
    let buffer = "";
    super({
      write: (chunk, _encoding, callback) => {
        buffer += String(chunk);
        let newlineIndex = buffer.indexOf("\n");
        while (newlineIndex !== -1) {
          const line = buffer.substring(0, newlineIndex).trim();
          buffer = buffer.substring(newlineIndex + 1);
          const json = safeJsonParse(line);
          if (json !== void 0) {
            this.emit("json", json);
          }
          newlineIndex = buffer.indexOf("\n");
        }
        callback();
      }
    });
  }
  /**
   * Registers a listener for parsed JSON objects.
   * @param listener - Function called with each parsed object.
   */
  onJson(callback) {
    this.on("json", callback);
  }
};

// src/utils/container-status.ts
async function createContainerStatusTracker(containerName, outputChannel, timeTracker) {
  let status;
  const emitter = createEmitter(outputChannel);
  const disposable = listenToContainerStatus(
    containerName,
    outputChannel,
    (newStatus) => {
      if (status !== newStatus) {
        status = newStatus;
        void emitter.emit(status);
      }
    }
  );
  await timeTracker.run("container-status.getContainerStatus", async () => {
    await getContainerStatus(containerName).then((newStatus) => {
      status ??= newStatus;
      void emitter.emit(status);
    });
  });
  return {
    status() {
      return status;
    },
    onChange(callback) {
      emitter.on(callback);
      if (status) {
        callback(status);
      }
    },
    dispose() {
      disposable.dispose();
    }
  };
}
var DockerEventsSchema = object({
  Action: _enum(["start", "kill", "die"]),
  Actor: object({
    Attributes: object({
      name: string2()
    })
  })
});
function listenToContainerStatus(containerName, outputChannel, onStatusChange) {
  let dockerEvents;
  let isDisposed = false;
  let restartTimeout;
  const startListening = () => {
    if (isDisposed) return;
    outputChannel.debug(
      "[container-status.listenToContainerStatus] Spawning 'docker events'..."
    );
    try {
      dockerEvents = (0, import_node_child_process2.spawn)("docker", [
        "events",
        "--filter",
        `container=${containerName}`,
        "--filter",
        "event=start",
        "--filter",
        "event=kill",
        "--filter",
        "event=die",
        "--format",
        "json"
      ]);
      dockerEvents.on("error", (error) => {
        outputChannel.debug(
          `Process 'docker events' errored: ${String(error)}`
        );
        if ("code" in error && error.code === "ENOENT") {
          outputChannel.error(
            "Failed listen to docker container status changes."
          );
          return;
        }
        if (!isDisposed) {
          scheduleRestart();
        }
      });
      dockerEvents.on("close", (code) => {
        outputChannel.debug("Process 'docker events' closed");
        if (!isDisposed && code !== 0) {
          scheduleRestart();
        }
      });
      if (!dockerEvents.stdout) {
        throw new Error("Failed to get stdout from docker events process");
      }
      const jsonlStream = new JsonLinesStream();
      jsonlStream.onJson((json) => {
        const parsed = DockerEventsSchema.safeParse(json);
        if (!parsed.success) {
          return;
        }
        if (parsed.data.Actor.Attributes.name !== containerName) {
          return;
        }
        outputChannel.debug(`[container.status]: ${parsed.data.Action}`);
        switch (parsed.data.Action) {
          case "start":
            onStatusChange("running");
            break;
          case "kill":
            onStatusChange("stopping");
            break;
          case "die":
            onStatusChange("stopped");
            break;
        }
      });
      dockerEvents.stdout.pipe(jsonlStream);
    } catch (error) {
      scheduleRestart();
    }
  };
  const scheduleRestart = () => {
    if (isDisposed) return;
    clearTimeout(restartTimeout);
    restartTimeout = setTimeout(() => {
      if (!isDisposed) {
        startListening();
      }
    }, 1e3);
  };
  startListening();
  return {
    dispose() {
      isDisposed = true;
      if (restartTimeout) {
        clearTimeout(restartTimeout);
      }
      dockerEvents?.kill();
    }
  };
}
async function getContainerStatus(containerName) {
  return new Promise((resolve4) => {
    setTimeout(() => resolve4("stopped"), 1e3);
    (0, import_node_child_process2.exec)(
      `docker inspect --format {{.State.Status}} ${containerName}`,
      (error, stdout) => {
        if (error) {
          resolve4("stopped");
        } else {
          switch (stdout.trim()) {
            case "restarting":
            case "running":
              resolve4("running");
              break;
            case "removing":
              resolve4("stopping");
              break;
            default:
              resolve4("stopped");
              break;
          }
        }
      }
    );
  });
}

// src/utils/localstack-status.ts
function createLocalStackStatusTracker(containerStatusTracker, outputChannel, timeTracker) {
  let containerStatus;
  let status;
  const emitter = createEmitter(outputChannel);
  const healthCheckStatusTracker = createHealthStatusTracker(
    outputChannel,
    timeTracker
  );
  const setStatus = (newStatus) => {
    if (status !== newStatus) {
      status = newStatus;
      void emitter.emit(status);
    }
  };
  const deriveStatus = () => {
    const newStatus = getLocalStackStatus(
      containerStatus,
      healthCheckStatusTracker.status(),
      status
    );
    setStatus(newStatus);
  };
  containerStatusTracker.onChange((newContainerStatus) => {
    if (containerStatus !== newContainerStatus) {
      containerStatus = newContainerStatus;
      deriveStatus();
    }
  });
  emitter.on((newStatus) => {
    outputChannel.trace(`[localstack-status] localstack=${newStatus}`);
    if (newStatus === "running") {
      healthCheckStatusTracker.stop();
    }
  });
  containerStatusTracker.onChange((newContainerStatus) => {
    outputChannel.trace(
      `[localstack-status] container=${newContainerStatus} (localstack=${status})`
    );
    if (newContainerStatus === "running" && status !== "running") {
      healthCheckStatusTracker.start();
    }
  });
  healthCheckStatusTracker.onChange(() => {
    deriveStatus();
  });
  return {
    status() {
      return status;
    },
    forceContainerStatus(newContainerStatus) {
      if (containerStatus !== newContainerStatus) {
        containerStatus = newContainerStatus;
        deriveStatus();
      }
    },
    onChange(callback) {
      emitter.on(callback);
      if (status) {
        callback(status);
      }
    },
    dispose() {
      healthCheckStatusTracker.dispose();
    }
  };
}
function getLocalStackStatus(containerStatus, healthStatus, previousStatus) {
  if (containerStatus === "running") {
    if (healthStatus === "healthy") {
      return "running";
    } else {
      if (previousStatus === "running" || previousStatus === "stopping") {
        return "stopping";
      }
      return "starting";
    }
  } else if (containerStatus === "stopping") {
    return "stopping";
  } else {
    return "stopped";
  }
}
function createHealthStatusTracker(outputChannel, timeTracker) {
  let status;
  const emitter = createEmitter(outputChannel);
  let healthCheckTimeout;
  const updateStatus = (newStatus) => {
    if (status !== newStatus) {
      status = newStatus;
      void emitter.emit(status);
    }
  };
  const fetchAndUpdateStatus = async () => {
    await timeTracker.run("localstack-status.health", async () => {
      const newStatus = await fetchHealth() ? "healthy" : "unhealthy";
      updateStatus(newStatus);
    });
  };
  let enqueueAgain = false;
  const enqueueUpdateStatus = () => {
    if (healthCheckTimeout) {
      return;
    }
    healthCheckTimeout = setTimeout(() => {
      void fetchAndUpdateStatus().then(() => {
        if (!enqueueAgain) {
          return;
        }
        healthCheckTimeout = void 0;
        enqueueUpdateStatus();
      });
    }, 1e3);
  };
  return {
    status() {
      return status;
    },
    start() {
      enqueueAgain = true;
      enqueueUpdateStatus();
    },
    stop() {
      status = void 0;
      enqueueAgain = false;
      clearTimeout(healthCheckTimeout);
      healthCheckTimeout = void 0;
    },
    onChange(callback) {
      emitter.on(callback);
      if (status) {
        callback(status);
      }
    },
    dispose() {
      clearTimeout(healthCheckTimeout);
    }
  };
}

// node_modules/.pnpm/chokidar@4.0.3/node_modules/chokidar/esm/index.js
var import_fs2 = require("fs");
var import_promises10 = require("fs/promises");
var import_events = require("events");
var sysPath2 = __toESM(require("path"), 1);

// node_modules/.pnpm/readdirp@4.1.2/node_modules/readdirp/esm/index.js
var import_promises8 = require("node:fs/promises");
var import_node_stream2 = require("node:stream");
var import_node_path6 = require("node:path");
var EntryTypes = {
  FILE_TYPE: "files",
  DIR_TYPE: "directories",
  FILE_DIR_TYPE: "files_directories",
  EVERYTHING_TYPE: "all"
};
var defaultOptions = {
  root: ".",
  fileFilter: (_entryInfo) => true,
  directoryFilter: (_entryInfo) => true,
  type: EntryTypes.FILE_TYPE,
  lstat: false,
  depth: 2147483648,
  alwaysStat: false,
  highWaterMark: 4096
};
Object.freeze(defaultOptions);
var RECURSIVE_ERROR_CODE = "READDIRP_RECURSIVE_ERROR";
var NORMAL_FLOW_ERRORS = /* @__PURE__ */ new Set(["ENOENT", "EPERM", "EACCES", "ELOOP", RECURSIVE_ERROR_CODE]);
var ALL_TYPES = [
  EntryTypes.DIR_TYPE,
  EntryTypes.EVERYTHING_TYPE,
  EntryTypes.FILE_DIR_TYPE,
  EntryTypes.FILE_TYPE
];
var DIR_TYPES = /* @__PURE__ */ new Set([
  EntryTypes.DIR_TYPE,
  EntryTypes.EVERYTHING_TYPE,
  EntryTypes.FILE_DIR_TYPE
]);
var FILE_TYPES = /* @__PURE__ */ new Set([
  EntryTypes.EVERYTHING_TYPE,
  EntryTypes.FILE_DIR_TYPE,
  EntryTypes.FILE_TYPE
]);
var isNormalFlowError = (error) => NORMAL_FLOW_ERRORS.has(error.code);
var wantBigintFsStats = process.platform === "win32";
var emptyFn = (_entryInfo) => true;
var normalizeFilter = (filter) => {
  if (filter === void 0)
    return emptyFn;
  if (typeof filter === "function")
    return filter;
  if (typeof filter === "string") {
    const fl = filter.trim();
    return (entry) => entry.basename === fl;
  }
  if (Array.isArray(filter)) {
    const trItems = filter.map((item) => item.trim());
    return (entry) => trItems.some((f) => entry.basename === f);
  }
  return emptyFn;
};
var ReaddirpStream = class extends import_node_stream2.Readable {
  constructor(options = {}) {
    super({
      objectMode: true,
      autoDestroy: true,
      highWaterMark: options.highWaterMark
    });
    const opts = { ...defaultOptions, ...options };
    const { root, type } = opts;
    this._fileFilter = normalizeFilter(opts.fileFilter);
    this._directoryFilter = normalizeFilter(opts.directoryFilter);
    const statMethod = opts.lstat ? import_promises8.lstat : import_promises8.stat;
    if (wantBigintFsStats) {
      this._stat = (path6) => statMethod(path6, { bigint: true });
    } else {
      this._stat = statMethod;
    }
    this._maxDepth = opts.depth ?? defaultOptions.depth;
    this._wantsDir = type ? DIR_TYPES.has(type) : false;
    this._wantsFile = type ? FILE_TYPES.has(type) : false;
    this._wantsEverything = type === EntryTypes.EVERYTHING_TYPE;
    this._root = (0, import_node_path6.resolve)(root);
    this._isDirent = !opts.alwaysStat;
    this._statsProp = this._isDirent ? "dirent" : "stats";
    this._rdOptions = { encoding: "utf8", withFileTypes: this._isDirent };
    this.parents = [this._exploreDir(root, 1)];
    this.reading = false;
    this.parent = void 0;
  }
  async _read(batch) {
    if (this.reading)
      return;
    this.reading = true;
    try {
      while (!this.destroyed && batch > 0) {
        const par = this.parent;
        const fil = par && par.files;
        if (fil && fil.length > 0) {
          const { path: path6, depth } = par;
          const slice = fil.splice(0, batch).map((dirent) => this._formatEntry(dirent, path6));
          const awaited = await Promise.all(slice);
          for (const entry of awaited) {
            if (!entry)
              continue;
            if (this.destroyed)
              return;
            const entryType = await this._getEntryType(entry);
            if (entryType === "directory" && this._directoryFilter(entry)) {
              if (depth <= this._maxDepth) {
                this.parents.push(this._exploreDir(entry.fullPath, depth + 1));
              }
              if (this._wantsDir) {
                this.push(entry);
                batch--;
              }
            } else if ((entryType === "file" || this._includeAsFile(entry)) && this._fileFilter(entry)) {
              if (this._wantsFile) {
                this.push(entry);
                batch--;
              }
            }
          }
        } else {
          const parent = this.parents.pop();
          if (!parent) {
            this.push(null);
            break;
          }
          this.parent = await parent;
          if (this.destroyed)
            return;
        }
      }
    } catch (error) {
      this.destroy(error);
    } finally {
      this.reading = false;
    }
  }
  async _exploreDir(path6, depth) {
    let files;
    try {
      files = await (0, import_promises8.readdir)(path6, this._rdOptions);
    } catch (error) {
      this._onError(error);
    }
    return { files, depth, path: path6 };
  }
  async _formatEntry(dirent, path6) {
    let entry;
    const basename3 = this._isDirent ? dirent.name : dirent;
    try {
      const fullPath = (0, import_node_path6.resolve)((0, import_node_path6.join)(path6, basename3));
      entry = { path: (0, import_node_path6.relative)(this._root, fullPath), fullPath, basename: basename3 };
      entry[this._statsProp] = this._isDirent ? dirent : await this._stat(fullPath);
    } catch (err) {
      this._onError(err);
      return;
    }
    return entry;
  }
  _onError(err) {
    if (isNormalFlowError(err) && !this.destroyed) {
      this.emit("warn", err);
    } else {
      this.destroy(err);
    }
  }
  async _getEntryType(entry) {
    if (!entry && this._statsProp in entry) {
      return "";
    }
    const stats = entry[this._statsProp];
    if (stats.isFile())
      return "file";
    if (stats.isDirectory())
      return "directory";
    if (stats && stats.isSymbolicLink()) {
      const full = entry.fullPath;
      try {
        const entryRealPath = await (0, import_promises8.realpath)(full);
        const entryRealPathStats = await (0, import_promises8.lstat)(entryRealPath);
        if (entryRealPathStats.isFile()) {
          return "file";
        }
        if (entryRealPathStats.isDirectory()) {
          const len = entryRealPath.length;
          if (full.startsWith(entryRealPath) && full.substr(len, 1) === import_node_path6.sep) {
            const recursiveError = new Error(`Circular symlink detected: "${full}" points to "${entryRealPath}"`);
            recursiveError.code = RECURSIVE_ERROR_CODE;
            return this._onError(recursiveError);
          }
          return "directory";
        }
      } catch (error) {
        this._onError(error);
        return "";
      }
    }
  }
  _includeAsFile(entry) {
    const stats = entry && entry[this._statsProp];
    return stats && this._wantsEverything && !stats.isDirectory();
  }
};
function readdirp(root, options = {}) {
  let type = options.entryType || options.type;
  if (type === "both")
    type = EntryTypes.FILE_DIR_TYPE;
  if (type)
    options.type = type;
  if (!root) {
    throw new Error("readdirp: root argument is required. Usage: readdirp(root, options)");
  } else if (typeof root !== "string") {
    throw new TypeError("readdirp: root argument must be a string. Usage: readdirp(root, options)");
  } else if (type && !ALL_TYPES.includes(type)) {
    throw new Error(`readdirp: Invalid type passed. Use one of ${ALL_TYPES.join(", ")}`);
  }
  options.root = root;
  return new ReaddirpStream(options);
}

// node_modules/.pnpm/chokidar@4.0.3/node_modules/chokidar/esm/handler.js
var import_fs = require("fs");
var import_promises9 = require("fs/promises");
var sysPath = __toESM(require("path"), 1);
var import_os = require("os");
var STR_DATA = "data";
var STR_END = "end";
var STR_CLOSE = "close";
var EMPTY_FN = () => {
};
var pl = process.platform;
var isWindows = pl === "win32";
var isMacos = pl === "darwin";
var isLinux = pl === "linux";
var isFreeBSD = pl === "freebsd";
var isIBMi = (0, import_os.type)() === "OS400";
var EVENTS = {
  ALL: "all",
  READY: "ready",
  ADD: "add",
  CHANGE: "change",
  ADD_DIR: "addDir",
  UNLINK: "unlink",
  UNLINK_DIR: "unlinkDir",
  RAW: "raw",
  ERROR: "error"
};
var EV = EVENTS;
var THROTTLE_MODE_WATCH = "watch";
var statMethods = { lstat: import_promises9.lstat, stat: import_promises9.stat };
var KEY_LISTENERS = "listeners";
var KEY_ERR = "errHandlers";
var KEY_RAW = "rawEmitters";
var HANDLER_KEYS = [KEY_LISTENERS, KEY_ERR, KEY_RAW];
var binaryExtensions = /* @__PURE__ */ new Set([
  "3dm",
  "3ds",
  "3g2",
  "3gp",
  "7z",
  "a",
  "aac",
  "adp",
  "afdesign",
  "afphoto",
  "afpub",
  "ai",
  "aif",
  "aiff",
  "alz",
  "ape",
  "apk",
  "appimage",
  "ar",
  "arj",
  "asf",
  "au",
  "avi",
  "bak",
  "baml",
  "bh",
  "bin",
  "bk",
  "bmp",
  "btif",
  "bz2",
  "bzip2",
  "cab",
  "caf",
  "cgm",
  "class",
  "cmx",
  "cpio",
  "cr2",
  "cur",
  "dat",
  "dcm",
  "deb",
  "dex",
  "djvu",
  "dll",
  "dmg",
  "dng",
  "doc",
  "docm",
  "docx",
  "dot",
  "dotm",
  "dra",
  "DS_Store",
  "dsk",
  "dts",
  "dtshd",
  "dvb",
  "dwg",
  "dxf",
  "ecelp4800",
  "ecelp7470",
  "ecelp9600",
  "egg",
  "eol",
  "eot",
  "epub",
  "exe",
  "f4v",
  "fbs",
  "fh",
  "fla",
  "flac",
  "flatpak",
  "fli",
  "flv",
  "fpx",
  "fst",
  "fvt",
  "g3",
  "gh",
  "gif",
  "graffle",
  "gz",
  "gzip",
  "h261",
  "h263",
  "h264",
  "icns",
  "ico",
  "ief",
  "img",
  "ipa",
  "iso",
  "jar",
  "jpeg",
  "jpg",
  "jpgv",
  "jpm",
  "jxr",
  "key",
  "ktx",
  "lha",
  "lib",
  "lvp",
  "lz",
  "lzh",
  "lzma",
  "lzo",
  "m3u",
  "m4a",
  "m4v",
  "mar",
  "mdi",
  "mht",
  "mid",
  "midi",
  "mj2",
  "mka",
  "mkv",
  "mmr",
  "mng",
  "mobi",
  "mov",
  "movie",
  "mp3",
  "mp4",
  "mp4a",
  "mpeg",
  "mpg",
  "mpga",
  "mxu",
  "nef",
  "npx",
  "numbers",
  "nupkg",
  "o",
  "odp",
  "ods",
  "odt",
  "oga",
  "ogg",
  "ogv",
  "otf",
  "ott",
  "pages",
  "pbm",
  "pcx",
  "pdb",
  "pdf",
  "pea",
  "pgm",
  "pic",
  "png",
  "pnm",
  "pot",
  "potm",
  "potx",
  "ppa",
  "ppam",
  "ppm",
  "pps",
  "ppsm",
  "ppsx",
  "ppt",
  "pptm",
  "pptx",
  "psd",
  "pya",
  "pyc",
  "pyo",
  "pyv",
  "qt",
  "rar",
  "ras",
  "raw",
  "resources",
  "rgb",
  "rip",
  "rlc",
  "rmf",
  "rmvb",
  "rpm",
  "rtf",
  "rz",
  "s3m",
  "s7z",
  "scpt",
  "sgi",
  "shar",
  "snap",
  "sil",
  "sketch",
  "slk",
  "smv",
  "snk",
  "so",
  "stl",
  "suo",
  "sub",
  "swf",
  "tar",
  "tbz",
  "tbz2",
  "tga",
  "tgz",
  "thmx",
  "tif",
  "tiff",
  "tlz",
  "ttc",
  "ttf",
  "txz",
  "udf",
  "uvh",
  "uvi",
  "uvm",
  "uvp",
  "uvs",
  "uvu",
  "viv",
  "vob",
  "war",
  "wav",
  "wax",
  "wbmp",
  "wdp",
  "weba",
  "webm",
  "webp",
  "whl",
  "wim",
  "wm",
  "wma",
  "wmv",
  "wmx",
  "woff",
  "woff2",
  "wrm",
  "wvx",
  "xbm",
  "xif",
  "xla",
  "xlam",
  "xls",
  "xlsb",
  "xlsm",
  "xlsx",
  "xlt",
  "xltm",
  "xltx",
  "xm",
  "xmind",
  "xpi",
  "xpm",
  "xwd",
  "xz",
  "z",
  "zip",
  "zipx"
]);
var isBinaryPath = (filePath) => binaryExtensions.has(sysPath.extname(filePath).slice(1).toLowerCase());
var foreach = (val, fn) => {
  if (val instanceof Set) {
    val.forEach(fn);
  } else {
    fn(val);
  }
};
var addAndConvert = (main, prop, item) => {
  let container = main[prop];
  if (!(container instanceof Set)) {
    main[prop] = container = /* @__PURE__ */ new Set([container]);
  }
  container.add(item);
};
var clearItem = (cont) => (key) => {
  const set = cont[key];
  if (set instanceof Set) {
    set.clear();
  } else {
    delete cont[key];
  }
};
var delFromSet = (main, prop, item) => {
  const container = main[prop];
  if (container instanceof Set) {
    container.delete(item);
  } else if (container === item) {
    delete main[prop];
  }
};
var isEmptySet = (val) => val instanceof Set ? val.size === 0 : !val;
var FsWatchInstances = /* @__PURE__ */ new Map();
function createFsWatchInstance(path6, options, listener, errHandler, emitRaw) {
  const handleEvent = (rawEvent, evPath) => {
    listener(path6);
    emitRaw(rawEvent, evPath, { watchedPath: path6 });
    if (evPath && path6 !== evPath) {
      fsWatchBroadcast(sysPath.resolve(path6, evPath), KEY_LISTENERS, sysPath.join(path6, evPath));
    }
  };
  try {
    return (0, import_fs.watch)(path6, {
      persistent: options.persistent
    }, handleEvent);
  } catch (error) {
    errHandler(error);
    return void 0;
  }
}
var fsWatchBroadcast = (fullPath, listenerType, val1, val2, val3) => {
  const cont = FsWatchInstances.get(fullPath);
  if (!cont)
    return;
  foreach(cont[listenerType], (listener) => {
    listener(val1, val2, val3);
  });
};
var setFsWatchListener = (path6, fullPath, options, handlers) => {
  const { listener, errHandler, rawEmitter } = handlers;
  let cont = FsWatchInstances.get(fullPath);
  let watcher;
  if (!options.persistent) {
    watcher = createFsWatchInstance(path6, options, listener, errHandler, rawEmitter);
    if (!watcher)
      return;
    return watcher.close.bind(watcher);
  }
  if (cont) {
    addAndConvert(cont, KEY_LISTENERS, listener);
    addAndConvert(cont, KEY_ERR, errHandler);
    addAndConvert(cont, KEY_RAW, rawEmitter);
  } else {
    watcher = createFsWatchInstance(
      path6,
      options,
      fsWatchBroadcast.bind(null, fullPath, KEY_LISTENERS),
      errHandler,
      // no need to use broadcast here
      fsWatchBroadcast.bind(null, fullPath, KEY_RAW)
    );
    if (!watcher)
      return;
    watcher.on(EV.ERROR, async (error) => {
      const broadcastErr = fsWatchBroadcast.bind(null, fullPath, KEY_ERR);
      if (cont)
        cont.watcherUnusable = true;
      if (isWindows && error.code === "EPERM") {
        try {
          const fd = await (0, import_promises9.open)(path6, "r");
          await fd.close();
          broadcastErr(error);
        } catch (err) {
        }
      } else {
        broadcastErr(error);
      }
    });
    cont = {
      listeners: listener,
      errHandlers: errHandler,
      rawEmitters: rawEmitter,
      watcher
    };
    FsWatchInstances.set(fullPath, cont);
  }
  return () => {
    delFromSet(cont, KEY_LISTENERS, listener);
    delFromSet(cont, KEY_ERR, errHandler);
    delFromSet(cont, KEY_RAW, rawEmitter);
    if (isEmptySet(cont.listeners)) {
      cont.watcher.close();
      FsWatchInstances.delete(fullPath);
      HANDLER_KEYS.forEach(clearItem(cont));
      cont.watcher = void 0;
      Object.freeze(cont);
    }
  };
};
var FsWatchFileInstances = /* @__PURE__ */ new Map();
var setFsWatchFileListener = (path6, fullPath, options, handlers) => {
  const { listener, rawEmitter } = handlers;
  let cont = FsWatchFileInstances.get(fullPath);
  const copts = cont && cont.options;
  if (copts && (copts.persistent < options.persistent || copts.interval > options.interval)) {
    (0, import_fs.unwatchFile)(fullPath);
    cont = void 0;
  }
  if (cont) {
    addAndConvert(cont, KEY_LISTENERS, listener);
    addAndConvert(cont, KEY_RAW, rawEmitter);
  } else {
    cont = {
      listeners: listener,
      rawEmitters: rawEmitter,
      options,
      watcher: (0, import_fs.watchFile)(fullPath, options, (curr, prev) => {
        foreach(cont.rawEmitters, (rawEmitter2) => {
          rawEmitter2(EV.CHANGE, fullPath, { curr, prev });
        });
        const currmtime = curr.mtimeMs;
        if (curr.size !== prev.size || currmtime > prev.mtimeMs || currmtime === 0) {
          foreach(cont.listeners, (listener2) => listener2(path6, curr));
        }
      })
    };
    FsWatchFileInstances.set(fullPath, cont);
  }
  return () => {
    delFromSet(cont, KEY_LISTENERS, listener);
    delFromSet(cont, KEY_RAW, rawEmitter);
    if (isEmptySet(cont.listeners)) {
      FsWatchFileInstances.delete(fullPath);
      (0, import_fs.unwatchFile)(fullPath);
      cont.options = cont.watcher = void 0;
      Object.freeze(cont);
    }
  };
};
var NodeFsHandler = class {
  constructor(fsW) {
    this.fsw = fsW;
    this._boundHandleError = (error) => fsW._handleError(error);
  }
  /**
   * Watch file for changes with fs_watchFile or fs_watch.
   * @param path to file or dir
   * @param listener on fs change
   * @returns closer for the watcher instance
   */
  _watchWithNodeFs(path6, listener) {
    const opts = this.fsw.options;
    const directory = sysPath.dirname(path6);
    const basename3 = sysPath.basename(path6);
    const parent = this.fsw._getWatchedDir(directory);
    parent.add(basename3);
    const absolutePath = sysPath.resolve(path6);
    const options = {
      persistent: opts.persistent
    };
    if (!listener)
      listener = EMPTY_FN;
    let closer;
    if (opts.usePolling) {
      const enableBin = opts.interval !== opts.binaryInterval;
      options.interval = enableBin && isBinaryPath(basename3) ? opts.binaryInterval : opts.interval;
      closer = setFsWatchFileListener(path6, absolutePath, options, {
        listener,
        rawEmitter: this.fsw._emitRaw
      });
    } else {
      closer = setFsWatchListener(path6, absolutePath, options, {
        listener,
        errHandler: this._boundHandleError,
        rawEmitter: this.fsw._emitRaw
      });
    }
    return closer;
  }
  /**
   * Watch a file and emit add event if warranted.
   * @returns closer for the watcher instance
   */
  _handleFile(file, stats, initialAdd) {
    if (this.fsw.closed) {
      return;
    }
    const dirname4 = sysPath.dirname(file);
    const basename3 = sysPath.basename(file);
    const parent = this.fsw._getWatchedDir(dirname4);
    let prevStats = stats;
    if (parent.has(basename3))
      return;
    const listener = async (path6, newStats) => {
      if (!this.fsw._throttle(THROTTLE_MODE_WATCH, file, 5))
        return;
      if (!newStats || newStats.mtimeMs === 0) {
        try {
          const newStats2 = await (0, import_promises9.stat)(file);
          if (this.fsw.closed)
            return;
          const at = newStats2.atimeMs;
          const mt = newStats2.mtimeMs;
          if (!at || at <= mt || mt !== prevStats.mtimeMs) {
            this.fsw._emit(EV.CHANGE, file, newStats2);
          }
          if ((isMacos || isLinux || isFreeBSD) && prevStats.ino !== newStats2.ino) {
            this.fsw._closeFile(path6);
            prevStats = newStats2;
            const closer2 = this._watchWithNodeFs(file, listener);
            if (closer2)
              this.fsw._addPathCloser(path6, closer2);
          } else {
            prevStats = newStats2;
          }
        } catch (error) {
          this.fsw._remove(dirname4, basename3);
        }
      } else if (parent.has(basename3)) {
        const at = newStats.atimeMs;
        const mt = newStats.mtimeMs;
        if (!at || at <= mt || mt !== prevStats.mtimeMs) {
          this.fsw._emit(EV.CHANGE, file, newStats);
        }
        prevStats = newStats;
      }
    };
    const closer = this._watchWithNodeFs(file, listener);
    if (!(initialAdd && this.fsw.options.ignoreInitial) && this.fsw._isntIgnored(file)) {
      if (!this.fsw._throttle(EV.ADD, file, 0))
        return;
      this.fsw._emit(EV.ADD, file, stats);
    }
    return closer;
  }
  /**
   * Handle symlinks encountered while reading a dir.
   * @param entry returned by readdirp
   * @param directory path of dir being read
   * @param path of this item
   * @param item basename of this item
   * @returns true if no more processing is needed for this entry.
   */
  async _handleSymlink(entry, directory, path6, item) {
    if (this.fsw.closed) {
      return;
    }
    const full = entry.fullPath;
    const dir = this.fsw._getWatchedDir(directory);
    if (!this.fsw.options.followSymlinks) {
      this.fsw._incrReadyCount();
      let linkPath;
      try {
        linkPath = await (0, import_promises9.realpath)(path6);
      } catch (e) {
        this.fsw._emitReady();
        return true;
      }
      if (this.fsw.closed)
        return;
      if (dir.has(item)) {
        if (this.fsw._symlinkPaths.get(full) !== linkPath) {
          this.fsw._symlinkPaths.set(full, linkPath);
          this.fsw._emit(EV.CHANGE, path6, entry.stats);
        }
      } else {
        dir.add(item);
        this.fsw._symlinkPaths.set(full, linkPath);
        this.fsw._emit(EV.ADD, path6, entry.stats);
      }
      this.fsw._emitReady();
      return true;
    }
    if (this.fsw._symlinkPaths.has(full)) {
      return true;
    }
    this.fsw._symlinkPaths.set(full, true);
  }
  _handleRead(directory, initialAdd, wh, target, dir, depth, throttler) {
    directory = sysPath.join(directory, "");
    throttler = this.fsw._throttle("readdir", directory, 1e3);
    if (!throttler)
      return;
    const previous = this.fsw._getWatchedDir(wh.path);
    const current = /* @__PURE__ */ new Set();
    let stream = this.fsw._readdirp(directory, {
      fileFilter: (entry) => wh.filterPath(entry),
      directoryFilter: (entry) => wh.filterDir(entry)
    });
    if (!stream)
      return;
    stream.on(STR_DATA, async (entry) => {
      if (this.fsw.closed) {
        stream = void 0;
        return;
      }
      const item = entry.path;
      let path6 = sysPath.join(directory, item);
      current.add(item);
      if (entry.stats.isSymbolicLink() && await this._handleSymlink(entry, directory, path6, item)) {
        return;
      }
      if (this.fsw.closed) {
        stream = void 0;
        return;
      }
      if (item === target || !target && !previous.has(item)) {
        this.fsw._incrReadyCount();
        path6 = sysPath.join(dir, sysPath.relative(dir, path6));
        this._addToNodeFs(path6, initialAdd, wh, depth + 1);
      }
    }).on(EV.ERROR, this._boundHandleError);
    return new Promise((resolve4, reject) => {
      if (!stream)
        return reject();
      stream.once(STR_END, () => {
        if (this.fsw.closed) {
          stream = void 0;
          return;
        }
        const wasThrottled = throttler ? throttler.clear() : false;
        resolve4(void 0);
        previous.getChildren().filter((item) => {
          return item !== directory && !current.has(item);
        }).forEach((item) => {
          this.fsw._remove(directory, item);
        });
        stream = void 0;
        if (wasThrottled)
          this._handleRead(directory, false, wh, target, dir, depth, throttler);
      });
    });
  }
  /**
   * Read directory to add / remove files from `@watched` list and re-read it on change.
   * @param dir fs path
   * @param stats
   * @param initialAdd
   * @param depth relative to user-supplied path
   * @param target child path targeted for watch
   * @param wh Common watch helpers for this path
   * @param realpath
   * @returns closer for the watcher instance.
   */
  async _handleDir(dir, stats, initialAdd, depth, target, wh, realpath2) {
    const parentDir = this.fsw._getWatchedDir(sysPath.dirname(dir));
    const tracked = parentDir.has(sysPath.basename(dir));
    if (!(initialAdd && this.fsw.options.ignoreInitial) && !target && !tracked) {
      this.fsw._emit(EV.ADD_DIR, dir, stats);
    }
    parentDir.add(sysPath.basename(dir));
    this.fsw._getWatchedDir(dir);
    let throttler;
    let closer;
    const oDepth = this.fsw.options.depth;
    if ((oDepth == null || depth <= oDepth) && !this.fsw._symlinkPaths.has(realpath2)) {
      if (!target) {
        await this._handleRead(dir, initialAdd, wh, target, dir, depth, throttler);
        if (this.fsw.closed)
          return;
      }
      closer = this._watchWithNodeFs(dir, (dirPath, stats2) => {
        if (stats2 && stats2.mtimeMs === 0)
          return;
        this._handleRead(dirPath, false, wh, target, dir, depth, throttler);
      });
    }
    return closer;
  }
  /**
   * Handle added file, directory, or glob pattern.
   * Delegates call to _handleFile / _handleDir after checks.
   * @param path to file or ir
   * @param initialAdd was the file added at watch instantiation?
   * @param priorWh depth relative to user-supplied path
   * @param depth Child path actually targeted for watch
   * @param target Child path actually targeted for watch
   */
  async _addToNodeFs(path6, initialAdd, priorWh, depth, target) {
    const ready = this.fsw._emitReady;
    if (this.fsw._isIgnored(path6) || this.fsw.closed) {
      ready();
      return false;
    }
    const wh = this.fsw._getWatchHelpers(path6);
    if (priorWh) {
      wh.filterPath = (entry) => priorWh.filterPath(entry);
      wh.filterDir = (entry) => priorWh.filterDir(entry);
    }
    try {
      const stats = await statMethods[wh.statMethod](wh.watchPath);
      if (this.fsw.closed)
        return;
      if (this.fsw._isIgnored(wh.watchPath, stats)) {
        ready();
        return false;
      }
      const follow = this.fsw.options.followSymlinks;
      let closer;
      if (stats.isDirectory()) {
        const absPath = sysPath.resolve(path6);
        const targetPath = follow ? await (0, import_promises9.realpath)(path6) : path6;
        if (this.fsw.closed)
          return;
        closer = await this._handleDir(wh.watchPath, stats, initialAdd, depth, target, wh, targetPath);
        if (this.fsw.closed)
          return;
        if (absPath !== targetPath && targetPath !== void 0) {
          this.fsw._symlinkPaths.set(absPath, targetPath);
        }
      } else if (stats.isSymbolicLink()) {
        const targetPath = follow ? await (0, import_promises9.realpath)(path6) : path6;
        if (this.fsw.closed)
          return;
        const parent = sysPath.dirname(wh.watchPath);
        this.fsw._getWatchedDir(parent).add(wh.watchPath);
        this.fsw._emit(EV.ADD, wh.watchPath, stats);
        closer = await this._handleDir(parent, stats, initialAdd, depth, path6, wh, targetPath);
        if (this.fsw.closed)
          return;
        if (targetPath !== void 0) {
          this.fsw._symlinkPaths.set(sysPath.resolve(path6), targetPath);
        }
      } else {
        closer = this._handleFile(wh.watchPath, stats, initialAdd);
      }
      ready();
      if (closer)
        this.fsw._addPathCloser(path6, closer);
      return false;
    } catch (error) {
      if (this.fsw._handleError(error)) {
        ready();
        return path6;
      }
    }
  }
};

// node_modules/.pnpm/chokidar@4.0.3/node_modules/chokidar/esm/index.js
var SLASH = "/";
var SLASH_SLASH = "//";
var ONE_DOT = ".";
var TWO_DOTS = "..";
var STRING_TYPE = "string";
var BACK_SLASH_RE = /\\/g;
var DOUBLE_SLASH_RE = /\/\//;
var DOT_RE = /\..*\.(sw[px])$|~$|\.subl.*\.tmp/;
var REPLACER_RE = /^\.[/\\]/;
function arrify(item) {
  return Array.isArray(item) ? item : [item];
}
var isMatcherObject = (matcher) => typeof matcher === "object" && matcher !== null && !(matcher instanceof RegExp);
function createPattern(matcher) {
  if (typeof matcher === "function")
    return matcher;
  if (typeof matcher === "string")
    return (string3) => matcher === string3;
  if (matcher instanceof RegExp)
    return (string3) => matcher.test(string3);
  if (typeof matcher === "object" && matcher !== null) {
    return (string3) => {
      if (matcher.path === string3)
        return true;
      if (matcher.recursive) {
        const relative3 = sysPath2.relative(matcher.path, string3);
        if (!relative3) {
          return false;
        }
        return !relative3.startsWith("..") && !sysPath2.isAbsolute(relative3);
      }
      return false;
    };
  }
  return () => false;
}
function normalizePath(path6) {
  if (typeof path6 !== "string")
    throw new Error("string expected");
  path6 = sysPath2.normalize(path6);
  path6 = path6.replace(/\\/g, "/");
  let prepend = false;
  if (path6.startsWith("//"))
    prepend = true;
  const DOUBLE_SLASH_RE2 = /\/\//;
  while (path6.match(DOUBLE_SLASH_RE2))
    path6 = path6.replace(DOUBLE_SLASH_RE2, "/");
  if (prepend)
    path6 = "/" + path6;
  return path6;
}
function matchPatterns(patterns, testString, stats) {
  const path6 = normalizePath(testString);
  for (let index = 0; index < patterns.length; index++) {
    const pattern = patterns[index];
    if (pattern(path6, stats)) {
      return true;
    }
  }
  return false;
}
function anymatch(matchers, testString) {
  if (matchers == null) {
    throw new TypeError("anymatch: specify first argument");
  }
  const matchersArray = arrify(matchers);
  const patterns = matchersArray.map((matcher) => createPattern(matcher));
  if (testString == null) {
    return (testString2, stats) => {
      return matchPatterns(patterns, testString2, stats);
    };
  }
  return matchPatterns(patterns, testString);
}
var unifyPaths = (paths_) => {
  const paths = arrify(paths_).flat();
  if (!paths.every((p) => typeof p === STRING_TYPE)) {
    throw new TypeError(`Non-string provided as watch path: ${paths}`);
  }
  return paths.map(normalizePathToUnix);
};
var toUnix = (string3) => {
  let str = string3.replace(BACK_SLASH_RE, SLASH);
  let prepend = false;
  if (str.startsWith(SLASH_SLASH)) {
    prepend = true;
  }
  while (str.match(DOUBLE_SLASH_RE)) {
    str = str.replace(DOUBLE_SLASH_RE, SLASH);
  }
  if (prepend) {
    str = SLASH + str;
  }
  return str;
};
var normalizePathToUnix = (path6) => toUnix(sysPath2.normalize(toUnix(path6)));
var normalizeIgnored = (cwd = "") => (path6) => {
  if (typeof path6 === "string") {
    return normalizePathToUnix(sysPath2.isAbsolute(path6) ? path6 : sysPath2.join(cwd, path6));
  } else {
    return path6;
  }
};
var getAbsolutePath = (path6, cwd) => {
  if (sysPath2.isAbsolute(path6)) {
    return path6;
  }
  return sysPath2.join(cwd, path6);
};
var EMPTY_SET = Object.freeze(/* @__PURE__ */ new Set());
var DirEntry = class {
  constructor(dir, removeWatcher) {
    this.path = dir;
    this._removeWatcher = removeWatcher;
    this.items = /* @__PURE__ */ new Set();
  }
  add(item) {
    const { items } = this;
    if (!items)
      return;
    if (item !== ONE_DOT && item !== TWO_DOTS)
      items.add(item);
  }
  async remove(item) {
    const { items } = this;
    if (!items)
      return;
    items.delete(item);
    if (items.size > 0)
      return;
    const dir = this.path;
    try {
      await (0, import_promises10.readdir)(dir);
    } catch (err) {
      if (this._removeWatcher) {
        this._removeWatcher(sysPath2.dirname(dir), sysPath2.basename(dir));
      }
    }
  }
  has(item) {
    const { items } = this;
    if (!items)
      return;
    return items.has(item);
  }
  getChildren() {
    const { items } = this;
    if (!items)
      return [];
    return [...items.values()];
  }
  dispose() {
    this.items.clear();
    this.path = "";
    this._removeWatcher = EMPTY_FN;
    this.items = EMPTY_SET;
    Object.freeze(this);
  }
};
var STAT_METHOD_F = "stat";
var STAT_METHOD_L = "lstat";
var WatchHelper = class {
  constructor(path6, follow, fsw) {
    this.fsw = fsw;
    const watchPath = path6;
    this.path = path6 = path6.replace(REPLACER_RE, "");
    this.watchPath = watchPath;
    this.fullWatchPath = sysPath2.resolve(watchPath);
    this.dirParts = [];
    this.dirParts.forEach((parts) => {
      if (parts.length > 1)
        parts.pop();
    });
    this.followSymlinks = follow;
    this.statMethod = follow ? STAT_METHOD_F : STAT_METHOD_L;
  }
  entryPath(entry) {
    return sysPath2.join(this.watchPath, sysPath2.relative(this.watchPath, entry.fullPath));
  }
  filterPath(entry) {
    const { stats } = entry;
    if (stats && stats.isSymbolicLink())
      return this.filterDir(entry);
    const resolvedPath = this.entryPath(entry);
    return this.fsw._isntIgnored(resolvedPath, stats) && this.fsw._hasReadPermissions(stats);
  }
  filterDir(entry) {
    return this.fsw._isntIgnored(this.entryPath(entry), entry.stats);
  }
};
var FSWatcher = class extends import_events.EventEmitter {
  // Not indenting methods for history sake; for now.
  constructor(_opts = {}) {
    super();
    this.closed = false;
    this._closers = /* @__PURE__ */ new Map();
    this._ignoredPaths = /* @__PURE__ */ new Set();
    this._throttled = /* @__PURE__ */ new Map();
    this._streams = /* @__PURE__ */ new Set();
    this._symlinkPaths = /* @__PURE__ */ new Map();
    this._watched = /* @__PURE__ */ new Map();
    this._pendingWrites = /* @__PURE__ */ new Map();
    this._pendingUnlinks = /* @__PURE__ */ new Map();
    this._readyCount = 0;
    this._readyEmitted = false;
    const awf = _opts.awaitWriteFinish;
    const DEF_AWF = { stabilityThreshold: 2e3, pollInterval: 100 };
    const opts = {
      // Defaults
      persistent: true,
      ignoreInitial: false,
      ignorePermissionErrors: false,
      interval: 100,
      binaryInterval: 300,
      followSymlinks: true,
      usePolling: false,
      // useAsync: false,
      atomic: true,
      // NOTE: overwritten later (depends on usePolling)
      ..._opts,
      // Change format
      ignored: _opts.ignored ? arrify(_opts.ignored) : arrify([]),
      awaitWriteFinish: awf === true ? DEF_AWF : typeof awf === "object" ? { ...DEF_AWF, ...awf } : false
    };
    if (isIBMi)
      opts.usePolling = true;
    if (opts.atomic === void 0)
      opts.atomic = !opts.usePolling;
    const envPoll = process.env.CHOKIDAR_USEPOLLING;
    if (envPoll !== void 0) {
      const envLower = envPoll.toLowerCase();
      if (envLower === "false" || envLower === "0")
        opts.usePolling = false;
      else if (envLower === "true" || envLower === "1")
        opts.usePolling = true;
      else
        opts.usePolling = !!envLower;
    }
    const envInterval = process.env.CHOKIDAR_INTERVAL;
    if (envInterval)
      opts.interval = Number.parseInt(envInterval, 10);
    let readyCalls = 0;
    this._emitReady = () => {
      readyCalls++;
      if (readyCalls >= this._readyCount) {
        this._emitReady = EMPTY_FN;
        this._readyEmitted = true;
        process.nextTick(() => this.emit(EVENTS.READY));
      }
    };
    this._emitRaw = (...args) => this.emit(EVENTS.RAW, ...args);
    this._boundRemove = this._remove.bind(this);
    this.options = opts;
    this._nodeFsHandler = new NodeFsHandler(this);
    Object.freeze(opts);
  }
  _addIgnoredPath(matcher) {
    if (isMatcherObject(matcher)) {
      for (const ignored of this._ignoredPaths) {
        if (isMatcherObject(ignored) && ignored.path === matcher.path && ignored.recursive === matcher.recursive) {
          return;
        }
      }
    }
    this._ignoredPaths.add(matcher);
  }
  _removeIgnoredPath(matcher) {
    this._ignoredPaths.delete(matcher);
    if (typeof matcher === "string") {
      for (const ignored of this._ignoredPaths) {
        if (isMatcherObject(ignored) && ignored.path === matcher) {
          this._ignoredPaths.delete(ignored);
        }
      }
    }
  }
  // Public methods
  /**
   * Adds paths to be watched on an existing FSWatcher instance.
   * @param paths_ file or file list. Other arguments are unused
   */
  add(paths_, _origAdd, _internal) {
    const { cwd } = this.options;
    this.closed = false;
    this._closePromise = void 0;
    let paths = unifyPaths(paths_);
    if (cwd) {
      paths = paths.map((path6) => {
        const absPath = getAbsolutePath(path6, cwd);
        return absPath;
      });
    }
    paths.forEach((path6) => {
      this._removeIgnoredPath(path6);
    });
    this._userIgnored = void 0;
    if (!this._readyCount)
      this._readyCount = 0;
    this._readyCount += paths.length;
    Promise.all(paths.map(async (path6) => {
      const res = await this._nodeFsHandler._addToNodeFs(path6, !_internal, void 0, 0, _origAdd);
      if (res)
        this._emitReady();
      return res;
    })).then((results) => {
      if (this.closed)
        return;
      results.forEach((item) => {
        if (item)
          this.add(sysPath2.dirname(item), sysPath2.basename(_origAdd || item));
      });
    });
    return this;
  }
  /**
   * Close watchers or start ignoring events from specified paths.
   */
  unwatch(paths_) {
    if (this.closed)
      return this;
    const paths = unifyPaths(paths_);
    const { cwd } = this.options;
    paths.forEach((path6) => {
      if (!sysPath2.isAbsolute(path6) && !this._closers.has(path6)) {
        if (cwd)
          path6 = sysPath2.join(cwd, path6);
        path6 = sysPath2.resolve(path6);
      }
      this._closePath(path6);
      this._addIgnoredPath(path6);
      if (this._watched.has(path6)) {
        this._addIgnoredPath({
          path: path6,
          recursive: true
        });
      }
      this._userIgnored = void 0;
    });
    return this;
  }
  /**
   * Close watchers and remove all listeners from watched paths.
   */
  close() {
    if (this._closePromise) {
      return this._closePromise;
    }
    this.closed = true;
    this.removeAllListeners();
    const closers = [];
    this._closers.forEach((closerList) => closerList.forEach((closer) => {
      const promise = closer();
      if (promise instanceof Promise)
        closers.push(promise);
    }));
    this._streams.forEach((stream) => stream.destroy());
    this._userIgnored = void 0;
    this._readyCount = 0;
    this._readyEmitted = false;
    this._watched.forEach((dirent) => dirent.dispose());
    this._closers.clear();
    this._watched.clear();
    this._streams.clear();
    this._symlinkPaths.clear();
    this._throttled.clear();
    this._closePromise = closers.length ? Promise.all(closers).then(() => void 0) : Promise.resolve();
    return this._closePromise;
  }
  /**
   * Expose list of watched paths
   * @returns for chaining
   */
  getWatched() {
    const watchList = {};
    this._watched.forEach((entry, dir) => {
      const key = this.options.cwd ? sysPath2.relative(this.options.cwd, dir) : dir;
      const index = key || ONE_DOT;
      watchList[index] = entry.getChildren().sort();
    });
    return watchList;
  }
  emitWithAll(event, args) {
    this.emit(event, ...args);
    if (event !== EVENTS.ERROR)
      this.emit(EVENTS.ALL, event, ...args);
  }
  // Common helpers
  // --------------
  /**
   * Normalize and emit events.
   * Calling _emit DOES NOT MEAN emit() would be called!
   * @param event Type of event
   * @param path File or directory path
   * @param stats arguments to be passed with event
   * @returns the error if defined, otherwise the value of the FSWatcher instance's `closed` flag
   */
  async _emit(event, path6, stats) {
    if (this.closed)
      return;
    const opts = this.options;
    if (isWindows)
      path6 = sysPath2.normalize(path6);
    if (opts.cwd)
      path6 = sysPath2.relative(opts.cwd, path6);
    const args = [path6];
    if (stats != null)
      args.push(stats);
    const awf = opts.awaitWriteFinish;
    let pw;
    if (awf && (pw = this._pendingWrites.get(path6))) {
      pw.lastChange = /* @__PURE__ */ new Date();
      return this;
    }
    if (opts.atomic) {
      if (event === EVENTS.UNLINK) {
        this._pendingUnlinks.set(path6, [event, ...args]);
        setTimeout(() => {
          this._pendingUnlinks.forEach((entry, path7) => {
            this.emit(...entry);
            this.emit(EVENTS.ALL, ...entry);
            this._pendingUnlinks.delete(path7);
          });
        }, typeof opts.atomic === "number" ? opts.atomic : 100);
        return this;
      }
      if (event === EVENTS.ADD && this._pendingUnlinks.has(path6)) {
        event = EVENTS.CHANGE;
        this._pendingUnlinks.delete(path6);
      }
    }
    if (awf && (event === EVENTS.ADD || event === EVENTS.CHANGE) && this._readyEmitted) {
      const awfEmit = (err, stats2) => {
        if (err) {
          event = EVENTS.ERROR;
          args[0] = err;
          this.emitWithAll(event, args);
        } else if (stats2) {
          if (args.length > 1) {
            args[1] = stats2;
          } else {
            args.push(stats2);
          }
          this.emitWithAll(event, args);
        }
      };
      this._awaitWriteFinish(path6, awf.stabilityThreshold, event, awfEmit);
      return this;
    }
    if (event === EVENTS.CHANGE) {
      const isThrottled = !this._throttle(EVENTS.CHANGE, path6, 50);
      if (isThrottled)
        return this;
    }
    if (opts.alwaysStat && stats === void 0 && (event === EVENTS.ADD || event === EVENTS.ADD_DIR || event === EVENTS.CHANGE)) {
      const fullPath = opts.cwd ? sysPath2.join(opts.cwd, path6) : path6;
      let stats2;
      try {
        stats2 = await (0, import_promises10.stat)(fullPath);
      } catch (err) {
      }
      if (!stats2 || this.closed)
        return;
      args.push(stats2);
    }
    this.emitWithAll(event, args);
    return this;
  }
  /**
   * Common handler for errors
   * @returns The error if defined, otherwise the value of the FSWatcher instance's `closed` flag
   */
  _handleError(error) {
    const code = error && error.code;
    if (error && code !== "ENOENT" && code !== "ENOTDIR" && (!this.options.ignorePermissionErrors || code !== "EPERM" && code !== "EACCES")) {
      this.emit(EVENTS.ERROR, error);
    }
    return error || this.closed;
  }
  /**
   * Helper utility for throttling
   * @param actionType type being throttled
   * @param path being acted upon
   * @param timeout duration of time to suppress duplicate actions
   * @returns tracking object or false if action should be suppressed
   */
  _throttle(actionType, path6, timeout) {
    if (!this._throttled.has(actionType)) {
      this._throttled.set(actionType, /* @__PURE__ */ new Map());
    }
    const action = this._throttled.get(actionType);
    if (!action)
      throw new Error("invalid throttle");
    const actionPath = action.get(path6);
    if (actionPath) {
      actionPath.count++;
      return false;
    }
    let timeoutObject;
    const clear = () => {
      const item = action.get(path6);
      const count = item ? item.count : 0;
      action.delete(path6);
      clearTimeout(timeoutObject);
      if (item)
        clearTimeout(item.timeoutObject);
      return count;
    };
    timeoutObject = setTimeout(clear, timeout);
    const thr = { timeoutObject, clear, count: 0 };
    action.set(path6, thr);
    return thr;
  }
  _incrReadyCount() {
    return this._readyCount++;
  }
  /**
   * Awaits write operation to finish.
   * Polls a newly created file for size variations. When files size does not change for 'threshold' milliseconds calls callback.
   * @param path being acted upon
   * @param threshold Time in milliseconds a file size must be fixed before acknowledging write OP is finished
   * @param event
   * @param awfEmit Callback to be called when ready for event to be emitted.
   */
  _awaitWriteFinish(path6, threshold, event, awfEmit) {
    const awf = this.options.awaitWriteFinish;
    if (typeof awf !== "object")
      return;
    const pollInterval = awf.pollInterval;
    let timeoutHandler;
    let fullPath = path6;
    if (this.options.cwd && !sysPath2.isAbsolute(path6)) {
      fullPath = sysPath2.join(this.options.cwd, path6);
    }
    const now = /* @__PURE__ */ new Date();
    const writes = this._pendingWrites;
    function awaitWriteFinishFn(prevStat) {
      (0, import_fs2.stat)(fullPath, (err, curStat) => {
        if (err || !writes.has(path6)) {
          if (err && err.code !== "ENOENT")
            awfEmit(err);
          return;
        }
        const now2 = Number(/* @__PURE__ */ new Date());
        if (prevStat && curStat.size !== prevStat.size) {
          writes.get(path6).lastChange = now2;
        }
        const pw = writes.get(path6);
        const df = now2 - pw.lastChange;
        if (df >= threshold) {
          writes.delete(path6);
          awfEmit(void 0, curStat);
        } else {
          timeoutHandler = setTimeout(awaitWriteFinishFn, pollInterval, curStat);
        }
      });
    }
    if (!writes.has(path6)) {
      writes.set(path6, {
        lastChange: now,
        cancelWait: () => {
          writes.delete(path6);
          clearTimeout(timeoutHandler);
          return event;
        }
      });
      timeoutHandler = setTimeout(awaitWriteFinishFn, pollInterval);
    }
  }
  /**
   * Determines whether user has asked to ignore this path.
   */
  _isIgnored(path6, stats) {
    if (this.options.atomic && DOT_RE.test(path6))
      return true;
    if (!this._userIgnored) {
      const { cwd } = this.options;
      const ign = this.options.ignored;
      const ignored = (ign || []).map(normalizeIgnored(cwd));
      const ignoredPaths = [...this._ignoredPaths];
      const list = [...ignoredPaths.map(normalizeIgnored(cwd)), ...ignored];
      this._userIgnored = anymatch(list, void 0);
    }
    return this._userIgnored(path6, stats);
  }
  _isntIgnored(path6, stat4) {
    return !this._isIgnored(path6, stat4);
  }
  /**
   * Provides a set of common helpers and properties relating to symlink handling.
   * @param path file or directory pattern being watched
   */
  _getWatchHelpers(path6) {
    return new WatchHelper(path6, this.options.followSymlinks, this);
  }
  // Directory helpers
  // -----------------
  /**
   * Provides directory tracking objects
   * @param directory path of the directory
   */
  _getWatchedDir(directory) {
    const dir = sysPath2.resolve(directory);
    if (!this._watched.has(dir))
      this._watched.set(dir, new DirEntry(dir, this._boundRemove));
    return this._watched.get(dir);
  }
  // File helpers
  // ------------
  /**
   * Check for read permissions: https://stackoverflow.com/a/11781404/1358405
   */
  _hasReadPermissions(stats) {
    if (this.options.ignorePermissionErrors)
      return true;
    return Boolean(Number(stats.mode) & 256);
  }
  /**
   * Handles emitting unlink events for
   * files and directories, and via recursion, for
   * files and directories within directories that are unlinked
   * @param directory within which the following item is located
   * @param item      base path of item/directory
   */
  _remove(directory, item, isDirectory) {
    const path6 = sysPath2.join(directory, item);
    const fullPath = sysPath2.resolve(path6);
    isDirectory = isDirectory != null ? isDirectory : this._watched.has(path6) || this._watched.has(fullPath);
    if (!this._throttle("remove", path6, 100))
      return;
    if (!isDirectory && this._watched.size === 1) {
      this.add(directory, item, true);
    }
    const wp = this._getWatchedDir(path6);
    const nestedDirectoryChildren = wp.getChildren();
    nestedDirectoryChildren.forEach((nested) => this._remove(path6, nested));
    const parent = this._getWatchedDir(directory);
    const wasTracked = parent.has(item);
    parent.remove(item);
    if (this._symlinkPaths.has(fullPath)) {
      this._symlinkPaths.delete(fullPath);
    }
    let relPath = path6;
    if (this.options.cwd)
      relPath = sysPath2.relative(this.options.cwd, path6);
    if (this.options.awaitWriteFinish && this._pendingWrites.has(relPath)) {
      const event = this._pendingWrites.get(relPath).cancelWait();
      if (event === EVENTS.ADD)
        return;
    }
    this._watched.delete(path6);
    this._watched.delete(fullPath);
    const eventName = isDirectory ? EVENTS.UNLINK_DIR : EVENTS.UNLINK;
    if (wasTracked && !this._isIgnored(path6))
      this._emit(eventName, path6);
    this._closePath(path6);
  }
  /**
   * Closes all watchers for a path
   */
  _closePath(path6) {
    this._closeFile(path6);
    const dir = sysPath2.dirname(path6);
    this._getWatchedDir(dir).remove(sysPath2.basename(path6));
  }
  /**
   * Closes only file-specific watchers
   */
  _closeFile(path6) {
    const closers = this._closers.get(path6);
    if (!closers)
      return;
    closers.forEach((closer) => closer());
    this._closers.delete(path6);
  }
  _addPathCloser(path6, closer) {
    if (!closer)
      return;
    let list = this._closers.get(path6);
    if (!list) {
      list = [];
      this._closers.set(path6, list);
    }
    list.push(closer);
  }
  _readdirp(root, opts) {
    if (this.closed)
      return;
    const options = { type: EVENTS.ALL, alwaysStat: true, lstat: true, ...opts, depth: 0 };
    let stream = readdirp(root, options);
    this._streams.add(stream);
    stream.once(STR_CLOSE, () => {
      stream = void 0;
    });
    stream.once(STR_END, () => {
      if (stream) {
        this._streams.delete(stream);
        stream = void 0;
      }
    });
    return stream;
  }
};
function watch(paths, options = {}) {
  const watcher = new FSWatcher(options);
  watcher.add(paths);
  return watcher;
}

// src/utils/setup-status.ts
var import_ms2 = __toESM(require_ms());

// src/utils/immediate-once.ts
function immediateOnce(callback) {
  let timeout;
  return () => {
    if (timeout) {
      return;
    }
    timeout = setImmediate(() => {
      void Promise.resolve(callback()).finally(() => {
        timeout = void 0;
      });
    });
  };
}

// src/utils/setup-status.ts
async function createSetupStatusTracker(outputChannel, timeTracker) {
  const start = Date.now();
  let statuses;
  let status;
  const emitter = createEmitter(outputChannel);
  const awsProfileTracker = createAwsProfileStatusTracker(outputChannel);
  const localStackAuthenticationTracker = createLocalStackAuthenticationStatusTracker(outputChannel);
  const licenseTracker = createLicenseStatusTracker(outputChannel);
  const end = Date.now();
  outputChannel.trace(
    `[setup-status]: Initialized dependencies in ${(0, import_ms2.default)(end - start, { long: true })}`
  );
  const checkStatusNow = async () => {
    const allStatusesInitialized = Object.values({
      awsProfileTracker: awsProfileTracker.status(),
      authTracker: localStackAuthenticationTracker.status(),
      licenseTracker: licenseTracker.status()
    }).every((check) => check !== void 0);
    if (!allStatusesInitialized) {
      outputChannel.trace(
        `[setup-status] File watchers not initialized yet, skipping status check : ${JSON.stringify(
          {
            awsProfileTracker: awsProfileTracker.status() ?? "undefined",
            authTracker: localStackAuthenticationTracker.status() ?? "undefined",
            licenseTracker: licenseTracker.status() ?? "undefined"
          }
        )}`
      );
      return;
    }
    statuses = await checkSetupStatus(outputChannel);
    const setupRequired = [
      ...Object.values(statuses),
      awsProfileTracker.status() === "ok",
      localStackAuthenticationTracker.status() === "ok",
      licenseTracker.status() === "ok"
    ].some((check) => check === false);
    const newStatus = setupRequired ? "setup_required" : "ok";
    if (status !== newStatus) {
      status = newStatus;
      outputChannel.trace(
        `[setup-status] Status changed to ${JSON.stringify({
          ...statuses,
          awsProfileTracker: awsProfileTracker.status() ?? "undefined",
          authTracker: localStackAuthenticationTracker.status() ?? "undefined",
          licenseTracker: licenseTracker.status() ?? "undefined"
        })}`
      );
      await emitter.emit(status);
    }
  };
  const checkStatus = immediateOnce(async () => {
    await checkStatusNow();
  });
  awsProfileTracker.onChange(() => {
    checkStatus();
  });
  localStackAuthenticationTracker.onChange(() => {
    checkStatus();
  });
  licenseTracker.onChange(() => {
    checkStatus();
  });
  let timeout;
  const startChecking = () => {
    checkStatus();
    timeout = setTimeout(() => void startChecking(), 1e3);
  };
  await timeTracker.run("setup-status.checkIsSetupRequired", () => {
    startChecking();
    return Promise.resolve();
  });
  await checkStatusNow();
  return {
    status() {
      return status;
    },
    statuses() {
      return statuses;
    },
    onChange(callback) {
      emitter.on(callback);
      if (status) {
        callback(status);
      }
    },
    async dispose() {
      clearTimeout(timeout);
      await Promise.all([
        awsProfileTracker.dispose(),
        localStackAuthenticationTracker.dispose()
      ]);
    }
  };
}
function createFileStatusTracker(outputChannel, outputChannelPrefix, files, check) {
  let status;
  const emitter = createEmitter(outputChannel);
  const updateStatus = immediateOnce(async () => {
    const newStatus = await Promise.resolve(check());
    if (status !== newStatus) {
      status = newStatus;
      outputChannel.trace(
        `${outputChannelPrefix} File status changed to ${status}`
      );
      await emitter.emit(status);
    }
  });
  const watcher = watch(files).on("change", (path6) => {
    outputChannel.trace(`${outputChannelPrefix} ${path6} changed`);
    updateStatus();
  }).on("unlink", (path6) => {
    outputChannel.trace(`${outputChannelPrefix} ${path6} deleted`);
    updateStatus();
  }).on("add", (path6) => {
    outputChannel.trace(`${outputChannelPrefix} ${path6} added`);
    updateStatus();
  }).on("error", (error) => {
    outputChannel.error(`${outputChannelPrefix} Error watching file`);
    outputChannel.error(error instanceof Error ? error : String(error));
  });
  void updateStatus();
  return {
    status() {
      return status;
    },
    onChange(callback) {
      emitter.on(callback);
      if (status) {
        callback(status);
      }
    },
    async dispose() {
      await watcher.close();
    }
  };
}
function createAwsProfileStatusTracker(outputChannel) {
  return createFileStatusTracker(
    outputChannel,
    "[setup-status.aws-profile]",
    [AWS_CONFIG_FILENAME, AWS_CREDENTIALS_FILENAME],
    async () => await checkIsProfileConfigured() ? "ok" : "setup_required"
  );
}
function createLocalStackAuthenticationStatusTracker(outputChannel) {
  return createFileStatusTracker(
    outputChannel,
    "[setup-status.localstack-authentication]",
    [LOCALSTACK_AUTH_FILENAME],
    async () => await checkIsAuthenticated() ? "ok" : "setup_required"
  );
}
function createLicenseStatusTracker(outputChannel) {
  return createFileStatusTracker(
    outputChannel,
    "[setup-status.license]",
    [LOCALSTACK_AUTH_FILENAME, LICENSE_FILENAME],
    //TODO rewrite to depend on change in localStackAuthenticationTracker
    async () => await activateLicense(outputChannel).then(
      () => checkIsLicenseValid(outputChannel)
    ) ? "ok" : "setup_required"
  );
}

// src/utils/time-tracker.ts
var import_ms3 = __toESM(require_ms());
var timeDiff = (start, end) => (0, import_ms3.default)(end - start, { long: true });
var createTimeTracker = (options) => {
  return {
    async run(name, fn) {
      options.outputChannel.trace(`[${name}]: Starting...`);
      const start = Date.now();
      try {
        const result = await fn();
        const end = Date.now();
        options.outputChannel.trace(
          `[${name}]: Completed in ${timeDiff(start, end)}`
        );
        return result;
      } catch (error) {
        const end = Date.now();
        options.outputChannel.error(
          `[${name}]: Failed after ${timeDiff(start, end)}`
        );
        throw error;
      }
    }
  };
};

// src/extension.ts
var plugins = new PluginManager([
  setup_default,
  configure_aws_default,
  manage_default,
  status_bar_default,
  logs_default,
  app_inspector_webview_default
]);
async function activate(context) {
  const outputChannel = import_vscode13.window.createOutputChannel("LocalStack", {
    log: true
  });
  context.subscriptions.push(outputChannel);
  const timeTracker = createTimeTracker({ outputChannel });
  const {
    containerStatusTracker,
    localStackStatusTracker,
    setupStatusTracker,
    statusBarItem,
    telemetry
  } = await timeTracker.run("extension.dependencies", async () => {
    const statusBarItem2 = import_vscode13.window.createStatusBarItem(
      import_vscode13.StatusBarAlignment.Left,
      -1
    );
    context.subscriptions.push(statusBarItem2);
    statusBarItem2.text = "$(loading~spin) LocalStack";
    statusBarItem2.show();
    const containerStatusTracker2 = await createContainerStatusTracker(
      "localstack-main",
      outputChannel,
      timeTracker
    );
    context.subscriptions.push(containerStatusTracker2);
    const localStackStatusTracker2 = createLocalStackStatusTracker(
      containerStatusTracker2,
      outputChannel,
      timeTracker
    );
    context.subscriptions.push(localStackStatusTracker2);
    outputChannel.trace(`[setup-status]: Starting...`);
    const startStatusTracker = Date.now();
    const setupStatusTracker2 = await createSetupStatusTracker(
      outputChannel,
      timeTracker
    );
    context.subscriptions.push(setupStatusTracker2);
    const endStatusTracker = Date.now();
    outputChannel.trace(
      `[setup-status]: Completed in ${(0, import_ms4.default)(
        endStatusTracker - startStatusTracker,
        { long: true }
      )}`
    );
    const startTelemetry = Date.now();
    outputChannel.trace(`[telemetry]: Starting...`);
    const sessionId = await getOrCreateExtensionSessionId(context);
    const telemetry2 = createTelemetry(outputChannel, sessionId);
    const endTelemetry = Date.now();
    outputChannel.trace(
      `[telemetry]: Completed in ${(0, import_ms4.default)(endTelemetry - startTelemetry, {
        long: true
      })}`
    );
    return {
      statusBarItem: statusBarItem2,
      containerStatusTracker: containerStatusTracker2,
      localStackStatusTracker: localStackStatusTracker2,
      setupStatusTracker: setupStatusTracker2,
      telemetry: telemetry2
    };
  });
  await timeTracker.run("extension.activatePlugins", async () => {
    await plugins.activate({
      context,
      outputChannel,
      statusBarItem,
      containerStatusTracker,
      localStackStatusTracker,
      setupStatusTracker,
      telemetry,
      timeTracker
    });
  });
}
async function deactivate() {
  await plugins.deactivate();
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  activate,
  deactivate
});
/*! Bundled license information:

chokidar/esm/index.js:
  (*! chokidar - MIT License (c) 2012 Paul Miller (paulmillr.com) *)
*/
//# sourceMappingURL=extension.js.map

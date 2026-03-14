(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const n of document.querySelectorAll('link[rel="modulepreload"]')) a(n);
  new MutationObserver((n) => {
    for (const u of n)
      if (u.type === "childList")
        for (const i of u.addedNodes)
          i.tagName === "LINK" && i.rel === "modulepreload" && a(i);
  }).observe(document, { childList: !0, subtree: !0 });
  function l(n) {
    const u = {};
    return (
      n.integrity && (u.integrity = n.integrity),
      n.referrerPolicy && (u.referrerPolicy = n.referrerPolicy),
      n.crossOrigin === "use-credentials"
        ? (u.credentials = "include")
        : n.crossOrigin === "anonymous"
          ? (u.credentials = "omit")
          : (u.credentials = "same-origin"),
      u
    );
  }
  function a(n) {
    if (n.ep) return;
    n.ep = !0;
    const u = l(n);
    fetch(n.href, u);
  }
})();
function cd(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var rd = { exports: {} },
  Ni = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Ip = Symbol.for("react.transitional.element"),
  ey = Symbol.for("react.fragment");
function od(e, t, l) {
  var a = null;
  if (
    (l !== void 0 && (a = "" + l),
    t.key !== void 0 && (a = "" + t.key),
    "key" in t)
  ) {
    l = {};
    for (var n in t) n !== "key" && (l[n] = t[n]);
  } else l = t;
  return (
    (t = l.ref),
    { $$typeof: Ip, type: e, key: a, ref: t !== void 0 ? t : null, props: l }
  );
}
Ni.Fragment = ey;
Ni.jsx = od;
Ni.jsxs = od;
rd.exports = Ni;
var f = rd.exports,
  fd = { exports: {} },
  U = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Jc = Symbol.for("react.transitional.element"),
  ty = Symbol.for("react.portal"),
  ly = Symbol.for("react.fragment"),
  ay = Symbol.for("react.strict_mode"),
  ny = Symbol.for("react.profiler"),
  uy = Symbol.for("react.consumer"),
  iy = Symbol.for("react.context"),
  sy = Symbol.for("react.forward_ref"),
  cy = Symbol.for("react.suspense"),
  ry = Symbol.for("react.memo"),
  dd = Symbol.for("react.lazy"),
  oy = Symbol.for("react.activity"),
  so = Symbol.iterator;
function fy(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (so && e[so]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var md = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  hd = Object.assign,
  pd = {};
function Ha(e, t, l) {
  ((this.props = e),
    (this.context = t),
    (this.refs = pd),
    (this.updater = l || md));
}
Ha.prototype.isReactComponent = {};
Ha.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "takes an object of state variables to update or a function which returns an object of state variables.",
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
Ha.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function yd() {}
yd.prototype = Ha.prototype;
function kc(e, t, l) {
  ((this.props = e),
    (this.context = t),
    (this.refs = pd),
    (this.updater = l || md));
}
var Fc = (kc.prototype = new yd());
Fc.constructor = kc;
hd(Fc, Ha.prototype);
Fc.isPureReactComponent = !0;
var co = Array.isArray;
function Vs() {}
var ee = { H: null, A: null, T: null, S: null },
  gd = Object.prototype.hasOwnProperty;
function $c(e, t, l) {
  var a = l.ref;
  return {
    $$typeof: Jc,
    type: e,
    key: t,
    ref: a !== void 0 ? a : null,
    props: l,
  };
}
function dy(e, t) {
  return $c(e.type, t, e.props);
}
function Wc(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Jc;
}
function my(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (l) {
      return t[l];
    })
  );
}
var ro = /\/+/g;
function es(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? my("" + e.key)
    : t.toString(36);
}
function hy(e) {
  switch (e.status) {
    case "fulfilled":
      return e.value;
    case "rejected":
      throw e.reason;
    default:
      switch (
        (typeof e.status == "string"
          ? e.then(Vs, Vs)
          : ((e.status = "pending"),
            e.then(
              function (t) {
                e.status === "pending" &&
                  ((e.status = "fulfilled"), (e.value = t));
              },
              function (t) {
                e.status === "pending" &&
                  ((e.status = "rejected"), (e.reason = t));
              },
            )),
        e.status)
      ) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
      }
  }
  throw e;
}
function la(e, t, l, a, n) {
  var u = typeof e;
  (u === "undefined" || u === "boolean") && (e = null);
  var i = !1;
  if (e === null) i = !0;
  else
    switch (u) {
      case "bigint":
      case "string":
      case "number":
        i = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case Jc:
          case ty:
            i = !0;
            break;
          case dd:
            return ((i = e._init), la(i(e._payload), t, l, a, n));
        }
    }
  if (i)
    return (
      (n = n(e)),
      (i = a === "" ? "." + es(e, 0) : a),
      co(n)
        ? ((l = ""),
          i != null && (l = i.replace(ro, "$&/") + "/"),
          la(n, t, l, "", function (r) {
            return r;
          }))
        : n != null &&
          (Wc(n) &&
            (n = dy(
              n,
              l +
                (n.key == null || (e && e.key === n.key)
                  ? ""
                  : ("" + n.key).replace(ro, "$&/") + "/") +
                i,
            )),
          t.push(n)),
      1
    );
  i = 0;
  var s = a === "" ? "." : a + ":";
  if (co(e))
    for (var c = 0; c < e.length; c++)
      ((a = e[c]), (u = s + es(a, c)), (i += la(a, t, l, u, n)));
  else if (((c = fy(e)), typeof c == "function"))
    for (e = c.call(e), c = 0; !(a = e.next()).done; )
      ((a = a.value), (u = s + es(a, c++)), (i += la(a, t, l, u, n)));
  else if (u === "object") {
    if (typeof e.then == "function") return la(hy(e), t, l, a, n);
    throw (
      (t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead.",
      )
    );
  }
  return i;
}
function cu(e, t, l) {
  if (e == null) return e;
  var a = [],
    n = 0;
  return (
    la(e, a, "", "", function (u) {
      return t.call(l, u, n++);
    }),
    a
  );
}
function py(e) {
  if (e._status === -1) {
    var t = e._result;
    ((t = t()),
      t.then(
        function (l) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = l));
        },
        function (l) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = l));
        },
      ),
      e._status === -1 && ((e._status = 0), (e._result = t)));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var oo =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var t = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof e == "object" &&
                e !== null &&
                typeof e.message == "string"
                  ? String(e.message)
                  : String(e),
              error: e,
            });
            if (!window.dispatchEvent(t)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", e);
            return;
          }
          console.error(e);
        },
  yy = {
    map: cu,
    forEach: function (e, t, l) {
      cu(
        e,
        function () {
          t.apply(this, arguments);
        },
        l,
      );
    },
    count: function (e) {
      var t = 0;
      return (
        cu(e, function () {
          t++;
        }),
        t
      );
    },
    toArray: function (e) {
      return (
        cu(e, function (t) {
          return t;
        }) || []
      );
    },
    only: function (e) {
      if (!Wc(e))
        throw Error(
          "React.Children.only expected to receive a single React element child.",
        );
      return e;
    },
  };
U.Activity = oy;
U.Children = yy;
U.Component = Ha;
U.Fragment = ly;
U.Profiler = ny;
U.PureComponent = kc;
U.StrictMode = ay;
U.Suspense = cy;
U.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ee;
U.__COMPILER_RUNTIME = {
  __proto__: null,
  c: function (e) {
    return ee.H.useMemoCache(e);
  },
};
U.cache = function (e) {
  return function () {
    return e.apply(null, arguments);
  };
};
U.cacheSignal = function () {
  return null;
};
U.cloneElement = function (e, t, l) {
  if (e == null)
    throw Error(
      "The argument must be a React element, but you passed " + e + ".",
    );
  var a = hd({}, e.props),
    n = e.key;
  if (t != null)
    for (u in (t.key !== void 0 && (n = "" + t.key), t))
      !gd.call(t, u) ||
        u === "key" ||
        u === "__self" ||
        u === "__source" ||
        (u === "ref" && t.ref === void 0) ||
        (a[u] = t[u]);
  var u = arguments.length - 2;
  if (u === 1) a.children = l;
  else if (1 < u) {
    for (var i = Array(u), s = 0; s < u; s++) i[s] = arguments[s + 2];
    a.children = i;
  }
  return $c(e.type, n, a);
};
U.createContext = function (e) {
  return (
    (e = {
      $$typeof: iy,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
    }),
    (e.Provider = e),
    (e.Consumer = { $$typeof: uy, _context: e }),
    e
  );
};
U.createElement = function (e, t, l) {
  var a,
    n = {},
    u = null;
  if (t != null)
    for (a in (t.key !== void 0 && (u = "" + t.key), t))
      gd.call(t, a) &&
        a !== "key" &&
        a !== "__self" &&
        a !== "__source" &&
        (n[a] = t[a]);
  var i = arguments.length - 2;
  if (i === 1) n.children = l;
  else if (1 < i) {
    for (var s = Array(i), c = 0; c < i; c++) s[c] = arguments[c + 2];
    n.children = s;
  }
  if (e && e.defaultProps)
    for (a in ((i = e.defaultProps), i)) n[a] === void 0 && (n[a] = i[a]);
  return $c(e, u, n);
};
U.createRef = function () {
  return { current: null };
};
U.forwardRef = function (e) {
  return { $$typeof: sy, render: e };
};
U.isValidElement = Wc;
U.lazy = function (e) {
  return { $$typeof: dd, _payload: { _status: -1, _result: e }, _init: py };
};
U.memo = function (e, t) {
  return { $$typeof: ry, type: e, compare: t === void 0 ? null : t };
};
U.startTransition = function (e) {
  var t = ee.T,
    l = {};
  ee.T = l;
  try {
    var a = e(),
      n = ee.S;
    (n !== null && n(l, a),
      typeof a == "object" &&
        a !== null &&
        typeof a.then == "function" &&
        a.then(Vs, oo));
  } catch (u) {
    oo(u);
  } finally {
    (t !== null && l.types !== null && (t.types = l.types), (ee.T = t));
  }
};
U.unstable_useCacheRefresh = function () {
  return ee.H.useCacheRefresh();
};
U.use = function (e) {
  return ee.H.use(e);
};
U.useActionState = function (e, t, l) {
  return ee.H.useActionState(e, t, l);
};
U.useCallback = function (e, t) {
  return ee.H.useCallback(e, t);
};
U.useContext = function (e) {
  return ee.H.useContext(e);
};
U.useDebugValue = function () {};
U.useDeferredValue = function (e, t) {
  return ee.H.useDeferredValue(e, t);
};
U.useEffect = function (e, t) {
  return ee.H.useEffect(e, t);
};
U.useEffectEvent = function (e) {
  return ee.H.useEffectEvent(e);
};
U.useId = function () {
  return ee.H.useId();
};
U.useImperativeHandle = function (e, t, l) {
  return ee.H.useImperativeHandle(e, t, l);
};
U.useInsertionEffect = function (e, t) {
  return ee.H.useInsertionEffect(e, t);
};
U.useLayoutEffect = function (e, t) {
  return ee.H.useLayoutEffect(e, t);
};
U.useMemo = function (e, t) {
  return ee.H.useMemo(e, t);
};
U.useOptimistic = function (e, t) {
  return ee.H.useOptimistic(e, t);
};
U.useReducer = function (e, t, l) {
  return ee.H.useReducer(e, t, l);
};
U.useRef = function (e) {
  return ee.H.useRef(e);
};
U.useState = function (e) {
  return ee.H.useState(e);
};
U.useSyncExternalStore = function (e, t, l) {
  return ee.H.useSyncExternalStore(e, t, l);
};
U.useTransition = function () {
  return ee.H.useTransition();
};
U.version = "19.2.4";
fd.exports = U;
var E = fd.exports;
const gy = cd(E);
var vd = { exports: {} },
  Ai = {},
  bd = { exports: {} },
  Sd = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(O, B) {
    var w = O.length;
    O.push(B);
    e: for (; 0 < w; ) {
      var le = (w - 1) >>> 1,
        fe = O[le];
      if (0 < n(fe, B)) ((O[le] = B), (O[w] = fe), (w = le));
      else break e;
    }
  }
  function l(O) {
    return O.length === 0 ? null : O[0];
  }
  function a(O) {
    if (O.length === 0) return null;
    var B = O[0],
      w = O.pop();
    if (w !== B) {
      O[0] = w;
      e: for (var le = 0, fe = O.length, Xe = fe >>> 1; le < Xe; ) {
        var ht = 2 * (le + 1) - 1,
          _l = O[ht],
          tt = ht + 1,
          zl = O[tt];
        if (0 > n(_l, w))
          tt < fe && 0 > n(zl, _l)
            ? ((O[le] = zl), (O[tt] = w), (le = tt))
            : ((O[le] = _l), (O[ht] = w), (le = ht));
        else if (tt < fe && 0 > n(zl, w))
          ((O[le] = zl), (O[tt] = w), (le = tt));
        else break e;
      }
    }
    return B;
  }
  function n(O, B) {
    var w = O.sortIndex - B.sortIndex;
    return w !== 0 ? w : O.id - B.id;
  }
  if (
    ((e.unstable_now = void 0),
    typeof performance == "object" && typeof performance.now == "function")
  ) {
    var u = performance;
    e.unstable_now = function () {
      return u.now();
    };
  } else {
    var i = Date,
      s = i.now();
    e.unstable_now = function () {
      return i.now() - s;
    };
  }
  var c = [],
    r = [],
    o = 1,
    d = null,
    p = 3,
    g = !1,
    y = !1,
    b = !1,
    x = !1,
    m = typeof setTimeout == "function" ? setTimeout : null,
    h = typeof clearTimeout == "function" ? clearTimeout : null,
    v = typeof setImmediate < "u" ? setImmediate : null;
  function S(O) {
    for (var B = l(r); B !== null; ) {
      if (B.callback === null) a(r);
      else if (B.startTime <= O)
        (a(r), (B.sortIndex = B.expirationTime), t(c, B));
      else break;
      B = l(r);
    }
  }
  function A(O) {
    if (((b = !1), S(O), !y))
      if (l(c) !== null) ((y = !0), j || ((j = !0), je()));
      else {
        var B = l(r);
        B !== null && _e(A, B.startTime - O);
      }
  }
  var j = !1,
    R = -1,
    _ = 5,
    z = -1;
  function M() {
    return x ? !0 : !(e.unstable_now() - z < _);
  }
  function xe() {
    if (((x = !1), j)) {
      var O = e.unstable_now();
      z = O;
      var B = !0;
      try {
        e: {
          ((y = !1), b && ((b = !1), h(R), (R = -1)), (g = !0));
          var w = p;
          try {
            t: {
              for (
                S(O), d = l(c);
                d !== null && !(d.expirationTime > O && M());
              ) {
                var le = d.callback;
                if (typeof le == "function") {
                  ((d.callback = null), (p = d.priorityLevel));
                  var fe = le(d.expirationTime <= O);
                  if (((O = e.unstable_now()), typeof fe == "function")) {
                    ((d.callback = fe), S(O), (B = !0));
                    break t;
                  }
                  (d === l(c) && a(c), S(O));
                } else a(c);
                d = l(c);
              }
              if (d !== null) B = !0;
              else {
                var Xe = l(r);
                (Xe !== null && _e(A, Xe.startTime - O), (B = !1));
              }
            }
            break e;
          } finally {
            ((d = null), (p = w), (g = !1));
          }
          B = void 0;
        }
      } finally {
        B ? je() : (j = !1);
      }
    }
  }
  var je;
  if (typeof v == "function")
    je = function () {
      v(xe);
    };
  else if (typeof MessageChannel < "u") {
    var mt = new MessageChannel(),
      et = mt.port2;
    ((mt.port1.onmessage = xe),
      (je = function () {
        et.postMessage(null);
      }));
  } else
    je = function () {
      m(xe, 0);
    };
  function _e(O, B) {
    R = m(function () {
      O(e.unstable_now());
    }, B);
  }
  ((e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (O) {
      O.callback = null;
    }),
    (e.unstable_forceFrameRate = function (O) {
      0 > O || 125 < O
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (_ = 0 < O ? Math.floor(1e3 / O) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return p;
    }),
    (e.unstable_next = function (O) {
      switch (p) {
        case 1:
        case 2:
        case 3:
          var B = 3;
          break;
        default:
          B = p;
      }
      var w = p;
      p = B;
      try {
        return O();
      } finally {
        p = w;
      }
    }),
    (e.unstable_requestPaint = function () {
      x = !0;
    }),
    (e.unstable_runWithPriority = function (O, B) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var w = p;
      p = O;
      try {
        return B();
      } finally {
        p = w;
      }
    }),
    (e.unstable_scheduleCallback = function (O, B, w) {
      var le = e.unstable_now();
      switch (
        (typeof w == "object" && w !== null
          ? ((w = w.delay), (w = typeof w == "number" && 0 < w ? le + w : le))
          : (w = le),
        O)
      ) {
        case 1:
          var fe = -1;
          break;
        case 2:
          fe = 250;
          break;
        case 5:
          fe = 1073741823;
          break;
        case 4:
          fe = 1e4;
          break;
        default:
          fe = 5e3;
      }
      return (
        (fe = w + fe),
        (O = {
          id: o++,
          callback: B,
          priorityLevel: O,
          startTime: w,
          expirationTime: fe,
          sortIndex: -1,
        }),
        w > le
          ? ((O.sortIndex = w),
            t(r, O),
            l(c) === null &&
              O === l(r) &&
              (b ? (h(R), (R = -1)) : (b = !0), _e(A, w - le)))
          : ((O.sortIndex = fe),
            t(c, O),
            y || g || ((y = !0), j || ((j = !0), je()))),
        O
      );
    }),
    (e.unstable_shouldYield = M),
    (e.unstable_wrapCallback = function (O) {
      var B = p;
      return function () {
        var w = p;
        p = B;
        try {
          return O.apply(this, arguments);
        } finally {
          p = w;
        }
      };
    }));
})(Sd);
bd.exports = Sd;
var vy = bd.exports,
  xd = { exports: {} },
  De = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var by = E;
function Ed(e) {
  var t = "https://react.dev/errors/" + e;
  if (1 < arguments.length) {
    t += "?args[]=" + encodeURIComponent(arguments[1]);
    for (var l = 2; l < arguments.length; l++)
      t += "&args[]=" + encodeURIComponent(arguments[l]);
  }
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
function Pt() {}
var Ce = {
    d: {
      f: Pt,
      r: function () {
        throw Error(Ed(522));
      },
      D: Pt,
      C: Pt,
      L: Pt,
      m: Pt,
      X: Pt,
      S: Pt,
      M: Pt,
    },
    p: 0,
    findDOMNode: null,
  },
  Sy = Symbol.for("react.portal");
function xy(e, t, l) {
  var a = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: Sy,
    key: a == null ? null : "" + a,
    children: e,
    containerInfo: t,
    implementation: l,
  };
}
var on = by.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
function Ri(e, t) {
  if (e === "font") return "";
  if (typeof t == "string") return t === "use-credentials" ? t : "";
}
De.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Ce;
De.createPortal = function (e, t) {
  var l = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
    throw Error(Ed(299));
  return xy(e, t, null, l);
};
De.flushSync = function (e) {
  var t = on.T,
    l = Ce.p;
  try {
    if (((on.T = null), (Ce.p = 2), e)) return e();
  } finally {
    ((on.T = t), (Ce.p = l), Ce.d.f());
  }
};
De.preconnect = function (e, t) {
  typeof e == "string" &&
    (t
      ? ((t = t.crossOrigin),
        (t =
          typeof t == "string" ? (t === "use-credentials" ? t : "") : void 0))
      : (t = null),
    Ce.d.C(e, t));
};
De.prefetchDNS = function (e) {
  typeof e == "string" && Ce.d.D(e);
};
De.preinit = function (e, t) {
  if (typeof e == "string" && t && typeof t.as == "string") {
    var l = t.as,
      a = Ri(l, t.crossOrigin),
      n = typeof t.integrity == "string" ? t.integrity : void 0,
      u = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
    l === "style"
      ? Ce.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
          crossOrigin: a,
          integrity: n,
          fetchPriority: u,
        })
      : l === "script" &&
        Ce.d.X(e, {
          crossOrigin: a,
          integrity: n,
          fetchPriority: u,
          nonce: typeof t.nonce == "string" ? t.nonce : void 0,
        });
  }
};
De.preinitModule = function (e, t) {
  if (typeof e == "string")
    if (typeof t == "object" && t !== null) {
      if (t.as == null || t.as === "script") {
        var l = Ri(t.as, t.crossOrigin);
        Ce.d.M(e, {
          crossOrigin: l,
          integrity: typeof t.integrity == "string" ? t.integrity : void 0,
          nonce: typeof t.nonce == "string" ? t.nonce : void 0,
        });
      }
    } else t == null && Ce.d.M(e);
};
De.preload = function (e, t) {
  if (
    typeof e == "string" &&
    typeof t == "object" &&
    t !== null &&
    typeof t.as == "string"
  ) {
    var l = t.as,
      a = Ri(l, t.crossOrigin);
    Ce.d.L(e, l, {
      crossOrigin: a,
      integrity: typeof t.integrity == "string" ? t.integrity : void 0,
      nonce: typeof t.nonce == "string" ? t.nonce : void 0,
      type: typeof t.type == "string" ? t.type : void 0,
      fetchPriority:
        typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
      referrerPolicy:
        typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
      imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
      imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
      media: typeof t.media == "string" ? t.media : void 0,
    });
  }
};
De.preloadModule = function (e, t) {
  if (typeof e == "string")
    if (t) {
      var l = Ri(t.as, t.crossOrigin);
      Ce.d.m(e, {
        as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
        crossOrigin: l,
        integrity: typeof t.integrity == "string" ? t.integrity : void 0,
      });
    } else Ce.d.m(e);
};
De.requestFormReset = function (e) {
  Ce.d.r(e);
};
De.unstable_batchedUpdates = function (e, t) {
  return e(t);
};
De.useFormState = function (e, t, l) {
  return on.H.useFormState(e, t, l);
};
De.useFormStatus = function () {
  return on.H.useHostTransitionStatus();
};
De.version = "19.2.4";
function Td() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Td);
    } catch (e) {
      console.error(e);
    }
}
(Td(), (xd.exports = De));
var Ey = xd.exports;
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ge = vy,
  Nd = E,
  Ty = Ey;
function N(e) {
  var t = "https://react.dev/errors/" + e;
  if (1 < arguments.length) {
    t += "?args[]=" + encodeURIComponent(arguments[1]);
    for (var l = 2; l < arguments.length; l++)
      t += "&args[]=" + encodeURIComponent(arguments[l]);
  }
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
function Ad(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function Yn(e) {
  var t = e,
    l = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do ((t = e), t.flags & 4098 && (l = t.return), (e = t.return));
    while (e);
  }
  return t.tag === 3 ? l : null;
}
function Rd(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function Od(e) {
  if (e.tag === 31) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function fo(e) {
  if (Yn(e) !== e) throw Error(N(188));
}
function Ny(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = Yn(e)), t === null)) throw Error(N(188));
    return t !== e ? null : e;
  }
  for (var l = e, a = t; ; ) {
    var n = l.return;
    if (n === null) break;
    var u = n.alternate;
    if (u === null) {
      if (((a = n.return), a !== null)) {
        l = a;
        continue;
      }
      break;
    }
    if (n.child === u.child) {
      for (u = n.child; u; ) {
        if (u === l) return (fo(n), e);
        if (u === a) return (fo(n), t);
        u = u.sibling;
      }
      throw Error(N(188));
    }
    if (l.return !== a.return) ((l = n), (a = u));
    else {
      for (var i = !1, s = n.child; s; ) {
        if (s === l) {
          ((i = !0), (l = n), (a = u));
          break;
        }
        if (s === a) {
          ((i = !0), (a = n), (l = u));
          break;
        }
        s = s.sibling;
      }
      if (!i) {
        for (s = u.child; s; ) {
          if (s === l) {
            ((i = !0), (l = u), (a = n));
            break;
          }
          if (s === a) {
            ((i = !0), (a = u), (l = n));
            break;
          }
          s = s.sibling;
        }
        if (!i) throw Error(N(189));
      }
    }
    if (l.alternate !== a) throw Error(N(190));
  }
  if (l.tag !== 3) throw Error(N(188));
  return l.stateNode.current === l ? e : t;
}
function jd(e) {
  var t = e.tag;
  if (t === 5 || t === 26 || t === 27 || t === 6) return e;
  for (e = e.child; e !== null; ) {
    if (((t = jd(e)), t !== null)) return t;
    e = e.sibling;
  }
  return null;
}
var te = Object.assign,
  Ay = Symbol.for("react.element"),
  ru = Symbol.for("react.transitional.element"),
  nn = Symbol.for("react.portal"),
  ua = Symbol.for("react.fragment"),
  _d = Symbol.for("react.strict_mode"),
  Zs = Symbol.for("react.profiler"),
  zd = Symbol.for("react.consumer"),
  Lt = Symbol.for("react.context"),
  Pc = Symbol.for("react.forward_ref"),
  Ks = Symbol.for("react.suspense"),
  Js = Symbol.for("react.suspense_list"),
  Ic = Symbol.for("react.memo"),
  It = Symbol.for("react.lazy"),
  ks = Symbol.for("react.activity"),
  Ry = Symbol.for("react.memo_cache_sentinel"),
  mo = Symbol.iterator;
function Fa(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (mo && e[mo]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var Oy = Symbol.for("react.client.reference");
function Fs(e) {
  if (e == null) return null;
  if (typeof e == "function")
    return e.$$typeof === Oy ? null : e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case ua:
      return "Fragment";
    case Zs:
      return "Profiler";
    case _d:
      return "StrictMode";
    case Ks:
      return "Suspense";
    case Js:
      return "SuspenseList";
    case ks:
      return "Activity";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case nn:
        return "Portal";
      case Lt:
        return e.displayName || "Context";
      case zd:
        return (e._context.displayName || "Context") + ".Consumer";
      case Pc:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case Ic:
        return (
          (t = e.displayName || null),
          t !== null ? t : Fs(e.type) || "Memo"
        );
      case It:
        ((t = e._payload), (e = e._init));
        try {
          return Fs(e(t));
        } catch {}
    }
  return null;
}
var un = Array.isArray,
  D = Nd.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
  Q = Ty.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
  Bl = { pending: !1, data: null, method: null, action: null },
  $s = [],
  ia = -1;
function Ot(e) {
  return { current: e };
}
function Se(e) {
  0 > ia || ((e.current = $s[ia]), ($s[ia] = null), ia--);
}
function $(e, t) {
  (ia++, ($s[ia] = e.current), (e.current = t));
}
var At = Ot(null),
  Nn = Ot(null),
  fl = Ot(null),
  Ju = Ot(null);
function ku(e, t) {
  switch (($(fl, t), $(Nn, e), $(At, null), t.nodeType)) {
    case 9:
    case 11:
      e = (e = t.documentElement) && (e = e.namespaceURI) ? Sf(e) : 0;
      break;
    default:
      if (((e = t.tagName), (t = t.namespaceURI)))
        ((t = Sf(t)), (e = $h(t, e)));
      else
        switch (e) {
          case "svg":
            e = 1;
            break;
          case "math":
            e = 2;
            break;
          default:
            e = 0;
        }
  }
  (Se(At), $(At, e));
}
function Na() {
  (Se(At), Se(Nn), Se(fl));
}
function Ws(e) {
  e.memoizedState !== null && $(Ju, e);
  var t = At.current,
    l = $h(t, e.type);
  t !== l && ($(Nn, e), $(At, l));
}
function Fu(e) {
  (Nn.current === e && (Se(At), Se(Nn)),
    Ju.current === e && (Se(Ju), (Mn._currentValue = Bl)));
}
var ts, ho;
function Dl(e) {
  if (ts === void 0)
    try {
      throw Error();
    } catch (l) {
      var t = l.stack.trim().match(/\n( *(at )?)/);
      ((ts = (t && t[1]) || ""),
        (ho =
          -1 <
          l.stack.indexOf(`
    at`)
            ? " (<anonymous>)"
            : -1 < l.stack.indexOf("@")
              ? "@unknown:0:0"
              : ""));
    }
  return (
    `
` +
    ts +
    e +
    ho
  );
}
var ls = !1;
function as(e, t) {
  if (!e || ls) return "";
  ls = !0;
  var l = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    var a = {
      DetermineComponentFrameRoot: function () {
        try {
          if (t) {
            var d = function () {
              throw Error();
            };
            if (
              (Object.defineProperty(d.prototype, "props", {
                set: function () {
                  throw Error();
                },
              }),
              typeof Reflect == "object" && Reflect.construct)
            ) {
              try {
                Reflect.construct(d, []);
              } catch (g) {
                var p = g;
              }
              Reflect.construct(e, [], d);
            } else {
              try {
                d.call();
              } catch (g) {
                p = g;
              }
              e.call(d.prototype);
            }
          } else {
            try {
              throw Error();
            } catch (g) {
              p = g;
            }
            (d = e()) &&
              typeof d.catch == "function" &&
              d.catch(function () {});
          }
        } catch (g) {
          if (g && p && typeof g.stack == "string") return [g.stack, p.stack];
        }
        return [null, null];
      },
    };
    a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
    var n = Object.getOwnPropertyDescriptor(
      a.DetermineComponentFrameRoot,
      "name",
    );
    n &&
      n.configurable &&
      Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
        value: "DetermineComponentFrameRoot",
      });
    var u = a.DetermineComponentFrameRoot(),
      i = u[0],
      s = u[1];
    if (i && s) {
      var c = i.split(`
`),
        r = s.split(`
`);
      for (
        n = a = 0;
        a < c.length && !c[a].includes("DetermineComponentFrameRoot");
      )
        a++;
      for (; n < r.length && !r[n].includes("DetermineComponentFrameRoot"); )
        n++;
      if (a === c.length || n === r.length)
        for (
          a = c.length - 1, n = r.length - 1;
          1 <= a && 0 <= n && c[a] !== r[n];
        )
          n--;
      for (; 1 <= a && 0 <= n; a--, n--)
        if (c[a] !== r[n]) {
          if (a !== 1 || n !== 1)
            do
              if ((a--, n--, 0 > n || c[a] !== r[n])) {
                var o =
                  `
` + c[a].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    o.includes("<anonymous>") &&
                    (o = o.replace("<anonymous>", e.displayName)),
                  o
                );
              }
            while (1 <= a && 0 <= n);
          break;
        }
    }
  } finally {
    ((ls = !1), (Error.prepareStackTrace = l));
  }
  return (l = e ? e.displayName || e.name : "") ? Dl(l) : "";
}
function jy(e, t) {
  switch (e.tag) {
    case 26:
    case 27:
    case 5:
      return Dl(e.type);
    case 16:
      return Dl("Lazy");
    case 13:
      return e.child !== t && t !== null
        ? Dl("Suspense Fallback")
        : Dl("Suspense");
    case 19:
      return Dl("SuspenseList");
    case 0:
    case 15:
      return as(e.type, !1);
    case 11:
      return as(e.type.render, !1);
    case 1:
      return as(e.type, !0);
    case 31:
      return Dl("Activity");
    default:
      return "";
  }
}
function po(e) {
  try {
    var t = "",
      l = null;
    do ((t += jy(e, l)), (l = e), (e = e.return));
    while (e);
    return t;
  } catch (a) {
    return (
      `
Error generating stack: ` +
      a.message +
      `
` +
      a.stack
    );
  }
}
var Ps = Object.prototype.hasOwnProperty,
  er = ge.unstable_scheduleCallback,
  ns = ge.unstable_cancelCallback,
  _y = ge.unstable_shouldYield,
  zy = ge.unstable_requestPaint,
  Je = ge.unstable_now,
  Cy = ge.unstable_getCurrentPriorityLevel,
  Cd = ge.unstable_ImmediatePriority,
  Dd = ge.unstable_UserBlockingPriority,
  $u = ge.unstable_NormalPriority,
  Dy = ge.unstable_LowPriority,
  wd = ge.unstable_IdlePriority,
  wy = ge.log,
  Uy = ge.unstable_setDisableYieldValue,
  Gn = null,
  ke = null;
function ul(e) {
  if (
    (typeof wy == "function" && Uy(e),
    ke && typeof ke.setStrictMode == "function")
  )
    try {
      ke.setStrictMode(Gn, e);
    } catch {}
}
var Fe = Math.clz32 ? Math.clz32 : By,
  My = Math.log,
  Hy = Math.LN2;
function By(e) {
  return ((e >>>= 0), e === 0 ? 32 : (31 - ((My(e) / Hy) | 0)) | 0);
}
var ou = 256,
  fu = 262144,
  du = 4194304;
function wl(e) {
  var t = e & 42;
  if (t !== 0) return t;
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
      return 64;
    case 128:
      return 128;
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
      return e & 261888;
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 3932160;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
      return e & 62914560;
    case 67108864:
      return 67108864;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 0;
    default:
      return e;
  }
}
function Oi(e, t, l) {
  var a = e.pendingLanes;
  if (a === 0) return 0;
  var n = 0,
    u = e.suspendedLanes,
    i = e.pingedLanes;
  e = e.warmLanes;
  var s = a & 134217727;
  return (
    s !== 0
      ? ((a = s & ~u),
        a !== 0
          ? (n = wl(a))
          : ((i &= s),
            i !== 0
              ? (n = wl(i))
              : l || ((l = s & ~e), l !== 0 && (n = wl(l)))))
      : ((s = a & ~u),
        s !== 0
          ? (n = wl(s))
          : i !== 0
            ? (n = wl(i))
            : l || ((l = a & ~e), l !== 0 && (n = wl(l)))),
    n === 0
      ? 0
      : t !== 0 &&
          t !== n &&
          !(t & u) &&
          ((u = n & -n),
          (l = t & -t),
          u >= l || (u === 32 && (l & 4194048) !== 0))
        ? t
        : n
  );
}
function Xn(e, t) {
  return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
}
function Ly(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
    case 8:
    case 64:
      return t + 250;
    case 16:
    case 32:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
      return -1;
    case 67108864:
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function Ud() {
  var e = du;
  return ((du <<= 1), !(du & 62914560) && (du = 4194304), e);
}
function us(e) {
  for (var t = [], l = 0; 31 > l; l++) t.push(e);
  return t;
}
function Qn(e, t) {
  ((e.pendingLanes |= t),
    t !== 268435456 &&
      ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
}
function qy(e, t, l, a, n, u) {
  var i = e.pendingLanes;
  ((e.pendingLanes = l),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.warmLanes = 0),
    (e.expiredLanes &= l),
    (e.entangledLanes &= l),
    (e.errorRecoveryDisabledLanes &= l),
    (e.shellSuspendCounter = 0));
  var s = e.entanglements,
    c = e.expirationTimes,
    r = e.hiddenUpdates;
  for (l = i & ~l; 0 < l; ) {
    var o = 31 - Fe(l),
      d = 1 << o;
    ((s[o] = 0), (c[o] = -1));
    var p = r[o];
    if (p !== null)
      for (r[o] = null, o = 0; o < p.length; o++) {
        var g = p[o];
        g !== null && (g.lane &= -536870913);
      }
    l &= ~d;
  }
  (a !== 0 && Md(e, a, 0),
    u !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(i & ~t)));
}
function Md(e, t, l) {
  ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
  var a = 31 - Fe(t);
  ((e.entangledLanes |= t),
    (e.entanglements[a] = e.entanglements[a] | 1073741824 | (l & 261930)));
}
function Hd(e, t) {
  var l = (e.entangledLanes |= t);
  for (e = e.entanglements; l; ) {
    var a = 31 - Fe(l),
      n = 1 << a;
    ((n & t) | (e[a] & t) && (e[a] |= t), (l &= ~n));
  }
}
function Bd(e, t) {
  var l = t & -t;
  return ((l = l & 42 ? 1 : tr(l)), l & (e.suspendedLanes | t) ? 0 : l);
}
function tr(e) {
  switch (e) {
    case 2:
      e = 1;
      break;
    case 8:
      e = 4;
      break;
    case 32:
      e = 16;
      break;
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
      e = 128;
      break;
    case 268435456:
      e = 134217728;
      break;
    default:
      e = 0;
  }
  return e;
}
function lr(e) {
  return (
    (e &= -e),
    2 < e ? (8 < e ? (e & 134217727 ? 32 : 268435456) : 8) : 2
  );
}
function Ld() {
  var e = Q.p;
  return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : sp(e.type));
}
function yo(e, t) {
  var l = Q.p;
  try {
    return ((Q.p = e), t());
  } finally {
    Q.p = l;
  }
}
var Al = Math.random().toString(36).slice(2),
  Te = "__reactFiber$" + Al,
  Ye = "__reactProps$" + Al,
  Ba = "__reactContainer$" + Al,
  Is = "__reactEvents$" + Al,
  Yy = "__reactListeners$" + Al,
  Gy = "__reactHandles$" + Al,
  go = "__reactResources$" + Al,
  Vn = "__reactMarker$" + Al;
function ar(e) {
  (delete e[Te], delete e[Ye], delete e[Is], delete e[Yy], delete e[Gy]);
}
function sa(e) {
  var t = e[Te];
  if (t) return t;
  for (var l = e.parentNode; l; ) {
    if ((t = l[Ba] || l[Te])) {
      if (
        ((l = t.alternate),
        t.child !== null || (l !== null && l.child !== null))
      )
        for (e = Af(e); e !== null; ) {
          if ((l = e[Te])) return l;
          e = Af(e);
        }
      return t;
    }
    ((e = l), (l = e.parentNode));
  }
  return null;
}
function La(e) {
  if ((e = e[Te] || e[Ba])) {
    var t = e.tag;
    if (
      t === 5 ||
      t === 6 ||
      t === 13 ||
      t === 31 ||
      t === 26 ||
      t === 27 ||
      t === 3
    )
      return e;
  }
  return null;
}
function sn(e) {
  var t = e.tag;
  if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
  throw Error(N(33));
}
function ga(e) {
  var t = e[go];
  return (
    t ||
      (t = e[go] = { hoistableStyles: new Map(), hoistableScripts: new Map() }),
    t
  );
}
function be(e) {
  e[Vn] = !0;
}
var qd = new Set(),
  Yd = {};
function Fl(e, t) {
  (Aa(e, t), Aa(e + "Capture", t));
}
function Aa(e, t) {
  for (Yd[e] = t, e = 0; e < t.length; e++) qd.add(t[e]);
}
var Xy = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
  ),
  vo = {},
  bo = {};
function Qy(e) {
  return Ps.call(bo, e)
    ? !0
    : Ps.call(vo, e)
      ? !1
      : Xy.test(e)
        ? (bo[e] = !0)
        : ((vo[e] = !0), !1);
}
function Ou(e, t, l) {
  if (Qy(t))
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
          e.removeAttribute(t);
          return;
        case "boolean":
          var a = t.toLowerCase().slice(0, 5);
          if (a !== "data-" && a !== "aria-") {
            e.removeAttribute(t);
            return;
          }
      }
      e.setAttribute(t, "" + l);
    }
}
function mu(e, t, l) {
  if (l === null) e.removeAttribute(t);
  else {
    switch (typeof l) {
      case "undefined":
      case "function":
      case "symbol":
      case "boolean":
        e.removeAttribute(t);
        return;
    }
    e.setAttribute(t, "" + l);
  }
}
function Ct(e, t, l, a) {
  if (a === null) e.removeAttribute(l);
  else {
    switch (typeof a) {
      case "undefined":
      case "function":
      case "symbol":
      case "boolean":
        e.removeAttribute(l);
        return;
    }
    e.setAttributeNS(t, l, "" + a);
  }
}
function nt(e) {
  switch (typeof e) {
    case "bigint":
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function Gd(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function Vy(e, t, l) {
  var a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
  if (
    !e.hasOwnProperty(t) &&
    typeof a < "u" &&
    typeof a.get == "function" &&
    typeof a.set == "function"
  ) {
    var n = a.get,
      u = a.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return n.call(this);
        },
        set: function (i) {
          ((l = "" + i), u.call(this, i));
        },
      }),
      Object.defineProperty(e, t, { enumerable: a.enumerable }),
      {
        getValue: function () {
          return l;
        },
        setValue: function (i) {
          l = "" + i;
        },
        stopTracking: function () {
          ((e._valueTracker = null), delete e[t]);
        },
      }
    );
  }
}
function ec(e) {
  if (!e._valueTracker) {
    var t = Gd(e) ? "checked" : "value";
    e._valueTracker = Vy(e, t, "" + e[t]);
  }
}
function Xd(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var l = t.getValue(),
    a = "";
  return (
    e && (a = Gd(e) ? (e.checked ? "true" : "false") : e.value),
    (e = a),
    e !== l ? (t.setValue(e), !0) : !1
  );
}
function Wu(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
var Zy = /[\n"\\]/g;
function st(e) {
  return e.replace(Zy, function (t) {
    return "\\" + t.charCodeAt(0).toString(16) + " ";
  });
}
function tc(e, t, l, a, n, u, i, s) {
  ((e.name = ""),
    i != null &&
    typeof i != "function" &&
    typeof i != "symbol" &&
    typeof i != "boolean"
      ? (e.type = i)
      : e.removeAttribute("type"),
    t != null
      ? i === "number"
        ? ((t === 0 && e.value === "") || e.value != t) &&
          (e.value = "" + nt(t))
        : e.value !== "" + nt(t) && (e.value = "" + nt(t))
      : (i !== "submit" && i !== "reset") || e.removeAttribute("value"),
    t != null
      ? lc(e, i, nt(t))
      : l != null
        ? lc(e, i, nt(l))
        : a != null && e.removeAttribute("value"),
    n == null && u != null && (e.defaultChecked = !!u),
    n != null &&
      (e.checked = n && typeof n != "function" && typeof n != "symbol"),
    s != null &&
    typeof s != "function" &&
    typeof s != "symbol" &&
    typeof s != "boolean"
      ? (e.name = "" + nt(s))
      : e.removeAttribute("name"));
}
function Qd(e, t, l, a, n, u, i, s) {
  if (
    (u != null &&
      typeof u != "function" &&
      typeof u != "symbol" &&
      typeof u != "boolean" &&
      (e.type = u),
    t != null || l != null)
  ) {
    if (!((u !== "submit" && u !== "reset") || t != null)) {
      ec(e);
      return;
    }
    ((l = l != null ? "" + nt(l) : ""),
      (t = t != null ? "" + nt(t) : l),
      s || t === e.value || (e.value = t),
      (e.defaultValue = t));
  }
  ((a = a ?? n),
    (a = typeof a != "function" && typeof a != "symbol" && !!a),
    (e.checked = s ? e.checked : !!a),
    (e.defaultChecked = !!a),
    i != null &&
      typeof i != "function" &&
      typeof i != "symbol" &&
      typeof i != "boolean" &&
      (e.name = i),
    ec(e));
}
function lc(e, t, l) {
  (t === "number" && Wu(e.ownerDocument) === e) ||
    e.defaultValue === "" + l ||
    (e.defaultValue = "" + l);
}
function va(e, t, l, a) {
  if (((e = e.options), t)) {
    t = {};
    for (var n = 0; n < l.length; n++) t["$" + l[n]] = !0;
    for (l = 0; l < e.length; l++)
      ((n = t.hasOwnProperty("$" + e[l].value)),
        e[l].selected !== n && (e[l].selected = n),
        n && a && (e[l].defaultSelected = !0));
  } else {
    for (l = "" + nt(l), t = null, n = 0; n < e.length; n++) {
      if (e[n].value === l) {
        ((e[n].selected = !0), a && (e[n].defaultSelected = !0));
        return;
      }
      t !== null || e[n].disabled || (t = e[n]);
    }
    t !== null && (t.selected = !0);
  }
}
function Vd(e, t, l) {
  if (
    t != null &&
    ((t = "" + nt(t)), t !== e.value && (e.value = t), l == null)
  ) {
    e.defaultValue !== t && (e.defaultValue = t);
    return;
  }
  e.defaultValue = l != null ? "" + nt(l) : "";
}
function Zd(e, t, l, a) {
  if (t == null) {
    if (a != null) {
      if (l != null) throw Error(N(92));
      if (un(a)) {
        if (1 < a.length) throw Error(N(93));
        a = a[0];
      }
      l = a;
    }
    (l == null && (l = ""), (t = l));
  }
  ((l = nt(t)),
    (e.defaultValue = l),
    (a = e.textContent),
    a === l && a !== "" && a !== null && (e.value = a),
    ec(e));
}
function Ra(e, t) {
  if (t) {
    var l = e.firstChild;
    if (l && l === e.lastChild && l.nodeType === 3) {
      l.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Ky = new Set(
  "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
    " ",
  ),
);
function So(e, t, l) {
  var a = t.indexOf("--") === 0;
  l == null || typeof l == "boolean" || l === ""
    ? a
      ? e.setProperty(t, "")
      : t === "float"
        ? (e.cssFloat = "")
        : (e[t] = "")
    : a
      ? e.setProperty(t, l)
      : typeof l != "number" || l === 0 || Ky.has(t)
        ? t === "float"
          ? (e.cssFloat = l)
          : (e[t] = ("" + l).trim())
        : (e[t] = l + "px");
}
function Kd(e, t, l) {
  if (t != null && typeof t != "object") throw Error(N(62));
  if (((e = e.style), l != null)) {
    for (var a in l)
      !l.hasOwnProperty(a) ||
        (t != null && t.hasOwnProperty(a)) ||
        (a.indexOf("--") === 0
          ? e.setProperty(a, "")
          : a === "float"
            ? (e.cssFloat = "")
            : (e[a] = ""));
    for (var n in t)
      ((a = t[n]), t.hasOwnProperty(n) && l[n] !== a && So(e, n, a));
  } else for (var u in t) t.hasOwnProperty(u) && So(e, u, t[u]);
}
function nr(e) {
  if (e.indexOf("-") === -1) return !1;
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Jy = new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"],
  ]),
  ky =
    /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
function ju(e) {
  return ky.test("" + e)
    ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
    : e;
}
function qt() {}
var ac = null;
function ur(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var ca = null,
  ba = null;
function xo(e) {
  var t = La(e);
  if (t && (e = t.stateNode)) {
    var l = e[Ye] || null;
    e: switch (((e = t.stateNode), t.type)) {
      case "input":
        if (
          (tc(
            e,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name,
          ),
          (t = l.name),
          l.type === "radio" && t != null)
        ) {
          for (l = e; l.parentNode; ) l = l.parentNode;
          for (
            l = l.querySelectorAll(
              'input[name="' + st("" + t) + '"][type="radio"]',
            ),
              t = 0;
            t < l.length;
            t++
          ) {
            var a = l[t];
            if (a !== e && a.form === e.form) {
              var n = a[Ye] || null;
              if (!n) throw Error(N(90));
              tc(
                a,
                n.value,
                n.defaultValue,
                n.defaultValue,
                n.checked,
                n.defaultChecked,
                n.type,
                n.name,
              );
            }
          }
          for (t = 0; t < l.length; t++)
            ((a = l[t]), a.form === e.form && Xd(a));
        }
        break e;
      case "textarea":
        Vd(e, l.value, l.defaultValue);
        break e;
      case "select":
        ((t = l.value), t != null && va(e, !!l.multiple, t, !1));
    }
  }
}
var is = !1;
function Jd(e, t, l) {
  if (is) return e(t, l);
  is = !0;
  try {
    var a = e(t);
    return a;
  } finally {
    if (
      ((is = !1),
      (ca !== null || ba !== null) &&
        (qi(), ca && ((t = ca), (e = ba), (ba = ca = null), xo(t), e)))
    )
      for (t = 0; t < e.length; t++) xo(e[t]);
  }
}
function An(e, t) {
  var l = e.stateNode;
  if (l === null) return null;
  var a = l[Ye] || null;
  if (a === null) return null;
  l = a[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      ((a = !a.disabled) ||
        ((e = e.type),
        (a = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !a));
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (l && typeof l != "function") throw Error(N(231, t, typeof l));
  return l;
}
var Zt = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  nc = !1;
if (Zt)
  try {
    var $a = {};
    (Object.defineProperty($a, "passive", {
      get: function () {
        nc = !0;
      },
    }),
      window.addEventListener("test", $a, $a),
      window.removeEventListener("test", $a, $a));
  } catch {
    nc = !1;
  }
var il = null,
  ir = null,
  _u = null;
function kd() {
  if (_u) return _u;
  var e,
    t = ir,
    l = t.length,
    a,
    n = "value" in il ? il.value : il.textContent,
    u = n.length;
  for (e = 0; e < l && t[e] === n[e]; e++);
  var i = l - e;
  for (a = 1; a <= i && t[l - a] === n[u - a]; a++);
  return (_u = n.slice(e, 1 < a ? 1 - a : void 0));
}
function zu(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function hu() {
  return !0;
}
function Eo() {
  return !1;
}
function Ge(e) {
  function t(l, a, n, u, i) {
    ((this._reactName = l),
      (this._targetInst = n),
      (this.type = a),
      (this.nativeEvent = u),
      (this.target = i),
      (this.currentTarget = null));
    for (var s in e)
      e.hasOwnProperty(s) && ((l = e[s]), (this[s] = l ? l(u) : u[s]));
    return (
      (this.isDefaultPrevented = (
        u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
      )
        ? hu
        : Eo),
      (this.isPropagationStopped = Eo),
      this
    );
  }
  return (
    te(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l &&
          (l.preventDefault
            ? l.preventDefault()
            : typeof l.returnValue != "unknown" && (l.returnValue = !1),
          (this.isDefaultPrevented = hu));
      },
      stopPropagation: function () {
        var l = this.nativeEvent;
        l &&
          (l.stopPropagation
            ? l.stopPropagation()
            : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
          (this.isPropagationStopped = hu));
      },
      persist: function () {},
      isPersistent: hu,
    }),
    t
  );
}
var $l = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  ji = Ge($l),
  Zn = te({}, $l, { view: 0, detail: 0 }),
  Fy = Ge(Zn),
  ss,
  cs,
  Wa,
  _i = te({}, Zn, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: sr,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== Wa &&
            (Wa && e.type === "mousemove"
              ? ((ss = e.screenX - Wa.screenX), (cs = e.screenY - Wa.screenY))
              : (cs = ss = 0),
            (Wa = e)),
          ss);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : cs;
    },
  }),
  To = Ge(_i),
  $y = te({}, _i, { dataTransfer: 0 }),
  Wy = Ge($y),
  Py = te({}, Zn, { relatedTarget: 0 }),
  rs = Ge(Py),
  Iy = te({}, $l, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  e0 = Ge(Iy),
  t0 = te({}, $l, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  l0 = Ge(t0),
  a0 = te({}, $l, { data: 0 }),
  No = Ge(a0),
  n0 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  u0 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  i0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function s0(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = i0[e]) ? !!t[e] : !1;
}
function sr() {
  return s0;
}
var c0 = te({}, Zn, {
    key: function (e) {
      if (e.key) {
        var t = n0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = zu(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
          ? u0[e.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: sr,
    charCode: function (e) {
      return e.type === "keypress" ? zu(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? zu(e)
        : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
    },
  }),
  r0 = Ge(c0),
  o0 = te({}, _i, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  Ao = Ge(o0),
  f0 = te({}, Zn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: sr,
  }),
  d0 = Ge(f0),
  m0 = te({}, $l, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  h0 = Ge(m0),
  p0 = te({}, _i, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
            ? -e.wheelDelta
            : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  y0 = Ge(p0),
  g0 = te({}, $l, { newState: 0, oldState: 0 }),
  v0 = Ge(g0),
  b0 = [9, 13, 27, 32],
  cr = Zt && "CompositionEvent" in window,
  fn = null;
Zt && "documentMode" in document && (fn = document.documentMode);
var S0 = Zt && "TextEvent" in window && !fn,
  Fd = Zt && (!cr || (fn && 8 < fn && 11 >= fn)),
  Ro = " ",
  Oo = !1;
function $d(e, t) {
  switch (e) {
    case "keyup":
      return b0.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Wd(e) {
  return ((e = e.detail), typeof e == "object" && "data" in e ? e.data : null);
}
var ra = !1;
function x0(e, t) {
  switch (e) {
    case "compositionend":
      return Wd(t);
    case "keypress":
      return t.which !== 32 ? null : ((Oo = !0), Ro);
    case "textInput":
      return ((e = t.data), e === Ro && Oo ? null : e);
    default:
      return null;
  }
}
function E0(e, t) {
  if (ra)
    return e === "compositionend" || (!cr && $d(e, t))
      ? ((e = kd()), (_u = ir = il = null), (ra = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return Fd && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var T0 = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function jo(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!T0[e.type] : t === "textarea";
}
function Pd(e, t, l, a) {
  (ca ? (ba ? ba.push(a) : (ba = [a])) : (ca = a),
    (t = pi(t, "onChange")),
    0 < t.length &&
      ((l = new ji("onChange", "change", null, l, a)),
      e.push({ event: l, listeners: t })));
}
var dn = null,
  Rn = null;
function N0(e) {
  Jh(e, 0);
}
function zi(e) {
  var t = sn(e);
  if (Xd(t)) return e;
}
function _o(e, t) {
  if (e === "change") return t;
}
var Id = !1;
if (Zt) {
  var os;
  if (Zt) {
    var fs = "oninput" in document;
    if (!fs) {
      var zo = document.createElement("div");
      (zo.setAttribute("oninput", "return;"),
        (fs = typeof zo.oninput == "function"));
    }
    os = fs;
  } else os = !1;
  Id = os && (!document.documentMode || 9 < document.documentMode);
}
function Co() {
  dn && (dn.detachEvent("onpropertychange", em), (Rn = dn = null));
}
function em(e) {
  if (e.propertyName === "value" && zi(Rn)) {
    var t = [];
    (Pd(t, Rn, e, ur(e)), Jd(N0, t));
  }
}
function A0(e, t, l) {
  e === "focusin"
    ? (Co(), (dn = t), (Rn = l), dn.attachEvent("onpropertychange", em))
    : e === "focusout" && Co();
}
function R0(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return zi(Rn);
}
function O0(e, t) {
  if (e === "click") return zi(t);
}
function j0(e, t) {
  if (e === "input" || e === "change") return zi(t);
}
function _0(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var We = typeof Object.is == "function" ? Object.is : _0;
function On(e, t) {
  if (We(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var l = Object.keys(e),
    a = Object.keys(t);
  if (l.length !== a.length) return !1;
  for (a = 0; a < l.length; a++) {
    var n = l[a];
    if (!Ps.call(t, n) || !We(e[n], t[n])) return !1;
  }
  return !0;
}
function Do(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function wo(e, t) {
  var l = Do(e);
  e = 0;
  for (var a; l; ) {
    if (l.nodeType === 3) {
      if (((a = e + l.textContent.length), e <= t && a >= t))
        return { node: l, offset: t - e };
      e = a;
    }
    e: {
      for (; l; ) {
        if (l.nextSibling) {
          l = l.nextSibling;
          break e;
        }
        l = l.parentNode;
      }
      l = void 0;
    }
    l = Do(l);
  }
}
function tm(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
          ? tm(e, t.parentNode)
          : "contains" in e
            ? e.contains(t)
            : e.compareDocumentPosition
              ? !!(e.compareDocumentPosition(t) & 16)
              : !1
    : !1;
}
function lm(e) {
  e =
    e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null
      ? e.ownerDocument.defaultView
      : window;
  for (var t = Wu(e.document); t instanceof e.HTMLIFrameElement; ) {
    try {
      var l = typeof t.contentWindow.location.href == "string";
    } catch {
      l = !1;
    }
    if (l) e = t.contentWindow;
    else break;
    t = Wu(e.document);
  }
  return t;
}
function rr(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
var z0 = Zt && "documentMode" in document && 11 >= document.documentMode,
  oa = null,
  uc = null,
  mn = null,
  ic = !1;
function Uo(e, t, l) {
  var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
  ic ||
    oa == null ||
    oa !== Wu(a) ||
    ((a = oa),
    "selectionStart" in a && rr(a)
      ? (a = { start: a.selectionStart, end: a.selectionEnd })
      : ((a = (
          (a.ownerDocument && a.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (a = {
          anchorNode: a.anchorNode,
          anchorOffset: a.anchorOffset,
          focusNode: a.focusNode,
          focusOffset: a.focusOffset,
        })),
    (mn && On(mn, a)) ||
      ((mn = a),
      (a = pi(uc, "onSelect")),
      0 < a.length &&
        ((t = new ji("onSelect", "select", null, t, l)),
        e.push({ event: t, listeners: a }),
        (t.target = oa))));
}
function Cl(e, t) {
  var l = {};
  return (
    (l[e.toLowerCase()] = t.toLowerCase()),
    (l["Webkit" + e] = "webkit" + t),
    (l["Moz" + e] = "moz" + t),
    l
  );
}
var fa = {
    animationend: Cl("Animation", "AnimationEnd"),
    animationiteration: Cl("Animation", "AnimationIteration"),
    animationstart: Cl("Animation", "AnimationStart"),
    transitionrun: Cl("Transition", "TransitionRun"),
    transitionstart: Cl("Transition", "TransitionStart"),
    transitioncancel: Cl("Transition", "TransitionCancel"),
    transitionend: Cl("Transition", "TransitionEnd"),
  },
  ds = {},
  am = {};
Zt &&
  ((am = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete fa.animationend.animation,
    delete fa.animationiteration.animation,
    delete fa.animationstart.animation),
  "TransitionEvent" in window || delete fa.transitionend.transition);
function Wl(e) {
  if (ds[e]) return ds[e];
  if (!fa[e]) return e;
  var t = fa[e],
    l;
  for (l in t) if (t.hasOwnProperty(l) && l in am) return (ds[e] = t[l]);
  return e;
}
var nm = Wl("animationend"),
  um = Wl("animationiteration"),
  im = Wl("animationstart"),
  C0 = Wl("transitionrun"),
  D0 = Wl("transitionstart"),
  w0 = Wl("transitioncancel"),
  sm = Wl("transitionend"),
  cm = new Map(),
  sc =
    "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " ",
    );
sc.push("scrollEnd");
function vt(e, t) {
  (cm.set(e, t), Fl(t, [e]));
}
var Pu =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var t = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof e == "object" &&
                e !== null &&
                typeof e.message == "string"
                  ? String(e.message)
                  : String(e),
              error: e,
            });
            if (!window.dispatchEvent(t)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", e);
            return;
          }
          console.error(e);
        },
  at = [],
  da = 0,
  or = 0;
function Ci() {
  for (var e = da, t = (or = da = 0); t < e; ) {
    var l = at[t];
    at[t++] = null;
    var a = at[t];
    at[t++] = null;
    var n = at[t];
    at[t++] = null;
    var u = at[t];
    if (((at[t++] = null), a !== null && n !== null)) {
      var i = a.pending;
      (i === null ? (n.next = n) : ((n.next = i.next), (i.next = n)),
        (a.pending = n));
    }
    u !== 0 && rm(l, n, u);
  }
}
function Di(e, t, l, a) {
  ((at[da++] = e),
    (at[da++] = t),
    (at[da++] = l),
    (at[da++] = a),
    (or |= a),
    (e.lanes |= a),
    (e = e.alternate),
    e !== null && (e.lanes |= a));
}
function fr(e, t, l, a) {
  return (Di(e, t, l, a), Iu(e));
}
function Pl(e, t) {
  return (Di(e, null, null, t), Iu(e));
}
function rm(e, t, l) {
  e.lanes |= l;
  var a = e.alternate;
  a !== null && (a.lanes |= l);
  for (var n = !1, u = e.return; u !== null; )
    ((u.childLanes |= l),
      (a = u.alternate),
      a !== null && (a.childLanes |= l),
      u.tag === 22 &&
        ((e = u.stateNode), e === null || e._visibility & 1 || (n = !0)),
      (e = u),
      (u = u.return));
  return e.tag === 3
    ? ((u = e.stateNode),
      n &&
        t !== null &&
        ((n = 31 - Fe(l)),
        (e = u.hiddenUpdates),
        (a = e[n]),
        a === null ? (e[n] = [t]) : a.push(t),
        (t.lane = l | 536870912)),
      u)
    : null;
}
function Iu(e) {
  if (50 < En) throw ((En = 0), (jc = null), Error(N(185)));
  for (var t = e.return; t !== null; ) ((e = t), (t = e.return));
  return e.tag === 3 ? e.stateNode : null;
}
var ma = {};
function U0(e, t, l, a) {
  ((this.tag = e),
    (this.key = l),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.refCleanup = this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = a),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function Ze(e, t, l, a) {
  return new U0(e, t, l, a);
}
function dr(e) {
  return ((e = e.prototype), !(!e || !e.isReactComponent));
}
function Gt(e, t) {
  var l = e.alternate;
  return (
    l === null
      ? ((l = Ze(e.tag, t, e.key, e.mode)),
        (l.elementType = e.elementType),
        (l.type = e.type),
        (l.stateNode = e.stateNode),
        (l.alternate = e),
        (e.alternate = l))
      : ((l.pendingProps = t),
        (l.type = e.type),
        (l.flags = 0),
        (l.subtreeFlags = 0),
        (l.deletions = null)),
    (l.flags = e.flags & 65011712),
    (l.childLanes = e.childLanes),
    (l.lanes = e.lanes),
    (l.child = e.child),
    (l.memoizedProps = e.memoizedProps),
    (l.memoizedState = e.memoizedState),
    (l.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (l.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (l.sibling = e.sibling),
    (l.index = e.index),
    (l.ref = e.ref),
    (l.refCleanup = e.refCleanup),
    l
  );
}
function om(e, t) {
  e.flags &= 65011714;
  var l = e.alternate;
  return (
    l === null
      ? ((e.childLanes = 0),
        (e.lanes = t),
        (e.child = null),
        (e.subtreeFlags = 0),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.updateQueue = null),
        (e.dependencies = null),
        (e.stateNode = null))
      : ((e.childLanes = l.childLanes),
        (e.lanes = l.lanes),
        (e.child = l.child),
        (e.subtreeFlags = 0),
        (e.deletions = null),
        (e.memoizedProps = l.memoizedProps),
        (e.memoizedState = l.memoizedState),
        (e.updateQueue = l.updateQueue),
        (e.type = l.type),
        (t = l.dependencies),
        (e.dependencies =
          t === null
            ? null
            : { lanes: t.lanes, firstContext: t.firstContext })),
    e
  );
}
function Cu(e, t, l, a, n, u) {
  var i = 0;
  if (((a = e), typeof e == "function")) dr(e) && (i = 1);
  else if (typeof e == "string")
    i = qg(e, l, At.current)
      ? 26
      : e === "html" || e === "head" || e === "body"
        ? 27
        : 5;
  else
    e: switch (e) {
      case ks:
        return ((e = Ze(31, l, t, n)), (e.elementType = ks), (e.lanes = u), e);
      case ua:
        return Ll(l.children, n, u, t);
      case _d:
        ((i = 8), (n |= 24));
        break;
      case Zs:
        return (
          (e = Ze(12, l, t, n | 2)),
          (e.elementType = Zs),
          (e.lanes = u),
          e
        );
      case Ks:
        return ((e = Ze(13, l, t, n)), (e.elementType = Ks), (e.lanes = u), e);
      case Js:
        return ((e = Ze(19, l, t, n)), (e.elementType = Js), (e.lanes = u), e);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case Lt:
              i = 10;
              break e;
            case zd:
              i = 9;
              break e;
            case Pc:
              i = 11;
              break e;
            case Ic:
              i = 14;
              break e;
            case It:
              ((i = 16), (a = null));
              break e;
          }
        ((i = 29),
          (l = Error(N(130, e === null ? "null" : typeof e, ""))),
          (a = null));
    }
  return (
    (t = Ze(i, l, t, n)),
    (t.elementType = e),
    (t.type = a),
    (t.lanes = u),
    t
  );
}
function Ll(e, t, l, a) {
  return ((e = Ze(7, e, a, t)), (e.lanes = l), e);
}
function ms(e, t, l) {
  return ((e = Ze(6, e, null, t)), (e.lanes = l), e);
}
function fm(e) {
  var t = Ze(18, null, null, 0);
  return ((t.stateNode = e), t);
}
function hs(e, t, l) {
  return (
    (t = Ze(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = l),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
var Mo = new WeakMap();
function ct(e, t) {
  if (typeof e == "object" && e !== null) {
    var l = Mo.get(e);
    return l !== void 0
      ? l
      : ((t = { value: e, source: t, stack: po(t) }), Mo.set(e, t), t);
  }
  return { value: e, source: t, stack: po(t) };
}
var ha = [],
  pa = 0,
  ei = null,
  jn = 0,
  ut = [],
  it = 0,
  xl = null,
  Et = 1,
  Tt = "";
function Ht(e, t) {
  ((ha[pa++] = jn), (ha[pa++] = ei), (ei = e), (jn = t));
}
function dm(e, t, l) {
  ((ut[it++] = Et), (ut[it++] = Tt), (ut[it++] = xl), (xl = e));
  var a = Et;
  e = Tt;
  var n = 32 - Fe(a) - 1;
  ((a &= ~(1 << n)), (l += 1));
  var u = 32 - Fe(t) + n;
  if (30 < u) {
    var i = n - (n % 5);
    ((u = (a & ((1 << i) - 1)).toString(32)),
      (a >>= i),
      (n -= i),
      (Et = (1 << (32 - Fe(t) + n)) | (l << n) | a),
      (Tt = u + e));
  } else ((Et = (1 << u) | (l << n) | a), (Tt = e));
}
function mr(e) {
  e.return !== null && (Ht(e, 1), dm(e, 1, 0));
}
function hr(e) {
  for (; e === ei; )
    ((ei = ha[--pa]), (ha[pa] = null), (jn = ha[--pa]), (ha[pa] = null));
  for (; e === xl; )
    ((xl = ut[--it]),
      (ut[it] = null),
      (Tt = ut[--it]),
      (ut[it] = null),
      (Et = ut[--it]),
      (ut[it] = null));
}
function mm(e, t) {
  ((ut[it++] = Et),
    (ut[it++] = Tt),
    (ut[it++] = xl),
    (Et = t.id),
    (Tt = t.overflow),
    (xl = e));
}
var Ne = null,
  P = null,
  G = !1,
  dl = null,
  rt = !1,
  cc = Error(N(519));
function El(e) {
  var t = Error(
    N(
      418,
      1 < arguments.length && arguments[1] !== void 0 && arguments[1]
        ? "text"
        : "HTML",
      "",
    ),
  );
  throw (_n(ct(t, e)), cc);
}
function Ho(e) {
  var t = e.stateNode,
    l = e.type,
    a = e.memoizedProps;
  switch (((t[Te] = e), (t[Ye] = a), l)) {
    case "dialog":
      (L("cancel", t), L("close", t));
      break;
    case "iframe":
    case "object":
    case "embed":
      L("load", t);
      break;
    case "video":
    case "audio":
      for (l = 0; l < wn.length; l++) L(wn[l], t);
      break;
    case "source":
      L("error", t);
      break;
    case "img":
    case "image":
    case "link":
      (L("error", t), L("load", t));
      break;
    case "details":
      L("toggle", t);
      break;
    case "input":
      (L("invalid", t),
        Qd(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0,
        ));
      break;
    case "select":
      L("invalid", t);
      break;
    case "textarea":
      (L("invalid", t), Zd(t, a.value, a.defaultValue, a.children));
  }
  ((l = a.children),
    (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
    t.textContent === "" + l ||
    a.suppressHydrationWarning === !0 ||
    Fh(t.textContent, l)
      ? (a.popover != null && (L("beforetoggle", t), L("toggle", t)),
        a.onScroll != null && L("scroll", t),
        a.onScrollEnd != null && L("scrollend", t),
        a.onClick != null && (t.onclick = qt),
        (t = !0))
      : (t = !1),
    t || El(e, !0));
}
function Bo(e) {
  for (Ne = e.return; Ne; )
    switch (Ne.tag) {
      case 5:
      case 31:
      case 13:
        rt = !1;
        return;
      case 27:
      case 3:
        rt = !0;
        return;
      default:
        Ne = Ne.return;
    }
}
function ea(e) {
  if (e !== Ne) return !1;
  if (!G) return (Bo(e), (G = !0), !1);
  var t = e.tag,
    l;
  if (
    ((l = t !== 3 && t !== 27) &&
      ((l = t === 5) &&
        ((l = e.type),
        (l = !(l !== "form" && l !== "button") || wc(e.type, e.memoizedProps))),
      (l = !l)),
    l && P && El(e),
    Bo(e),
    t === 13)
  ) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(N(317));
    P = Nf(e);
  } else if (t === 31) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(N(317));
    P = Nf(e);
  } else
    t === 27
      ? ((t = P), Rl(e.type) ? ((e = Bc), (Bc = null), (P = e)) : (P = t))
      : (P = Ne ? ft(e.stateNode.nextSibling) : null);
  return !0;
}
function Ql() {
  ((P = Ne = null), (G = !1));
}
function ps() {
  var e = dl;
  return (
    e !== null && (He === null ? (He = e) : He.push.apply(He, e), (dl = null)),
    e
  );
}
function _n(e) {
  dl === null ? (dl = [e]) : dl.push(e);
}
var rc = Ot(null),
  Il = null,
  Yt = null;
function tl(e, t, l) {
  ($(rc, t._currentValue), (t._currentValue = l));
}
function Xt(e) {
  ((e._currentValue = rc.current), Se(rc));
}
function oc(e, t, l) {
  for (; e !== null; ) {
    var a = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), a !== null && (a.childLanes |= t))
        : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t),
      e === l)
    )
      break;
    e = e.return;
  }
}
function fc(e, t, l, a) {
  var n = e.child;
  for (n !== null && (n.return = e); n !== null; ) {
    var u = n.dependencies;
    if (u !== null) {
      var i = n.child;
      u = u.firstContext;
      e: for (; u !== null; ) {
        var s = u;
        u = n;
        for (var c = 0; c < t.length; c++)
          if (s.context === t[c]) {
            ((u.lanes |= l),
              (s = u.alternate),
              s !== null && (s.lanes |= l),
              oc(u.return, l, e),
              a || (i = null));
            break e;
          }
        u = s.next;
      }
    } else if (n.tag === 18) {
      if (((i = n.return), i === null)) throw Error(N(341));
      ((i.lanes |= l),
        (u = i.alternate),
        u !== null && (u.lanes |= l),
        oc(i, l, e),
        (i = null));
    } else i = n.child;
    if (i !== null) i.return = n;
    else
      for (i = n; i !== null; ) {
        if (i === e) {
          i = null;
          break;
        }
        if (((n = i.sibling), n !== null)) {
          ((n.return = i.return), (i = n));
          break;
        }
        i = i.return;
      }
    n = i;
  }
}
function qa(e, t, l, a) {
  e = null;
  for (var n = t, u = !1; n !== null; ) {
    if (!u) {
      if (n.flags & 524288) u = !0;
      else if (n.flags & 262144) break;
    }
    if (n.tag === 10) {
      var i = n.alternate;
      if (i === null) throw Error(N(387));
      if (((i = i.memoizedProps), i !== null)) {
        var s = n.type;
        We(n.pendingProps.value, i.value) ||
          (e !== null ? e.push(s) : (e = [s]));
      }
    } else if (n === Ju.current) {
      if (((i = n.alternate), i === null)) throw Error(N(387));
      i.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
        (e !== null ? e.push(Mn) : (e = [Mn]));
    }
    n = n.return;
  }
  (e !== null && fc(t, e, l, a), (t.flags |= 262144));
}
function ti(e) {
  for (e = e.firstContext; e !== null; ) {
    if (!We(e.context._currentValue, e.memoizedValue)) return !0;
    e = e.next;
  }
  return !1;
}
function Vl(e) {
  ((Il = e),
    (Yt = null),
    (e = e.dependencies),
    e !== null && (e.firstContext = null));
}
function Ae(e) {
  return hm(Il, e);
}
function pu(e, t) {
  return (Il === null && Vl(e), hm(e, t));
}
function hm(e, t) {
  var l = t._currentValue;
  if (((t = { context: t, memoizedValue: l, next: null }), Yt === null)) {
    if (e === null) throw Error(N(308));
    ((Yt = t),
      (e.dependencies = { lanes: 0, firstContext: t }),
      (e.flags |= 524288));
  } else Yt = Yt.next = t;
  return l;
}
var M0 =
    typeof AbortController < "u"
      ? AbortController
      : function () {
          var e = [],
            t = (this.signal = {
              aborted: !1,
              addEventListener: function (l, a) {
                e.push(a);
              },
            });
          this.abort = function () {
            ((t.aborted = !0),
              e.forEach(function (l) {
                return l();
              }));
          };
        },
  H0 = ge.unstable_scheduleCallback,
  B0 = ge.unstable_NormalPriority,
  he = {
    $$typeof: Lt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0,
  };
function pr() {
  return { controller: new M0(), data: new Map(), refCount: 0 };
}
function Kn(e) {
  (e.refCount--,
    e.refCount === 0 &&
      H0(B0, function () {
        e.controller.abort();
      }));
}
var hn = null,
  dc = 0,
  Oa = 0,
  Sa = null;
function L0(e, t) {
  if (hn === null) {
    var l = (hn = []);
    ((dc = 0),
      (Oa = Yr()),
      (Sa = {
        status: "pending",
        value: void 0,
        then: function (a) {
          l.push(a);
        },
      }));
  }
  return (dc++, t.then(Lo, Lo), t);
}
function Lo() {
  if (--dc === 0 && hn !== null) {
    Sa !== null && (Sa.status = "fulfilled");
    var e = hn;
    ((hn = null), (Oa = 0), (Sa = null));
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
}
function q0(e, t) {
  var l = [],
    a = {
      status: "pending",
      value: null,
      reason: null,
      then: function (n) {
        l.push(n);
      },
    };
  return (
    e.then(
      function () {
        ((a.status = "fulfilled"), (a.value = t));
        for (var n = 0; n < l.length; n++) (0, l[n])(t);
      },
      function (n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      },
    ),
    a
  );
}
var qo = D.S;
D.S = function (e, t) {
  ((jh = Je()),
    typeof t == "object" &&
      t !== null &&
      typeof t.then == "function" &&
      L0(e, t),
    qo !== null && qo(e, t));
};
var ql = Ot(null);
function yr() {
  var e = ql.current;
  return e !== null ? e : F.pooledCache;
}
function Du(e, t) {
  t === null ? $(ql, ql.current) : $(ql, t.pool);
}
function pm() {
  var e = yr();
  return e === null ? null : { parent: he._currentValue, pool: e };
}
var Ya = Error(N(460)),
  gr = Error(N(474)),
  wi = Error(N(542)),
  li = { then: function () {} };
function Yo(e) {
  return ((e = e.status), e === "fulfilled" || e === "rejected");
}
function ym(e, t, l) {
  switch (
    ((l = e[l]),
    l === void 0 ? e.push(t) : l !== t && (t.then(qt, qt), (t = l)),
    t.status)
  ) {
    case "fulfilled":
      return t.value;
    case "rejected":
      throw ((e = t.reason), Xo(e), e);
    default:
      if (typeof t.status == "string") t.then(qt, qt);
      else {
        if (((e = F), e !== null && 100 < e.shellSuspendCounter))
          throw Error(N(482));
        ((e = t),
          (e.status = "pending"),
          e.then(
            function (a) {
              if (t.status === "pending") {
                var n = t;
                ((n.status = "fulfilled"), (n.value = a));
              }
            },
            function (a) {
              if (t.status === "pending") {
                var n = t;
                ((n.status = "rejected"), (n.reason = a));
              }
            },
          ));
      }
      switch (t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw ((e = t.reason), Xo(e), e);
      }
      throw ((Yl = t), Ya);
  }
}
function Ul(e) {
  try {
    var t = e._init;
    return t(e._payload);
  } catch (l) {
    throw l !== null && typeof l == "object" && typeof l.then == "function"
      ? ((Yl = l), Ya)
      : l;
  }
}
var Yl = null;
function Go() {
  if (Yl === null) throw Error(N(459));
  var e = Yl;
  return ((Yl = null), e);
}
function Xo(e) {
  if (e === Ya || e === wi) throw Error(N(483));
}
var xa = null,
  zn = 0;
function yu(e) {
  var t = zn;
  return ((zn += 1), xa === null && (xa = []), ym(xa, e, t));
}
function Pa(e, t) {
  ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
}
function gu(e, t) {
  throw t.$$typeof === Ay
    ? Error(N(525))
    : ((e = Object.prototype.toString.call(t)),
      Error(
        N(
          31,
          e === "[object Object]"
            ? "object with keys {" + Object.keys(t).join(", ") + "}"
            : e,
        ),
      ));
}
function gm(e) {
  function t(m, h) {
    if (e) {
      var v = m.deletions;
      v === null ? ((m.deletions = [h]), (m.flags |= 16)) : v.push(h);
    }
  }
  function l(m, h) {
    if (!e) return null;
    for (; h !== null; ) (t(m, h), (h = h.sibling));
    return null;
  }
  function a(m) {
    for (var h = new Map(); m !== null; )
      (m.key !== null ? h.set(m.key, m) : h.set(m.index, m), (m = m.sibling));
    return h;
  }
  function n(m, h) {
    return ((m = Gt(m, h)), (m.index = 0), (m.sibling = null), m);
  }
  function u(m, h, v) {
    return (
      (m.index = v),
      e
        ? ((v = m.alternate),
          v !== null
            ? ((v = v.index), v < h ? ((m.flags |= 67108866), h) : v)
            : ((m.flags |= 67108866), h))
        : ((m.flags |= 1048576), h)
    );
  }
  function i(m) {
    return (e && m.alternate === null && (m.flags |= 67108866), m);
  }
  function s(m, h, v, S) {
    return h === null || h.tag !== 6
      ? ((h = ms(v, m.mode, S)), (h.return = m), h)
      : ((h = n(h, v)), (h.return = m), h);
  }
  function c(m, h, v, S) {
    var A = v.type;
    return A === ua
      ? o(m, h, v.props.children, S, v.key)
      : h !== null &&
          (h.elementType === A ||
            (typeof A == "object" &&
              A !== null &&
              A.$$typeof === It &&
              Ul(A) === h.type))
        ? ((h = n(h, v.props)), Pa(h, v), (h.return = m), h)
        : ((h = Cu(v.type, v.key, v.props, null, m.mode, S)),
          Pa(h, v),
          (h.return = m),
          h);
  }
  function r(m, h, v, S) {
    return h === null ||
      h.tag !== 4 ||
      h.stateNode.containerInfo !== v.containerInfo ||
      h.stateNode.implementation !== v.implementation
      ? ((h = hs(v, m.mode, S)), (h.return = m), h)
      : ((h = n(h, v.children || [])), (h.return = m), h);
  }
  function o(m, h, v, S, A) {
    return h === null || h.tag !== 7
      ? ((h = Ll(v, m.mode, S, A)), (h.return = m), h)
      : ((h = n(h, v)), (h.return = m), h);
  }
  function d(m, h, v) {
    if (
      (typeof h == "string" && h !== "") ||
      typeof h == "number" ||
      typeof h == "bigint"
    )
      return ((h = ms("" + h, m.mode, v)), (h.return = m), h);
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case ru:
          return (
            (v = Cu(h.type, h.key, h.props, null, m.mode, v)),
            Pa(v, h),
            (v.return = m),
            v
          );
        case nn:
          return ((h = hs(h, m.mode, v)), (h.return = m), h);
        case It:
          return ((h = Ul(h)), d(m, h, v));
      }
      if (un(h) || Fa(h))
        return ((h = Ll(h, m.mode, v, null)), (h.return = m), h);
      if (typeof h.then == "function") return d(m, yu(h), v);
      if (h.$$typeof === Lt) return d(m, pu(m, h), v);
      gu(m, h);
    }
    return null;
  }
  function p(m, h, v, S) {
    var A = h !== null ? h.key : null;
    if (
      (typeof v == "string" && v !== "") ||
      typeof v == "number" ||
      typeof v == "bigint"
    )
      return A !== null ? null : s(m, h, "" + v, S);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case ru:
          return v.key === A ? c(m, h, v, S) : null;
        case nn:
          return v.key === A ? r(m, h, v, S) : null;
        case It:
          return ((v = Ul(v)), p(m, h, v, S));
      }
      if (un(v) || Fa(v)) return A !== null ? null : o(m, h, v, S, null);
      if (typeof v.then == "function") return p(m, h, yu(v), S);
      if (v.$$typeof === Lt) return p(m, h, pu(m, v), S);
      gu(m, v);
    }
    return null;
  }
  function g(m, h, v, S, A) {
    if (
      (typeof S == "string" && S !== "") ||
      typeof S == "number" ||
      typeof S == "bigint"
    )
      return ((m = m.get(v) || null), s(h, m, "" + S, A));
    if (typeof S == "object" && S !== null) {
      switch (S.$$typeof) {
        case ru:
          return (
            (m = m.get(S.key === null ? v : S.key) || null),
            c(h, m, S, A)
          );
        case nn:
          return (
            (m = m.get(S.key === null ? v : S.key) || null),
            r(h, m, S, A)
          );
        case It:
          return ((S = Ul(S)), g(m, h, v, S, A));
      }
      if (un(S) || Fa(S)) return ((m = m.get(v) || null), o(h, m, S, A, null));
      if (typeof S.then == "function") return g(m, h, v, yu(S), A);
      if (S.$$typeof === Lt) return g(m, h, v, pu(h, S), A);
      gu(h, S);
    }
    return null;
  }
  function y(m, h, v, S) {
    for (
      var A = null, j = null, R = h, _ = (h = 0), z = null;
      R !== null && _ < v.length;
      _++
    ) {
      R.index > _ ? ((z = R), (R = null)) : (z = R.sibling);
      var M = p(m, R, v[_], S);
      if (M === null) {
        R === null && (R = z);
        break;
      }
      (e && R && M.alternate === null && t(m, R),
        (h = u(M, h, _)),
        j === null ? (A = M) : (j.sibling = M),
        (j = M),
        (R = z));
    }
    if (_ === v.length) return (l(m, R), G && Ht(m, _), A);
    if (R === null) {
      for (; _ < v.length; _++)
        ((R = d(m, v[_], S)),
          R !== null &&
            ((h = u(R, h, _)),
            j === null ? (A = R) : (j.sibling = R),
            (j = R)));
      return (G && Ht(m, _), A);
    }
    for (R = a(R); _ < v.length; _++)
      ((z = g(R, m, _, v[_], S)),
        z !== null &&
          (e && z.alternate !== null && R.delete(z.key === null ? _ : z.key),
          (h = u(z, h, _)),
          j === null ? (A = z) : (j.sibling = z),
          (j = z)));
    return (
      e &&
        R.forEach(function (xe) {
          return t(m, xe);
        }),
      G && Ht(m, _),
      A
    );
  }
  function b(m, h, v, S) {
    if (v == null) throw Error(N(151));
    for (
      var A = null, j = null, R = h, _ = (h = 0), z = null, M = v.next();
      R !== null && !M.done;
      _++, M = v.next()
    ) {
      R.index > _ ? ((z = R), (R = null)) : (z = R.sibling);
      var xe = p(m, R, M.value, S);
      if (xe === null) {
        R === null && (R = z);
        break;
      }
      (e && R && xe.alternate === null && t(m, R),
        (h = u(xe, h, _)),
        j === null ? (A = xe) : (j.sibling = xe),
        (j = xe),
        (R = z));
    }
    if (M.done) return (l(m, R), G && Ht(m, _), A);
    if (R === null) {
      for (; !M.done; _++, M = v.next())
        ((M = d(m, M.value, S)),
          M !== null &&
            ((h = u(M, h, _)),
            j === null ? (A = M) : (j.sibling = M),
            (j = M)));
      return (G && Ht(m, _), A);
    }
    for (R = a(R); !M.done; _++, M = v.next())
      ((M = g(R, m, _, M.value, S)),
        M !== null &&
          (e && M.alternate !== null && R.delete(M.key === null ? _ : M.key),
          (h = u(M, h, _)),
          j === null ? (A = M) : (j.sibling = M),
          (j = M)));
    return (
      e &&
        R.forEach(function (je) {
          return t(m, je);
        }),
      G && Ht(m, _),
      A
    );
  }
  function x(m, h, v, S) {
    if (
      (typeof v == "object" &&
        v !== null &&
        v.type === ua &&
        v.key === null &&
        (v = v.props.children),
      typeof v == "object" && v !== null)
    ) {
      switch (v.$$typeof) {
        case ru:
          e: {
            for (var A = v.key; h !== null; ) {
              if (h.key === A) {
                if (((A = v.type), A === ua)) {
                  if (h.tag === 7) {
                    (l(m, h.sibling),
                      (S = n(h, v.props.children)),
                      (S.return = m),
                      (m = S));
                    break e;
                  }
                } else if (
                  h.elementType === A ||
                  (typeof A == "object" &&
                    A !== null &&
                    A.$$typeof === It &&
                    Ul(A) === h.type)
                ) {
                  (l(m, h.sibling),
                    (S = n(h, v.props)),
                    Pa(S, v),
                    (S.return = m),
                    (m = S));
                  break e;
                }
                l(m, h);
                break;
              } else t(m, h);
              h = h.sibling;
            }
            v.type === ua
              ? ((S = Ll(v.props.children, m.mode, S, v.key)),
                (S.return = m),
                (m = S))
              : ((S = Cu(v.type, v.key, v.props, null, m.mode, S)),
                Pa(S, v),
                (S.return = m),
                (m = S));
          }
          return i(m);
        case nn:
          e: {
            for (A = v.key; h !== null; ) {
              if (h.key === A)
                if (
                  h.tag === 4 &&
                  h.stateNode.containerInfo === v.containerInfo &&
                  h.stateNode.implementation === v.implementation
                ) {
                  (l(m, h.sibling),
                    (S = n(h, v.children || [])),
                    (S.return = m),
                    (m = S));
                  break e;
                } else {
                  l(m, h);
                  break;
                }
              else t(m, h);
              h = h.sibling;
            }
            ((S = hs(v, m.mode, S)), (S.return = m), (m = S));
          }
          return i(m);
        case It:
          return ((v = Ul(v)), x(m, h, v, S));
      }
      if (un(v)) return y(m, h, v, S);
      if (Fa(v)) {
        if (((A = Fa(v)), typeof A != "function")) throw Error(N(150));
        return ((v = A.call(v)), b(m, h, v, S));
      }
      if (typeof v.then == "function") return x(m, h, yu(v), S);
      if (v.$$typeof === Lt) return x(m, h, pu(m, v), S);
      gu(m, v);
    }
    return (typeof v == "string" && v !== "") ||
      typeof v == "number" ||
      typeof v == "bigint"
      ? ((v = "" + v),
        h !== null && h.tag === 6
          ? (l(m, h.sibling), (S = n(h, v)), (S.return = m), (m = S))
          : (l(m, h), (S = ms(v, m.mode, S)), (S.return = m), (m = S)),
        i(m))
      : l(m, h);
  }
  return function (m, h, v, S) {
    try {
      zn = 0;
      var A = x(m, h, v, S);
      return ((xa = null), A);
    } catch (R) {
      if (R === Ya || R === wi) throw R;
      var j = Ze(29, R, null, m.mode);
      return ((j.lanes = S), (j.return = m), j);
    } finally {
    }
  };
}
var Zl = gm(!0),
  vm = gm(!1),
  el = !1;
function vr(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, lanes: 0, hiddenCallbacks: null },
    callbacks: null,
  };
}
function mc(e, t) {
  ((e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null,
      }));
}
function ml(e) {
  return { lane: e, tag: 0, payload: null, callback: null, next: null };
}
function hl(e, t, l) {
  var a = e.updateQueue;
  if (a === null) return null;
  if (((a = a.shared), X & 2)) {
    var n = a.pending;
    return (
      n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
      (a.pending = t),
      (t = Iu(e)),
      rm(e, null, l),
      t
    );
  }
  return (Di(e, a, t, l), Iu(e));
}
function pn(e, t, l) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (l & 4194048) !== 0))
  ) {
    var a = t.lanes;
    ((a &= e.pendingLanes), (l |= a), (t.lanes = l), Hd(e, l));
  }
}
function ys(e, t) {
  var l = e.updateQueue,
    a = e.alternate;
  if (a !== null && ((a = a.updateQueue), l === a)) {
    var n = null,
      u = null;
    if (((l = l.firstBaseUpdate), l !== null)) {
      do {
        var i = {
          lane: l.lane,
          tag: l.tag,
          payload: l.payload,
          callback: null,
          next: null,
        };
        (u === null ? (n = u = i) : (u = u.next = i), (l = l.next));
      } while (l !== null);
      u === null ? (n = u = t) : (u = u.next = t);
    } else n = u = t;
    ((l = {
      baseState: a.baseState,
      firstBaseUpdate: n,
      lastBaseUpdate: u,
      shared: a.shared,
      callbacks: a.callbacks,
    }),
      (e.updateQueue = l));
    return;
  }
  ((e = l.lastBaseUpdate),
    e === null ? (l.firstBaseUpdate = t) : (e.next = t),
    (l.lastBaseUpdate = t));
}
var hc = !1;
function yn() {
  if (hc) {
    var e = Sa;
    if (e !== null) throw e;
  }
}
function gn(e, t, l, a) {
  hc = !1;
  var n = e.updateQueue;
  el = !1;
  var u = n.firstBaseUpdate,
    i = n.lastBaseUpdate,
    s = n.shared.pending;
  if (s !== null) {
    n.shared.pending = null;
    var c = s,
      r = c.next;
    ((c.next = null), i === null ? (u = r) : (i.next = r), (i = c));
    var o = e.alternate;
    o !== null &&
      ((o = o.updateQueue),
      (s = o.lastBaseUpdate),
      s !== i &&
        (s === null ? (o.firstBaseUpdate = r) : (s.next = r),
        (o.lastBaseUpdate = c)));
  }
  if (u !== null) {
    var d = n.baseState;
    ((i = 0), (o = r = c = null), (s = u));
    do {
      var p = s.lane & -536870913,
        g = p !== s.lane;
      if (g ? (Y & p) === p : (a & p) === p) {
        (p !== 0 && p === Oa && (hc = !0),
          o !== null &&
            (o = o.next =
              {
                lane: 0,
                tag: s.tag,
                payload: s.payload,
                callback: null,
                next: null,
              }));
        e: {
          var y = e,
            b = s;
          p = t;
          var x = l;
          switch (b.tag) {
            case 1:
              if (((y = b.payload), typeof y == "function")) {
                d = y.call(x, d, p);
                break e;
              }
              d = y;
              break e;
            case 3:
              y.flags = (y.flags & -65537) | 128;
            case 0:
              if (
                ((y = b.payload),
                (p = typeof y == "function" ? y.call(x, d, p) : y),
                p == null)
              )
                break e;
              d = te({}, d, p);
              break e;
            case 2:
              el = !0;
          }
        }
        ((p = s.callback),
          p !== null &&
            ((e.flags |= 64),
            g && (e.flags |= 8192),
            (g = n.callbacks),
            g === null ? (n.callbacks = [p]) : g.push(p)));
      } else
        ((g = {
          lane: p,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null,
        }),
          o === null ? ((r = o = g), (c = d)) : (o = o.next = g),
          (i |= p));
      if (((s = s.next), s === null)) {
        if (((s = n.shared.pending), s === null)) break;
        ((g = s),
          (s = g.next),
          (g.next = null),
          (n.lastBaseUpdate = g),
          (n.shared.pending = null));
      }
    } while (!0);
    (o === null && (c = d),
      (n.baseState = c),
      (n.firstBaseUpdate = r),
      (n.lastBaseUpdate = o),
      u === null && (n.shared.lanes = 0),
      (Nl |= i),
      (e.lanes = i),
      (e.memoizedState = d));
  }
}
function bm(e, t) {
  if (typeof e != "function") throw Error(N(191, e));
  e.call(t);
}
function Sm(e, t) {
  var l = e.callbacks;
  if (l !== null)
    for (e.callbacks = null, e = 0; e < l.length; e++) bm(l[e], t);
}
var ja = Ot(null),
  ai = Ot(0);
function Qo(e, t) {
  ((e = Ft), $(ai, e), $(ja, t), (Ft = e | t.baseLanes));
}
function pc() {
  ($(ai, Ft), $(ja, ja.current));
}
function br() {
  ((Ft = ai.current), Se(ja), Se(ai));
}
var Pe = Ot(null),
  ot = null;
function ll(e) {
  var t = e.alternate;
  ($(se, se.current & 1),
    $(Pe, e),
    ot === null &&
      (t === null || ja.current !== null || t.memoizedState !== null) &&
      (ot = e));
}
function yc(e) {
  ($(se, se.current), $(Pe, e), ot === null && (ot = e));
}
function xm(e) {
  e.tag === 22 ? ($(se, se.current), $(Pe, e), ot === null && (ot = e)) : al();
}
function al() {
  ($(se, se.current), $(Pe, Pe.current));
}
function Ve(e) {
  (Se(Pe), ot === e && (ot = null), Se(se));
}
var se = Ot(0);
function ni(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var l = t.memoizedState;
      if (l !== null && ((l = l.dehydrated), l === null || Mc(l) || Hc(l)))
        return t;
    } else if (
      t.tag === 19 &&
      (t.memoizedProps.revealOrder === "forwards" ||
        t.memoizedProps.revealOrder === "backwards" ||
        t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
        t.memoizedProps.revealOrder === "together")
    ) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      ((t.child.return = t), (t = t.child));
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    ((t.sibling.return = t.return), (t = t.sibling));
  }
  return null;
}
var Kt = 0,
  H = null,
  k = null,
  de = null,
  ui = !1,
  Ea = !1,
  Kl = !1,
  ii = 0,
  Cn = 0,
  Ta = null,
  Y0 = 0;
function ue() {
  throw Error(N(321));
}
function Sr(e, t) {
  if (t === null) return !1;
  for (var l = 0; l < t.length && l < e.length; l++)
    if (!We(e[l], t[l])) return !1;
  return !0;
}
function xr(e, t, l, a, n, u) {
  return (
    (Kt = u),
    (H = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (D.H = e === null || e.memoizedState === null ? Pm : Dr),
    (Kl = !1),
    (u = l(a, n)),
    (Kl = !1),
    Ea && (u = Tm(t, l, a, n)),
    Em(e),
    u
  );
}
function Em(e) {
  D.H = Dn;
  var t = k !== null && k.next !== null;
  if (((Kt = 0), (de = k = H = null), (ui = !1), (Cn = 0), (Ta = null), t))
    throw Error(N(300));
  e === null || pe || ((e = e.dependencies), e !== null && ti(e) && (pe = !0));
}
function Tm(e, t, l, a) {
  H = e;
  var n = 0;
  do {
    if ((Ea && (Ta = null), (Cn = 0), (Ea = !1), 25 <= n)) throw Error(N(301));
    if (((n += 1), (de = k = null), e.updateQueue != null)) {
      var u = e.updateQueue;
      ((u.lastEffect = null),
        (u.events = null),
        (u.stores = null),
        u.memoCache != null && (u.memoCache.index = 0));
    }
    ((D.H = Im), (u = t(l, a)));
  } while (Ea);
  return u;
}
function G0() {
  var e = D.H,
    t = e.useState()[0];
  return (
    (t = typeof t.then == "function" ? Jn(t) : t),
    (e = e.useState()[0]),
    (k !== null ? k.memoizedState : null) !== e && (H.flags |= 1024),
    t
  );
}
function Er() {
  var e = ii !== 0;
  return ((ii = 0), e);
}
function Tr(e, t, l) {
  ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~l));
}
function Nr(e) {
  if (ui) {
    for (e = e.memoizedState; e !== null; ) {
      var t = e.queue;
      (t !== null && (t.pending = null), (e = e.next));
    }
    ui = !1;
  }
  ((Kt = 0), (de = k = H = null), (Ea = !1), (Cn = ii = 0), (Ta = null));
}
function ze() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return (de === null ? (H.memoizedState = de = e) : (de = de.next = e), de);
}
function ce() {
  if (k === null) {
    var e = H.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = k.next;
  var t = de === null ? H.memoizedState : de.next;
  if (t !== null) ((de = t), (k = e));
  else {
    if (e === null) throw H.alternate === null ? Error(N(467)) : Error(N(310));
    ((k = e),
      (e = {
        memoizedState: k.memoizedState,
        baseState: k.baseState,
        baseQueue: k.baseQueue,
        queue: k.queue,
        next: null,
      }),
      de === null ? (H.memoizedState = de = e) : (de = de.next = e));
  }
  return de;
}
function Ui() {
  return { lastEffect: null, events: null, stores: null, memoCache: null };
}
function Jn(e) {
  var t = Cn;
  return (
    (Cn += 1),
    Ta === null && (Ta = []),
    (e = ym(Ta, e, t)),
    (t = H),
    (de === null ? t.memoizedState : de.next) === null &&
      ((t = t.alternate),
      (D.H = t === null || t.memoizedState === null ? Pm : Dr)),
    e
  );
}
function Mi(e) {
  if (e !== null && typeof e == "object") {
    if (typeof e.then == "function") return Jn(e);
    if (e.$$typeof === Lt) return Ae(e);
  }
  throw Error(N(438, String(e)));
}
function Ar(e) {
  var t = null,
    l = H.updateQueue;
  if ((l !== null && (t = l.memoCache), t == null)) {
    var a = H.alternate;
    a !== null &&
      ((a = a.updateQueue),
      a !== null &&
        ((a = a.memoCache),
        a != null &&
          (t = {
            data: a.data.map(function (n) {
              return n.slice();
            }),
            index: 0,
          })));
  }
  if (
    (t == null && (t = { data: [], index: 0 }),
    l === null && ((l = Ui()), (H.updateQueue = l)),
    (l.memoCache = t),
    (l = t.data[t.index]),
    l === void 0)
  )
    for (l = t.data[t.index] = Array(e), a = 0; a < e; a++) l[a] = Ry;
  return (t.index++, l);
}
function Jt(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function wu(e) {
  var t = ce();
  return Rr(t, k, e);
}
function Rr(e, t, l) {
  var a = e.queue;
  if (a === null) throw Error(N(311));
  a.lastRenderedReducer = l;
  var n = e.baseQueue,
    u = a.pending;
  if (u !== null) {
    if (n !== null) {
      var i = n.next;
      ((n.next = u.next), (u.next = i));
    }
    ((t.baseQueue = n = u), (a.pending = null));
  }
  if (((u = e.baseState), n === null)) e.memoizedState = u;
  else {
    t = n.next;
    var s = (i = null),
      c = null,
      r = t,
      o = !1;
    do {
      var d = r.lane & -536870913;
      if (d !== r.lane ? (Y & d) === d : (Kt & d) === d) {
        var p = r.revertLane;
        if (p === 0)
          (c !== null &&
            (c = c.next =
              {
                lane: 0,
                revertLane: 0,
                gesture: null,
                action: r.action,
                hasEagerState: r.hasEagerState,
                eagerState: r.eagerState,
                next: null,
              }),
            d === Oa && (o = !0));
        else if ((Kt & p) === p) {
          ((r = r.next), p === Oa && (o = !0));
          continue;
        } else
          ((d = {
            lane: 0,
            revertLane: r.revertLane,
            gesture: null,
            action: r.action,
            hasEagerState: r.hasEagerState,
            eagerState: r.eagerState,
            next: null,
          }),
            c === null ? ((s = c = d), (i = u)) : (c = c.next = d),
            (H.lanes |= p),
            (Nl |= p));
        ((d = r.action),
          Kl && l(u, d),
          (u = r.hasEagerState ? r.eagerState : l(u, d)));
      } else
        ((p = {
          lane: d,
          revertLane: r.revertLane,
          gesture: r.gesture,
          action: r.action,
          hasEagerState: r.hasEagerState,
          eagerState: r.eagerState,
          next: null,
        }),
          c === null ? ((s = c = p), (i = u)) : (c = c.next = p),
          (H.lanes |= d),
          (Nl |= d));
      r = r.next;
    } while (r !== null && r !== t);
    if (
      (c === null ? (i = u) : (c.next = s),
      !We(u, e.memoizedState) && ((pe = !0), o && ((l = Sa), l !== null)))
    )
      throw l;
    ((e.memoizedState = u),
      (e.baseState = i),
      (e.baseQueue = c),
      (a.lastRenderedState = u));
  }
  return (n === null && (a.lanes = 0), [e.memoizedState, a.dispatch]);
}
function gs(e) {
  var t = ce(),
    l = t.queue;
  if (l === null) throw Error(N(311));
  l.lastRenderedReducer = e;
  var a = l.dispatch,
    n = l.pending,
    u = t.memoizedState;
  if (n !== null) {
    l.pending = null;
    var i = (n = n.next);
    do ((u = e(u, i.action)), (i = i.next));
    while (i !== n);
    (We(u, t.memoizedState) || (pe = !0),
      (t.memoizedState = u),
      t.baseQueue === null && (t.baseState = u),
      (l.lastRenderedState = u));
  }
  return [u, a];
}
function Nm(e, t, l) {
  var a = H,
    n = ce(),
    u = G;
  if (u) {
    if (l === void 0) throw Error(N(407));
    l = l();
  } else l = t();
  var i = !We((k || n).memoizedState, l);
  if (
    (i && ((n.memoizedState = l), (pe = !0)),
    (n = n.queue),
    Or(Om.bind(null, a, n, e), [e]),
    n.getSnapshot !== t || i || (de !== null && de.memoizedState.tag & 1))
  ) {
    if (
      ((a.flags |= 2048),
      _a(9, { destroy: void 0 }, Rm.bind(null, a, n, l, t), null),
      F === null)
    )
      throw Error(N(349));
    u || Kt & 127 || Am(a, t, l);
  }
  return l;
}
function Am(e, t, l) {
  ((e.flags |= 16384),
    (e = { getSnapshot: t, value: l }),
    (t = H.updateQueue),
    t === null
      ? ((t = Ui()), (H.updateQueue = t), (t.stores = [e]))
      : ((l = t.stores), l === null ? (t.stores = [e]) : l.push(e)));
}
function Rm(e, t, l, a) {
  ((t.value = l), (t.getSnapshot = a), jm(t) && _m(e));
}
function Om(e, t, l) {
  return l(function () {
    jm(t) && _m(e);
  });
}
function jm(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var l = t();
    return !We(e, l);
  } catch {
    return !0;
  }
}
function _m(e) {
  var t = Pl(e, 2);
  t !== null && Be(t, e, 2);
}
function gc(e) {
  var t = ze();
  if (typeof e == "function") {
    var l = e;
    if (((e = l()), Kl)) {
      ul(!0);
      try {
        l();
      } finally {
        ul(!1);
      }
    }
  }
  return (
    (t.memoizedState = t.baseState = e),
    (t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Jt,
      lastRenderedState: e,
    }),
    t
  );
}
function zm(e, t, l, a) {
  return ((e.baseState = l), Rr(e, k, typeof a == "function" ? a : Jt));
}
function X0(e, t, l, a, n) {
  if (Bi(e)) throw Error(N(485));
  if (((e = t.action), e !== null)) {
    var u = {
      payload: n,
      action: e,
      next: null,
      isTransition: !0,
      status: "pending",
      value: null,
      reason: null,
      listeners: [],
      then: function (i) {
        u.listeners.push(i);
      },
    };
    (D.T !== null ? l(!0) : (u.isTransition = !1),
      a(u),
      (l = t.pending),
      l === null
        ? ((u.next = t.pending = u), Cm(t, u))
        : ((u.next = l.next), (t.pending = l.next = u)));
  }
}
function Cm(e, t) {
  var l = t.action,
    a = t.payload,
    n = e.state;
  if (t.isTransition) {
    var u = D.T,
      i = {};
    D.T = i;
    try {
      var s = l(n, a),
        c = D.S;
      (c !== null && c(i, s), Vo(e, t, s));
    } catch (r) {
      vc(e, t, r);
    } finally {
      (u !== null && i.types !== null && (u.types = i.types), (D.T = u));
    }
  } else
    try {
      ((u = l(n, a)), Vo(e, t, u));
    } catch (r) {
      vc(e, t, r);
    }
}
function Vo(e, t, l) {
  l !== null && typeof l == "object" && typeof l.then == "function"
    ? l.then(
        function (a) {
          Zo(e, t, a);
        },
        function (a) {
          return vc(e, t, a);
        },
      )
    : Zo(e, t, l);
}
function Zo(e, t, l) {
  ((t.status = "fulfilled"),
    (t.value = l),
    Dm(t),
    (e.state = l),
    (t = e.pending),
    t !== null &&
      ((l = t.next),
      l === t ? (e.pending = null) : ((l = l.next), (t.next = l), Cm(e, l))));
}
function vc(e, t, l) {
  var a = e.pending;
  if (((e.pending = null), a !== null)) {
    a = a.next;
    do ((t.status = "rejected"), (t.reason = l), Dm(t), (t = t.next));
    while (t !== a);
  }
  e.action = null;
}
function Dm(e) {
  e = e.listeners;
  for (var t = 0; t < e.length; t++) (0, e[t])();
}
function wm(e, t) {
  return t;
}
function Ko(e, t) {
  if (G) {
    var l = F.formState;
    if (l !== null) {
      e: {
        var a = H;
        if (G) {
          if (P) {
            t: {
              for (var n = P, u = rt; n.nodeType !== 8; ) {
                if (!u) {
                  n = null;
                  break t;
                }
                if (((n = ft(n.nextSibling)), n === null)) {
                  n = null;
                  break t;
                }
              }
              ((u = n.data), (n = u === "F!" || u === "F" ? n : null));
            }
            if (n) {
              ((P = ft(n.nextSibling)), (a = n.data === "F!"));
              break e;
            }
          }
          El(a);
        }
        a = !1;
      }
      a && (t = l[0]);
    }
  }
  return (
    (l = ze()),
    (l.memoizedState = l.baseState = t),
    (a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: wm,
      lastRenderedState: t,
    }),
    (l.queue = a),
    (l = Fm.bind(null, H, a)),
    (a.dispatch = l),
    (a = gc(!1)),
    (u = Cr.bind(null, H, !1, a.queue)),
    (a = ze()),
    (n = { state: t, dispatch: null, action: e, pending: null }),
    (a.queue = n),
    (l = X0.bind(null, H, n, u, l)),
    (n.dispatch = l),
    (a.memoizedState = e),
    [t, l, !1]
  );
}
function Jo(e) {
  var t = ce();
  return Um(t, k, e);
}
function Um(e, t, l) {
  if (
    ((t = Rr(e, t, wm)[0]),
    (e = wu(Jt)[0]),
    typeof t == "object" && t !== null && typeof t.then == "function")
  )
    try {
      var a = Jn(t);
    } catch (i) {
      throw i === Ya ? wi : i;
    }
  else a = t;
  t = ce();
  var n = t.queue,
    u = n.dispatch;
  return (
    l !== t.memoizedState &&
      ((H.flags |= 2048),
      _a(9, { destroy: void 0 }, Q0.bind(null, n, l), null)),
    [a, u, e]
  );
}
function Q0(e, t) {
  e.action = t;
}
function ko(e) {
  var t = ce(),
    l = k;
  if (l !== null) return Um(t, l, e);
  (ce(), (t = t.memoizedState), (l = ce()));
  var a = l.queue.dispatch;
  return ((l.memoizedState = e), [t, a, !1]);
}
function _a(e, t, l, a) {
  return (
    (e = { tag: e, create: l, deps: a, inst: t, next: null }),
    (t = H.updateQueue),
    t === null && ((t = Ui()), (H.updateQueue = t)),
    (l = t.lastEffect),
    l === null
      ? (t.lastEffect = e.next = e)
      : ((a = l.next), (l.next = e), (e.next = a), (t.lastEffect = e)),
    e
  );
}
function Mm() {
  return ce().memoizedState;
}
function Uu(e, t, l, a) {
  var n = ze();
  ((H.flags |= e),
    (n.memoizedState = _a(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a,
    )));
}
function Hi(e, t, l, a) {
  var n = ce();
  a = a === void 0 ? null : a;
  var u = n.memoizedState.inst;
  k !== null && a !== null && Sr(a, k.memoizedState.deps)
    ? (n.memoizedState = _a(t, u, l, a))
    : ((H.flags |= e), (n.memoizedState = _a(1 | t, u, l, a)));
}
function Fo(e, t) {
  Uu(8390656, 8, e, t);
}
function Or(e, t) {
  Hi(2048, 8, e, t);
}
function V0(e) {
  H.flags |= 4;
  var t = H.updateQueue;
  if (t === null) ((t = Ui()), (H.updateQueue = t), (t.events = [e]));
  else {
    var l = t.events;
    l === null ? (t.events = [e]) : l.push(e);
  }
}
function Hm(e) {
  var t = ce().memoizedState;
  return (
    V0({ ref: t, nextImpl: e }),
    function () {
      if (X & 2) throw Error(N(440));
      return t.impl.apply(void 0, arguments);
    }
  );
}
function Bm(e, t) {
  return Hi(4, 2, e, t);
}
function Lm(e, t) {
  return Hi(4, 4, e, t);
}
function qm(e, t) {
  if (typeof t == "function") {
    e = e();
    var l = t(e);
    return function () {
      typeof l == "function" ? l() : t(null);
    };
  }
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function Ym(e, t, l) {
  ((l = l != null ? l.concat([e]) : null), Hi(4, 4, qm.bind(null, t, e), l));
}
function jr() {}
function Gm(e, t) {
  var l = ce();
  t = t === void 0 ? null : t;
  var a = l.memoizedState;
  return t !== null && Sr(t, a[1]) ? a[0] : ((l.memoizedState = [e, t]), e);
}
function Xm(e, t) {
  var l = ce();
  t = t === void 0 ? null : t;
  var a = l.memoizedState;
  if (t !== null && Sr(t, a[1])) return a[0];
  if (((a = e()), Kl)) {
    ul(!0);
    try {
      e();
    } finally {
      ul(!1);
    }
  }
  return ((l.memoizedState = [a, t]), a);
}
function _r(e, t, l) {
  return l === void 0 || (Kt & 1073741824 && !(Y & 261930))
    ? (e.memoizedState = t)
    : ((e.memoizedState = l), (e = zh()), (H.lanes |= e), (Nl |= e), l);
}
function Qm(e, t, l, a) {
  return We(l, t)
    ? l
    : ja.current !== null
      ? ((e = _r(e, l, a)), We(e, t) || (pe = !0), e)
      : !(Kt & 42) || (Kt & 1073741824 && !(Y & 261930))
        ? ((pe = !0), (e.memoizedState = l))
        : ((e = zh()), (H.lanes |= e), (Nl |= e), t);
}
function Vm(e, t, l, a, n) {
  var u = Q.p;
  Q.p = u !== 0 && 8 > u ? u : 8;
  var i = D.T,
    s = {};
  ((D.T = s), Cr(e, !1, t, l));
  try {
    var c = n(),
      r = D.S;
    if (
      (r !== null && r(s, c),
      c !== null && typeof c == "object" && typeof c.then == "function")
    ) {
      var o = q0(c, a);
      vn(e, t, o, $e(e));
    } else vn(e, t, a, $e(e));
  } catch (d) {
    vn(e, t, { then: function () {}, status: "rejected", reason: d }, $e());
  } finally {
    ((Q.p = u),
      i !== null && s.types !== null && (i.types = s.types),
      (D.T = i));
  }
}
function Z0() {}
function bc(e, t, l, a) {
  if (e.tag !== 5) throw Error(N(476));
  var n = Zm(e).queue;
  Vm(
    e,
    n,
    t,
    Bl,
    l === null
      ? Z0
      : function () {
          return (Km(e), l(a));
        },
  );
}
function Zm(e) {
  var t = e.memoizedState;
  if (t !== null) return t;
  t = {
    memoizedState: Bl,
    baseState: Bl,
    baseQueue: null,
    queue: {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Jt,
      lastRenderedState: Bl,
    },
    next: null,
  };
  var l = {};
  return (
    (t.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Jt,
        lastRenderedState: l,
      },
      next: null,
    }),
    (e.memoizedState = t),
    (e = e.alternate),
    e !== null && (e.memoizedState = t),
    t
  );
}
function Km(e) {
  var t = Zm(e);
  (t.next === null && (t = e.alternate.memoizedState),
    vn(e, t.next.queue, {}, $e()));
}
function zr() {
  return Ae(Mn);
}
function Jm() {
  return ce().memoizedState;
}
function km() {
  return ce().memoizedState;
}
function K0(e) {
  for (var t = e.return; t !== null; ) {
    switch (t.tag) {
      case 24:
      case 3:
        var l = $e();
        e = ml(l);
        var a = hl(t, e, l);
        (a !== null && (Be(a, t, l), pn(a, t, l)),
          (t = { cache: pr() }),
          (e.payload = t));
        return;
    }
    t = t.return;
  }
}
function J0(e, t, l) {
  var a = $e();
  ((l = {
    lane: a,
    revertLane: 0,
    gesture: null,
    action: l,
    hasEagerState: !1,
    eagerState: null,
    next: null,
  }),
    Bi(e)
      ? $m(t, l)
      : ((l = fr(e, t, l, a)), l !== null && (Be(l, e, a), Wm(l, t, a))));
}
function Fm(e, t, l) {
  var a = $e();
  vn(e, t, l, a);
}
function vn(e, t, l, a) {
  var n = {
    lane: a,
    revertLane: 0,
    gesture: null,
    action: l,
    hasEagerState: !1,
    eagerState: null,
    next: null,
  };
  if (Bi(e)) $m(t, n);
  else {
    var u = e.alternate;
    if (
      e.lanes === 0 &&
      (u === null || u.lanes === 0) &&
      ((u = t.lastRenderedReducer), u !== null)
    )
      try {
        var i = t.lastRenderedState,
          s = u(i, l);
        if (((n.hasEagerState = !0), (n.eagerState = s), We(s, i)))
          return (Di(e, t, n, 0), F === null && Ci(), !1);
      } catch {
      } finally {
      }
    if (((l = fr(e, t, n, a)), l !== null))
      return (Be(l, e, a), Wm(l, t, a), !0);
  }
  return !1;
}
function Cr(e, t, l, a) {
  if (
    ((a = {
      lane: 2,
      revertLane: Yr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    Bi(e))
  ) {
    if (t) throw Error(N(479));
  } else ((t = fr(e, l, a, 2)), t !== null && Be(t, e, 2));
}
function Bi(e) {
  var t = e.alternate;
  return e === H || (t !== null && t === H);
}
function $m(e, t) {
  Ea = ui = !0;
  var l = e.pending;
  (l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
    (e.pending = t));
}
function Wm(e, t, l) {
  if (l & 4194048) {
    var a = t.lanes;
    ((a &= e.pendingLanes), (l |= a), (t.lanes = l), Hd(e, l));
  }
}
var Dn = {
  readContext: Ae,
  use: Mi,
  useCallback: ue,
  useContext: ue,
  useEffect: ue,
  useImperativeHandle: ue,
  useLayoutEffect: ue,
  useInsertionEffect: ue,
  useMemo: ue,
  useReducer: ue,
  useRef: ue,
  useState: ue,
  useDebugValue: ue,
  useDeferredValue: ue,
  useTransition: ue,
  useSyncExternalStore: ue,
  useId: ue,
  useHostTransitionStatus: ue,
  useFormState: ue,
  useActionState: ue,
  useOptimistic: ue,
  useMemoCache: ue,
  useCacheRefresh: ue,
};
Dn.useEffectEvent = ue;
var Pm = {
    readContext: Ae,
    use: Mi,
    useCallback: function (e, t) {
      return ((ze().memoizedState = [e, t === void 0 ? null : t]), e);
    },
    useContext: Ae,
    useEffect: Fo,
    useImperativeHandle: function (e, t, l) {
      ((l = l != null ? l.concat([e]) : null),
        Uu(4194308, 4, qm.bind(null, t, e), l));
    },
    useLayoutEffect: function (e, t) {
      return Uu(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      Uu(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var l = ze();
      t = t === void 0 ? null : t;
      var a = e();
      if (Kl) {
        ul(!0);
        try {
          e();
        } finally {
          ul(!1);
        }
      }
      return ((l.memoizedState = [a, t]), a);
    },
    useReducer: function (e, t, l) {
      var a = ze();
      if (l !== void 0) {
        var n = l(t);
        if (Kl) {
          ul(!0);
          try {
            l(t);
          } finally {
            ul(!1);
          }
        }
      } else n = t;
      return (
        (a.memoizedState = a.baseState = n),
        (e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: n,
        }),
        (a.queue = e),
        (e = e.dispatch = J0.bind(null, H, e)),
        [a.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = ze();
      return ((e = { current: e }), (t.memoizedState = e));
    },
    useState: function (e) {
      e = gc(e);
      var t = e.queue,
        l = Fm.bind(null, H, t);
      return ((t.dispatch = l), [e.memoizedState, l]);
    },
    useDebugValue: jr,
    useDeferredValue: function (e, t) {
      var l = ze();
      return _r(l, e, t);
    },
    useTransition: function () {
      var e = gc(!1);
      return (
        (e = Vm.bind(null, H, e.queue, !0, !1)),
        (ze().memoizedState = e),
        [!1, e]
      );
    },
    useSyncExternalStore: function (e, t, l) {
      var a = H,
        n = ze();
      if (G) {
        if (l === void 0) throw Error(N(407));
        l = l();
      } else {
        if (((l = t()), F === null)) throw Error(N(349));
        Y & 127 || Am(a, t, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: t };
      return (
        (n.queue = u),
        Fo(Om.bind(null, a, u, e), [e]),
        (a.flags |= 2048),
        _a(9, { destroy: void 0 }, Rm.bind(null, a, u, l, t), null),
        l
      );
    },
    useId: function () {
      var e = ze(),
        t = F.identifierPrefix;
      if (G) {
        var l = Tt,
          a = Et;
        ((l = (a & ~(1 << (32 - Fe(a) - 1))).toString(32) + l),
          (t = "_" + t + "R_" + l),
          (l = ii++),
          0 < l && (t += "H" + l.toString(32)),
          (t += "_"));
      } else ((l = Y0++), (t = "_" + t + "r_" + l.toString(32) + "_"));
      return (e.memoizedState = t);
    },
    useHostTransitionStatus: zr,
    useFormState: Ko,
    useActionState: Ko,
    useOptimistic: function (e) {
      var t = ze();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null,
      };
      return (
        (t.queue = l),
        (t = Cr.bind(null, H, !0, l)),
        (l.dispatch = t),
        [e, t]
      );
    },
    useMemoCache: Ar,
    useCacheRefresh: function () {
      return (ze().memoizedState = K0.bind(null, H));
    },
    useEffectEvent: function (e) {
      var t = ze(),
        l = { impl: e };
      return (
        (t.memoizedState = l),
        function () {
          if (X & 2) throw Error(N(440));
          return l.impl.apply(void 0, arguments);
        }
      );
    },
  },
  Dr = {
    readContext: Ae,
    use: Mi,
    useCallback: Gm,
    useContext: Ae,
    useEffect: Or,
    useImperativeHandle: Ym,
    useInsertionEffect: Bm,
    useLayoutEffect: Lm,
    useMemo: Xm,
    useReducer: wu,
    useRef: Mm,
    useState: function () {
      return wu(Jt);
    },
    useDebugValue: jr,
    useDeferredValue: function (e, t) {
      var l = ce();
      return Qm(l, k.memoizedState, e, t);
    },
    useTransition: function () {
      var e = wu(Jt)[0],
        t = ce().memoizedState;
      return [typeof e == "boolean" ? e : Jn(e), t];
    },
    useSyncExternalStore: Nm,
    useId: Jm,
    useHostTransitionStatus: zr,
    useFormState: Jo,
    useActionState: Jo,
    useOptimistic: function (e, t) {
      var l = ce();
      return zm(l, k, e, t);
    },
    useMemoCache: Ar,
    useCacheRefresh: km,
  };
Dr.useEffectEvent = Hm;
var Im = {
  readContext: Ae,
  use: Mi,
  useCallback: Gm,
  useContext: Ae,
  useEffect: Or,
  useImperativeHandle: Ym,
  useInsertionEffect: Bm,
  useLayoutEffect: Lm,
  useMemo: Xm,
  useReducer: gs,
  useRef: Mm,
  useState: function () {
    return gs(Jt);
  },
  useDebugValue: jr,
  useDeferredValue: function (e, t) {
    var l = ce();
    return k === null ? _r(l, e, t) : Qm(l, k.memoizedState, e, t);
  },
  useTransition: function () {
    var e = gs(Jt)[0],
      t = ce().memoizedState;
    return [typeof e == "boolean" ? e : Jn(e), t];
  },
  useSyncExternalStore: Nm,
  useId: Jm,
  useHostTransitionStatus: zr,
  useFormState: ko,
  useActionState: ko,
  useOptimistic: function (e, t) {
    var l = ce();
    return k !== null
      ? zm(l, k, e, t)
      : ((l.baseState = e), [e, l.queue.dispatch]);
  },
  useMemoCache: Ar,
  useCacheRefresh: km,
};
Im.useEffectEvent = Hm;
function vs(e, t, l, a) {
  ((t = e.memoizedState),
    (l = l(a, t)),
    (l = l == null ? t : te({}, t, l)),
    (e.memoizedState = l),
    e.lanes === 0 && (e.updateQueue.baseState = l));
}
var Sc = {
  enqueueSetState: function (e, t, l) {
    e = e._reactInternals;
    var a = $e(),
      n = ml(a);
    ((n.payload = t),
      l != null && (n.callback = l),
      (t = hl(e, n, a)),
      t !== null && (Be(t, e, a), pn(t, e, a)));
  },
  enqueueReplaceState: function (e, t, l) {
    e = e._reactInternals;
    var a = $e(),
      n = ml(a);
    ((n.tag = 1),
      (n.payload = t),
      l != null && (n.callback = l),
      (t = hl(e, n, a)),
      t !== null && (Be(t, e, a), pn(t, e, a)));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var l = $e(),
      a = ml(l);
    ((a.tag = 2),
      t != null && (a.callback = t),
      (t = hl(e, a, l)),
      t !== null && (Be(t, e, l), pn(t, e, l)));
  },
};
function $o(e, t, l, a, n, u, i) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(a, u, i)
      : t.prototype && t.prototype.isPureReactComponent
        ? !On(l, a) || !On(n, u)
        : !0
  );
}
function Wo(e, t, l, a) {
  ((e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(l, a),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(l, a),
    t.state !== e && Sc.enqueueReplaceState(t, t.state, null));
}
function Jl(e, t) {
  var l = t;
  if ("ref" in t) {
    l = {};
    for (var a in t) a !== "ref" && (l[a] = t[a]);
  }
  if ((e = e.defaultProps)) {
    l === t && (l = te({}, l));
    for (var n in e) l[n] === void 0 && (l[n] = e[n]);
  }
  return l;
}
function eh(e) {
  Pu(e);
}
function th(e) {
  console.error(e);
}
function lh(e) {
  Pu(e);
}
function si(e, t) {
  try {
    var l = e.onUncaughtError;
    l(t.value, { componentStack: t.stack });
  } catch (a) {
    setTimeout(function () {
      throw a;
    });
  }
}
function Po(e, t, l) {
  try {
    var a = e.onCaughtError;
    a(l.value, {
      componentStack: l.stack,
      errorBoundary: t.tag === 1 ? t.stateNode : null,
    });
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
function xc(e, t, l) {
  return (
    (l = ml(l)),
    (l.tag = 3),
    (l.payload = { element: null }),
    (l.callback = function () {
      si(e, t);
    }),
    l
  );
}
function ah(e) {
  return ((e = ml(e)), (e.tag = 3), e);
}
function nh(e, t, l, a) {
  var n = l.type.getDerivedStateFromError;
  if (typeof n == "function") {
    var u = a.value;
    ((e.payload = function () {
      return n(u);
    }),
      (e.callback = function () {
        Po(t, l, a);
      }));
  }
  var i = l.stateNode;
  i !== null &&
    typeof i.componentDidCatch == "function" &&
    (e.callback = function () {
      (Po(t, l, a),
        typeof n != "function" &&
          (pl === null ? (pl = new Set([this])) : pl.add(this)));
      var s = a.stack;
      this.componentDidCatch(a.value, { componentStack: s !== null ? s : "" });
    });
}
function k0(e, t, l, a, n) {
  if (
    ((l.flags |= 32768),
    a !== null && typeof a == "object" && typeof a.then == "function")
  ) {
    if (
      ((t = l.alternate),
      t !== null && qa(t, l, n, !0),
      (l = Pe.current),
      l !== null)
    ) {
      switch (l.tag) {
        case 31:
        case 13:
          return (
            ot === null ? di() : l.alternate === null && ie === 0 && (ie = 3),
            (l.flags &= -257),
            (l.flags |= 65536),
            (l.lanes = n),
            a === li
              ? (l.flags |= 16384)
              : ((t = l.updateQueue),
                t === null ? (l.updateQueue = new Set([a])) : t.add(a),
                _s(e, a, n)),
            !1
          );
        case 22:
          return (
            (l.flags |= 65536),
            a === li
              ? (l.flags |= 16384)
              : ((t = l.updateQueue),
                t === null
                  ? ((t = {
                      transitions: null,
                      markerInstances: null,
                      retryQueue: new Set([a]),
                    }),
                    (l.updateQueue = t))
                  : ((l = t.retryQueue),
                    l === null ? (t.retryQueue = new Set([a])) : l.add(a)),
                _s(e, a, n)),
            !1
          );
      }
      throw Error(N(435, l.tag));
    }
    return (_s(e, a, n), di(), !1);
  }
  if (G)
    return (
      (t = Pe.current),
      t !== null
        ? (!(t.flags & 65536) && (t.flags |= 256),
          (t.flags |= 65536),
          (t.lanes = n),
          a !== cc && ((e = Error(N(422), { cause: a })), _n(ct(e, l))))
        : (a !== cc && ((t = Error(N(423), { cause: a })), _n(ct(t, l))),
          (e = e.current.alternate),
          (e.flags |= 65536),
          (n &= -n),
          (e.lanes |= n),
          (a = ct(a, l)),
          (n = xc(e.stateNode, a, n)),
          ys(e, n),
          ie !== 4 && (ie = 2)),
      !1
    );
  var u = Error(N(520), { cause: a });
  if (
    ((u = ct(u, l)),
    xn === null ? (xn = [u]) : xn.push(u),
    ie !== 4 && (ie = 2),
    t === null)
  )
    return !0;
  ((a = ct(a, l)), (l = t));
  do {
    switch (l.tag) {
      case 3:
        return (
          (l.flags |= 65536),
          (e = n & -n),
          (l.lanes |= e),
          (e = xc(l.stateNode, a, e)),
          ys(l, e),
          !1
        );
      case 1:
        if (
          ((t = l.type),
          (u = l.stateNode),
          (l.flags & 128) === 0 &&
            (typeof t.getDerivedStateFromError == "function" ||
              (u !== null &&
                typeof u.componentDidCatch == "function" &&
                (pl === null || !pl.has(u)))))
        )
          return (
            (l.flags |= 65536),
            (n &= -n),
            (l.lanes |= n),
            (n = ah(n)),
            nh(n, e, l, a),
            ys(l, n),
            !1
          );
    }
    l = l.return;
  } while (l !== null);
  return !1;
}
var wr = Error(N(461)),
  pe = !1;
function Ee(e, t, l, a) {
  t.child = e === null ? vm(t, null, l, a) : Zl(t, e.child, l, a);
}
function Io(e, t, l, a, n) {
  l = l.render;
  var u = t.ref;
  if ("ref" in a) {
    var i = {};
    for (var s in a) s !== "ref" && (i[s] = a[s]);
  } else i = a;
  return (
    Vl(t),
    (a = xr(e, t, l, i, u, n)),
    (s = Er()),
    e !== null && !pe
      ? (Tr(e, t, n), kt(e, t, n))
      : (G && s && mr(t), (t.flags |= 1), Ee(e, t, a, n), t.child)
  );
}
function ef(e, t, l, a, n) {
  if (e === null) {
    var u = l.type;
    return typeof u == "function" &&
      !dr(u) &&
      u.defaultProps === void 0 &&
      l.compare === null
      ? ((t.tag = 15), (t.type = u), uh(e, t, u, a, n))
      : ((e = Cu(l.type, null, a, t, t.mode, n)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((u = e.child), !Ur(e, n))) {
    var i = u.memoizedProps;
    if (
      ((l = l.compare), (l = l !== null ? l : On), l(i, a) && e.ref === t.ref)
    )
      return kt(e, t, n);
  }
  return (
    (t.flags |= 1),
    (e = Gt(u, a)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function uh(e, t, l, a, n) {
  if (e !== null) {
    var u = e.memoizedProps;
    if (On(u, a) && e.ref === t.ref)
      if (((pe = !1), (t.pendingProps = a = u), Ur(e, n)))
        e.flags & 131072 && (pe = !0);
      else return ((t.lanes = e.lanes), kt(e, t, n));
  }
  return Ec(e, t, l, a, n);
}
function ih(e, t, l, a) {
  var n = a.children,
    u = e !== null ? e.memoizedState : null;
  if (
    (e === null &&
      t.stateNode === null &&
      (t.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      }),
    a.mode === "hidden")
  ) {
    if (t.flags & 128) {
      if (((u = u !== null ? u.baseLanes | l : l), e !== null)) {
        for (a = t.child = e.child, n = 0; a !== null; )
          ((n = n | a.lanes | a.childLanes), (a = a.sibling));
        a = n & ~u;
      } else ((a = 0), (t.child = null));
      return tf(e, t, u, l, a);
    }
    if (l & 536870912)
      ((t.memoizedState = { baseLanes: 0, cachePool: null }),
        e !== null && Du(t, u !== null ? u.cachePool : null),
        u !== null ? Qo(t, u) : pc(),
        xm(t));
    else
      return (
        (a = t.lanes = 536870912),
        tf(e, t, u !== null ? u.baseLanes | l : l, l, a)
      );
  } else
    u !== null
      ? (Du(t, u.cachePool), Qo(t, u), al(), (t.memoizedState = null))
      : (e !== null && Du(t, null), pc(), al());
  return (Ee(e, t, n, l), t.child);
}
function cn(e, t) {
  return (
    (e !== null && e.tag === 22) ||
      t.stateNode !== null ||
      (t.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      }),
    t.sibling
  );
}
function tf(e, t, l, a, n) {
  var u = yr();
  return (
    (u = u === null ? null : { parent: he._currentValue, pool: u }),
    (t.memoizedState = { baseLanes: l, cachePool: u }),
    e !== null && Du(t, null),
    pc(),
    xm(t),
    e !== null && qa(e, t, a, !0),
    (t.childLanes = n),
    null
  );
}
function Mu(e, t) {
  return (
    (t = ci({ mode: t.mode, children: t.children }, e.mode)),
    (t.ref = e.ref),
    (e.child = t),
    (t.return = e),
    t
  );
}
function lf(e, t, l) {
  return (
    Zl(t, e.child, null, l),
    (e = Mu(t, t.pendingProps)),
    (e.flags |= 2),
    Ve(t),
    (t.memoizedState = null),
    e
  );
}
function F0(e, t, l) {
  var a = t.pendingProps,
    n = (t.flags & 128) !== 0;
  if (((t.flags &= -129), e === null)) {
    if (G) {
      if (a.mode === "hidden")
        return ((e = Mu(t, a)), (t.lanes = 536870912), cn(null, e));
      if (
        (yc(t),
        (e = P)
          ? ((e = Ph(e, rt)),
            (e = e !== null && e.data === "&" ? e : null),
            e !== null &&
              ((t.memoizedState = {
                dehydrated: e,
                treeContext: xl !== null ? { id: Et, overflow: Tt } : null,
                retryLane: 536870912,
                hydrationErrors: null,
              }),
              (l = fm(e)),
              (l.return = t),
              (t.child = l),
              (Ne = t),
              (P = null)))
          : (e = null),
        e === null)
      )
        throw El(t);
      return ((t.lanes = 536870912), null);
    }
    return Mu(t, a);
  }
  var u = e.memoizedState;
  if (u !== null) {
    var i = u.dehydrated;
    if ((yc(t), n))
      if (t.flags & 256) ((t.flags &= -257), (t = lf(e, t, l)));
      else if (t.memoizedState !== null)
        ((t.child = e.child), (t.flags |= 128), (t = null));
      else throw Error(N(558));
    else if ((pe || qa(e, t, l, !1), (n = (l & e.childLanes) !== 0), pe || n)) {
      if (
        ((a = F), a !== null && ((i = Bd(a, l)), i !== 0 && i !== u.retryLane))
      )
        throw ((u.retryLane = i), Pl(e, i), Be(a, e, i), wr);
      (di(), (t = lf(e, t, l)));
    } else
      ((e = u.treeContext),
        (P = ft(i.nextSibling)),
        (Ne = t),
        (G = !0),
        (dl = null),
        (rt = !1),
        e !== null && mm(t, e),
        (t = Mu(t, a)),
        (t.flags |= 4096));
    return t;
  }
  return (
    (e = Gt(e.child, { mode: a.mode, children: a.children })),
    (e.ref = t.ref),
    (t.child = e),
    (e.return = t),
    e
  );
}
function Hu(e, t) {
  var l = t.ref;
  if (l === null) e !== null && e.ref !== null && (t.flags |= 4194816);
  else {
    if (typeof l != "function" && typeof l != "object") throw Error(N(284));
    (e === null || e.ref !== l) && (t.flags |= 4194816);
  }
}
function Ec(e, t, l, a, n) {
  return (
    Vl(t),
    (l = xr(e, t, l, a, void 0, n)),
    (a = Er()),
    e !== null && !pe
      ? (Tr(e, t, n), kt(e, t, n))
      : (G && a && mr(t), (t.flags |= 1), Ee(e, t, l, n), t.child)
  );
}
function af(e, t, l, a, n, u) {
  return (
    Vl(t),
    (t.updateQueue = null),
    (l = Tm(t, a, l, n)),
    Em(e),
    (a = Er()),
    e !== null && !pe
      ? (Tr(e, t, u), kt(e, t, u))
      : (G && a && mr(t), (t.flags |= 1), Ee(e, t, l, u), t.child)
  );
}
function nf(e, t, l, a, n) {
  if ((Vl(t), t.stateNode === null)) {
    var u = ma,
      i = l.contextType;
    (typeof i == "object" && i !== null && (u = Ae(i)),
      (u = new l(a, u)),
      (t.memoizedState =
        u.state !== null && u.state !== void 0 ? u.state : null),
      (u.updater = Sc),
      (t.stateNode = u),
      (u._reactInternals = t),
      (u = t.stateNode),
      (u.props = a),
      (u.state = t.memoizedState),
      (u.refs = {}),
      vr(t),
      (i = l.contextType),
      (u.context = typeof i == "object" && i !== null ? Ae(i) : ma),
      (u.state = t.memoizedState),
      (i = l.getDerivedStateFromProps),
      typeof i == "function" && (vs(t, l, i, a), (u.state = t.memoizedState)),
      typeof l.getDerivedStateFromProps == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function" ||
        (typeof u.UNSAFE_componentWillMount != "function" &&
          typeof u.componentWillMount != "function") ||
        ((i = u.state),
        typeof u.componentWillMount == "function" && u.componentWillMount(),
        typeof u.UNSAFE_componentWillMount == "function" &&
          u.UNSAFE_componentWillMount(),
        i !== u.state && Sc.enqueueReplaceState(u, u.state, null),
        gn(t, a, u, n),
        yn(),
        (u.state = t.memoizedState)),
      typeof u.componentDidMount == "function" && (t.flags |= 4194308),
      (a = !0));
  } else if (e === null) {
    u = t.stateNode;
    var s = t.memoizedProps,
      c = Jl(l, s);
    u.props = c;
    var r = u.context,
      o = l.contextType;
    ((i = ma), typeof o == "object" && o !== null && (i = Ae(o)));
    var d = l.getDerivedStateFromProps;
    ((o =
      typeof d == "function" || typeof u.getSnapshotBeforeUpdate == "function"),
      (s = t.pendingProps !== s),
      o ||
        (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
          typeof u.componentWillReceiveProps != "function") ||
        ((s || r !== i) && Wo(t, u, a, i)),
      (el = !1));
    var p = t.memoizedState;
    ((u.state = p),
      gn(t, a, u, n),
      yn(),
      (r = t.memoizedState),
      s || p !== r || el
        ? (typeof d == "function" && (vs(t, l, d, a), (r = t.memoizedState)),
          (c = el || $o(t, l, c, a, p, r, i))
            ? (o ||
                (typeof u.UNSAFE_componentWillMount != "function" &&
                  typeof u.componentWillMount != "function") ||
                (typeof u.componentWillMount == "function" &&
                  u.componentWillMount(),
                typeof u.UNSAFE_componentWillMount == "function" &&
                  u.UNSAFE_componentWillMount()),
              typeof u.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof u.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = a),
              (t.memoizedState = r)),
          (u.props = a),
          (u.state = r),
          (u.context = i),
          (a = c))
        : (typeof u.componentDidMount == "function" && (t.flags |= 4194308),
          (a = !1)));
  } else {
    ((u = t.stateNode),
      mc(e, t),
      (i = t.memoizedProps),
      (o = Jl(l, i)),
      (u.props = o),
      (d = t.pendingProps),
      (p = u.context),
      (r = l.contextType),
      (c = ma),
      typeof r == "object" && r !== null && (c = Ae(r)),
      (s = l.getDerivedStateFromProps),
      (r =
        typeof s == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function") ||
        (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
          typeof u.componentWillReceiveProps != "function") ||
        ((i !== d || p !== c) && Wo(t, u, a, c)),
      (el = !1),
      (p = t.memoizedState),
      (u.state = p),
      gn(t, a, u, n),
      yn());
    var g = t.memoizedState;
    i !== d ||
    p !== g ||
    el ||
    (e !== null && e.dependencies !== null && ti(e.dependencies))
      ? (typeof s == "function" && (vs(t, l, s, a), (g = t.memoizedState)),
        (o =
          el ||
          $o(t, l, o, a, p, g, c) ||
          (e !== null && e.dependencies !== null && ti(e.dependencies)))
          ? (r ||
              (typeof u.UNSAFE_componentWillUpdate != "function" &&
                typeof u.componentWillUpdate != "function") ||
              (typeof u.componentWillUpdate == "function" &&
                u.componentWillUpdate(a, g, c),
              typeof u.UNSAFE_componentWillUpdate == "function" &&
                u.UNSAFE_componentWillUpdate(a, g, c)),
            typeof u.componentDidUpdate == "function" && (t.flags |= 4),
            typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof u.componentDidUpdate != "function" ||
              (i === e.memoizedProps && p === e.memoizedState) ||
              (t.flags |= 4),
            typeof u.getSnapshotBeforeUpdate != "function" ||
              (i === e.memoizedProps && p === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = a),
            (t.memoizedState = g)),
        (u.props = a),
        (u.state = g),
        (u.context = c),
        (a = o))
      : (typeof u.componentDidUpdate != "function" ||
          (i === e.memoizedProps && p === e.memoizedState) ||
          (t.flags |= 4),
        typeof u.getSnapshotBeforeUpdate != "function" ||
          (i === e.memoizedProps && p === e.memoizedState) ||
          (t.flags |= 1024),
        (a = !1));
  }
  return (
    (u = a),
    Hu(e, t),
    (a = (t.flags & 128) !== 0),
    u || a
      ? ((u = t.stateNode),
        (l =
          a && typeof l.getDerivedStateFromError != "function"
            ? null
            : u.render()),
        (t.flags |= 1),
        e !== null && a
          ? ((t.child = Zl(t, e.child, null, n)), (t.child = Zl(t, null, l, n)))
          : Ee(e, t, l, n),
        (t.memoizedState = u.state),
        (e = t.child))
      : (e = kt(e, t, n)),
    e
  );
}
function uf(e, t, l, a) {
  return (Ql(), (t.flags |= 256), Ee(e, t, l, a), t.child);
}
var bs = {
  dehydrated: null,
  treeContext: null,
  retryLane: 0,
  hydrationErrors: null,
};
function Ss(e) {
  return { baseLanes: e, cachePool: pm() };
}
function xs(e, t, l) {
  return ((e = e !== null ? e.childLanes & ~l : 0), t && (e |= Ke), e);
}
function sh(e, t, l) {
  var a = t.pendingProps,
    n = !1,
    u = (t.flags & 128) !== 0,
    i;
  if (
    ((i = u) ||
      (i =
        e !== null && e.memoizedState === null ? !1 : (se.current & 2) !== 0),
    i && ((n = !0), (t.flags &= -129)),
    (i = (t.flags & 32) !== 0),
    (t.flags &= -33),
    e === null)
  ) {
    if (G) {
      if (
        (n ? ll(t) : al(),
        (e = P)
          ? ((e = Ph(e, rt)),
            (e = e !== null && e.data !== "&" ? e : null),
            e !== null &&
              ((t.memoizedState = {
                dehydrated: e,
                treeContext: xl !== null ? { id: Et, overflow: Tt } : null,
                retryLane: 536870912,
                hydrationErrors: null,
              }),
              (l = fm(e)),
              (l.return = t),
              (t.child = l),
              (Ne = t),
              (P = null)))
          : (e = null),
        e === null)
      )
        throw El(t);
      return (Hc(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
    }
    var s = a.children;
    return (
      (a = a.fallback),
      n
        ? (al(),
          (n = t.mode),
          (s = ci({ mode: "hidden", children: s }, n)),
          (a = Ll(a, n, l, null)),
          (s.return = t),
          (a.return = t),
          (s.sibling = a),
          (t.child = s),
          (a = t.child),
          (a.memoizedState = Ss(l)),
          (a.childLanes = xs(e, i, l)),
          (t.memoizedState = bs),
          cn(null, a))
        : (ll(t), Tc(t, s))
    );
  }
  var c = e.memoizedState;
  if (c !== null && ((s = c.dehydrated), s !== null)) {
    if (u)
      t.flags & 256
        ? (ll(t), (t.flags &= -257), (t = Es(e, t, l)))
        : t.memoizedState !== null
          ? (al(), (t.child = e.child), (t.flags |= 128), (t = null))
          : (al(),
            (s = a.fallback),
            (n = t.mode),
            (a = ci({ mode: "visible", children: a.children }, n)),
            (s = Ll(s, n, l, null)),
            (s.flags |= 2),
            (a.return = t),
            (s.return = t),
            (a.sibling = s),
            (t.child = a),
            Zl(t, e.child, null, l),
            (a = t.child),
            (a.memoizedState = Ss(l)),
            (a.childLanes = xs(e, i, l)),
            (t.memoizedState = bs),
            (t = cn(null, a)));
    else if ((ll(t), Hc(s))) {
      if (((i = s.nextSibling && s.nextSibling.dataset), i)) var r = i.dgst;
      ((i = r),
        (a = Error(N(419))),
        (a.stack = ""),
        (a.digest = i),
        _n({ value: a, source: null, stack: null }),
        (t = Es(e, t, l)));
    } else if (
      (pe || qa(e, t, l, !1), (i = (l & e.childLanes) !== 0), pe || i)
    ) {
      if (
        ((i = F), i !== null && ((a = Bd(i, l)), a !== 0 && a !== c.retryLane))
      )
        throw ((c.retryLane = a), Pl(e, a), Be(i, e, a), wr);
      (Mc(s) || di(), (t = Es(e, t, l)));
    } else
      Mc(s)
        ? ((t.flags |= 192), (t.child = e.child), (t = null))
        : ((e = c.treeContext),
          (P = ft(s.nextSibling)),
          (Ne = t),
          (G = !0),
          (dl = null),
          (rt = !1),
          e !== null && mm(t, e),
          (t = Tc(t, a.children)),
          (t.flags |= 4096));
    return t;
  }
  return n
    ? (al(),
      (s = a.fallback),
      (n = t.mode),
      (c = e.child),
      (r = c.sibling),
      (a = Gt(c, { mode: "hidden", children: a.children })),
      (a.subtreeFlags = c.subtreeFlags & 65011712),
      r !== null ? (s = Gt(r, s)) : ((s = Ll(s, n, l, null)), (s.flags |= 2)),
      (s.return = t),
      (a.return = t),
      (a.sibling = s),
      (t.child = a),
      cn(null, a),
      (a = t.child),
      (s = e.child.memoizedState),
      s === null
        ? (s = Ss(l))
        : ((n = s.cachePool),
          n !== null
            ? ((c = he._currentValue),
              (n = n.parent !== c ? { parent: c, pool: c } : n))
            : (n = pm()),
          (s = { baseLanes: s.baseLanes | l, cachePool: n })),
      (a.memoizedState = s),
      (a.childLanes = xs(e, i, l)),
      (t.memoizedState = bs),
      cn(e.child, a))
    : (ll(t),
      (l = e.child),
      (e = l.sibling),
      (l = Gt(l, { mode: "visible", children: a.children })),
      (l.return = t),
      (l.sibling = null),
      e !== null &&
        ((i = t.deletions),
        i === null ? ((t.deletions = [e]), (t.flags |= 16)) : i.push(e)),
      (t.child = l),
      (t.memoizedState = null),
      l);
}
function Tc(e, t) {
  return (
    (t = ci({ mode: "visible", children: t }, e.mode)),
    (t.return = e),
    (e.child = t)
  );
}
function ci(e, t) {
  return ((e = Ze(22, e, null, t)), (e.lanes = 0), e);
}
function Es(e, t, l) {
  return (
    Zl(t, e.child, null, l),
    (e = Tc(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function sf(e, t, l) {
  e.lanes |= t;
  var a = e.alternate;
  (a !== null && (a.lanes |= t), oc(e.return, t, l));
}
function Ts(e, t, l, a, n, u) {
  var i = e.memoizedState;
  i === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: a,
        tail: l,
        tailMode: n,
        treeForkCount: u,
      })
    : ((i.isBackwards = t),
      (i.rendering = null),
      (i.renderingStartTime = 0),
      (i.last = a),
      (i.tail = l),
      (i.tailMode = n),
      (i.treeForkCount = u));
}
function ch(e, t, l) {
  var a = t.pendingProps,
    n = a.revealOrder,
    u = a.tail;
  a = a.children;
  var i = se.current,
    s = (i & 2) !== 0;
  if (
    (s ? ((i = (i & 1) | 2), (t.flags |= 128)) : (i &= 1),
    $(se, i),
    Ee(e, t, a, l),
    (a = G ? jn : 0),
    !s && e !== null && e.flags & 128)
  )
    e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && sf(e, l, t);
      else if (e.tag === 19) sf(e, l, t);
      else if (e.child !== null) {
        ((e.child.return = e), (e = e.child));
        continue;
      }
      if (e === t) break e;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) break e;
        e = e.return;
      }
      ((e.sibling.return = e.return), (e = e.sibling));
    }
  switch (n) {
    case "forwards":
      for (l = t.child, n = null; l !== null; )
        ((e = l.alternate),
          e !== null && ni(e) === null && (n = l),
          (l = l.sibling));
      ((l = n),
        l === null
          ? ((n = t.child), (t.child = null))
          : ((n = l.sibling), (l.sibling = null)),
        Ts(t, !1, n, l, u, a));
      break;
    case "backwards":
    case "unstable_legacy-backwards":
      for (l = null, n = t.child, t.child = null; n !== null; ) {
        if (((e = n.alternate), e !== null && ni(e) === null)) {
          t.child = n;
          break;
        }
        ((e = n.sibling), (n.sibling = l), (l = n), (n = e));
      }
      Ts(t, !0, l, null, u, a);
      break;
    case "together":
      Ts(t, !1, null, null, void 0, a);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function kt(e, t, l) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (Nl |= t.lanes),
    !(l & t.childLanes))
  )
    if (e !== null) {
      if ((qa(e, t, l, !1), (l & t.childLanes) === 0)) return null;
    } else return null;
  if (e !== null && t.child !== e.child) throw Error(N(153));
  if (t.child !== null) {
    for (
      e = t.child, l = Gt(e, e.pendingProps), t.child = l, l.return = t;
      e.sibling !== null;
    )
      ((e = e.sibling),
        (l = l.sibling = Gt(e, e.pendingProps)),
        (l.return = t));
    l.sibling = null;
  }
  return t.child;
}
function Ur(e, t) {
  return e.lanes & t ? !0 : ((e = e.dependencies), !!(e !== null && ti(e)));
}
function $0(e, t, l) {
  switch (t.tag) {
    case 3:
      (ku(t, t.stateNode.containerInfo),
        tl(t, he, e.memoizedState.cache),
        Ql());
      break;
    case 27:
    case 5:
      Ws(t);
      break;
    case 4:
      ku(t, t.stateNode.containerInfo);
      break;
    case 10:
      tl(t, t.type, t.memoizedProps.value);
      break;
    case 31:
      if (t.memoizedState !== null) return ((t.flags |= 128), yc(t), null);
      break;
    case 13:
      var a = t.memoizedState;
      if (a !== null)
        return a.dehydrated !== null
          ? (ll(t), (t.flags |= 128), null)
          : l & t.child.childLanes
            ? sh(e, t, l)
            : (ll(t), (e = kt(e, t, l)), e !== null ? e.sibling : null);
      ll(t);
      break;
    case 19:
      var n = (e.flags & 128) !== 0;
      if (
        ((a = (l & t.childLanes) !== 0),
        a || (qa(e, t, l, !1), (a = (l & t.childLanes) !== 0)),
        n)
      ) {
        if (a) return ch(e, t, l);
        t.flags |= 128;
      }
      if (
        ((n = t.memoizedState),
        n !== null &&
          ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
        $(se, se.current),
        a)
      )
        break;
      return null;
    case 22:
      return ((t.lanes = 0), ih(e, t, l, t.pendingProps));
    case 24:
      tl(t, he, e.memoizedState.cache);
  }
  return kt(e, t, l);
}
function rh(e, t, l) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps) pe = !0;
    else {
      if (!Ur(e, l) && !(t.flags & 128)) return ((pe = !1), $0(e, t, l));
      pe = !!(e.flags & 131072);
    }
  else ((pe = !1), G && t.flags & 1048576 && dm(t, jn, t.index));
  switch (((t.lanes = 0), t.tag)) {
    case 16:
      e: {
        var a = t.pendingProps;
        if (((e = Ul(t.elementType)), (t.type = e), typeof e == "function"))
          dr(e)
            ? ((a = Jl(e, a)), (t.tag = 1), (t = nf(null, t, e, a, l)))
            : ((t.tag = 0), (t = Ec(null, t, e, a, l)));
        else {
          if (e != null) {
            var n = e.$$typeof;
            if (n === Pc) {
              ((t.tag = 11), (t = Io(null, t, e, a, l)));
              break e;
            } else if (n === Ic) {
              ((t.tag = 14), (t = ef(null, t, e, a, l)));
              break e;
            }
          }
          throw ((t = Fs(e) || e), Error(N(306, t, "")));
        }
      }
      return t;
    case 0:
      return Ec(e, t, t.type, t.pendingProps, l);
    case 1:
      return ((a = t.type), (n = Jl(a, t.pendingProps)), nf(e, t, a, n, l));
    case 3:
      e: {
        if ((ku(t, t.stateNode.containerInfo), e === null)) throw Error(N(387));
        a = t.pendingProps;
        var u = t.memoizedState;
        ((n = u.element), mc(e, t), gn(t, a, null, l));
        var i = t.memoizedState;
        if (
          ((a = i.cache),
          tl(t, he, a),
          a !== u.cache && fc(t, [he], l, !0),
          yn(),
          (a = i.element),
          u.isDehydrated)
        )
          if (
            ((u = { element: a, isDehydrated: !1, cache: i.cache }),
            (t.updateQueue.baseState = u),
            (t.memoizedState = u),
            t.flags & 256)
          ) {
            t = uf(e, t, a, l);
            break e;
          } else if (a !== n) {
            ((n = ct(Error(N(424)), t)), _n(n), (t = uf(e, t, a, l)));
            break e;
          } else {
            switch (((e = t.stateNode.containerInfo), e.nodeType)) {
              case 9:
                e = e.body;
                break;
              default:
                e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
            }
            for (
              P = ft(e.firstChild),
                Ne = t,
                G = !0,
                dl = null,
                rt = !0,
                l = vm(t, null, a, l),
                t.child = l;
              l;
            )
              ((l.flags = (l.flags & -3) | 4096), (l = l.sibling));
          }
        else {
          if ((Ql(), a === n)) {
            t = kt(e, t, l);
            break e;
          }
          Ee(e, t, a, l);
        }
        t = t.child;
      }
      return t;
    case 26:
      return (
        Hu(e, t),
        e === null
          ? (l = Of(t.type, null, t.pendingProps, null))
            ? (t.memoizedState = l)
            : G ||
              ((l = t.type),
              (e = t.pendingProps),
              (a = yi(fl.current).createElement(l)),
              (a[Te] = t),
              (a[Ye] = e),
              Re(a, l, e),
              be(a),
              (t.stateNode = a))
          : (t.memoizedState = Of(
              t.type,
              e.memoizedProps,
              t.pendingProps,
              e.memoizedState,
            )),
        null
      );
    case 27:
      return (
        Ws(t),
        e === null &&
          G &&
          ((a = t.stateNode = Ih(t.type, t.pendingProps, fl.current)),
          (Ne = t),
          (rt = !0),
          (n = P),
          Rl(t.type) ? ((Bc = n), (P = ft(a.firstChild))) : (P = n)),
        Ee(e, t, t.pendingProps.children, l),
        Hu(e, t),
        e === null && (t.flags |= 4194304),
        t.child
      );
    case 5:
      return (
        e === null &&
          G &&
          ((n = a = P) &&
            ((a = Rg(a, t.type, t.pendingProps, rt)),
            a !== null
              ? ((t.stateNode = a),
                (Ne = t),
                (P = ft(a.firstChild)),
                (rt = !1),
                (n = !0))
              : (n = !1)),
          n || El(t)),
        Ws(t),
        (n = t.type),
        (u = t.pendingProps),
        (i = e !== null ? e.memoizedProps : null),
        (a = u.children),
        wc(n, u) ? (a = null) : i !== null && wc(n, i) && (t.flags |= 32),
        t.memoizedState !== null &&
          ((n = xr(e, t, G0, null, null, l)), (Mn._currentValue = n)),
        Hu(e, t),
        Ee(e, t, a, l),
        t.child
      );
    case 6:
      return (
        e === null &&
          G &&
          ((e = l = P) &&
            ((l = Og(l, t.pendingProps, rt)),
            l !== null
              ? ((t.stateNode = l), (Ne = t), (P = null), (e = !0))
              : (e = !1)),
          e || El(t)),
        null
      );
    case 13:
      return sh(e, t, l);
    case 4:
      return (
        ku(t, t.stateNode.containerInfo),
        (a = t.pendingProps),
        e === null ? (t.child = Zl(t, null, a, l)) : Ee(e, t, a, l),
        t.child
      );
    case 11:
      return Io(e, t, t.type, t.pendingProps, l);
    case 7:
      return (Ee(e, t, t.pendingProps, l), t.child);
    case 8:
      return (Ee(e, t, t.pendingProps.children, l), t.child);
    case 12:
      return (Ee(e, t, t.pendingProps.children, l), t.child);
    case 10:
      return (
        (a = t.pendingProps),
        tl(t, t.type, a.value),
        Ee(e, t, a.children, l),
        t.child
      );
    case 9:
      return (
        (n = t.type._context),
        (a = t.pendingProps.children),
        Vl(t),
        (n = Ae(n)),
        (a = a(n)),
        (t.flags |= 1),
        Ee(e, t, a, l),
        t.child
      );
    case 14:
      return ef(e, t, t.type, t.pendingProps, l);
    case 15:
      return uh(e, t, t.type, t.pendingProps, l);
    case 19:
      return ch(e, t, l);
    case 31:
      return F0(e, t, l);
    case 22:
      return ih(e, t, l, t.pendingProps);
    case 24:
      return (
        Vl(t),
        (a = Ae(he)),
        e === null
          ? ((n = yr()),
            n === null &&
              ((n = F),
              (u = pr()),
              (n.pooledCache = u),
              u.refCount++,
              u !== null && (n.pooledCacheLanes |= l),
              (n = u)),
            (t.memoizedState = { parent: a, cache: n }),
            vr(t),
            tl(t, he, n))
          : (e.lanes & l && (mc(e, t), gn(t, null, null, l), yn()),
            (n = e.memoizedState),
            (u = t.memoizedState),
            n.parent !== a
              ? ((n = { parent: a, cache: a }),
                (t.memoizedState = n),
                t.lanes === 0 &&
                  (t.memoizedState = t.updateQueue.baseState = n),
                tl(t, he, a))
              : ((a = u.cache),
                tl(t, he, a),
                a !== n.cache && fc(t, [he], l, !0))),
        Ee(e, t, t.pendingProps.children, l),
        t.child
      );
    case 29:
      throw t.pendingProps;
  }
  throw Error(N(156, t.tag));
}
function Dt(e) {
  e.flags |= 4;
}
function Ns(e, t, l, a, n) {
  if (((t = (e.mode & 32) !== 0) && (t = !1), t)) {
    if (((e.flags |= 16777216), (n & 335544128) === n))
      if (e.stateNode.complete) e.flags |= 8192;
      else if (wh()) e.flags |= 8192;
      else throw ((Yl = li), gr);
  } else e.flags &= -16777217;
}
function cf(e, t) {
  if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
  else if (((e.flags |= 16777216), !lp(t)))
    if (wh()) e.flags |= 8192;
    else throw ((Yl = li), gr);
}
function vu(e, t) {
  (t !== null && (e.flags |= 4),
    e.flags & 16384 &&
      ((t = e.tag !== 22 ? Ud() : 536870912), (e.lanes |= t), (za |= t)));
}
function Ia(e, t) {
  if (!G)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var l = null; t !== null; )
          (t.alternate !== null && (l = t), (t = t.sibling));
        l === null ? (e.tail = null) : (l.sibling = null);
        break;
      case "collapsed":
        l = e.tail;
        for (var a = null; l !== null; )
          (l.alternate !== null && (a = l), (l = l.sibling));
        a === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (a.sibling = null);
    }
}
function W(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    l = 0,
    a = 0;
  if (t)
    for (var n = e.child; n !== null; )
      ((l |= n.lanes | n.childLanes),
        (a |= n.subtreeFlags & 65011712),
        (a |= n.flags & 65011712),
        (n.return = e),
        (n = n.sibling));
  else
    for (n = e.child; n !== null; )
      ((l |= n.lanes | n.childLanes),
        (a |= n.subtreeFlags),
        (a |= n.flags),
        (n.return = e),
        (n = n.sibling));
  return ((e.subtreeFlags |= a), (e.childLanes = l), t);
}
function W0(e, t, l) {
  var a = t.pendingProps;
  switch ((hr(t), t.tag)) {
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return (W(t), null);
    case 1:
      return (W(t), null);
    case 3:
      return (
        (l = t.stateNode),
        (a = null),
        e !== null && (a = e.memoizedState.cache),
        t.memoizedState.cache !== a && (t.flags |= 2048),
        Xt(he),
        Na(),
        l.pendingContext &&
          ((l.context = l.pendingContext), (l.pendingContext = null)),
        (e === null || e.child === null) &&
          (ea(t)
            ? Dt(t)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), ps())),
        W(t),
        null
      );
    case 26:
      var n = t.type,
        u = t.memoizedState;
      return (
        e === null
          ? (Dt(t),
            u !== null ? (W(t), cf(t, u)) : (W(t), Ns(t, n, null, a, l)))
          : u
            ? u !== e.memoizedState
              ? (Dt(t), W(t), cf(t, u))
              : (W(t), (t.flags &= -16777217))
            : ((e = e.memoizedProps),
              e !== a && Dt(t),
              W(t),
              Ns(t, n, e, a, l)),
        null
      );
    case 27:
      if (
        (Fu(t),
        (l = fl.current),
        (n = t.type),
        e !== null && t.stateNode != null)
      )
        e.memoizedProps !== a && Dt(t);
      else {
        if (!a) {
          if (t.stateNode === null) throw Error(N(166));
          return (W(t), null);
        }
        ((e = At.current),
          ea(t) ? Ho(t) : ((e = Ih(n, a, l)), (t.stateNode = e), Dt(t)));
      }
      return (W(t), null);
    case 5:
      if ((Fu(t), (n = t.type), e !== null && t.stateNode != null))
        e.memoizedProps !== a && Dt(t);
      else {
        if (!a) {
          if (t.stateNode === null) throw Error(N(166));
          return (W(t), null);
        }
        if (((u = At.current), ea(t))) Ho(t);
        else {
          var i = yi(fl.current);
          switch (u) {
            case 1:
              u = i.createElementNS("http://www.w3.org/2000/svg", n);
              break;
            case 2:
              u = i.createElementNS("http://www.w3.org/1998/Math/MathML", n);
              break;
            default:
              switch (n) {
                case "svg":
                  u = i.createElementNS("http://www.w3.org/2000/svg", n);
                  break;
                case "math":
                  u = i.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    n,
                  );
                  break;
                case "script":
                  ((u = i.createElement("div")),
                    (u.innerHTML = "<script><\/script>"),
                    (u = u.removeChild(u.firstChild)));
                  break;
                case "select":
                  ((u =
                    typeof a.is == "string"
                      ? i.createElement("select", { is: a.is })
                      : i.createElement("select")),
                    a.multiple
                      ? (u.multiple = !0)
                      : a.size && (u.size = a.size));
                  break;
                default:
                  u =
                    typeof a.is == "string"
                      ? i.createElement(n, { is: a.is })
                      : i.createElement(n);
              }
          }
          ((u[Te] = t), (u[Ye] = a));
          e: for (i = t.child; i !== null; ) {
            if (i.tag === 5 || i.tag === 6) u.appendChild(i.stateNode);
            else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
              ((i.child.return = i), (i = i.child));
              continue;
            }
            if (i === t) break e;
            for (; i.sibling === null; ) {
              if (i.return === null || i.return === t) break e;
              i = i.return;
            }
            ((i.sibling.return = i.return), (i = i.sibling));
          }
          t.stateNode = u;
          e: switch ((Re(u, n, a), n)) {
            case "button":
            case "input":
            case "select":
            case "textarea":
              a = !!a.autoFocus;
              break e;
            case "img":
              a = !0;
              break e;
            default:
              a = !1;
          }
          a && Dt(t);
        }
      }
      return (
        W(t),
        Ns(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, l),
        null
      );
    case 6:
      if (e && t.stateNode != null) e.memoizedProps !== a && Dt(t);
      else {
        if (typeof a != "string" && t.stateNode === null) throw Error(N(166));
        if (((e = fl.current), ea(t))) {
          if (
            ((e = t.stateNode),
            (l = t.memoizedProps),
            (a = null),
            (n = Ne),
            n !== null)
          )
            switch (n.tag) {
              case 27:
              case 5:
                a = n.memoizedProps;
            }
          ((e[Te] = t),
            (e = !!(
              e.nodeValue === l ||
              (a !== null && a.suppressHydrationWarning === !0) ||
              Fh(e.nodeValue, l)
            )),
            e || El(t, !0));
        } else ((e = yi(e).createTextNode(a)), (e[Te] = t), (t.stateNode = e));
      }
      return (W(t), null);
    case 31:
      if (((l = t.memoizedState), e === null || e.memoizedState !== null)) {
        if (((a = ea(t)), l !== null)) {
          if (e === null) {
            if (!a) throw Error(N(318));
            if (
              ((e = t.memoizedState),
              (e = e !== null ? e.dehydrated : null),
              !e)
            )
              throw Error(N(557));
            e[Te] = t;
          } else
            (Ql(),
              !(t.flags & 128) && (t.memoizedState = null),
              (t.flags |= 4));
          (W(t), (e = !1));
        } else
          ((l = ps()),
            e !== null &&
              e.memoizedState !== null &&
              (e.memoizedState.hydrationErrors = l),
            (e = !0));
        if (!e) return t.flags & 256 ? (Ve(t), t) : (Ve(t), null);
        if (t.flags & 128) throw Error(N(558));
      }
      return (W(t), null);
    case 13:
      if (
        ((a = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (((n = ea(t)), a !== null && a.dehydrated !== null)) {
          if (e === null) {
            if (!n) throw Error(N(318));
            if (
              ((n = t.memoizedState),
              (n = n !== null ? n.dehydrated : null),
              !n)
            )
              throw Error(N(317));
            n[Te] = t;
          } else
            (Ql(),
              !(t.flags & 128) && (t.memoizedState = null),
              (t.flags |= 4));
          (W(t), (n = !1));
        } else
          ((n = ps()),
            e !== null &&
              e.memoizedState !== null &&
              (e.memoizedState.hydrationErrors = n),
            (n = !0));
        if (!n) return t.flags & 256 ? (Ve(t), t) : (Ve(t), null);
      }
      return (
        Ve(t),
        t.flags & 128
          ? ((t.lanes = l), t)
          : ((l = a !== null),
            (e = e !== null && e.memoizedState !== null),
            l &&
              ((a = t.child),
              (n = null),
              a.alternate !== null &&
                a.alternate.memoizedState !== null &&
                a.alternate.memoizedState.cachePool !== null &&
                (n = a.alternate.memoizedState.cachePool.pool),
              (u = null),
              a.memoizedState !== null &&
                a.memoizedState.cachePool !== null &&
                (u = a.memoizedState.cachePool.pool),
              u !== n && (a.flags |= 2048)),
            l !== e && l && (t.child.flags |= 8192),
            vu(t, t.updateQueue),
            W(t),
            null)
      );
    case 4:
      return (Na(), e === null && Gr(t.stateNode.containerInfo), W(t), null);
    case 10:
      return (Xt(t.type), W(t), null);
    case 19:
      if ((Se(se), (a = t.memoizedState), a === null)) return (W(t), null);
      if (((n = (t.flags & 128) !== 0), (u = a.rendering), u === null))
        if (n) Ia(a, !1);
        else {
          if (ie !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((u = ni(e)), u !== null)) {
                for (
                  t.flags |= 128,
                    Ia(a, !1),
                    e = u.updateQueue,
                    t.updateQueue = e,
                    vu(t, e),
                    t.subtreeFlags = 0,
                    e = l,
                    l = t.child;
                  l !== null;
                )
                  (om(l, e), (l = l.sibling));
                return (
                  $(se, (se.current & 1) | 2),
                  G && Ht(t, a.treeForkCount),
                  t.child
                );
              }
              e = e.sibling;
            }
          a.tail !== null &&
            Je() > oi &&
            ((t.flags |= 128), (n = !0), Ia(a, !1), (t.lanes = 4194304));
        }
      else {
        if (!n)
          if (((e = ni(u)), e !== null)) {
            if (
              ((t.flags |= 128),
              (n = !0),
              (e = e.updateQueue),
              (t.updateQueue = e),
              vu(t, e),
              Ia(a, !0),
              a.tail === null && a.tailMode === "hidden" && !u.alternate && !G)
            )
              return (W(t), null);
          } else
            2 * Je() - a.renderingStartTime > oi &&
              l !== 536870912 &&
              ((t.flags |= 128), (n = !0), Ia(a, !1), (t.lanes = 4194304));
        a.isBackwards
          ? ((u.sibling = t.child), (t.child = u))
          : ((e = a.last),
            e !== null ? (e.sibling = u) : (t.child = u),
            (a.last = u));
      }
      return a.tail !== null
        ? ((e = a.tail),
          (a.rendering = e),
          (a.tail = e.sibling),
          (a.renderingStartTime = Je()),
          (e.sibling = null),
          (l = se.current),
          $(se, n ? (l & 1) | 2 : l & 1),
          G && Ht(t, a.treeForkCount),
          e)
        : (W(t), null);
    case 22:
    case 23:
      return (
        Ve(t),
        br(),
        (a = t.memoizedState !== null),
        e !== null
          ? (e.memoizedState !== null) !== a && (t.flags |= 8192)
          : a && (t.flags |= 8192),
        a
          ? l & 536870912 &&
            !(t.flags & 128) &&
            (W(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : W(t),
        (l = t.updateQueue),
        l !== null && vu(t, l.retryQueue),
        (l = null),
        e !== null &&
          e.memoizedState !== null &&
          e.memoizedState.cachePool !== null &&
          (l = e.memoizedState.cachePool.pool),
        (a = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (a = t.memoizedState.cachePool.pool),
        a !== l && (t.flags |= 2048),
        e !== null && Se(ql),
        null
      );
    case 24:
      return (
        (l = null),
        e !== null && (l = e.memoizedState.cache),
        t.memoizedState.cache !== l && (t.flags |= 2048),
        Xt(he),
        W(t),
        null
      );
    case 25:
      return null;
    case 30:
      return null;
  }
  throw Error(N(156, t.tag));
}
function P0(e, t) {
  switch ((hr(t), t.tag)) {
    case 1:
      return (
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        Xt(he),
        Na(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 26:
    case 27:
    case 5:
      return (Fu(t), null);
    case 31:
      if (t.memoizedState !== null) {
        if ((Ve(t), t.alternate === null)) throw Error(N(340));
        Ql();
      }
      return (
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 13:
      if ((Ve(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
        if (t.alternate === null) throw Error(N(340));
        Ql();
      }
      return (
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return (Se(se), null);
    case 4:
      return (Na(), null);
    case 10:
      return (Xt(t.type), null);
    case 22:
    case 23:
      return (
        Ve(t),
        br(),
        e !== null && Se(ql),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 24:
      return (Xt(he), null);
    case 25:
      return null;
    default:
      return null;
  }
}
function oh(e, t) {
  switch ((hr(t), t.tag)) {
    case 3:
      (Xt(he), Na());
      break;
    case 26:
    case 27:
    case 5:
      Fu(t);
      break;
    case 4:
      Na();
      break;
    case 31:
      t.memoizedState !== null && Ve(t);
      break;
    case 13:
      Ve(t);
      break;
    case 19:
      Se(se);
      break;
    case 10:
      Xt(t.type);
      break;
    case 22:
    case 23:
      (Ve(t), br(), e !== null && Se(ql));
      break;
    case 24:
      Xt(he);
  }
}
function kn(e, t) {
  try {
    var l = t.updateQueue,
      a = l !== null ? l.lastEffect : null;
    if (a !== null) {
      var n = a.next;
      l = n;
      do {
        if ((l.tag & e) === e) {
          a = void 0;
          var u = l.create,
            i = l.inst;
          ((a = u()), (i.destroy = a));
        }
        l = l.next;
      } while (l !== n);
    }
  } catch (s) {
    K(t, t.return, s);
  }
}
function Tl(e, t, l) {
  try {
    var a = t.updateQueue,
      n = a !== null ? a.lastEffect : null;
    if (n !== null) {
      var u = n.next;
      a = u;
      do {
        if ((a.tag & e) === e) {
          var i = a.inst,
            s = i.destroy;
          if (s !== void 0) {
            ((i.destroy = void 0), (n = t));
            var c = l,
              r = s;
            try {
              r();
            } catch (o) {
              K(n, c, o);
            }
          }
        }
        a = a.next;
      } while (a !== u);
    }
  } catch (o) {
    K(t, t.return, o);
  }
}
function fh(e) {
  var t = e.updateQueue;
  if (t !== null) {
    var l = e.stateNode;
    try {
      Sm(t, l);
    } catch (a) {
      K(e, e.return, a);
    }
  }
}
function dh(e, t, l) {
  ((l.props = Jl(e.type, e.memoizedProps)), (l.state = e.memoizedState));
  try {
    l.componentWillUnmount();
  } catch (a) {
    K(e, t, a);
  }
}
function bn(e, t) {
  try {
    var l = e.ref;
    if (l !== null) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          var a = e.stateNode;
          break;
        case 30:
          a = e.stateNode;
          break;
        default:
          a = e.stateNode;
      }
      typeof l == "function" ? (e.refCleanup = l(a)) : (l.current = a);
    }
  } catch (n) {
    K(e, t, n);
  }
}
function Nt(e, t) {
  var l = e.ref,
    a = e.refCleanup;
  if (l !== null)
    if (typeof a == "function")
      try {
        a();
      } catch (n) {
        K(e, t, n);
      } finally {
        ((e.refCleanup = null),
          (e = e.alternate),
          e != null && (e.refCleanup = null));
      }
    else if (typeof l == "function")
      try {
        l(null);
      } catch (n) {
        K(e, t, n);
      }
    else l.current = null;
}
function mh(e) {
  var t = e.type,
    l = e.memoizedProps,
    a = e.stateNode;
  try {
    e: switch (t) {
      case "button":
      case "input":
      case "select":
      case "textarea":
        l.autoFocus && a.focus();
        break e;
      case "img":
        l.src ? (a.src = l.src) : l.srcSet && (a.srcset = l.srcSet);
    }
  } catch (n) {
    K(e, e.return, n);
  }
}
function As(e, t, l) {
  try {
    var a = e.stateNode;
    (Sg(a, e.type, l, t), (a[Ye] = t));
  } catch (n) {
    K(e, e.return, n);
  }
}
function hh(e) {
  return (
    e.tag === 5 ||
    e.tag === 3 ||
    e.tag === 26 ||
    (e.tag === 27 && Rl(e.type)) ||
    e.tag === 4
  );
}
function Rs(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || hh(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
    ) {
      if (
        (e.tag === 27 && Rl(e.type)) ||
        e.flags & 2 ||
        e.child === null ||
        e.tag === 4
      )
        continue e;
      ((e.child.return = e), (e = e.child));
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Nc(e, t, l) {
  var a = e.tag;
  if (a === 5 || a === 6)
    ((e = e.stateNode),
      t
        ? (l.nodeType === 9
            ? l.body
            : l.nodeName === "HTML"
              ? l.ownerDocument.body
              : l
          ).insertBefore(e, t)
        : ((t =
            l.nodeType === 9
              ? l.body
              : l.nodeName === "HTML"
                ? l.ownerDocument.body
                : l),
          t.appendChild(e),
          (l = l._reactRootContainer),
          l != null || t.onclick !== null || (t.onclick = qt)));
  else if (
    a !== 4 &&
    (a === 27 && Rl(e.type) && ((l = e.stateNode), (t = null)),
    (e = e.child),
    e !== null)
  )
    for (Nc(e, t, l), e = e.sibling; e !== null; )
      (Nc(e, t, l), (e = e.sibling));
}
function ri(e, t, l) {
  var a = e.tag;
  if (a === 5 || a === 6)
    ((e = e.stateNode), t ? l.insertBefore(e, t) : l.appendChild(e));
  else if (
    a !== 4 &&
    (a === 27 && Rl(e.type) && (l = e.stateNode), (e = e.child), e !== null)
  )
    for (ri(e, t, l), e = e.sibling; e !== null; )
      (ri(e, t, l), (e = e.sibling));
}
function ph(e) {
  var t = e.stateNode,
    l = e.memoizedProps;
  try {
    for (var a = e.type, n = t.attributes; n.length; )
      t.removeAttributeNode(n[0]);
    (Re(t, a, l), (t[Te] = e), (t[Ye] = l));
  } catch (u) {
    K(e, e.return, u);
  }
}
var Bt = !1,
  me = !1,
  Os = !1,
  rf = typeof WeakSet == "function" ? WeakSet : Set,
  ve = null;
function I0(e, t) {
  if (((e = e.containerInfo), (Cc = Si), (e = lm(e)), rr(e))) {
    if ("selectionStart" in e)
      var l = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        l = ((l = e.ownerDocument) && l.defaultView) || window;
        var a = l.getSelection && l.getSelection();
        if (a && a.rangeCount !== 0) {
          l = a.anchorNode;
          var n = a.anchorOffset,
            u = a.focusNode;
          a = a.focusOffset;
          try {
            (l.nodeType, u.nodeType);
          } catch {
            l = null;
            break e;
          }
          var i = 0,
            s = -1,
            c = -1,
            r = 0,
            o = 0,
            d = e,
            p = null;
          t: for (;;) {
            for (
              var g;
              d !== l || (n !== 0 && d.nodeType !== 3) || (s = i + n),
                d !== u || (a !== 0 && d.nodeType !== 3) || (c = i + a),
                d.nodeType === 3 && (i += d.nodeValue.length),
                (g = d.firstChild) !== null;
            )
              ((p = d), (d = g));
            for (;;) {
              if (d === e) break t;
              if (
                (p === l && ++r === n && (s = i),
                p === u && ++o === a && (c = i),
                (g = d.nextSibling) !== null)
              )
                break;
              ((d = p), (p = d.parentNode));
            }
            d = g;
          }
          l = s === -1 || c === -1 ? null : { start: s, end: c };
        } else l = null;
      }
    l = l || { start: 0, end: 0 };
  } else l = null;
  for (
    Dc = { focusedElem: e, selectionRange: l }, Si = !1, ve = t;
    ve !== null;
  )
    if (((t = ve), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      ((e.return = t), (ve = e));
    else
      for (; ve !== null; ) {
        switch (((t = ve), (u = t.alternate), (e = t.flags), t.tag)) {
          case 0:
            if (
              e & 4 &&
              ((e = t.updateQueue),
              (e = e !== null ? e.events : null),
              e !== null)
            )
              for (l = 0; l < e.length; l++)
                ((n = e[l]), (n.ref.impl = n.nextImpl));
            break;
          case 11:
          case 15:
            break;
          case 1:
            if (e & 1024 && u !== null) {
              ((e = void 0),
                (l = t),
                (n = u.memoizedProps),
                (u = u.memoizedState),
                (a = l.stateNode));
              try {
                var y = Jl(l.type, n);
                ((e = a.getSnapshotBeforeUpdate(y, u)),
                  (a.__reactInternalSnapshotBeforeUpdate = e));
              } catch (b) {
                K(l, l.return, b);
              }
            }
            break;
          case 3:
            if (e & 1024) {
              if (((e = t.stateNode.containerInfo), (l = e.nodeType), l === 9))
                Uc(e);
              else if (l === 1)
                switch (e.nodeName) {
                  case "HEAD":
                  case "HTML":
                  case "BODY":
                    Uc(e);
                    break;
                  default:
                    e.textContent = "";
                }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          default:
            if (e & 1024) throw Error(N(163));
        }
        if (((e = t.sibling), e !== null)) {
          ((e.return = t.return), (ve = e));
          break;
        }
        ve = t.return;
      }
}
function yh(e, t, l) {
  var a = l.flags;
  switch (l.tag) {
    case 0:
    case 11:
    case 15:
      (Ut(e, l), a & 4 && kn(5, l));
      break;
    case 1:
      if ((Ut(e, l), a & 4))
        if (((e = l.stateNode), t === null))
          try {
            e.componentDidMount();
          } catch (i) {
            K(l, l.return, i);
          }
        else {
          var n = Jl(l.type, t.memoizedProps);
          t = t.memoizedState;
          try {
            e.componentDidUpdate(n, t, e.__reactInternalSnapshotBeforeUpdate);
          } catch (i) {
            K(l, l.return, i);
          }
        }
      (a & 64 && fh(l), a & 512 && bn(l, l.return));
      break;
    case 3:
      if ((Ut(e, l), a & 64 && ((e = l.updateQueue), e !== null))) {
        if (((t = null), l.child !== null))
          switch (l.child.tag) {
            case 27:
            case 5:
              t = l.child.stateNode;
              break;
            case 1:
              t = l.child.stateNode;
          }
        try {
          Sm(e, t);
        } catch (i) {
          K(l, l.return, i);
        }
      }
      break;
    case 27:
      t === null && a & 4 && ph(l);
    case 26:
    case 5:
      (Ut(e, l), t === null && a & 4 && mh(l), a & 512 && bn(l, l.return));
      break;
    case 12:
      Ut(e, l);
      break;
    case 31:
      (Ut(e, l), a & 4 && bh(e, l));
      break;
    case 13:
      (Ut(e, l),
        a & 4 && Sh(e, l),
        a & 64 &&
          ((e = l.memoizedState),
          e !== null &&
            ((e = e.dehydrated),
            e !== null && ((l = cg.bind(null, l)), jg(e, l)))));
      break;
    case 22:
      if (((a = l.memoizedState !== null || Bt), !a)) {
        ((t = (t !== null && t.memoizedState !== null) || me), (n = Bt));
        var u = me;
        ((Bt = a),
          (me = t) && !u ? Mt(e, l, (l.subtreeFlags & 8772) !== 0) : Ut(e, l),
          (Bt = n),
          (me = u));
      }
      break;
    case 30:
      break;
    default:
      Ut(e, l);
  }
}
function gh(e) {
  var t = e.alternate;
  (t !== null && ((e.alternate = null), gh(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 && ((t = e.stateNode), t !== null && ar(t)),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null));
}
var ae = null,
  Me = !1;
function wt(e, t, l) {
  for (l = l.child; l !== null; ) (vh(e, t, l), (l = l.sibling));
}
function vh(e, t, l) {
  if (ke && typeof ke.onCommitFiberUnmount == "function")
    try {
      ke.onCommitFiberUnmount(Gn, l);
    } catch {}
  switch (l.tag) {
    case 26:
      (me || Nt(l, t),
        wt(e, t, l),
        l.memoizedState
          ? l.memoizedState.count--
          : l.stateNode && ((l = l.stateNode), l.parentNode.removeChild(l)));
      break;
    case 27:
      me || Nt(l, t);
      var a = ae,
        n = Me;
      (Rl(l.type) && ((ae = l.stateNode), (Me = !1)),
        wt(e, t, l),
        Tn(l.stateNode),
        (ae = a),
        (Me = n));
      break;
    case 5:
      me || Nt(l, t);
    case 6:
      if (
        ((a = ae),
        (n = Me),
        (ae = null),
        wt(e, t, l),
        (ae = a),
        (Me = n),
        ae !== null)
      )
        if (Me)
          try {
            (ae.nodeType === 9
              ? ae.body
              : ae.nodeName === "HTML"
                ? ae.ownerDocument.body
                : ae
            ).removeChild(l.stateNode);
          } catch (u) {
            K(l, t, u);
          }
        else
          try {
            ae.removeChild(l.stateNode);
          } catch (u) {
            K(l, t, u);
          }
      break;
    case 18:
      ae !== null &&
        (Me
          ? ((e = ae),
            Ef(
              e.nodeType === 9
                ? e.body
                : e.nodeName === "HTML"
                  ? e.ownerDocument.body
                  : e,
              l.stateNode,
            ),
            Ua(e))
          : Ef(ae, l.stateNode));
      break;
    case 4:
      ((a = ae),
        (n = Me),
        (ae = l.stateNode.containerInfo),
        (Me = !0),
        wt(e, t, l),
        (ae = a),
        (Me = n));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      (Tl(2, l, t), me || Tl(4, l, t), wt(e, t, l));
      break;
    case 1:
      (me ||
        (Nt(l, t),
        (a = l.stateNode),
        typeof a.componentWillUnmount == "function" && dh(l, t, a)),
        wt(e, t, l));
      break;
    case 21:
      wt(e, t, l);
      break;
    case 22:
      ((me = (a = me) || l.memoizedState !== null), wt(e, t, l), (me = a));
      break;
    default:
      wt(e, t, l);
  }
}
function bh(e, t) {
  if (
    t.memoizedState === null &&
    ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
  ) {
    e = e.dehydrated;
    try {
      Ua(e);
    } catch (l) {
      K(t, t.return, l);
    }
  }
}
function Sh(e, t) {
  if (
    t.memoizedState === null &&
    ((e = t.alternate),
    e !== null &&
      ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
  )
    try {
      Ua(e);
    } catch (l) {
      K(t, t.return, l);
    }
}
function eg(e) {
  switch (e.tag) {
    case 31:
    case 13:
    case 19:
      var t = e.stateNode;
      return (t === null && (t = e.stateNode = new rf()), t);
    case 22:
      return (
        (e = e.stateNode),
        (t = e._retryCache),
        t === null && (t = e._retryCache = new rf()),
        t
      );
    default:
      throw Error(N(435, e.tag));
  }
}
function bu(e, t) {
  var l = eg(e);
  t.forEach(function (a) {
    if (!l.has(a)) {
      l.add(a);
      var n = rg.bind(null, e, a);
      a.then(n, n);
    }
  });
}
function we(e, t) {
  var l = t.deletions;
  if (l !== null)
    for (var a = 0; a < l.length; a++) {
      var n = l[a],
        u = e,
        i = t,
        s = i;
      e: for (; s !== null; ) {
        switch (s.tag) {
          case 27:
            if (Rl(s.type)) {
              ((ae = s.stateNode), (Me = !1));
              break e;
            }
            break;
          case 5:
            ((ae = s.stateNode), (Me = !1));
            break e;
          case 3:
          case 4:
            ((ae = s.stateNode.containerInfo), (Me = !0));
            break e;
        }
        s = s.return;
      }
      if (ae === null) throw Error(N(160));
      (vh(u, i, n),
        (ae = null),
        (Me = !1),
        (u = n.alternate),
        u !== null && (u.return = null),
        (n.return = null));
    }
  if (t.subtreeFlags & 13886)
    for (t = t.child; t !== null; ) (xh(t, e), (t = t.sibling));
}
var yt = null;
function xh(e, t) {
  var l = e.alternate,
    a = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      (we(t, e),
        Ue(e),
        a & 4 && (Tl(3, e, e.return), kn(3, e), Tl(5, e, e.return)));
      break;
    case 1:
      (we(t, e),
        Ue(e),
        a & 512 && (me || l === null || Nt(l, l.return)),
        a & 64 &&
          Bt &&
          ((e = e.updateQueue),
          e !== null &&
            ((a = e.callbacks),
            a !== null &&
              ((l = e.shared.hiddenCallbacks),
              (e.shared.hiddenCallbacks = l === null ? a : l.concat(a))))));
      break;
    case 26:
      var n = yt;
      if (
        (we(t, e),
        Ue(e),
        a & 512 && (me || l === null || Nt(l, l.return)),
        a & 4)
      ) {
        var u = l !== null ? l.memoizedState : null;
        if (((a = e.memoizedState), l === null))
          if (a === null)
            if (e.stateNode === null) {
              e: {
                ((a = e.type),
                  (l = e.memoizedProps),
                  (n = n.ownerDocument || n));
                t: switch (a) {
                  case "title":
                    ((u = n.getElementsByTagName("title")[0]),
                      (!u ||
                        u[Vn] ||
                        u[Te] ||
                        u.namespaceURI === "http://www.w3.org/2000/svg" ||
                        u.hasAttribute("itemprop")) &&
                        ((u = n.createElement(a)),
                        n.head.insertBefore(
                          u,
                          n.querySelector("head > title"),
                        )),
                      Re(u, a, l),
                      (u[Te] = e),
                      be(u),
                      (a = u));
                    break e;
                  case "link":
                    var i = _f("link", "href", n).get(a + (l.href || ""));
                    if (i) {
                      for (var s = 0; s < i.length; s++)
                        if (
                          ((u = i[s]),
                          u.getAttribute("href") ===
                            (l.href == null || l.href === "" ? null : l.href) &&
                            u.getAttribute("rel") ===
                              (l.rel == null ? null : l.rel) &&
                            u.getAttribute("title") ===
                              (l.title == null ? null : l.title) &&
                            u.getAttribute("crossorigin") ===
                              (l.crossOrigin == null ? null : l.crossOrigin))
                        ) {
                          i.splice(s, 1);
                          break t;
                        }
                    }
                    ((u = n.createElement(a)),
                      Re(u, a, l),
                      n.head.appendChild(u));
                    break;
                  case "meta":
                    if (
                      (i = _f("meta", "content", n).get(a + (l.content || "")))
                    ) {
                      for (s = 0; s < i.length; s++)
                        if (
                          ((u = i[s]),
                          u.getAttribute("content") ===
                            (l.content == null ? null : "" + l.content) &&
                            u.getAttribute("name") ===
                              (l.name == null ? null : l.name) &&
                            u.getAttribute("property") ===
                              (l.property == null ? null : l.property) &&
                            u.getAttribute("http-equiv") ===
                              (l.httpEquiv == null ? null : l.httpEquiv) &&
                            u.getAttribute("charset") ===
                              (l.charSet == null ? null : l.charSet))
                        ) {
                          i.splice(s, 1);
                          break t;
                        }
                    }
                    ((u = n.createElement(a)),
                      Re(u, a, l),
                      n.head.appendChild(u));
                    break;
                  default:
                    throw Error(N(468, a));
                }
                ((u[Te] = e), be(u), (a = u));
              }
              e.stateNode = a;
            } else zf(n, e.type, e.stateNode);
          else e.stateNode = jf(n, a, e.memoizedProps);
        else
          u !== a
            ? (u === null
                ? l.stateNode !== null &&
                  ((l = l.stateNode), l.parentNode.removeChild(l))
                : u.count--,
              a === null
                ? zf(n, e.type, e.stateNode)
                : jf(n, a, e.memoizedProps))
            : a === null &&
              e.stateNode !== null &&
              As(e, e.memoizedProps, l.memoizedProps);
      }
      break;
    case 27:
      (we(t, e),
        Ue(e),
        a & 512 && (me || l === null || Nt(l, l.return)),
        l !== null && a & 4 && As(e, e.memoizedProps, l.memoizedProps));
      break;
    case 5:
      if (
        (we(t, e),
        Ue(e),
        a & 512 && (me || l === null || Nt(l, l.return)),
        e.flags & 32)
      ) {
        n = e.stateNode;
        try {
          Ra(n, "");
        } catch (y) {
          K(e, e.return, y);
        }
      }
      (a & 4 &&
        e.stateNode != null &&
        ((n = e.memoizedProps), As(e, n, l !== null ? l.memoizedProps : n)),
        a & 1024 && (Os = !0));
      break;
    case 6:
      if ((we(t, e), Ue(e), a & 4)) {
        if (e.stateNode === null) throw Error(N(162));
        ((a = e.memoizedProps), (l = e.stateNode));
        try {
          l.nodeValue = a;
        } catch (y) {
          K(e, e.return, y);
        }
      }
      break;
    case 3:
      if (
        ((qu = null),
        (n = yt),
        (yt = gi(t.containerInfo)),
        we(t, e),
        (yt = n),
        Ue(e),
        a & 4 && l !== null && l.memoizedState.isDehydrated)
      )
        try {
          Ua(t.containerInfo);
        } catch (y) {
          K(e, e.return, y);
        }
      Os && ((Os = !1), Eh(e));
      break;
    case 4:
      ((a = yt),
        (yt = gi(e.stateNode.containerInfo)),
        we(t, e),
        Ue(e),
        (yt = a));
      break;
    case 12:
      (we(t, e), Ue(e));
      break;
    case 31:
      (we(t, e),
        Ue(e),
        a & 4 &&
          ((a = e.updateQueue),
          a !== null && ((e.updateQueue = null), bu(e, a))));
      break;
    case 13:
      (we(t, e),
        Ue(e),
        e.child.flags & 8192 &&
          (e.memoizedState !== null) !=
            (l !== null && l.memoizedState !== null) &&
          (Li = Je()),
        a & 4 &&
          ((a = e.updateQueue),
          a !== null && ((e.updateQueue = null), bu(e, a))));
      break;
    case 22:
      n = e.memoizedState !== null;
      var c = l !== null && l.memoizedState !== null,
        r = Bt,
        o = me;
      if (
        ((Bt = r || n),
        (me = o || c),
        we(t, e),
        (me = o),
        (Bt = r),
        Ue(e),
        a & 8192)
      )
        e: for (
          t = e.stateNode,
            t._visibility = n ? t._visibility & -2 : t._visibility | 1,
            n && (l === null || c || Bt || me || Ml(e)),
            l = null,
            t = e;
          ;
        ) {
          if (t.tag === 5 || t.tag === 26) {
            if (l === null) {
              c = l = t;
              try {
                if (((u = c.stateNode), n))
                  ((i = u.style),
                    typeof i.setProperty == "function"
                      ? i.setProperty("display", "none", "important")
                      : (i.display = "none"));
                else {
                  s = c.stateNode;
                  var d = c.memoizedProps.style,
                    p =
                      d != null && d.hasOwnProperty("display")
                        ? d.display
                        : null;
                  s.style.display =
                    p == null || typeof p == "boolean" ? "" : ("" + p).trim();
                }
              } catch (y) {
                K(c, c.return, y);
              }
            }
          } else if (t.tag === 6) {
            if (l === null) {
              c = t;
              try {
                c.stateNode.nodeValue = n ? "" : c.memoizedProps;
              } catch (y) {
                K(c, c.return, y);
              }
            }
          } else if (t.tag === 18) {
            if (l === null) {
              c = t;
              try {
                var g = c.stateNode;
                n ? Tf(g, !0) : Tf(c.stateNode, !1);
              } catch (y) {
                K(c, c.return, y);
              }
            }
          } else if (
            ((t.tag !== 22 && t.tag !== 23) ||
              t.memoizedState === null ||
              t === e) &&
            t.child !== null
          ) {
            ((t.child.return = t), (t = t.child));
            continue;
          }
          if (t === e) break e;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) break e;
            (l === t && (l = null), (t = t.return));
          }
          (l === t && (l = null),
            (t.sibling.return = t.return),
            (t = t.sibling));
        }
      a & 4 &&
        ((a = e.updateQueue),
        a !== null &&
          ((l = a.retryQueue),
          l !== null && ((a.retryQueue = null), bu(e, l))));
      break;
    case 19:
      (we(t, e),
        Ue(e),
        a & 4 &&
          ((a = e.updateQueue),
          a !== null && ((e.updateQueue = null), bu(e, a))));
      break;
    case 30:
      break;
    case 21:
      break;
    default:
      (we(t, e), Ue(e));
  }
}
function Ue(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      for (var l, a = e.return; a !== null; ) {
        if (hh(a)) {
          l = a;
          break;
        }
        a = a.return;
      }
      if (l == null) throw Error(N(160));
      switch (l.tag) {
        case 27:
          var n = l.stateNode,
            u = Rs(e);
          ri(e, u, n);
          break;
        case 5:
          var i = l.stateNode;
          l.flags & 32 && (Ra(i, ""), (l.flags &= -33));
          var s = Rs(e);
          ri(e, s, i);
          break;
        case 3:
        case 4:
          var c = l.stateNode.containerInfo,
            r = Rs(e);
          Nc(e, r, c);
          break;
        default:
          throw Error(N(161));
      }
    } catch (o) {
      K(e, e.return, o);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Eh(e) {
  if (e.subtreeFlags & 1024)
    for (e = e.child; e !== null; ) {
      var t = e;
      (Eh(t),
        t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
        (e = e.sibling));
    }
}
function Ut(e, t) {
  if (t.subtreeFlags & 8772)
    for (t = t.child; t !== null; ) (yh(e, t.alternate, t), (t = t.sibling));
}
function Ml(e) {
  for (e = e.child; e !== null; ) {
    var t = e;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (Tl(4, t, t.return), Ml(t));
        break;
      case 1:
        Nt(t, t.return);
        var l = t.stateNode;
        (typeof l.componentWillUnmount == "function" && dh(t, t.return, l),
          Ml(t));
        break;
      case 27:
        Tn(t.stateNode);
      case 26:
      case 5:
        (Nt(t, t.return), Ml(t));
        break;
      case 22:
        t.memoizedState === null && Ml(t);
        break;
      case 30:
        Ml(t);
        break;
      default:
        Ml(t);
    }
    e = e.sibling;
  }
}
function Mt(e, t, l) {
  for (l = l && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
    var a = t.alternate,
      n = e,
      u = t,
      i = u.flags;
    switch (u.tag) {
      case 0:
      case 11:
      case 15:
        (Mt(n, u, l), kn(4, u));
        break;
      case 1:
        if (
          (Mt(n, u, l),
          (a = u),
          (n = a.stateNode),
          typeof n.componentDidMount == "function")
        )
          try {
            n.componentDidMount();
          } catch (r) {
            K(a, a.return, r);
          }
        if (((a = u), (n = a.updateQueue), n !== null)) {
          var s = a.stateNode;
          try {
            var c = n.shared.hiddenCallbacks;
            if (c !== null)
              for (n.shared.hiddenCallbacks = null, n = 0; n < c.length; n++)
                bm(c[n], s);
          } catch (r) {
            K(a, a.return, r);
          }
        }
        (l && i & 64 && fh(u), bn(u, u.return));
        break;
      case 27:
        ph(u);
      case 26:
      case 5:
        (Mt(n, u, l), l && a === null && i & 4 && mh(u), bn(u, u.return));
        break;
      case 12:
        Mt(n, u, l);
        break;
      case 31:
        (Mt(n, u, l), l && i & 4 && bh(n, u));
        break;
      case 13:
        (Mt(n, u, l), l && i & 4 && Sh(n, u));
        break;
      case 22:
        (u.memoizedState === null && Mt(n, u, l), bn(u, u.return));
        break;
      case 30:
        break;
      default:
        Mt(n, u, l);
    }
    t = t.sibling;
  }
}
function Mr(e, t) {
  var l = null;
  (e !== null &&
    e.memoizedState !== null &&
    e.memoizedState.cachePool !== null &&
    (l = e.memoizedState.cachePool.pool),
    (e = null),
    t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (e = t.memoizedState.cachePool.pool),
    e !== l && (e != null && e.refCount++, l != null && Kn(l)));
}
function Hr(e, t) {
  ((e = null),
    t.alternate !== null && (e = t.alternate.memoizedState.cache),
    (t = t.memoizedState.cache),
    t !== e && (t.refCount++, e != null && Kn(e)));
}
function pt(e, t, l, a) {
  if (t.subtreeFlags & 10256)
    for (t = t.child; t !== null; ) (Th(e, t, l, a), (t = t.sibling));
}
function Th(e, t, l, a) {
  var n = t.flags;
  switch (t.tag) {
    case 0:
    case 11:
    case 15:
      (pt(e, t, l, a), n & 2048 && kn(9, t));
      break;
    case 1:
      pt(e, t, l, a);
      break;
    case 3:
      (pt(e, t, l, a),
        n & 2048 &&
          ((e = null),
          t.alternate !== null && (e = t.alternate.memoizedState.cache),
          (t = t.memoizedState.cache),
          t !== e && (t.refCount++, e != null && Kn(e))));
      break;
    case 12:
      if (n & 2048) {
        (pt(e, t, l, a), (e = t.stateNode));
        try {
          var u = t.memoizedProps,
            i = u.id,
            s = u.onPostCommit;
          typeof s == "function" &&
            s(
              i,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0,
            );
        } catch (c) {
          K(t, t.return, c);
        }
      } else pt(e, t, l, a);
      break;
    case 31:
      pt(e, t, l, a);
      break;
    case 13:
      pt(e, t, l, a);
      break;
    case 23:
      break;
    case 22:
      ((u = t.stateNode),
        (i = t.alternate),
        t.memoizedState !== null
          ? u._visibility & 2
            ? pt(e, t, l, a)
            : Sn(e, t)
          : u._visibility & 2
            ? pt(e, t, l, a)
            : ((u._visibility |= 2),
              aa(e, t, l, a, (t.subtreeFlags & 10256) !== 0 || !1)),
        n & 2048 && Mr(i, t));
      break;
    case 24:
      (pt(e, t, l, a), n & 2048 && Hr(t.alternate, t));
      break;
    default:
      pt(e, t, l, a);
  }
}
function aa(e, t, l, a, n) {
  for (
    n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
    t !== null;
  ) {
    var u = e,
      i = t,
      s = l,
      c = a,
      r = i.flags;
    switch (i.tag) {
      case 0:
      case 11:
      case 15:
        (aa(u, i, s, c, n), kn(8, i));
        break;
      case 23:
        break;
      case 22:
        var o = i.stateNode;
        (i.memoizedState !== null
          ? o._visibility & 2
            ? aa(u, i, s, c, n)
            : Sn(u, i)
          : ((o._visibility |= 2), aa(u, i, s, c, n)),
          n && r & 2048 && Mr(i.alternate, i));
        break;
      case 24:
        (aa(u, i, s, c, n), n && r & 2048 && Hr(i.alternate, i));
        break;
      default:
        aa(u, i, s, c, n);
    }
    t = t.sibling;
  }
}
function Sn(e, t) {
  if (t.subtreeFlags & 10256)
    for (t = t.child; t !== null; ) {
      var l = e,
        a = t,
        n = a.flags;
      switch (a.tag) {
        case 22:
          (Sn(l, a), n & 2048 && Mr(a.alternate, a));
          break;
        case 24:
          (Sn(l, a), n & 2048 && Hr(a.alternate, a));
          break;
        default:
          Sn(l, a);
      }
      t = t.sibling;
    }
}
var rn = 8192;
function ta(e, t, l) {
  if (e.subtreeFlags & rn)
    for (e = e.child; e !== null; ) (Nh(e, t, l), (e = e.sibling));
}
function Nh(e, t, l) {
  switch (e.tag) {
    case 26:
      (ta(e, t, l),
        e.flags & rn &&
          e.memoizedState !== null &&
          Yg(l, yt, e.memoizedState, e.memoizedProps));
      break;
    case 5:
      ta(e, t, l);
      break;
    case 3:
    case 4:
      var a = yt;
      ((yt = gi(e.stateNode.containerInfo)), ta(e, t, l), (yt = a));
      break;
    case 22:
      e.memoizedState === null &&
        ((a = e.alternate),
        a !== null && a.memoizedState !== null
          ? ((a = rn), (rn = 16777216), ta(e, t, l), (rn = a))
          : ta(e, t, l));
      break;
    default:
      ta(e, t, l);
  }
}
function Ah(e) {
  var t = e.alternate;
  if (t !== null && ((e = t.child), e !== null)) {
    t.child = null;
    do ((t = e.sibling), (e.sibling = null), (e = t));
    while (e !== null);
  }
}
function en(e) {
  var t = e.deletions;
  if (e.flags & 16) {
    if (t !== null)
      for (var l = 0; l < t.length; l++) {
        var a = t[l];
        ((ve = a), Oh(a, e));
      }
    Ah(e);
  }
  if (e.subtreeFlags & 10256)
    for (e = e.child; e !== null; ) (Rh(e), (e = e.sibling));
}
function Rh(e) {
  switch (e.tag) {
    case 0:
    case 11:
    case 15:
      (en(e), e.flags & 2048 && Tl(9, e, e.return));
      break;
    case 3:
      en(e);
      break;
    case 12:
      en(e);
      break;
    case 22:
      var t = e.stateNode;
      e.memoizedState !== null &&
      t._visibility & 2 &&
      (e.return === null || e.return.tag !== 13)
        ? ((t._visibility &= -3), Bu(e))
        : en(e);
      break;
    default:
      en(e);
  }
}
function Bu(e) {
  var t = e.deletions;
  if (e.flags & 16) {
    if (t !== null)
      for (var l = 0; l < t.length; l++) {
        var a = t[l];
        ((ve = a), Oh(a, e));
      }
    Ah(e);
  }
  for (e = e.child; e !== null; ) {
    switch (((t = e), t.tag)) {
      case 0:
      case 11:
      case 15:
        (Tl(8, t, t.return), Bu(t));
        break;
      case 22:
        ((l = t.stateNode),
          l._visibility & 2 && ((l._visibility &= -3), Bu(t)));
        break;
      default:
        Bu(t);
    }
    e = e.sibling;
  }
}
function Oh(e, t) {
  for (; ve !== null; ) {
    var l = ve;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Tl(8, l, t);
        break;
      case 23:
      case 22:
        if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
          var a = l.memoizedState.cachePool.pool;
          a != null && a.refCount++;
        }
        break;
      case 24:
        Kn(l.memoizedState.cache);
    }
    if (((a = l.child), a !== null)) ((a.return = l), (ve = a));
    else
      e: for (l = e; ve !== null; ) {
        a = ve;
        var n = a.sibling,
          u = a.return;
        if ((gh(a), a === l)) {
          ve = null;
          break e;
        }
        if (n !== null) {
          ((n.return = u), (ve = n));
          break e;
        }
        ve = u;
      }
  }
}
var tg = {
    getCacheForType: function (e) {
      var t = Ae(he),
        l = t.data.get(e);
      return (l === void 0 && ((l = e()), t.data.set(e, l)), l);
    },
    cacheSignal: function () {
      return Ae(he).controller.signal;
    },
  },
  lg = typeof WeakMap == "function" ? WeakMap : Map,
  X = 0,
  F = null,
  q = null,
  Y = 0,
  V = 0,
  Qe = null,
  sl = !1,
  Ga = !1,
  Br = !1,
  Ft = 0,
  ie = 0,
  Nl = 0,
  Gl = 0,
  Lr = 0,
  Ke = 0,
  za = 0,
  xn = null,
  He = null,
  Ac = !1,
  Li = 0,
  jh = 0,
  oi = 1 / 0,
  fi = null,
  pl = null,
  ye = 0,
  yl = null,
  Ca = null,
  Qt = 0,
  Rc = 0,
  Oc = null,
  _h = null,
  En = 0,
  jc = null;
function $e() {
  return X & 2 && Y !== 0 ? Y & -Y : D.T !== null ? Yr() : Ld();
}
function zh() {
  if (Ke === 0)
    if (!(Y & 536870912) || G) {
      var e = fu;
      ((fu <<= 1), !(fu & 3932160) && (fu = 262144), (Ke = e));
    } else Ke = 536870912;
  return ((e = Pe.current), e !== null && (e.flags |= 32), Ke);
}
function Be(e, t, l) {
  (((e === F && (V === 2 || V === 9)) || e.cancelPendingCommit !== null) &&
    (Da(e, 0), cl(e, Y, Ke, !1)),
    Qn(e, l),
    (!(X & 2) || e !== F) &&
      (e === F && (!(X & 2) && (Gl |= l), ie === 4 && cl(e, Y, Ke, !1)),
      jt(e)));
}
function Ch(e, t, l) {
  if (X & 6) throw Error(N(327));
  var a = (!l && (t & 127) === 0 && (t & e.expiredLanes) === 0) || Xn(e, t),
    n = a ? ug(e, t) : js(e, t, !0),
    u = a;
  do {
    if (n === 0) {
      Ga && !a && cl(e, t, 0, !1);
      break;
    } else {
      if (((l = e.current.alternate), u && !ag(l))) {
        ((n = js(e, t, !1)), (u = !1));
        continue;
      }
      if (n === 2) {
        if (((u = t), e.errorRecoveryDisabledLanes & u)) var i = 0;
        else
          ((i = e.pendingLanes & -536870913),
            (i = i !== 0 ? i : i & 536870912 ? 536870912 : 0));
        if (i !== 0) {
          t = i;
          e: {
            var s = e;
            n = xn;
            var c = s.current.memoizedState.isDehydrated;
            if ((c && (Da(s, i).flags |= 256), (i = js(s, i, !1)), i !== 2)) {
              if (Br && !c) {
                ((s.errorRecoveryDisabledLanes |= u), (Gl |= u), (n = 4));
                break e;
              }
              ((u = He),
                (He = n),
                u !== null && (He === null ? (He = u) : He.push.apply(He, u)));
            }
            n = i;
          }
          if (((u = !1), n !== 2)) continue;
        }
      }
      if (n === 1) {
        (Da(e, 0), cl(e, t, 0, !0));
        break;
      }
      e: {
        switch (((a = e), (u = n), u)) {
          case 0:
          case 1:
            throw Error(N(345));
          case 4:
            if ((t & 4194048) !== t) break;
          case 6:
            cl(a, t, Ke, !sl);
            break e;
          case 2:
            He = null;
            break;
          case 3:
          case 5:
            break;
          default:
            throw Error(N(329));
        }
        if ((t & 62914560) === t && ((n = Li + 300 - Je()), 10 < n)) {
          if ((cl(a, t, Ke, !sl), Oi(a, 0, !0) !== 0)) break e;
          ((Qt = t),
            (a.timeoutHandle = Wh(
              of.bind(
                null,
                a,
                l,
                He,
                fi,
                Ac,
                t,
                Ke,
                Gl,
                za,
                sl,
                u,
                "Throttled",
                -0,
                0,
              ),
              n,
            )));
          break e;
        }
        of(a, l, He, fi, Ac, t, Ke, Gl, za, sl, u, null, -0, 0);
      }
    }
    break;
  } while (!0);
  jt(e);
}
function of(e, t, l, a, n, u, i, s, c, r, o, d, p, g) {
  if (
    ((e.timeoutHandle = -1),
    (d = t.subtreeFlags),
    d & 8192 || (d & 16785408) === 16785408)
  ) {
    ((d = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: qt,
    }),
      Nh(t, u, d));
    var y =
      (u & 62914560) === u ? Li - Je() : (u & 4194048) === u ? jh - Je() : 0;
    if (((y = Gg(d, y)), y !== null)) {
      ((Qt = u),
        (e.cancelPendingCommit = y(
          df.bind(null, e, t, u, l, a, n, i, s, c, o, d, null, p, g),
        )),
        cl(e, u, i, !r));
      return;
    }
  }
  df(e, t, u, l, a, n, i, s, c);
}
function ag(e) {
  for (var t = e; ; ) {
    var l = t.tag;
    if (
      (l === 0 || l === 11 || l === 15) &&
      t.flags & 16384 &&
      ((l = t.updateQueue), l !== null && ((l = l.stores), l !== null))
    )
      for (var a = 0; a < l.length; a++) {
        var n = l[a],
          u = n.getSnapshot;
        n = n.value;
        try {
          if (!We(u(), n)) return !1;
        } catch {
          return !1;
        }
      }
    if (((l = t.child), t.subtreeFlags & 16384 && l !== null))
      ((l.return = t), (t = l));
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
  }
  return !0;
}
function cl(e, t, l, a) {
  ((t &= ~Lr),
    (t &= ~Gl),
    (e.suspendedLanes |= t),
    (e.pingedLanes &= ~t),
    a && (e.warmLanes |= t),
    (a = e.expirationTimes));
  for (var n = t; 0 < n; ) {
    var u = 31 - Fe(n),
      i = 1 << u;
    ((a[u] = -1), (n &= ~i));
  }
  l !== 0 && Md(e, l, t);
}
function qi() {
  return X & 6 ? !0 : (Fn(0), !1);
}
function qr() {
  if (q !== null) {
    if (V === 0) var e = q.return;
    else ((e = q), (Yt = Il = null), Nr(e), (xa = null), (zn = 0), (e = q));
    for (; e !== null; ) (oh(e.alternate, e), (e = e.return));
    q = null;
  }
}
function Da(e, t) {
  var l = e.timeoutHandle;
  (l !== -1 && ((e.timeoutHandle = -1), Tg(l)),
    (l = e.cancelPendingCommit),
    l !== null && ((e.cancelPendingCommit = null), l()),
    (Qt = 0),
    qr(),
    (F = e),
    (q = l = Gt(e.current, null)),
    (Y = t),
    (V = 0),
    (Qe = null),
    (sl = !1),
    (Ga = Xn(e, t)),
    (Br = !1),
    (za = Ke = Lr = Gl = Nl = ie = 0),
    (He = xn = null),
    (Ac = !1),
    t & 8 && (t |= t & 32));
  var a = e.entangledLanes;
  if (a !== 0)
    for (e = e.entanglements, a &= t; 0 < a; ) {
      var n = 31 - Fe(a),
        u = 1 << n;
      ((t |= e[n]), (a &= ~u));
    }
  return ((Ft = t), Ci(), l);
}
function Dh(e, t) {
  ((H = null),
    (D.H = Dn),
    t === Ya || t === wi
      ? ((t = Go()), (V = 3))
      : t === gr
        ? ((t = Go()), (V = 4))
        : (V =
            t === wr
              ? 8
              : t !== null &&
                  typeof t == "object" &&
                  typeof t.then == "function"
                ? 6
                : 1),
    (Qe = t),
    q === null && ((ie = 1), si(e, ct(t, e.current))));
}
function wh() {
  var e = Pe.current;
  return e === null
    ? !0
    : (Y & 4194048) === Y
      ? ot === null
      : (Y & 62914560) === Y || Y & 536870912
        ? e === ot
        : !1;
}
function Uh() {
  var e = D.H;
  return ((D.H = Dn), e === null ? Dn : e);
}
function Mh() {
  var e = D.A;
  return ((D.A = tg), e);
}
function di() {
  ((ie = 4),
    sl || ((Y & 4194048) !== Y && Pe.current !== null) || (Ga = !0),
    (!(Nl & 134217727) && !(Gl & 134217727)) || F === null || cl(F, Y, Ke, !1));
}
function js(e, t, l) {
  var a = X;
  X |= 2;
  var n = Uh(),
    u = Mh();
  ((F !== e || Y !== t) && ((fi = null), Da(e, t)), (t = !1));
  var i = ie;
  e: do
    try {
      if (V !== 0 && q !== null) {
        var s = q,
          c = Qe;
        switch (V) {
          case 8:
            (qr(), (i = 6));
            break e;
          case 3:
          case 2:
          case 9:
          case 6:
            Pe.current === null && (t = !0);
            var r = V;
            if (((V = 0), (Qe = null), ya(e, s, c, r), l && Ga)) {
              i = 0;
              break e;
            }
            break;
          default:
            ((r = V), (V = 0), (Qe = null), ya(e, s, c, r));
        }
      }
      (ng(), (i = ie));
      break;
    } catch (o) {
      Dh(e, o);
    }
  while (!0);
  return (
    t && e.shellSuspendCounter++,
    (Yt = Il = null),
    (X = a),
    (D.H = n),
    (D.A = u),
    q === null && ((F = null), (Y = 0), Ci()),
    i
  );
}
function ng() {
  for (; q !== null; ) Hh(q);
}
function ug(e, t) {
  var l = X;
  X |= 2;
  var a = Uh(),
    n = Mh();
  F !== e || Y !== t
    ? ((fi = null), (oi = Je() + 500), Da(e, t))
    : (Ga = Xn(e, t));
  e: do
    try {
      if (V !== 0 && q !== null) {
        t = q;
        var u = Qe;
        t: switch (V) {
          case 1:
            ((V = 0), (Qe = null), ya(e, t, u, 1));
            break;
          case 2:
          case 9:
            if (Yo(u)) {
              ((V = 0), (Qe = null), ff(t));
              break;
            }
            ((t = function () {
              ((V !== 2 && V !== 9) || F !== e || (V = 7), jt(e));
            }),
              u.then(t, t));
            break e;
          case 3:
            V = 7;
            break e;
          case 4:
            V = 5;
            break e;
          case 7:
            Yo(u)
              ? ((V = 0), (Qe = null), ff(t))
              : ((V = 0), (Qe = null), ya(e, t, u, 7));
            break;
          case 5:
            var i = null;
            switch (q.tag) {
              case 26:
                i = q.memoizedState;
              case 5:
              case 27:
                var s = q;
                if (i ? lp(i) : s.stateNode.complete) {
                  ((V = 0), (Qe = null));
                  var c = s.sibling;
                  if (c !== null) q = c;
                  else {
                    var r = s.return;
                    r !== null ? ((q = r), Yi(r)) : (q = null);
                  }
                  break t;
                }
            }
            ((V = 0), (Qe = null), ya(e, t, u, 5));
            break;
          case 6:
            ((V = 0), (Qe = null), ya(e, t, u, 6));
            break;
          case 8:
            (qr(), (ie = 6));
            break e;
          default:
            throw Error(N(462));
        }
      }
      ig();
      break;
    } catch (o) {
      Dh(e, o);
    }
  while (!0);
  return (
    (Yt = Il = null),
    (D.H = a),
    (D.A = n),
    (X = l),
    q !== null ? 0 : ((F = null), (Y = 0), Ci(), ie)
  );
}
function ig() {
  for (; q !== null && !_y(); ) Hh(q);
}
function Hh(e) {
  var t = rh(e.alternate, e, Ft);
  ((e.memoizedProps = e.pendingProps), t === null ? Yi(e) : (q = t));
}
function ff(e) {
  var t = e,
    l = t.alternate;
  switch (t.tag) {
    case 15:
    case 0:
      t = af(l, t, t.pendingProps, t.type, void 0, Y);
      break;
    case 11:
      t = af(l, t, t.pendingProps, t.type.render, t.ref, Y);
      break;
    case 5:
      Nr(t);
    default:
      (oh(l, t), (t = q = om(t, Ft)), (t = rh(l, t, Ft)));
  }
  ((e.memoizedProps = e.pendingProps), t === null ? Yi(e) : (q = t));
}
function ya(e, t, l, a) {
  ((Yt = Il = null), Nr(t), (xa = null), (zn = 0));
  var n = t.return;
  try {
    if (k0(e, n, t, l, Y)) {
      ((ie = 1), si(e, ct(l, e.current)), (q = null));
      return;
    }
  } catch (u) {
    if (n !== null) throw ((q = n), u);
    ((ie = 1), si(e, ct(l, e.current)), (q = null));
    return;
  }
  t.flags & 32768
    ? (G || a === 1
        ? (e = !0)
        : Ga || Y & 536870912
          ? (e = !1)
          : ((sl = e = !0),
            (a === 2 || a === 9 || a === 3 || a === 6) &&
              ((a = Pe.current),
              a !== null && a.tag === 13 && (a.flags |= 16384))),
      Bh(t, e))
    : Yi(t);
}
function Yi(e) {
  var t = e;
  do {
    if (t.flags & 32768) {
      Bh(t, sl);
      return;
    }
    e = t.return;
    var l = W0(t.alternate, t, Ft);
    if (l !== null) {
      q = l;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      q = t;
      return;
    }
    q = t = e;
  } while (t !== null);
  ie === 0 && (ie = 5);
}
function Bh(e, t) {
  do {
    var l = P0(e.alternate, e);
    if (l !== null) {
      ((l.flags &= 32767), (q = l));
      return;
    }
    if (
      ((l = e.return),
      l !== null &&
        ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
      !t && ((e = e.sibling), e !== null))
    ) {
      q = e;
      return;
    }
    q = e = l;
  } while (e !== null);
  ((ie = 6), (q = null));
}
function df(e, t, l, a, n, u, i, s, c) {
  e.cancelPendingCommit = null;
  do Gi();
  while (ye !== 0);
  if (X & 6) throw Error(N(327));
  if (t !== null) {
    if (t === e.current) throw Error(N(177));
    if (
      ((u = t.lanes | t.childLanes),
      (u |= or),
      qy(e, l, u, i, s, c),
      e === F && ((q = F = null), (Y = 0)),
      (Ca = t),
      (yl = e),
      (Qt = l),
      (Rc = u),
      (Oc = n),
      (_h = a),
      t.subtreeFlags & 10256 || t.flags & 10256
        ? ((e.callbackNode = null),
          (e.callbackPriority = 0),
          og($u, function () {
            return (Xh(), null);
          }))
        : ((e.callbackNode = null), (e.callbackPriority = 0)),
      (a = (t.flags & 13878) !== 0),
      t.subtreeFlags & 13878 || a)
    ) {
      ((a = D.T), (D.T = null), (n = Q.p), (Q.p = 2), (i = X), (X |= 4));
      try {
        I0(e, t, l);
      } finally {
        ((X = i), (Q.p = n), (D.T = a));
      }
    }
    ((ye = 1), Lh(), qh(), Yh());
  }
}
function Lh() {
  if (ye === 1) {
    ye = 0;
    var e = yl,
      t = Ca,
      l = (t.flags & 13878) !== 0;
    if (t.subtreeFlags & 13878 || l) {
      ((l = D.T), (D.T = null));
      var a = Q.p;
      Q.p = 2;
      var n = X;
      X |= 4;
      try {
        xh(t, e);
        var u = Dc,
          i = lm(e.containerInfo),
          s = u.focusedElem,
          c = u.selectionRange;
        if (
          i !== s &&
          s &&
          s.ownerDocument &&
          tm(s.ownerDocument.documentElement, s)
        ) {
          if (c !== null && rr(s)) {
            var r = c.start,
              o = c.end;
            if ((o === void 0 && (o = r), "selectionStart" in s))
              ((s.selectionStart = r),
                (s.selectionEnd = Math.min(o, s.value.length)));
            else {
              var d = s.ownerDocument || document,
                p = (d && d.defaultView) || window;
              if (p.getSelection) {
                var g = p.getSelection(),
                  y = s.textContent.length,
                  b = Math.min(c.start, y),
                  x = c.end === void 0 ? b : Math.min(c.end, y);
                !g.extend && b > x && ((i = x), (x = b), (b = i));
                var m = wo(s, b),
                  h = wo(s, x);
                if (
                  m &&
                  h &&
                  (g.rangeCount !== 1 ||
                    g.anchorNode !== m.node ||
                    g.anchorOffset !== m.offset ||
                    g.focusNode !== h.node ||
                    g.focusOffset !== h.offset)
                ) {
                  var v = d.createRange();
                  (v.setStart(m.node, m.offset),
                    g.removeAllRanges(),
                    b > x
                      ? (g.addRange(v), g.extend(h.node, h.offset))
                      : (v.setEnd(h.node, h.offset), g.addRange(v)));
                }
              }
            }
          }
          for (d = [], g = s; (g = g.parentNode); )
            g.nodeType === 1 &&
              d.push({ element: g, left: g.scrollLeft, top: g.scrollTop });
          for (
            typeof s.focus == "function" && s.focus(), s = 0;
            s < d.length;
            s++
          ) {
            var S = d[s];
            ((S.element.scrollLeft = S.left), (S.element.scrollTop = S.top));
          }
        }
        ((Si = !!Cc), (Dc = Cc = null));
      } finally {
        ((X = n), (Q.p = a), (D.T = l));
      }
    }
    ((e.current = t), (ye = 2));
  }
}
function qh() {
  if (ye === 2) {
    ye = 0;
    var e = yl,
      t = Ca,
      l = (t.flags & 8772) !== 0;
    if (t.subtreeFlags & 8772 || l) {
      ((l = D.T), (D.T = null));
      var a = Q.p;
      Q.p = 2;
      var n = X;
      X |= 4;
      try {
        yh(e, t.alternate, t);
      } finally {
        ((X = n), (Q.p = a), (D.T = l));
      }
    }
    ye = 3;
  }
}
function Yh() {
  if (ye === 4 || ye === 3) {
    ((ye = 0), zy());
    var e = yl,
      t = Ca,
      l = Qt,
      a = _h;
    t.subtreeFlags & 10256 || t.flags & 10256
      ? (ye = 5)
      : ((ye = 0), (Ca = yl = null), Gh(e, e.pendingLanes));
    var n = e.pendingLanes;
    if (
      (n === 0 && (pl = null),
      lr(l),
      (t = t.stateNode),
      ke && typeof ke.onCommitFiberRoot == "function")
    )
      try {
        ke.onCommitFiberRoot(Gn, t, void 0, (t.current.flags & 128) === 128);
      } catch {}
    if (a !== null) {
      ((t = D.T), (n = Q.p), (Q.p = 2), (D.T = null));
      try {
        for (var u = e.onRecoverableError, i = 0; i < a.length; i++) {
          var s = a[i];
          u(s.value, { componentStack: s.stack });
        }
      } finally {
        ((D.T = t), (Q.p = n));
      }
    }
    (Qt & 3 && Gi(),
      jt(e),
      (n = e.pendingLanes),
      l & 261930 && n & 42
        ? e === jc
          ? En++
          : ((En = 0), (jc = e))
        : (En = 0),
      Fn(0));
  }
}
function Gh(e, t) {
  (e.pooledCacheLanes &= t) === 0 &&
    ((t = e.pooledCache), t != null && ((e.pooledCache = null), Kn(t)));
}
function Gi() {
  return (Lh(), qh(), Yh(), Xh());
}
function Xh() {
  if (ye !== 5) return !1;
  var e = yl,
    t = Rc;
  Rc = 0;
  var l = lr(Qt),
    a = D.T,
    n = Q.p;
  try {
    ((Q.p = 32 > l ? 32 : l), (D.T = null), (l = Oc), (Oc = null));
    var u = yl,
      i = Qt;
    if (((ye = 0), (Ca = yl = null), (Qt = 0), X & 6)) throw Error(N(331));
    var s = X;
    if (
      ((X |= 4),
      Rh(u.current),
      Th(u, u.current, i, l),
      (X = s),
      Fn(0, !1),
      ke && typeof ke.onPostCommitFiberRoot == "function")
    )
      try {
        ke.onPostCommitFiberRoot(Gn, u);
      } catch {}
    return !0;
  } finally {
    ((Q.p = n), (D.T = a), Gh(e, t));
  }
}
function mf(e, t, l) {
  ((t = ct(l, t)),
    (t = xc(e.stateNode, t, 2)),
    (e = hl(e, t, 2)),
    e !== null && (Qn(e, 2), jt(e)));
}
function K(e, t, l) {
  if (e.tag === 3) mf(e, e, l);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        mf(t, e, l);
        break;
      } else if (t.tag === 1) {
        var a = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof a.componentDidCatch == "function" &&
            (pl === null || !pl.has(a)))
        ) {
          ((e = ct(l, e)),
            (l = ah(2)),
            (a = hl(t, l, 2)),
            a !== null && (nh(l, a, t, e), Qn(a, 2), jt(a)));
          break;
        }
      }
      t = t.return;
    }
}
function _s(e, t, l) {
  var a = e.pingCache;
  if (a === null) {
    a = e.pingCache = new lg();
    var n = new Set();
    a.set(t, n);
  } else ((n = a.get(t)), n === void 0 && ((n = new Set()), a.set(t, n)));
  n.has(l) || ((Br = !0), n.add(l), (e = sg.bind(null, e, t, l)), t.then(e, e));
}
function sg(e, t, l) {
  var a = e.pingCache;
  (a !== null && a.delete(t),
    (e.pingedLanes |= e.suspendedLanes & l),
    (e.warmLanes &= ~l),
    F === e &&
      (Y & l) === l &&
      (ie === 4 || (ie === 3 && (Y & 62914560) === Y && 300 > Je() - Li)
        ? !(X & 2) && Da(e, 0)
        : (Lr |= l),
      za === Y && (za = 0)),
    jt(e));
}
function Qh(e, t) {
  (t === 0 && (t = Ud()), (e = Pl(e, t)), e !== null && (Qn(e, t), jt(e)));
}
function cg(e) {
  var t = e.memoizedState,
    l = 0;
  (t !== null && (l = t.retryLane), Qh(e, l));
}
function rg(e, t) {
  var l = 0;
  switch (e.tag) {
    case 31:
    case 13:
      var a = e.stateNode,
        n = e.memoizedState;
      n !== null && (l = n.retryLane);
      break;
    case 19:
      a = e.stateNode;
      break;
    case 22:
      a = e.stateNode._retryCache;
      break;
    default:
      throw Error(N(314));
  }
  (a !== null && a.delete(t), Qh(e, l));
}
function og(e, t) {
  return er(e, t);
}
var mi = null,
  na = null,
  _c = !1,
  hi = !1,
  zs = !1,
  rl = 0;
function jt(e) {
  (e !== na &&
    e.next === null &&
    (na === null ? (mi = na = e) : (na = na.next = e)),
    (hi = !0),
    _c || ((_c = !0), dg()));
}
function Fn(e, t) {
  if (!zs && hi) {
    zs = !0;
    do
      for (var l = !1, a = mi; a !== null; ) {
        if (e !== 0) {
          var n = a.pendingLanes;
          if (n === 0) var u = 0;
          else {
            var i = a.suspendedLanes,
              s = a.pingedLanes;
            ((u = (1 << (31 - Fe(42 | e) + 1)) - 1),
              (u &= n & ~(i & ~s)),
              (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
          }
          u !== 0 && ((l = !0), hf(a, u));
        } else
          ((u = Y),
            (u = Oi(
              a,
              a === F ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
            )),
            !(u & 3) || Xn(a, u) || ((l = !0), hf(a, u)));
        a = a.next;
      }
    while (l);
    zs = !1;
  }
}
function fg() {
  Vh();
}
function Vh() {
  hi = _c = !1;
  var e = 0;
  rl !== 0 && Eg() && (e = rl);
  for (var t = Je(), l = null, a = mi; a !== null; ) {
    var n = a.next,
      u = Zh(a, t);
    (u === 0
      ? ((a.next = null),
        l === null ? (mi = n) : (l.next = n),
        n === null && (na = l))
      : ((l = a), (e !== 0 || u & 3) && (hi = !0)),
      (a = n));
  }
  ((ye !== 0 && ye !== 5) || Fn(e), rl !== 0 && (rl = 0));
}
function Zh(e, t) {
  for (
    var l = e.suspendedLanes,
      a = e.pingedLanes,
      n = e.expirationTimes,
      u = e.pendingLanes & -62914561;
    0 < u;
  ) {
    var i = 31 - Fe(u),
      s = 1 << i,
      c = n[i];
    (c === -1
      ? (!(s & l) || s & a) && (n[i] = Ly(s, t))
      : c <= t && (e.expiredLanes |= s),
      (u &= ~s));
  }
  if (
    ((t = F),
    (l = Y),
    (l = Oi(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
    )),
    (a = e.callbackNode),
    l === 0 ||
      (e === t && (V === 2 || V === 9)) ||
      e.cancelPendingCommit !== null)
  )
    return (
      a !== null && a !== null && ns(a),
      (e.callbackNode = null),
      (e.callbackPriority = 0)
    );
  if (!(l & 3) || Xn(e, l)) {
    if (((t = l & -l), t === e.callbackPriority)) return t;
    switch ((a !== null && ns(a), lr(l))) {
      case 2:
      case 8:
        l = Dd;
        break;
      case 32:
        l = $u;
        break;
      case 268435456:
        l = wd;
        break;
      default:
        l = $u;
    }
    return (
      (a = Kh.bind(null, e)),
      (l = er(l, a)),
      (e.callbackPriority = t),
      (e.callbackNode = l),
      t
    );
  }
  return (
    a !== null && a !== null && ns(a),
    (e.callbackPriority = 2),
    (e.callbackNode = null),
    2
  );
}
function Kh(e, t) {
  if (ye !== 0 && ye !== 5)
    return ((e.callbackNode = null), (e.callbackPriority = 0), null);
  var l = e.callbackNode;
  if (Gi() && e.callbackNode !== l) return null;
  var a = Y;
  return (
    (a = Oi(
      e,
      e === F ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
    )),
    a === 0
      ? null
      : (Ch(e, a, t),
        Zh(e, Je()),
        e.callbackNode != null && e.callbackNode === l
          ? Kh.bind(null, e)
          : null)
  );
}
function hf(e, t) {
  if (Gi()) return null;
  Ch(e, t, !0);
}
function dg() {
  Ng(function () {
    X & 6 ? er(Cd, fg) : Vh();
  });
}
function Yr() {
  if (rl === 0) {
    var e = Oa;
    (e === 0 && ((e = ou), (ou <<= 1), !(ou & 261888) && (ou = 256)), (rl = e));
  }
  return rl;
}
function pf(e) {
  return e == null || typeof e == "symbol" || typeof e == "boolean"
    ? null
    : typeof e == "function"
      ? e
      : ju("" + e);
}
function yf(e, t) {
  var l = t.ownerDocument.createElement("input");
  return (
    (l.name = t.name),
    (l.value = t.value),
    e.id && l.setAttribute("form", e.id),
    t.parentNode.insertBefore(l, t),
    (e = new FormData(e)),
    l.parentNode.removeChild(l),
    e
  );
}
function mg(e, t, l, a, n) {
  if (t === "submit" && l && l.stateNode === n) {
    var u = pf((n[Ye] || null).action),
      i = a.submitter;
    i &&
      ((t = (t = i[Ye] || null)
        ? pf(t.formAction)
        : i.getAttribute("formAction")),
      t !== null && ((u = t), (i = null)));
    var s = new ji("action", "action", null, a, n);
    e.push({
      event: s,
      listeners: [
        {
          instance: null,
          listener: function () {
            if (a.defaultPrevented) {
              if (rl !== 0) {
                var c = i ? yf(n, i) : new FormData(n);
                bc(
                  l,
                  { pending: !0, data: c, method: n.method, action: u },
                  null,
                  c,
                );
              }
            } else
              typeof u == "function" &&
                (s.preventDefault(),
                (c = i ? yf(n, i) : new FormData(n)),
                bc(
                  l,
                  { pending: !0, data: c, method: n.method, action: u },
                  u,
                  c,
                ));
          },
          currentTarget: n,
        },
      ],
    });
  }
}
for (var Cs = 0; Cs < sc.length; Cs++) {
  var Ds = sc[Cs],
    hg = Ds.toLowerCase(),
    pg = Ds[0].toUpperCase() + Ds.slice(1);
  vt(hg, "on" + pg);
}
vt(nm, "onAnimationEnd");
vt(um, "onAnimationIteration");
vt(im, "onAnimationStart");
vt("dblclick", "onDoubleClick");
vt("focusin", "onFocus");
vt("focusout", "onBlur");
vt(C0, "onTransitionRun");
vt(D0, "onTransitionStart");
vt(w0, "onTransitionCancel");
vt(sm, "onTransitionEnd");
Aa("onMouseEnter", ["mouseout", "mouseover"]);
Aa("onMouseLeave", ["mouseout", "mouseover"]);
Aa("onPointerEnter", ["pointerout", "pointerover"]);
Aa("onPointerLeave", ["pointerout", "pointerover"]);
Fl(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(
    " ",
  ),
);
Fl(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " ",
  ),
);
Fl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Fl(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" "),
);
Fl(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" "),
);
Fl(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
);
var wn =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " ",
    ),
  yg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle"
      .split(" ")
      .concat(wn),
  );
function Jh(e, t) {
  t = (t & 4) !== 0;
  for (var l = 0; l < e.length; l++) {
    var a = e[l],
      n = a.event;
    a = a.listeners;
    e: {
      var u = void 0;
      if (t)
        for (var i = a.length - 1; 0 <= i; i--) {
          var s = a[i],
            c = s.instance,
            r = s.currentTarget;
          if (((s = s.listener), c !== u && n.isPropagationStopped())) break e;
          ((u = s), (n.currentTarget = r));
          try {
            u(n);
          } catch (o) {
            Pu(o);
          }
          ((n.currentTarget = null), (u = c));
        }
      else
        for (i = 0; i < a.length; i++) {
          if (
            ((s = a[i]),
            (c = s.instance),
            (r = s.currentTarget),
            (s = s.listener),
            c !== u && n.isPropagationStopped())
          )
            break e;
          ((u = s), (n.currentTarget = r));
          try {
            u(n);
          } catch (o) {
            Pu(o);
          }
          ((n.currentTarget = null), (u = c));
        }
    }
  }
}
function L(e, t) {
  var l = t[Is];
  l === void 0 && (l = t[Is] = new Set());
  var a = e + "__bubble";
  l.has(a) || (kh(t, e, 2, !1), l.add(a));
}
function ws(e, t, l) {
  var a = 0;
  (t && (a |= 4), kh(l, e, a, t));
}
var Su = "_reactListening" + Math.random().toString(36).slice(2);
function Gr(e) {
  if (!e[Su]) {
    ((e[Su] = !0),
      qd.forEach(function (l) {
        l !== "selectionchange" && (yg.has(l) || ws(l, !1, e), ws(l, !0, e));
      }));
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Su] || ((t[Su] = !0), ws("selectionchange", !1, t));
  }
}
function kh(e, t, l, a) {
  switch (sp(t)) {
    case 2:
      var n = Vg;
      break;
    case 8:
      n = Zg;
      break;
    default:
      n = Zr;
  }
  ((l = n.bind(null, t, l, e)),
    (n = void 0),
    !nc ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (n = !0),
    a
      ? n !== void 0
        ? e.addEventListener(t, l, { capture: !0, passive: n })
        : e.addEventListener(t, l, !0)
      : n !== void 0
        ? e.addEventListener(t, l, { passive: n })
        : e.addEventListener(t, l, !1));
}
function Us(e, t, l, a, n) {
  var u = a;
  if (!(t & 1) && !(t & 2) && a !== null)
    e: for (;;) {
      if (a === null) return;
      var i = a.tag;
      if (i === 3 || i === 4) {
        var s = a.stateNode.containerInfo;
        if (s === n) break;
        if (i === 4)
          for (i = a.return; i !== null; ) {
            var c = i.tag;
            if ((c === 3 || c === 4) && i.stateNode.containerInfo === n) return;
            i = i.return;
          }
        for (; s !== null; ) {
          if (((i = sa(s)), i === null)) return;
          if (((c = i.tag), c === 5 || c === 6 || c === 26 || c === 27)) {
            a = u = i;
            continue e;
          }
          s = s.parentNode;
        }
      }
      a = a.return;
    }
  Jd(function () {
    var r = u,
      o = ur(l),
      d = [];
    e: {
      var p = cm.get(e);
      if (p !== void 0) {
        var g = ji,
          y = e;
        switch (e) {
          case "keypress":
            if (zu(l) === 0) break e;
          case "keydown":
          case "keyup":
            g = r0;
            break;
          case "focusin":
            ((y = "focus"), (g = rs));
            break;
          case "focusout":
            ((y = "blur"), (g = rs));
            break;
          case "beforeblur":
          case "afterblur":
            g = rs;
            break;
          case "click":
            if (l.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            g = To;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            g = Wy;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = d0;
            break;
          case nm:
          case um:
          case im:
            g = e0;
            break;
          case sm:
            g = h0;
            break;
          case "scroll":
          case "scrollend":
            g = Fy;
            break;
          case "wheel":
            g = y0;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = l0;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = Ao;
            break;
          case "toggle":
          case "beforetoggle":
            g = v0;
        }
        var b = (t & 4) !== 0,
          x = !b && (e === "scroll" || e === "scrollend"),
          m = b ? (p !== null ? p + "Capture" : null) : p;
        b = [];
        for (var h = r, v; h !== null; ) {
          var S = h;
          if (
            ((v = S.stateNode),
            (S = S.tag),
            (S !== 5 && S !== 26 && S !== 27) ||
              v === null ||
              m === null ||
              ((S = An(h, m)), S != null && b.push(Un(h, S, v))),
            x)
          )
            break;
          h = h.return;
        }
        0 < b.length &&
          ((p = new g(p, y, null, l, o)), d.push({ event: p, listeners: b }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((p = e === "mouseover" || e === "pointerover"),
          (g = e === "mouseout" || e === "pointerout"),
          p &&
            l !== ac &&
            (y = l.relatedTarget || l.fromElement) &&
            (sa(y) || y[Ba]))
        )
          break e;
        if (
          (g || p) &&
          ((p =
            o.window === o
              ? o
              : (p = o.ownerDocument)
                ? p.defaultView || p.parentWindow
                : window),
          g
            ? ((y = l.relatedTarget || l.toElement),
              (g = r),
              (y = y ? sa(y) : null),
              y !== null &&
                ((x = Yn(y)),
                (b = y.tag),
                y !== x || (b !== 5 && b !== 27 && b !== 6)) &&
                (y = null))
            : ((g = null), (y = r)),
          g !== y)
        ) {
          if (
            ((b = To),
            (S = "onMouseLeave"),
            (m = "onMouseEnter"),
            (h = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((b = Ao),
              (S = "onPointerLeave"),
              (m = "onPointerEnter"),
              (h = "pointer")),
            (x = g == null ? p : sn(g)),
            (v = y == null ? p : sn(y)),
            (p = new b(S, h + "leave", g, l, o)),
            (p.target = x),
            (p.relatedTarget = v),
            (S = null),
            sa(o) === r &&
              ((b = new b(m, h + "enter", y, l, o)),
              (b.target = v),
              (b.relatedTarget = x),
              (S = b)),
            (x = S),
            g && y)
          )
            t: {
              for (b = gg, m = g, h = y, v = 0, S = m; S; S = b(S)) v++;
              S = 0;
              for (var A = h; A; A = b(A)) S++;
              for (; 0 < v - S; ) ((m = b(m)), v--);
              for (; 0 < S - v; ) ((h = b(h)), S--);
              for (; v--; ) {
                if (m === h || (h !== null && m === h.alternate)) {
                  b = m;
                  break t;
                }
                ((m = b(m)), (h = b(h)));
              }
              b = null;
            }
          else b = null;
          (g !== null && gf(d, p, g, b, !1),
            y !== null && x !== null && gf(d, x, y, b, !0));
        }
      }
      e: {
        if (
          ((p = r ? sn(r) : window),
          (g = p.nodeName && p.nodeName.toLowerCase()),
          g === "select" || (g === "input" && p.type === "file"))
        )
          var j = _o;
        else if (jo(p))
          if (Id) j = j0;
          else {
            j = R0;
            var R = A0;
          }
        else
          ((g = p.nodeName),
            !g ||
            g.toLowerCase() !== "input" ||
            (p.type !== "checkbox" && p.type !== "radio")
              ? r && nr(r.elementType) && (j = _o)
              : (j = O0));
        if (j && (j = j(e, r))) {
          Pd(d, j, l, o);
          break e;
        }
        (R && R(e, p, r),
          e === "focusout" &&
            r &&
            p.type === "number" &&
            r.memoizedProps.value != null &&
            lc(p, "number", p.value));
      }
      switch (((R = r ? sn(r) : window), e)) {
        case "focusin":
          (jo(R) || R.contentEditable === "true") &&
            ((oa = R), (uc = r), (mn = null));
          break;
        case "focusout":
          mn = uc = oa = null;
          break;
        case "mousedown":
          ic = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          ((ic = !1), Uo(d, l, o));
          break;
        case "selectionchange":
          if (z0) break;
        case "keydown":
        case "keyup":
          Uo(d, l, o);
      }
      var _;
      if (cr)
        e: {
          switch (e) {
            case "compositionstart":
              var z = "onCompositionStart";
              break e;
            case "compositionend":
              z = "onCompositionEnd";
              break e;
            case "compositionupdate":
              z = "onCompositionUpdate";
              break e;
          }
          z = void 0;
        }
      else
        ra
          ? $d(e, l) && (z = "onCompositionEnd")
          : e === "keydown" && l.keyCode === 229 && (z = "onCompositionStart");
      (z &&
        (Fd &&
          l.locale !== "ko" &&
          (ra || z !== "onCompositionStart"
            ? z === "onCompositionEnd" && ra && (_ = kd())
            : ((il = o),
              (ir = "value" in il ? il.value : il.textContent),
              (ra = !0))),
        (R = pi(r, z)),
        0 < R.length &&
          ((z = new No(z, e, null, l, o)),
          d.push({ event: z, listeners: R }),
          _ ? (z.data = _) : ((_ = Wd(l)), _ !== null && (z.data = _)))),
        (_ = S0 ? x0(e, l) : E0(e, l)) &&
          ((z = pi(r, "onBeforeInput")),
          0 < z.length &&
            ((R = new No("onBeforeInput", "beforeinput", null, l, o)),
            d.push({ event: R, listeners: z }),
            (R.data = _))),
        mg(d, e, r, l, o));
    }
    Jh(d, t);
  });
}
function Un(e, t, l) {
  return { instance: e, listener: t, currentTarget: l };
}
function pi(e, t) {
  for (var l = t + "Capture", a = []; e !== null; ) {
    var n = e,
      u = n.stateNode;
    if (
      ((n = n.tag),
      (n !== 5 && n !== 26 && n !== 27) ||
        u === null ||
        ((n = An(e, l)),
        n != null && a.unshift(Un(e, n, u)),
        (n = An(e, t)),
        n != null && a.push(Un(e, n, u))),
      e.tag === 3)
    )
      return a;
    e = e.return;
  }
  return [];
}
function gg(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5 && e.tag !== 27);
  return e || null;
}
function gf(e, t, l, a, n) {
  for (var u = t._reactName, i = []; l !== null && l !== a; ) {
    var s = l,
      c = s.alternate,
      r = s.stateNode;
    if (((s = s.tag), c !== null && c === a)) break;
    ((s !== 5 && s !== 26 && s !== 27) ||
      r === null ||
      ((c = r),
      n
        ? ((r = An(l, u)), r != null && i.unshift(Un(l, r, c)))
        : n || ((r = An(l, u)), r != null && i.push(Un(l, r, c)))),
      (l = l.return));
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var vg = /\r\n?/g,
  bg = /\u0000|\uFFFD/g;
function vf(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      vg,
      `
`,
    )
    .replace(bg, "");
}
function Fh(e, t) {
  return ((t = vf(t)), vf(e) === t);
}
function J(e, t, l, a, n, u) {
  switch (l) {
    case "children":
      typeof a == "string"
        ? t === "body" || (t === "textarea" && a === "") || Ra(e, a)
        : (typeof a == "number" || typeof a == "bigint") &&
          t !== "body" &&
          Ra(e, "" + a);
      break;
    case "className":
      mu(e, "class", a);
      break;
    case "tabIndex":
      mu(e, "tabindex", a);
      break;
    case "dir":
    case "role":
    case "viewBox":
    case "width":
    case "height":
      mu(e, l, a);
      break;
    case "style":
      Kd(e, a, u);
      break;
    case "data":
      if (t !== "object") {
        mu(e, "data", a);
        break;
      }
    case "src":
    case "href":
      if (a === "" && (t !== "a" || l !== "href")) {
        e.removeAttribute(l);
        break;
      }
      if (
        a == null ||
        typeof a == "function" ||
        typeof a == "symbol" ||
        typeof a == "boolean"
      ) {
        e.removeAttribute(l);
        break;
      }
      ((a = ju("" + a)), e.setAttribute(l, a));
      break;
    case "action":
    case "formAction":
      if (typeof a == "function") {
        e.setAttribute(
          l,
          "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
        );
        break;
      } else
        typeof u == "function" &&
          (l === "formAction"
            ? (t !== "input" && J(e, t, "name", n.name, n, null),
              J(e, t, "formEncType", n.formEncType, n, null),
              J(e, t, "formMethod", n.formMethod, n, null),
              J(e, t, "formTarget", n.formTarget, n, null))
            : (J(e, t, "encType", n.encType, n, null),
              J(e, t, "method", n.method, n, null),
              J(e, t, "target", n.target, n, null)));
      if (a == null || typeof a == "symbol" || typeof a == "boolean") {
        e.removeAttribute(l);
        break;
      }
      ((a = ju("" + a)), e.setAttribute(l, a));
      break;
    case "onClick":
      a != null && (e.onclick = qt);
      break;
    case "onScroll":
      a != null && L("scroll", e);
      break;
    case "onScrollEnd":
      a != null && L("scrollend", e);
      break;
    case "dangerouslySetInnerHTML":
      if (a != null) {
        if (typeof a != "object" || !("__html" in a)) throw Error(N(61));
        if (((l = a.__html), l != null)) {
          if (n.children != null) throw Error(N(60));
          e.innerHTML = l;
        }
      }
      break;
    case "multiple":
      e.multiple = a && typeof a != "function" && typeof a != "symbol";
      break;
    case "muted":
      e.muted = a && typeof a != "function" && typeof a != "symbol";
      break;
    case "suppressContentEditableWarning":
    case "suppressHydrationWarning":
    case "defaultValue":
    case "defaultChecked":
    case "innerHTML":
    case "ref":
      break;
    case "autoFocus":
      break;
    case "xlinkHref":
      if (
        a == null ||
        typeof a == "function" ||
        typeof a == "boolean" ||
        typeof a == "symbol"
      ) {
        e.removeAttribute("xlink:href");
        break;
      }
      ((l = ju("" + a)),
        e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l));
      break;
    case "contentEditable":
    case "spellCheck":
    case "draggable":
    case "value":
    case "autoReverse":
    case "externalResourcesRequired":
    case "focusable":
    case "preserveAlpha":
      a != null && typeof a != "function" && typeof a != "symbol"
        ? e.setAttribute(l, "" + a)
        : e.removeAttribute(l);
      break;
    case "inert":
    case "allowFullScreen":
    case "async":
    case "autoPlay":
    case "controls":
    case "default":
    case "defer":
    case "disabled":
    case "disablePictureInPicture":
    case "disableRemotePlayback":
    case "formNoValidate":
    case "hidden":
    case "loop":
    case "noModule":
    case "noValidate":
    case "open":
    case "playsInline":
    case "readOnly":
    case "required":
    case "reversed":
    case "scoped":
    case "seamless":
    case "itemScope":
      a && typeof a != "function" && typeof a != "symbol"
        ? e.setAttribute(l, "")
        : e.removeAttribute(l);
      break;
    case "capture":
    case "download":
      a === !0
        ? e.setAttribute(l, "")
        : a !== !1 &&
            a != null &&
            typeof a != "function" &&
            typeof a != "symbol"
          ? e.setAttribute(l, a)
          : e.removeAttribute(l);
      break;
    case "cols":
    case "rows":
    case "size":
    case "span":
      a != null &&
      typeof a != "function" &&
      typeof a != "symbol" &&
      !isNaN(a) &&
      1 <= a
        ? e.setAttribute(l, a)
        : e.removeAttribute(l);
      break;
    case "rowSpan":
    case "start":
      a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
        ? e.removeAttribute(l)
        : e.setAttribute(l, a);
      break;
    case "popover":
      (L("beforetoggle", e), L("toggle", e), Ou(e, "popover", a));
      break;
    case "xlinkActuate":
      Ct(e, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
      break;
    case "xlinkArcrole":
      Ct(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
      break;
    case "xlinkRole":
      Ct(e, "http://www.w3.org/1999/xlink", "xlink:role", a);
      break;
    case "xlinkShow":
      Ct(e, "http://www.w3.org/1999/xlink", "xlink:show", a);
      break;
    case "xlinkTitle":
      Ct(e, "http://www.w3.org/1999/xlink", "xlink:title", a);
      break;
    case "xlinkType":
      Ct(e, "http://www.w3.org/1999/xlink", "xlink:type", a);
      break;
    case "xmlBase":
      Ct(e, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
      break;
    case "xmlLang":
      Ct(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
      break;
    case "xmlSpace":
      Ct(e, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
      break;
    case "is":
      Ou(e, "is", a);
      break;
    case "innerText":
    case "textContent":
      break;
    default:
      (!(2 < l.length) ||
        (l[0] !== "o" && l[0] !== "O") ||
        (l[1] !== "n" && l[1] !== "N")) &&
        ((l = Jy.get(l) || l), Ou(e, l, a));
  }
}
function zc(e, t, l, a, n, u) {
  switch (l) {
    case "style":
      Kd(e, a, u);
      break;
    case "dangerouslySetInnerHTML":
      if (a != null) {
        if (typeof a != "object" || !("__html" in a)) throw Error(N(61));
        if (((l = a.__html), l != null)) {
          if (n.children != null) throw Error(N(60));
          e.innerHTML = l;
        }
      }
      break;
    case "children":
      typeof a == "string"
        ? Ra(e, a)
        : (typeof a == "number" || typeof a == "bigint") && Ra(e, "" + a);
      break;
    case "onScroll":
      a != null && L("scroll", e);
      break;
    case "onScrollEnd":
      a != null && L("scrollend", e);
      break;
    case "onClick":
      a != null && (e.onclick = qt);
      break;
    case "suppressContentEditableWarning":
    case "suppressHydrationWarning":
    case "innerHTML":
    case "ref":
      break;
    case "innerText":
    case "textContent":
      break;
    default:
      if (!Yd.hasOwnProperty(l))
        e: {
          if (
            l[0] === "o" &&
            l[1] === "n" &&
            ((n = l.endsWith("Capture")),
            (t = l.slice(2, n ? l.length - 7 : void 0)),
            (u = e[Ye] || null),
            (u = u != null ? u[l] : null),
            typeof u == "function" && e.removeEventListener(t, u, n),
            typeof a == "function")
          ) {
            (typeof u != "function" &&
              u !== null &&
              (l in e
                ? (e[l] = null)
                : e.hasAttribute(l) && e.removeAttribute(l)),
              e.addEventListener(t, a, n));
            break e;
          }
          l in e ? (e[l] = a) : a === !0 ? e.setAttribute(l, "") : Ou(e, l, a);
        }
  }
}
function Re(e, t, l) {
  switch (t) {
    case "div":
    case "span":
    case "svg":
    case "path":
    case "a":
    case "g":
    case "p":
    case "li":
      break;
    case "img":
      (L("error", e), L("load", e));
      var a = !1,
        n = !1,
        u;
      for (u in l)
        if (l.hasOwnProperty(u)) {
          var i = l[u];
          if (i != null)
            switch (u) {
              case "src":
                a = !0;
                break;
              case "srcSet":
                n = !0;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(N(137, t));
              default:
                J(e, t, u, i, l, null);
            }
        }
      (n && J(e, t, "srcSet", l.srcSet, l, null),
        a && J(e, t, "src", l.src, l, null));
      return;
    case "input":
      L("invalid", e);
      var s = (u = i = n = null),
        c = null,
        r = null;
      for (a in l)
        if (l.hasOwnProperty(a)) {
          var o = l[a];
          if (o != null)
            switch (a) {
              case "name":
                n = o;
                break;
              case "type":
                i = o;
                break;
              case "checked":
                c = o;
                break;
              case "defaultChecked":
                r = o;
                break;
              case "value":
                u = o;
                break;
              case "defaultValue":
                s = o;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(N(137, t));
                break;
              default:
                J(e, t, a, o, l, null);
            }
        }
      Qd(e, u, s, c, r, i, n, !1);
      return;
    case "select":
      (L("invalid", e), (a = i = u = null));
      for (n in l)
        if (l.hasOwnProperty(n) && ((s = l[n]), s != null))
          switch (n) {
            case "value":
              u = s;
              break;
            case "defaultValue":
              i = s;
              break;
            case "multiple":
              a = s;
            default:
              J(e, t, n, s, l, null);
          }
      ((t = u),
        (l = i),
        (e.multiple = !!a),
        t != null ? va(e, !!a, t, !1) : l != null && va(e, !!a, l, !0));
      return;
    case "textarea":
      (L("invalid", e), (u = n = a = null));
      for (i in l)
        if (l.hasOwnProperty(i) && ((s = l[i]), s != null))
          switch (i) {
            case "value":
              a = s;
              break;
            case "defaultValue":
              n = s;
              break;
            case "children":
              u = s;
              break;
            case "dangerouslySetInnerHTML":
              if (s != null) throw Error(N(91));
              break;
            default:
              J(e, t, i, s, l, null);
          }
      Zd(e, a, n, u);
      return;
    case "option":
      for (c in l)
        if (l.hasOwnProperty(c) && ((a = l[c]), a != null))
          switch (c) {
            case "selected":
              e.selected = a && typeof a != "function" && typeof a != "symbol";
              break;
            default:
              J(e, t, c, a, l, null);
          }
      return;
    case "dialog":
      (L("beforetoggle", e), L("toggle", e), L("cancel", e), L("close", e));
      break;
    case "iframe":
    case "object":
      L("load", e);
      break;
    case "video":
    case "audio":
      for (a = 0; a < wn.length; a++) L(wn[a], e);
      break;
    case "image":
      (L("error", e), L("load", e));
      break;
    case "details":
      L("toggle", e);
      break;
    case "embed":
    case "source":
    case "link":
      (L("error", e), L("load", e));
    case "area":
    case "base":
    case "br":
    case "col":
    case "hr":
    case "keygen":
    case "meta":
    case "param":
    case "track":
    case "wbr":
    case "menuitem":
      for (r in l)
        if (l.hasOwnProperty(r) && ((a = l[r]), a != null))
          switch (r) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(N(137, t));
            default:
              J(e, t, r, a, l, null);
          }
      return;
    default:
      if (nr(t)) {
        for (o in l)
          l.hasOwnProperty(o) &&
            ((a = l[o]), a !== void 0 && zc(e, t, o, a, l, void 0));
        return;
      }
  }
  for (s in l)
    l.hasOwnProperty(s) && ((a = l[s]), a != null && J(e, t, s, a, l, null));
}
function Sg(e, t, l, a) {
  switch (t) {
    case "div":
    case "span":
    case "svg":
    case "path":
    case "a":
    case "g":
    case "p":
    case "li":
      break;
    case "input":
      var n = null,
        u = null,
        i = null,
        s = null,
        c = null,
        r = null,
        o = null;
      for (g in l) {
        var d = l[g];
        if (l.hasOwnProperty(g) && d != null)
          switch (g) {
            case "checked":
              break;
            case "value":
              break;
            case "defaultValue":
              c = d;
            default:
              a.hasOwnProperty(g) || J(e, t, g, null, a, d);
          }
      }
      for (var p in a) {
        var g = a[p];
        if (((d = l[p]), a.hasOwnProperty(p) && (g != null || d != null)))
          switch (p) {
            case "type":
              u = g;
              break;
            case "name":
              n = g;
              break;
            case "checked":
              r = g;
              break;
            case "defaultChecked":
              o = g;
              break;
            case "value":
              i = g;
              break;
            case "defaultValue":
              s = g;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              if (g != null) throw Error(N(137, t));
              break;
            default:
              g !== d && J(e, t, p, g, a, d);
          }
      }
      tc(e, i, s, c, r, o, u, n);
      return;
    case "select":
      g = i = s = p = null;
      for (u in l)
        if (((c = l[u]), l.hasOwnProperty(u) && c != null))
          switch (u) {
            case "value":
              break;
            case "multiple":
              g = c;
            default:
              a.hasOwnProperty(u) || J(e, t, u, null, a, c);
          }
      for (n in a)
        if (
          ((u = a[n]),
          (c = l[n]),
          a.hasOwnProperty(n) && (u != null || c != null))
        )
          switch (n) {
            case "value":
              p = u;
              break;
            case "defaultValue":
              s = u;
              break;
            case "multiple":
              i = u;
            default:
              u !== c && J(e, t, n, u, a, c);
          }
      ((t = s),
        (l = i),
        (a = g),
        p != null
          ? va(e, !!l, p, !1)
          : !!a != !!l &&
            (t != null ? va(e, !!l, t, !0) : va(e, !!l, l ? [] : "", !1)));
      return;
    case "textarea":
      g = p = null;
      for (s in l)
        if (
          ((n = l[s]), l.hasOwnProperty(s) && n != null && !a.hasOwnProperty(s))
        )
          switch (s) {
            case "value":
              break;
            case "children":
              break;
            default:
              J(e, t, s, null, a, n);
          }
      for (i in a)
        if (
          ((n = a[i]),
          (u = l[i]),
          a.hasOwnProperty(i) && (n != null || u != null))
        )
          switch (i) {
            case "value":
              p = n;
              break;
            case "defaultValue":
              g = n;
              break;
            case "children":
              break;
            case "dangerouslySetInnerHTML":
              if (n != null) throw Error(N(91));
              break;
            default:
              n !== u && J(e, t, i, n, a, u);
          }
      Vd(e, p, g);
      return;
    case "option":
      for (var y in l)
        if (
          ((p = l[y]), l.hasOwnProperty(y) && p != null && !a.hasOwnProperty(y))
        )
          switch (y) {
            case "selected":
              e.selected = !1;
              break;
            default:
              J(e, t, y, null, a, p);
          }
      for (c in a)
        if (
          ((p = a[c]),
          (g = l[c]),
          a.hasOwnProperty(c) && p !== g && (p != null || g != null))
        )
          switch (c) {
            case "selected":
              e.selected = p && typeof p != "function" && typeof p != "symbol";
              break;
            default:
              J(e, t, c, p, a, g);
          }
      return;
    case "img":
    case "link":
    case "area":
    case "base":
    case "br":
    case "col":
    case "embed":
    case "hr":
    case "keygen":
    case "meta":
    case "param":
    case "source":
    case "track":
    case "wbr":
    case "menuitem":
      for (var b in l)
        ((p = l[b]),
          l.hasOwnProperty(b) &&
            p != null &&
            !a.hasOwnProperty(b) &&
            J(e, t, b, null, a, p));
      for (r in a)
        if (
          ((p = a[r]),
          (g = l[r]),
          a.hasOwnProperty(r) && p !== g && (p != null || g != null))
        )
          switch (r) {
            case "children":
            case "dangerouslySetInnerHTML":
              if (p != null) throw Error(N(137, t));
              break;
            default:
              J(e, t, r, p, a, g);
          }
      return;
    default:
      if (nr(t)) {
        for (var x in l)
          ((p = l[x]),
            l.hasOwnProperty(x) &&
              p !== void 0 &&
              !a.hasOwnProperty(x) &&
              zc(e, t, x, void 0, a, p));
        for (o in a)
          ((p = a[o]),
            (g = l[o]),
            !a.hasOwnProperty(o) ||
              p === g ||
              (p === void 0 && g === void 0) ||
              zc(e, t, o, p, a, g));
        return;
      }
  }
  for (var m in l)
    ((p = l[m]),
      l.hasOwnProperty(m) &&
        p != null &&
        !a.hasOwnProperty(m) &&
        J(e, t, m, null, a, p));
  for (d in a)
    ((p = a[d]),
      (g = l[d]),
      !a.hasOwnProperty(d) ||
        p === g ||
        (p == null && g == null) ||
        J(e, t, d, p, a, g));
}
function bf(e) {
  switch (e) {
    case "css":
    case "script":
    case "font":
    case "img":
    case "image":
    case "input":
    case "link":
      return !0;
    default:
      return !1;
  }
}
function xg() {
  if (typeof performance.getEntriesByType == "function") {
    for (
      var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0;
      a < l.length;
      a++
    ) {
      var n = l[a],
        u = n.transferSize,
        i = n.initiatorType,
        s = n.duration;
      if (u && s && bf(i)) {
        for (i = 0, s = n.responseEnd, a += 1; a < l.length; a++) {
          var c = l[a],
            r = c.startTime;
          if (r > s) break;
          var o = c.transferSize,
            d = c.initiatorType;
          o &&
            bf(d) &&
            ((c = c.responseEnd), (i += o * (c < s ? 1 : (s - r) / (c - r))));
        }
        if ((--a, (t += (8 * (u + i)) / (n.duration / 1e3)), e++, 10 < e))
          break;
      }
    }
    if (0 < e) return t / e / 1e6;
  }
  return navigator.connection &&
    ((e = navigator.connection.downlink), typeof e == "number")
    ? e
    : 5;
}
var Cc = null,
  Dc = null;
function yi(e) {
  return e.nodeType === 9 ? e : e.ownerDocument;
}
function Sf(e) {
  switch (e) {
    case "http://www.w3.org/2000/svg":
      return 1;
    case "http://www.w3.org/1998/Math/MathML":
      return 2;
    default:
      return 0;
  }
}
function $h(e, t) {
  if (e === 0)
    switch (t) {
      case "svg":
        return 1;
      case "math":
        return 2;
      default:
        return 0;
    }
  return e === 1 && t === "foreignObject" ? 0 : e;
}
function wc(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    typeof t.children == "bigint" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var Ms = null;
function Eg() {
  var e = window.event;
  return e && e.type === "popstate"
    ? e === Ms
      ? !1
      : ((Ms = e), !0)
    : ((Ms = null), !1);
}
var Wh = typeof setTimeout == "function" ? setTimeout : void 0,
  Tg = typeof clearTimeout == "function" ? clearTimeout : void 0,
  xf = typeof Promise == "function" ? Promise : void 0,
  Ng =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof xf < "u"
        ? function (e) {
            return xf.resolve(null).then(e).catch(Ag);
          }
        : Wh;
function Ag(e) {
  setTimeout(function () {
    throw e;
  });
}
function Rl(e) {
  return e === "head";
}
function Ef(e, t) {
  var l = t,
    a = 0;
  do {
    var n = l.nextSibling;
    if ((e.removeChild(l), n && n.nodeType === 8))
      if (((l = n.data), l === "/$" || l === "/&")) {
        if (a === 0) {
          (e.removeChild(n), Ua(t));
          return;
        }
        a--;
      } else if (
        l === "$" ||
        l === "$?" ||
        l === "$~" ||
        l === "$!" ||
        l === "&"
      )
        a++;
      else if (l === "html") Tn(e.ownerDocument.documentElement);
      else if (l === "head") {
        ((l = e.ownerDocument.head), Tn(l));
        for (var u = l.firstChild; u; ) {
          var i = u.nextSibling,
            s = u.nodeName;
          (u[Vn] ||
            s === "SCRIPT" ||
            s === "STYLE" ||
            (s === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
            l.removeChild(u),
            (u = i));
        }
      } else l === "body" && Tn(e.ownerDocument.body);
    l = n;
  } while (l);
  Ua(t);
}
function Tf(e, t) {
  var l = e;
  e = 0;
  do {
    var a = l.nextSibling;
    if (
      (l.nodeType === 1
        ? t
          ? ((l._stashedDisplay = l.style.display), (l.style.display = "none"))
          : ((l.style.display = l._stashedDisplay || ""),
            l.getAttribute("style") === "" && l.removeAttribute("style"))
        : l.nodeType === 3 &&
          (t
            ? ((l._stashedText = l.nodeValue), (l.nodeValue = ""))
            : (l.nodeValue = l._stashedText || "")),
      a && a.nodeType === 8)
    )
      if (((l = a.data), l === "/$")) {
        if (e === 0) break;
        e--;
      } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || e++;
    l = a;
  } while (l);
}
function Uc(e) {
  var t = e.firstChild;
  for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
    var l = t;
    switch (((t = t.nextSibling), l.nodeName)) {
      case "HTML":
      case "HEAD":
      case "BODY":
        (Uc(l), ar(l));
        continue;
      case "SCRIPT":
      case "STYLE":
        continue;
      case "LINK":
        if (l.rel.toLowerCase() === "stylesheet") continue;
    }
    e.removeChild(l);
  }
}
function Rg(e, t, l, a) {
  for (; e.nodeType === 1; ) {
    var n = l;
    if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
      if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
    } else if (a) {
      if (!e[Vn])
        switch (t) {
          case "meta":
            if (!e.hasAttribute("itemprop")) break;
            return e;
          case "link":
            if (
              ((u = e.getAttribute("rel")),
              u === "stylesheet" && e.hasAttribute("data-precedence"))
            )
              break;
            if (
              u !== n.rel ||
              e.getAttribute("href") !==
                (n.href == null || n.href === "" ? null : n.href) ||
              e.getAttribute("crossorigin") !==
                (n.crossOrigin == null ? null : n.crossOrigin) ||
              e.getAttribute("title") !== (n.title == null ? null : n.title)
            )
              break;
            return e;
          case "style":
            if (e.hasAttribute("data-precedence")) break;
            return e;
          case "script":
            if (
              ((u = e.getAttribute("src")),
              (u !== (n.src == null ? null : n.src) ||
                e.getAttribute("type") !== (n.type == null ? null : n.type) ||
                e.getAttribute("crossorigin") !==
                  (n.crossOrigin == null ? null : n.crossOrigin)) &&
                u &&
                e.hasAttribute("async") &&
                !e.hasAttribute("itemprop"))
            )
              break;
            return e;
          default:
            return e;
        }
    } else if (t === "input" && e.type === "hidden") {
      var u = n.name == null ? null : "" + n.name;
      if (n.type === "hidden" && e.getAttribute("name") === u) return e;
    } else return e;
    if (((e = ft(e.nextSibling)), e === null)) break;
  }
  return null;
}
function Og(e, t, l) {
  if (t === "") return null;
  for (; e.nodeType !== 3; )
    if (
      ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
        !l) ||
      ((e = ft(e.nextSibling)), e === null)
    )
      return null;
  return e;
}
function Ph(e, t) {
  for (; e.nodeType !== 8; )
    if (
      ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
        !t) ||
      ((e = ft(e.nextSibling)), e === null)
    )
      return null;
  return e;
}
function Mc(e) {
  return e.data === "$?" || e.data === "$~";
}
function Hc(e) {
  return (
    e.data === "$!" ||
    (e.data === "$?" && e.ownerDocument.readyState !== "loading")
  );
}
function jg(e, t) {
  var l = e.ownerDocument;
  if (e.data === "$~") e._reactRetry = t;
  else if (e.data !== "$?" || l.readyState !== "loading") t();
  else {
    var a = function () {
      (t(), l.removeEventListener("DOMContentLoaded", a));
    };
    (l.addEventListener("DOMContentLoaded", a), (e._reactRetry = a));
  }
}
function ft(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (
        ((t = e.data),
        t === "$" ||
          t === "$!" ||
          t === "$?" ||
          t === "$~" ||
          t === "&" ||
          t === "F!" ||
          t === "F")
      )
        break;
      if (t === "/$" || t === "/&") return null;
    }
  }
  return e;
}
var Bc = null;
function Nf(e) {
  e = e.nextSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var l = e.data;
      if (l === "/$" || l === "/&") {
        if (t === 0) return ft(e.nextSibling);
        t--;
      } else
        (l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&") ||
          t++;
    }
    e = e.nextSibling;
  }
  return null;
}
function Af(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var l = e.data;
      if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
        if (t === 0) return e;
        t--;
      } else (l !== "/$" && l !== "/&") || t++;
    }
    e = e.previousSibling;
  }
  return null;
}
function Ih(e, t, l) {
  switch (((t = yi(l)), e)) {
    case "html":
      if (((e = t.documentElement), !e)) throw Error(N(452));
      return e;
    case "head":
      if (((e = t.head), !e)) throw Error(N(453));
      return e;
    case "body":
      if (((e = t.body), !e)) throw Error(N(454));
      return e;
    default:
      throw Error(N(451));
  }
}
function Tn(e) {
  for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
  ar(e);
}
var dt = new Map(),
  Rf = new Set();
function gi(e) {
  return typeof e.getRootNode == "function"
    ? e.getRootNode()
    : e.nodeType === 9
      ? e
      : e.ownerDocument;
}
var Wt = Q.d;
Q.d = { f: _g, r: zg, D: Cg, C: Dg, L: wg, m: Ug, X: Hg, S: Mg, M: Bg };
function _g() {
  var e = Wt.f(),
    t = qi();
  return e || t;
}
function zg(e) {
  var t = La(e);
  t !== null && t.tag === 5 && t.type === "form" ? Km(t) : Wt.r(e);
}
var Xa = typeof document > "u" ? null : document;
function ep(e, t, l) {
  var a = Xa;
  if (a && typeof t == "string" && t) {
    var n = st(t);
    ((n = 'link[rel="' + e + '"][href="' + n + '"]'),
      typeof l == "string" && (n += '[crossorigin="' + l + '"]'),
      Rf.has(n) ||
        (Rf.add(n),
        (e = { rel: e, crossOrigin: l, href: t }),
        a.querySelector(n) === null &&
          ((t = a.createElement("link")),
          Re(t, "link", e),
          be(t),
          a.head.appendChild(t))));
  }
}
function Cg(e) {
  (Wt.D(e), ep("dns-prefetch", e, null));
}
function Dg(e, t) {
  (Wt.C(e, t), ep("preconnect", e, t));
}
function wg(e, t, l) {
  Wt.L(e, t, l);
  var a = Xa;
  if (a && e && t) {
    var n = 'link[rel="preload"][as="' + st(t) + '"]';
    t === "image" && l && l.imageSrcSet
      ? ((n += '[imagesrcset="' + st(l.imageSrcSet) + '"]'),
        typeof l.imageSizes == "string" &&
          (n += '[imagesizes="' + st(l.imageSizes) + '"]'))
      : (n += '[href="' + st(e) + '"]');
    var u = n;
    switch (t) {
      case "style":
        u = wa(e);
        break;
      case "script":
        u = Qa(e);
    }
    dt.has(u) ||
      ((e = te(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t,
        },
        l,
      )),
      dt.set(u, e),
      a.querySelector(n) !== null ||
        (t === "style" && a.querySelector($n(u))) ||
        (t === "script" && a.querySelector(Wn(u))) ||
        ((t = a.createElement("link")),
        Re(t, "link", e),
        be(t),
        a.head.appendChild(t)));
  }
}
function Ug(e, t) {
  Wt.m(e, t);
  var l = Xa;
  if (l && e) {
    var a = t && typeof t.as == "string" ? t.as : "script",
      n = 'link[rel="modulepreload"][as="' + st(a) + '"][href="' + st(e) + '"]',
      u = n;
    switch (a) {
      case "audioworklet":
      case "paintworklet":
      case "serviceworker":
      case "sharedworker":
      case "worker":
      case "script":
        u = Qa(e);
    }
    if (
      !dt.has(u) &&
      ((e = te({ rel: "modulepreload", href: e }, t)),
      dt.set(u, e),
      l.querySelector(n) === null)
    ) {
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          if (l.querySelector(Wn(u))) return;
      }
      ((a = l.createElement("link")),
        Re(a, "link", e),
        be(a),
        l.head.appendChild(a));
    }
  }
}
function Mg(e, t, l) {
  Wt.S(e, t, l);
  var a = Xa;
  if (a && e) {
    var n = ga(a).hoistableStyles,
      u = wa(e);
    t = t || "default";
    var i = n.get(u);
    if (!i) {
      var s = { loading: 0, preload: null };
      if ((i = a.querySelector($n(u)))) s.loading = 5;
      else {
        ((e = te({ rel: "stylesheet", href: e, "data-precedence": t }, l)),
          (l = dt.get(u)) && Xr(e, l));
        var c = (i = a.createElement("link"));
        (be(c),
          Re(c, "link", e),
          (c._p = new Promise(function (r, o) {
            ((c.onload = r), (c.onerror = o));
          })),
          c.addEventListener("load", function () {
            s.loading |= 1;
          }),
          c.addEventListener("error", function () {
            s.loading |= 2;
          }),
          (s.loading |= 4),
          Lu(i, t, a));
      }
      ((i = { type: "stylesheet", instance: i, count: 1, state: s }),
        n.set(u, i));
    }
  }
}
function Hg(e, t) {
  Wt.X(e, t);
  var l = Xa;
  if (l && e) {
    var a = ga(l).hoistableScripts,
      n = Qa(e),
      u = a.get(n);
    u ||
      ((u = l.querySelector(Wn(n))),
      u ||
        ((e = te({ src: e, async: !0 }, t)),
        (t = dt.get(n)) && Qr(e, t),
        (u = l.createElement("script")),
        be(u),
        Re(u, "link", e),
        l.head.appendChild(u)),
      (u = { type: "script", instance: u, count: 1, state: null }),
      a.set(n, u));
  }
}
function Bg(e, t) {
  Wt.M(e, t);
  var l = Xa;
  if (l && e) {
    var a = ga(l).hoistableScripts,
      n = Qa(e),
      u = a.get(n);
    u ||
      ((u = l.querySelector(Wn(n))),
      u ||
        ((e = te({ src: e, async: !0, type: "module" }, t)),
        (t = dt.get(n)) && Qr(e, t),
        (u = l.createElement("script")),
        be(u),
        Re(u, "link", e),
        l.head.appendChild(u)),
      (u = { type: "script", instance: u, count: 1, state: null }),
      a.set(n, u));
  }
}
function Of(e, t, l, a) {
  var n = (n = fl.current) ? gi(n) : null;
  if (!n) throw Error(N(446));
  switch (e) {
    case "meta":
    case "title":
      return null;
    case "style":
      return typeof l.precedence == "string" && typeof l.href == "string"
        ? ((t = wa(l.href)),
          (l = ga(n).hoistableStyles),
          (a = l.get(t)),
          a ||
            ((a = { type: "style", instance: null, count: 0, state: null }),
            l.set(t, a)),
          a)
        : { type: "void", instance: null, count: 0, state: null };
    case "link":
      if (
        l.rel === "stylesheet" &&
        typeof l.href == "string" &&
        typeof l.precedence == "string"
      ) {
        e = wa(l.href);
        var u = ga(n).hoistableStyles,
          i = u.get(e);
        if (
          (i ||
            ((n = n.ownerDocument || n),
            (i = {
              type: "stylesheet",
              instance: null,
              count: 0,
              state: { loading: 0, preload: null },
            }),
            u.set(e, i),
            (u = n.querySelector($n(e))) &&
              !u._p &&
              ((i.instance = u), (i.state.loading = 5)),
            dt.has(e) ||
              ((l = {
                rel: "preload",
                as: "style",
                href: l.href,
                crossOrigin: l.crossOrigin,
                integrity: l.integrity,
                media: l.media,
                hrefLang: l.hrefLang,
                referrerPolicy: l.referrerPolicy,
              }),
              dt.set(e, l),
              u || Lg(n, e, l, i.state))),
          t && a === null)
        )
          throw Error(N(528, ""));
        return i;
      }
      if (t && a !== null) throw Error(N(529, ""));
      return null;
    case "script":
      return (
        (t = l.async),
        (l = l.src),
        typeof l == "string" &&
        t &&
        typeof t != "function" &&
        typeof t != "symbol"
          ? ((t = Qa(l)),
            (l = ga(n).hoistableScripts),
            (a = l.get(t)),
            a ||
              ((a = { type: "script", instance: null, count: 0, state: null }),
              l.set(t, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null }
      );
    default:
      throw Error(N(444, e));
  }
}
function wa(e) {
  return 'href="' + st(e) + '"';
}
function $n(e) {
  return 'link[rel="stylesheet"][' + e + "]";
}
function tp(e) {
  return te({}, e, { "data-precedence": e.precedence, precedence: null });
}
function Lg(e, t, l, a) {
  e.querySelector('link[rel="preload"][as="style"][' + t + "]")
    ? (a.loading = 1)
    : ((t = e.createElement("link")),
      (a.preload = t),
      t.addEventListener("load", function () {
        return (a.loading |= 1);
      }),
      t.addEventListener("error", function () {
        return (a.loading |= 2);
      }),
      Re(t, "link", l),
      be(t),
      e.head.appendChild(t));
}
function Qa(e) {
  return '[src="' + st(e) + '"]';
}
function Wn(e) {
  return "script[async]" + e;
}
function jf(e, t, l) {
  if ((t.count++, t.instance === null))
    switch (t.type) {
      case "style":
        var a = e.querySelector('style[data-href~="' + st(l.href) + '"]');
        if (a) return ((t.instance = a), be(a), a);
        var n = te({}, l, {
          "data-href": l.href,
          "data-precedence": l.precedence,
          href: null,
          precedence: null,
        });
        return (
          (a = (e.ownerDocument || e).createElement("style")),
          be(a),
          Re(a, "style", n),
          Lu(a, l.precedence, e),
          (t.instance = a)
        );
      case "stylesheet":
        n = wa(l.href);
        var u = e.querySelector($n(n));
        if (u) return ((t.state.loading |= 4), (t.instance = u), be(u), u);
        ((a = tp(l)),
          (n = dt.get(n)) && Xr(a, n),
          (u = (e.ownerDocument || e).createElement("link")),
          be(u));
        var i = u;
        return (
          (i._p = new Promise(function (s, c) {
            ((i.onload = s), (i.onerror = c));
          })),
          Re(u, "link", a),
          (t.state.loading |= 4),
          Lu(u, l.precedence, e),
          (t.instance = u)
        );
      case "script":
        return (
          (u = Qa(l.src)),
          (n = e.querySelector(Wn(u)))
            ? ((t.instance = n), be(n), n)
            : ((a = l),
              (n = dt.get(u)) && ((a = te({}, l)), Qr(a, n)),
              (e = e.ownerDocument || e),
              (n = e.createElement("script")),
              be(n),
              Re(n, "link", a),
              e.head.appendChild(n),
              (t.instance = n))
        );
      case "void":
        return null;
      default:
        throw Error(N(443, t.type));
    }
  else
    t.type === "stylesheet" &&
      !(t.state.loading & 4) &&
      ((a = t.instance), (t.state.loading |= 4), Lu(a, l.precedence, e));
  return t.instance;
}
function Lu(e, t, l) {
  for (
    var a = l.querySelectorAll(
        'link[rel="stylesheet"][data-precedence],style[data-precedence]',
      ),
      n = a.length ? a[a.length - 1] : null,
      u = n,
      i = 0;
    i < a.length;
    i++
  ) {
    var s = a[i];
    if (s.dataset.precedence === t) u = s;
    else if (u !== n) break;
  }
  u
    ? u.parentNode.insertBefore(e, u.nextSibling)
    : ((t = l.nodeType === 9 ? l.head : l), t.insertBefore(e, t.firstChild));
}
function Xr(e, t) {
  (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
    e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
    e.title == null && (e.title = t.title));
}
function Qr(e, t) {
  (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
    e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
    e.integrity == null && (e.integrity = t.integrity));
}
var qu = null;
function _f(e, t, l) {
  if (qu === null) {
    var a = new Map(),
      n = (qu = new Map());
    n.set(l, a);
  } else ((n = qu), (a = n.get(l)), a || ((a = new Map()), n.set(l, a)));
  if (a.has(e)) return a;
  for (
    a.set(e, null), l = l.getElementsByTagName(e), n = 0;
    n < l.length;
    n++
  ) {
    var u = l[n];
    if (
      !(
        u[Vn] ||
        u[Te] ||
        (e === "link" && u.getAttribute("rel") === "stylesheet")
      ) &&
      u.namespaceURI !== "http://www.w3.org/2000/svg"
    ) {
      var i = u.getAttribute(t) || "";
      i = e + i;
      var s = a.get(i);
      s ? s.push(u) : a.set(i, [u]);
    }
  }
  return a;
}
function zf(e, t, l) {
  ((e = e.ownerDocument || e),
    e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null,
    ));
}
function qg(e, t, l) {
  if (l === 1 || t.itemProp != null) return !1;
  switch (e) {
    case "meta":
    case "title":
      return !0;
    case "style":
      if (
        typeof t.precedence != "string" ||
        typeof t.href != "string" ||
        t.href === ""
      )
        break;
      return !0;
    case "link":
      if (
        typeof t.rel != "string" ||
        typeof t.href != "string" ||
        t.href === "" ||
        t.onLoad ||
        t.onError
      )
        break;
      switch (t.rel) {
        case "stylesheet":
          return (
            (e = t.disabled),
            typeof t.precedence == "string" && e == null
          );
        default:
          return !0;
      }
    case "script":
      if (
        t.async &&
        typeof t.async != "function" &&
        typeof t.async != "symbol" &&
        !t.onLoad &&
        !t.onError &&
        t.src &&
        typeof t.src == "string"
      )
        return !0;
  }
  return !1;
}
function lp(e) {
  return !(e.type === "stylesheet" && !(e.state.loading & 3));
}
function Yg(e, t, l, a) {
  if (
    l.type === "stylesheet" &&
    (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
    !(l.state.loading & 4)
  ) {
    if (l.instance === null) {
      var n = wa(a.href),
        u = t.querySelector($n(n));
      if (u) {
        ((t = u._p),
          t !== null &&
            typeof t == "object" &&
            typeof t.then == "function" &&
            (e.count++, (e = vi.bind(e)), t.then(e, e)),
          (l.state.loading |= 4),
          (l.instance = u),
          be(u));
        return;
      }
      ((u = t.ownerDocument || t),
        (a = tp(a)),
        (n = dt.get(n)) && Xr(a, n),
        (u = u.createElement("link")),
        be(u));
      var i = u;
      ((i._p = new Promise(function (s, c) {
        ((i.onload = s), (i.onerror = c));
      })),
        Re(u, "link", a),
        (l.instance = u));
    }
    (e.stylesheets === null && (e.stylesheets = new Map()),
      e.stylesheets.set(l, t),
      (t = l.state.preload) &&
        !(l.state.loading & 3) &&
        (e.count++,
        (l = vi.bind(e)),
        t.addEventListener("load", l),
        t.addEventListener("error", l)));
  }
}
var Hs = 0;
function Gg(e, t) {
  return (
    e.stylesheets && e.count === 0 && Yu(e, e.stylesheets),
    0 < e.count || 0 < e.imgCount
      ? function (l) {
          var a = setTimeout(function () {
            if ((e.stylesheets && Yu(e, e.stylesheets), e.unsuspend)) {
              var u = e.unsuspend;
              ((e.unsuspend = null), u());
            }
          }, 6e4 + t);
          0 < e.imgBytes && Hs === 0 && (Hs = 62500 * xg());
          var n = setTimeout(
            function () {
              if (
                ((e.waitingForImages = !1),
                e.count === 0 &&
                  (e.stylesheets && Yu(e, e.stylesheets), e.unsuspend))
              ) {
                var u = e.unsuspend;
                ((e.unsuspend = null), u());
              }
            },
            (e.imgBytes > Hs ? 50 : 800) + t,
          );
          return (
            (e.unsuspend = l),
            function () {
              ((e.unsuspend = null), clearTimeout(a), clearTimeout(n));
            }
          );
        }
      : null
  );
}
function vi() {
  if (
    (this.count--,
    this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
  ) {
    if (this.stylesheets) Yu(this, this.stylesheets);
    else if (this.unsuspend) {
      var e = this.unsuspend;
      ((this.unsuspend = null), e());
    }
  }
}
var bi = null;
function Yu(e, t) {
  ((e.stylesheets = null),
    e.unsuspend !== null &&
      (e.count++, (bi = new Map()), t.forEach(Xg, e), (bi = null), vi.call(e)));
}
function Xg(e, t) {
  if (!(t.state.loading & 4)) {
    var l = bi.get(e);
    if (l) var a = l.get(null);
    else {
      ((l = new Map()), bi.set(e, l));
      for (
        var n = e.querySelectorAll(
            "link[data-precedence],style[data-precedence]",
          ),
          u = 0;
        u < n.length;
        u++
      ) {
        var i = n[u];
        (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") &&
          (l.set(i.dataset.precedence, i), (a = i));
      }
      a && l.set(null, a);
    }
    ((n = t.instance),
      (i = n.getAttribute("data-precedence")),
      (u = l.get(i) || a),
      u === a && l.set(null, n),
      l.set(i, n),
      this.count++,
      (a = vi.bind(this)),
      n.addEventListener("load", a),
      n.addEventListener("error", a),
      u
        ? u.parentNode.insertBefore(n, u.nextSibling)
        : ((e = e.nodeType === 9 ? e.head : e),
          e.insertBefore(n, e.firstChild)),
      (t.state.loading |= 4));
  }
}
var Mn = {
  $$typeof: Lt,
  Provider: null,
  Consumer: null,
  _currentValue: Bl,
  _currentValue2: Bl,
  _threadCount: 0,
};
function Qg(e, t, l, a, n, u, i, s, c) {
  ((this.tag = 1),
    (this.containerInfo = e),
    (this.pingCache = this.current = this.pendingChildren = null),
    (this.timeoutHandle = -1),
    (this.callbackNode =
      this.next =
      this.pendingContext =
      this.context =
      this.cancelPendingCommit =
        null),
    (this.callbackPriority = 0),
    (this.expirationTimes = us(-1)),
    (this.entangledLanes =
      this.shellSuspendCounter =
      this.errorRecoveryDisabledLanes =
      this.expiredLanes =
      this.warmLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = us(0)),
    (this.hiddenUpdates = us(null)),
    (this.identifierPrefix = a),
    (this.onUncaughtError = n),
    (this.onCaughtError = u),
    (this.onRecoverableError = i),
    (this.pooledCache = null),
    (this.pooledCacheLanes = 0),
    (this.formState = c),
    (this.incompleteTransitions = new Map()));
}
function ap(e, t, l, a, n, u, i, s, c, r, o, d) {
  return (
    (e = new Qg(e, t, l, i, c, r, o, d, s)),
    (t = 1),
    u === !0 && (t |= 24),
    (u = Ze(3, null, null, t)),
    (e.current = u),
    (u.stateNode = e),
    (t = pr()),
    t.refCount++,
    (e.pooledCache = t),
    t.refCount++,
    (u.memoizedState = { element: a, isDehydrated: l, cache: t }),
    vr(u),
    e
  );
}
function np(e) {
  return e ? ((e = ma), e) : ma;
}
function up(e, t, l, a, n, u) {
  ((n = np(n)),
    a.context === null ? (a.context = n) : (a.pendingContext = n),
    (a = ml(t)),
    (a.payload = { element: l }),
    (u = u === void 0 ? null : u),
    u !== null && (a.callback = u),
    (l = hl(e, a, t)),
    l !== null && (Be(l, e, t), pn(l, e, t)));
}
function Cf(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var l = e.retryLane;
    e.retryLane = l !== 0 && l < t ? l : t;
  }
}
function Vr(e, t) {
  (Cf(e, t), (e = e.alternate) && Cf(e, t));
}
function ip(e) {
  if (e.tag === 13 || e.tag === 31) {
    var t = Pl(e, 67108864);
    (t !== null && Be(t, e, 67108864), Vr(e, 67108864));
  }
}
function Df(e) {
  if (e.tag === 13 || e.tag === 31) {
    var t = $e();
    t = tr(t);
    var l = Pl(e, t);
    (l !== null && Be(l, e, t), Vr(e, t));
  }
}
var Si = !0;
function Vg(e, t, l, a) {
  var n = D.T;
  D.T = null;
  var u = Q.p;
  try {
    ((Q.p = 2), Zr(e, t, l, a));
  } finally {
    ((Q.p = u), (D.T = n));
  }
}
function Zg(e, t, l, a) {
  var n = D.T;
  D.T = null;
  var u = Q.p;
  try {
    ((Q.p = 8), Zr(e, t, l, a));
  } finally {
    ((Q.p = u), (D.T = n));
  }
}
function Zr(e, t, l, a) {
  if (Si) {
    var n = Lc(a);
    if (n === null) (Us(e, t, a, xi, l), wf(e, a));
    else if (Jg(n, e, t, l, a)) a.stopPropagation();
    else if ((wf(e, a), t & 4 && -1 < Kg.indexOf(e))) {
      for (; n !== null; ) {
        var u = La(n);
        if (u !== null)
          switch (u.tag) {
            case 3:
              if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                var i = wl(u.pendingLanes);
                if (i !== 0) {
                  var s = u;
                  for (s.pendingLanes |= 2, s.entangledLanes |= 2; i; ) {
                    var c = 1 << (31 - Fe(i));
                    ((s.entanglements[1] |= c), (i &= ~c));
                  }
                  (jt(u), !(X & 6) && ((oi = Je() + 500), Fn(0)));
                }
              }
              break;
            case 31:
            case 13:
              ((s = Pl(u, 2)), s !== null && Be(s, u, 2), qi(), Vr(u, 2));
          }
        if (((u = Lc(a)), u === null && Us(e, t, a, xi, l), u === n)) break;
        n = u;
      }
      n !== null && a.stopPropagation();
    } else Us(e, t, a, null, l);
  }
}
function Lc(e) {
  return ((e = ur(e)), Kr(e));
}
var xi = null;
function Kr(e) {
  if (((xi = null), (e = sa(e)), e !== null)) {
    var t = Yn(e);
    if (t === null) e = null;
    else {
      var l = t.tag;
      if (l === 13) {
        if (((e = Rd(t)), e !== null)) return e;
        e = null;
      } else if (l === 31) {
        if (((e = Od(t)), e !== null)) return e;
        e = null;
      } else if (l === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated)
          return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null;
      } else t !== e && (e = null);
    }
  }
  return ((xi = e), null);
}
function sp(e) {
  switch (e) {
    case "beforetoggle":
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "toggle":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 2;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 8;
    case "message":
      switch (Cy()) {
        case Cd:
          return 2;
        case Dd:
          return 8;
        case $u:
        case Dy:
          return 32;
        case wd:
          return 268435456;
        default:
          return 32;
      }
    default:
      return 32;
  }
}
var qc = !1,
  gl = null,
  vl = null,
  bl = null,
  Hn = new Map(),
  Bn = new Map(),
  nl = [],
  Kg =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
      " ",
    );
function wf(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      gl = null;
      break;
    case "dragenter":
    case "dragleave":
      vl = null;
      break;
    case "mouseover":
    case "mouseout":
      bl = null;
      break;
    case "pointerover":
    case "pointerout":
      Hn.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Bn.delete(t.pointerId);
  }
}
function tn(e, t, l, a, n, u) {
  return e === null || e.nativeEvent !== u
    ? ((e = {
        blockedOn: t,
        domEventName: l,
        eventSystemFlags: a,
        nativeEvent: u,
        targetContainers: [n],
      }),
      t !== null && ((t = La(t)), t !== null && ip(t)),
      e)
    : ((e.eventSystemFlags |= a),
      (t = e.targetContainers),
      n !== null && t.indexOf(n) === -1 && t.push(n),
      e);
}
function Jg(e, t, l, a, n) {
  switch (t) {
    case "focusin":
      return ((gl = tn(gl, e, t, l, a, n)), !0);
    case "dragenter":
      return ((vl = tn(vl, e, t, l, a, n)), !0);
    case "mouseover":
      return ((bl = tn(bl, e, t, l, a, n)), !0);
    case "pointerover":
      var u = n.pointerId;
      return (Hn.set(u, tn(Hn.get(u) || null, e, t, l, a, n)), !0);
    case "gotpointercapture":
      return (
        (u = n.pointerId),
        Bn.set(u, tn(Bn.get(u) || null, e, t, l, a, n)),
        !0
      );
  }
  return !1;
}
function cp(e) {
  var t = sa(e.target);
  if (t !== null) {
    var l = Yn(t);
    if (l !== null) {
      if (((t = l.tag), t === 13)) {
        if (((t = Rd(l)), t !== null)) {
          ((e.blockedOn = t),
            yo(e.priority, function () {
              Df(l);
            }));
          return;
        }
      } else if (t === 31) {
        if (((t = Od(l)), t !== null)) {
          ((e.blockedOn = t),
            yo(e.priority, function () {
              Df(l);
            }));
          return;
        }
      } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Gu(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var l = Lc(e.nativeEvent);
    if (l === null) {
      l = e.nativeEvent;
      var a = new l.constructor(l.type, l);
      ((ac = a), l.target.dispatchEvent(a), (ac = null));
    } else return ((t = La(l)), t !== null && ip(t), (e.blockedOn = l), !1);
    t.shift();
  }
  return !0;
}
function Uf(e, t, l) {
  Gu(e) && l.delete(t);
}
function kg() {
  ((qc = !1),
    gl !== null && Gu(gl) && (gl = null),
    vl !== null && Gu(vl) && (vl = null),
    bl !== null && Gu(bl) && (bl = null),
    Hn.forEach(Uf),
    Bn.forEach(Uf));
}
function xu(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    qc ||
      ((qc = !0),
      ge.unstable_scheduleCallback(ge.unstable_NormalPriority, kg)));
}
var Eu = null;
function Mf(e) {
  Eu !== e &&
    ((Eu = e),
    ge.unstable_scheduleCallback(ge.unstable_NormalPriority, function () {
      Eu === e && (Eu = null);
      for (var t = 0; t < e.length; t += 3) {
        var l = e[t],
          a = e[t + 1],
          n = e[t + 2];
        if (typeof a != "function") {
          if (Kr(a || l) === null) continue;
          break;
        }
        var u = La(l);
        u !== null &&
          (e.splice(t, 3),
          (t -= 3),
          bc(u, { pending: !0, data: n, method: l.method, action: a }, a, n));
      }
    }));
}
function Ua(e) {
  function t(c) {
    return xu(c, e);
  }
  (gl !== null && xu(gl, e),
    vl !== null && xu(vl, e),
    bl !== null && xu(bl, e),
    Hn.forEach(t),
    Bn.forEach(t));
  for (var l = 0; l < nl.length; l++) {
    var a = nl[l];
    a.blockedOn === e && (a.blockedOn = null);
  }
  for (; 0 < nl.length && ((l = nl[0]), l.blockedOn === null); )
    (cp(l), l.blockedOn === null && nl.shift());
  if (((l = (e.ownerDocument || e).$$reactFormReplay), l != null))
    for (a = 0; a < l.length; a += 3) {
      var n = l[a],
        u = l[a + 1],
        i = n[Ye] || null;
      if (typeof u == "function") i || Mf(l);
      else if (i) {
        var s = null;
        if (u && u.hasAttribute("formAction")) {
          if (((n = u), (i = u[Ye] || null))) s = i.formAction;
          else if (Kr(n) !== null) continue;
        } else s = i.action;
        (typeof s == "function" ? (l[a + 1] = s) : (l.splice(a, 3), (a -= 3)),
          Mf(l));
      }
    }
}
function rp() {
  function e(u) {
    u.canIntercept &&
      u.info === "react-transition" &&
      u.intercept({
        handler: function () {
          return new Promise(function (i) {
            return (n = i);
          });
        },
        focusReset: "manual",
        scroll: "manual",
      });
  }
  function t() {
    (n !== null && (n(), (n = null)), a || setTimeout(l, 20));
  }
  function l() {
    if (!a && !navigation.transition) {
      var u = navigation.currentEntry;
      u &&
        u.url != null &&
        navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace",
        });
    }
  }
  if (typeof navigation == "object") {
    var a = !1,
      n = null;
    return (
      navigation.addEventListener("navigate", e),
      navigation.addEventListener("navigatesuccess", t),
      navigation.addEventListener("navigateerror", t),
      setTimeout(l, 100),
      function () {
        ((a = !0),
          navigation.removeEventListener("navigate", e),
          navigation.removeEventListener("navigatesuccess", t),
          navigation.removeEventListener("navigateerror", t),
          n !== null && (n(), (n = null)));
      }
    );
  }
}
function Jr(e) {
  this._internalRoot = e;
}
Xi.prototype.render = Jr.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(N(409));
  var l = t.current,
    a = $e();
  up(l, a, e, t, null, null);
};
Xi.prototype.unmount = Jr.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    (up(e.current, 2, null, e, null, null), qi(), (t[Ba] = null));
  }
};
function Xi(e) {
  this._internalRoot = e;
}
Xi.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = Ld();
    e = { blockedOn: null, target: e, priority: t };
    for (var l = 0; l < nl.length && t !== 0 && t < nl[l].priority; l++);
    (nl.splice(l, 0, e), l === 0 && cp(e));
  }
};
var Hf = Nd.version;
if (Hf !== "19.2.4") throw Error(N(527, Hf, "19.2.4"));
Q.findDOMNode = function (e) {
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(N(188))
      : ((e = Object.keys(e).join(",")), Error(N(268, e)));
  return (
    (e = Ny(t)),
    (e = e !== null ? jd(e) : null),
    (e = e === null ? null : e.stateNode),
    e
  );
};
var Fg = {
  bundleType: 0,
  version: "19.2.4",
  rendererPackageName: "react-dom",
  currentDispatcherRef: D,
  reconcilerVersion: "19.2.4",
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Tu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Tu.isDisabled && Tu.supportsFiber)
    try {
      ((Gn = Tu.inject(Fg)), (ke = Tu));
    } catch {}
}
Ai.createRoot = function (e, t) {
  if (!Ad(e)) throw Error(N(299));
  var l = !1,
    a = "",
    n = eh,
    u = th,
    i = lh;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (l = !0),
      t.identifierPrefix !== void 0 && (a = t.identifierPrefix),
      t.onUncaughtError !== void 0 && (n = t.onUncaughtError),
      t.onCaughtError !== void 0 && (u = t.onCaughtError),
      t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
    (t = ap(e, 1, !1, null, null, l, a, null, n, u, i, rp)),
    (e[Ba] = t.current),
    Gr(e),
    new Jr(t)
  );
};
Ai.hydrateRoot = function (e, t, l) {
  if (!Ad(e)) throw Error(N(299));
  var a = !1,
    n = "",
    u = eh,
    i = th,
    s = lh,
    c = null;
  return (
    l != null &&
      (l.unstable_strictMode === !0 && (a = !0),
      l.identifierPrefix !== void 0 && (n = l.identifierPrefix),
      l.onUncaughtError !== void 0 && (u = l.onUncaughtError),
      l.onCaughtError !== void 0 && (i = l.onCaughtError),
      l.onRecoverableError !== void 0 && (s = l.onRecoverableError),
      l.formState !== void 0 && (c = l.formState)),
    (t = ap(e, 1, !0, t, l ?? null, a, n, c, u, i, s, rp)),
    (t.context = np(null)),
    (l = t.current),
    (a = $e()),
    (a = tr(a)),
    (n = ml(a)),
    (n.callback = null),
    hl(l, n, a),
    (l = a),
    (t.current.lanes = l),
    Qn(t, l),
    jt(t),
    (e[Ba] = t.current),
    Gr(e),
    new Xi(t)
  );
};
Ai.version = "19.2.4";
function op() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(op);
    } catch (e) {
      console.error(e);
    }
}
(op(), (vd.exports = Ai));
var $g = vd.exports;
const Wg = cd($g);
/**
 * react-router v7.13.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ var Bf = "popstate";
function Lf(e) {
  return (
    typeof e == "object" &&
    e != null &&
    "pathname" in e &&
    "search" in e &&
    "hash" in e &&
    "state" in e &&
    "key" in e
  );
}
function Pg(e = {}) {
  function t(a, n) {
    var r;
    let u = (r = n.state) == null ? void 0 : r.masked,
      { pathname: i, search: s, hash: c } = u || a.location;
    return Yc(
      "",
      { pathname: i, search: s, hash: c },
      (n.state && n.state.usr) || null,
      (n.state && n.state.key) || "default",
      u
        ? {
            pathname: a.location.pathname,
            search: a.location.search,
            hash: a.location.hash,
          }
        : void 0,
    );
  }
  function l(a, n) {
    return typeof n == "string" ? n : Ln(n);
  }
  return ev(t, l, null, e);
}
function ne(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function gt(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function Ig() {
  return Math.random().toString(36).substring(2, 10);
}
function qf(e, t) {
  return {
    usr: e.state,
    key: e.key,
    idx: t,
    masked: e.unstable_mask
      ? { pathname: e.pathname, search: e.search, hash: e.hash }
      : void 0,
  };
}
function Yc(e, t, l = null, a, n) {
  return {
    pathname: typeof e == "string" ? e : e.pathname,
    search: "",
    hash: "",
    ...(typeof t == "string" ? Va(t) : t),
    state: l,
    key: (t && t.key) || a || Ig(),
    unstable_mask: n,
  };
}
function Ln({ pathname: e = "/", search: t = "", hash: l = "" }) {
  return (
    t && t !== "?" && (e += t.charAt(0) === "?" ? t : "?" + t),
    l && l !== "#" && (e += l.charAt(0) === "#" ? l : "#" + l),
    e
  );
}
function Va(e) {
  let t = {};
  if (e) {
    let l = e.indexOf("#");
    l >= 0 && ((t.hash = e.substring(l)), (e = e.substring(0, l)));
    let a = e.indexOf("?");
    (a >= 0 && ((t.search = e.substring(a)), (e = e.substring(0, a))),
      e && (t.pathname = e));
  }
  return t;
}
function ev(e, t, l, a = {}) {
  let { window: n = document.defaultView, v5Compat: u = !1 } = a,
    i = n.history,
    s = "POP",
    c = null,
    r = o();
  r == null && ((r = 0), i.replaceState({ ...i.state, idx: r }, ""));
  function o() {
    return (i.state || { idx: null }).idx;
  }
  function d() {
    s = "POP";
    let x = o(),
      m = x == null ? null : x - r;
    ((r = x), c && c({ action: s, location: b.location, delta: m }));
  }
  function p(x, m) {
    s = "PUSH";
    let h = Lf(x) ? x : Yc(b.location, x, m);
    r = o() + 1;
    let v = qf(h, r),
      S = b.createHref(h.unstable_mask || h);
    try {
      i.pushState(v, "", S);
    } catch (A) {
      if (A instanceof DOMException && A.name === "DataCloneError") throw A;
      n.location.assign(S);
    }
    u && c && c({ action: s, location: b.location, delta: 1 });
  }
  function g(x, m) {
    s = "REPLACE";
    let h = Lf(x) ? x : Yc(b.location, x, m);
    r = o();
    let v = qf(h, r),
      S = b.createHref(h.unstable_mask || h);
    (i.replaceState(v, "", S),
      u && c && c({ action: s, location: b.location, delta: 0 }));
  }
  function y(x) {
    return tv(x);
  }
  let b = {
    get action() {
      return s;
    },
    get location() {
      return e(n, i);
    },
    listen(x) {
      if (c) throw new Error("A history only accepts one active listener");
      return (
        n.addEventListener(Bf, d),
        (c = x),
        () => {
          (n.removeEventListener(Bf, d), (c = null));
        }
      );
    },
    createHref(x) {
      return t(n, x);
    },
    createURL: y,
    encodeLocation(x) {
      let m = y(x);
      return { pathname: m.pathname, search: m.search, hash: m.hash };
    },
    push: p,
    replace: g,
    go(x) {
      return i.go(x);
    },
  };
  return b;
}
function tv(e, t = !1) {
  let l = "http://localhost";
  (typeof window < "u" &&
    (l =
      window.location.origin !== "null"
        ? window.location.origin
        : window.location.href),
    ne(l, "No window.location.(origin|href) available to create URL"));
  let a = typeof e == "string" ? e : Ln(e);
  return (
    (a = a.replace(/ $/, "%20")),
    !t && a.startsWith("//") && (a = l + a),
    new URL(a, l)
  );
}
function fp(e, t, l = "/") {
  return lv(e, t, l, !1);
}
function lv(e, t, l, a) {
  let n = typeof t == "string" ? Va(t) : t,
    u = $t(n.pathname || "/", l);
  if (u == null) return null;
  let i = dp(e);
  av(i);
  let s = null;
  for (let c = 0; s == null && c < i.length; ++c) {
    let r = hv(u);
    s = dv(i[c], r, a);
  }
  return s;
}
function dp(e, t = [], l = [], a = "", n = !1) {
  let u = (i, s, c = n, r) => {
    let o = {
      relativePath: r === void 0 ? i.path || "" : r,
      caseSensitive: i.caseSensitive === !0,
      childrenIndex: s,
      route: i,
    };
    if (o.relativePath.startsWith("/")) {
      if (!o.relativePath.startsWith(a) && c) return;
      (ne(
        o.relativePath.startsWith(a),
        `Absolute route path "${o.relativePath}" nested under path "${a}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
        (o.relativePath = o.relativePath.slice(a.length)));
    }
    let d = Rt([a, o.relativePath]),
      p = l.concat(o);
    (i.children &&
      i.children.length > 0 &&
      (ne(
        i.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${d}".`,
      ),
      dp(i.children, t, p, d, c)),
      !(i.path == null && !i.index) &&
        t.push({ path: d, score: ov(d, i.index), routesMeta: p }));
  };
  return (
    e.forEach((i, s) => {
      var c;
      if (i.path === "" || !((c = i.path) != null && c.includes("?"))) u(i, s);
      else for (let r of mp(i.path)) u(i, s, !0, r);
    }),
    t
  );
}
function mp(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [l, ...a] = t,
    n = l.endsWith("?"),
    u = l.replace(/\?$/, "");
  if (a.length === 0) return n ? [u, ""] : [u];
  let i = mp(a.join("/")),
    s = [];
  return (
    s.push(...i.map((c) => (c === "" ? u : [u, c].join("/")))),
    n && s.push(...i),
    s.map((c) => (e.startsWith("/") && c === "" ? "/" : c))
  );
}
function av(e) {
  e.sort((t, l) =>
    t.score !== l.score
      ? l.score - t.score
      : fv(
          t.routesMeta.map((a) => a.childrenIndex),
          l.routesMeta.map((a) => a.childrenIndex),
        ),
  );
}
var nv = /^:[\w-]+$/,
  uv = 3,
  iv = 2,
  sv = 1,
  cv = 10,
  rv = -2,
  Yf = (e) => e === "*";
function ov(e, t) {
  let l = e.split("/"),
    a = l.length;
  return (
    l.some(Yf) && (a += rv),
    t && (a += iv),
    l
      .filter((n) => !Yf(n))
      .reduce((n, u) => n + (nv.test(u) ? uv : u === "" ? sv : cv), a)
  );
}
function fv(e, t) {
  return e.length === t.length && e.slice(0, -1).every((a, n) => a === t[n])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function dv(e, t, l = !1) {
  let { routesMeta: a } = e,
    n = {},
    u = "/",
    i = [];
  for (let s = 0; s < a.length; ++s) {
    let c = a[s],
      r = s === a.length - 1,
      o = u === "/" ? t : t.slice(u.length) || "/",
      d = Ei(
        { path: c.relativePath, caseSensitive: c.caseSensitive, end: r },
        o,
      ),
      p = c.route;
    if (
      (!d &&
        r &&
        l &&
        !a[a.length - 1].route.index &&
        (d = Ei(
          { path: c.relativePath, caseSensitive: c.caseSensitive, end: !1 },
          o,
        )),
      !d)
    )
      return null;
    (Object.assign(n, d.params),
      i.push({
        params: n,
        pathname: Rt([u, d.pathname]),
        pathnameBase: vv(Rt([u, d.pathnameBase])),
        route: p,
      }),
      d.pathnameBase !== "/" && (u = Rt([u, d.pathnameBase])));
  }
  return i;
}
function Ei(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [l, a] = mv(e.path, e.caseSensitive, e.end),
    n = t.match(l);
  if (!n) return null;
  let u = n[0],
    i = u.replace(/(.)\/+$/, "$1"),
    s = n.slice(1);
  return {
    params: a.reduce((r, { paramName: o, isOptional: d }, p) => {
      if (o === "*") {
        let y = s[p] || "";
        i = u.slice(0, u.length - y.length).replace(/(.)\/+$/, "$1");
      }
      const g = s[p];
      return (
        d && !g ? (r[o] = void 0) : (r[o] = (g || "").replace(/%2F/g, "/")),
        r
      );
    }, {}),
    pathname: u,
    pathnameBase: i,
    pattern: e,
  };
}
function mv(e, t = !1, l = !0) {
  gt(
    e === "*" || !e.endsWith("*") || e.endsWith("/*"),
    `Route path "${e}" will be treated as if it were "${e.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/, "/*")}".`,
  );
  let a = [],
    n =
      "^" +
      e
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(/\/:([\w-]+)(\?)?/g, (i, s, c, r, o) => {
          if ((a.push({ paramName: s, isOptional: c != null }), c)) {
            let d = o.charAt(r + i.length);
            return d && d !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
          }
          return "/([^\\/]+)";
        })
        .replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return (
    e.endsWith("*")
      ? (a.push({ paramName: "*" }),
        (n += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : l
        ? (n += "\\/*$")
        : e !== "" && e !== "/" && (n += "(?:(?=\\/|$))"),
    [new RegExp(n, t ? void 0 : "i"), a]
  );
}
function hv(e) {
  try {
    return e
      .split("/")
      .map((t) => decodeURIComponent(t).replace(/\//g, "%2F"))
      .join("/");
  } catch (t) {
    return (
      gt(
        !1,
        `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`,
      ),
      e
    );
  }
}
function $t(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let l = t.endsWith("/") ? t.length - 1 : t.length,
    a = e.charAt(l);
  return a && a !== "/" ? null : e.slice(l) || "/";
}
var pv = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
function yv(e, t = "/") {
  let {
      pathname: l,
      search: a = "",
      hash: n = "",
    } = typeof e == "string" ? Va(e) : e,
    u;
  return (
    l
      ? ((l = l.replace(/\/\/+/g, "/")),
        l.startsWith("/") ? (u = Gf(l.substring(1), "/")) : (u = Gf(l, t)))
      : (u = t),
    { pathname: u, search: bv(a), hash: Sv(n) }
  );
}
function Gf(e, t) {
  let l = t.replace(/\/+$/, "").split("/");
  return (
    e.split("/").forEach((n) => {
      n === ".." ? l.length > 1 && l.pop() : n !== "." && l.push(n);
    }),
    l.length > 1 ? l.join("/") : "/"
  );
}
function Bs(e, t, l, a) {
  return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(a)}].  Please separate it out to the \`to.${l}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function gv(e) {
  return e.filter(
    (t, l) => l === 0 || (t.route.path && t.route.path.length > 0),
  );
}
function kr(e) {
  let t = gv(e);
  return t.map((l, a) => (a === t.length - 1 ? l.pathname : l.pathnameBase));
}
function Qi(e, t, l, a = !1) {
  let n;
  typeof e == "string"
    ? (n = Va(e))
    : ((n = { ...e }),
      ne(
        !n.pathname || !n.pathname.includes("?"),
        Bs("?", "pathname", "search", n),
      ),
      ne(
        !n.pathname || !n.pathname.includes("#"),
        Bs("#", "pathname", "hash", n),
      ),
      ne(!n.search || !n.search.includes("#"), Bs("#", "search", "hash", n)));
  let u = e === "" || n.pathname === "",
    i = u ? "/" : n.pathname,
    s;
  if (i == null) s = l;
  else {
    let d = t.length - 1;
    if (!a && i.startsWith("..")) {
      let p = i.split("/");
      for (; p[0] === ".."; ) (p.shift(), (d -= 1));
      n.pathname = p.join("/");
    }
    s = d >= 0 ? t[d] : "/";
  }
  let c = yv(n, s),
    r = i && i !== "/" && i.endsWith("/"),
    o = (u || i === ".") && l.endsWith("/");
  return (!c.pathname.endsWith("/") && (r || o) && (c.pathname += "/"), c);
}
var Rt = (e) => e.join("/").replace(/\/\/+/g, "/"),
  vv = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
  bv = (e) => (!e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e),
  Sv = (e) => (!e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e),
  xv = class {
    constructor(e, t, l, a = !1) {
      ((this.status = e),
        (this.statusText = t || ""),
        (this.internal = a),
        l instanceof Error
          ? ((this.data = l.toString()), (this.error = l))
          : (this.data = l));
    }
  };
function Ev(e) {
  return (
    e != null &&
    typeof e.status == "number" &&
    typeof e.statusText == "string" &&
    typeof e.internal == "boolean" &&
    "data" in e
  );
}
function Tv(e) {
  return (
    e
      .map((t) => t.route.path)
      .filter(Boolean)
      .join("/")
      .replace(/\/\/*/g, "/") || "/"
  );
}
var hp =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
function pp(e, t) {
  let l = e;
  if (typeof l != "string" || !pv.test(l))
    return { absoluteURL: void 0, isExternal: !1, to: l };
  let a = l,
    n = !1;
  if (hp)
    try {
      let u = new URL(window.location.href),
        i = l.startsWith("//") ? new URL(u.protocol + l) : new URL(l),
        s = $t(i.pathname, t);
      i.origin === u.origin && s != null
        ? (l = s + i.search + i.hash)
        : (n = !0);
    } catch {
      gt(
        !1,
        `<Link to="${l}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
      );
    }
  return { absoluteURL: a, isExternal: n, to: l };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var yp = ["POST", "PUT", "PATCH", "DELETE"];
new Set(yp);
var Nv = ["GET", ...yp];
new Set(Nv);
var Za = E.createContext(null);
Za.displayName = "DataRouter";
var Vi = E.createContext(null);
Vi.displayName = "DataRouterState";
var Av = E.createContext(!1),
  gp = E.createContext({ isTransitioning: !1 });
gp.displayName = "ViewTransition";
var Rv = E.createContext(new Map());
Rv.displayName = "Fetchers";
var Ov = E.createContext(null);
Ov.displayName = "Await";
var Ie = E.createContext(null);
Ie.displayName = "Navigation";
var Pn = E.createContext(null);
Pn.displayName = "Location";
var _t = E.createContext({ outlet: null, matches: [], isDataRoute: !1 });
_t.displayName = "Route";
var Fr = E.createContext(null);
Fr.displayName = "RouteError";
var vp = "REACT_ROUTER_ERROR",
  jv = "REDIRECT",
  _v = "ROUTE_ERROR_RESPONSE";
function zv(e) {
  if (e.startsWith(`${vp}:${jv}:{`))
    try {
      let t = JSON.parse(e.slice(28));
      if (
        typeof t == "object" &&
        t &&
        typeof t.status == "number" &&
        typeof t.statusText == "string" &&
        typeof t.location == "string" &&
        typeof t.reloadDocument == "boolean" &&
        typeof t.replace == "boolean"
      )
        return t;
    } catch {}
}
function Cv(e) {
  if (e.startsWith(`${vp}:${_v}:{`))
    try {
      let t = JSON.parse(e.slice(40));
      if (
        typeof t == "object" &&
        t &&
        typeof t.status == "number" &&
        typeof t.statusText == "string"
      )
        return new xv(t.status, t.statusText, t.data);
    } catch {}
}
function Dv(e, { relative: t } = {}) {
  ne(
    Ka(),
    "useHref() may be used only in the context of a <Router> component.",
  );
  let { basename: l, navigator: a } = E.useContext(Ie),
    { hash: n, pathname: u, search: i } = eu(e, { relative: t }),
    s = u;
  return (
    l !== "/" && (s = u === "/" ? l : Rt([l, u])),
    a.createHref({ pathname: s, search: i, hash: n })
  );
}
function Ka() {
  return E.useContext(Pn) != null;
}
function bt() {
  return (
    ne(
      Ka(),
      "useLocation() may be used only in the context of a <Router> component.",
    ),
    E.useContext(Pn).location
  );
}
var bp =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Sp(e) {
  E.useContext(Ie).static || E.useLayoutEffect(e);
}
function In() {
  let { isDataRoute: e } = E.useContext(_t);
  return e ? Zv() : wv();
}
function wv() {
  ne(
    Ka(),
    "useNavigate() may be used only in the context of a <Router> component.",
  );
  let e = E.useContext(Za),
    { basename: t, navigator: l } = E.useContext(Ie),
    { matches: a } = E.useContext(_t),
    { pathname: n } = bt(),
    u = JSON.stringify(kr(a)),
    i = E.useRef(!1);
  return (
    Sp(() => {
      i.current = !0;
    }),
    E.useCallback(
      (c, r = {}) => {
        if ((gt(i.current, bp), !i.current)) return;
        if (typeof c == "number") {
          l.go(c);
          return;
        }
        let o = Qi(c, JSON.parse(u), n, r.relative === "path");
        (e == null &&
          t !== "/" &&
          (o.pathname = o.pathname === "/" ? t : Rt([t, o.pathname])),
          (r.replace ? l.replace : l.push)(o, r.state, r));
      },
      [t, l, u, n, e],
    )
  );
}
E.createContext(null);
function eu(e, { relative: t } = {}) {
  let { matches: l } = E.useContext(_t),
    { pathname: a } = bt(),
    n = JSON.stringify(kr(l));
  return E.useMemo(() => Qi(e, JSON.parse(n), a, t === "path"), [e, n, a, t]);
}
function Uv(e, t) {
  return xp(e, t);
}
function xp(e, t, l) {
  var x;
  ne(
    Ka(),
    "useRoutes() may be used only in the context of a <Router> component.",
  );
  let { navigator: a } = E.useContext(Ie),
    { matches: n } = E.useContext(_t),
    u = n[n.length - 1],
    i = u ? u.params : {},
    s = u ? u.pathname : "/",
    c = u ? u.pathnameBase : "/",
    r = u && u.route;
  {
    let m = (r && r.path) || "";
    Tp(
      s,
      !r || m.endsWith("*") || m.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${m}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${m}"> to <Route path="${m === "/" ? "*" : `${m}/*`}">.`,
    );
  }
  let o = bt(),
    d;
  if (t) {
    let m = typeof t == "string" ? Va(t) : t;
    (ne(
      c === "/" || ((x = m.pathname) == null ? void 0 : x.startsWith(c)),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${m.pathname}" was given in the \`location\` prop.`,
    ),
      (d = m));
  } else d = o;
  let p = d.pathname || "/",
    g = p;
  if (c !== "/") {
    let m = c.replace(/^\//, "").split("/");
    g = "/" + p.replace(/^\//, "").split("/").slice(m.length).join("/");
  }
  let y = fp(e, { pathname: g });
  (gt(
    r || y != null,
    `No routes matched location "${d.pathname}${d.search}${d.hash}" `,
  ),
    gt(
      y == null ||
        y[y.length - 1].route.element !== void 0 ||
        y[y.length - 1].route.Component !== void 0 ||
        y[y.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`,
    ));
  let b = qv(
    y &&
      y.map((m) =>
        Object.assign({}, m, {
          params: Object.assign({}, i, m.params),
          pathname: Rt([
            c,
            a.encodeLocation
              ? a.encodeLocation(
                  m.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23"),
                ).pathname
              : m.pathname,
          ]),
          pathnameBase:
            m.pathnameBase === "/"
              ? c
              : Rt([
                  c,
                  a.encodeLocation
                    ? a.encodeLocation(
                        m.pathnameBase
                          .replace(/\?/g, "%3F")
                          .replace(/#/g, "%23"),
                      ).pathname
                    : m.pathnameBase,
                ]),
        }),
      ),
    n,
    l,
  );
  return t && b
    ? E.createElement(
        Pn.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              unstable_mask: void 0,
              ...d,
            },
            navigationType: "POP",
          },
        },
        b,
      )
    : b;
}
function Mv() {
  let e = Vv(),
    t = Ev(e)
      ? `${e.status} ${e.statusText}`
      : e instanceof Error
        ? e.message
        : JSON.stringify(e),
    l = e instanceof Error ? e.stack : null,
    a = "rgba(200,200,200, 0.5)",
    n = { padding: "0.5rem", backgroundColor: a },
    u = { padding: "2px 4px", backgroundColor: a },
    i = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", e),
    (i = E.createElement(
      E.Fragment,
      null,
      E.createElement("p", null, "💿 Hey developer 👋"),
      E.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        E.createElement("code", { style: u }, "ErrorBoundary"),
        " or",
        " ",
        E.createElement("code", { style: u }, "errorElement"),
        " prop on your route.",
      ),
    )),
    E.createElement(
      E.Fragment,
      null,
      E.createElement("h2", null, "Unexpected Application Error!"),
      E.createElement("h3", { style: { fontStyle: "italic" } }, t),
      l ? E.createElement("pre", { style: n }, l) : null,
      i,
    )
  );
}
var Hv = E.createElement(Mv, null),
  Ep = class extends E.Component {
    constructor(e) {
      (super(e),
        (this.state = {
          location: e.location,
          revalidation: e.revalidation,
          error: e.error,
        }));
    }
    static getDerivedStateFromError(e) {
      return { error: e };
    }
    static getDerivedStateFromProps(e, t) {
      return t.location !== e.location ||
        (t.revalidation !== "idle" && e.revalidation === "idle")
        ? { error: e.error, location: e.location, revalidation: e.revalidation }
        : {
            error: e.error !== void 0 ? e.error : t.error,
            location: t.location,
            revalidation: e.revalidation || t.revalidation,
          };
    }
    componentDidCatch(e, t) {
      this.props.onError
        ? this.props.onError(e, t)
        : console.error(
            "React Router caught the following error during render",
            e,
          );
    }
    render() {
      let e = this.state.error;
      if (
        this.context &&
        typeof e == "object" &&
        e &&
        "digest" in e &&
        typeof e.digest == "string"
      ) {
        const l = Cv(e.digest);
        l && (e = l);
      }
      let t =
        e !== void 0
          ? E.createElement(
              _t.Provider,
              { value: this.props.routeContext },
              E.createElement(Fr.Provider, {
                value: e,
                children: this.props.component,
              }),
            )
          : this.props.children;
      return this.context ? E.createElement(Bv, { error: e }, t) : t;
    }
  };
Ep.contextType = Av;
var Ls = new WeakMap();
function Bv({ children: e, error: t }) {
  let { basename: l } = E.useContext(Ie);
  if (
    typeof t == "object" &&
    t &&
    "digest" in t &&
    typeof t.digest == "string"
  ) {
    let a = zv(t.digest);
    if (a) {
      let n = Ls.get(t);
      if (n) throw n;
      let u = pp(a.location, l);
      if (hp && !Ls.get(t))
        if (u.isExternal || a.reloadDocument)
          window.location.href = u.absoluteURL || u.to;
        else {
          const i = Promise.resolve().then(() =>
            window.__reactRouterDataRouter.navigate(u.to, {
              replace: a.replace,
            }),
          );
          throw (Ls.set(t, i), i);
        }
      return E.createElement("meta", {
        httpEquiv: "refresh",
        content: `0;url=${u.absoluteURL || u.to}`,
      });
    }
  }
  return e;
}
function Lv({ routeContext: e, match: t, children: l }) {
  let a = E.useContext(Za);
  return (
    a &&
      a.static &&
      a.staticContext &&
      (t.route.errorElement || t.route.ErrorBoundary) &&
      (a.staticContext._deepestRenderedBoundaryId = t.route.id),
    E.createElement(_t.Provider, { value: e }, l)
  );
}
function qv(e, t = [], l) {
  let a = l == null ? void 0 : l.state;
  if (e == null) {
    if (!a) return null;
    if (a.errors) e = a.matches;
    else if (t.length === 0 && !a.initialized && a.matches.length > 0)
      e = a.matches;
    else return null;
  }
  let n = e,
    u = a == null ? void 0 : a.errors;
  if (u != null) {
    let o = n.findIndex(
      (d) => d.route.id && (u == null ? void 0 : u[d.route.id]) !== void 0,
    );
    (ne(
      o >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(u).join(",")}`,
    ),
      (n = n.slice(0, Math.min(n.length, o + 1))));
  }
  let i = !1,
    s = -1;
  if (l && a) {
    i = a.renderFallback;
    for (let o = 0; o < n.length; o++) {
      let d = n[o];
      if (
        ((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (s = o),
        d.route.id)
      ) {
        let { loaderData: p, errors: g } = a,
          y =
            d.route.loader &&
            !p.hasOwnProperty(d.route.id) &&
            (!g || g[d.route.id] === void 0);
        if (d.route.lazy || y) {
          (l.isStatic && (i = !0),
            s >= 0 ? (n = n.slice(0, s + 1)) : (n = [n[0]]));
          break;
        }
      }
    }
  }
  let c = l == null ? void 0 : l.onError,
    r =
      a && c
        ? (o, d) => {
            var p, g;
            c(o, {
              location: a.location,
              params:
                ((g = (p = a.matches) == null ? void 0 : p[0]) == null
                  ? void 0
                  : g.params) ?? {},
              unstable_pattern: Tv(a.matches),
              errorInfo: d,
            });
          }
        : void 0;
  return n.reduceRight((o, d, p) => {
    let g,
      y = !1,
      b = null,
      x = null;
    a &&
      ((g = u && d.route.id ? u[d.route.id] : void 0),
      (b = d.route.errorElement || Hv),
      i &&
        (s < 0 && p === 0
          ? (Tp(
              "route-fallback",
              !1,
              "No `HydrateFallback` element provided to render during initial hydration",
            ),
            (y = !0),
            (x = null))
          : s === p &&
            ((y = !0), (x = d.route.hydrateFallbackElement || null))));
    let m = t.concat(n.slice(0, p + 1)),
      h = () => {
        let v;
        return (
          g
            ? (v = b)
            : y
              ? (v = x)
              : d.route.Component
                ? (v = E.createElement(d.route.Component, null))
                : d.route.element
                  ? (v = d.route.element)
                  : (v = o),
          E.createElement(Lv, {
            match: d,
            routeContext: { outlet: o, matches: m, isDataRoute: a != null },
            children: v,
          })
        );
      };
    return a && (d.route.ErrorBoundary || d.route.errorElement || p === 0)
      ? E.createElement(Ep, {
          location: a.location,
          revalidation: a.revalidation,
          component: b,
          error: g,
          children: h(),
          routeContext: { outlet: null, matches: m, isDataRoute: !0 },
          onError: r,
        })
      : h();
  }, null);
}
function $r(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Yv(e) {
  let t = E.useContext(Za);
  return (ne(t, $r(e)), t);
}
function Gv(e) {
  let t = E.useContext(Vi);
  return (ne(t, $r(e)), t);
}
function Xv(e) {
  let t = E.useContext(_t);
  return (ne(t, $r(e)), t);
}
function Wr(e) {
  let t = Xv(e),
    l = t.matches[t.matches.length - 1];
  return (
    ne(
      l.route.id,
      `${e} can only be used on routes that contain a unique "id"`,
    ),
    l.route.id
  );
}
function Qv() {
  return Wr("useRouteId");
}
function Vv() {
  var a;
  let e = E.useContext(Fr),
    t = Gv("useRouteError"),
    l = Wr("useRouteError");
  return e !== void 0 ? e : (a = t.errors) == null ? void 0 : a[l];
}
function Zv() {
  let { router: e } = Yv("useNavigate"),
    t = Wr("useNavigate"),
    l = E.useRef(!1);
  return (
    Sp(() => {
      l.current = !0;
    }),
    E.useCallback(
      async (n, u = {}) => {
        (gt(l.current, bp),
          l.current &&
            (typeof n == "number"
              ? await e.navigate(n)
              : await e.navigate(n, { fromRouteId: t, ...u })));
      },
      [e, t],
    )
  );
}
var Xf = {};
function Tp(e, t, l) {
  !t && !Xf[e] && ((Xf[e] = !0), gt(!1, l));
}
E.memo(Kv);
function Kv({ routes: e, future: t, state: l, isStatic: a, onError: n }) {
  return xp(e, void 0, { state: l, isStatic: a, onError: n });
}
function qn({ to: e, replace: t, state: l, relative: a }) {
  ne(
    Ka(),
    "<Navigate> may be used only in the context of a <Router> component.",
  );
  let { static: n } = E.useContext(Ie);
  gt(
    !n,
    "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.",
  );
  let { matches: u } = E.useContext(_t),
    { pathname: i } = bt(),
    s = In(),
    c = Qi(e, kr(u), i, a === "path"),
    r = JSON.stringify(c);
  return (
    E.useEffect(() => {
      s(JSON.parse(r), { replace: t, state: l, relative: a });
    }, [s, r, a, t, l]),
    null
  );
}
function xt(e) {
  ne(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.",
  );
}
function Jv({
  basename: e = "/",
  children: t = null,
  location: l,
  navigationType: a = "POP",
  navigator: n,
  static: u = !1,
  unstable_useTransitions: i,
}) {
  ne(
    !Ka(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.",
  );
  let s = e.replace(/^\/*/, "/"),
    c = E.useMemo(
      () => ({
        basename: s,
        navigator: n,
        static: u,
        unstable_useTransitions: i,
        future: {},
      }),
      [s, n, u, i],
    );
  typeof l == "string" && (l = Va(l));
  let {
      pathname: r = "/",
      search: o = "",
      hash: d = "",
      state: p = null,
      key: g = "default",
      unstable_mask: y,
    } = l,
    b = E.useMemo(() => {
      let x = $t(r, s);
      return x == null
        ? null
        : {
            location: {
              pathname: x,
              search: o,
              hash: d,
              state: p,
              key: g,
              unstable_mask: y,
            },
            navigationType: a,
          };
    }, [s, r, o, d, p, g, a, y]);
  return (
    gt(
      b != null,
      `<Router basename="${s}"> is not able to match the URL "${r}${o}${d}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    b == null
      ? null
      : E.createElement(
          Ie.Provider,
          { value: c },
          E.createElement(Pn.Provider, { children: t, value: b }),
        )
  );
}
function kv({ children: e, location: t }) {
  return Uv(Gc(e), t);
}
function Gc(e, t = []) {
  let l = [];
  return (
    E.Children.forEach(e, (a, n) => {
      if (!E.isValidElement(a)) return;
      let u = [...t, n];
      if (a.type === E.Fragment) {
        l.push.apply(l, Gc(a.props.children, u));
        return;
      }
      (ne(
        a.type === xt,
        `[${typeof a.type == "string" ? a.type : a.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`,
      ),
        ne(
          !a.props.index || !a.props.children,
          "An index route cannot have child routes.",
        ));
      let i = {
        id: a.props.id || u.join("-"),
        caseSensitive: a.props.caseSensitive,
        element: a.props.element,
        Component: a.props.Component,
        index: a.props.index,
        path: a.props.path,
        middleware: a.props.middleware,
        loader: a.props.loader,
        action: a.props.action,
        hydrateFallbackElement: a.props.hydrateFallbackElement,
        HydrateFallback: a.props.HydrateFallback,
        errorElement: a.props.errorElement,
        ErrorBoundary: a.props.ErrorBoundary,
        hasErrorBoundary:
          a.props.hasErrorBoundary === !0 ||
          a.props.ErrorBoundary != null ||
          a.props.errorElement != null,
        shouldRevalidate: a.props.shouldRevalidate,
        handle: a.props.handle,
        lazy: a.props.lazy,
      };
      (a.props.children && (i.children = Gc(a.props.children, u)), l.push(i));
    }),
    l
  );
}
var Xu = "get",
  Qu = "application/x-www-form-urlencoded";
function Zi(e) {
  return typeof HTMLElement < "u" && e instanceof HTMLElement;
}
function Fv(e) {
  return Zi(e) && e.tagName.toLowerCase() === "button";
}
function $v(e) {
  return Zi(e) && e.tagName.toLowerCase() === "form";
}
function Wv(e) {
  return Zi(e) && e.tagName.toLowerCase() === "input";
}
function Pv(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function Iv(e, t) {
  return e.button === 0 && (!t || t === "_self") && !Pv(e);
}
var Nu = null;
function eb() {
  if (Nu === null)
    try {
      (new FormData(document.createElement("form"), 0), (Nu = !1));
    } catch {
      Nu = !0;
    }
  return Nu;
}
var tb = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function qs(e) {
  return e != null && !tb.has(e)
    ? (gt(
        !1,
        `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Qu}"`,
      ),
      null)
    : e;
}
function lb(e, t) {
  let l, a, n, u, i;
  if ($v(e)) {
    let s = e.getAttribute("action");
    ((a = s ? $t(s, t) : null),
      (l = e.getAttribute("method") || Xu),
      (n = qs(e.getAttribute("enctype")) || Qu),
      (u = new FormData(e)));
  } else if (Fv(e) || (Wv(e) && (e.type === "submit" || e.type === "image"))) {
    let s = e.form;
    if (s == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>',
      );
    let c = e.getAttribute("formaction") || s.getAttribute("action");
    if (
      ((a = c ? $t(c, t) : null),
      (l = e.getAttribute("formmethod") || s.getAttribute("method") || Xu),
      (n =
        qs(e.getAttribute("formenctype")) ||
        qs(s.getAttribute("enctype")) ||
        Qu),
      (u = new FormData(s, e)),
      !eb())
    ) {
      let { name: r, type: o, value: d } = e;
      if (o === "image") {
        let p = r ? `${r}.` : "";
        (u.append(`${p}x`, "0"), u.append(`${p}y`, "0"));
      } else r && u.append(r, d);
    }
  } else {
    if (Zi(e))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">',
      );
    ((l = Xu), (a = null), (n = Qu), (i = e));
  }
  return (
    u && n === "text/plain" && ((i = u), (u = void 0)),
    { action: a, method: l.toLowerCase(), encType: n, formData: u, body: i }
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Pr(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function ab(e, t, l, a) {
  let n =
    typeof e == "string"
      ? new URL(
          e,
          typeof window > "u"
            ? "server://singlefetch/"
            : window.location.origin,
        )
      : e;
  return (
    l
      ? n.pathname.endsWith("/")
        ? (n.pathname = `${n.pathname}_.${a}`)
        : (n.pathname = `${n.pathname}.${a}`)
      : n.pathname === "/"
        ? (n.pathname = `_root.${a}`)
        : t && $t(n.pathname, t) === "/"
          ? (n.pathname = `${t.replace(/\/$/, "")}/_root.${a}`)
          : (n.pathname = `${n.pathname.replace(/\/$/, "")}.${a}`),
    n
  );
}
async function nb(e, t) {
  if (e.id in t) return t[e.id];
  try {
    let l = await import(e.module);
    return ((t[e.id] = l), l);
  } catch (l) {
    return (
      console.error(
        `Error loading route module \`${e.module}\`, reloading page...`,
      ),
      console.error(l),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function ub(e) {
  return e == null
    ? !1
    : e.href == null
      ? e.rel === "preload" &&
        typeof e.imageSrcSet == "string" &&
        typeof e.imageSizes == "string"
      : typeof e.rel == "string" && typeof e.href == "string";
}
async function ib(e, t, l) {
  let a = await Promise.all(
    e.map(async (n) => {
      let u = t.routes[n.route.id];
      if (u) {
        let i = await nb(u, l);
        return i.links ? i.links() : [];
      }
      return [];
    }),
  );
  return ob(
    a
      .flat(1)
      .filter(ub)
      .filter((n) => n.rel === "stylesheet" || n.rel === "preload")
      .map((n) =>
        n.rel === "stylesheet"
          ? { ...n, rel: "prefetch", as: "style" }
          : { ...n, rel: "prefetch" },
      ),
  );
}
function Qf(e, t, l, a, n, u) {
  let i = (c, r) => (l[r] ? c.route.id !== l[r].route.id : !0),
    s = (c, r) => {
      var o;
      return (
        l[r].pathname !== c.pathname ||
        (((o = l[r].route.path) == null ? void 0 : o.endsWith("*")) &&
          l[r].params["*"] !== c.params["*"])
      );
    };
  return u === "assets"
    ? t.filter((c, r) => i(c, r) || s(c, r))
    : u === "data"
      ? t.filter((c, r) => {
          var d;
          let o = a.routes[c.route.id];
          if (!o || !o.hasLoader) return !1;
          if (i(c, r) || s(c, r)) return !0;
          if (c.route.shouldRevalidate) {
            let p = c.route.shouldRevalidate({
              currentUrl: new URL(
                n.pathname + n.search + n.hash,
                window.origin,
              ),
              currentParams: ((d = l[0]) == null ? void 0 : d.params) || {},
              nextUrl: new URL(e, window.origin),
              nextParams: c.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof p == "boolean") return p;
          }
          return !0;
        })
      : [];
}
function sb(e, t, { includeHydrateFallback: l } = {}) {
  return cb(
    e
      .map((a) => {
        let n = t.routes[a.route.id];
        if (!n) return [];
        let u = [n.module];
        return (
          n.clientActionModule && (u = u.concat(n.clientActionModule)),
          n.clientLoaderModule && (u = u.concat(n.clientLoaderModule)),
          l &&
            n.hydrateFallbackModule &&
            (u = u.concat(n.hydrateFallbackModule)),
          n.imports && (u = u.concat(n.imports)),
          u
        );
      })
      .flat(1),
  );
}
function cb(e) {
  return [...new Set(e)];
}
function rb(e) {
  let t = {},
    l = Object.keys(e).sort();
  for (let a of l) t[a] = e[a];
  return t;
}
function ob(e, t) {
  let l = new Set();
  return (
    new Set(t),
    e.reduce((a, n) => {
      let u = JSON.stringify(rb(n));
      return (l.has(u) || (l.add(u), a.push({ key: u, link: n })), a);
    }, [])
  );
}
function Np() {
  let e = E.useContext(Za);
  return (
    Pr(
      e,
      "You must render this element inside a <DataRouterContext.Provider> element",
    ),
    e
  );
}
function fb() {
  let e = E.useContext(Vi);
  return (
    Pr(
      e,
      "You must render this element inside a <DataRouterStateContext.Provider> element",
    ),
    e
  );
}
var Ir = E.createContext(void 0);
Ir.displayName = "FrameworkContext";
function Ap() {
  let e = E.useContext(Ir);
  return (
    Pr(e, "You must render this element inside a <HydratedRouter> element"),
    e
  );
}
function db(e, t) {
  let l = E.useContext(Ir),
    [a, n] = E.useState(!1),
    [u, i] = E.useState(!1),
    {
      onFocus: s,
      onBlur: c,
      onMouseEnter: r,
      onMouseLeave: o,
      onTouchStart: d,
    } = t,
    p = E.useRef(null);
  (E.useEffect(() => {
    if ((e === "render" && i(!0), e === "viewport")) {
      let b = (m) => {
          m.forEach((h) => {
            i(h.isIntersecting);
          });
        },
        x = new IntersectionObserver(b, { threshold: 0.5 });
      return (
        p.current && x.observe(p.current),
        () => {
          x.disconnect();
        }
      );
    }
  }, [e]),
    E.useEffect(() => {
      if (a) {
        let b = setTimeout(() => {
          i(!0);
        }, 100);
        return () => {
          clearTimeout(b);
        };
      }
    }, [a]));
  let g = () => {
      n(!0);
    },
    y = () => {
      (n(!1), i(!1));
    };
  return l
    ? e !== "intent"
      ? [u, p, {}]
      : [
          u,
          p,
          {
            onFocus: ln(s, g),
            onBlur: ln(c, y),
            onMouseEnter: ln(r, g),
            onMouseLeave: ln(o, y),
            onTouchStart: ln(d, g),
          },
        ]
    : [!1, p, {}];
}
function ln(e, t) {
  return (l) => {
    (e && e(l), l.defaultPrevented || t(l));
  };
}
function mb({ page: e, ...t }) {
  let { router: l } = Np(),
    a = E.useMemo(() => fp(l.routes, e, l.basename), [l.routes, e, l.basename]);
  return a ? E.createElement(pb, { page: e, matches: a, ...t }) : null;
}
function hb(e) {
  let { manifest: t, routeModules: l } = Ap(),
    [a, n] = E.useState([]);
  return (
    E.useEffect(() => {
      let u = !1;
      return (
        ib(e, t, l).then((i) => {
          u || n(i);
        }),
        () => {
          u = !0;
        }
      );
    }, [e, t, l]),
    a
  );
}
function pb({ page: e, matches: t, ...l }) {
  let a = bt(),
    { future: n, manifest: u, routeModules: i } = Ap(),
    { basename: s } = Np(),
    { loaderData: c, matches: r } = fb(),
    o = E.useMemo(() => Qf(e, t, r, u, a, "data"), [e, t, r, u, a]),
    d = E.useMemo(() => Qf(e, t, r, u, a, "assets"), [e, t, r, u, a]),
    p = E.useMemo(() => {
      if (e === a.pathname + a.search + a.hash) return [];
      let b = new Set(),
        x = !1;
      if (
        (t.forEach((h) => {
          var S;
          let v = u.routes[h.route.id];
          !v ||
            !v.hasLoader ||
            ((!o.some((A) => A.route.id === h.route.id) &&
              h.route.id in c &&
              (S = i[h.route.id]) != null &&
              S.shouldRevalidate) ||
            v.hasClientLoader
              ? (x = !0)
              : b.add(h.route.id));
        }),
        b.size === 0)
      )
        return [];
      let m = ab(e, s, n.unstable_trailingSlashAwareDataRequests, "data");
      return (
        x &&
          b.size > 0 &&
          m.searchParams.set(
            "_routes",
            t
              .filter((h) => b.has(h.route.id))
              .map((h) => h.route.id)
              .join(","),
          ),
        [m.pathname + m.search]
      );
    }, [s, n.unstable_trailingSlashAwareDataRequests, c, a, u, o, t, e, i]),
    g = E.useMemo(() => sb(d, u), [d, u]),
    y = hb(d);
  return E.createElement(
    E.Fragment,
    null,
    p.map((b) =>
      E.createElement("link", {
        key: b,
        rel: "prefetch",
        as: "fetch",
        href: b,
        ...l,
      }),
    ),
    g.map((b) =>
      E.createElement("link", { key: b, rel: "modulepreload", href: b, ...l }),
    ),
    y.map(({ key: b, link: x }) =>
      E.createElement("link", {
        key: b,
        nonce: l.nonce,
        ...x,
        crossOrigin: x.crossOrigin ?? l.crossOrigin,
      }),
    ),
  );
}
function yb(...e) {
  return (t) => {
    e.forEach((l) => {
      typeof l == "function" ? l(t) : l != null && (l.current = t);
    });
  };
}
var gb =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  gb && (window.__reactRouterVersion = "7.13.1");
} catch {}
function vb({
  basename: e,
  children: t,
  unstable_useTransitions: l,
  window: a,
}) {
  let n = E.useRef();
  n.current == null && (n.current = Pg({ window: a, v5Compat: !0 }));
  let u = n.current,
    [i, s] = E.useState({ action: u.action, location: u.location }),
    c = E.useCallback(
      (r) => {
        l === !1 ? s(r) : E.startTransition(() => s(r));
      },
      [l],
    );
  return (
    E.useLayoutEffect(() => u.listen(c), [u, c]),
    E.createElement(Jv, {
      basename: e,
      children: t,
      location: i.location,
      navigationType: i.action,
      navigator: u,
      unstable_useTransitions: l,
    })
  );
}
var Rp = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  ol = E.forwardRef(function (
    {
      onClick: t,
      discover: l = "render",
      prefetch: a = "none",
      relative: n,
      reloadDocument: u,
      replace: i,
      unstable_mask: s,
      state: c,
      target: r,
      to: o,
      preventScrollReset: d,
      viewTransition: p,
      unstable_defaultShouldRevalidate: g,
      ...y
    },
    b,
  ) {
    let {
        basename: x,
        navigator: m,
        unstable_useTransitions: h,
      } = E.useContext(Ie),
      v = typeof o == "string" && Rp.test(o),
      S = pp(o, x);
    o = S.to;
    let A = Dv(o, { relative: n }),
      j = bt(),
      R = null;
    if (s) {
      let _e = Qi(s, [], j.unstable_mask ? j.unstable_mask.pathname : "/", !0);
      (x !== "/" &&
        (_e.pathname = _e.pathname === "/" ? x : Rt([x, _e.pathname])),
        (R = m.createHref(_e)));
    }
    let [_, z, M] = db(a, y),
      xe = xb(o, {
        replace: i,
        unstable_mask: s,
        state: c,
        target: r,
        preventScrollReset: d,
        relative: n,
        viewTransition: p,
        unstable_defaultShouldRevalidate: g,
        unstable_useTransitions: h,
      });
    function je(_e) {
      (t && t(_e), _e.defaultPrevented || xe(_e));
    }
    let mt = !(S.isExternal || u),
      et = E.createElement("a", {
        ...y,
        ...M,
        href: (mt ? R : void 0) || S.absoluteURL || A,
        onClick: mt ? je : t,
        ref: yb(b, z),
        target: r,
        "data-discover": !v && l === "render" ? "true" : void 0,
      });
    return _ && !v
      ? E.createElement(E.Fragment, null, et, E.createElement(mb, { page: A }))
      : et;
  });
ol.displayName = "Link";
var Op = E.forwardRef(function (
  {
    "aria-current": t = "page",
    caseSensitive: l = !1,
    className: a = "",
    end: n = !1,
    style: u,
    to: i,
    viewTransition: s,
    children: c,
    ...r
  },
  o,
) {
  let d = eu(i, { relative: r.relative }),
    p = bt(),
    g = E.useContext(Vi),
    { navigator: y, basename: b } = E.useContext(Ie),
    x = g != null && Rb(d) && s === !0,
    m = y.encodeLocation ? y.encodeLocation(d).pathname : d.pathname,
    h = p.pathname,
    v =
      g && g.navigation && g.navigation.location
        ? g.navigation.location.pathname
        : null;
  (l ||
    ((h = h.toLowerCase()),
    (v = v ? v.toLowerCase() : null),
    (m = m.toLowerCase())),
    v && b && (v = $t(v, b) || v));
  const S = m !== "/" && m.endsWith("/") ? m.length - 1 : m.length;
  let A = h === m || (!n && h.startsWith(m) && h.charAt(S) === "/"),
    j =
      v != null &&
      (v === m || (!n && v.startsWith(m) && v.charAt(m.length) === "/")),
    R = { isActive: A, isPending: j, isTransitioning: x },
    _ = A ? t : void 0,
    z;
  typeof a == "function"
    ? (z = a(R))
    : (z = [
        a,
        A ? "active" : null,
        j ? "pending" : null,
        x ? "transitioning" : null,
      ]
        .filter(Boolean)
        .join(" "));
  let M = typeof u == "function" ? u(R) : u;
  return E.createElement(
    ol,
    {
      ...r,
      "aria-current": _,
      className: z,
      ref: o,
      style: M,
      to: i,
      viewTransition: s,
    },
    typeof c == "function" ? c(R) : c,
  );
});
Op.displayName = "NavLink";
var bb = E.forwardRef(
  (
    {
      discover: e = "render",
      fetcherKey: t,
      navigate: l,
      reloadDocument: a,
      replace: n,
      state: u,
      method: i = Xu,
      action: s,
      onSubmit: c,
      relative: r,
      preventScrollReset: o,
      viewTransition: d,
      unstable_defaultShouldRevalidate: p,
      ...g
    },
    y,
  ) => {
    let { unstable_useTransitions: b } = E.useContext(Ie),
      x = Nb(),
      m = Ab(s, { relative: r }),
      h = i.toLowerCase() === "get" ? "get" : "post",
      v = typeof s == "string" && Rp.test(s),
      S = (A) => {
        if ((c && c(A), A.defaultPrevented)) return;
        A.preventDefault();
        let j = A.nativeEvent.submitter,
          R = (j == null ? void 0 : j.getAttribute("formmethod")) || i,
          _ = () =>
            x(j || A.currentTarget, {
              fetcherKey: t,
              method: R,
              navigate: l,
              replace: n,
              state: u,
              relative: r,
              preventScrollReset: o,
              viewTransition: d,
              unstable_defaultShouldRevalidate: p,
            });
        b && l !== !1 ? E.startTransition(() => _()) : _();
      };
    return E.createElement("form", {
      ref: y,
      method: h,
      action: m,
      onSubmit: a ? c : S,
      ...g,
      "data-discover": !v && e === "render" ? "true" : void 0,
    });
  },
);
bb.displayName = "Form";
function Sb(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function jp(e) {
  let t = E.useContext(Za);
  return (ne(t, Sb(e)), t);
}
function xb(
  e,
  {
    target: t,
    replace: l,
    unstable_mask: a,
    state: n,
    preventScrollReset: u,
    relative: i,
    viewTransition: s,
    unstable_defaultShouldRevalidate: c,
    unstable_useTransitions: r,
  } = {},
) {
  let o = In(),
    d = bt(),
    p = eu(e, { relative: i });
  return E.useCallback(
    (g) => {
      if (Iv(g, t)) {
        g.preventDefault();
        let y = l !== void 0 ? l : Ln(d) === Ln(p),
          b = () =>
            o(e, {
              replace: y,
              unstable_mask: a,
              state: n,
              preventScrollReset: u,
              relative: i,
              viewTransition: s,
              unstable_defaultShouldRevalidate: c,
            });
        r ? E.startTransition(() => b()) : b();
      }
    },
    [d, o, p, l, a, n, t, e, u, i, s, c, r],
  );
}
var Eb = 0,
  Tb = () => `__${String(++Eb)}__`;
function Nb() {
  let { router: e } = jp("useSubmit"),
    { basename: t } = E.useContext(Ie),
    l = Qv(),
    a = e.fetch,
    n = e.navigate;
  return E.useCallback(
    async (u, i = {}) => {
      let { action: s, method: c, encType: r, formData: o, body: d } = lb(u, t);
      if (i.navigate === !1) {
        let p = i.fetcherKey || Tb();
        await a(p, l, i.action || s, {
          unstable_defaultShouldRevalidate: i.unstable_defaultShouldRevalidate,
          preventScrollReset: i.preventScrollReset,
          formData: o,
          body: d,
          formMethod: i.method || c,
          formEncType: i.encType || r,
          flushSync: i.flushSync,
        });
      } else
        await n(i.action || s, {
          unstable_defaultShouldRevalidate: i.unstable_defaultShouldRevalidate,
          preventScrollReset: i.preventScrollReset,
          formData: o,
          body: d,
          formMethod: i.method || c,
          formEncType: i.encType || r,
          replace: i.replace,
          state: i.state,
          fromRouteId: l,
          flushSync: i.flushSync,
          viewTransition: i.viewTransition,
        });
    },
    [a, n, t, l],
  );
}
function Ab(e, { relative: t } = {}) {
  let { basename: l } = E.useContext(Ie),
    a = E.useContext(_t);
  ne(a, "useFormAction must be used inside a RouteContext");
  let [n] = a.matches.slice(-1),
    u = { ...eu(e || ".", { relative: t }) },
    i = bt();
  if (e == null) {
    u.search = i.search;
    let s = new URLSearchParams(u.search),
      c = s.getAll("index");
    if (c.some((o) => o === "")) {
      (s.delete("index"),
        c.filter((d) => d).forEach((d) => s.append("index", d)));
      let o = s.toString();
      u.search = o ? `?${o}` : "";
    }
  }
  return (
    (!e || e === ".") &&
      n.route.index &&
      (u.search = u.search ? u.search.replace(/^\?/, "?index&") : "?index"),
    l !== "/" && (u.pathname = u.pathname === "/" ? l : Rt([l, u.pathname])),
    Ln(u)
  );
}
function Rb(e, { relative: t } = {}) {
  let l = E.useContext(gp);
  ne(
    l != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: a } = jp("useViewTransitionState"),
    n = eu(e, { relative: t });
  if (!l.isTransitioning) return !1;
  let u = $t(l.currentLocation.pathname, a) || l.currentLocation.pathname,
    i = $t(l.nextLocation.pathname, a) || l.nextLocation.pathname;
  return Ei(n.pathname, i) != null || Ei(n.pathname, u) != null;
}
function _p(e, t) {
  return function () {
    return e.apply(t, arguments);
  };
}
const { toString: Ob } = Object.prototype,
  { getPrototypeOf: eo } = Object,
  { iterator: Ki, toStringTag: zp } = Symbol,
  Ji = ((e) => (t) => {
    const l = Ob.call(t);
    return e[l] || (e[l] = l.slice(8, -1).toLowerCase());
  })(Object.create(null)),
  St = (e) => ((e = e.toLowerCase()), (t) => Ji(t) === e),
  ki = (e) => (t) => typeof t === e,
  { isArray: Ja } = Array,
  Ma = ki("undefined");
function tu(e) {
  return (
    e !== null &&
    !Ma(e) &&
    e.constructor !== null &&
    !Ma(e.constructor) &&
    Le(e.constructor.isBuffer) &&
    e.constructor.isBuffer(e)
  );
}
const Cp = St("ArrayBuffer");
function jb(e) {
  let t;
  return (
    typeof ArrayBuffer < "u" && ArrayBuffer.isView
      ? (t = ArrayBuffer.isView(e))
      : (t = e && e.buffer && Cp(e.buffer)),
    t
  );
}
const _b = ki("string"),
  Le = ki("function"),
  Dp = ki("number"),
  lu = (e) => e !== null && typeof e == "object",
  zb = (e) => e === !0 || e === !1,
  Vu = (e) => {
    if (Ji(e) !== "object") return !1;
    const t = eo(e);
    return (
      (t === null ||
        t === Object.prototype ||
        Object.getPrototypeOf(t) === null) &&
      !(zp in e) &&
      !(Ki in e)
    );
  },
  Cb = (e) => {
    if (!lu(e) || tu(e)) return !1;
    try {
      return (
        Object.keys(e).length === 0 &&
        Object.getPrototypeOf(e) === Object.prototype
      );
    } catch {
      return !1;
    }
  },
  Db = St("Date"),
  wb = St("File"),
  Ub = (e) => !!(e && typeof e.uri < "u"),
  Mb = (e) => e && typeof e.getParts < "u",
  Hb = St("Blob"),
  Bb = St("FileList"),
  Lb = (e) => lu(e) && Le(e.pipe);
function qb() {
  return typeof globalThis < "u"
    ? globalThis
    : typeof self < "u"
      ? self
      : typeof window < "u"
        ? window
        : typeof global < "u"
          ? global
          : {};
}
const Vf = qb(),
  Zf = typeof Vf.FormData < "u" ? Vf.FormData : void 0,
  Yb = (e) => {
    let t;
    return (
      e &&
      ((Zf && e instanceof Zf) ||
        (Le(e.append) &&
          ((t = Ji(e)) === "formdata" ||
            (t === "object" &&
              Le(e.toString) &&
              e.toString() === "[object FormData]"))))
    );
  },
  Gb = St("URLSearchParams"),
  [Xb, Qb, Vb, Zb] = ["ReadableStream", "Request", "Response", "Headers"].map(
    St,
  ),
  Kb = (e) =>
    e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function au(e, t, { allOwnKeys: l = !1 } = {}) {
  if (e === null || typeof e > "u") return;
  let a, n;
  if ((typeof e != "object" && (e = [e]), Ja(e)))
    for (a = 0, n = e.length; a < n; a++) t.call(null, e[a], a, e);
  else {
    if (tu(e)) return;
    const u = l ? Object.getOwnPropertyNames(e) : Object.keys(e),
      i = u.length;
    let s;
    for (a = 0; a < i; a++) ((s = u[a]), t.call(null, e[s], s, e));
  }
}
function wp(e, t) {
  if (tu(e)) return null;
  t = t.toLowerCase();
  const l = Object.keys(e);
  let a = l.length,
    n;
  for (; a-- > 0; ) if (((n = l[a]), t === n.toLowerCase())) return n;
  return null;
}
const Hl =
    typeof globalThis < "u"
      ? globalThis
      : typeof self < "u"
        ? self
        : typeof window < "u"
          ? window
          : global,
  Up = (e) => !Ma(e) && e !== Hl;
function Xc() {
  const { caseless: e, skipUndefined: t } = (Up(this) && this) || {},
    l = {},
    a = (n, u) => {
      if (u === "__proto__" || u === "constructor" || u === "prototype") return;
      const i = (e && wp(l, u)) || u;
      Vu(l[i]) && Vu(n)
        ? (l[i] = Xc(l[i], n))
        : Vu(n)
          ? (l[i] = Xc({}, n))
          : Ja(n)
            ? (l[i] = n.slice())
            : (!t || !Ma(n)) && (l[i] = n);
    };
  for (let n = 0, u = arguments.length; n < u; n++)
    arguments[n] && au(arguments[n], a);
  return l;
}
const Jb = (e, t, l, { allOwnKeys: a } = {}) => (
    au(
      t,
      (n, u) => {
        l && Le(n)
          ? Object.defineProperty(e, u, {
              value: _p(n, l),
              writable: !0,
              enumerable: !0,
              configurable: !0,
            })
          : Object.defineProperty(e, u, {
              value: n,
              writable: !0,
              enumerable: !0,
              configurable: !0,
            });
      },
      { allOwnKeys: a },
    ),
    e
  ),
  kb = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e),
  Fb = (e, t, l, a) => {
    ((e.prototype = Object.create(t.prototype, a)),
      Object.defineProperty(e.prototype, "constructor", {
        value: e,
        writable: !0,
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "super", { value: t.prototype }),
      l && Object.assign(e.prototype, l));
  },
  $b = (e, t, l, a) => {
    let n, u, i;
    const s = {};
    if (((t = t || {}), e == null)) return t;
    do {
      for (n = Object.getOwnPropertyNames(e), u = n.length; u-- > 0; )
        ((i = n[u]),
          (!a || a(i, e, t)) && !s[i] && ((t[i] = e[i]), (s[i] = !0)));
      e = l !== !1 && eo(e);
    } while (e && (!l || l(e, t)) && e !== Object.prototype);
    return t;
  },
  Wb = (e, t, l) => {
    ((e = String(e)),
      (l === void 0 || l > e.length) && (l = e.length),
      (l -= t.length));
    const a = e.indexOf(t, l);
    return a !== -1 && a === l;
  },
  Pb = (e) => {
    if (!e) return null;
    if (Ja(e)) return e;
    let t = e.length;
    if (!Dp(t)) return null;
    const l = new Array(t);
    for (; t-- > 0; ) l[t] = e[t];
    return l;
  },
  Ib = (
    (e) => (t) =>
      e && t instanceof e
  )(typeof Uint8Array < "u" && eo(Uint8Array)),
  eS = (e, t) => {
    const a = (e && e[Ki]).call(e);
    let n;
    for (; (n = a.next()) && !n.done; ) {
      const u = n.value;
      t.call(e, u[0], u[1]);
    }
  },
  tS = (e, t) => {
    let l;
    const a = [];
    for (; (l = e.exec(t)) !== null; ) a.push(l);
    return a;
  },
  lS = St("HTMLFormElement"),
  aS = (e) =>
    e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function (l, a, n) {
      return a.toUpperCase() + n;
    }),
  Kf = (
    ({ hasOwnProperty: e }) =>
    (t, l) =>
      e.call(t, l)
  )(Object.prototype),
  nS = St("RegExp"),
  Mp = (e, t) => {
    const l = Object.getOwnPropertyDescriptors(e),
      a = {};
    (au(l, (n, u) => {
      let i;
      (i = t(n, u, e)) !== !1 && (a[u] = i || n);
    }),
      Object.defineProperties(e, a));
  },
  uS = (e) => {
    Mp(e, (t, l) => {
      if (Le(e) && ["arguments", "caller", "callee"].indexOf(l) !== -1)
        return !1;
      const a = e[l];
      if (Le(a)) {
        if (((t.enumerable = !1), "writable" in t)) {
          t.writable = !1;
          return;
        }
        t.set ||
          (t.set = () => {
            throw Error("Can not rewrite read-only method '" + l + "'");
          });
      }
    });
  },
  iS = (e, t) => {
    const l = {},
      a = (n) => {
        n.forEach((u) => {
          l[u] = !0;
        });
      };
    return (Ja(e) ? a(e) : a(String(e).split(t)), l);
  },
  sS = () => {},
  cS = (e, t) => (e != null && Number.isFinite((e = +e)) ? e : t);
function rS(e) {
  return !!(e && Le(e.append) && e[zp] === "FormData" && e[Ki]);
}
const oS = (e) => {
    const t = new Array(10),
      l = (a, n) => {
        if (lu(a)) {
          if (t.indexOf(a) >= 0) return;
          if (tu(a)) return a;
          if (!("toJSON" in a)) {
            t[n] = a;
            const u = Ja(a) ? [] : {};
            return (
              au(a, (i, s) => {
                const c = l(i, n + 1);
                !Ma(c) && (u[s] = c);
              }),
              (t[n] = void 0),
              u
            );
          }
        }
        return a;
      };
    return l(e, 0);
  },
  fS = St("AsyncFunction"),
  dS = (e) => e && (lu(e) || Le(e)) && Le(e.then) && Le(e.catch),
  Hp = ((e, t) =>
    e
      ? setImmediate
      : t
        ? ((l, a) => (
            Hl.addEventListener(
              "message",
              ({ source: n, data: u }) => {
                n === Hl && u === l && a.length && a.shift()();
              },
              !1,
            ),
            (n) => {
              (a.push(n), Hl.postMessage(l, "*"));
            }
          ))(`axios@${Math.random()}`, [])
        : (l) => setTimeout(l))(
    typeof setImmediate == "function",
    Le(Hl.postMessage),
  ),
  mS =
    typeof queueMicrotask < "u"
      ? queueMicrotask.bind(Hl)
      : (typeof process < "u" && process.nextTick) || Hp,
  hS = (e) => e != null && Le(e[Ki]),
  T = {
    isArray: Ja,
    isArrayBuffer: Cp,
    isBuffer: tu,
    isFormData: Yb,
    isArrayBufferView: jb,
    isString: _b,
    isNumber: Dp,
    isBoolean: zb,
    isObject: lu,
    isPlainObject: Vu,
    isEmptyObject: Cb,
    isReadableStream: Xb,
    isRequest: Qb,
    isResponse: Vb,
    isHeaders: Zb,
    isUndefined: Ma,
    isDate: Db,
    isFile: wb,
    isReactNativeBlob: Ub,
    isReactNative: Mb,
    isBlob: Hb,
    isRegExp: nS,
    isFunction: Le,
    isStream: Lb,
    isURLSearchParams: Gb,
    isTypedArray: Ib,
    isFileList: Bb,
    forEach: au,
    merge: Xc,
    extend: Jb,
    trim: Kb,
    stripBOM: kb,
    inherits: Fb,
    toFlatObject: $b,
    kindOf: Ji,
    kindOfTest: St,
    endsWith: Wb,
    toArray: Pb,
    forEachEntry: eS,
    matchAll: tS,
    isHTMLForm: lS,
    hasOwnProperty: Kf,
    hasOwnProp: Kf,
    reduceDescriptors: Mp,
    freezeMethods: uS,
    toObjectSet: iS,
    toCamelCase: aS,
    noop: sS,
    toFiniteNumber: cS,
    findKey: wp,
    global: Hl,
    isContextDefined: Up,
    isSpecCompliantForm: rS,
    toJSONObject: oS,
    isAsyncFn: fS,
    isThenable: dS,
    setImmediate: Hp,
    asap: mS,
    isIterable: hS,
  };
let C = class Bp extends Error {
  static from(t, l, a, n, u, i) {
    const s = new Bp(t.message, l || t.code, a, n, u);
    return (
      (s.cause = t),
      (s.name = t.name),
      t.status != null && s.status == null && (s.status = t.status),
      i && Object.assign(s, i),
      s
    );
  }
  constructor(t, l, a, n, u) {
    (super(t),
      Object.defineProperty(this, "message", {
        value: t,
        enumerable: !0,
        writable: !0,
        configurable: !0,
      }),
      (this.name = "AxiosError"),
      (this.isAxiosError = !0),
      l && (this.code = l),
      a && (this.config = a),
      n && (this.request = n),
      u && ((this.response = u), (this.status = u.status)));
  }
  toJSON() {
    return {
      message: this.message,
      name: this.name,
      description: this.description,
      number: this.number,
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      config: T.toJSONObject(this.config),
      code: this.code,
      status: this.status,
    };
  }
};
C.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
C.ERR_BAD_OPTION = "ERR_BAD_OPTION";
C.ECONNABORTED = "ECONNABORTED";
C.ETIMEDOUT = "ETIMEDOUT";
C.ERR_NETWORK = "ERR_NETWORK";
C.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
C.ERR_DEPRECATED = "ERR_DEPRECATED";
C.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
C.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
C.ERR_CANCELED = "ERR_CANCELED";
C.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
C.ERR_INVALID_URL = "ERR_INVALID_URL";
const pS = null;
function Qc(e) {
  return T.isPlainObject(e) || T.isArray(e);
}
function Lp(e) {
  return T.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Ys(e, t, l) {
  return e
    ? e
        .concat(t)
        .map(function (n, u) {
          return ((n = Lp(n)), !l && u ? "[" + n + "]" : n);
        })
        .join(l ? "." : "")
    : t;
}
function yS(e) {
  return T.isArray(e) && !e.some(Qc);
}
const gS = T.toFlatObject(T, {}, null, function (t) {
  return /^is[A-Z]/.test(t);
});
function Fi(e, t, l) {
  if (!T.isObject(e)) throw new TypeError("target must be an object");
  ((t = t || new FormData()),
    (l = T.toFlatObject(
      l,
      { metaTokens: !0, dots: !1, indexes: !1 },
      !1,
      function (b, x) {
        return !T.isUndefined(x[b]);
      },
    )));
  const a = l.metaTokens,
    n = l.visitor || o,
    u = l.dots,
    i = l.indexes,
    c = (l.Blob || (typeof Blob < "u" && Blob)) && T.isSpecCompliantForm(t);
  if (!T.isFunction(n)) throw new TypeError("visitor must be a function");
  function r(y) {
    if (y === null) return "";
    if (T.isDate(y)) return y.toISOString();
    if (T.isBoolean(y)) return y.toString();
    if (!c && T.isBlob(y))
      throw new C("Blob is not supported. Use a Buffer instead.");
    return T.isArrayBuffer(y) || T.isTypedArray(y)
      ? c && typeof Blob == "function"
        ? new Blob([y])
        : Buffer.from(y)
      : y;
  }
  function o(y, b, x) {
    let m = y;
    if (T.isReactNative(t) && T.isReactNativeBlob(y))
      return (t.append(Ys(x, b, u), r(y)), !1);
    if (y && !x && typeof y == "object") {
      if (T.endsWith(b, "{}"))
        ((b = a ? b : b.slice(0, -2)), (y = JSON.stringify(y)));
      else if (
        (T.isArray(y) && yS(y)) ||
        ((T.isFileList(y) || T.endsWith(b, "[]")) && (m = T.toArray(y)))
      )
        return (
          (b = Lp(b)),
          m.forEach(function (v, S) {
            !(T.isUndefined(v) || v === null) &&
              t.append(
                i === !0 ? Ys([b], S, u) : i === null ? b : b + "[]",
                r(v),
              );
          }),
          !1
        );
    }
    return Qc(y) ? !0 : (t.append(Ys(x, b, u), r(y)), !1);
  }
  const d = [],
    p = Object.assign(gS, {
      defaultVisitor: o,
      convertValue: r,
      isVisitable: Qc,
    });
  function g(y, b) {
    if (!T.isUndefined(y)) {
      if (d.indexOf(y) !== -1)
        throw Error("Circular reference detected in " + b.join("."));
      (d.push(y),
        T.forEach(y, function (m, h) {
          (!(T.isUndefined(m) || m === null) &&
            n.call(t, m, T.isString(h) ? h.trim() : h, b, p)) === !0 &&
            g(m, b ? b.concat(h) : [h]);
        }),
        d.pop());
    }
  }
  if (!T.isObject(e)) throw new TypeError("data must be an object");
  return (g(e), t);
}
function Jf(e) {
  const t = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0",
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g, function (a) {
    return t[a];
  });
}
function to(e, t) {
  ((this._pairs = []), e && Fi(e, this, t));
}
const qp = to.prototype;
qp.append = function (t, l) {
  this._pairs.push([t, l]);
};
qp.toString = function (t) {
  const l = t
    ? function (a) {
        return t.call(this, a, Jf);
      }
    : Jf;
  return this._pairs
    .map(function (n) {
      return l(n[0]) + "=" + l(n[1]);
    }, "")
    .join("&");
};
function vS(e) {
  return encodeURIComponent(e)
    .replace(/%3A/gi, ":")
    .replace(/%24/g, "$")
    .replace(/%2C/gi, ",")
    .replace(/%20/g, "+");
}
function Yp(e, t, l) {
  if (!t) return e;
  const a = (l && l.encode) || vS,
    n = T.isFunction(l) ? { serialize: l } : l,
    u = n && n.serialize;
  let i;
  if (
    (u
      ? (i = u(t, n))
      : (i = T.isURLSearchParams(t) ? t.toString() : new to(t, n).toString(a)),
    i)
  ) {
    const s = e.indexOf("#");
    (s !== -1 && (e = e.slice(0, s)),
      (e += (e.indexOf("?") === -1 ? "?" : "&") + i));
  }
  return e;
}
class kf {
  constructor() {
    this.handlers = [];
  }
  use(t, l, a) {
    return (
      this.handlers.push({
        fulfilled: t,
        rejected: l,
        synchronous: a ? a.synchronous : !1,
        runWhen: a ? a.runWhen : null,
      }),
      this.handlers.length - 1
    );
  }
  eject(t) {
    this.handlers[t] && (this.handlers[t] = null);
  }
  clear() {
    this.handlers && (this.handlers = []);
  }
  forEach(t) {
    T.forEach(this.handlers, function (a) {
      a !== null && t(a);
    });
  }
}
const lo = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1,
    legacyInterceptorReqResOrdering: !0,
  },
  bS = typeof URLSearchParams < "u" ? URLSearchParams : to,
  SS = typeof FormData < "u" ? FormData : null,
  xS = typeof Blob < "u" ? Blob : null,
  ES = {
    isBrowser: !0,
    classes: { URLSearchParams: bS, FormData: SS, Blob: xS },
    protocols: ["http", "https", "file", "blob", "url", "data"],
  },
  ao = typeof window < "u" && typeof document < "u",
  Vc = (typeof navigator == "object" && navigator) || void 0,
  TS =
    ao &&
    (!Vc || ["ReactNative", "NativeScript", "NS"].indexOf(Vc.product) < 0),
  NS =
    typeof WorkerGlobalScope < "u" &&
    self instanceof WorkerGlobalScope &&
    typeof self.importScripts == "function",
  AS = (ao && window.location.href) || "http://localhost",
  RS = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        hasBrowserEnv: ao,
        hasStandardBrowserEnv: TS,
        hasStandardBrowserWebWorkerEnv: NS,
        navigator: Vc,
        origin: AS,
      },
      Symbol.toStringTag,
      { value: "Module" },
    ),
  ),
  Oe = { ...RS, ...ES };
function OS(e, t) {
  return Fi(e, new Oe.classes.URLSearchParams(), {
    visitor: function (l, a, n, u) {
      return Oe.isNode && T.isBuffer(l)
        ? (this.append(a, l.toString("base64")), !1)
        : u.defaultVisitor.apply(this, arguments);
    },
    ...t,
  });
}
function jS(e) {
  return T.matchAll(/\w+|\[(\w*)]/g, e).map((t) =>
    t[0] === "[]" ? "" : t[1] || t[0],
  );
}
function _S(e) {
  const t = {},
    l = Object.keys(e);
  let a;
  const n = l.length;
  let u;
  for (a = 0; a < n; a++) ((u = l[a]), (t[u] = e[u]));
  return t;
}
function Gp(e) {
  function t(l, a, n, u) {
    let i = l[u++];
    if (i === "__proto__") return !0;
    const s = Number.isFinite(+i),
      c = u >= l.length;
    return (
      (i = !i && T.isArray(n) ? n.length : i),
      c
        ? (T.hasOwnProp(n, i) ? (n[i] = [n[i], a]) : (n[i] = a), !s)
        : ((!n[i] || !T.isObject(n[i])) && (n[i] = []),
          t(l, a, n[i], u) && T.isArray(n[i]) && (n[i] = _S(n[i])),
          !s)
    );
  }
  if (T.isFormData(e) && T.isFunction(e.entries)) {
    const l = {};
    return (
      T.forEachEntry(e, (a, n) => {
        t(jS(a), n, l, 0);
      }),
      l
    );
  }
  return null;
}
function zS(e, t, l) {
  if (T.isString(e))
    try {
      return ((t || JSON.parse)(e), T.trim(e));
    } catch (a) {
      if (a.name !== "SyntaxError") throw a;
    }
  return (l || JSON.stringify)(e);
}
const nu = {
  transitional: lo,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function (t, l) {
      const a = l.getContentType() || "",
        n = a.indexOf("application/json") > -1,
        u = T.isObject(t);
      if ((u && T.isHTMLForm(t) && (t = new FormData(t)), T.isFormData(t)))
        return n ? JSON.stringify(Gp(t)) : t;
      if (
        T.isArrayBuffer(t) ||
        T.isBuffer(t) ||
        T.isStream(t) ||
        T.isFile(t) ||
        T.isBlob(t) ||
        T.isReadableStream(t)
      )
        return t;
      if (T.isArrayBufferView(t)) return t.buffer;
      if (T.isURLSearchParams(t))
        return (
          l.setContentType(
            "application/x-www-form-urlencoded;charset=utf-8",
            !1,
          ),
          t.toString()
        );
      let s;
      if (u) {
        if (a.indexOf("application/x-www-form-urlencoded") > -1)
          return OS(t, this.formSerializer).toString();
        if ((s = T.isFileList(t)) || a.indexOf("multipart/form-data") > -1) {
          const c = this.env && this.env.FormData;
          return Fi(
            s ? { "files[]": t } : t,
            c && new c(),
            this.formSerializer,
          );
        }
      }
      return u || n ? (l.setContentType("application/json", !1), zS(t)) : t;
    },
  ],
  transformResponse: [
    function (t) {
      const l = this.transitional || nu.transitional,
        a = l && l.forcedJSONParsing,
        n = this.responseType === "json";
      if (T.isResponse(t) || T.isReadableStream(t)) return t;
      if (t && T.isString(t) && ((a && !this.responseType) || n)) {
        const i = !(l && l.silentJSONParsing) && n;
        try {
          return JSON.parse(t, this.parseReviver);
        } catch (s) {
          if (i)
            throw s.name === "SyntaxError"
              ? C.from(s, C.ERR_BAD_RESPONSE, this, null, this.response)
              : s;
        }
      }
      return t;
    },
  ],
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: { FormData: Oe.classes.FormData, Blob: Oe.classes.Blob },
  validateStatus: function (t) {
    return t >= 200 && t < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0,
    },
  },
};
T.forEach(["delete", "get", "head", "post", "put", "patch"], (e) => {
  nu.headers[e] = {};
});
const CS = T.toObjectSet([
    "age",
    "authorization",
    "content-length",
    "content-type",
    "etag",
    "expires",
    "from",
    "host",
    "if-modified-since",
    "if-unmodified-since",
    "last-modified",
    "location",
    "max-forwards",
    "proxy-authorization",
    "referer",
    "retry-after",
    "user-agent",
  ]),
  DS = (e) => {
    const t = {};
    let l, a, n;
    return (
      e &&
        e
          .split(
            `
`,
          )
          .forEach(function (i) {
            ((n = i.indexOf(":")),
              (l = i.substring(0, n).trim().toLowerCase()),
              (a = i.substring(n + 1).trim()),
              !(!l || (t[l] && CS[l])) &&
                (l === "set-cookie"
                  ? t[l]
                    ? t[l].push(a)
                    : (t[l] = [a])
                  : (t[l] = t[l] ? t[l] + ", " + a : a)));
          }),
      t
    );
  },
  Ff = Symbol("internals");
function an(e) {
  return e && String(e).trim().toLowerCase();
}
function Zu(e) {
  return e === !1 || e == null ? e : T.isArray(e) ? e.map(Zu) : String(e);
}
function wS(e) {
  const t = Object.create(null),
    l = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let a;
  for (; (a = l.exec(e)); ) t[a[1]] = a[2];
  return t;
}
const US = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Gs(e, t, l, a, n) {
  if (T.isFunction(a)) return a.call(this, t, l);
  if ((n && (t = l), !!T.isString(t))) {
    if (T.isString(a)) return t.indexOf(a) !== -1;
    if (T.isRegExp(a)) return a.test(t);
  }
}
function MS(e) {
  return e
    .trim()
    .toLowerCase()
    .replace(/([a-z\d])(\w*)/g, (t, l, a) => l.toUpperCase() + a);
}
function HS(e, t) {
  const l = T.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((a) => {
    Object.defineProperty(e, a + l, {
      value: function (n, u, i) {
        return this[a].call(this, t, n, u, i);
      },
      configurable: !0,
    });
  });
}
let qe = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, l, a) {
    const n = this;
    function u(s, c, r) {
      const o = an(c);
      if (!o) throw new Error("header name must be a non-empty string");
      const d = T.findKey(n, o);
      (!d || n[d] === void 0 || r === !0 || (r === void 0 && n[d] !== !1)) &&
        (n[d || c] = Zu(s));
    }
    const i = (s, c) => T.forEach(s, (r, o) => u(r, o, c));
    if (T.isPlainObject(t) || t instanceof this.constructor) i(t, l);
    else if (T.isString(t) && (t = t.trim()) && !US(t)) i(DS(t), l);
    else if (T.isObject(t) && T.isIterable(t)) {
      let s = {},
        c,
        r;
      for (const o of t) {
        if (!T.isArray(o))
          throw TypeError("Object iterator must return a key-value pair");
        s[(r = o[0])] = (c = s[r])
          ? T.isArray(c)
            ? [...c, o[1]]
            : [c, o[1]]
          : o[1];
      }
      i(s, l);
    } else t != null && u(l, t, a);
    return this;
  }
  get(t, l) {
    if (((t = an(t)), t)) {
      const a = T.findKey(this, t);
      if (a) {
        const n = this[a];
        if (!l) return n;
        if (l === !0) return wS(n);
        if (T.isFunction(l)) return l.call(this, n, a);
        if (T.isRegExp(l)) return l.exec(n);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, l) {
    if (((t = an(t)), t)) {
      const a = T.findKey(this, t);
      return !!(a && this[a] !== void 0 && (!l || Gs(this, this[a], a, l)));
    }
    return !1;
  }
  delete(t, l) {
    const a = this;
    let n = !1;
    function u(i) {
      if (((i = an(i)), i)) {
        const s = T.findKey(a, i);
        s && (!l || Gs(a, a[s], s, l)) && (delete a[s], (n = !0));
      }
    }
    return (T.isArray(t) ? t.forEach(u) : u(t), n);
  }
  clear(t) {
    const l = Object.keys(this);
    let a = l.length,
      n = !1;
    for (; a--; ) {
      const u = l[a];
      (!t || Gs(this, this[u], u, t, !0)) && (delete this[u], (n = !0));
    }
    return n;
  }
  normalize(t) {
    const l = this,
      a = {};
    return (
      T.forEach(this, (n, u) => {
        const i = T.findKey(a, u);
        if (i) {
          ((l[i] = Zu(n)), delete l[u]);
          return;
        }
        const s = t ? MS(u) : String(u).trim();
        (s !== u && delete l[u], (l[s] = Zu(n)), (a[s] = !0));
      }),
      this
    );
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const l = Object.create(null);
    return (
      T.forEach(this, (a, n) => {
        a != null && a !== !1 && (l[n] = t && T.isArray(a) ? a.join(", ") : a);
      }),
      l
    );
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([t, l]) => t + ": " + l).join(`
`);
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(t) {
    return t instanceof this ? t : new this(t);
  }
  static concat(t, ...l) {
    const a = new this(t);
    return (l.forEach((n) => a.set(n)), a);
  }
  static accessor(t) {
    const a = (this[Ff] = this[Ff] = { accessors: {} }).accessors,
      n = this.prototype;
    function u(i) {
      const s = an(i);
      a[s] || (HS(n, i), (a[s] = !0));
    }
    return (T.isArray(t) ? t.forEach(u) : u(t), this);
  }
};
qe.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization",
]);
T.reduceDescriptors(qe.prototype, ({ value: e }, t) => {
  let l = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(a) {
      this[l] = a;
    },
  };
});
T.freezeMethods(qe);
function Xs(e, t) {
  const l = this || nu,
    a = t || l,
    n = qe.from(a.headers);
  let u = a.data;
  return (
    T.forEach(e, function (s) {
      u = s.call(l, u, n.normalize(), t ? t.status : void 0);
    }),
    n.normalize(),
    u
  );
}
function Xp(e) {
  return !!(e && e.__CANCEL__);
}
let uu = class extends C {
  constructor(t, l, a) {
    (super(t ?? "canceled", C.ERR_CANCELED, l, a),
      (this.name = "CanceledError"),
      (this.__CANCEL__ = !0));
  }
};
function Qp(e, t, l) {
  const a = l.config.validateStatus;
  !l.status || !a || a(l.status)
    ? e(l)
    : t(
        new C(
          "Request failed with status code " + l.status,
          [C.ERR_BAD_REQUEST, C.ERR_BAD_RESPONSE][
            Math.floor(l.status / 100) - 4
          ],
          l.config,
          l.request,
          l,
        ),
      );
}
function BS(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return (t && t[1]) || "";
}
function LS(e, t) {
  e = e || 10;
  const l = new Array(e),
    a = new Array(e);
  let n = 0,
    u = 0,
    i;
  return (
    (t = t !== void 0 ? t : 1e3),
    function (c) {
      const r = Date.now(),
        o = a[u];
      (i || (i = r), (l[n] = c), (a[n] = r));
      let d = u,
        p = 0;
      for (; d !== n; ) ((p += l[d++]), (d = d % e));
      if (((n = (n + 1) % e), n === u && (u = (u + 1) % e), r - i < t)) return;
      const g = o && r - o;
      return g ? Math.round((p * 1e3) / g) : void 0;
    }
  );
}
function qS(e, t) {
  let l = 0,
    a = 1e3 / t,
    n,
    u;
  const i = (r, o = Date.now()) => {
    ((l = o), (n = null), u && (clearTimeout(u), (u = null)), e(...r));
  };
  return [
    (...r) => {
      const o = Date.now(),
        d = o - l;
      d >= a
        ? i(r, o)
        : ((n = r),
          u ||
            (u = setTimeout(() => {
              ((u = null), i(n));
            }, a - d)));
    },
    () => n && i(n),
  ];
}
const Ti = (e, t, l = 3) => {
    let a = 0;
    const n = LS(50, 250);
    return qS((u) => {
      const i = u.loaded,
        s = u.lengthComputable ? u.total : void 0,
        c = i - a,
        r = n(c),
        o = i <= s;
      a = i;
      const d = {
        loaded: i,
        total: s,
        progress: s ? i / s : void 0,
        bytes: c,
        rate: r || void 0,
        estimated: r && s && o ? (s - i) / r : void 0,
        event: u,
        lengthComputable: s != null,
        [t ? "download" : "upload"]: !0,
      };
      e(d);
    }, l);
  },
  $f = (e, t) => {
    const l = e != null;
    return [(a) => t[0]({ lengthComputable: l, total: e, loaded: a }), t[1]];
  },
  Wf =
    (e) =>
    (...t) =>
      T.asap(() => e(...t)),
  YS = Oe.hasStandardBrowserEnv
    ? ((e, t) => (l) => (
        (l = new URL(l, Oe.origin)),
        e.protocol === l.protocol &&
          e.host === l.host &&
          (t || e.port === l.port)
      ))(
        new URL(Oe.origin),
        Oe.navigator && /(msie|trident)/i.test(Oe.navigator.userAgent),
      )
    : () => !0,
  GS = Oe.hasStandardBrowserEnv
    ? {
        write(e, t, l, a, n, u, i) {
          if (typeof document > "u") return;
          const s = [`${e}=${encodeURIComponent(t)}`];
          (T.isNumber(l) && s.push(`expires=${new Date(l).toUTCString()}`),
            T.isString(a) && s.push(`path=${a}`),
            T.isString(n) && s.push(`domain=${n}`),
            u === !0 && s.push("secure"),
            T.isString(i) && s.push(`SameSite=${i}`),
            (document.cookie = s.join("; ")));
        },
        read(e) {
          if (typeof document > "u") return null;
          const t = document.cookie.match(
            new RegExp("(?:^|; )" + e + "=([^;]*)"),
          );
          return t ? decodeURIComponent(t[1]) : null;
        },
        remove(e) {
          this.write(e, "", Date.now() - 864e5, "/");
        },
      }
    : {
        write() {},
        read() {
          return null;
        },
        remove() {},
      };
function XS(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function QS(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function Vp(e, t, l) {
  let a = !XS(t);
  return e && (a || l == !1) ? QS(e, t) : t;
}
const Pf = (e) => (e instanceof qe ? { ...e } : e);
function kl(e, t) {
  t = t || {};
  const l = {};
  function a(r, o, d, p) {
    return T.isPlainObject(r) && T.isPlainObject(o)
      ? T.merge.call({ caseless: p }, r, o)
      : T.isPlainObject(o)
        ? T.merge({}, o)
        : T.isArray(o)
          ? o.slice()
          : o;
  }
  function n(r, o, d, p) {
    if (T.isUndefined(o)) {
      if (!T.isUndefined(r)) return a(void 0, r, d, p);
    } else return a(r, o, d, p);
  }
  function u(r, o) {
    if (!T.isUndefined(o)) return a(void 0, o);
  }
  function i(r, o) {
    if (T.isUndefined(o)) {
      if (!T.isUndefined(r)) return a(void 0, r);
    } else return a(void 0, o);
  }
  function s(r, o, d) {
    if (d in t) return a(r, o);
    if (d in e) return a(void 0, r);
  }
  const c = {
    url: u,
    method: u,
    data: u,
    baseURL: i,
    transformRequest: i,
    transformResponse: i,
    paramsSerializer: i,
    timeout: i,
    timeoutMessage: i,
    withCredentials: i,
    withXSRFToken: i,
    adapter: i,
    responseType: i,
    xsrfCookieName: i,
    xsrfHeaderName: i,
    onUploadProgress: i,
    onDownloadProgress: i,
    decompress: i,
    maxContentLength: i,
    maxBodyLength: i,
    beforeRedirect: i,
    transport: i,
    httpAgent: i,
    httpsAgent: i,
    cancelToken: i,
    socketPath: i,
    responseEncoding: i,
    validateStatus: s,
    headers: (r, o, d) => n(Pf(r), Pf(o), d, !0),
  };
  return (
    T.forEach(Object.keys({ ...e, ...t }), function (o) {
      if (o === "__proto__" || o === "constructor" || o === "prototype") return;
      const d = T.hasOwnProp(c, o) ? c[o] : n,
        p = d(e[o], t[o], o);
      (T.isUndefined(p) && d !== s) || (l[o] = p);
    }),
    l
  );
}
const Zp = (e) => {
    const t = kl({}, e);
    let {
      data: l,
      withXSRFToken: a,
      xsrfHeaderName: n,
      xsrfCookieName: u,
      headers: i,
      auth: s,
    } = t;
    if (
      ((t.headers = i = qe.from(i)),
      (t.url = Yp(
        Vp(t.baseURL, t.url, t.allowAbsoluteUrls),
        e.params,
        e.paramsSerializer,
      )),
      s &&
        i.set(
          "Authorization",
          "Basic " +
            btoa(
              (s.username || "") +
                ":" +
                (s.password ? unescape(encodeURIComponent(s.password)) : ""),
            ),
        ),
      T.isFormData(l))
    ) {
      if (Oe.hasStandardBrowserEnv || Oe.hasStandardBrowserWebWorkerEnv)
        i.setContentType(void 0);
      else if (T.isFunction(l.getHeaders)) {
        const c = l.getHeaders(),
          r = ["content-type", "content-length"];
        Object.entries(c).forEach(([o, d]) => {
          r.includes(o.toLowerCase()) && i.set(o, d);
        });
      }
    }
    if (
      Oe.hasStandardBrowserEnv &&
      (a && T.isFunction(a) && (a = a(t)), a || (a !== !1 && YS(t.url)))
    ) {
      const c = n && u && GS.read(u);
      c && i.set(n, c);
    }
    return t;
  },
  VS = typeof XMLHttpRequest < "u",
  ZS =
    VS &&
    function (e) {
      return new Promise(function (l, a) {
        const n = Zp(e);
        let u = n.data;
        const i = qe.from(n.headers).normalize();
        let { responseType: s, onUploadProgress: c, onDownloadProgress: r } = n,
          o,
          d,
          p,
          g,
          y;
        function b() {
          (g && g(),
            y && y(),
            n.cancelToken && n.cancelToken.unsubscribe(o),
            n.signal && n.signal.removeEventListener("abort", o));
        }
        let x = new XMLHttpRequest();
        (x.open(n.method.toUpperCase(), n.url, !0), (x.timeout = n.timeout));
        function m() {
          if (!x) return;
          const v = qe.from(
              "getAllResponseHeaders" in x && x.getAllResponseHeaders(),
            ),
            A = {
              data:
                !s || s === "text" || s === "json"
                  ? x.responseText
                  : x.response,
              status: x.status,
              statusText: x.statusText,
              headers: v,
              config: e,
              request: x,
            };
          (Qp(
            function (R) {
              (l(R), b());
            },
            function (R) {
              (a(R), b());
            },
            A,
          ),
            (x = null));
        }
        ("onloadend" in x
          ? (x.onloadend = m)
          : (x.onreadystatechange = function () {
              !x ||
                x.readyState !== 4 ||
                (x.status === 0 &&
                  !(x.responseURL && x.responseURL.indexOf("file:") === 0)) ||
                setTimeout(m);
            }),
          (x.onabort = function () {
            x &&
              (a(new C("Request aborted", C.ECONNABORTED, e, x)), (x = null));
          }),
          (x.onerror = function (S) {
            const A = S && S.message ? S.message : "Network Error",
              j = new C(A, C.ERR_NETWORK, e, x);
            ((j.event = S || null), a(j), (x = null));
          }),
          (x.ontimeout = function () {
            let S = n.timeout
              ? "timeout of " + n.timeout + "ms exceeded"
              : "timeout exceeded";
            const A = n.transitional || lo;
            (n.timeoutErrorMessage && (S = n.timeoutErrorMessage),
              a(
                new C(
                  S,
                  A.clarifyTimeoutError ? C.ETIMEDOUT : C.ECONNABORTED,
                  e,
                  x,
                ),
              ),
              (x = null));
          }),
          u === void 0 && i.setContentType(null),
          "setRequestHeader" in x &&
            T.forEach(i.toJSON(), function (S, A) {
              x.setRequestHeader(A, S);
            }),
          T.isUndefined(n.withCredentials) ||
            (x.withCredentials = !!n.withCredentials),
          s && s !== "json" && (x.responseType = n.responseType),
          r && (([p, y] = Ti(r, !0)), x.addEventListener("progress", p)),
          c &&
            x.upload &&
            (([d, g] = Ti(c)),
            x.upload.addEventListener("progress", d),
            x.upload.addEventListener("loadend", g)),
          (n.cancelToken || n.signal) &&
            ((o = (v) => {
              x &&
                (a(!v || v.type ? new uu(null, e, x) : v),
                x.abort(),
                (x = null));
            }),
            n.cancelToken && n.cancelToken.subscribe(o),
            n.signal &&
              (n.signal.aborted
                ? o()
                : n.signal.addEventListener("abort", o))));
        const h = BS(n.url);
        if (h && Oe.protocols.indexOf(h) === -1) {
          a(new C("Unsupported protocol " + h + ":", C.ERR_BAD_REQUEST, e));
          return;
        }
        x.send(u || null);
      });
    },
  KS = (e, t) => {
    const { length: l } = (e = e ? e.filter(Boolean) : []);
    if (t || l) {
      let a = new AbortController(),
        n;
      const u = function (r) {
        if (!n) {
          ((n = !0), s());
          const o = r instanceof Error ? r : this.reason;
          a.abort(
            o instanceof C ? o : new uu(o instanceof Error ? o.message : o),
          );
        }
      };
      let i =
        t &&
        setTimeout(() => {
          ((i = null), u(new C(`timeout of ${t}ms exceeded`, C.ETIMEDOUT)));
        }, t);
      const s = () => {
        e &&
          (i && clearTimeout(i),
          (i = null),
          e.forEach((r) => {
            r.unsubscribe
              ? r.unsubscribe(u)
              : r.removeEventListener("abort", u);
          }),
          (e = null));
      };
      e.forEach((r) => r.addEventListener("abort", u));
      const { signal: c } = a;
      return ((c.unsubscribe = () => T.asap(s)), c);
    }
  },
  JS = function* (e, t) {
    let l = e.byteLength;
    if (l < t) {
      yield e;
      return;
    }
    let a = 0,
      n;
    for (; a < l; ) ((n = a + t), yield e.slice(a, n), (a = n));
  },
  kS = async function* (e, t) {
    for await (const l of FS(e)) yield* JS(l, t);
  },
  FS = async function* (e) {
    if (e[Symbol.asyncIterator]) {
      yield* e;
      return;
    }
    const t = e.getReader();
    try {
      for (;;) {
        const { done: l, value: a } = await t.read();
        if (l) break;
        yield a;
      }
    } finally {
      await t.cancel();
    }
  },
  If = (e, t, l, a) => {
    const n = kS(e, t);
    let u = 0,
      i,
      s = (c) => {
        i || ((i = !0), a && a(c));
      };
    return new ReadableStream(
      {
        async pull(c) {
          try {
            const { done: r, value: o } = await n.next();
            if (r) {
              (s(), c.close());
              return;
            }
            let d = o.byteLength;
            if (l) {
              let p = (u += d);
              l(p);
            }
            c.enqueue(new Uint8Array(o));
          } catch (r) {
            throw (s(r), r);
          }
        },
        cancel(c) {
          return (s(c), n.return());
        },
      },
      { highWaterMark: 2 },
    );
  },
  ed = 64 * 1024,
  { isFunction: Au } = T,
  $S = (({ Request: e, Response: t }) => ({ Request: e, Response: t }))(
    T.global,
  ),
  { ReadableStream: td, TextEncoder: ld } = T.global,
  ad = (e, ...t) => {
    try {
      return !!e(...t);
    } catch {
      return !1;
    }
  },
  WS = (e) => {
    e = T.merge.call({ skipUndefined: !0 }, $S, e);
    const { fetch: t, Request: l, Response: a } = e,
      n = t ? Au(t) : typeof fetch == "function",
      u = Au(l),
      i = Au(a);
    if (!n) return !1;
    const s = n && Au(td),
      c =
        n &&
        (typeof ld == "function"
          ? (
              (y) => (b) =>
                y.encode(b)
            )(new ld())
          : async (y) => new Uint8Array(await new l(y).arrayBuffer())),
      r =
        u &&
        s &&
        ad(() => {
          let y = !1;
          const b = new l(Oe.origin, {
            body: new td(),
            method: "POST",
            get duplex() {
              return ((y = !0), "half");
            },
          }).headers.has("Content-Type");
          return y && !b;
        }),
      o = i && s && ad(() => T.isReadableStream(new a("").body)),
      d = { stream: o && ((y) => y.body) };
    n &&
      ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((y) => {
        !d[y] &&
          (d[y] = (b, x) => {
            let m = b && b[y];
            if (m) return m.call(b);
            throw new C(
              `Response type '${y}' is not supported`,
              C.ERR_NOT_SUPPORT,
              x,
            );
          });
      });
    const p = async (y) => {
        if (y == null) return 0;
        if (T.isBlob(y)) return y.size;
        if (T.isSpecCompliantForm(y))
          return (
            await new l(Oe.origin, { method: "POST", body: y }).arrayBuffer()
          ).byteLength;
        if (T.isArrayBufferView(y) || T.isArrayBuffer(y)) return y.byteLength;
        if ((T.isURLSearchParams(y) && (y = y + ""), T.isString(y)))
          return (await c(y)).byteLength;
      },
      g = async (y, b) => {
        const x = T.toFiniteNumber(y.getContentLength());
        return x ?? p(b);
      };
    return async (y) => {
      let {
          url: b,
          method: x,
          data: m,
          signal: h,
          cancelToken: v,
          timeout: S,
          onDownloadProgress: A,
          onUploadProgress: j,
          responseType: R,
          headers: _,
          withCredentials: z = "same-origin",
          fetchOptions: M,
        } = Zp(y),
        xe = t || fetch;
      R = R ? (R + "").toLowerCase() : "text";
      let je = KS([h, v && v.toAbortSignal()], S),
        mt = null;
      const et =
        je &&
        je.unsubscribe &&
        (() => {
          je.unsubscribe();
        });
      let _e;
      try {
        if (
          j &&
          r &&
          x !== "get" &&
          x !== "head" &&
          (_e = await g(_, m)) !== 0
        ) {
          let Xe = new l(b, { method: "POST", body: m, duplex: "half" }),
            ht;
          if (
            (T.isFormData(m) &&
              (ht = Xe.headers.get("content-type")) &&
              _.setContentType(ht),
            Xe.body)
          ) {
            const [_l, tt] = $f(_e, Ti(Wf(j)));
            m = If(Xe.body, ed, _l, tt);
          }
        }
        T.isString(z) || (z = z ? "include" : "omit");
        const O = u && "credentials" in l.prototype,
          B = {
            ...M,
            signal: je,
            method: x.toUpperCase(),
            headers: _.normalize().toJSON(),
            body: m,
            duplex: "half",
            credentials: O ? z : void 0,
          };
        mt = u && new l(b, B);
        let w = await (u ? xe(mt, M) : xe(b, B));
        const le = o && (R === "stream" || R === "response");
        if (o && (A || (le && et))) {
          const Xe = {};
          ["status", "statusText", "headers"].forEach((zl) => {
            Xe[zl] = w[zl];
          });
          const ht = T.toFiniteNumber(w.headers.get("content-length")),
            [_l, tt] = (A && $f(ht, Ti(Wf(A), !0))) || [];
          w = new a(
            If(w.body, ed, _l, () => {
              (tt && tt(), et && et());
            }),
            Xe,
          );
        }
        R = R || "text";
        let fe = await d[T.findKey(d, R) || "text"](w, y);
        return (
          !le && et && et(),
          await new Promise((Xe, ht) => {
            Qp(Xe, ht, {
              data: fe,
              headers: qe.from(w.headers),
              status: w.status,
              statusText: w.statusText,
              config: y,
              request: mt,
            });
          })
        );
      } catch (O) {
        throw (
          et && et(),
          O && O.name === "TypeError" && /Load failed|fetch/i.test(O.message)
            ? Object.assign(
                new C("Network Error", C.ERR_NETWORK, y, mt, O && O.response),
                { cause: O.cause || O },
              )
            : C.from(O, O && O.code, y, mt, O && O.response)
        );
      }
    };
  },
  PS = new Map(),
  Kp = (e) => {
    let t = (e && e.env) || {};
    const { fetch: l, Request: a, Response: n } = t,
      u = [a, n, l];
    let i = u.length,
      s = i,
      c,
      r,
      o = PS;
    for (; s--; )
      ((c = u[s]),
        (r = o.get(c)),
        r === void 0 && o.set(c, (r = s ? new Map() : WS(t))),
        (o = r));
    return r;
  };
Kp();
const no = { http: pS, xhr: ZS, fetch: { get: Kp } };
T.forEach(no, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {}
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const nd = (e) => `- ${e}`,
  IS = (e) => T.isFunction(e) || e === null || e === !1;
function e1(e, t) {
  e = T.isArray(e) ? e : [e];
  const { length: l } = e;
  let a, n;
  const u = {};
  for (let i = 0; i < l; i++) {
    a = e[i];
    let s;
    if (
      ((n = a),
      !IS(a) && ((n = no[(s = String(a)).toLowerCase()]), n === void 0))
    )
      throw new C(`Unknown adapter '${s}'`);
    if (n && (T.isFunction(n) || (n = n.get(t)))) break;
    u[s || "#" + i] = n;
  }
  if (!n) {
    const i = Object.entries(u).map(
      ([c, r]) =>
        `adapter ${c} ` +
        (r === !1
          ? "is not supported by the environment"
          : "is not available in the build"),
    );
    let s = l
      ? i.length > 1
        ? `since :
` +
          i.map(nd).join(`
`)
        : " " + nd(i[0])
      : "as no adapter specified";
    throw new C(
      "There is no suitable adapter to dispatch the request " + s,
      "ERR_NOT_SUPPORT",
    );
  }
  return n;
}
const Jp = { getAdapter: e1, adapters: no };
function Qs(e) {
  if (
    (e.cancelToken && e.cancelToken.throwIfRequested(),
    e.signal && e.signal.aborted)
  )
    throw new uu(null, e);
}
function ud(e) {
  return (
    Qs(e),
    (e.headers = qe.from(e.headers)),
    (e.data = Xs.call(e, e.transformRequest)),
    ["post", "put", "patch"].indexOf(e.method) !== -1 &&
      e.headers.setContentType("application/x-www-form-urlencoded", !1),
    Jp.getAdapter(
      e.adapter || nu.adapter,
      e,
    )(e).then(
      function (a) {
        return (
          Qs(e),
          (a.data = Xs.call(e, e.transformResponse, a)),
          (a.headers = qe.from(a.headers)),
          a
        );
      },
      function (a) {
        return (
          Xp(a) ||
            (Qs(e),
            a &&
              a.response &&
              ((a.response.data = Xs.call(e, e.transformResponse, a.response)),
              (a.response.headers = qe.from(a.response.headers)))),
          Promise.reject(a)
        );
      },
    )
  );
}
const kp = "1.13.6",
  $i = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach(
  (e, t) => {
    $i[e] = function (a) {
      return typeof a === e || "a" + (t < 1 ? "n " : " ") + e;
    };
  },
);
const id = {};
$i.transitional = function (t, l, a) {
  function n(u, i) {
    return (
      "[Axios v" +
      kp +
      "] Transitional option '" +
      u +
      "'" +
      i +
      (a ? ". " + a : "")
    );
  }
  return (u, i, s) => {
    if (t === !1)
      throw new C(
        n(i, " has been removed" + (l ? " in " + l : "")),
        C.ERR_DEPRECATED,
      );
    return (
      l &&
        !id[i] &&
        ((id[i] = !0),
        console.warn(
          n(
            i,
            " has been deprecated since v" +
              l +
              " and will be removed in the near future",
          ),
        )),
      t ? t(u, i, s) : !0
    );
  };
};
$i.spelling = function (t) {
  return (l, a) => (console.warn(`${a} is likely a misspelling of ${t}`), !0);
};
function t1(e, t, l) {
  if (typeof e != "object")
    throw new C("options must be an object", C.ERR_BAD_OPTION_VALUE);
  const a = Object.keys(e);
  let n = a.length;
  for (; n-- > 0; ) {
    const u = a[n],
      i = t[u];
    if (i) {
      const s = e[u],
        c = s === void 0 || i(s, u, e);
      if (c !== !0)
        throw new C("option " + u + " must be " + c, C.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (l !== !0) throw new C("Unknown option " + u, C.ERR_BAD_OPTION);
  }
}
const Ku = { assertOptions: t1, validators: $i },
  lt = Ku.validators;
let Xl = class {
  constructor(t) {
    ((this.defaults = t || {}),
      (this.interceptors = { request: new kf(), response: new kf() }));
  }
  async request(t, l) {
    try {
      return await this._request(t, l);
    } catch (a) {
      if (a instanceof Error) {
        let n = {};
        Error.captureStackTrace
          ? Error.captureStackTrace(n)
          : (n = new Error());
        const u = n.stack ? n.stack.replace(/^.+\n/, "") : "";
        try {
          a.stack
            ? u &&
              !String(a.stack).endsWith(u.replace(/^.+\n.+\n/, "")) &&
              (a.stack +=
                `
` + u)
            : (a.stack = u);
        } catch {}
      }
      throw a;
    }
  }
  _request(t, l) {
    (typeof t == "string" ? ((l = l || {}), (l.url = t)) : (l = t || {}),
      (l = kl(this.defaults, l)));
    const { transitional: a, paramsSerializer: n, headers: u } = l;
    (a !== void 0 &&
      Ku.assertOptions(
        a,
        {
          silentJSONParsing: lt.transitional(lt.boolean),
          forcedJSONParsing: lt.transitional(lt.boolean),
          clarifyTimeoutError: lt.transitional(lt.boolean),
          legacyInterceptorReqResOrdering: lt.transitional(lt.boolean),
        },
        !1,
      ),
      n != null &&
        (T.isFunction(n)
          ? (l.paramsSerializer = { serialize: n })
          : Ku.assertOptions(
              n,
              { encode: lt.function, serialize: lt.function },
              !0,
            )),
      l.allowAbsoluteUrls !== void 0 ||
        (this.defaults.allowAbsoluteUrls !== void 0
          ? (l.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls)
          : (l.allowAbsoluteUrls = !0)),
      Ku.assertOptions(
        l,
        {
          baseUrl: lt.spelling("baseURL"),
          withXsrfToken: lt.spelling("withXSRFToken"),
        },
        !0,
      ),
      (l.method = (l.method || this.defaults.method || "get").toLowerCase()));
    let i = u && T.merge(u.common, u[l.method]);
    (u &&
      T.forEach(
        ["delete", "get", "head", "post", "put", "patch", "common"],
        (y) => {
          delete u[y];
        },
      ),
      (l.headers = qe.concat(i, u)));
    const s = [];
    let c = !0;
    this.interceptors.request.forEach(function (b) {
      if (typeof b.runWhen == "function" && b.runWhen(l) === !1) return;
      c = c && b.synchronous;
      const x = l.transitional || lo;
      x && x.legacyInterceptorReqResOrdering
        ? s.unshift(b.fulfilled, b.rejected)
        : s.push(b.fulfilled, b.rejected);
    });
    const r = [];
    this.interceptors.response.forEach(function (b) {
      r.push(b.fulfilled, b.rejected);
    });
    let o,
      d = 0,
      p;
    if (!c) {
      const y = [ud.bind(this), void 0];
      for (
        y.unshift(...s), y.push(...r), p = y.length, o = Promise.resolve(l);
        d < p;
      )
        o = o.then(y[d++], y[d++]);
      return o;
    }
    p = s.length;
    let g = l;
    for (; d < p; ) {
      const y = s[d++],
        b = s[d++];
      try {
        g = y(g);
      } catch (x) {
        b.call(this, x);
        break;
      }
    }
    try {
      o = ud.call(this, g);
    } catch (y) {
      return Promise.reject(y);
    }
    for (d = 0, p = r.length; d < p; ) o = o.then(r[d++], r[d++]);
    return o;
  }
  getUri(t) {
    t = kl(this.defaults, t);
    const l = Vp(t.baseURL, t.url, t.allowAbsoluteUrls);
    return Yp(l, t.params, t.paramsSerializer);
  }
};
T.forEach(["delete", "get", "head", "options"], function (t) {
  Xl.prototype[t] = function (l, a) {
    return this.request(
      kl(a || {}, { method: t, url: l, data: (a || {}).data }),
    );
  };
});
T.forEach(["post", "put", "patch"], function (t) {
  function l(a) {
    return function (u, i, s) {
      return this.request(
        kl(s || {}, {
          method: t,
          headers: a ? { "Content-Type": "multipart/form-data" } : {},
          url: u,
          data: i,
        }),
      );
    };
  }
  ((Xl.prototype[t] = l()), (Xl.prototype[t + "Form"] = l(!0)));
});
let l1 = class Fp {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let l;
    this.promise = new Promise(function (u) {
      l = u;
    });
    const a = this;
    (this.promise.then((n) => {
      if (!a._listeners) return;
      let u = a._listeners.length;
      for (; u-- > 0; ) a._listeners[u](n);
      a._listeners = null;
    }),
      (this.promise.then = (n) => {
        let u;
        const i = new Promise((s) => {
          (a.subscribe(s), (u = s));
        }).then(n);
        return (
          (i.cancel = function () {
            a.unsubscribe(u);
          }),
          i
        );
      }),
      t(function (u, i, s) {
        a.reason || ((a.reason = new uu(u, i, s)), l(a.reason));
      }));
  }
  throwIfRequested() {
    if (this.reason) throw this.reason;
  }
  subscribe(t) {
    if (this.reason) {
      t(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(t) : (this._listeners = [t]);
  }
  unsubscribe(t) {
    if (!this._listeners) return;
    const l = this._listeners.indexOf(t);
    l !== -1 && this._listeners.splice(l, 1);
  }
  toAbortSignal() {
    const t = new AbortController(),
      l = (a) => {
        t.abort(a);
      };
    return (
      this.subscribe(l),
      (t.signal.unsubscribe = () => this.unsubscribe(l)),
      t.signal
    );
  }
  static source() {
    let t;
    return {
      token: new Fp(function (n) {
        t = n;
      }),
      cancel: t,
    };
  }
};
function a1(e) {
  return function (l) {
    return e.apply(null, l);
  };
}
function n1(e) {
  return T.isObject(e) && e.isAxiosError === !0;
}
const Zc = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526,
};
Object.entries(Zc).forEach(([e, t]) => {
  Zc[t] = e;
});
function $p(e) {
  const t = new Xl(e),
    l = _p(Xl.prototype.request, t);
  return (
    T.extend(l, Xl.prototype, t, { allOwnKeys: !0 }),
    T.extend(l, t, null, { allOwnKeys: !0 }),
    (l.create = function (n) {
      return $p(kl(e, n));
    }),
    l
  );
}
const oe = $p(nu);
oe.Axios = Xl;
oe.CanceledError = uu;
oe.CancelToken = l1;
oe.isCancel = Xp;
oe.VERSION = kp;
oe.toFormData = Fi;
oe.AxiosError = C;
oe.Cancel = oe.CanceledError;
oe.all = function (t) {
  return Promise.all(t);
};
oe.spread = a1;
oe.isAxiosError = n1;
oe.mergeConfig = kl;
oe.AxiosHeaders = qe;
oe.formToJSON = (e) => Gp(T.isHTMLForm(e) ? new FormData(e) : e);
oe.getAdapter = Jp.getAdapter;
oe.HttpStatusCode = Zc;
oe.default = oe;
const {
    Axios: B1,
    AxiosError: L1,
    CanceledError: q1,
    isCancel: Y1,
    CancelToken: G1,
    VERSION: X1,
    all: Q1,
    Cancel: V1,
    isAxiosError: Z1,
    spread: K1,
    toFormData: J1,
    AxiosHeaders: k1,
    HttpStatusCode: F1,
    formToJSON: $1,
    getAdapter: W1,
    mergeConfig: P1,
  } = oe,
  Z = {
    token: "healthcarePortalToken",
    authUser: "healthcarePortalAuthUser",
    users: "healthcarePortalUsers",
    profiles: "healthcarePortalProfiles",
    goals: "healthcarePortalGoals",
  },
  uo = [
    {
      id: "user-patient-1",
      name: "Aarav Mehta",
      email: "patient@wellness.test",
      password: "patient123",
      role: "patient",
      consent: !0,
    },
    {
      id: "user-provider-1",
      name: "Dr. Neha Sharma",
      email: "provider@wellness.test",
      password: "provider123",
      role: "provider",
      consent: !0,
    },
  ],
  iu = {
    "patient@wellness.test": [
      {
        id: "goal-entry-1",
        date: "2026-03-12",
        steps: 7500,
        sleep: 7.2,
        water: 2.4,
      },
      {
        id: "goal-entry-2",
        date: "2026-03-13",
        steps: 9100,
        sleep: 7.8,
        water: 2.8,
      },
      {
        id: "goal-entry-3",
        date: "2026-03-14",
        steps: 10200,
        sleep: 8.1,
        water: 3,
      },
    ],
  },
  u1 = [
    {
      id: "reminder-1",
      title: "Annual Blood Test",
      date: "May 20",
      category: "Lab Screening",
      status: "Upcoming",
    },
    {
      id: "reminder-2",
      title: "Dental Cleaning",
      date: "June 04",
      category: "Preventive Visit",
      status: "Scheduled",
    },
    {
      id: "reminder-3",
      title: "Eye Examination",
      date: "July 11",
      category: "Vision Care",
      status: "Pending Confirmation",
    },
  ],
  sd = [
    {
      id: "tip-1",
      title: "Hydration Matters",
      description:
        "Aim for steady hydration across the day instead of drinking most of your water late in the evening.",
    },
    {
      id: "tip-2",
      title: "Protect Sleep Quality",
      description:
        "A consistent bedtime can improve recovery, mood, and long-term preventive health outcomes.",
    },
    {
      id: "tip-3",
      title: "Build Short Walk Breaks",
      description:
        "Three 10-minute walks can be as useful as one long session for keeping activity levels on track.",
    },
  ],
  i1 = [
    {
      id: "assigned-patient-1",
      name: "Aarav Mehta",
      steps: 10200,
      sleep: 8.1,
      complianceStatus: "Goal Met",
      reminderStatus: "On Track",
    },
    {
      id: "assigned-patient-2",
      name: "Priya Nair",
      steps: 6200,
      sleep: 6.4,
      complianceStatus: "Needs Attention",
      reminderStatus: "Missed Preventive Checkup",
    },
    {
      id: "assigned-patient-3",
      name: "Rohan Kapoor",
      steps: 8800,
      sleep: 7,
      complianceStatus: "Near Goal",
      reminderStatus: "Follow-up Due",
    },
  ],
  Wi = {
    "patient@wellness.test": {
      name: "Aarav Mehta",
      allergies: "Peanuts",
      medications: "Vitamin D supplement",
      healthNotes: "Working on improving sleep consistency and hydration.",
    },
    "provider@wellness.test": {
      name: "Dr. Neha Sharma",
      allergies: "None",
      medications: "None",
      healthNotes: "Family physician focused on preventive care programs.",
    },
  },
  s1 = [
    {
      id: "public-health-1",
      title: "COVID-19 Updates",
      description:
        "Stay current with vaccination guidance, home isolation rules when symptomatic, and mask use in crowded high-risk settings.",
    },
    {
      id: "public-health-2",
      title: "Seasonal Flu Prevention",
      description:
        "Annual flu shots, proper hand hygiene, and early rest when symptoms start remain key preventive actions during flu season.",
    },
    {
      id: "public-health-3",
      title: "Mental Health Awareness",
      description:
        "Preventive care includes mental wellbeing. Early support for stress, anxiety, and burnout improves overall health outcomes.",
    },
  ];
function io(e) {
  return `[${new Date().toISOString()}] [${e}]`;
}
function I(e, t) {
  console.log(io("INFO"), e, t ?? "");
}
function c1(e, t) {
  console.warn(io("WARN"), e, t ?? "");
}
function re(e, t) {
  console.error(io("ERROR"), e, t ?? "");
}
const r1 = "http://localhost:5000",
  Wp = oe.create({ baseURL: r1, timeout: 8e3 });
Wp.interceptors.request.use(
  (e) => {
    var l;
    const t = localStorage.getItem(Z.token);
    return (
      I(
        `API request start: ${(l = e.method) == null ? void 0 : l.toUpperCase()} ${e.url}`,
      ),
      t && (e.headers.Authorization = `Bearer ${t}`),
      e
    );
  },
  (e) => (re("Failed to prepare API request", e), Promise.reject(e)),
);
Wp.interceptors.response.use(
  (e) => (I(`API response received: ${e.status} ${e.config.url}`), e),
  (e) => (re("API response error", e), Promise.reject(e)),
);
function Vt(e, t) {
  const l = localStorage.getItem(e);
  if (!l) return t;
  try {
    return JSON.parse(l);
  } catch (a) {
    return (c1(`Failed to parse localStorage key: ${e}`, a), t);
  }
}
function Sl(e, t) {
  localStorage.setItem(e, JSON.stringify(t));
}
function o1() {
  (localStorage.getItem(Z.users) || Sl(Z.users, uo),
    localStorage.getItem(Z.goals) || Sl(Z.goals, iu),
    localStorage.getItem(Z.profiles) || Sl(Z.profiles, Wi));
}
function Ol(e, t = 500) {
  return new Promise((l) => {
    setTimeout(() => l(e), t);
  });
}
function jl(e, t = "UNKNOWN_ERROR") {
  const l = new Error(e);
  return ((l.code = t), l);
}
o1();
async function f1(e) {
  try {
    (I("Submitting registration request", e.email),
      console.log("Starting registration request for:", e.email));
    const t = Vt(Z.users, uo);
    if (t.find((s) => s.email === e.email.trim().toLowerCase()))
      throw jl("An account with this email already exists.", "DUPLICATE_EMAIL");
    const a = {
        id: `user-${Date.now()}`,
        name: e.name.trim(),
        email: e.email.trim().toLowerCase(),
        password: e.password,
        role: e.role,
        consent: e.consent,
      },
      n = Vt(Z.profiles, Wi),
      u = Vt(Z.goals, iu);
    (Sl(Z.users, [...t, a]),
      Sl(Z.profiles, {
        ...n,
        [a.email]: {
          name: a.name,
          allergies: "",
          medications: "",
          healthNotes: "",
        },
      }),
      Sl(Z.goals, { ...u, [a.email]: [] }));
    const i = {
      token: `mock-jwt-${a.id}`,
      user: { id: a.id, name: a.name, email: a.email, role: a.role },
    };
    return await Ol(i);
  } catch (t) {
    throw (re("Registration failed", t), t);
  }
}
async function d1(e) {
  try {
    (I("Submitting login request", e.email),
      console.log("Starting login request for:", e.email));
    const l = Vt(Z.users, uo).find(
      (n) =>
        n.email === e.email.trim().toLowerCase() && n.password === e.password,
    );
    if (!l) throw jl("Invalid email or password.", "AUTH_FAILED");
    const a = {
      token: `mock-jwt-${l.id}`,
      user: { id: l.id, name: l.name, email: l.email, role: l.role },
    };
    return await Ol(a);
  } catch (t) {
    throw (re("Login failed", t), t);
  }
}
async function m1(e) {
  try {
    (I("Fetching dashboard data...", e),
      console.log("Fetching dashboard data..."));
    const l = Vt(Z.goals, iu)[e] ?? [],
      a = l[l.length - 1],
      u = {
        goalSummary: [
          {
            title: "Steps",
            value: (a == null ? void 0 : a.steps) ?? 0,
            target: 1e4,
            unit: "steps",
          },
          {
            title: "Sleep",
            value: (a == null ? void 0 : a.sleep) ?? 0,
            target: 8,
            unit: "hours",
          },
          {
            title: "Water Intake",
            value: (a == null ? void 0 : a.water) ?? 0,
            target: 3,
            unit: "liters",
          },
        ],
        reminders: u1,
        healthTip: sd[new Date().getDate() % sd.length],
      };
    return await Ol(u);
  } catch (t) {
    throw (
      re("Failed to fetch dashboard data", t),
      jl("Something went wrong. Please try again.", "DASHBOARD_FETCH_FAILED")
    );
  }
}
async function h1(e) {
  try {
    (I("Fetching goal history...", e), console.log("Fetching goal history..."));
    const t = Vt(Z.goals, iu);
    return await Ol(t[e] ?? []);
  } catch (t) {
    throw (
      re("Failed to fetch goals", t),
      jl("Failed to load goal history.", "GOALS_FETCH_FAILED")
    );
  }
}
async function p1(e, t) {
  try {
    (I("Saving goal entry...", t),
      console.log("Submitting goal tracker form...", t));
    const l = Vt(Z.goals, iu),
      a = l[e] ?? [],
      n = {
        id: `goal-entry-${Date.now()}`,
        date: new Date().toISOString().split("T")[0],
        steps: Number(t.steps),
        sleep: Number(t.sleep),
        water: Number(t.water),
      },
      u = { ...l, [e]: [...a, n] };
    return (Sl(Z.goals, u), await Ol(n));
  } catch (l) {
    throw (
      re("Failed to create goal entry", l),
      jl("Unable to save your wellness data right now.", "GOAL_CREATE_FAILED")
    );
  }
}
async function y1(e) {
  try {
    (I("Fetching profile...", e), console.log("Fetching profile..."));
    const t = Vt(Z.profiles, Wi);
    return await Ol(
      t[e] ?? { name: "", allergies: "", medications: "", healthNotes: "" },
    );
  } catch (t) {
    throw (
      re("Failed to fetch profile", t),
      jl("Failed to load profile data.", "PROFILE_FETCH_FAILED")
    );
  }
}
async function g1(e, t) {
  try {
    (I("Updating profile...", t), console.log("Submitting profile form...", t));
    const a = {
      ...Vt(Z.profiles, Wi),
      [e]: {
        name: t.name.trim(),
        allergies: t.allergies.trim(),
        medications: t.medications.trim(),
        healthNotes: t.healthNotes.trim(),
      },
    };
    return (Sl(Z.profiles, a), await Ol(a[e]));
  } catch (l) {
    throw (
      re("Failed to update profile", l),
      jl("Unable to update profile right now.", "PROFILE_UPDATE_FAILED")
    );
  }
}
async function v1() {
  try {
    return (
      I("Fetching provider patient list..."),
      console.log("Fetching provider patient list..."),
      await Ol(i1)
    );
  } catch (e) {
    throw (
      re("Failed to fetch assigned patients", e),
      jl("Failed to load patient list.", "PROVIDER_PATIENTS_FETCH_FAILED")
    );
  }
}
const Pp = E.createContext(null);
function b1({ children: e }) {
  const [t, l] = E.useState(null),
    [a, n] = E.useState(null),
    [u, i] = E.useState(null),
    [s, c] = E.useState(!0);
  E.useEffect(() => {
    try {
      (I("Restoring authentication state from localStorage"),
        console.log("Restoring authentication state from localStorage..."));
      const y = localStorage.getItem(Z.authUser),
        b = localStorage.getItem(Z.token);
      if (y && b) {
        const x = JSON.parse(y);
        (l(x), n(x.role), i(b), I("User session restored", x.email));
      }
    } catch (y) {
      (re("Failed to restore auth state", y),
        localStorage.removeItem(Z.authUser),
        localStorage.removeItem(Z.token));
    } finally {
      c(!1);
    }
  }, []);
  function r(y) {
    (localStorage.setItem(Z.token, y.token),
      localStorage.setItem(Z.authUser, JSON.stringify(y.user)),
      l(y.user),
      n(y.user.role),
      i(y.token));
  }
  async function o(y) {
    try {
      (I("Authentication event: login started", y.email),
        console.log("Authentication event: login started"));
      const b = await d1(y);
      return (
        r(b),
        I("Authentication event: login successful", b.user.email),
        console.log("Authentication event: login successful"),
        b.user
      );
    } catch (b) {
      throw (
        re("Authentication event: login failed", b),
        console.error("Login failed:", b),
        b
      );
    }
  }
  async function d(y) {
    try {
      (I("Authentication event: registration started", y.email),
        console.log("Authentication event: registration started"));
      const b = await f1(y);
      return (
        r(b),
        I("Authentication event: registration successful", b.user.email),
        console.log("Authentication event: registration successful"),
        b.user
      );
    } catch (b) {
      throw (
        re("Authentication event: registration failed", b),
        console.error("Registration failed:", b),
        b
      );
    }
  }
  function p() {
    (I("Authentication event: logout"),
      console.log("Authentication event: logout"),
      localStorage.removeItem(Z.token),
      localStorage.removeItem(Z.authUser),
      l(null),
      n(null),
      i(null));
  }
  const g = {
    currentUser: t,
    role: a,
    token: u,
    isAuthLoading: s,
    isAuthenticated: !!(t && u),
    login: o,
    register: d,
    logout: p,
  };
  return f.jsx(Pp.Provider, { value: g, children: e });
}
function zt() {
  const e = E.useContext(Pp);
  if (!e) throw new Error("useAuth must be used inside AuthProvider");
  return e;
}
function Pi({ title: e, isPublic: t = !1 }) {
  const l = In(),
    { currentUser: a, logout: n } = zt();
  function u() {
    (n(), l("/login"));
  }
  return f.jsx("header", {
    className:
      "sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur-md",
    children: f.jsxs("div", {
      className:
        "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8",
      children: [
        f.jsxs("div", {
          children: [
            f.jsx(ol, {
              to: "/",
              className: "text-lg font-semibold text-slate-900",
              children: "Healthcare Wellness Portal",
            }),
            f.jsx("p", { className: "text-sm text-slate-500", children: e }),
          ],
        }),
        f.jsxs("div", {
          className: "flex items-center gap-3",
          children: [
            f.jsx(ol, {
              to: "/health-info",
              className: "button-secondary",
              children: "Health Info",
            }),
            t
              ? f.jsxs(f.Fragment, {
                  children: [
                    f.jsx(ol, {
                      to: "/login",
                      className: "button-secondary",
                      children: "Login",
                    }),
                    f.jsx(ol, {
                      to: "/register",
                      className: "button-primary",
                      children: "Register",
                    }),
                  ],
                })
              : f.jsxs(f.Fragment, {
                  children: [
                    f.jsxs("div", {
                      className:
                        "hidden rounded-2xl bg-slate-100 px-4 py-2 text-right sm:block",
                      children: [
                        f.jsx("p", {
                          className: "text-sm font-semibold text-slate-800",
                          children: a == null ? void 0 : a.name,
                        }),
                        f.jsx("p", {
                          className:
                            "text-xs uppercase tracking-[0.18em] text-slate-500",
                          children: a == null ? void 0 : a.role,
                        }),
                      ],
                    }),
                    f.jsx("button", {
                      type: "button",
                      onClick: u,
                      className: "button-primary",
                      children: "Logout",
                    }),
                  ],
                }),
          ],
        }),
      ],
    }),
  });
}
function ka({ message: e, title: t = "Action Required" }) {
  return e
    ? f.jsxs("div", {
        className:
          "rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700",
        children: [
          f.jsx("p", { className: "font-semibold", children: t }),
          f.jsx("p", { className: "mt-1", children: e }),
        ],
      })
    : null;
}
const S1 = {
  patient: { email: "patient@wellness.test", password: "patient123" },
  provider: { email: "provider@wellness.test", password: "provider123" },
};
function x1() {
  const e = In(),
    t = bt(),
    { login: l } = zt(),
    [a, n] = E.useState({
      email: "patient@wellness.test",
      password: "patient123",
    }),
    [u, i] = E.useState({}),
    [s, c] = E.useState(""),
    [r, o] = E.useState(!1);
  function d(b) {
    const { name: x, value: m } = b.target;
    (n((h) => ({ ...h, [x]: m })), i((h) => ({ ...h, [x]: "" })), c(""));
  }
  function p() {
    const b = {};
    return (
      a.email.trim()
        ? /\S+@\S+\.\S+/.test(a.email) ||
          (b.email = "Please enter a valid email address.")
        : (b.email = "Email is required."),
      a.password.trim()
        ? a.password.length < 8 &&
          (b.password = "Password must be at least 8 characters long.")
        : (b.password = "Password is required."),
      i(b),
      Object.keys(b).length === 0
    );
  }
  async function g(b) {
    var x, m;
    if (
      (b.preventDefault(),
      I("Login form submission started", a.email),
      console.log("Submitting login form..."),
      !!p())
    )
      try {
        (o(!0), c(""));
        const h = await l(a),
          v =
            ((m = (x = t.state) == null ? void 0 : x.from) == null
              ? void 0
              : m.pathname) ||
            (h.role === "provider"
              ? "/provider/dashboard"
              : "/patient/dashboard");
        e(v, { replace: !0 });
      } catch (h) {
        (re("Login page submission failed", h),
          c(h.message || "Something went wrong. Please try again."));
      } finally {
        o(!1);
      }
  }
  function y(b) {
    (n(S1[b]), i({}), c(""));
  }
  return f.jsxs("div", {
    className: "min-h-screen",
    children: [
      f.jsx(Pi, { title: "Secure access to wellness tracking", isPublic: !0 }),
      f.jsxs("main", {
        className:
          "mx-auto grid min-h-[calc(100vh-81px)] max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8",
        children: [
          f.jsxs("section", {
            className: "panel-card flex flex-col justify-between p-8 lg:p-10",
            children: [
              f.jsxs("div", {
                children: [
                  f.jsx("span", {
                    className:
                      "rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-blue-600",
                    children: "Preventive Care",
                  }),
                  f.jsx("h1", {
                    className:
                      "mt-6 text-4xl font-semibold leading-tight text-slate-900",
                    children:
                      "Stay ahead of care with one clear wellness dashboard.",
                  }),
                  f.jsx("p", {
                    className:
                      "mt-5 max-w-xl text-base leading-8 text-slate-600",
                    children:
                      "Monitor daily health goals, preventive reminders, and provider insights in a clean frontend designed for future Node.js and MongoDB integration.",
                  }),
                ],
              }),
              f.jsxs("div", {
                className: "mt-10 grid gap-4 sm:grid-cols-2",
                children: [
                  f.jsxs("button", {
                    type: "button",
                    onClick: () => y("patient"),
                    className:
                      "rounded-3xl border border-blue-100 bg-blue-50 p-5 text-left transition hover:border-blue-200",
                    children: [
                      f.jsx("p", {
                        className: "text-sm font-semibold text-blue-700",
                        children: "Patient Demo",
                      }),
                      f.jsx("p", {
                        className: "mt-2 text-sm text-slate-600",
                        children: "Use prefilled patient credentials.",
                      }),
                    ],
                  }),
                  f.jsxs("button", {
                    type: "button",
                    onClick: () => y("provider"),
                    className:
                      "rounded-3xl border border-green-100 bg-green-50 p-5 text-left transition hover:border-green-200",
                    children: [
                      f.jsx("p", {
                        className: "text-sm font-semibold text-green-700",
                        children: "Provider Demo",
                      }),
                      f.jsx("p", {
                        className: "mt-2 text-sm text-slate-600",
                        children: "Switch instantly to provider access.",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          f.jsxs("section", {
            className: "panel-card p-8 lg:p-10",
            children: [
              f.jsxs("div", {
                className: "mb-8",
                children: [
                  f.jsx("h2", {
                    className: "text-2xl font-semibold text-slate-900",
                    children: "Login",
                  }),
                  f.jsx("p", {
                    className: "mt-2 text-sm text-slate-500",
                    children:
                      "Authentication currently uses mock JWT tokens stored in localStorage.",
                  }),
                ],
              }),
              f.jsx(ka, { title: "Login Failed", message: s }),
              f.jsxs("form", {
                onSubmit: g,
                className: "mt-6 space-y-5",
                children: [
                  f.jsxs("div", {
                    children: [
                      f.jsx("label", {
                        htmlFor: "email",
                        className:
                          "mb-2 block text-sm font-medium text-slate-700",
                        children: "Email",
                      }),
                      f.jsx("input", {
                        id: "email",
                        name: "email",
                        type: "email",
                        value: a.email,
                        onChange: d,
                        className: "form-input",
                        placeholder: "Enter your email",
                      }),
                      u.email
                        ? f.jsx("p", {
                            className: "mt-2 text-sm text-rose-600",
                            children: u.email,
                          })
                        : null,
                    ],
                  }),
                  f.jsxs("div", {
                    children: [
                      f.jsx("label", {
                        htmlFor: "password",
                        className:
                          "mb-2 block text-sm font-medium text-slate-700",
                        children: "Password",
                      }),
                      f.jsx("input", {
                        id: "password",
                        name: "password",
                        type: "password",
                        value: a.password,
                        onChange: d,
                        className: "form-input",
                        placeholder: "Enter your password",
                      }),
                      u.password
                        ? f.jsx("p", {
                            className: "mt-2 text-sm text-rose-600",
                            children: u.password,
                          })
                        : null,
                    ],
                  }),
                  f.jsx("button", {
                    type: "submit",
                    disabled: r,
                    className: "button-primary w-full",
                    children: r ? "Signing in..." : "Login",
                  }),
                ],
              }),
              f.jsxs("p", {
                className: "mt-6 text-sm text-slate-500",
                children: [
                  "Need a new account?",
                  " ",
                  f.jsx(ol, {
                    to: "/register",
                    className:
                      "font-semibold text-blue-600 hover:text-blue-700",
                    children: "Register here",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function E1() {
  const e = In(),
    { register: t } = zt(),
    [l, a] = E.useState({
      name: "",
      email: "",
      password: "",
      role: "patient",
      consent: !1,
    }),
    [n, u] = E.useState({}),
    [i, s] = E.useState(""),
    [c, r] = E.useState(!1);
  function o(g) {
    const { name: y, value: b, type: x, checked: m } = g.target;
    (a((h) => ({ ...h, [y]: x === "checkbox" ? m : b })),
      u((h) => ({ ...h, [y]: "" })),
      s(""));
  }
  function d() {
    const g = {};
    return (
      l.name.trim() || (g.name = "Name is required."),
      l.email.trim()
        ? /\S+@\S+\.\S+/.test(l.email) ||
          (g.email = "Please enter a valid email address.")
        : (g.email = "Email is required."),
      l.password.trim()
        ? l.password.length < 8 &&
          (g.password = "Password must be at least 8 characters long.")
        : (g.password = "Password is required."),
      l.consent ||
        (g.consent = "You must consent to healthcare data usage to continue."),
      u(g),
      Object.keys(g).length === 0
    );
  }
  async function p(g) {
    if (
      (g.preventDefault(),
      I("Registration form submission started", l.email),
      console.log("Submitting registration form..."),
      !!d())
    )
      try {
        (r(!0), s(""));
        const y = await t(l);
        e(
          y.role === "provider" ? "/provider/dashboard" : "/patient/dashboard",
          { replace: !0 },
        );
      } catch (y) {
        (re("Registration page submission failed", y),
          s(y.message || "Something went wrong. Please try again."));
      } finally {
        r(!1);
      }
  }
  return f.jsxs("div", {
    className: "min-h-screen",
    children: [
      f.jsx(Pi, {
        title: "Create your healthcare portal access",
        isPublic: !0,
      }),
      f.jsx("main", {
        className: "mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8",
        children: f.jsxs("section", {
          className: "panel-card p-8 lg:p-10",
          children: [
            f.jsxs("div", {
              className: "mb-8",
              children: [
                f.jsx("h1", {
                  className: "text-3xl font-semibold text-slate-900",
                  children: "Register",
                }),
                f.jsx("p", {
                  className: "mt-3 text-sm leading-7 text-slate-600",
                  children:
                    "This frontend-only form demonstrates how patient and provider accounts will register before the Node.js backend starts persisting records in MongoDB.",
                }),
              ],
            }),
            f.jsx(ka, { title: "Registration Failed", message: i }),
            f.jsxs("form", {
              onSubmit: p,
              className: "mt-6 grid gap-5",
              children: [
                f.jsxs("div", {
                  children: [
                    f.jsx("label", {
                      htmlFor: "name",
                      className:
                        "mb-2 block text-sm font-medium text-slate-700",
                      children: "Name",
                    }),
                    f.jsx("input", {
                      id: "name",
                      name: "name",
                      value: l.name,
                      onChange: o,
                      className: "form-input",
                      placeholder: "Enter your full name",
                    }),
                    n.name
                      ? f.jsx("p", {
                          className: "mt-2 text-sm text-rose-600",
                          children: n.name,
                        })
                      : null,
                  ],
                }),
                f.jsxs("div", {
                  children: [
                    f.jsx("label", {
                      htmlFor: "email",
                      className:
                        "mb-2 block text-sm font-medium text-slate-700",
                      children: "Email",
                    }),
                    f.jsx("input", {
                      id: "email",
                      name: "email",
                      type: "email",
                      value: l.email,
                      onChange: o,
                      className: "form-input",
                      placeholder: "Enter your email",
                    }),
                    n.email
                      ? f.jsx("p", {
                          className: "mt-2 text-sm text-rose-600",
                          children: n.email,
                        })
                      : null,
                  ],
                }),
                f.jsxs("div", {
                  children: [
                    f.jsx("label", {
                      htmlFor: "password",
                      className:
                        "mb-2 block text-sm font-medium text-slate-700",
                      children: "Password",
                    }),
                    f.jsx("input", {
                      id: "password",
                      name: "password",
                      type: "password",
                      value: l.password,
                      onChange: o,
                      className: "form-input",
                      placeholder: "Create a password",
                    }),
                    n.password
                      ? f.jsx("p", {
                          className: "mt-2 text-sm text-rose-600",
                          children: n.password,
                        })
                      : null,
                  ],
                }),
                f.jsxs("div", {
                  children: [
                    f.jsx("label", {
                      htmlFor: "role",
                      className:
                        "mb-2 block text-sm font-medium text-slate-700",
                      children: "Role",
                    }),
                    f.jsxs("select", {
                      id: "role",
                      name: "role",
                      value: l.role,
                      onChange: o,
                      className: "form-input",
                      children: [
                        f.jsx("option", {
                          value: "patient",
                          children: "Patient",
                        }),
                        f.jsx("option", {
                          value: "provider",
                          children: "Provider",
                        }),
                      ],
                    }),
                  ],
                }),
                f.jsxs("label", {
                  className:
                    "flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4",
                  children: [
                    f.jsx("input", {
                      name: "consent",
                      type: "checkbox",
                      checked: l.consent,
                      onChange: o,
                      className:
                        "mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500",
                    }),
                    f.jsx("span", {
                      className: "text-sm text-slate-600",
                      children:
                        "I consent to healthcare data usage for wellness tracking and preventive care reminders within this portal.",
                    }),
                  ],
                }),
                n.consent
                  ? f.jsx("p", {
                      className: "-mt-2 text-sm text-rose-600",
                      children: n.consent,
                    })
                  : null,
                f.jsx("button", {
                  type: "submit",
                  disabled: c,
                  className: "button-primary",
                  children: c ? "Creating account..." : "Create Account",
                }),
              ],
            }),
            f.jsxs("p", {
              className: "mt-6 text-sm text-slate-500",
              children: [
                "Already have an account?",
                " ",
                f.jsx(ol, {
                  to: "/login",
                  className: "font-semibold text-blue-600 hover:text-blue-700",
                  children: "Login here",
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
function T1({ title: e, value: t, target: l, unit: a }) {
  const n = Math.min(Math.round((t / l) * 100), 100);
  return f.jsxs("article", {
    className: "panel-card p-5",
    children: [
      f.jsxs("div", {
        className: "flex items-start justify-between gap-4",
        children: [
          f.jsxs("div", {
            children: [
              f.jsx("p", {
                className: "text-sm font-medium text-slate-500",
                children: e,
              }),
              f.jsxs("p", {
                className: "mt-2 text-3xl font-semibold text-slate-900",
                children: [
                  t,
                  f.jsx("span", {
                    className: "ml-2 text-sm font-medium text-slate-500",
                    children: a,
                  }),
                ],
              }),
            ],
          }),
          f.jsxs("span", {
            className:
              "rounded-full bg-wellness-100 px-3 py-1 text-xs font-semibold text-wellness-700",
            children: [n, "% of target"],
          }),
        ],
      }),
      f.jsxs("div", {
        className: "mt-5",
        children: [
          f.jsx("div", {
            className: "h-2 rounded-full bg-slate-100",
            children: f.jsx("div", {
              className: "h-2 rounded-full bg-green-500 transition-all",
              style: { width: `${n}%` },
            }),
          }),
          f.jsxs("p", {
            className: "mt-2 text-sm text-slate-500",
            children: ["Target: ", l, " ", a],
          }),
        ],
      }),
    ],
  });
}
function N1({ title: e, date: t, category: l, status: a }) {
  return f.jsxs("article", {
    className:
      "rounded-3xl border border-slate-200 bg-white px-5 py-4 shadow-sm",
    children: [
      f.jsxs("div", {
        className: "flex flex-wrap items-start justify-between gap-3",
        children: [
          f.jsxs("div", {
            children: [
              f.jsx("p", {
                className: "text-base font-semibold text-slate-900",
                children: e,
              }),
              f.jsx("p", {
                className: "mt-1 text-sm text-slate-500",
                children: l,
              }),
            ],
          }),
          f.jsx("span", {
            className:
              "rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600",
            children: a,
          }),
        ],
      }),
      f.jsx("p", {
        className: "mt-4 text-sm font-medium text-slate-700",
        children: t,
      }),
    ],
  });
}
function A1({ title: e, description: t }) {
  return f.jsxs("article", {
    className:
      "panel-card bg-gradient-to-br from-medical-50 via-white to-wellness-100 p-6",
    children: [
      f.jsx("p", {
        className:
          "text-xs font-semibold uppercase tracking-[0.22em] text-blue-600",
        children: "Tip of the Day",
      }),
      f.jsx("h3", {
        className: "mt-3 text-xl font-semibold text-slate-900",
        children: e,
      }),
      f.jsx("p", {
        className: "mt-3 text-sm leading-7 text-slate-600",
        children: t,
      }),
    ],
  });
}
function su({ label: e = "Loading your healthcare data..." }) {
  return f.jsxs("div", {
    className:
      "flex min-h-[220px] flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-slate-200 bg-white/80 px-6 py-10 text-center",
    children: [
      f.jsx("div", {
        className:
          "h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600",
      }),
      f.jsx("p", {
        className: "text-sm font-medium text-slate-600",
        children: e,
      }),
    ],
  });
}
function R1({ role: e }) {
  const a =
    e === "provider"
      ? [
          { label: "Dashboard", path: "/provider/dashboard" },
          { label: "Profile", path: "/profile" },
          { label: "Health Info", path: "/health-info" },
        ]
      : [
          { label: "Dashboard", path: "/patient/dashboard" },
          { label: "Goal Tracker", path: "/goal-tracker" },
          { label: "Profile", path: "/profile" },
          { label: "Health Info", path: "/health-info" },
        ];
  return f.jsxs("aside", {
    className: "panel-card h-fit w-full p-4 lg:sticky lg:top-24 lg:max-w-xs",
    children: [
      f.jsx("p", {
        className:
          "px-3 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500",
        children: "Care Navigation",
      }),
      f.jsx("nav", {
        className: "mt-4 flex flex-col gap-2",
        children: a.map((n) =>
          f.jsx(
            Op,
            {
              to: n.path,
              className: ({ isActive: u }) =>
                [
                  "rounded-2xl px-4 py-3 text-sm font-medium transition",
                  u
                    ? "bg-blue-600 text-white shadow-soft"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                ].join(" "),
              children: n.label,
            },
            n.path,
          ),
        ),
      }),
    ],
  });
}
function Ii({ title: e, children: t }) {
  const { role: l } = zt();
  return f.jsxs("div", {
    className: "min-h-screen",
    children: [
      f.jsx(Pi, { title: e }),
      f.jsxs("main", {
        className:
          "mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-8",
        children: [
          f.jsx(R1, { role: l }),
          f.jsx("section", { className: "space-y-6", children: t }),
        ],
      }),
    ],
  });
}
function O1() {
  var c, r;
  const { currentUser: e } = zt(),
    [t, l] = E.useState(null),
    [a, n] = E.useState(!0),
    [u, i] = E.useState("");
  async function s() {
    try {
      (n(!0),
        i(""),
        I("Patient dashboard fetch started", e == null ? void 0 : e.email));
      const o = await m1(e.email);
      l(o);
    } catch (o) {
      (re("Patient dashboard fetch failed", o),
        i(o.message || "Something went wrong. Please try again."));
    } finally {
      n(!1);
    }
  }
  return (
    E.useEffect(() => {
      s();
    }, []),
    f.jsxs(Ii, {
      title: "Patient wellness overview",
      children: [
        f.jsxs("section", {
          className: "panel-card p-6 lg:p-8",
          children: [
            f.jsxs("p", {
              className: "text-sm font-medium text-blue-600",
              children: ["Welcome back, ", e == null ? void 0 : e.name],
            }),
            f.jsx("h1", {
              className: "mt-2 text-3xl font-semibold text-slate-900",
              children: "Your preventive care hub",
            }),
            f.jsx("p", {
              className: "mt-3 max-w-3xl text-sm leading-7 text-slate-600",
              children:
                "Track daily goals, stay ahead of screenings, and build healthier routines with a dashboard designed for long-term wellness support.",
            }),
          ],
        }),
        f.jsx(ka, { title: "Dashboard Error", message: u }),
        a
          ? f.jsx(su, { label: "Loading your dashboard..." })
          : f.jsxs(f.Fragment, {
              children: [
                f.jsxs("section", {
                  children: [
                    f.jsxs("div", {
                      className: "mb-4 flex items-center justify-between gap-3",
                      children: [
                        f.jsx("h2", {
                          className: "panel-heading",
                          children: "Wellness Goals",
                        }),
                        f.jsx("button", {
                          type: "button",
                          onClick: s,
                          className: "button-secondary",
                          children: "Refresh",
                        }),
                      ],
                    }),
                    f.jsx("div", {
                      className: "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
                      children:
                        (c = t == null ? void 0 : t.goalSummary) == null
                          ? void 0
                          : c.map((o) => f.jsx(T1, { ...o }, o.title)),
                    }),
                  ],
                }),
                f.jsxs("section", {
                  className: "grid gap-6 xl:grid-cols-[1.2fr_0.8fr]",
                  children: [
                    f.jsxs("div", {
                      className: "panel-card p-6",
                      children: [
                        f.jsx("h2", {
                          className: "panel-heading",
                          children: "Preventive Reminders",
                        }),
                        f.jsx("div", {
                          className: "mt-5 grid gap-4",
                          children:
                            (r = t == null ? void 0 : t.reminders) == null
                              ? void 0
                              : r.map((o) => f.jsx(N1, { ...o }, o.id)),
                        }),
                      ],
                    }),
                    f.jsx(A1, { ...(t == null ? void 0 : t.healthTip) }),
                  ],
                }),
              ],
            }),
      ],
    })
  );
}
function Kc({ title: e, description: t }) {
  return f.jsxs("div", {
    className:
      "rounded-3xl border border-dashed border-slate-300 bg-white/80 px-6 py-10 text-center",
    children: [
      f.jsx("h3", {
        className: "text-lg font-semibold text-slate-900",
        children: e,
      }),
      f.jsx("p", { className: "mt-2 text-sm text-slate-600", children: t }),
    ],
  });
}
function j1() {
  const [e, t] = E.useState([]),
    [l, a] = E.useState(!0),
    [n, u] = E.useState(""),
    i = {
      totalPatients: e.length,
      goalMetCount: e.filter((c) => c.complianceStatus === "Goal Met").length,
      attentionNeeded: e.filter(
        (c) =>
          c.complianceStatus === "Needs Attention" ||
          c.reminderStatus === "Missed Preventive Checkup",
      ).length,
    };
  async function s() {
    try {
      (a(!0), u(""), I("Provider dashboard fetch started"));
      const c = await v1();
      t(c);
    } catch (c) {
      (re("Provider dashboard fetch failed", c),
        u(c.message || "Something went wrong. Please try again."));
    } finally {
      a(!1);
    }
  }
  return (
    E.useEffect(() => {
      s();
    }, []),
    f.jsxs(Ii, {
      title: "Provider patient overview",
      children: [
        f.jsxs("section", {
          className: "panel-card p-6 lg:p-8",
          children: [
            f.jsx("h1", {
              className: "text-3xl font-semibold text-slate-900",
              children: "Assigned patients",
            }),
            f.jsx("p", {
              className: "mt-3 max-w-3xl text-sm leading-7 text-slate-600",
              children:
                "Review wellness metrics and preventive care compliance for patients currently assigned to your care program.",
            }),
          ],
        }),
        f.jsx(ka, { title: "Provider Dashboard Error", message: n }),
        l
          ? f.jsx(su, { label: "Loading assigned patients..." })
          : f.jsxs(f.Fragment, {
              children: [
                f.jsxs("section", {
                  className: "grid gap-4 md:grid-cols-3",
                  children: [
                    f.jsxs("article", {
                      className: "panel-card p-5",
                      children: [
                        f.jsx("p", {
                          className: "text-sm font-medium text-slate-500",
                          children: "Assigned Patients",
                        }),
                        f.jsx("p", {
                          className:
                            "mt-3 text-3xl font-semibold text-slate-900",
                          children: i.totalPatients,
                        }),
                      ],
                    }),
                    f.jsxs("article", {
                      className: "panel-card p-5",
                      children: [
                        f.jsx("p", {
                          className: "text-sm font-medium text-slate-500",
                          children: "Goals Met",
                        }),
                        f.jsx("p", {
                          className:
                            "mt-3 text-3xl font-semibold text-green-600",
                          children: i.goalMetCount,
                        }),
                      ],
                    }),
                    f.jsxs("article", {
                      className: "panel-card p-5",
                      children: [
                        f.jsx("p", {
                          className: "text-sm font-medium text-slate-500",
                          children: "Attention Needed",
                        }),
                        f.jsx("p", {
                          className:
                            "mt-3 text-3xl font-semibold text-amber-600",
                          children: i.attentionNeeded,
                        }),
                      ],
                    }),
                  ],
                }),
                f.jsxs("section", {
                  className: "panel-card p-6",
                  children: [
                    f.jsxs("div", {
                      className: "mb-5 flex items-center justify-between gap-3",
                      children: [
                        f.jsx("h2", {
                          className: "panel-heading",
                          children: "Patient Compliance Snapshot",
                        }),
                        f.jsx("button", {
                          type: "button",
                          onClick: s,
                          className: "button-secondary",
                          children: "Refresh",
                        }),
                      ],
                    }),
                    e.length === 0
                      ? f.jsx(Kc, {
                          title: "No patients assigned yet",
                          description:
                            "Assigned patient cards will appear here once the backend returns provider data.",
                        })
                      : f.jsx("div", {
                          className: "grid gap-4 xl:grid-cols-2",
                          children: e.map((c) => {
                            const r =
                              c.complianceStatus === "Goal Met"
                                ? "bg-green-100 text-green-700"
                                : c.complianceStatus === "Needs Attention"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-blue-100 text-blue-700";
                            return f.jsxs(
                              "article",
                              {
                                className:
                                  "rounded-3xl border border-slate-200 p-5",
                                children: [
                                  f.jsxs("div", {
                                    className:
                                      "flex items-start justify-between gap-4",
                                    children: [
                                      f.jsxs("div", {
                                        children: [
                                          f.jsx("h3", {
                                            className:
                                              "text-lg font-semibold text-slate-900",
                                            children: c.name,
                                          }),
                                          f.jsx("p", {
                                            className:
                                              "mt-1 text-sm text-slate-500",
                                            children:
                                              "Daily wellness metrics and preventive adherence",
                                          }),
                                        ],
                                      }),
                                      f.jsx("span", {
                                        className: `rounded-full px-3 py-1 text-xs font-semibold ${r}`,
                                        children: c.complianceStatus,
                                      }),
                                    ],
                                  }),
                                  f.jsxs("div", {
                                    className: "mt-5 grid gap-3 sm:grid-cols-2",
                                    children: [
                                      f.jsxs("div", {
                                        className:
                                          "rounded-2xl bg-slate-50 p-4",
                                        children: [
                                          f.jsx("p", {
                                            className: "text-sm text-slate-500",
                                            children: "Steps",
                                          }),
                                          f.jsx("p", {
                                            className:
                                              "mt-1 text-xl font-semibold text-slate-900",
                                            children: c.steps,
                                          }),
                                        ],
                                      }),
                                      f.jsxs("div", {
                                        className:
                                          "rounded-2xl bg-slate-50 p-4",
                                        children: [
                                          f.jsx("p", {
                                            className: "text-sm text-slate-500",
                                            children: "Sleep",
                                          }),
                                          f.jsxs("p", {
                                            className:
                                              "mt-1 text-xl font-semibold text-slate-900",
                                            children: [c.sleep, " hours"],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  f.jsx("div", {
                                    className:
                                      "mt-5 rounded-2xl bg-blue-50 px-4 py-3",
                                    children: f.jsxs("p", {
                                      className:
                                        "text-sm font-medium text-blue-700",
                                      children: [
                                        "Preventive care status: ",
                                        c.reminderStatus,
                                      ],
                                    }),
                                  }),
                                ],
                              },
                              c.id,
                            );
                          }),
                        }),
                  ],
                }),
              ],
            }),
      ],
    })
  );
}
function _1() {
  const { currentUser: e } = zt(),
    [t, l] = E.useState({
      name: "",
      allergies: "",
      medications: "",
      healthNotes: "",
    }),
    [a, n] = E.useState({}),
    [u, i] = E.useState(""),
    [s, c] = E.useState(""),
    [r, o] = E.useState(!0),
    [d, p] = E.useState(!1);
  async function g() {
    try {
      (o(!0), i(""), I("Profile fetch started", e == null ? void 0 : e.email));
      const m = await y1(e.email);
      l(m);
    } catch (m) {
      (re("Profile fetch failed", m),
        i(m.message || "Something went wrong. Please try again."));
    } finally {
      o(!1);
    }
  }
  E.useEffect(() => {
    g();
  }, []);
  function y(m) {
    const { name: h, value: v } = m.target;
    (l((S) => ({ ...S, [h]: v })), n((S) => ({ ...S, [h]: "" })), c(""), i(""));
  }
  function b() {
    const m = {};
    return (
      t.name.trim() || (m.name = "Name is required."),
      n(m),
      Object.keys(m).length === 0
    );
  }
  async function x(m) {
    if (
      (m.preventDefault(),
      I("Profile form submission started", e == null ? void 0 : e.email),
      console.log("Submitting profile form..."),
      !!b())
    )
      try {
        (p(!0), i(""));
        const h = await g1(e.email, t);
        (l(h), c("Profile updated successfully."));
      } catch (h) {
        (re("Profile update failed", h),
          i(h.message || "Something went wrong. Please try again."));
      } finally {
        p(!1);
      }
  }
  return f.jsx(Ii, {
    title: "Personal health profile",
    children: r
      ? f.jsx(su, { label: "Loading your profile..." })
      : f.jsxs("section", {
          className: "panel-card p-6 lg:p-8",
          children: [
            f.jsx("h1", {
              className: "text-3xl font-semibold text-slate-900",
              children: "Profile",
            }),
            f.jsx("p", {
              className: "mt-3 max-w-2xl text-sm leading-7 text-slate-600",
              children:
                "Keep care-relevant details current so the future backend can sync your account across dashboards, reminders, and provider views.",
            }),
            f.jsxs("div", {
              className: "mt-6 space-y-4",
              children: [
                f.jsx(ka, { title: "Profile Error", message: u }),
                s
                  ? f.jsx("div", {
                      className:
                        "rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700",
                      children: s,
                    })
                  : null,
              ],
            }),
            f.jsxs("form", {
              onSubmit: x,
              className: "mt-8 grid gap-5",
              children: [
                f.jsxs("div", {
                  children: [
                    f.jsx("label", {
                      htmlFor: "name",
                      className:
                        "mb-2 block text-sm font-medium text-slate-700",
                      children: "Name",
                    }),
                    f.jsx("input", {
                      id: "name",
                      name: "name",
                      value: t.name,
                      onChange: y,
                      className: "form-input",
                    }),
                    a.name
                      ? f.jsx("p", {
                          className: "mt-2 text-sm text-rose-600",
                          children: a.name,
                        })
                      : null,
                  ],
                }),
                f.jsxs("div", {
                  children: [
                    f.jsx("label", {
                      htmlFor: "allergies",
                      className:
                        "mb-2 block text-sm font-medium text-slate-700",
                      children: "Allergies",
                    }),
                    f.jsx("input", {
                      id: "allergies",
                      name: "allergies",
                      value: t.allergies,
                      onChange: y,
                      className: "form-input",
                      placeholder: "List known allergies",
                    }),
                  ],
                }),
                f.jsxs("div", {
                  children: [
                    f.jsx("label", {
                      htmlFor: "medications",
                      className:
                        "mb-2 block text-sm font-medium text-slate-700",
                      children: "Medications",
                    }),
                    f.jsx("input", {
                      id: "medications",
                      name: "medications",
                      value: t.medications,
                      onChange: y,
                      className: "form-input",
                      placeholder: "List active medications",
                    }),
                  ],
                }),
                f.jsxs("div", {
                  children: [
                    f.jsx("label", {
                      htmlFor: "healthNotes",
                      className:
                        "mb-2 block text-sm font-medium text-slate-700",
                      children: "Health Notes",
                    }),
                    f.jsx("textarea", {
                      id: "healthNotes",
                      name: "healthNotes",
                      rows: "5",
                      value: t.healthNotes,
                      onChange: y,
                      className: "form-input resize-none",
                      placeholder:
                        "Capture preventive goals, symptoms, or care notes",
                    }),
                  ],
                }),
                f.jsx("button", {
                  type: "submit",
                  disabled: d,
                  className: "button-primary w-full sm:w-fit",
                  children: d ? "Saving changes..." : "Save Profile",
                }),
              ],
            }),
          ],
        }),
  });
}
function z1() {
  const { currentUser: e } = zt(),
    [t, l] = E.useState({ steps: "", sleep: "", water: "" }),
    [a, n] = E.useState([]),
    [u, i] = E.useState({}),
    [s, c] = E.useState(""),
    [r, o] = E.useState(""),
    [d, p] = E.useState(!0),
    [g, y] = E.useState(!1),
    b = a[a.length - 1];
  async function x() {
    try {
      (p(!0),
        c(""),
        I("Goal history fetch started", e == null ? void 0 : e.email));
      const S = await h1(e.email);
      n(S);
    } catch (S) {
      (re("Goal history fetch failed", S),
        c(S.message || "Something went wrong. Please try again."));
    } finally {
      p(!1);
    }
  }
  E.useEffect(() => {
    x();
  }, []);
  function m(S) {
    const { name: A, value: j } = S.target;
    (l((R) => ({ ...R, [A]: j })), i((R) => ({ ...R, [A]: "" })), o(""), c(""));
  }
  function h() {
    const S = {};
    return (
      (!t.steps || Number(t.steps) <= 0) &&
        (S.steps = "Enter a valid step count."),
      (!t.sleep || Number(t.sleep) <= 0) &&
        (S.sleep = "Enter a valid sleep duration."),
      (!t.water || Number(t.water) <= 0) &&
        (S.water = "Enter a valid water intake value."),
      i(S),
      Object.keys(S).length === 0
    );
  }
  async function v(S) {
    if (
      (S.preventDefault(),
      I("Goal tracker form submission started", t),
      console.log("Submitting goal tracker form..."),
      !!h())
    )
      try {
        (y(!0), c(""));
        const A = await p1(e.email, t);
        (n((j) => [...j, A]),
          l({ steps: "", sleep: "", water: "" }),
          o("Wellness progress saved successfully."));
      } catch (A) {
        (re("Goal tracker submission failed", A),
          c(A.message || "Something went wrong. Please try again."));
      } finally {
        y(!1);
      }
  }
  return f.jsxs(Ii, {
    title: "Track daily wellness goals",
    children: [
      f.jsxs("section", {
        className: "panel-card p-6 lg:p-8",
        children: [
          f.jsx("h1", {
            className: "text-3xl font-semibold text-slate-900",
            children: "Goal Tracker",
          }),
          f.jsxs("p", {
            className: "mt-3 max-w-3xl text-sm leading-7 text-slate-600",
            children: [
              "Log daily progress for steps, sleep, and hydration. These entries are currently stored locally and will later sync to the Node.js API at ",
              f.jsx("code", { children: "/api/goals" }),
              ".",
            ],
          }),
        ],
      }),
      d
        ? f.jsx(su, { label: "Loading your goal history..." })
        : f.jsxs(f.Fragment, {
            children: [
              f.jsxs("section", {
                className: "grid gap-6 xl:grid-cols-[0.95fr_1.05fr]",
                children: [
                  f.jsxs("article", {
                    className: "panel-card p-6",
                    children: [
                      f.jsx("h2", {
                        className: "panel-heading",
                        children: "Log Today's Progress",
                      }),
                      f.jsx(ka, { title: "Goal Tracker Error", message: s }),
                      r
                        ? f.jsx("div", {
                            className:
                              "mt-4 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700",
                            children: r,
                          })
                        : null,
                      f.jsxs("form", {
                        onSubmit: v,
                        className: "mt-6 grid gap-4",
                        children: [
                          f.jsxs("div", {
                            children: [
                              f.jsx("label", {
                                htmlFor: "steps",
                                className:
                                  "mb-2 block text-sm font-medium text-slate-700",
                                children: "Steps",
                              }),
                              f.jsx("input", {
                                id: "steps",
                                name: "steps",
                                type: "number",
                                value: t.steps,
                                onChange: m,
                                className: "form-input",
                                placeholder: "e.g. 8500",
                              }),
                              u.steps
                                ? f.jsx("p", {
                                    className: "mt-2 text-sm text-rose-600",
                                    children: u.steps,
                                  })
                                : null,
                            ],
                          }),
                          f.jsxs("div", {
                            children: [
                              f.jsx("label", {
                                htmlFor: "sleep",
                                className:
                                  "mb-2 block text-sm font-medium text-slate-700",
                                children: "Sleep (hours)",
                              }),
                              f.jsx("input", {
                                id: "sleep",
                                name: "sleep",
                                type: "number",
                                step: "0.1",
                                value: t.sleep,
                                onChange: m,
                                className: "form-input",
                                placeholder: "e.g. 7.5",
                              }),
                              u.sleep
                                ? f.jsx("p", {
                                    className: "mt-2 text-sm text-rose-600",
                                    children: u.sleep,
                                  })
                                : null,
                            ],
                          }),
                          f.jsxs("div", {
                            children: [
                              f.jsx("label", {
                                htmlFor: "water",
                                className:
                                  "mb-2 block text-sm font-medium text-slate-700",
                                children: "Water Intake (liters)",
                              }),
                              f.jsx("input", {
                                id: "water",
                                name: "water",
                                type: "number",
                                step: "0.1",
                                value: t.water,
                                onChange: m,
                                className: "form-input",
                                placeholder: "e.g. 2.5",
                              }),
                              u.water
                                ? f.jsx("p", {
                                    className: "mt-2 text-sm text-rose-600",
                                    children: u.water,
                                  })
                                : null,
                            ],
                          }),
                          f.jsx("button", {
                            type: "submit",
                            disabled: g,
                            className: "button-primary",
                            children: g
                              ? "Saving progress..."
                              : "Save Progress",
                          }),
                        ],
                      }),
                    ],
                  }),
                  f.jsxs("article", {
                    className: "panel-card p-6",
                    children: [
                      f.jsx("h2", {
                        className: "panel-heading",
                        children: "Latest Snapshot",
                      }),
                      b
                        ? f.jsxs("div", {
                            className: "mt-5 grid gap-4 sm:grid-cols-3",
                            children: [
                              f.jsxs("div", {
                                className: "rounded-2xl bg-slate-50 p-4",
                                children: [
                                  f.jsx("p", {
                                    className: "text-sm text-slate-500",
                                    children: "Steps",
                                  }),
                                  f.jsx("p", {
                                    className:
                                      "mt-2 text-2xl font-semibold text-slate-900",
                                    children: b.steps,
                                  }),
                                ],
                              }),
                              f.jsxs("div", {
                                className: "rounded-2xl bg-slate-50 p-4",
                                children: [
                                  f.jsx("p", {
                                    className: "text-sm text-slate-500",
                                    children: "Sleep",
                                  }),
                                  f.jsxs("p", {
                                    className:
                                      "mt-2 text-2xl font-semibold text-slate-900",
                                    children: [b.sleep, "h"],
                                  }),
                                ],
                              }),
                              f.jsxs("div", {
                                className: "rounded-2xl bg-slate-50 p-4",
                                children: [
                                  f.jsx("p", {
                                    className: "text-sm text-slate-500",
                                    children: "Water",
                                  }),
                                  f.jsxs("p", {
                                    className:
                                      "mt-2 text-2xl font-semibold text-slate-900",
                                    children: [b.water, "L"],
                                  }),
                                ],
                              }),
                            ],
                          })
                        : f.jsx(Kc, {
                            title: "No goals recorded yet",
                            description:
                              "Start by logging today's steps, sleep, and water intake.",
                          }),
                    ],
                  }),
                ],
              }),
              f.jsxs("section", {
                className: "panel-card p-6",
                children: [
                  f.jsxs("div", {
                    className: "mb-5 flex items-center justify-between gap-3",
                    children: [
                      f.jsx("h2", {
                        className: "panel-heading",
                        children: "Goal History",
                      }),
                      f.jsx("button", {
                        type: "button",
                        onClick: x,
                        className: "button-secondary",
                        children: "Refresh",
                      }),
                    ],
                  }),
                  a.length === 0
                    ? f.jsx(Kc, {
                        title: "No goal history yet",
                        description:
                          "Once entries are logged, your historical progress will appear here.",
                      })
                    : f.jsx("div", {
                        className: "overflow-x-auto",
                        children: f.jsxs("table", {
                          className: "min-w-full text-left text-sm",
                          children: [
                            f.jsx("thead", {
                              children: f.jsxs("tr", {
                                className:
                                  "border-b border-slate-200 text-slate-500",
                                children: [
                                  f.jsx("th", {
                                    className: "pb-3 font-medium",
                                    children: "Date",
                                  }),
                                  f.jsx("th", {
                                    className: "pb-3 font-medium",
                                    children: "Steps",
                                  }),
                                  f.jsx("th", {
                                    className: "pb-3 font-medium",
                                    children: "Sleep",
                                  }),
                                  f.jsx("th", {
                                    className: "pb-3 font-medium",
                                    children: "Water",
                                  }),
                                ],
                              }),
                            }),
                            f.jsx("tbody", {
                              children: a
                                .slice()
                                .reverse()
                                .map((S) =>
                                  f.jsxs(
                                    "tr",
                                    {
                                      className:
                                        "border-b border-slate-100 last:border-b-0",
                                      children: [
                                        f.jsx("td", {
                                          className: "py-4 text-slate-700",
                                          children: S.date,
                                        }),
                                        f.jsx("td", {
                                          className: "py-4 text-slate-700",
                                          children: S.steps,
                                        }),
                                        f.jsxs("td", {
                                          className: "py-4 text-slate-700",
                                          children: [S.sleep, "h"],
                                        }),
                                        f.jsxs("td", {
                                          className: "py-4 text-slate-700",
                                          children: [S.water, "L"],
                                        }),
                                      ],
                                    },
                                    S.id,
                                  ),
                                ),
                            }),
                          ],
                        }),
                      }),
                ],
              }),
            ],
          }),
    ],
  });
}
function C1() {
  const { currentUser: e } = zt();
  return f.jsxs("div", {
    className: "min-h-screen",
    children: [
      f.jsx(Pi, { title: "Public health guidance", isPublic: !e }),
      f.jsxs("main", {
        className: "mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8",
        children: [
          f.jsxs("section", {
            className: "panel-card p-6 lg:p-8",
            children: [
              f.jsx("span", {
                className:
                  "rounded-full bg-green-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-green-700",
                children: "Public Health",
              }),
              f.jsx("h1", {
                className: "mt-5 text-4xl font-semibold text-slate-900",
                children: "Everyday guidance for preventive wellbeing",
              }),
              f.jsx("p", {
                className: "mt-4 max-w-3xl text-sm leading-8 text-slate-600",
                children:
                  "This page is static by design so it can remain public even before authenticated backend content and CMS-driven updates are implemented.",
              }),
            ],
          }),
          f.jsx("section", {
            className: "mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3",
            children: s1.map((t) =>
              f.jsxs(
                "article",
                {
                  className: "panel-card p-6",
                  children: [
                    f.jsx("p", {
                      className:
                        "text-xs font-semibold uppercase tracking-[0.22em] text-blue-600",
                      children: "Health Advisory",
                    }),
                    f.jsx("h2", {
                      className: "mt-4 text-2xl font-semibold text-slate-900",
                      children: t.title,
                    }),
                    f.jsx("p", {
                      className: "mt-4 text-sm leading-7 text-slate-600",
                      children: t.description,
                    }),
                  ],
                },
                t.id,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function Ru({ children: e, allowedRoles: t = [] }) {
  const l = bt(),
    { currentUser: a, role: n, isAuthLoading: u, isAuthenticated: i } = zt();
  return u
    ? f.jsx(su, { label: "Checking your secure session..." })
    : !i || !a
      ? f.jsx(qn, { to: "/login", replace: !0, state: { from: l } })
      : t.length > 0 && !t.includes(n)
        ? f.jsx(qn, {
            to: n === "provider" ? "/provider/dashboard" : "/patient/dashboard",
            replace: !0,
          })
        : e;
}
function D1() {
  const { currentUser: e, role: t } = zt();
  return e
    ? f.jsx(qn, {
        to: t === "provider" ? "/provider/dashboard" : "/patient/dashboard",
        replace: !0,
      })
    : f.jsx(qn, { to: "/login", replace: !0 });
}
function w1() {
  return f.jsxs(kv, {
    children: [
      f.jsx(xt, { path: "/", element: f.jsx(D1, {}) }),
      f.jsx(xt, { path: "/login", element: f.jsx(x1, {}) }),
      f.jsx(xt, { path: "/register", element: f.jsx(E1, {}) }),
      f.jsx(xt, { path: "/health-info", element: f.jsx(C1, {}) }),
      f.jsx(xt, {
        path: "/patient/dashboard",
        element: f.jsx(Ru, {
          allowedRoles: ["patient"],
          children: f.jsx(O1, {}),
        }),
      }),
      f.jsx(xt, {
        path: "/provider/dashboard",
        element: f.jsx(Ru, {
          allowedRoles: ["provider"],
          children: f.jsx(j1, {}),
        }),
      }),
      f.jsx(xt, {
        path: "/goal-tracker",
        element: f.jsx(Ru, {
          allowedRoles: ["patient"],
          children: f.jsx(z1, {}),
        }),
      }),
      f.jsx(xt, {
        path: "/profile",
        element: f.jsx(Ru, {
          allowedRoles: ["patient", "provider"],
          children: f.jsx(_1, {}),
        }),
      }),
      f.jsx(xt, { path: "*", element: f.jsx(qn, { to: "/", replace: !0 }) }),
    ],
  });
}
Wg.createRoot(document.getElementById("root")).render(
  f.jsx(gy.StrictMode, {
    children: f.jsx(vb, { children: f.jsx(b1, { children: f.jsx(w1, {}) }) }),
  }),
);

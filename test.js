var ip = e => {
    throw TypeError(e)
}
;
var Eu = (e, t, n) => t.has(e) || ip("Cannot " + n);
var A = (e, t, n) => (Eu(e, t, "read from private field"),
n ? n.call(e) : t.get(e))
  , ae = (e, t, n) => t.has(e) ? ip("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n)
  , J = (e, t, n, r) => (Eu(e, t, "write to private field"),
r ? r.call(e, n) : t.set(e, n),
n)
  , He = (e, t, n) => (Eu(e, t, "access private method"),
n);
var ra = (e, t, n, r) => ({
    set _(s) {
        J(e, t, s, n)
    },
    get _() {
        return A(e, t, r)
    }
});
function Hb(e, t) {
    for (var n = 0; n < t.length; n++) {
        const r = t[n];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const s in r)
                if (s !== "default" && !(s in e)) {
                    const i = Object.getOwnPropertyDescriptor(r, s);
                    i && Object.defineProperty(e, s, i.get ? i : {
                        enumerable: !0,
                        get: () => r[s]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const s of document.querySelectorAll('link[rel="modulepreload"]'))
        r(s);
    new MutationObserver(s => {
        for (const i of s)
            if (i.type === "childList")
                for (const o of i.addedNodes)
                    o.tagName === "LINK" && o.rel === "modulepreload" && r(o)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function n(s) {
        const i = {};
        return s.integrity && (i.integrity = s.integrity),
        s.referrerPolicy && (i.referrerPolicy = s.referrerPolicy),
        s.crossOrigin === "use-credentials" ? i.credentials = "include" : s.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin",
        i
    }
    function r(s) {
        if (s.ep)
            return;
        s.ep = !0;
        const i = n(s);
        fetch(s.href, i)
    }
}
)();
function $y(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var By = {
    exports: {}
}
  , Wl = {}
  , Uy = {
    exports: {}
}
  , re = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $o = Symbol.for("react.element")
  , Kb = Symbol.for("react.portal")
  , Gb = Symbol.for("react.fragment")
  , Zb = Symbol.for("react.strict_mode")
  , Qb = Symbol.for("react.profiler")
  , Yb = Symbol.for("react.provider")
  , Xb = Symbol.for("react.context")
  , qb = Symbol.for("react.forward_ref")
  , Jb = Symbol.for("react.suspense")
  , eS = Symbol.for("react.memo")
  , tS = Symbol.for("react.lazy")
  , op = Symbol.iterator;
function nS(e) {
    return e === null || typeof e != "object" ? null : (e = op && e[op] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var Wy = {
    isMounted: function() {
        return !1
    },
    enqueueForceUpdate: function() {},
    enqueueReplaceState: function() {},
    enqueueSetState: function() {}
}
  , Hy = Object.assign
  , Ky = {};
function mi(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = Ky,
    this.updater = n || Wy
}
mi.prototype.isReactComponent = {};
mi.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
}
;
mi.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
;
function Gy() {}
Gy.prototype = mi.prototype;
function uf(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = Ky,
    this.updater = n || Wy
}
var cf = uf.prototype = new Gy;
cf.constructor = uf;
Hy(cf, mi.prototype);
cf.isPureReactComponent = !0;
var ap = Array.isArray
  , Zy = Object.prototype.hasOwnProperty
  , df = {
    current: null
}
  , Qy = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Yy(e, t, n) {
    var r, s = {}, i = null, o = null;
    if (t != null)
        for (r in t.ref !== void 0 && (o = t.ref),
        t.key !== void 0 && (i = "" + t.key),
        t)
            Zy.call(t, r) && !Qy.hasOwnProperty(r) && (s[r] = t[r]);
    var a = arguments.length - 2;
    if (a === 1)
        s.children = n;
    else if (1 < a) {
        for (var l = Array(a), u = 0; u < a; u++)
            l[u] = arguments[u + 2];
        s.children = l
    }
    if (e && e.defaultProps)
        for (r in a = e.defaultProps,
        a)
            s[r] === void 0 && (s[r] = a[r]);
    return {
        $$typeof: $o,
        type: e,
        key: i,
        ref: o,
        props: s,
        _owner: df.current
    }
}
function rS(e, t) {
    return {
        $$typeof: $o,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}
function ff(e) {
    return typeof e == "object" && e !== null && e.$$typeof === $o
}
function sS(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var lp = /\/+/g;
function Pu(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? sS("" + e.key) : t.toString(36)
}
function ja(e, t, n, r, s) {
    var i = typeof e;
    (i === "undefined" || i === "boolean") && (e = null);
    var o = !1;
    if (e === null)
        o = !0;
    else
        switch (i) {
        case "string":
        case "number":
            o = !0;
            break;
        case "object":
            switch (e.$$typeof) {
            case $o:
            case Kb:
                o = !0
            }
        }
    if (o)
        return o = e,
        s = s(o),
        e = r === "" ? "." + Pu(o, 0) : r,
        ap(s) ? (n = "",
        e != null && (n = e.replace(lp, "$&/") + "/"),
        ja(s, t, n, "", function(u) {
            return u
        })) : s != null && (ff(s) && (s = rS(s, n + (!s.key || o && o.key === s.key ? "" : ("" + s.key).replace(lp, "$&/") + "/") + e)),
        t.push(s)),
        1;
    if (o = 0,
    r = r === "" ? "." : r + ":",
    ap(e))
        for (var a = 0; a < e.length; a++) {
            i = e[a];
            var l = r + Pu(i, a);
            o += ja(i, t, n, l, s)
        }
    else if (l = nS(e),
    typeof l == "function")
        for (e = l.call(e),
        a = 0; !(i = e.next()).done; )
            i = i.value,
            l = r + Pu(i, a++),
            o += ja(i, t, n, l, s);
    else if (i === "object")
        throw t = String(e),
        Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return o
}
function sa(e, t, n) {
    if (e == null)
        return e;
    var r = []
      , s = 0;
    return ja(e, r, "", "", function(i) {
        return t.call(n, i, s++)
    }),
    r
}
function iS(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(),
        t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1,
            e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2,
            e._result = n)
        }),
        e._status === -1 && (e._status = 0,
        e._result = t)
    }
    if (e._status === 1)
        return e._result.default;
    throw e._result
}
var rt = {
    current: null
}
  , Ma = {
    transition: null
}
  , oS = {
    ReactCurrentDispatcher: rt,
    ReactCurrentBatchConfig: Ma,
    ReactCurrentOwner: df
};
function Xy() {
    throw Error("act(...) is not supported in production builds of React.")
}
re.Children = {
    map: sa,
    forEach: function(e, t, n) {
        sa(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return sa(e, function() {
            t++
        }),
        t
    },
    toArray: function(e) {
        return sa(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!ff(e))
            throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
re.Component = mi;
re.Fragment = Gb;
re.Profiler = Qb;
re.PureComponent = uf;
re.StrictMode = Zb;
re.Suspense = Jb;
re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = oS;
re.act = Xy;
re.cloneElement = function(e, t, n) {
    if (e == null)
        throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = Hy({}, e.props)
      , s = e.key
      , i = e.ref
      , o = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (i = t.ref,
        o = df.current),
        t.key !== void 0 && (s = "" + t.key),
        e.type && e.type.defaultProps)
            var a = e.type.defaultProps;
        for (l in t)
            Zy.call(t, l) && !Qy.hasOwnProperty(l) && (r[l] = t[l] === void 0 && a !== void 0 ? a[l] : t[l])
    }
    var l = arguments.length - 2;
    if (l === 1)
        r.children = n;
    else if (1 < l) {
        a = Array(l);
        for (var u = 0; u < l; u++)
            a[u] = arguments[u + 2];
        r.children = a
    }
    return {
        $$typeof: $o,
        type: e.type,
        key: s,
        ref: i,
        props: r,
        _owner: o
    }
}
;
re.createContext = function(e) {
    return e = {
        $$typeof: Xb,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    },
    e.Provider = {
        $$typeof: Yb,
        _context: e
    },
    e.Consumer = e
}
;
re.createElement = Yy;
re.createFactory = function(e) {
    var t = Yy.bind(null, e);
    return t.type = e,
    t
}
;
re.createRef = function() {
    return {
        current: null
    }
}
;
re.forwardRef = function(e) {
    return {
        $$typeof: qb,
        render: e
    }
}
;
re.isValidElement = ff;
re.lazy = function(e) {
    return {
        $$typeof: tS,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: iS
    }
}
;
re.memo = function(e, t) {
    return {
        $$typeof: eS,
        type: e,
        compare: t === void 0 ? null : t
    }
}
;
re.startTransition = function(e) {
    var t = Ma.transition;
    Ma.transition = {};
    try {
        e()
    } finally {
        Ma.transition = t
    }
}
;
re.unstable_act = Xy;
re.useCallback = function(e, t) {
    return rt.current.useCallback(e, t)
}
;
re.useContext = function(e) {
    return rt.current.useContext(e)
}
;
re.useDebugValue = function() {}
;
re.useDeferredValue = function(e) {
    return rt.current.useDeferredValue(e)
}
;
re.useEffect = function(e, t) {
    return rt.current.useEffect(e, t)
}
;
re.useId = function() {
    return rt.current.useId()
}
;
re.useImperativeHandle = function(e, t, n) {
    return rt.current.useImperativeHandle(e, t, n)
}
;
re.useInsertionEffect = function(e, t) {
    return rt.current.useInsertionEffect(e, t)
}
;
re.useLayoutEffect = function(e, t) {
    return rt.current.useLayoutEffect(e, t)
}
;
re.useMemo = function(e, t) {
    return rt.current.useMemo(e, t)
}
;
re.useReducer = function(e, t, n) {
    return rt.current.useReducer(e, t, n)
}
;
re.useRef = function(e) {
    return rt.current.useRef(e)
}
;
re.useState = function(e) {
    return rt.current.useState(e)
}
;
re.useSyncExternalStore = function(e, t, n) {
    return rt.current.useSyncExternalStore(e, t, n)
}
;
re.useTransition = function() {
    return rt.current.useTransition()
}
;
re.version = "18.3.1";
Uy.exports = re;
var b = Uy.exports;
const O = $y(b)
  , qy = Hb({
    __proto__: null,
    default: O
}, [b]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var aS = b
  , lS = Symbol.for("react.element")
  , uS = Symbol.for("react.fragment")
  , cS = Object.prototype.hasOwnProperty
  , dS = aS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
  , fS = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Jy(e, t, n) {
    var r, s = {}, i = null, o = null;
    n !== void 0 && (i = "" + n),
    t.key !== void 0 && (i = "" + t.key),
    t.ref !== void 0 && (o = t.ref);
    for (r in t)
        cS.call(t, r) && !fS.hasOwnProperty(r) && (s[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps,
        t)
            s[r] === void 0 && (s[r] = t[r]);
    return {
        $$typeof: lS,
        type: e,
        key: i,
        ref: o,
        props: s,
        _owner: dS.current
    }
}
Wl.Fragment = uS;
Wl.jsx = Jy;
Wl.jsxs = Jy;
By.exports = Wl;
var x = By.exports
  , ev = {
    exports: {}
}
  , wt = {}
  , tv = {
    exports: {}
}
  , nv = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(P, R) {
        var I = P.length;
        P.push(R);
        e: for (; 0 < I; ) {
            var K = I - 1 >>> 1
              , H = P[K];
            if (0 < s(H, R))
                P[K] = R,
                P[I] = H,
                I = K;
            else
                break e
        }
    }
    function n(P) {
        return P.length === 0 ? null : P[0]
    }
    function r(P) {
        if (P.length === 0)
            return null;
        var R = P[0]
          , I = P.pop();
        if (I !== R) {
            P[0] = I;
            e: for (var K = 0, H = P.length, ne = H >>> 1; K < ne; ) {
                var se = 2 * (K + 1) - 1
                  , _e = P[se]
                  , We = se + 1
                  , ue = P[We];
                if (0 > s(_e, I))
                    We < H && 0 > s(ue, _e) ? (P[K] = ue,
                    P[We] = I,
                    K = We) : (P[K] = _e,
                    P[se] = I,
                    K = se);
                else if (We < H && 0 > s(ue, I))
                    P[K] = ue,
                    P[We] = I,
                    K = We;
                else
                    break e
            }
        }
        return R
    }
    function s(P, R) {
        var I = P.sortIndex - R.sortIndex;
        return I !== 0 ? I : P.id - R.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var i = performance;
        e.unstable_now = function() {
            return i.now()
        }
    } else {
        var o = Date
          , a = o.now();
        e.unstable_now = function() {
            return o.now() - a
        }
    }
    var l = []
      , u = []
      , c = 1
      , d = null
      , f = 3
      , h = !1
      , v = !1
      , g = !1
      , w = typeof setTimeout == "function" ? setTimeout : null
      , m = typeof clearTimeout == "function" ? clearTimeout : null
      , p = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function y(P) {
        for (var R = n(u); R !== null; ) {
            if (R.callback === null)
                r(u);
            else if (R.startTime <= P)
                r(u),
                R.sortIndex = R.expirationTime,
                t(l, R);
            else
                break;
            R = n(u)
        }
    }
    function S(P) {
        if (g = !1,
        y(P),
        !v)
            if (n(l) !== null)
                v = !0,
                W(C);
            else {
                var R = n(u);
                R !== null && X(S, R.startTime - P)
            }
    }
    function C(P, R) {
        v = !1,
        g && (g = !1,
        m(E),
        E = -1),
        h = !0;
        var I = f;
        try {
            for (y(R),
            d = n(l); d !== null && (!(d.expirationTime > R) || P && !V()); ) {
                var K = d.callback;
                if (typeof K == "function") {
                    d.callback = null,
                    f = d.priorityLevel;
                    var H = K(d.expirationTime <= R);
                    R = e.unstable_now(),
                    typeof H == "function" ? d.callback = H : d === n(l) && r(l),
                    y(R)
                } else
                    r(l);
                d = n(l)
            }
            if (d !== null)
                var ne = !0;
            else {
                var se = n(u);
                se !== null && X(S, se.startTime - R),
                ne = !1
            }
            return ne
        } finally {
            d = null,
            f = I,
            h = !1
        }
    }
    var k = !1
      , T = null
      , E = -1
      , N = 5
      , _ = -1;
    function V() {
        return !(e.unstable_now() - _ < N)
    }
    function L() {
        if (T !== null) {
            var P = e.unstable_now();
            _ = P;
            var R = !0;
            try {
                R = T(!0, P)
            } finally {
                R ? G() : (k = !1,
                T = null)
            }
        } else
            k = !1
    }
    var G;
    if (typeof p == "function")
        G = function() {
            p(L)
        }
        ;
    else if (typeof MessageChannel < "u") {
        var D = new MessageChannel
          , Z = D.port2;
        D.port1.onmessage = L,
        G = function() {
            Z.postMessage(null)
        }
    } else
        G = function() {
            w(L, 0)
        }
        ;
    function W(P) {
        T = P,
        k || (k = !0,
        G())
    }
    function X(P, R) {
        E = w(function() {
            P(e.unstable_now())
        }, R)
    }
    e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function(P) {
        P.callback = null
    }
    ,
    e.unstable_continueExecution = function() {
        v || h || (v = !0,
        W(C))
    }
    ,
    e.unstable_forceFrameRate = function(P) {
        0 > P || 125 < P ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : N = 0 < P ? Math.floor(1e3 / P) : 5
    }
    ,
    e.unstable_getCurrentPriorityLevel = function() {
        return f
    }
    ,
    e.unstable_getFirstCallbackNode = function() {
        return n(l)
    }
    ,
    e.unstable_next = function(P) {
        switch (f) {
        case 1:
        case 2:
        case 3:
            var R = 3;
            break;
        default:
            R = f
        }
        var I = f;
        f = R;
        try {
            return P()
        } finally {
            f = I
        }
    }
    ,
    e.unstable_pauseExecution = function() {}
    ,
    e.unstable_requestPaint = function() {}
    ,
    e.unstable_runWithPriority = function(P, R) {
        switch (P) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            P = 3
        }
        var I = f;
        f = P;
        try {
            return R()
        } finally {
            f = I
        }
    }
    ,
    e.unstable_scheduleCallback = function(P, R, I) {
        var K = e.unstable_now();
        switch (typeof I == "object" && I !== null ? (I = I.delay,
        I = typeof I == "number" && 0 < I ? K + I : K) : I = K,
        P) {
        case 1:
            var H = -1;
            break;
        case 2:
            H = 250;
            break;
        case 5:
            H = 1073741823;
            break;
        case 4:
            H = 1e4;
            break;
        default:
            H = 5e3
        }
        return H = I + H,
        P = {
            id: c++,
            callback: R,
            priorityLevel: P,
            startTime: I,
            expirationTime: H,
            sortIndex: -1
        },
        I > K ? (P.sortIndex = I,
        t(u, P),
        n(l) === null && P === n(u) && (g ? (m(E),
        E = -1) : g = !0,
        X(S, I - K))) : (P.sortIndex = H,
        t(l, P),
        v || h || (v = !0,
        W(C))),
        P
    }
    ,
    e.unstable_shouldYield = V,
    e.unstable_wrapCallback = function(P) {
        var R = f;
        return function() {
            var I = f;
            f = R;
            try {
                return P.apply(this, arguments)
            } finally {
                f = I
            }
        }
    }
}
)(nv);
tv.exports = nv;
var hS = tv.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var pS = b
  , vt = hS;
function j(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var rv = new Set
  , lo = {};
function os(e, t) {
    Js(e, t),
    Js(e + "Capture", t)
}
function Js(e, t) {
    for (lo[e] = t,
    e = 0; e < t.length; e++)
        rv.add(t[e])
}
var Tn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
  , kc = Object.prototype.hasOwnProperty
  , mS = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
  , up = {}
  , cp = {};
function gS(e) {
    return kc.call(cp, e) ? !0 : kc.call(up, e) ? !1 : mS.test(e) ? cp[e] = !0 : (up[e] = !0,
    !1)
}
function yS(e, t, n, r) {
    if (n !== null && n.type === 0)
        return !1;
    switch (typeof t) {
    case "function":
    case "symbol":
        return !0;
    case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
        e !== "data-" && e !== "aria-");
    default:
        return !1
    }
}
function vS(e, t, n, r) {
    if (t === null || typeof t > "u" || yS(e, t, n, r))
        return !0;
    if (r)
        return !1;
    if (n !== null)
        switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
        }
    return !1
}
function st(e, t, n, r, s, i, o) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4,
    this.attributeName = r,
    this.attributeNamespace = s,
    this.mustUseProperty = n,
    this.propertyName = e,
    this.type = t,
    this.sanitizeURL = i,
    this.removeEmptyString = o
}
var Ue = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    Ue[e] = new st(e,0,!1,e,null,!1,!1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    Ue[t] = new st(t,1,!1,e[1],null,!1,!1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    Ue[e] = new st(e,2,!1,e.toLowerCase(),null,!1,!1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    Ue[e] = new st(e,2,!1,e,null,!1,!1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    Ue[e] = new st(e,3,!1,e.toLowerCase(),null,!1,!1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    Ue[e] = new st(e,3,!0,e,null,!1,!1)
});
["capture", "download"].forEach(function(e) {
    Ue[e] = new st(e,4,!1,e,null,!1,!1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    Ue[e] = new st(e,6,!1,e,null,!1,!1)
});
["rowSpan", "start"].forEach(function(e) {
    Ue[e] = new st(e,5,!1,e.toLowerCase(),null,!1,!1)
});
var hf = /[\-:]([a-z])/g;
function pf(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(hf, pf);
    Ue[t] = new st(t,1,!1,e,null,!1,!1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(hf, pf);
    Ue[t] = new st(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(hf, pf);
    Ue[t] = new st(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    Ue[e] = new st(e,1,!1,e.toLowerCase(),null,!1,!1)
});
Ue.xlinkHref = new st("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src", "href", "action", "formAction"].forEach(function(e) {
    Ue[e] = new st(e,1,!1,e.toLowerCase(),null,!0,!0)
});
function mf(e, t, n, r) {
    var s = Ue.hasOwnProperty(t) ? Ue[t] : null;
    (s !== null ? s.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (vS(t, n, s, r) && (n = null),
    r || s === null ? gS(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : s.mustUseProperty ? e[s.propertyName] = n === null ? s.type === 3 ? !1 : "" : n : (t = s.attributeName,
    r = s.attributeNamespace,
    n === null ? e.removeAttribute(t) : (s = s.type,
    n = s === 3 || s === 4 && n === !0 ? "" : "" + n,
    r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var jn = pS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
  , ia = Symbol.for("react.element")
  , ws = Symbol.for("react.portal")
  , bs = Symbol.for("react.fragment")
  , gf = Symbol.for("react.strict_mode")
  , Tc = Symbol.for("react.profiler")
  , sv = Symbol.for("react.provider")
  , iv = Symbol.for("react.context")
  , yf = Symbol.for("react.forward_ref")
  , Ec = Symbol.for("react.suspense")
  , Pc = Symbol.for("react.suspense_list")
  , vf = Symbol.for("react.memo")
  , Kn = Symbol.for("react.lazy")
  , ov = Symbol.for("react.offscreen")
  , dp = Symbol.iterator;
function Ni(e) {
    return e === null || typeof e != "object" ? null : (e = dp && e[dp] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var Ce = Object.assign, _u;
function Bi(e) {
    if (_u === void 0)
        try {
            throw Error()
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            _u = t && t[1] || ""
        }
    return `
` + _u + e
}
var Ru = !1;
function Au(e, t) {
    if (!e || Ru)
        return "";
    Ru = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                throw Error()
            }
            ,
            Object.defineProperty(t.prototype, "props", {
                set: function() {
                    throw Error()
                }
            }),
            typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (u) {
                    var r = u
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (u) {
                    r = u
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (u) {
                r = u
            }
            e()
        }
    } catch (u) {
        if (u && r && typeof u.stack == "string") {
            for (var s = u.stack.split(`
`), i = r.stack.split(`
`), o = s.length - 1, a = i.length - 1; 1 <= o && 0 <= a && s[o] !== i[a]; )
                a--;
            for (; 1 <= o && 0 <= a; o--,
            a--)
                if (s[o] !== i[a]) {
                    if (o !== 1 || a !== 1)
                        do
                            if (o--,
                            a--,
                            0 > a || s[o] !== i[a]) {
                                var l = `
` + s[o].replace(" at new ", " at ");
                                return e.displayName && l.includes("<anonymous>") && (l = l.replace("<anonymous>", e.displayName)),
                                l
                            }
                        while (1 <= o && 0 <= a);
                    break
                }
        }
    } finally {
        Ru = !1,
        Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? Bi(e) : ""
}
function xS(e) {
    switch (e.tag) {
    case 5:
        return Bi(e.type);
    case 16:
        return Bi("Lazy");
    case 13:
        return Bi("Suspense");
    case 19:
        return Bi("SuspenseList");
    case 0:
    case 2:
    case 15:
        return e = Au(e.type, !1),
        e;
    case 11:
        return e = Au(e.type.render, !1),
        e;
    case 1:
        return e = Au(e.type, !0),
        e;
    default:
        return ""
    }
}
function _c(e) {
    if (e == null)
        return null;
    if (typeof e == "function")
        return e.displayName || e.name || null;
    if (typeof e == "string")
        return e;
    switch (e) {
    case bs:
        return "Fragment";
    case ws:
        return "Portal";
    case Tc:
        return "Profiler";
    case gf:
        return "StrictMode";
    case Ec:
        return "Suspense";
    case Pc:
        return "SuspenseList"
    }
    if (typeof e == "object")
        switch (e.$$typeof) {
        case iv:
            return (e.displayName || "Context") + ".Consumer";
        case sv:
            return (e._context.displayName || "Context") + ".Provider";
        case yf:
            var t = e.render;
            return e = e.displayName,
            e || (e = t.displayName || t.name || "",
            e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
            e;
        case vf:
            return t = e.displayName || null,
            t !== null ? t : _c(e.type) || "Memo";
        case Kn:
            t = e._payload,
            e = e._init;
            try {
                return _c(e(t))
            } catch {}
        }
    return null
}
function wS(e) {
    var t = e.type;
    switch (e.tag) {
    case 24:
        return "Cache";
    case 9:
        return (t.displayName || "Context") + ".Consumer";
    case 10:
        return (t._context.displayName || "Context") + ".Provider";
    case 18:
        return "DehydratedFragment";
    case 11:
        return e = t.render,
        e = e.displayName || e.name || "",
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
        return "Fragment";
    case 5:
        return t;
    case 4:
        return "Portal";
    case 3:
        return "Root";
    case 6:
        return "Text";
    case 16:
        return _c(t);
    case 8:
        return t === gf ? "StrictMode" : "Mode";
    case 22:
        return "Offscreen";
    case 12:
        return "Profiler";
    case 21:
        return "Scope";
    case 13:
        return "Suspense";
    case 19:
        return "SuspenseList";
    case 25:
        return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
        if (typeof t == "function")
            return t.displayName || t.name || null;
        if (typeof t == "string")
            return t
    }
    return null
}
function yr(e) {
    switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
        return e;
    case "object":
        return e;
    default:
        return ""
    }
}
function av(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function bS(e) {
    var t = av(e) ? "checked" : "value"
      , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
      , r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var s = n.get
          , i = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return s.call(this)
            },
            set: function(o) {
                r = "" + o,
                i.call(this, o)
            }
        }),
        Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }),
        {
            getValue: function() {
                return r
            },
            setValue: function(o) {
                r = "" + o
            },
            stopTracking: function() {
                e._valueTracker = null,
                delete e[t]
            }
        }
    }
}
function oa(e) {
    e._valueTracker || (e._valueTracker = bS(e))
}
function lv(e) {
    if (!e)
        return !1;
    var t = e._valueTracker;
    if (!t)
        return !0;
    var n = t.getValue()
      , r = "";
    return e && (r = av(e) ? e.checked ? "true" : "false" : e.value),
    e = r,
    e !== n ? (t.setValue(e),
    !0) : !1
}
function el(e) {
    if (e = e || (typeof document < "u" ? document : void 0),
    typeof e > "u")
        return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}
function Rc(e, t) {
    var n = t.checked;
    return Ce({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ?? e._wrapperState.initialChecked
    })
}
function fp(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue
      , r = t.checked != null ? t.checked : t.defaultChecked;
    n = yr(t.value != null ? t.value : n),
    e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}
function uv(e, t) {
    t = t.checked,
    t != null && mf(e, "checked", t, !1)
}
function Ac(e, t) {
    uv(e, t);
    var n = yr(t.value)
      , r = t.type;
    if (n != null)
        r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? Nc(e, t.type, n) : t.hasOwnProperty("defaultValue") && Nc(e, t.type, yr(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function hp(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
            return;
        t = "" + e._wrapperState.initialValue,
        n || t === e.value || (e.value = t),
        e.defaultValue = t
    }
    n = e.name,
    n !== "" && (e.name = ""),
    e.defaultChecked = !!e._wrapperState.initialChecked,
    n !== "" && (e.name = n)
}
function Nc(e, t, n) {
    (t !== "number" || el(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var Ui = Array.isArray;
function Is(e, t, n, r) {
    if (e = e.options,
    t) {
        t = {};
        for (var s = 0; s < n.length; s++)
            t["$" + n[s]] = !0;
        for (n = 0; n < e.length; n++)
            s = t.hasOwnProperty("$" + e[n].value),
            e[n].selected !== s && (e[n].selected = s),
            s && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + yr(n),
        t = null,
        s = 0; s < e.length; s++) {
            if (e[s].value === n) {
                e[s].selected = !0,
                r && (e[s].defaultSelected = !0);
                return
            }
            t !== null || e[s].disabled || (t = e[s])
        }
        t !== null && (t.selected = !0)
    }
}
function jc(e, t) {
    if (t.dangerouslySetInnerHTML != null)
        throw Error(j(91));
    return Ce({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}
function pp(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children,
        t = t.defaultValue,
        n != null) {
            if (t != null)
                throw Error(j(92));
            if (Ui(n)) {
                if (1 < n.length)
                    throw Error(j(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""),
        n = t
    }
    e._wrapperState = {
        initialValue: yr(n)
    }
}
function cv(e, t) {
    var n = yr(t.value)
      , r = yr(t.defaultValue);
    n != null && (n = "" + n,
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r)
}
function mp(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function dv(e) {
    switch (e) {
    case "svg":
        return "http://www.w3.org/2000/svg";
    case "math":
        return "http://www.w3.org/1998/Math/MathML";
    default:
        return "http://www.w3.org/1999/xhtml"
    }
}
function Mc(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? dv(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var aa, fv = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, s) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, s)
        })
    }
    : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML"in e)
        e.innerHTML = t;
    else {
        for (aa = aa || document.createElement("div"),
        aa.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
        t = aa.firstChild; e.firstChild; )
            e.removeChild(e.firstChild);
        for (; t.firstChild; )
            e.appendChild(t.firstChild)
    }
});
function uo(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var Zi = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
}
  , SS = ["Webkit", "ms", "Moz", "O"];
Object.keys(Zi).forEach(function(e) {
    SS.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1),
        Zi[t] = Zi[e]
    })
});
function hv(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Zi.hasOwnProperty(e) && Zi[e] ? ("" + t).trim() : t + "px"
}
function pv(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0
              , s = hv(n, t[n], r);
            n === "float" && (n = "cssFloat"),
            r ? e.setProperty(n, s) : e[n] = s
        }
}
var CS = Ce({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});
function Oc(e, t) {
    if (t) {
        if (CS[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
            throw Error(j(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null)
                throw Error(j(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html"in t.dangerouslySetInnerHTML))
                throw Error(j(61))
        }
        if (t.style != null && typeof t.style != "object")
            throw Error(j(62))
    }
}
function Dc(e, t) {
    if (e.indexOf("-") === -1)
        return typeof t.is == "string";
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
        return !0
    }
}
var Lc = null;
function xf(e) {
    return e = e.target || e.srcElement || window,
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
}
var Ic = null
  , Vs = null
  , Fs = null;
function gp(e) {
    if (e = Wo(e)) {
        if (typeof Ic != "function")
            throw Error(j(280));
        var t = e.stateNode;
        t && (t = Ql(t),
        Ic(e.stateNode, e.type, t))
    }
}
function mv(e) {
    Vs ? Fs ? Fs.push(e) : Fs = [e] : Vs = e
}
function gv() {
    if (Vs) {
        var e = Vs
          , t = Fs;
        if (Fs = Vs = null,
        gp(e),
        t)
            for (e = 0; e < t.length; e++)
                gp(t[e])
    }
}
function yv(e, t) {
    return e(t)
}
function vv() {}
var Nu = !1;
function xv(e, t, n) {
    if (Nu)
        return e(t, n);
    Nu = !0;
    try {
        return yv(e, t, n)
    } finally {
        Nu = !1,
        (Vs !== null || Fs !== null) && (vv(),
        gv())
    }
}
function co(e, t) {
    var n = e.stateNode;
    if (n === null)
        return null;
    var r = Ql(n);
    if (r === null)
        return null;
    n = r[t];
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
        (r = !r.disabled) || (e = e.type,
        r = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
        e = !r;
        break e;
    default:
        e = !1
    }
    if (e)
        return null;
    if (n && typeof n != "function")
        throw Error(j(231, t, typeof n));
    return n
}
var Vc = !1;
if (Tn)
    try {
        var ji = {};
        Object.defineProperty(ji, "passive", {
            get: function() {
                Vc = !0
            }
        }),
        window.addEventListener("test", ji, ji),
        window.removeEventListener("test", ji, ji)
    } catch {
        Vc = !1
    }
function kS(e, t, n, r, s, i, o, a, l) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, u)
    } catch (c) {
        this.onError(c)
    }
}
var Qi = !1
  , tl = null
  , nl = !1
  , Fc = null
  , TS = {
    onError: function(e) {
        Qi = !0,
        tl = e
    }
};
function ES(e, t, n, r, s, i, o, a, l) {
    Qi = !1,
    tl = null,
    kS.apply(TS, arguments)
}
function PS(e, t, n, r, s, i, o, a, l) {
    if (ES.apply(this, arguments),
    Qi) {
        if (Qi) {
            var u = tl;
            Qi = !1,
            tl = null
        } else
            throw Error(j(198));
        nl || (nl = !0,
        Fc = u)
    }
}
function as(e) {
    var t = e
      , n = e;
    if (e.alternate)
        for (; t.return; )
            t = t.return;
    else {
        e = t;
        do
            t = e,
            t.flags & 4098 && (n = t.return),
            e = t.return;
        while (e)
    }
    return t.tag === 3 ? n : null
}
function wv(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate,
        e !== null && (t = e.memoizedState)),
        t !== null)
            return t.dehydrated
    }
    return null
}
function yp(e) {
    if (as(e) !== e)
        throw Error(j(188))
}
function _S(e) {
    var t = e.alternate;
    if (!t) {
        if (t = as(e),
        t === null)
            throw Error(j(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t; ; ) {
        var s = n.return;
        if (s === null)
            break;
        var i = s.alternate;
        if (i === null) {
            if (r = s.return,
            r !== null) {
                n = r;
                continue
            }
            break
        }
        if (s.child === i.child) {
            for (i = s.child; i; ) {
                if (i === n)
                    return yp(s),
                    e;
                if (i === r)
                    return yp(s),
                    t;
                i = i.sibling
            }
            throw Error(j(188))
        }
        if (n.return !== r.return)
            n = s,
            r = i;
        else {
            for (var o = !1, a = s.child; a; ) {
                if (a === n) {
                    o = !0,
                    n = s,
                    r = i;
                    break
                }
                if (a === r) {
                    o = !0,
                    r = s,
                    n = i;
                    break
                }
                a = a.sibling
            }
            if (!o) {
                for (a = i.child; a; ) {
                    if (a === n) {
                        o = !0,
                        n = i,
                        r = s;
                        break
                    }
                    if (a === r) {
                        o = !0,
                        r = i,
                        n = s;
                        break
                    }
                    a = a.sibling
                }
                if (!o)
                    throw Error(j(189))
            }
        }
        if (n.alternate !== r)
            throw Error(j(190))
    }
    if (n.tag !== 3)
        throw Error(j(188));
    return n.stateNode.current === n ? e : t
}
function bv(e) {
    return e = _S(e),
    e !== null ? Sv(e) : null
}
function Sv(e) {
    if (e.tag === 5 || e.tag === 6)
        return e;
    for (e = e.child; e !== null; ) {
        var t = Sv(e);
        if (t !== null)
            return t;
        e = e.sibling
    }
    return null
}
var Cv = vt.unstable_scheduleCallback
  , vp = vt.unstable_cancelCallback
  , RS = vt.unstable_shouldYield
  , AS = vt.unstable_requestPaint
  , Pe = vt.unstable_now
  , NS = vt.unstable_getCurrentPriorityLevel
  , wf = vt.unstable_ImmediatePriority
  , kv = vt.unstable_UserBlockingPriority
  , rl = vt.unstable_NormalPriority
  , jS = vt.unstable_LowPriority
  , Tv = vt.unstable_IdlePriority
  , Hl = null
  , un = null;
function MS(e) {
    if (un && typeof un.onCommitFiberRoot == "function")
        try {
            un.onCommitFiberRoot(Hl, e, void 0, (e.current.flags & 128) === 128)
        } catch {}
}
var Kt = Math.clz32 ? Math.clz32 : LS
  , OS = Math.log
  , DS = Math.LN2;
function LS(e) {
    return e >>>= 0,
    e === 0 ? 32 : 31 - (OS(e) / DS | 0) | 0
}
var la = 64
  , ua = 4194304;
function Wi(e) {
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
        return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return e & 130023424;
    case 134217728:
        return 134217728;
    case 268435456:
        return 268435456;
    case 536870912:
        return 536870912;
    case 1073741824:
        return 1073741824;
    default:
        return e
    }
}
function sl(e, t) {
    var n = e.pendingLanes;
    if (n === 0)
        return 0;
    var r = 0
      , s = e.suspendedLanes
      , i = e.pingedLanes
      , o = n & 268435455;
    if (o !== 0) {
        var a = o & ~s;
        a !== 0 ? r = Wi(a) : (i &= o,
        i !== 0 && (r = Wi(i)))
    } else
        o = n & ~s,
        o !== 0 ? r = Wi(o) : i !== 0 && (r = Wi(i));
    if (r === 0)
        return 0;
    if (t !== 0 && t !== r && !(t & s) && (s = r & -r,
    i = t & -t,
    s >= i || s === 16 && (i & 4194240) !== 0))
        return t;
    if (r & 4 && (r |= n & 16),
    t = e.entangledLanes,
    t !== 0)
        for (e = e.entanglements,
        t &= r; 0 < t; )
            n = 31 - Kt(t),
            s = 1 << n,
            r |= e[n],
            t &= ~s;
    return r
}
function IS(e, t) {
    switch (e) {
    case 1:
    case 2:
    case 4:
        return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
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
    case 67108864:
        return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
        return -1;
    default:
        return -1
    }
}
function VS(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, s = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
        var o = 31 - Kt(i)
          , a = 1 << o
          , l = s[o];
        l === -1 ? (!(a & n) || a & r) && (s[o] = IS(a, t)) : l <= t && (e.expiredLanes |= a),
        i &= ~a
    }
}
function zc(e) {
    return e = e.pendingLanes & -1073741825,
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function Ev() {
    var e = la;
    return la <<= 1,
    !(la & 4194240) && (la = 64),
    e
}
function ju(e) {
    for (var t = [], n = 0; 31 > n; n++)
        t.push(e);
    return t
}
function Bo(e, t, n) {
    e.pendingLanes |= t,
    t !== 536870912 && (e.suspendedLanes = 0,
    e.pingedLanes = 0),
    e = e.eventTimes,
    t = 31 - Kt(t),
    e[t] = n
}
function FS(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t,
    e.suspendedLanes = 0,
    e.pingedLanes = 0,
    e.expiredLanes &= t,
    e.mutableReadLanes &= t,
    e.entangledLanes &= t,
    t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
        var s = 31 - Kt(n)
          , i = 1 << s;
        t[s] = 0,
        r[s] = -1,
        e[s] = -1,
        n &= ~i
    }
}
function bf(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
        var r = 31 - Kt(n)
          , s = 1 << r;
        s & t | e[r] & t && (e[r] |= t),
        n &= ~s
    }
}
var ce = 0;
function Pv(e) {
    return e &= -e,
    1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var _v, Sf, Rv, Av, Nv, $c = !1, ca = [], ar = null, lr = null, ur = null, fo = new Map, ho = new Map, Qn = [], zS = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function xp(e, t) {
    switch (e) {
    case "focusin":
    case "focusout":
        ar = null;
        break;
    case "dragenter":
    case "dragleave":
        lr = null;
        break;
    case "mouseover":
    case "mouseout":
        ur = null;
        break;
    case "pointerover":
    case "pointerout":
        fo.delete(t.pointerId);
        break;
    case "gotpointercapture":
    case "lostpointercapture":
        ho.delete(t.pointerId)
    }
}
function Mi(e, t, n, r, s, i) {
    return e === null || e.nativeEvent !== i ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [s]
    },
    t !== null && (t = Wo(t),
    t !== null && Sf(t)),
    e) : (e.eventSystemFlags |= r,
    t = e.targetContainers,
    s !== null && t.indexOf(s) === -1 && t.push(s),
    e)
}
function $S(e, t, n, r, s) {
    switch (t) {
    case "focusin":
        return ar = Mi(ar, e, t, n, r, s),
        !0;
    case "dragenter":
        return lr = Mi(lr, e, t, n, r, s),
        !0;
    case "mouseover":
        return ur = Mi(ur, e, t, n, r, s),
        !0;
    case "pointerover":
        var i = s.pointerId;
        return fo.set(i, Mi(fo.get(i) || null, e, t, n, r, s)),
        !0;
    case "gotpointercapture":
        return i = s.pointerId,
        ho.set(i, Mi(ho.get(i) || null, e, t, n, r, s)),
        !0
    }
    return !1
}
function jv(e) {
    var t = Vr(e.target);
    if (t !== null) {
        var n = as(t);
        if (n !== null) {
            if (t = n.tag,
            t === 13) {
                if (t = wv(n),
                t !== null) {
                    e.blockedOn = t,
                    Nv(e.priority, function() {
                        Rv(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}
function Oa(e) {
    if (e.blockedOn !== null)
        return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
        var n = Bc(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type,n);
            Lc = r,
            n.target.dispatchEvent(r),
            Lc = null
        } else
            return t = Wo(n),
            t !== null && Sf(t),
            e.blockedOn = n,
            !1;
        t.shift()
    }
    return !0
}
function wp(e, t, n) {
    Oa(e) && n.delete(t)
}
function BS() {
    $c = !1,
    ar !== null && Oa(ar) && (ar = null),
    lr !== null && Oa(lr) && (lr = null),
    ur !== null && Oa(ur) && (ur = null),
    fo.forEach(wp),
    ho.forEach(wp)
}
function Oi(e, t) {
    e.blockedOn === t && (e.blockedOn = null,
    $c || ($c = !0,
    vt.unstable_scheduleCallback(vt.unstable_NormalPriority, BS)))
}
function po(e) {
    function t(s) {
        return Oi(s, e)
    }
    if (0 < ca.length) {
        Oi(ca[0], e);
        for (var n = 1; n < ca.length; n++) {
            var r = ca[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (ar !== null && Oi(ar, e),
    lr !== null && Oi(lr, e),
    ur !== null && Oi(ur, e),
    fo.forEach(t),
    ho.forEach(t),
    n = 0; n < Qn.length; n++)
        r = Qn[n],
        r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Qn.length && (n = Qn[0],
    n.blockedOn === null); )
        jv(n),
        n.blockedOn === null && Qn.shift()
}
var zs = jn.ReactCurrentBatchConfig
  , il = !0;
function US(e, t, n, r) {
    var s = ce
      , i = zs.transition;
    zs.transition = null;
    try {
        ce = 1,
        Cf(e, t, n, r)
    } finally {
        ce = s,
        zs.transition = i
    }
}
function WS(e, t, n, r) {
    var s = ce
      , i = zs.transition;
    zs.transition = null;
    try {
        ce = 4,
        Cf(e, t, n, r)
    } finally {
        ce = s,
        zs.transition = i
    }
}
function Cf(e, t, n, r) {
    if (il) {
        var s = Bc(e, t, n, r);
        if (s === null)
            Bu(e, t, r, ol, n),
            xp(e, r);
        else if ($S(s, e, t, n, r))
            r.stopPropagation();
        else if (xp(e, r),
        t & 4 && -1 < zS.indexOf(e)) {
            for (; s !== null; ) {
                var i = Wo(s);
                if (i !== null && _v(i),
                i = Bc(e, t, n, r),
                i === null && Bu(e, t, r, ol, n),
                i === s)
                    break;
                s = i
            }
            s !== null && r.stopPropagation()
        } else
            Bu(e, t, r, null, n)
    }
}
var ol = null;
function Bc(e, t, n, r) {
    if (ol = null,
    e = xf(r),
    e = Vr(e),
    e !== null)
        if (t = as(e),
        t === null)
            e = null;
        else if (n = t.tag,
        n === 13) {
            if (e = wv(t),
            e !== null)
                return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
                return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else
            t !== e && (e = null);
    return ol = e,
    null
}
function Mv(e) {
    switch (e) {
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
        return 1;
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
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
        return 4;
    case "message":
        switch (NS()) {
        case wf:
            return 1;
        case kv:
            return 4;
        case rl:
        case jS:
            return 16;
        case Tv:
            return 536870912;
        default:
            return 16
        }
    default:
        return 16
    }
}
var nr = null
  , kf = null
  , Da = null;
function Ov() {
    if (Da)
        return Da;
    var e, t = kf, n = t.length, r, s = "value"in nr ? nr.value : nr.textContent, i = s.length;
    for (e = 0; e < n && t[e] === s[e]; e++)
        ;
    var o = n - e;
    for (r = 1; r <= o && t[n - r] === s[i - r]; r++)
        ;
    return Da = s.slice(e, 1 < r ? 1 - r : void 0)
}
function La(e) {
    var t = e.keyCode;
    return "charCode"in e ? (e = e.charCode,
    e === 0 && t === 13 && (e = 13)) : e = t,
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
}
function da() {
    return !0
}
function bp() {
    return !1
}
function bt(e) {
    function t(n, r, s, i, o) {
        this._reactName = n,
        this._targetInst = s,
        this.type = r,
        this.nativeEvent = i,
        this.target = o,
        this.currentTarget = null;
        for (var a in e)
            e.hasOwnProperty(a) && (n = e[a],
            this[a] = n ? n(i) : i[a]);
        return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? da : bp,
        this.isPropagationStopped = bp,
        this
    }
    return Ce(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            this.isDefaultPrevented = da)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            this.isPropagationStopped = da)
        },
        persist: function() {},
        isPersistent: da
    }),
    t
}
var gi = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
        return e.timeStamp || Date.now()
    },
    defaultPrevented: 0,
    isTrusted: 0
}, Tf = bt(gi), Uo = Ce({}, gi, {
    view: 0,
    detail: 0
}), HS = bt(Uo), Mu, Ou, Di, Kl = Ce({}, Uo, {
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
    getModifierState: Ef,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
    },
    movementX: function(e) {
        return "movementX"in e ? e.movementX : (e !== Di && (Di && e.type === "mousemove" ? (Mu = e.screenX - Di.screenX,
        Ou = e.screenY - Di.screenY) : Ou = Mu = 0,
        Di = e),
        Mu)
    },
    movementY: function(e) {
        return "movementY"in e ? e.movementY : Ou
    }
}), Sp = bt(Kl), KS = Ce({}, Kl, {
    dataTransfer: 0
}), GS = bt(KS), ZS = Ce({}, Uo, {
    relatedTarget: 0
}), Du = bt(ZS), QS = Ce({}, gi, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
}), YS = bt(QS), XS = Ce({}, gi, {
    clipboardData: function(e) {
        return "clipboardData"in e ? e.clipboardData : window.clipboardData
    }
}), qS = bt(XS), JS = Ce({}, gi, {
    data: 0
}), Cp = bt(JS), eC = {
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
    MozPrintableKey: "Unidentified"
}, tC = {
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
    224: "Meta"
}, nC = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
};
function rC(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = nC[e]) ? !!t[e] : !1
}
function Ef() {
    return rC
}
var sC = Ce({}, Uo, {
    key: function(e) {
        if (e.key) {
            var t = eC[e.key] || e.key;
            if (t !== "Unidentified")
                return t
        }
        return e.type === "keypress" ? (e = La(e),
        e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? tC[e.keyCode] || "Unidentified" : ""
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ef,
    charCode: function(e) {
        return e.type === "keypress" ? La(e) : 0
    },
    keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    },
    which: function(e) {
        return e.type === "keypress" ? La(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    }
})
  , iC = bt(sC)
  , oC = Ce({}, Kl, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
})
  , kp = bt(oC)
  , aC = Ce({}, Uo, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ef
})
  , lC = bt(aC)
  , uC = Ce({}, gi, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
})
  , cC = bt(uC)
  , dC = Ce({}, Kl, {
    deltaX: function(e) {
        return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
    },
    deltaY: function(e) {
        return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
    },
    deltaZ: 0,
    deltaMode: 0
})
  , fC = bt(dC)
  , hC = [9, 13, 27, 32]
  , Pf = Tn && "CompositionEvent"in window
  , Yi = null;
Tn && "documentMode"in document && (Yi = document.documentMode);
var pC = Tn && "TextEvent"in window && !Yi
  , Dv = Tn && (!Pf || Yi && 8 < Yi && 11 >= Yi)
  , Tp = " "
  , Ep = !1;
function Lv(e, t) {
    switch (e) {
    case "keyup":
        return hC.indexOf(t.keyCode) !== -1;
    case "keydown":
        return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
        return !0;
    default:
        return !1
    }
}
function Iv(e) {
    return e = e.detail,
    typeof e == "object" && "data"in e ? e.data : null
}
var Ss = !1;
function mC(e, t) {
    switch (e) {
    case "compositionend":
        return Iv(t);
    case "keypress":
        return t.which !== 32 ? null : (Ep = !0,
        Tp);
    case "textInput":
        return e = t.data,
        e === Tp && Ep ? null : e;
    default:
        return null
    }
}
function gC(e, t) {
    if (Ss)
        return e === "compositionend" || !Pf && Lv(e, t) ? (e = Ov(),
        Da = kf = nr = null,
        Ss = !1,
        e) : null;
    switch (e) {
    case "paste":
        return null;
    case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length)
                return t.char;
            if (t.which)
                return String.fromCharCode(t.which)
        }
        return null;
    case "compositionend":
        return Dv && t.locale !== "ko" ? null : t.data;
    default:
        return null
    }
}
var yC = {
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
    week: !0
};
function Pp(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!yC[e.type] : t === "textarea"
}
function Vv(e, t, n, r) {
    mv(r),
    t = al(t, "onChange"),
    0 < t.length && (n = new Tf("onChange","change",null,n,r),
    e.push({
        event: n,
        listeners: t
    }))
}
var Xi = null
  , mo = null;
function vC(e) {
    Qv(e, 0)
}
function Gl(e) {
    var t = Ts(e);
    if (lv(t))
        return e
}
function xC(e, t) {
    if (e === "change")
        return t
}
var Fv = !1;
if (Tn) {
    var Lu;
    if (Tn) {
        var Iu = "oninput"in document;
        if (!Iu) {
            var _p = document.createElement("div");
            _p.setAttribute("oninput", "return;"),
            Iu = typeof _p.oninput == "function"
        }
        Lu = Iu
    } else
        Lu = !1;
    Fv = Lu && (!document.documentMode || 9 < document.documentMode)
}
function Rp() {
    Xi && (Xi.detachEvent("onpropertychange", zv),
    mo = Xi = null)
}
function zv(e) {
    if (e.propertyName === "value" && Gl(mo)) {
        var t = [];
        Vv(t, mo, e, xf(e)),
        xv(vC, t)
    }
}
function wC(e, t, n) {
    e === "focusin" ? (Rp(),
    Xi = t,
    mo = n,
    Xi.attachEvent("onpropertychange", zv)) : e === "focusout" && Rp()
}
function bC(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Gl(mo)
}
function SC(e, t) {
    if (e === "click")
        return Gl(t)
}
function CC(e, t) {
    if (e === "input" || e === "change")
        return Gl(t)
}
function kC(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var Yt = typeof Object.is == "function" ? Object.is : kC;
function go(e, t) {
    if (Yt(e, t))
        return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
    var n = Object.keys(e)
      , r = Object.keys(t);
    if (n.length !== r.length)
        return !1;
    for (r = 0; r < n.length; r++) {
        var s = n[r];
        if (!kc.call(t, s) || !Yt(e[s], t[s]))
            return !1
    }
    return !0
}
function Ap(e) {
    for (; e && e.firstChild; )
        e = e.firstChild;
    return e
}
function Np(e, t) {
    var n = Ap(e);
    e = 0;
    for (var r; n; ) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length,
            e <= t && r >= t)
                return {
                    node: n,
                    offset: t - e
                };
            e = r
        }
        e: {
            for (; n; ) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = Ap(n)
    }
}
function $v(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? $v(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function Bv() {
    for (var e = window, t = el(); t instanceof e.HTMLIFrameElement; ) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n)
            e = t.contentWindow;
        else
            break;
        t = el(e.document)
    }
    return t
}
function _f(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function TC(e) {
    var t = Bv()
      , n = e.focusedElem
      , r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && $v(n.ownerDocument.documentElement, n)) {
        if (r !== null && _f(n)) {
            if (t = r.start,
            e = r.end,
            e === void 0 && (e = t),
            "selectionStart"in n)
                n.selectionStart = t,
                n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
            e.getSelection) {
                e = e.getSelection();
                var s = n.textContent.length
                  , i = Math.min(r.start, s);
                r = r.end === void 0 ? i : Math.min(r.end, s),
                !e.extend && i > r && (s = r,
                r = i,
                i = s),
                s = Np(n, i);
                var o = Np(n, r);
                s && o && (e.rangeCount !== 1 || e.anchorNode !== s.node || e.anchorOffset !== s.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(),
                t.setStart(s.node, s.offset),
                e.removeAllRanges(),
                i > r ? (e.addRange(t),
                e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset),
                e.addRange(t)))
            }
        }
        for (t = [],
        e = n; e = e.parentNode; )
            e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
        for (typeof n.focus == "function" && n.focus(),
        n = 0; n < t.length; n++)
            e = t[n],
            e.element.scrollLeft = e.left,
            e.element.scrollTop = e.top
    }
}
var EC = Tn && "documentMode"in document && 11 >= document.documentMode
  , Cs = null
  , Uc = null
  , qi = null
  , Wc = !1;
function jp(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Wc || Cs == null || Cs !== el(r) || (r = Cs,
    "selectionStart"in r && _f(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
    r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }),
    qi && go(qi, r) || (qi = r,
    r = al(Uc, "onSelect"),
    0 < r.length && (t = new Tf("onSelect","select",null,t,n),
    e.push({
        event: t,
        listeners: r
    }),
    t.target = Cs)))
}
function fa(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(),
    n["Webkit" + e] = "webkit" + t,
    n["Moz" + e] = "moz" + t,
    n
}
var ks = {
    animationend: fa("Animation", "AnimationEnd"),
    animationiteration: fa("Animation", "AnimationIteration"),
    animationstart: fa("Animation", "AnimationStart"),
    transitionend: fa("Transition", "TransitionEnd")
}
  , Vu = {}
  , Uv = {};
Tn && (Uv = document.createElement("div").style,
"AnimationEvent"in window || (delete ks.animationend.animation,
delete ks.animationiteration.animation,
delete ks.animationstart.animation),
"TransitionEvent"in window || delete ks.transitionend.transition);
function Zl(e) {
    if (Vu[e])
        return Vu[e];
    if (!ks[e])
        return e;
    var t = ks[e], n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in Uv)
            return Vu[e] = t[n];
    return e
}
var Wv = Zl("animationend")
  , Hv = Zl("animationiteration")
  , Kv = Zl("animationstart")
  , Gv = Zl("transitionend")
  , Zv = new Map
  , Mp = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Pr(e, t) {
    Zv.set(e, t),
    os(t, [e])
}
for (var Fu = 0; Fu < Mp.length; Fu++) {
    var zu = Mp[Fu]
      , PC = zu.toLowerCase()
      , _C = zu[0].toUpperCase() + zu.slice(1);
    Pr(PC, "on" + _C)
}
Pr(Wv, "onAnimationEnd");
Pr(Hv, "onAnimationIteration");
Pr(Kv, "onAnimationStart");
Pr("dblclick", "onDoubleClick");
Pr("focusin", "onFocus");
Pr("focusout", "onBlur");
Pr(Gv, "onTransitionEnd");
Js("onMouseEnter", ["mouseout", "mouseover"]);
Js("onMouseLeave", ["mouseout", "mouseover"]);
Js("onPointerEnter", ["pointerout", "pointerover"]);
Js("onPointerLeave", ["pointerout", "pointerover"]);
os("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
os("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
os("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
os("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
os("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
os("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Hi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
  , RC = new Set("cancel close invalid load scroll toggle".split(" ").concat(Hi));
function Op(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n,
    PS(r, t, void 0, e),
    e.currentTarget = null
}
function Qv(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n]
          , s = r.event;
        r = r.listeners;
        e: {
            var i = void 0;
            if (t)
                for (var o = r.length - 1; 0 <= o; o--) {
                    var a = r[o]
                      , l = a.instance
                      , u = a.currentTarget;
                    if (a = a.listener,
                    l !== i && s.isPropagationStopped())
                        break e;
                    Op(s, a, u),
                    i = l
                }
            else
                for (o = 0; o < r.length; o++) {
                    if (a = r[o],
                    l = a.instance,
                    u = a.currentTarget,
                    a = a.listener,
                    l !== i && s.isPropagationStopped())
                        break e;
                    Op(s, a, u),
                    i = l
                }
        }
    }
    if (nl)
        throw e = Fc,
        nl = !1,
        Fc = null,
        e
}
function me(e, t) {
    var n = t[Qc];
    n === void 0 && (n = t[Qc] = new Set);
    var r = e + "__bubble";
    n.has(r) || (Yv(t, e, 2, !1),
    n.add(r))
}
function $u(e, t, n) {
    var r = 0;
    t && (r |= 4),
    Yv(n, e, r, t)
}
var ha = "_reactListening" + Math.random().toString(36).slice(2);
function yo(e) {
    if (!e[ha]) {
        e[ha] = !0,
        rv.forEach(function(n) {
            n !== "selectionchange" && (RC.has(n) || $u(n, !1, e),
            $u(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[ha] || (t[ha] = !0,
        $u("selectionchange", !1, t))
    }
}
function Yv(e, t, n, r) {
    switch (Mv(t)) {
    case 1:
        var s = US;
        break;
    case 4:
        s = WS;
        break;
    default:
        s = Cf
    }
    n = s.bind(null, t, n, e),
    s = void 0,
    !Vc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0),
    r ? s !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: s
    }) : e.addEventListener(t, n, !0) : s !== void 0 ? e.addEventListener(t, n, {
        passive: s
    }) : e.addEventListener(t, n, !1)
}
function Bu(e, t, n, r, s) {
    var i = r;
    if (!(t & 1) && !(t & 2) && r !== null)
        e: for (; ; ) {
            if (r === null)
                return;
            var o = r.tag;
            if (o === 3 || o === 4) {
                var a = r.stateNode.containerInfo;
                if (a === s || a.nodeType === 8 && a.parentNode === s)
                    break;
                if (o === 4)
                    for (o = r.return; o !== null; ) {
                        var l = o.tag;
                        if ((l === 3 || l === 4) && (l = o.stateNode.containerInfo,
                        l === s || l.nodeType === 8 && l.parentNode === s))
                            return;
                        o = o.return
                    }
                for (; a !== null; ) {
                    if (o = Vr(a),
                    o === null)
                        return;
                    if (l = o.tag,
                    l === 5 || l === 6) {
                        r = i = o;
                        continue e
                    }
                    a = a.parentNode
                }
            }
            r = r.return
        }
    xv(function() {
        var u = i
          , c = xf(n)
          , d = [];
        e: {
            var f = Zv.get(e);
            if (f !== void 0) {
                var h = Tf
                  , v = e;
                switch (e) {
                case "keypress":
                    if (La(n) === 0)
                        break e;
                case "keydown":
                case "keyup":
                    h = iC;
                    break;
                case "focusin":
                    v = "focus",
                    h = Du;
                    break;
                case "focusout":
                    v = "blur",
                    h = Du;
                    break;
                case "beforeblur":
                case "afterblur":
                    h = Du;
                    break;
                case "click":
                    if (n.button === 2)
                        break e;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                    h = Sp;
                    break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                    h = GS;
                    break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                    h = lC;
                    break;
                case Wv:
                case Hv:
                case Kv:
                    h = YS;
                    break;
                case Gv:
                    h = cC;
                    break;
                case "scroll":
                    h = HS;
                    break;
                case "wheel":
                    h = fC;
                    break;
                case "copy":
                case "cut":
                case "paste":
                    h = qS;
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                    h = kp
                }
                var g = (t & 4) !== 0
                  , w = !g && e === "scroll"
                  , m = g ? f !== null ? f + "Capture" : null : f;
                g = [];
                for (var p = u, y; p !== null; ) {
                    y = p;
                    var S = y.stateNode;
                    if (y.tag === 5 && S !== null && (y = S,
                    m !== null && (S = co(p, m),
                    S != null && g.push(vo(p, S, y)))),
                    w)
                        break;
                    p = p.return
                }
                0 < g.length && (f = new h(f,v,null,n,c),
                d.push({
                    event: f,
                    listeners: g
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (f = e === "mouseover" || e === "pointerover",
                h = e === "mouseout" || e === "pointerout",
                f && n !== Lc && (v = n.relatedTarget || n.fromElement) && (Vr(v) || v[En]))
                    break e;
                if ((h || f) && (f = c.window === c ? c : (f = c.ownerDocument) ? f.defaultView || f.parentWindow : window,
                h ? (v = n.relatedTarget || n.toElement,
                h = u,
                v = v ? Vr(v) : null,
                v !== null && (w = as(v),
                v !== w || v.tag !== 5 && v.tag !== 6) && (v = null)) : (h = null,
                v = u),
                h !== v)) {
                    if (g = Sp,
                    S = "onMouseLeave",
                    m = "onMouseEnter",
                    p = "mouse",
                    (e === "pointerout" || e === "pointerover") && (g = kp,
                    S = "onPointerLeave",
                    m = "onPointerEnter",
                    p = "pointer"),
                    w = h == null ? f : Ts(h),
                    y = v == null ? f : Ts(v),
                    f = new g(S,p + "leave",h,n,c),
                    f.target = w,
                    f.relatedTarget = y,
                    S = null,
                    Vr(c) === u && (g = new g(m,p + "enter",v,n,c),
                    g.target = y,
                    g.relatedTarget = w,
                    S = g),
                    w = S,
                    h && v)
                        t: {
                            for (g = h,
                            m = v,
                            p = 0,
                            y = g; y; y = ys(y))
                                p++;
                            for (y = 0,
                            S = m; S; S = ys(S))
                                y++;
                            for (; 0 < p - y; )
                                g = ys(g),
                                p--;
                            for (; 0 < y - p; )
                                m = ys(m),
                                y--;
                            for (; p--; ) {
                                if (g === m || m !== null && g === m.alternate)
                                    break t;
                                g = ys(g),
                                m = ys(m)
                            }
                            g = null
                        }
                    else
                        g = null;
                    h !== null && Dp(d, f, h, g, !1),
                    v !== null && w !== null && Dp(d, w, v, g, !0)
                }
            }
            e: {
                if (f = u ? Ts(u) : window,
                h = f.nodeName && f.nodeName.toLowerCase(),
                h === "select" || h === "input" && f.type === "file")
                    var C = xC;
                else if (Pp(f))
                    if (Fv)
                        C = CC;
                    else {
                        C = bC;
                        var k = wC
                    }
                else
                    (h = f.nodeName) && h.toLowerCase() === "input" && (f.type === "checkbox" || f.type === "radio") && (C = SC);
                if (C && (C = C(e, u))) {
                    Vv(d, C, n, c);
                    break e
                }
                k && k(e, f, u),
                e === "focusout" && (k = f._wrapperState) && k.controlled && f.type === "number" && Nc(f, "number", f.value)
            }
            switch (k = u ? Ts(u) : window,
            e) {
            case "focusin":
                (Pp(k) || k.contentEditable === "true") && (Cs = k,
                Uc = u,
                qi = null);
                break;
            case "focusout":
                qi = Uc = Cs = null;
                break;
            case "mousedown":
                Wc = !0;
                break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
                Wc = !1,
                jp(d, n, c);
                break;
            case "selectionchange":
                if (EC)
                    break;
            case "keydown":
            case "keyup":
                jp(d, n, c)
            }
            var T;
            if (Pf)
                e: {
                    switch (e) {
                    case "compositionstart":
                        var E = "onCompositionStart";
                        break e;
                    case "compositionend":
                        E = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        E = "onCompositionUpdate";
                        break e
                    }
                    E = void 0
                }
            else
                Ss ? Lv(e, n) && (E = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (E = "onCompositionStart");
            E && (Dv && n.locale !== "ko" && (Ss || E !== "onCompositionStart" ? E === "onCompositionEnd" && Ss && (T = Ov()) : (nr = c,
            kf = "value"in nr ? nr.value : nr.textContent,
            Ss = !0)),
            k = al(u, E),
            0 < k.length && (E = new Cp(E,e,null,n,c),
            d.push({
                event: E,
                listeners: k
            }),
            T ? E.data = T : (T = Iv(n),
            T !== null && (E.data = T)))),
            (T = pC ? mC(e, n) : gC(e, n)) && (u = al(u, "onBeforeInput"),
            0 < u.length && (c = new Cp("onBeforeInput","beforeinput",null,n,c),
            d.push({
                event: c,
                listeners: u
            }),
            c.data = T))
        }
        Qv(d, t)
    })
}
function vo(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}
function al(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
        var s = e
          , i = s.stateNode;
        s.tag === 5 && i !== null && (s = i,
        i = co(e, n),
        i != null && r.unshift(vo(e, i, s)),
        i = co(e, t),
        i != null && r.push(vo(e, i, s))),
        e = e.return
    }
    return r
}
function ys(e) {
    if (e === null)
        return null;
    do
        e = e.return;
    while (e && e.tag !== 5);
    return e || null
}
function Dp(e, t, n, r, s) {
    for (var i = t._reactName, o = []; n !== null && n !== r; ) {
        var a = n
          , l = a.alternate
          , u = a.stateNode;
        if (l !== null && l === r)
            break;
        a.tag === 5 && u !== null && (a = u,
        s ? (l = co(n, i),
        l != null && o.unshift(vo(n, l, a))) : s || (l = co(n, i),
        l != null && o.push(vo(n, l, a)))),
        n = n.return
    }
    o.length !== 0 && e.push({
        event: t,
        listeners: o
    })
}
var AC = /\r\n?/g
  , NC = /\u0000|\uFFFD/g;
function Lp(e) {
    return (typeof e == "string" ? e : "" + e).replace(AC, `
`).replace(NC, "")
}
function pa(e, t, n) {
    if (t = Lp(t),
    Lp(e) !== t && n)
        throw Error(j(425))
}
function ll() {}
var Hc = null
  , Kc = null;
function Gc(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var Zc = typeof setTimeout == "function" ? setTimeout : void 0
  , jC = typeof clearTimeout == "function" ? clearTimeout : void 0
  , Ip = typeof Promise == "function" ? Promise : void 0
  , MC = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ip < "u" ? function(e) {
    return Ip.resolve(null).then(e).catch(OC)
}
: Zc;
function OC(e) {
    setTimeout(function() {
        throw e
    })
}
function Uu(e, t) {
    var n = t
      , r = 0;
    do {
        var s = n.nextSibling;
        if (e.removeChild(n),
        s && s.nodeType === 8)
            if (n = s.data,
            n === "/$") {
                if (r === 0) {
                    e.removeChild(s),
                    po(t);
                    return
                }
                r--
            } else
                n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = s
    } while (n);
    po(t)
}
function cr(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3)
            break;
        if (t === 8) {
            if (t = e.data,
            t === "$" || t === "$!" || t === "$?")
                break;
            if (t === "/$")
                return null
        }
    }
    return e
}
function Vp(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0)
                    return e;
                t--
            } else
                n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var yi = Math.random().toString(36).slice(2)
  , an = "__reactFiber$" + yi
  , xo = "__reactProps$" + yi
  , En = "__reactContainer$" + yi
  , Qc = "__reactEvents$" + yi
  , DC = "__reactListeners$" + yi
  , LC = "__reactHandles$" + yi;
function Vr(e) {
    var t = e[an];
    if (t)
        return t;
    for (var n = e.parentNode; n; ) {
        if (t = n[En] || n[an]) {
            if (n = t.alternate,
            t.child !== null || n !== null && n.child !== null)
                for (e = Vp(e); e !== null; ) {
                    if (n = e[an])
                        return n;
                    e = Vp(e)
                }
            return t
        }
        e = n,
        n = e.parentNode
    }
    return null
}
function Wo(e) {
    return e = e[an] || e[En],
    !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function Ts(e) {
    if (e.tag === 5 || e.tag === 6)
        return e.stateNode;
    throw Error(j(33))
}
function Ql(e) {
    return e[xo] || null
}
var Yc = []
  , Es = -1;
function _r(e) {
    return {
        current: e
    }
}
function ge(e) {
    0 > Es || (e.current = Yc[Es],
    Yc[Es] = null,
    Es--)
}
function fe(e, t) {
    Es++,
    Yc[Es] = e.current,
    e.current = t
}
var vr = {}
  , Ye = _r(vr)
  , lt = _r(!1)
  , Jr = vr;
function ei(e, t) {
    var n = e.type.contextTypes;
    if (!n)
        return vr;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
        return r.__reactInternalMemoizedMaskedChildContext;
    var s = {}, i;
    for (i in n)
        s[i] = t[i];
    return r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = t,
    e.__reactInternalMemoizedMaskedChildContext = s),
    s
}
function ut(e) {
    return e = e.childContextTypes,
    e != null
}
function ul() {
    ge(lt),
    ge(Ye)
}
function Fp(e, t, n) {
    if (Ye.current !== vr)
        throw Error(j(168));
    fe(Ye, t),
    fe(lt, n)
}
function Xv(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes,
    typeof r.getChildContext != "function")
        return n;
    r = r.getChildContext();
    for (var s in r)
        if (!(s in t))
            throw Error(j(108, wS(e) || "Unknown", s));
    return Ce({}, n, r)
}
function cl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || vr,
    Jr = Ye.current,
    fe(Ye, e),
    fe(lt, lt.current),
    !0
}
function zp(e, t, n) {
    var r = e.stateNode;
    if (!r)
        throw Error(j(169));
    n ? (e = Xv(e, t, Jr),
    r.__reactInternalMemoizedMergedChildContext = e,
    ge(lt),
    ge(Ye),
    fe(Ye, e)) : ge(lt),
    fe(lt, n)
}
var wn = null
  , Yl = !1
  , Wu = !1;
function qv(e) {
    wn === null ? wn = [e] : wn.push(e)
}
function IC(e) {
    Yl = !0,
    qv(e)
}
function Rr() {
    if (!Wu && wn !== null) {
        Wu = !0;
        var e = 0
          , t = ce;
        try {
            var n = wn;
            for (ce = 1; e < n.length; e++) {
                var r = n[e];
                do
                    r = r(!0);
                while (r !== null)
            }
            wn = null,
            Yl = !1
        } catch (s) {
            throw wn !== null && (wn = wn.slice(e + 1)),
            Cv(wf, Rr),
            s
        } finally {
            ce = t,
            Wu = !1
        }
    }
    return null
}
var Ps = []
  , _s = 0
  , dl = null
  , fl = 0
  , kt = []
  , Tt = 0
  , es = null
  , Sn = 1
  , Cn = "";
function Dr(e, t) {
    Ps[_s++] = fl,
    Ps[_s++] = dl,
    dl = e,
    fl = t
}
function Jv(e, t, n) {
    kt[Tt++] = Sn,
    kt[Tt++] = Cn,
    kt[Tt++] = es,
    es = e;
    var r = Sn;
    e = Cn;
    var s = 32 - Kt(r) - 1;
    r &= ~(1 << s),
    n += 1;
    var i = 32 - Kt(t) + s;
    if (30 < i) {
        var o = s - s % 5;
        i = (r & (1 << o) - 1).toString(32),
        r >>= o,
        s -= o,
        Sn = 1 << 32 - Kt(t) + s | n << s | r,
        Cn = i + e
    } else
        Sn = 1 << i | n << s | r,
        Cn = e
}
function Rf(e) {
    e.return !== null && (Dr(e, 1),
    Jv(e, 1, 0))
}
function Af(e) {
    for (; e === dl; )
        dl = Ps[--_s],
        Ps[_s] = null,
        fl = Ps[--_s],
        Ps[_s] = null;
    for (; e === es; )
        es = kt[--Tt],
        kt[Tt] = null,
        Cn = kt[--Tt],
        kt[Tt] = null,
        Sn = kt[--Tt],
        kt[Tt] = null
}
var gt = null
  , mt = null
  , ve = !1
  , Ht = null;
function e0(e, t) {
    var n = Et(5, null, null, 0);
    n.elementType = "DELETED",
    n.stateNode = t,
    n.return = e,
    t = e.deletions,
    t === null ? (e.deletions = [n],
    e.flags |= 16) : t.push(n)
}
function $p(e, t) {
    switch (e.tag) {
    case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
        t !== null ? (e.stateNode = t,
        gt = e,
        mt = cr(t.firstChild),
        !0) : !1;
    case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
        t !== null ? (e.stateNode = t,
        gt = e,
        mt = null,
        !0) : !1;
    case 13:
        return t = t.nodeType !== 8 ? null : t,
        t !== null ? (n = es !== null ? {
            id: Sn,
            overflow: Cn
        } : null,
        e.memoizedState = {
            dehydrated: t,
            treeContext: n,
            retryLane: 1073741824
        },
        n = Et(18, null, null, 0),
        n.stateNode = t,
        n.return = e,
        e.child = n,
        gt = e,
        mt = null,
        !0) : !1;
    default:
        return !1
    }
}
function Xc(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function qc(e) {
    if (ve) {
        var t = mt;
        if (t) {
            var n = t;
            if (!$p(e, t)) {
                if (Xc(e))
                    throw Error(j(418));
                t = cr(n.nextSibling);
                var r = gt;
                t && $p(e, t) ? e0(r, n) : (e.flags = e.flags & -4097 | 2,
                ve = !1,
                gt = e)
            }
        } else {
            if (Xc(e))
                throw Error(j(418));
            e.flags = e.flags & -4097 | 2,
            ve = !1,
            gt = e
        }
    }
}
function Bp(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
        e = e.return;
    gt = e
}
function ma(e) {
    if (e !== gt)
        return !1;
    if (!ve)
        return Bp(e),
        ve = !0,
        !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
    t = t !== "head" && t !== "body" && !Gc(e.type, e.memoizedProps)),
    t && (t = mt)) {
        if (Xc(e))
            throw t0(),
            Error(j(418));
        for (; t; )
            e0(e, t),
            t = cr(t.nextSibling)
    }
    if (Bp(e),
    e.tag === 13) {
        if (e = e.memoizedState,
        e = e !== null ? e.dehydrated : null,
        !e)
            throw Error(j(317));
        e: {
            for (e = e.nextSibling,
            t = 0; e; ) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            mt = cr(e.nextSibling);
                            break e
                        }
                        t--
                    } else
                        n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            mt = null
        }
    } else
        mt = gt ? cr(e.stateNode.nextSibling) : null;
    return !0
}
function t0() {
    for (var e = mt; e; )
        e = cr(e.nextSibling)
}
function ti() {
    mt = gt = null,
    ve = !1
}
function Nf(e) {
    Ht === null ? Ht = [e] : Ht.push(e)
}
var VC = jn.ReactCurrentBatchConfig;
function Li(e, t, n) {
    if (e = n.ref,
    e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner,
            n) {
                if (n.tag !== 1)
                    throw Error(j(309));
                var r = n.stateNode
            }
            if (!r)
                throw Error(j(147, e));
            var s = r
              , i = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(o) {
                var a = s.refs;
                o === null ? delete a[i] : a[i] = o
            }
            ,
            t._stringRef = i,
            t)
        }
        if (typeof e != "string")
            throw Error(j(284));
        if (!n._owner)
            throw Error(j(290, e))
    }
    return e
}
function ga(e, t) {
    throw e = Object.prototype.toString.call(t),
    Error(j(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}
function Up(e) {
    var t = e._init;
    return t(e._payload)
}
function n0(e) {
    function t(m, p) {
        if (e) {
            var y = m.deletions;
            y === null ? (m.deletions = [p],
            m.flags |= 16) : y.push(p)
        }
    }
    function n(m, p) {
        if (!e)
            return null;
        for (; p !== null; )
            t(m, p),
            p = p.sibling;
        return null
    }
    function r(m, p) {
        for (m = new Map; p !== null; )
            p.key !== null ? m.set(p.key, p) : m.set(p.index, p),
            p = p.sibling;
        return m
    }
    function s(m, p) {
        return m = pr(m, p),
        m.index = 0,
        m.sibling = null,
        m
    }
    function i(m, p, y) {
        return m.index = y,
        e ? (y = m.alternate,
        y !== null ? (y = y.index,
        y < p ? (m.flags |= 2,
        p) : y) : (m.flags |= 2,
        p)) : (m.flags |= 1048576,
        p)
    }
    function o(m) {
        return e && m.alternate === null && (m.flags |= 2),
        m
    }
    function a(m, p, y, S) {
        return p === null || p.tag !== 6 ? (p = Xu(y, m.mode, S),
        p.return = m,
        p) : (p = s(p, y),
        p.return = m,
        p)
    }
    function l(m, p, y, S) {
        var C = y.type;
        return C === bs ? c(m, p, y.props.children, S, y.key) : p !== null && (p.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Kn && Up(C) === p.type) ? (S = s(p, y.props),
        S.ref = Li(m, p, y),
        S.return = m,
        S) : (S = Ua(y.type, y.key, y.props, null, m.mode, S),
        S.ref = Li(m, p, y),
        S.return = m,
        S)
    }
    function u(m, p, y, S) {
        return p === null || p.tag !== 4 || p.stateNode.containerInfo !== y.containerInfo || p.stateNode.implementation !== y.implementation ? (p = qu(y, m.mode, S),
        p.return = m,
        p) : (p = s(p, y.children || []),
        p.return = m,
        p)
    }
    function c(m, p, y, S, C) {
        return p === null || p.tag !== 7 ? (p = Yr(y, m.mode, S, C),
        p.return = m,
        p) : (p = s(p, y),
        p.return = m,
        p)
    }
    function d(m, p, y) {
        if (typeof p == "string" && p !== "" || typeof p == "number")
            return p = Xu("" + p, m.mode, y),
            p.return = m,
            p;
        if (typeof p == "object" && p !== null) {
            switch (p.$$typeof) {
            case ia:
                return y = Ua(p.type, p.key, p.props, null, m.mode, y),
                y.ref = Li(m, null, p),
                y.return = m,
                y;
            case ws:
                return p = qu(p, m.mode, y),
                p.return = m,
                p;
            case Kn:
                var S = p._init;
                return d(m, S(p._payload), y)
            }
            if (Ui(p) || Ni(p))
                return p = Yr(p, m.mode, y, null),
                p.return = m,
                p;
            ga(m, p)
        }
        return null
    }
    function f(m, p, y, S) {
        var C = p !== null ? p.key : null;
        if (typeof y == "string" && y !== "" || typeof y == "number")
            return C !== null ? null : a(m, p, "" + y, S);
        if (typeof y == "object" && y !== null) {
            switch (y.$$typeof) {
            case ia:
                return y.key === C ? l(m, p, y, S) : null;
            case ws:
                return y.key === C ? u(m, p, y, S) : null;
            case Kn:
                return C = y._init,
                f(m, p, C(y._payload), S)
            }
            if (Ui(y) || Ni(y))
                return C !== null ? null : c(m, p, y, S, null);
            ga(m, y)
        }
        return null
    }
    function h(m, p, y, S, C) {
        if (typeof S == "string" && S !== "" || typeof S == "number")
            return m = m.get(y) || null,
            a(p, m, "" + S, C);
        if (typeof S == "object" && S !== null) {
            switch (S.$$typeof) {
            case ia:
                return m = m.get(S.key === null ? y : S.key) || null,
                l(p, m, S, C);
            case ws:
                return m = m.get(S.key === null ? y : S.key) || null,
                u(p, m, S, C);
            case Kn:
                var k = S._init;
                return h(m, p, y, k(S._payload), C)
            }
            if (Ui(S) || Ni(S))
                return m = m.get(y) || null,
                c(p, m, S, C, null);
            ga(p, S)
        }
        return null
    }
    function v(m, p, y, S) {
        for (var C = null, k = null, T = p, E = p = 0, N = null; T !== null && E < y.length; E++) {
            T.index > E ? (N = T,
            T = null) : N = T.sibling;
            var _ = f(m, T, y[E], S);
            if (_ === null) {
                T === null && (T = N);
                break
            }
            e && T && _.alternate === null && t(m, T),
            p = i(_, p, E),
            k === null ? C = _ : k.sibling = _,
            k = _,
            T = N
        }
        if (E === y.length)
            return n(m, T),
            ve && Dr(m, E),
            C;
        if (T === null) {
            for (; E < y.length; E++)
                T = d(m, y[E], S),
                T !== null && (p = i(T, p, E),
                k === null ? C = T : k.sibling = T,
                k = T);
            return ve && Dr(m, E),
            C
        }
        for (T = r(m, T); E < y.length; E++)
            N = h(T, m, E, y[E], S),
            N !== null && (e && N.alternate !== null && T.delete(N.key === null ? E : N.key),
            p = i(N, p, E),
            k === null ? C = N : k.sibling = N,
            k = N);
        return e && T.forEach(function(V) {
            return t(m, V)
        }),
        ve && Dr(m, E),
        C
    }
    function g(m, p, y, S) {
        var C = Ni(y);
        if (typeof C != "function")
            throw Error(j(150));
        if (y = C.call(y),
        y == null)
            throw Error(j(151));
        for (var k = C = null, T = p, E = p = 0, N = null, _ = y.next(); T !== null && !_.done; E++,
        _ = y.next()) {
            T.index > E ? (N = T,
            T = null) : N = T.sibling;
            var V = f(m, T, _.value, S);
            if (V === null) {
                T === null && (T = N);
                break
            }
            e && T && V.alternate === null && t(m, T),
            p = i(V, p, E),
            k === null ? C = V : k.sibling = V,
            k = V,
            T = N
        }
        if (_.done)
            return n(m, T),
            ve && Dr(m, E),
            C;
        if (T === null) {
            for (; !_.done; E++,
            _ = y.next())
                _ = d(m, _.value, S),
                _ !== null && (p = i(_, p, E),
                k === null ? C = _ : k.sibling = _,
                k = _);
            return ve && Dr(m, E),
            C
        }
        for (T = r(m, T); !_.done; E++,
        _ = y.next())
            _ = h(T, m, E, _.value, S),
            _ !== null && (e && _.alternate !== null && T.delete(_.key === null ? E : _.key),
            p = i(_, p, E),
            k === null ? C = _ : k.sibling = _,
            k = _);
        return e && T.forEach(function(L) {
            return t(m, L)
        }),
        ve && Dr(m, E),
        C
    }
    function w(m, p, y, S) {
        if (typeof y == "object" && y !== null && y.type === bs && y.key === null && (y = y.props.children),
        typeof y == "object" && y !== null) {
            switch (y.$$typeof) {
            case ia:
                e: {
                    for (var C = y.key, k = p; k !== null; ) {
                        if (k.key === C) {
                            if (C = y.type,
                            C === bs) {
                                if (k.tag === 7) {
                                    n(m, k.sibling),
                                    p = s(k, y.props.children),
                                    p.return = m,
                                    m = p;
                                    break e
                                }
                            } else if (k.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Kn && Up(C) === k.type) {
                                n(m, k.sibling),
                                p = s(k, y.props),
                                p.ref = Li(m, k, y),
                                p.return = m,
                                m = p;
                                break e
                            }
                            n(m, k);
                            break
                        } else
                            t(m, k);
                        k = k.sibling
                    }
                    y.type === bs ? (p = Yr(y.props.children, m.mode, S, y.key),
                    p.return = m,
                    m = p) : (S = Ua(y.type, y.key, y.props, null, m.mode, S),
                    S.ref = Li(m, p, y),
                    S.return = m,
                    m = S)
                }
                return o(m);
            case ws:
                e: {
                    for (k = y.key; p !== null; ) {
                        if (p.key === k)
                            if (p.tag === 4 && p.stateNode.containerInfo === y.containerInfo && p.stateNode.implementation === y.implementation) {
                                n(m, p.sibling),
                                p = s(p, y.children || []),
                                p.return = m,
                                m = p;
                                break e
                            } else {
                                n(m, p);
                                break
                            }
                        else
                            t(m, p);
                        p = p.sibling
                    }
                    p = qu(y, m.mode, S),
                    p.return = m,
                    m = p
                }
                return o(m);
            case Kn:
                return k = y._init,
                w(m, p, k(y._payload), S)
            }
            if (Ui(y))
                return v(m, p, y, S);
            if (Ni(y))
                return g(m, p, y, S);
            ga(m, y)
        }
        return typeof y == "string" && y !== "" || typeof y == "number" ? (y = "" + y,
        p !== null && p.tag === 6 ? (n(m, p.sibling),
        p = s(p, y),
        p.return = m,
        m = p) : (n(m, p),
        p = Xu(y, m.mode, S),
        p.return = m,
        m = p),
        o(m)) : n(m, p)
    }
    return w
}
var ni = n0(!0)
  , r0 = n0(!1)
  , hl = _r(null)
  , pl = null
  , Rs = null
  , jf = null;
function Mf() {
    jf = Rs = pl = null
}
function Of(e) {
    var t = hl.current;
    ge(hl),
    e._currentValue = t
}
function Jc(e, t, n) {
    for (; e !== null; ) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t,
        r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
            break;
        e = e.return
    }
}
function $s(e, t) {
    pl = e,
    jf = Rs = null,
    e = e.dependencies,
    e !== null && e.firstContext !== null && (e.lanes & t && (at = !0),
    e.firstContext = null)
}
function At(e) {
    var t = e._currentValue;
    if (jf !== e)
        if (e = {
            context: e,
            memoizedValue: t,
            next: null
        },
        Rs === null) {
            if (pl === null)
                throw Error(j(308));
            Rs = e,
            pl.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else
            Rs = Rs.next = e;
    return t
}
var Fr = null;
function Df(e) {
    Fr === null ? Fr = [e] : Fr.push(e)
}
function s0(e, t, n, r) {
    var s = t.interleaved;
    return s === null ? (n.next = n,
    Df(t)) : (n.next = s.next,
    s.next = n),
    t.interleaved = n,
    Pn(e, r)
}
function Pn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t),
    n = e,
    e = e.return; e !== null; )
        e.childLanes |= t,
        n = e.alternate,
        n !== null && (n.childLanes |= t),
        n = e,
        e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var Gn = !1;
function Lf(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}
function i0(e, t) {
    e = e.updateQueue,
    t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}
function kn(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}
function dr(e, t, n) {
    var r = e.updateQueue;
    if (r === null)
        return null;
    if (r = r.shared,
    ie & 2) {
        var s = r.pending;
        return s === null ? t.next = t : (t.next = s.next,
        s.next = t),
        r.pending = t,
        Pn(e, n)
    }
    return s = r.interleaved,
    s === null ? (t.next = t,
    Df(r)) : (t.next = s.next,
    s.next = t),
    r.interleaved = t,
    Pn(e, n)
}
function Ia(e, t, n) {
    if (t = t.updateQueue,
    t !== null && (t = t.shared,
    (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        bf(e, n)
    }
}
function Wp(e, t) {
    var n = e.updateQueue
      , r = e.alternate;
    if (r !== null && (r = r.updateQueue,
    n === r)) {
        var s = null
          , i = null;
        if (n = n.firstBaseUpdate,
        n !== null) {
            do {
                var o = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                i === null ? s = i = o : i = i.next = o,
                n = n.next
            } while (n !== null);
            i === null ? s = i = t : i = i.next = t
        } else
            s = i = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: s,
            lastBaseUpdate: i,
            shared: r.shared,
            effects: r.effects
        },
        e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate,
    e === null ? n.firstBaseUpdate = t : e.next = t,
    n.lastBaseUpdate = t
}
function ml(e, t, n, r) {
    var s = e.updateQueue;
    Gn = !1;
    var i = s.firstBaseUpdate
      , o = s.lastBaseUpdate
      , a = s.shared.pending;
    if (a !== null) {
        s.shared.pending = null;
        var l = a
          , u = l.next;
        l.next = null,
        o === null ? i = u : o.next = u,
        o = l;
        var c = e.alternate;
        c !== null && (c = c.updateQueue,
        a = c.lastBaseUpdate,
        a !== o && (a === null ? c.firstBaseUpdate = u : a.next = u,
        c.lastBaseUpdate = l))
    }
    if (i !== null) {
        var d = s.baseState;
        o = 0,
        c = u = l = null,
        a = i;
        do {
            var f = a.lane
              , h = a.eventTime;
            if ((r & f) === f) {
                c !== null && (c = c.next = {
                    eventTime: h,
                    lane: 0,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                });
                e: {
                    var v = e
                      , g = a;
                    switch (f = t,
                    h = n,
                    g.tag) {
                    case 1:
                        if (v = g.payload,
                        typeof v == "function") {
                            d = v.call(h, d, f);
                            break e
                        }
                        d = v;
                        break e;
                    case 3:
                        v.flags = v.flags & -65537 | 128;
                    case 0:
                        if (v = g.payload,
                        f = typeof v == "function" ? v.call(h, d, f) : v,
                        f == null)
                            break e;
                        d = Ce({}, d, f);
                        break e;
                    case 2:
                        Gn = !0
                    }
                }
                a.callback !== null && a.lane !== 0 && (e.flags |= 64,
                f = s.effects,
                f === null ? s.effects = [a] : f.push(a))
            } else
                h = {
                    eventTime: h,
                    lane: f,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                },
                c === null ? (u = c = h,
                l = d) : c = c.next = h,
                o |= f;
            if (a = a.next,
            a === null) {
                if (a = s.shared.pending,
                a === null)
                    break;
                f = a,
                a = f.next,
                f.next = null,
                s.lastBaseUpdate = f,
                s.shared.pending = null
            }
        } while (!0);
        if (c === null && (l = d),
        s.baseState = l,
        s.firstBaseUpdate = u,
        s.lastBaseUpdate = c,
        t = s.shared.interleaved,
        t !== null) {
            s = t;
            do
                o |= s.lane,
                s = s.next;
            while (s !== t)
        } else
            i === null && (s.shared.lanes = 0);
        ns |= o,
        e.lanes = o,
        e.memoizedState = d
    }
}
function Hp(e, t, n) {
    if (e = t.effects,
    t.effects = null,
    e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t]
              , s = r.callback;
            if (s !== null) {
                if (r.callback = null,
                r = n,
                typeof s != "function")
                    throw Error(j(191, s));
                s.call(r)
            }
        }
}
var Ho = {}
  , cn = _r(Ho)
  , wo = _r(Ho)
  , bo = _r(Ho);
function zr(e) {
    if (e === Ho)
        throw Error(j(174));
    return e
}
function If(e, t) {
    switch (fe(bo, t),
    fe(wo, e),
    fe(cn, Ho),
    e = t.nodeType,
    e) {
    case 9:
    case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Mc(null, "");
        break;
    default:
        e = e === 8 ? t.parentNode : t,
        t = e.namespaceURI || null,
        e = e.tagName,
        t = Mc(t, e)
    }
    ge(cn),
    fe(cn, t)
}
function ri() {
    ge(cn),
    ge(wo),
    ge(bo)
}
function o0(e) {
    zr(bo.current);
    var t = zr(cn.current)
      , n = Mc(t, e.type);
    t !== n && (fe(wo, e),
    fe(cn, n))
}
function Vf(e) {
    wo.current === e && (ge(cn),
    ge(wo))
}
var we = _r(0);
function gl(e) {
    for (var t = e; t !== null; ) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated,
            n === null || n.data === "$?" || n.data === "$!"))
                return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128)
                return t
        } else if (t.child !== null) {
            t.child.return = t,
            t = t.child;
            continue
        }
        if (t === e)
            break;
        for (; t.sibling === null; ) {
            if (t.return === null || t.return === e)
                return null;
            t = t.return
        }
        t.sibling.return = t.return,
        t = t.sibling
    }
    return null
}
var Hu = [];
function Ff() {
    for (var e = 0; e < Hu.length; e++)
        Hu[e]._workInProgressVersionPrimary = null;
    Hu.length = 0
}
var Va = jn.ReactCurrentDispatcher
  , Ku = jn.ReactCurrentBatchConfig
  , ts = 0
  , Se = null
  , Me = null
  , Ie = null
  , yl = !1
  , Ji = !1
  , So = 0
  , FC = 0;
function Ke() {
    throw Error(j(321))
}
function zf(e, t) {
    if (t === null)
        return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!Yt(e[n], t[n]))
            return !1;
    return !0
}
function $f(e, t, n, r, s, i) {
    if (ts = i,
    Se = t,
    t.memoizedState = null,
    t.updateQueue = null,
    t.lanes = 0,
    Va.current = e === null || e.memoizedState === null ? UC : WC,
    e = n(r, s),
    Ji) {
        i = 0;
        do {
            if (Ji = !1,
            So = 0,
            25 <= i)
                throw Error(j(301));
            i += 1,
            Ie = Me = null,
            t.updateQueue = null,
            Va.current = HC,
            e = n(r, s)
        } while (Ji)
    }
    if (Va.current = vl,
    t = Me !== null && Me.next !== null,
    ts = 0,
    Ie = Me = Se = null,
    yl = !1,
    t)
        throw Error(j(300));
    return e
}
function Bf() {
    var e = So !== 0;
    return So = 0,
    e
}
function tn() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return Ie === null ? Se.memoizedState = Ie = e : Ie = Ie.next = e,
    Ie
}
function Nt() {
    if (Me === null) {
        var e = Se.alternate;
        e = e !== null ? e.memoizedState : null
    } else
        e = Me.next;
    var t = Ie === null ? Se.memoizedState : Ie.next;
    if (t !== null)
        Ie = t,
        Me = e;
    else {
        if (e === null)
            throw Error(j(310));
        Me = e,
        e = {
            memoizedState: Me.memoizedState,
            baseState: Me.baseState,
            baseQueue: Me.baseQueue,
            queue: Me.queue,
            next: null
        },
        Ie === null ? Se.memoizedState = Ie = e : Ie = Ie.next = e
    }
    return Ie
}
function Co(e, t) {
    return typeof t == "function" ? t(e) : t
}
function Gu(e) {
    var t = Nt()
      , n = t.queue;
    if (n === null)
        throw Error(j(311));
    n.lastRenderedReducer = e;
    var r = Me
      , s = r.baseQueue
      , i = n.pending;
    if (i !== null) {
        if (s !== null) {
            var o = s.next;
            s.next = i.next,
            i.next = o
        }
        r.baseQueue = s = i,
        n.pending = null
    }
    if (s !== null) {
        i = s.next,
        r = r.baseState;
        var a = o = null
          , l = null
          , u = i;
        do {
            var c = u.lane;
            if ((ts & c) === c)
                l !== null && (l = l.next = {
                    lane: 0,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                }),
                r = u.hasEagerState ? u.eagerState : e(r, u.action);
            else {
                var d = {
                    lane: c,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                };
                l === null ? (a = l = d,
                o = r) : l = l.next = d,
                Se.lanes |= c,
                ns |= c
            }
            u = u.next
        } while (u !== null && u !== i);
        l === null ? o = r : l.next = a,
        Yt(r, t.memoizedState) || (at = !0),
        t.memoizedState = r,
        t.baseState = o,
        t.baseQueue = l,
        n.lastRenderedState = r
    }
    if (e = n.interleaved,
    e !== null) {
        s = e;
        do
            i = s.lane,
            Se.lanes |= i,
            ns |= i,
            s = s.next;
        while (s !== e)
    } else
        s === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}
function Zu(e) {
    var t = Nt()
      , n = t.queue;
    if (n === null)
        throw Error(j(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch
      , s = n.pending
      , i = t.memoizedState;
    if (s !== null) {
        n.pending = null;
        var o = s = s.next;
        do
            i = e(i, o.action),
            o = o.next;
        while (o !== s);
        Yt(i, t.memoizedState) || (at = !0),
        t.memoizedState = i,
        t.baseQueue === null && (t.baseState = i),
        n.lastRenderedState = i
    }
    return [i, r]
}
function a0() {}
function l0(e, t) {
    var n = Se
      , r = Nt()
      , s = t()
      , i = !Yt(r.memoizedState, s);
    if (i && (r.memoizedState = s,
    at = !0),
    r = r.queue,
    Uf(d0.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || i || Ie !== null && Ie.memoizedState.tag & 1) {
        if (n.flags |= 2048,
        ko(9, c0.bind(null, n, r, s, t), void 0, null),
        Ve === null)
            throw Error(j(349));
        ts & 30 || u0(n, t, s)
    }
    return s
}
function u0(e, t, n) {
    e.flags |= 16384,
    e = {
        getSnapshot: t,
        value: n
    },
    t = Se.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    Se.updateQueue = t,
    t.stores = [e]) : (n = t.stores,
    n === null ? t.stores = [e] : n.push(e))
}
function c0(e, t, n, r) {
    t.value = n,
    t.getSnapshot = r,
    f0(t) && h0(e)
}
function d0(e, t, n) {
    return n(function() {
        f0(t) && h0(e)
    })
}
function f0(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !Yt(e, n)
    } catch {
        return !0
    }
}
function h0(e) {
    var t = Pn(e, 1);
    t !== null && Gt(t, e, 1, -1)
}
function Kp(e) {
    var t = tn();
    return typeof e == "function" && (e = e()),
    t.memoizedState = t.baseState = e,
    e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Co,
        lastRenderedState: e
    },
    t.queue = e,
    e = e.dispatch = BC.bind(null, Se, e),
    [t.memoizedState, e]
}
function ko(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    },
    t = Se.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    Se.updateQueue = t,
    t.lastEffect = e.next = e) : (n = t.lastEffect,
    n === null ? t.lastEffect = e.next = e : (r = n.next,
    n.next = e,
    e.next = r,
    t.lastEffect = e)),
    e
}
function p0() {
    return Nt().memoizedState
}
function Fa(e, t, n, r) {
    var s = tn();
    Se.flags |= e,
    s.memoizedState = ko(1 | t, n, void 0, r === void 0 ? null : r)
}
function Xl(e, t, n, r) {
    var s = Nt();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (Me !== null) {
        var o = Me.memoizedState;
        if (i = o.destroy,
        r !== null && zf(r, o.deps)) {
            s.memoizedState = ko(t, n, i, r);
            return
        }
    }
    Se.flags |= e,
    s.memoizedState = ko(1 | t, n, i, r)
}
function Gp(e, t) {
    return Fa(8390656, 8, e, t)
}
function Uf(e, t) {
    return Xl(2048, 8, e, t)
}
function m0(e, t) {
    return Xl(4, 2, e, t)
}
function g0(e, t) {
    return Xl(4, 4, e, t)
}
function y0(e, t) {
    if (typeof t == "function")
        return e = e(),
        t(e),
        function() {
            t(null)
        }
        ;
    if (t != null)
        return e = e(),
        t.current = e,
        function() {
            t.current = null
        }
}
function v0(e, t, n) {
    return n = n != null ? n.concat([e]) : null,
    Xl(4, 4, y0.bind(null, t, e), n)
}
function Wf() {}
function x0(e, t) {
    var n = Nt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && zf(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
    e)
}
function w0(e, t) {
    var n = Nt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && zf(t, r[1]) ? r[0] : (e = e(),
    n.memoizedState = [e, t],
    e)
}
function b0(e, t, n) {
    return ts & 21 ? (Yt(n, t) || (n = Ev(),
    Se.lanes |= n,
    ns |= n,
    e.baseState = !0),
    t) : (e.baseState && (e.baseState = !1,
    at = !0),
    e.memoizedState = n)
}
function zC(e, t) {
    var n = ce;
    ce = n !== 0 && 4 > n ? n : 4,
    e(!0);
    var r = Ku.transition;
    Ku.transition = {};
    try {
        e(!1),
        t()
    } finally {
        ce = n,
        Ku.transition = r
    }
}
function S0() {
    return Nt().memoizedState
}
function $C(e, t, n) {
    var r = hr(e);
    if (n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    },
    C0(e))
        k0(t, n);
    else if (n = s0(e, t, n, r),
    n !== null) {
        var s = nt();
        Gt(n, e, r, s),
        T0(n, t, r)
    }
}
function BC(e, t, n) {
    var r = hr(e)
      , s = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    };
    if (C0(e))
        k0(t, s);
    else {
        var i = e.alternate;
        if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer,
        i !== null))
            try {
                var o = t.lastRenderedState
                  , a = i(o, n);
                if (s.hasEagerState = !0,
                s.eagerState = a,
                Yt(a, o)) {
                    var l = t.interleaved;
                    l === null ? (s.next = s,
                    Df(t)) : (s.next = l.next,
                    l.next = s),
                    t.interleaved = s;
                    return
                }
            } catch {} finally {}
        n = s0(e, t, s, r),
        n !== null && (s = nt(),
        Gt(n, e, r, s),
        T0(n, t, r))
    }
}
function C0(e) {
    var t = e.alternate;
    return e === Se || t !== null && t === Se
}
function k0(e, t) {
    Ji = yl = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next,
    n.next = t),
    e.pending = t
}
function T0(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        bf(e, n)
    }
}
var vl = {
    readContext: At,
    useCallback: Ke,
    useContext: Ke,
    useEffect: Ke,
    useImperativeHandle: Ke,
    useInsertionEffect: Ke,
    useLayoutEffect: Ke,
    useMemo: Ke,
    useReducer: Ke,
    useRef: Ke,
    useState: Ke,
    useDebugValue: Ke,
    useDeferredValue: Ke,
    useTransition: Ke,
    useMutableSource: Ke,
    useSyncExternalStore: Ke,
    useId: Ke,
    unstable_isNewReconciler: !1
}
  , UC = {
    readContext: At,
    useCallback: function(e, t) {
        return tn().memoizedState = [e, t === void 0 ? null : t],
        e
    },
    useContext: At,
    useEffect: Gp,
    useImperativeHandle: function(e, t, n) {
        return n = n != null ? n.concat([e]) : null,
        Fa(4194308, 4, y0.bind(null, t, e), n)
    },
    useLayoutEffect: function(e, t) {
        return Fa(4194308, 4, e, t)
    },
    useInsertionEffect: function(e, t) {
        return Fa(4, 2, e, t)
    },
    useMemo: function(e, t) {
        var n = tn();
        return t = t === void 0 ? null : t,
        e = e(),
        n.memoizedState = [e, t],
        e
    },
    useReducer: function(e, t, n) {
        var r = tn();
        return t = n !== void 0 ? n(t) : t,
        r.memoizedState = r.baseState = t,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t
        },
        r.queue = e,
        e = e.dispatch = $C.bind(null, Se, e),
        [r.memoizedState, e]
    },
    useRef: function(e) {
        var t = tn();
        return e = {
            current: e
        },
        t.memoizedState = e
    },
    useState: Kp,
    useDebugValue: Wf,
    useDeferredValue: function(e) {
        return tn().memoizedState = e
    },
    useTransition: function() {
        var e = Kp(!1)
          , t = e[0];
        return e = zC.bind(null, e[1]),
        tn().memoizedState = e,
        [t, e]
    },
    useMutableSource: function() {},
    useSyncExternalStore: function(e, t, n) {
        var r = Se
          , s = tn();
        if (ve) {
            if (n === void 0)
                throw Error(j(407));
            n = n()
        } else {
            if (n = t(),
            Ve === null)
                throw Error(j(349));
            ts & 30 || u0(r, t, n)
        }
        s.memoizedState = n;
        var i = {
            value: n,
            getSnapshot: t
        };
        return s.queue = i,
        Gp(d0.bind(null, r, i, e), [e]),
        r.flags |= 2048,
        ko(9, c0.bind(null, r, i, n, t), void 0, null),
        n
    },
    useId: function() {
        var e = tn()
          , t = Ve.identifierPrefix;
        if (ve) {
            var n = Cn
              , r = Sn;
            n = (r & ~(1 << 32 - Kt(r) - 1)).toString(32) + n,
            t = ":" + t + "R" + n,
            n = So++,
            0 < n && (t += "H" + n.toString(32)),
            t += ":"
        } else
            n = FC++,
            t = ":" + t + "r" + n.toString(32) + ":";
        return e.memoizedState = t
    },
    unstable_isNewReconciler: !1
}
  , WC = {
    readContext: At,
    useCallback: x0,
    useContext: At,
    useEffect: Uf,
    useImperativeHandle: v0,
    useInsertionEffect: m0,
    useLayoutEffect: g0,
    useMemo: w0,
    useReducer: Gu,
    useRef: p0,
    useState: function() {
        return Gu(Co)
    },
    useDebugValue: Wf,
    useDeferredValue: function(e) {
        var t = Nt();
        return b0(t, Me.memoizedState, e)
    },
    useTransition: function() {
        var e = Gu(Co)[0]
          , t = Nt().memoizedState;
        return [e, t]
    },
    useMutableSource: a0,
    useSyncExternalStore: l0,
    useId: S0,
    unstable_isNewReconciler: !1
}
  , HC = {
    readContext: At,
    useCallback: x0,
    useContext: At,
    useEffect: Uf,
    useImperativeHandle: v0,
    useInsertionEffect: m0,
    useLayoutEffect: g0,
    useMemo: w0,
    useReducer: Zu,
    useRef: p0,
    useState: function() {
        return Zu(Co)
    },
    useDebugValue: Wf,
    useDeferredValue: function(e) {
        var t = Nt();
        return Me === null ? t.memoizedState = e : b0(t, Me.memoizedState, e)
    },
    useTransition: function() {
        var e = Zu(Co)[0]
          , t = Nt().memoizedState;
        return [e, t]
    },
    useMutableSource: a0,
    useSyncExternalStore: l0,
    useId: S0,
    unstable_isNewReconciler: !1
};
function zt(e, t) {
    if (e && e.defaultProps) {
        t = Ce({}, t),
        e = e.defaultProps;
        for (var n in e)
            t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}
function ed(e, t, n, r) {
    t = e.memoizedState,
    n = n(r, t),
    n = n == null ? t : Ce({}, t, n),
    e.memoizedState = n,
    e.lanes === 0 && (e.updateQueue.baseState = n)
}
var ql = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? as(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = nt()
          , s = hr(e)
          , i = kn(r, s);
        i.payload = t,
        n != null && (i.callback = n),
        t = dr(e, i, s),
        t !== null && (Gt(t, e, s, r),
        Ia(t, e, s))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = nt()
          , s = hr(e)
          , i = kn(r, s);
        i.tag = 1,
        i.payload = t,
        n != null && (i.callback = n),
        t = dr(e, i, s),
        t !== null && (Gt(t, e, s, r),
        Ia(t, e, s))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = nt()
          , r = hr(e)
          , s = kn(n, r);
        s.tag = 2,
        t != null && (s.callback = t),
        t = dr(e, s, r),
        t !== null && (Gt(t, e, r, n),
        Ia(t, e, r))
    }
};
function Zp(e, t, n, r, s, i, o) {
    return e = e.stateNode,
    typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, o) : t.prototype && t.prototype.isPureReactComponent ? !go(n, r) || !go(s, i) : !0
}
function E0(e, t, n) {
    var r = !1
      , s = vr
      , i = t.contextType;
    return typeof i == "object" && i !== null ? i = At(i) : (s = ut(t) ? Jr : Ye.current,
    r = t.contextTypes,
    i = (r = r != null) ? ei(e, s) : vr),
    t = new t(n,i),
    e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
    t.updater = ql,
    e.stateNode = t,
    t._reactInternals = e,
    r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = s,
    e.__reactInternalMemoizedMaskedChildContext = i),
    t
}
function Qp(e, t, n, r) {
    e = t.state,
    typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && ql.enqueueReplaceState(t, t.state, null)
}
function td(e, t, n, r) {
    var s = e.stateNode;
    s.props = n,
    s.state = e.memoizedState,
    s.refs = {},
    Lf(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? s.context = At(i) : (i = ut(t) ? Jr : Ye.current,
    s.context = ei(e, i)),
    s.state = e.memoizedState,
    i = t.getDerivedStateFromProps,
    typeof i == "function" && (ed(e, t, i, n),
    s.state = e.memoizedState),
    typeof t.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (t = s.state,
    typeof s.componentWillMount == "function" && s.componentWillMount(),
    typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(),
    t !== s.state && ql.enqueueReplaceState(s, s.state, null),
    ml(e, n, s, r),
    s.state = e.memoizedState),
    typeof s.componentDidMount == "function" && (e.flags |= 4194308)
}
function si(e, t) {
    try {
        var n = ""
          , r = t;
        do
            n += xS(r),
            r = r.return;
        while (r);
        var s = n
    } catch (i) {
        s = `
Error generating stack: ` + i.message + `
` + i.stack
    }
    return {
        value: e,
        source: t,
        stack: s,
        digest: null
    }
}
function Qu(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ?? null,
        digest: t ?? null
    }
}
function nd(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var KC = typeof WeakMap == "function" ? WeakMap : Map;
function P0(e, t, n) {
    n = kn(-1, n),
    n.tag = 3,
    n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        wl || (wl = !0,
        fd = r),
        nd(e, t)
    }
    ,
    n
}
function _0(e, t, n) {
    n = kn(-1, n),
    n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var s = t.value;
        n.payload = function() {
            return r(s)
        }
        ,
        n.callback = function() {
            nd(e, t)
        }
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
        nd(e, t),
        typeof r != "function" && (fr === null ? fr = new Set([this]) : fr.add(this));
        var o = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: o !== null ? o : ""
        })
    }
    ),
    n
}
function Yp(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new KC;
        var s = new Set;
        r.set(t, s)
    } else
        s = r.get(t),
        s === void 0 && (s = new Set,
        r.set(t, s));
    s.has(n) || (s.add(n),
    e = ok.bind(null, e, t, n),
    t.then(e, e))
}
function Xp(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState,
        t = t !== null ? t.dehydrated !== null : !0),
        t)
            return e;
        e = e.return
    } while (e !== null);
    return null
}
function qp(e, t, n, r, s) {
    return e.mode & 1 ? (e.flags |= 65536,
    e.lanes = s,
    e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
    n.flags |= 131072,
    n.flags &= -52805,
    n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = kn(-1, 1),
    t.tag = 2,
    dr(n, t, 1))),
    n.lanes |= 1),
    e)
}
var GC = jn.ReactCurrentOwner
  , at = !1;
function qe(e, t, n, r) {
    t.child = e === null ? r0(t, null, n, r) : ni(t, e.child, n, r)
}
function Jp(e, t, n, r, s) {
    n = n.render;
    var i = t.ref;
    return $s(t, s),
    r = $f(e, t, n, r, i, s),
    n = Bf(),
    e !== null && !at ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~s,
    _n(e, t, s)) : (ve && n && Rf(t),
    t.flags |= 1,
    qe(e, t, r, s),
    t.child)
}
function em(e, t, n, r, s) {
    if (e === null) {
        var i = n.type;
        return typeof i == "function" && !qf(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
        t.type = i,
        R0(e, t, i, r, s)) : (e = Ua(n.type, null, r, t, t.mode, s),
        e.ref = t.ref,
        e.return = t,
        t.child = e)
    }
    if (i = e.child,
    !(e.lanes & s)) {
        var o = i.memoizedProps;
        if (n = n.compare,
        n = n !== null ? n : go,
        n(o, r) && e.ref === t.ref)
            return _n(e, t, s)
    }
    return t.flags |= 1,
    e = pr(i, r),
    e.ref = t.ref,
    e.return = t,
    t.child = e
}
function R0(e, t, n, r, s) {
    if (e !== null) {
        var i = e.memoizedProps;
        if (go(i, r) && e.ref === t.ref)
            if (at = !1,
            t.pendingProps = r = i,
            (e.lanes & s) !== 0)
                e.flags & 131072 && (at = !0);
            else
                return t.lanes = e.lanes,
                _n(e, t, s)
    }
    return rd(e, t, n, r, s)
}
function A0(e, t, n) {
    var r = t.pendingProps
      , s = r.children
      , i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1))
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            fe(Ns, ht),
            ht |= n;
        else {
            if (!(n & 1073741824))
                return e = i !== null ? i.baseLanes | n : n,
                t.lanes = t.childLanes = 1073741824,
                t.memoizedState = {
                    baseLanes: e,
                    cachePool: null,
                    transitions: null
                },
                t.updateQueue = null,
                fe(Ns, ht),
                ht |= e,
                null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            r = i !== null ? i.baseLanes : n,
            fe(Ns, ht),
            ht |= r
        }
    else
        i !== null ? (r = i.baseLanes | n,
        t.memoizedState = null) : r = n,
        fe(Ns, ht),
        ht |= r;
    return qe(e, t, s, n),
    t.child
}
function N0(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
    t.flags |= 2097152)
}
function rd(e, t, n, r, s) {
    var i = ut(n) ? Jr : Ye.current;
    return i = ei(t, i),
    $s(t, s),
    n = $f(e, t, n, r, i, s),
    r = Bf(),
    e !== null && !at ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~s,
    _n(e, t, s)) : (ve && r && Rf(t),
    t.flags |= 1,
    qe(e, t, n, s),
    t.child)
}
function tm(e, t, n, r, s) {
    if (ut(n)) {
        var i = !0;
        cl(t)
    } else
        i = !1;
    if ($s(t, s),
    t.stateNode === null)
        za(e, t),
        E0(t, n, r),
        td(t, n, r, s),
        r = !0;
    else if (e === null) {
        var o = t.stateNode
          , a = t.memoizedProps;
        o.props = a;
        var l = o.context
          , u = n.contextType;
        typeof u == "object" && u !== null ? u = At(u) : (u = ut(n) ? Jr : Ye.current,
        u = ei(t, u));
        var c = n.getDerivedStateFromProps
          , d = typeof c == "function" || typeof o.getSnapshotBeforeUpdate == "function";
        d || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== r || l !== u) && Qp(t, o, r, u),
        Gn = !1;
        var f = t.memoizedState;
        o.state = f,
        ml(t, r, o, s),
        l = t.memoizedState,
        a !== r || f !== l || lt.current || Gn ? (typeof c == "function" && (ed(t, n, c, r),
        l = t.memoizedState),
        (a = Gn || Zp(t, n, a, r, f, l, u)) ? (d || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(),
        typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()),
        typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
        t.memoizedProps = r,
        t.memoizedState = l),
        o.props = r,
        o.state = l,
        o.context = u,
        r = a) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
        r = !1)
    } else {
        o = t.stateNode,
        i0(e, t),
        a = t.memoizedProps,
        u = t.type === t.elementType ? a : zt(t.type, a),
        o.props = u,
        d = t.pendingProps,
        f = o.context,
        l = n.contextType,
        typeof l == "object" && l !== null ? l = At(l) : (l = ut(n) ? Jr : Ye.current,
        l = ei(t, l));
        var h = n.getDerivedStateFromProps;
        (c = typeof h == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== d || f !== l) && Qp(t, o, r, l),
        Gn = !1,
        f = t.memoizedState,
        o.state = f,
        ml(t, r, o, s);
        var v = t.memoizedState;
        a !== d || f !== v || lt.current || Gn ? (typeof h == "function" && (ed(t, n, h, r),
        v = t.memoizedState),
        (u = Gn || Zp(t, n, u, r, f, v, l) || !1) ? (c || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, v, l),
        typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, v, l)),
        typeof o.componentDidUpdate == "function" && (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
        t.memoizedProps = r,
        t.memoizedState = v),
        o.props = r,
        o.state = v,
        o.context = l,
        r = u) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
        r = !1)
    }
    return sd(e, t, n, r, i, s)
}
function sd(e, t, n, r, s, i) {
    N0(e, t);
    var o = (t.flags & 128) !== 0;
    if (!r && !o)
        return s && zp(t, n, !1),
        _n(e, t, i);
    r = t.stateNode,
    GC.current = t;
    var a = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1,
    e !== null && o ? (t.child = ni(t, e.child, null, i),
    t.child = ni(t, null, a, i)) : qe(e, t, a, i),
    t.memoizedState = r.state,
    s && zp(t, n, !0),
    t.child
}
function j0(e) {
    var t = e.stateNode;
    t.pendingContext ? Fp(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Fp(e, t.context, !1),
    If(e, t.containerInfo)
}
function nm(e, t, n, r, s) {
    return ti(),
    Nf(s),
    t.flags |= 256,
    qe(e, t, n, r),
    t.child
}
var id = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};
function od(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}
function M0(e, t, n) {
    var r = t.pendingProps, s = we.current, i = !1, o = (t.flags & 128) !== 0, a;
    if ((a = o) || (a = e !== null && e.memoizedState === null ? !1 : (s & 2) !== 0),
    a ? (i = !0,
    t.flags &= -129) : (e === null || e.memoizedState !== null) && (s |= 1),
    fe(we, s & 1),
    e === null)
        return qc(t),
        e = t.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
        null) : (o = r.children,
        e = r.fallback,
        i ? (r = t.mode,
        i = t.child,
        o = {
            mode: "hidden",
            children: o
        },
        !(r & 1) && i !== null ? (i.childLanes = 0,
        i.pendingProps = o) : i = tu(o, r, 0, null),
        e = Yr(e, r, n, null),
        i.return = t,
        e.return = t,
        i.sibling = e,
        t.child = i,
        t.child.memoizedState = od(n),
        t.memoizedState = id,
        e) : Hf(t, o));
    if (s = e.memoizedState,
    s !== null && (a = s.dehydrated,
    a !== null))
        return ZC(e, t, o, r, a, s, n);
    if (i) {
        i = r.fallback,
        o = t.mode,
        s = e.child,
        a = s.sibling;
        var l = {
            mode: "hidden",
            children: r.children
        };
        return !(o & 1) && t.child !== s ? (r = t.child,
        r.childLanes = 0,
        r.pendingProps = l,
        t.deletions = null) : (r = pr(s, l),
        r.subtreeFlags = s.subtreeFlags & 14680064),
        a !== null ? i = pr(a, i) : (i = Yr(i, o, n, null),
        i.flags |= 2),
        i.return = t,
        r.return = t,
        r.sibling = i,
        t.child = r,
        r = i,
        i = t.child,
        o = e.child.memoizedState,
        o = o === null ? od(n) : {
            baseLanes: o.baseLanes | n,
            cachePool: null,
            transitions: o.transitions
        },
        i.memoizedState = o,
        i.childLanes = e.childLanes & ~n,
        t.memoizedState = id,
        r
    }
    return i = e.child,
    e = i.sibling,
    r = pr(i, {
        mode: "visible",
        children: r.children
    }),
    !(t.mode & 1) && (r.lanes = n),
    r.return = t,
    r.sibling = null,
    e !== null && (n = t.deletions,
    n === null ? (t.deletions = [e],
    t.flags |= 16) : n.push(e)),
    t.child = r,
    t.memoizedState = null,
    r
}
function Hf(e, t) {
    return t = tu({
        mode: "visible",
        children: t
    }, e.mode, 0, null),
    t.return = e,
    e.child = t
}
function ya(e, t, n, r) {
    return r !== null && Nf(r),
    ni(t, e.child, null, n),
    e = Hf(t, t.pendingProps.children),
    e.flags |= 2,
    t.memoizedState = null,
    e
}
function ZC(e, t, n, r, s, i, o) {
    if (n)
        return t.flags & 256 ? (t.flags &= -257,
        r = Qu(Error(j(422))),
        ya(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child,
        t.flags |= 128,
        null) : (i = r.fallback,
        s = t.mode,
        r = tu({
            mode: "visible",
            children: r.children
        }, s, 0, null),
        i = Yr(i, s, o, null),
        i.flags |= 2,
        r.return = t,
        i.return = t,
        r.sibling = i,
        t.child = r,
        t.mode & 1 && ni(t, e.child, null, o),
        t.child.memoizedState = od(o),
        t.memoizedState = id,
        i);
    if (!(t.mode & 1))
        return ya(e, t, o, null);
    if (s.data === "$!") {
        if (r = s.nextSibling && s.nextSibling.dataset,
        r)
            var a = r.dgst;
        return r = a,
        i = Error(j(419)),
        r = Qu(i, r, void 0),
        ya(e, t, o, r)
    }
    if (a = (o & e.childLanes) !== 0,
    at || a) {
        if (r = Ve,
        r !== null) {
            switch (o & -o) {
            case 4:
                s = 2;
                break;
            case 16:
                s = 8;
                break;
            case 64:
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
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                s = 32;
                break;
            case 536870912:
                s = 268435456;
                break;
            default:
                s = 0
            }
            s = s & (r.suspendedLanes | o) ? 0 : s,
            s !== 0 && s !== i.retryLane && (i.retryLane = s,
            Pn(e, s),
            Gt(r, e, s, -1))
        }
        return Xf(),
        r = Qu(Error(j(421))),
        ya(e, t, o, r)
    }
    return s.data === "$?" ? (t.flags |= 128,
    t.child = e.child,
    t = ak.bind(null, e),
    s._reactRetry = t,
    null) : (e = i.treeContext,
    mt = cr(s.nextSibling),
    gt = t,
    ve = !0,
    Ht = null,
    e !== null && (kt[Tt++] = Sn,
    kt[Tt++] = Cn,
    kt[Tt++] = es,
    Sn = e.id,
    Cn = e.overflow,
    es = t),
    t = Hf(t, r.children),
    t.flags |= 4096,
    t)
}
function rm(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t),
    Jc(e.return, t, n)
}
function Yu(e, t, n, r, s) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: s
    } : (i.isBackwards = t,
    i.rendering = null,
    i.renderingStartTime = 0,
    i.last = r,
    i.tail = n,
    i.tailMode = s)
}
function O0(e, t, n) {
    var r = t.pendingProps
      , s = r.revealOrder
      , i = r.tail;
    if (qe(e, t, r.children, n),
    r = we.current,
    r & 2)
        r = r & 1 | 2,
        t.flags |= 128;
    else {
        if (e !== null && e.flags & 128)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && rm(e, n, t);
                else if (e.tag === 19)
                    rm(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        r &= 1
    }
    if (fe(we, r),
    !(t.mode & 1))
        t.memoizedState = null;
    else
        switch (s) {
        case "forwards":
            for (n = t.child,
            s = null; n !== null; )
                e = n.alternate,
                e !== null && gl(e) === null && (s = n),
                n = n.sibling;
            n = s,
            n === null ? (s = t.child,
            t.child = null) : (s = n.sibling,
            n.sibling = null),
            Yu(t, !1, s, n, i);
            break;
        case "backwards":
            for (n = null,
            s = t.child,
            t.child = null; s !== null; ) {
                if (e = s.alternate,
                e !== null && gl(e) === null) {
                    t.child = s;
                    break
                }
                e = s.sibling,
                s.sibling = n,
                n = s,
                s = e
            }
            Yu(t, !0, n, null, i);
            break;
        case "together":
            Yu(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
        }
    return t.child
}
function za(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null,
    t.alternate = null,
    t.flags |= 2)
}
function _n(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies),
    ns |= t.lanes,
    !(n & t.childLanes))
        return null;
    if (e !== null && t.child !== e.child)
        throw Error(j(153));
    if (t.child !== null) {
        for (e = t.child,
        n = pr(e, e.pendingProps),
        t.child = n,
        n.return = t; e.sibling !== null; )
            e = e.sibling,
            n = n.sibling = pr(e, e.pendingProps),
            n.return = t;
        n.sibling = null
    }
    return t.child
}
function QC(e, t, n) {
    switch (t.tag) {
    case 3:
        j0(t),
        ti();
        break;
    case 5:
        o0(t);
        break;
    case 1:
        ut(t.type) && cl(t);
        break;
    case 4:
        If(t, t.stateNode.containerInfo);
        break;
    case 10:
        var r = t.type._context
          , s = t.memoizedProps.value;
        fe(hl, r._currentValue),
        r._currentValue = s;
        break;
    case 13:
        if (r = t.memoizedState,
        r !== null)
            return r.dehydrated !== null ? (fe(we, we.current & 1),
            t.flags |= 128,
            null) : n & t.child.childLanes ? M0(e, t, n) : (fe(we, we.current & 1),
            e = _n(e, t, n),
            e !== null ? e.sibling : null);
        fe(we, we.current & 1);
        break;
    case 19:
        if (r = (n & t.childLanes) !== 0,
        e.flags & 128) {
            if (r)
                return O0(e, t, n);
            t.flags |= 128
        }
        if (s = t.memoizedState,
        s !== null && (s.rendering = null,
        s.tail = null,
        s.lastEffect = null),
        fe(we, we.current),
        r)
            break;
        return null;
    case 22:
    case 23:
        return t.lanes = 0,
        A0(e, t, n)
    }
    return _n(e, t, n)
}
var D0, ad, L0, I0;
D0 = function(e, t) {
    for (var n = t.child; n !== null; ) {
        if (n.tag === 5 || n.tag === 6)
            e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n,
            n = n.child;
            continue
        }
        if (n === t)
            break;
        for (; n.sibling === null; ) {
            if (n.return === null || n.return === t)
                return;
            n = n.return
        }
        n.sibling.return = n.return,
        n = n.sibling
    }
}
;
ad = function() {}
;
L0 = function(e, t, n, r) {
    var s = e.memoizedProps;
    if (s !== r) {
        e = t.stateNode,
        zr(cn.current);
        var i = null;
        switch (n) {
        case "input":
            s = Rc(e, s),
            r = Rc(e, r),
            i = [];
            break;
        case "select":
            s = Ce({}, s, {
                value: void 0
            }),
            r = Ce({}, r, {
                value: void 0
            }),
            i = [];
            break;
        case "textarea":
            s = jc(e, s),
            r = jc(e, r),
            i = [];
            break;
        default:
            typeof s.onClick != "function" && typeof r.onClick == "function" && (e.onclick = ll)
        }
        Oc(n, r);
        var o;
        n = null;
        for (u in s)
            if (!r.hasOwnProperty(u) && s.hasOwnProperty(u) && s[u] != null)
                if (u === "style") {
                    var a = s[u];
                    for (o in a)
                        a.hasOwnProperty(o) && (n || (n = {}),
                        n[o] = "")
                } else
                    u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (lo.hasOwnProperty(u) ? i || (i = []) : (i = i || []).push(u, null));
        for (u in r) {
            var l = r[u];
            if (a = s != null ? s[u] : void 0,
            r.hasOwnProperty(u) && l !== a && (l != null || a != null))
                if (u === "style")
                    if (a) {
                        for (o in a)
                            !a.hasOwnProperty(o) || l && l.hasOwnProperty(o) || (n || (n = {}),
                            n[o] = "");
                        for (o in l)
                            l.hasOwnProperty(o) && a[o] !== l[o] && (n || (n = {}),
                            n[o] = l[o])
                    } else
                        n || (i || (i = []),
                        i.push(u, n)),
                        n = l;
                else
                    u === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0,
                    a = a ? a.__html : void 0,
                    l != null && a !== l && (i = i || []).push(u, l)) : u === "children" ? typeof l != "string" && typeof l != "number" || (i = i || []).push(u, "" + l) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (lo.hasOwnProperty(u) ? (l != null && u === "onScroll" && me("scroll", e),
                    i || a === l || (i = [])) : (i = i || []).push(u, l))
        }
        n && (i = i || []).push("style", n);
        var u = i;
        (t.updateQueue = u) && (t.flags |= 4)
    }
}
;
I0 = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
}
;
function Ii(e, t) {
    if (!ve)
        switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null; )
                t.alternate !== null && (n = t),
                t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null; )
                n.alternate !== null && (r = n),
                n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
        }
}
function Ge(e) {
    var t = e.alternate !== null && e.alternate.child === e.child
      , n = 0
      , r = 0;
    if (t)
        for (var s = e.child; s !== null; )
            n |= s.lanes | s.childLanes,
            r |= s.subtreeFlags & 14680064,
            r |= s.flags & 14680064,
            s.return = e,
            s = s.sibling;
    else
        for (s = e.child; s !== null; )
            n |= s.lanes | s.childLanes,
            r |= s.subtreeFlags,
            r |= s.flags,
            s.return = e,
            s = s.sibling;
    return e.subtreeFlags |= r,
    e.childLanes = n,
    t
}
function YC(e, t, n) {
    var r = t.pendingProps;
    switch (Af(t),
    t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
        return Ge(t),
        null;
    case 1:
        return ut(t.type) && ul(),
        Ge(t),
        null;
    case 3:
        return r = t.stateNode,
        ri(),
        ge(lt),
        ge(Ye),
        Ff(),
        r.pendingContext && (r.context = r.pendingContext,
        r.pendingContext = null),
        (e === null || e.child === null) && (ma(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
        Ht !== null && (md(Ht),
        Ht = null))),
        ad(e, t),
        Ge(t),
        null;
    case 5:
        Vf(t);
        var s = zr(bo.current);
        if (n = t.type,
        e !== null && t.stateNode != null)
            L0(e, t, n, r, s),
            e.ref !== t.ref && (t.flags |= 512,
            t.flags |= 2097152);
        else {
            if (!r) {
                if (t.stateNode === null)
                    throw Error(j(166));
                return Ge(t),
                null
            }
            if (e = zr(cn.current),
            ma(t)) {
                r = t.stateNode,
                n = t.type;
                var i = t.memoizedProps;
                switch (r[an] = t,
                r[xo] = i,
                e = (t.mode & 1) !== 0,
                n) {
                case "dialog":
                    me("cancel", r),
                    me("close", r);
                    break;
                case "iframe":
                case "object":
                case "embed":
                    me("load", r);
                    break;
                case "video":
                case "audio":
                    for (s = 0; s < Hi.length; s++)
                        me(Hi[s], r);
                    break;
                case "source":
                    me("error", r);
                    break;
                case "img":
                case "image":
                case "link":
                    me("error", r),
                    me("load", r);
                    break;
                case "details":
                    me("toggle", r);
                    break;
                case "input":
                    fp(r, i),
                    me("invalid", r);
                    break;
                case "select":
                    r._wrapperState = {
                        wasMultiple: !!i.multiple
                    },
                    me("invalid", r);
                    break;
                case "textarea":
                    pp(r, i),
                    me("invalid", r)
                }
                Oc(n, i),
                s = null;
                for (var o in i)
                    if (i.hasOwnProperty(o)) {
                        var a = i[o];
                        o === "children" ? typeof a == "string" ? r.textContent !== a && (i.suppressHydrationWarning !== !0 && pa(r.textContent, a, e),
                        s = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (i.suppressHydrationWarning !== !0 && pa(r.textContent, a, e),
                        s = ["children", "" + a]) : lo.hasOwnProperty(o) && a != null && o === "onScroll" && me("scroll", r)
                    }
                switch (n) {
                case "input":
                    oa(r),
                    hp(r, i, !0);
                    break;
                case "textarea":
                    oa(r),
                    mp(r);
                    break;
                case "select":
                case "option":
                    break;
                default:
                    typeof i.onClick == "function" && (r.onclick = ll)
                }
                r = s,
                t.updateQueue = r,
                r !== null && (t.flags |= 4)
            } else {
                o = s.nodeType === 9 ? s : s.ownerDocument,
                e === "http://www.w3.org/1999/xhtml" && (e = dv(n)),
                e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"),
                e.innerHTML = "<script><\/script>",
                e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, {
                    is: r.is
                }) : (e = o.createElement(n),
                n === "select" && (o = e,
                r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n),
                e[an] = t,
                e[xo] = r,
                D0(e, t, !1, !1),
                t.stateNode = e;
                e: {
                    switch (o = Dc(n, r),
                    n) {
                    case "dialog":
                        me("cancel", e),
                        me("close", e),
                        s = r;
                        break;
                    case "iframe":
                    case "object":
                    case "embed":
                        me("load", e),
                        s = r;
                        break;
                    case "video":
                    case "audio":
                        for (s = 0; s < Hi.length; s++)
                            me(Hi[s], e);
                        s = r;
                        break;
                    case "source":
                        me("error", e),
                        s = r;
                        break;
                    case "img":
                    case "image":
                    case "link":
                        me("error", e),
                        me("load", e),
                        s = r;
                        break;
                    case "details":
                        me("toggle", e),
                        s = r;
                        break;
                    case "input":
                        fp(e, r),
                        s = Rc(e, r),
                        me("invalid", e);
                        break;
                    case "option":
                        s = r;
                        break;
                    case "select":
                        e._wrapperState = {
                            wasMultiple: !!r.multiple
                        },
                        s = Ce({}, r, {
                            value: void 0
                        }),
                        me("invalid", e);
                        break;
                    case "textarea":
                        pp(e, r),
                        s = jc(e, r),
                        me("invalid", e);
                        break;
                    default:
                        s = r
                    }
                    Oc(n, s),
                    a = s;
                    for (i in a)
                        if (a.hasOwnProperty(i)) {
                            var l = a[i];
                            i === "style" ? pv(e, l) : i === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0,
                            l != null && fv(e, l)) : i === "children" ? typeof l == "string" ? (n !== "textarea" || l !== "") && uo(e, l) : typeof l == "number" && uo(e, "" + l) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (lo.hasOwnProperty(i) ? l != null && i === "onScroll" && me("scroll", e) : l != null && mf(e, i, l, o))
                        }
                    switch (n) {
                    case "input":
                        oa(e),
                        hp(e, r, !1);
                        break;
                    case "textarea":
                        oa(e),
                        mp(e);
                        break;
                    case "option":
                        r.value != null && e.setAttribute("value", "" + yr(r.value));
                        break;
                    case "select":
                        e.multiple = !!r.multiple,
                        i = r.value,
                        i != null ? Is(e, !!r.multiple, i, !1) : r.defaultValue != null && Is(e, !!r.multiple, r.defaultValue, !0);
                        break;
                    default:
                        typeof s.onClick == "function" && (e.onclick = ll)
                    }
                    switch (n) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        r = !!r.autoFocus;
                        break e;
                    case "img":
                        r = !0;
                        break e;
                    default:
                        r = !1
                    }
                }
                r && (t.flags |= 4)
            }
            t.ref !== null && (t.flags |= 512,
            t.flags |= 2097152)
        }
        return Ge(t),
        null;
    case 6:
        if (e && t.stateNode != null)
            I0(e, t, e.memoizedProps, r);
        else {
            if (typeof r != "string" && t.stateNode === null)
                throw Error(j(166));
            if (n = zr(bo.current),
            zr(cn.current),
            ma(t)) {
                if (r = t.stateNode,
                n = t.memoizedProps,
                r[an] = t,
                (i = r.nodeValue !== n) && (e = gt,
                e !== null))
                    switch (e.tag) {
                    case 3:
                        pa(r.nodeValue, n, (e.mode & 1) !== 0);
                        break;
                    case 5:
                        e.memoizedProps.suppressHydrationWarning !== !0 && pa(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                i && (t.flags |= 4)
            } else
                r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r),
                r[an] = t,
                t.stateNode = r
        }
        return Ge(t),
        null;
    case 13:
        if (ge(we),
        r = t.memoizedState,
        e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (ve && mt !== null && t.mode & 1 && !(t.flags & 128))
                t0(),
                ti(),
                t.flags |= 98560,
                i = !1;
            else if (i = ma(t),
            r !== null && r.dehydrated !== null) {
                if (e === null) {
                    if (!i)
                        throw Error(j(318));
                    if (i = t.memoizedState,
                    i = i !== null ? i.dehydrated : null,
                    !i)
                        throw Error(j(317));
                    i[an] = t
                } else
                    ti(),
                    !(t.flags & 128) && (t.memoizedState = null),
                    t.flags |= 4;
                Ge(t),
                i = !1
            } else
                Ht !== null && (md(Ht),
                Ht = null),
                i = !0;
            if (!i)
                return t.flags & 65536 ? t : null
        }
        return t.flags & 128 ? (t.lanes = n,
        t) : (r = r !== null,
        r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192,
        t.mode & 1 && (e === null || we.current & 1 ? De === 0 && (De = 3) : Xf())),
        t.updateQueue !== null && (t.flags |= 4),
        Ge(t),
        null);
    case 4:
        return ri(),
        ad(e, t),
        e === null && yo(t.stateNode.containerInfo),
        Ge(t),
        null;
    case 10:
        return Of(t.type._context),
        Ge(t),
        null;
    case 17:
        return ut(t.type) && ul(),
        Ge(t),
        null;
    case 19:
        if (ge(we),
        i = t.memoizedState,
        i === null)
            return Ge(t),
            null;
        if (r = (t.flags & 128) !== 0,
        o = i.rendering,
        o === null)
            if (r)
                Ii(i, !1);
            else {
                if (De !== 0 || e !== null && e.flags & 128)
                    for (e = t.child; e !== null; ) {
                        if (o = gl(e),
                        o !== null) {
                            for (t.flags |= 128,
                            Ii(i, !1),
                            r = o.updateQueue,
                            r !== null && (t.updateQueue = r,
                            t.flags |= 4),
                            t.subtreeFlags = 0,
                            r = n,
                            n = t.child; n !== null; )
                                i = n,
                                e = r,
                                i.flags &= 14680066,
                                o = i.alternate,
                                o === null ? (i.childLanes = 0,
                                i.lanes = e,
                                i.child = null,
                                i.subtreeFlags = 0,
                                i.memoizedProps = null,
                                i.memoizedState = null,
                                i.updateQueue = null,
                                i.dependencies = null,
                                i.stateNode = null) : (i.childLanes = o.childLanes,
                                i.lanes = o.lanes,
                                i.child = o.child,
                                i.subtreeFlags = 0,
                                i.deletions = null,
                                i.memoizedProps = o.memoizedProps,
                                i.memoizedState = o.memoizedState,
                                i.updateQueue = o.updateQueue,
                                i.type = o.type,
                                e = o.dependencies,
                                i.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }),
                                n = n.sibling;
                            return fe(we, we.current & 1 | 2),
                            t.child
                        }
                        e = e.sibling
                    }
                i.tail !== null && Pe() > ii && (t.flags |= 128,
                r = !0,
                Ii(i, !1),
                t.lanes = 4194304)
            }
        else {
            if (!r)
                if (e = gl(o),
                e !== null) {
                    if (t.flags |= 128,
                    r = !0,
                    n = e.updateQueue,
                    n !== null && (t.updateQueue = n,
                    t.flags |= 4),
                    Ii(i, !0),
                    i.tail === null && i.tailMode === "hidden" && !o.alternate && !ve)
                        return Ge(t),
                        null
                } else
                    2 * Pe() - i.renderingStartTime > ii && n !== 1073741824 && (t.flags |= 128,
                    r = !0,
                    Ii(i, !1),
                    t.lanes = 4194304);
            i.isBackwards ? (o.sibling = t.child,
            t.child = o) : (n = i.last,
            n !== null ? n.sibling = o : t.child = o,
            i.last = o)
        }
        return i.tail !== null ? (t = i.tail,
        i.rendering = t,
        i.tail = t.sibling,
        i.renderingStartTime = Pe(),
        t.sibling = null,
        n = we.current,
        fe(we, r ? n & 1 | 2 : n & 1),
        t) : (Ge(t),
        null);
    case 22:
    case 23:
        return Yf(),
        r = t.memoizedState !== null,
        e !== null && e.memoizedState !== null !== r && (t.flags |= 8192),
        r && t.mode & 1 ? ht & 1073741824 && (Ge(t),
        t.subtreeFlags & 6 && (t.flags |= 8192)) : Ge(t),
        null;
    case 24:
        return null;
    case 25:
        return null
    }
    throw Error(j(156, t.tag))
}
function XC(e, t) {
    switch (Af(t),
    t.tag) {
    case 1:
        return ut(t.type) && ul(),
        e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 3:
        return ri(),
        ge(lt),
        ge(Ye),
        Ff(),
        e = t.flags,
        e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
        t) : null;
    case 5:
        return Vf(t),
        null;
    case 13:
        if (ge(we),
        e = t.memoizedState,
        e !== null && e.dehydrated !== null) {
            if (t.alternate === null)
                throw Error(j(340));
            ti()
        }
        return e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 19:
        return ge(we),
        null;
    case 4:
        return ri(),
        null;
    case 10:
        return Of(t.type._context),
        null;
    case 22:
    case 23:
        return Yf(),
        null;
    case 24:
        return null;
    default:
        return null
    }
}
var va = !1
  , Qe = !1
  , qC = typeof WeakSet == "function" ? WeakSet : Set
  , z = null;
function As(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function")
            try {
                n(null)
            } catch (r) {
                Ee(e, t, r)
            }
        else
            n.current = null
}
function ld(e, t, n) {
    try {
        n()
    } catch (r) {
        Ee(e, t, r)
    }
}
var sm = !1;
function JC(e, t) {
    if (Hc = il,
    e = Bv(),
    _f(e)) {
        if ("selectionStart"in e)
            var n = {
                start: e.selectionStart,
                end: e.selectionEnd
            };
        else
            e: {
                n = (n = e.ownerDocument) && n.defaultView || window;
                var r = n.getSelection && n.getSelection();
                if (r && r.rangeCount !== 0) {
                    n = r.anchorNode;
                    var s = r.anchorOffset
                      , i = r.focusNode;
                    r = r.focusOffset;
                    try {
                        n.nodeType,
                        i.nodeType
                    } catch {
                        n = null;
                        break e
                    }
                    var o = 0
                      , a = -1
                      , l = -1
                      , u = 0
                      , c = 0
                      , d = e
                      , f = null;
                    t: for (; ; ) {
                        for (var h; d !== n || s !== 0 && d.nodeType !== 3 || (a = o + s),
                        d !== i || r !== 0 && d.nodeType !== 3 || (l = o + r),
                        d.nodeType === 3 && (o += d.nodeValue.length),
                        (h = d.firstChild) !== null; )
                            f = d,
                            d = h;
                        for (; ; ) {
                            if (d === e)
                                break t;
                            if (f === n && ++u === s && (a = o),
                            f === i && ++c === r && (l = o),
                            (h = d.nextSibling) !== null)
                                break;
                            d = f,
                            f = d.parentNode
                        }
                        d = h
                    }
                    n = a === -1 || l === -1 ? null : {
                        start: a,
                        end: l
                    }
                } else
                    n = null
            }
        n = n || {
            start: 0,
            end: 0
        }
    } else
        n = null;
    for (Kc = {
        focusedElem: e,
        selectionRange: n
    },
    il = !1,
    z = t; z !== null; )
        if (t = z,
        e = t.child,
        (t.subtreeFlags & 1028) !== 0 && e !== null)
            e.return = t,
            z = e;
        else
            for (; z !== null; ) {
                t = z;
                try {
                    var v = t.alternate;
                    if (t.flags & 1024)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (v !== null) {
                                var g = v.memoizedProps
                                  , w = v.memoizedState
                                  , m = t.stateNode
                                  , p = m.getSnapshotBeforeUpdate(t.elementType === t.type ? g : zt(t.type, g), w);
                                m.__reactInternalSnapshotBeforeUpdate = p
                            }
                            break;
                        case 3:
                            var y = t.stateNode.containerInfo;
                            y.nodeType === 1 ? y.textContent = "" : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(j(163))
                        }
                } catch (S) {
                    Ee(t, t.return, S)
                }
                if (e = t.sibling,
                e !== null) {
                    e.return = t.return,
                    z = e;
                    break
                }
                z = t.return
            }
    return v = sm,
    sm = !1,
    v
}
function eo(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null,
    r !== null) {
        var s = r = r.next;
        do {
            if ((s.tag & e) === e) {
                var i = s.destroy;
                s.destroy = void 0,
                i !== void 0 && ld(t, n, i)
            }
            s = s.next
        } while (s !== r)
    }
}
function Jl(e, t) {
    if (t = t.updateQueue,
    t = t !== null ? t.lastEffect : null,
    t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}
function ud(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
        case 5:
            e = n;
            break;
        default:
            e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}
function V0(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null,
    V0(t)),
    e.child = null,
    e.deletions = null,
    e.sibling = null,
    e.tag === 5 && (t = e.stateNode,
    t !== null && (delete t[an],
    delete t[xo],
    delete t[Qc],
    delete t[DC],
    delete t[LC])),
    e.stateNode = null,
    e.return = null,
    e.dependencies = null,
    e.memoizedProps = null,
    e.memoizedState = null,
    e.pendingProps = null,
    e.stateNode = null,
    e.updateQueue = null
}
function F0(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function im(e) {
    e: for (; ; ) {
        for (; e.sibling === null; ) {
            if (e.return === null || F0(e.return))
                return null;
            e = e.return
        }
        for (e.sibling.return = e.return,
        e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
            if (e.flags & 2 || e.child === null || e.tag === 4)
                continue e;
            e.child.return = e,
            e = e.child
        }
        if (!(e.flags & 2))
            return e.stateNode
    }
}
function cd(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
        t.insertBefore(e, n)) : (t = n,
        t.appendChild(e)),
        n = n._reactRootContainer,
        n != null || t.onclick !== null || (t.onclick = ll));
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (cd(e, t, n),
        e = e.sibling; e !== null; )
            cd(e, t, n),
            e = e.sibling
}
function dd(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (dd(e, t, n),
        e = e.sibling; e !== null; )
            dd(e, t, n),
            e = e.sibling
}
var Fe = null
  , Wt = !1;
function Fn(e, t, n) {
    for (n = n.child; n !== null; )
        z0(e, t, n),
        n = n.sibling
}
function z0(e, t, n) {
    if (un && typeof un.onCommitFiberUnmount == "function")
        try {
            un.onCommitFiberUnmount(Hl, n)
        } catch {}
    switch (n.tag) {
    case 5:
        Qe || As(n, t);
    case 6:
        var r = Fe
          , s = Wt;
        Fe = null,
        Fn(e, t, n),
        Fe = r,
        Wt = s,
        Fe !== null && (Wt ? (e = Fe,
        n = n.stateNode,
        e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Fe.removeChild(n.stateNode));
        break;
    case 18:
        Fe !== null && (Wt ? (e = Fe,
        n = n.stateNode,
        e.nodeType === 8 ? Uu(e.parentNode, n) : e.nodeType === 1 && Uu(e, n),
        po(e)) : Uu(Fe, n.stateNode));
        break;
    case 4:
        r = Fe,
        s = Wt,
        Fe = n.stateNode.containerInfo,
        Wt = !0,
        Fn(e, t, n),
        Fe = r,
        Wt = s;
        break;
    case 0:
    case 11:
    case 14:
    case 15:
        if (!Qe && (r = n.updateQueue,
        r !== null && (r = r.lastEffect,
        r !== null))) {
            s = r = r.next;
            do {
                var i = s
                  , o = i.destroy;
                i = i.tag,
                o !== void 0 && (i & 2 || i & 4) && ld(n, t, o),
                s = s.next
            } while (s !== r)
        }
        Fn(e, t, n);
        break;
    case 1:
        if (!Qe && (As(n, t),
        r = n.stateNode,
        typeof r.componentWillUnmount == "function"))
            try {
                r.props = n.memoizedProps,
                r.state = n.memoizedState,
                r.componentWillUnmount()
            } catch (a) {
                Ee(n, t, a)
            }
        Fn(e, t, n);
        break;
    case 21:
        Fn(e, t, n);
        break;
    case 22:
        n.mode & 1 ? (Qe = (r = Qe) || n.memoizedState !== null,
        Fn(e, t, n),
        Qe = r) : Fn(e, t, n);
        break;
    default:
        Fn(e, t, n)
    }
}
function om(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new qC),
        t.forEach(function(r) {
            var s = lk.bind(null, e, r);
            n.has(r) || (n.add(r),
            r.then(s, s))
        })
    }
}
function Lt(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var s = n[r];
            try {
                var i = e
                  , o = t
                  , a = o;
                e: for (; a !== null; ) {
                    switch (a.tag) {
                    case 5:
                        Fe = a.stateNode,
                        Wt = !1;
                        break e;
                    case 3:
                        Fe = a.stateNode.containerInfo,
                        Wt = !0;
                        break e;
                    case 4:
                        Fe = a.stateNode.containerInfo,
                        Wt = !0;
                        break e
                    }
                    a = a.return
                }
                if (Fe === null)
                    throw Error(j(160));
                z0(i, o, s),
                Fe = null,
                Wt = !1;
                var l = s.alternate;
                l !== null && (l.return = null),
                s.return = null
            } catch (u) {
                Ee(s, t, u)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null; )
            $0(t, e),
            t = t.sibling
}
function $0(e, t) {
    var n = e.alternate
      , r = e.flags;
    switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
        if (Lt(t, e),
        en(e),
        r & 4) {
            try {
                eo(3, e, e.return),
                Jl(3, e)
            } catch (g) {
                Ee(e, e.return, g)
            }
            try {
                eo(5, e, e.return)
            } catch (g) {
                Ee(e, e.return, g)
            }
        }
        break;
    case 1:
        Lt(t, e),
        en(e),
        r & 512 && n !== null && As(n, n.return);
        break;
    case 5:
        if (Lt(t, e),
        en(e),
        r & 512 && n !== null && As(n, n.return),
        e.flags & 32) {
            var s = e.stateNode;
            try {
                uo(s, "")
            } catch (g) {
                Ee(e, e.return, g)
            }
        }
        if (r & 4 && (s = e.stateNode,
        s != null)) {
            var i = e.memoizedProps
              , o = n !== null ? n.memoizedProps : i
              , a = e.type
              , l = e.updateQueue;
            if (e.updateQueue = null,
            l !== null)
                try {
                    a === "input" && i.type === "radio" && i.name != null && uv(s, i),
                    Dc(a, o);
                    var u = Dc(a, i);
                    for (o = 0; o < l.length; o += 2) {
                        var c = l[o]
                          , d = l[o + 1];
                        c === "style" ? pv(s, d) : c === "dangerouslySetInnerHTML" ? fv(s, d) : c === "children" ? uo(s, d) : mf(s, c, d, u)
                    }
                    switch (a) {
                    case "input":
                        Ac(s, i);
                        break;
                    case "textarea":
                        cv(s, i);
                        break;
                    case "select":
                        var f = s._wrapperState.wasMultiple;
                        s._wrapperState.wasMultiple = !!i.multiple;
                        var h = i.value;
                        h != null ? Is(s, !!i.multiple, h, !1) : f !== !!i.multiple && (i.defaultValue != null ? Is(s, !!i.multiple, i.defaultValue, !0) : Is(s, !!i.multiple, i.multiple ? [] : "", !1))
                    }
                    s[xo] = i
                } catch (g) {
                    Ee(e, e.return, g)
                }
        }
        break;
    case 6:
        if (Lt(t, e),
        en(e),
        r & 4) {
            if (e.stateNode === null)
                throw Error(j(162));
            s = e.stateNode,
            i = e.memoizedProps;
            try {
                s.nodeValue = i
            } catch (g) {
                Ee(e, e.return, g)
            }
        }
        break;
    case 3:
        if (Lt(t, e),
        en(e),
        r & 4 && n !== null && n.memoizedState.isDehydrated)
            try {
                po(t.containerInfo)
            } catch (g) {
                Ee(e, e.return, g)
            }
        break;
    case 4:
        Lt(t, e),
        en(e);
        break;
    case 13:
        Lt(t, e),
        en(e),
        s = e.child,
        s.flags & 8192 && (i = s.memoizedState !== null,
        s.stateNode.isHidden = i,
        !i || s.alternate !== null && s.alternate.memoizedState !== null || (Zf = Pe())),
        r & 4 && om(e);
        break;
    case 22:
        if (c = n !== null && n.memoizedState !== null,
        e.mode & 1 ? (Qe = (u = Qe) || c,
        Lt(t, e),
        Qe = u) : Lt(t, e),
        en(e),
        r & 8192) {
            if (u = e.memoizedState !== null,
            (e.stateNode.isHidden = u) && !c && e.mode & 1)
                for (z = e,
                c = e.child; c !== null; ) {
                    for (d = z = c; z !== null; ) {
                        switch (f = z,
                        h = f.child,
                        f.tag) {
                        case 0:
                        case 11:
                        case 14:
                        case 15:
                            eo(4, f, f.return);
                            break;
                        case 1:
                            As(f, f.return);
                            var v = f.stateNode;
                            if (typeof v.componentWillUnmount == "function") {
                                r = f,
                                n = f.return;
                                try {
                                    t = r,
                                    v.props = t.memoizedProps,
                                    v.state = t.memoizedState,
                                    v.componentWillUnmount()
                                } catch (g) {
                                    Ee(r, n, g)
                                }
                            }
                            break;
                        case 5:
                            As(f, f.return);
                            break;
                        case 22:
                            if (f.memoizedState !== null) {
                                lm(d);
                                continue
                            }
                        }
                        h !== null ? (h.return = f,
                        z = h) : lm(d)
                    }
                    c = c.sibling
                }
            e: for (c = null,
            d = e; ; ) {
                if (d.tag === 5) {
                    if (c === null) {
                        c = d;
                        try {
                            s = d.stateNode,
                            u ? (i = s.style,
                            typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (a = d.stateNode,
                            l = d.memoizedProps.style,
                            o = l != null && l.hasOwnProperty("display") ? l.display : null,
                            a.style.display = hv("display", o))
                        } catch (g) {
                            Ee(e, e.return, g)
                        }
                    }
                } else if (d.tag === 6) {
                    if (c === null)
                        try {
                            d.stateNode.nodeValue = u ? "" : d.memoizedProps
                        } catch (g) {
                            Ee(e, e.return, g)
                        }
                } else if ((d.tag !== 22 && d.tag !== 23 || d.memoizedState === null || d === e) && d.child !== null) {
                    d.child.return = d,
                    d = d.child;
                    continue
                }
                if (d === e)
                    break e;
                for (; d.sibling === null; ) {
                    if (d.return === null || d.return === e)
                        break e;
                    c === d && (c = null),
                    d = d.return
                }
                c === d && (c = null),
                d.sibling.return = d.return,
                d = d.sibling
            }
        }
        break;
    case 19:
        Lt(t, e),
        en(e),
        r & 4 && om(e);
        break;
    case 21:
        break;
    default:
        Lt(t, e),
        en(e)
    }
}
function en(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null; ) {
                    if (F0(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(j(160))
            }
            switch (r.tag) {
            case 5:
                var s = r.stateNode;
                r.flags & 32 && (uo(s, ""),
                r.flags &= -33);
                var i = im(e);
                dd(e, i, s);
                break;
            case 3:
            case 4:
                var o = r.stateNode.containerInfo
                  , a = im(e);
                cd(e, a, o);
                break;
            default:
                throw Error(j(161))
            }
        } catch (l) {
            Ee(e, e.return, l)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}
function ek(e, t, n) {
    z = e,
    B0(e)
}
function B0(e, t, n) {
    for (var r = (e.mode & 1) !== 0; z !== null; ) {
        var s = z
          , i = s.child;
        if (s.tag === 22 && r) {
            var o = s.memoizedState !== null || va;
            if (!o) {
                var a = s.alternate
                  , l = a !== null && a.memoizedState !== null || Qe;
                a = va;
                var u = Qe;
                if (va = o,
                (Qe = l) && !u)
                    for (z = s; z !== null; )
                        o = z,
                        l = o.child,
                        o.tag === 22 && o.memoizedState !== null ? um(s) : l !== null ? (l.return = o,
                        z = l) : um(s);
                for (; i !== null; )
                    z = i,
                    B0(i),
                    i = i.sibling;
                z = s,
                va = a,
                Qe = u
            }
            am(e)
        } else
            s.subtreeFlags & 8772 && i !== null ? (i.return = s,
            z = i) : am(e)
    }
}
function am(e) {
    for (; z !== null; ) {
        var t = z;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772)
                    switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Qe || Jl(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !Qe)
                            if (n === null)
                                r.componentDidMount();
                            else {
                                var s = t.elementType === t.type ? n.memoizedProps : zt(t.type, n.memoizedProps);
                                r.componentDidUpdate(s, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var i = t.updateQueue;
                        i !== null && Hp(t, i, r);
                        break;
                    case 3:
                        var o = t.updateQueue;
                        if (o !== null) {
                            if (n = null,
                            t.child !== null)
                                switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                                }
                            Hp(t, o, n)
                        }
                        break;
                    case 5:
                        var a = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = a;
                            var l = t.memoizedProps;
                            switch (t.type) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                l.autoFocus && n.focus();
                                break;
                            case "img":
                                l.src && (n.src = l.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var u = t.alternate;
                            if (u !== null) {
                                var c = u.memoizedState;
                                if (c !== null) {
                                    var d = c.dehydrated;
                                    d !== null && po(d)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(j(163))
                    }
                Qe || t.flags & 512 && ud(t)
            } catch (f) {
                Ee(t, t.return, f)
            }
        }
        if (t === e) {
            z = null;
            break
        }
        if (n = t.sibling,
        n !== null) {
            n.return = t.return,
            z = n;
            break
        }
        z = t.return
    }
}
function lm(e) {
    for (; z !== null; ) {
        var t = z;
        if (t === e) {
            z = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return,
            z = n;
            break
        }
        z = t.return
    }
}
function um(e) {
    for (; z !== null; ) {
        var t = z;
        try {
            switch (t.tag) {
            case 0:
            case 11:
            case 15:
                var n = t.return;
                try {
                    Jl(4, t)
                } catch (l) {
                    Ee(t, n, l)
                }
                break;
            case 1:
                var r = t.stateNode;
                if (typeof r.componentDidMount == "function") {
                    var s = t.return;
                    try {
                        r.componentDidMount()
                    } catch (l) {
                        Ee(t, s, l)
                    }
                }
                var i = t.return;
                try {
                    ud(t)
                } catch (l) {
                    Ee(t, i, l)
                }
                break;
            case 5:
                var o = t.return;
                try {
                    ud(t)
                } catch (l) {
                    Ee(t, o, l)
                }
            }
        } catch (l) {
            Ee(t, t.return, l)
        }
        if (t === e) {
            z = null;
            break
        }
        var a = t.sibling;
        if (a !== null) {
            a.return = t.return,
            z = a;
            break
        }
        z = t.return
    }
}
var tk = Math.ceil
  , xl = jn.ReactCurrentDispatcher
  , Kf = jn.ReactCurrentOwner
  , _t = jn.ReactCurrentBatchConfig
  , ie = 0
  , Ve = null
  , Ae = null
  , Be = 0
  , ht = 0
  , Ns = _r(0)
  , De = 0
  , To = null
  , ns = 0
  , eu = 0
  , Gf = 0
  , to = null
  , ot = null
  , Zf = 0
  , ii = 1 / 0
  , xn = null
  , wl = !1
  , fd = null
  , fr = null
  , xa = !1
  , rr = null
  , bl = 0
  , no = 0
  , hd = null
  , $a = -1
  , Ba = 0;
function nt() {
    return ie & 6 ? Pe() : $a !== -1 ? $a : $a = Pe()
}
function hr(e) {
    return e.mode & 1 ? ie & 2 && Be !== 0 ? Be & -Be : VC.transition !== null ? (Ba === 0 && (Ba = Ev()),
    Ba) : (e = ce,
    e !== 0 || (e = window.event,
    e = e === void 0 ? 16 : Mv(e.type)),
    e) : 1
}
function Gt(e, t, n, r) {
    if (50 < no)
        throw no = 0,
        hd = null,
        Error(j(185));
    Bo(e, n, r),
    (!(ie & 2) || e !== Ve) && (e === Ve && (!(ie & 2) && (eu |= n),
    De === 4 && Yn(e, Be)),
    ct(e, r),
    n === 1 && ie === 0 && !(t.mode & 1) && (ii = Pe() + 500,
    Yl && Rr()))
}
function ct(e, t) {
    var n = e.callbackNode;
    VS(e, t);
    var r = sl(e, e === Ve ? Be : 0);
    if (r === 0)
        n !== null && vp(n),
        e.callbackNode = null,
        e.callbackPriority = 0;
    else if (t = r & -r,
    e.callbackPriority !== t) {
        if (n != null && vp(n),
        t === 1)
            e.tag === 0 ? IC(cm.bind(null, e)) : qv(cm.bind(null, e)),
            MC(function() {
                !(ie & 6) && Rr()
            }),
            n = null;
        else {
            switch (Pv(r)) {
            case 1:
                n = wf;
                break;
            case 4:
                n = kv;
                break;
            case 16:
                n = rl;
                break;
            case 536870912:
                n = Tv;
                break;
            default:
                n = rl
            }
            n = Y0(n, U0.bind(null, e))
        }
        e.callbackPriority = t,
        e.callbackNode = n
    }
}
function U0(e, t) {
    if ($a = -1,
    Ba = 0,
    ie & 6)
        throw Error(j(327));
    var n = e.callbackNode;
    if (Bs() && e.callbackNode !== n)
        return null;
    var r = sl(e, e === Ve ? Be : 0);
    if (r === 0)
        return null;
    if (r & 30 || r & e.expiredLanes || t)
        t = Sl(e, r);
    else {
        t = r;
        var s = ie;
        ie |= 2;
        var i = H0();
        (Ve !== e || Be !== t) && (xn = null,
        ii = Pe() + 500,
        Qr(e, t));
        do
            try {
                sk();
                break
            } catch (a) {
                W0(e, a)
            }
        while (!0);
        Mf(),
        xl.current = i,
        ie = s,
        Ae !== null ? t = 0 : (Ve = null,
        Be = 0,
        t = De)
    }
    if (t !== 0) {
        if (t === 2 && (s = zc(e),
        s !== 0 && (r = s,
        t = pd(e, s))),
        t === 1)
            throw n = To,
            Qr(e, 0),
            Yn(e, r),
            ct(e, Pe()),
            n;
        if (t === 6)
            Yn(e, r);
        else {
            if (s = e.current.alternate,
            !(r & 30) && !nk(s) && (t = Sl(e, r),
            t === 2 && (i = zc(e),
            i !== 0 && (r = i,
            t = pd(e, i))),
            t === 1))
                throw n = To,
                Qr(e, 0),
                Yn(e, r),
                ct(e, Pe()),
                n;
            switch (e.finishedWork = s,
            e.finishedLanes = r,
            t) {
            case 0:
            case 1:
                throw Error(j(345));
            case 2:
                Lr(e, ot, xn);
                break;
            case 3:
                if (Yn(e, r),
                (r & 130023424) === r && (t = Zf + 500 - Pe(),
                10 < t)) {
                    if (sl(e, 0) !== 0)
                        break;
                    if (s = e.suspendedLanes,
                    (s & r) !== r) {
                        nt(),
                        e.pingedLanes |= e.suspendedLanes & s;
                        break
                    }
                    e.timeoutHandle = Zc(Lr.bind(null, e, ot, xn), t);
                    break
                }
                Lr(e, ot, xn);
                break;
            case 4:
                if (Yn(e, r),
                (r & 4194240) === r)
                    break;
                for (t = e.eventTimes,
                s = -1; 0 < r; ) {
                    var o = 31 - Kt(r);
                    i = 1 << o,
                    o = t[o],
                    o > s && (s = o),
                    r &= ~i
                }
                if (r = s,
                r = Pe() - r,
                r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * tk(r / 1960)) - r,
                10 < r) {
                    e.timeoutHandle = Zc(Lr.bind(null, e, ot, xn), r);
                    break
                }
                Lr(e, ot, xn);
                break;
            case 5:
                Lr(e, ot, xn);
                break;
            default:
                throw Error(j(329))
            }
        }
    }
    return ct(e, Pe()),
    e.callbackNode === n ? U0.bind(null, e) : null
}
function pd(e, t) {
    var n = to;
    return e.current.memoizedState.isDehydrated && (Qr(e, t).flags |= 256),
    e = Sl(e, t),
    e !== 2 && (t = ot,
    ot = n,
    t !== null && md(t)),
    e
}
function md(e) {
    ot === null ? ot = e : ot.push.apply(ot, e)
}
function nk(e) {
    for (var t = e; ; ) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores,
            n !== null))
                for (var r = 0; r < n.length; r++) {
                    var s = n[r]
                      , i = s.getSnapshot;
                    s = s.value;
                    try {
                        if (!Yt(i(), s))
                            return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child,
        t.subtreeFlags & 16384 && n !== null)
            n.return = t,
            t = n;
        else {
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return !0;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
    }
    return !0
}
function Yn(e, t) {
    for (t &= ~Gf,
    t &= ~eu,
    e.suspendedLanes |= t,
    e.pingedLanes &= ~t,
    e = e.expirationTimes; 0 < t; ) {
        var n = 31 - Kt(t)
          , r = 1 << n;
        e[n] = -1,
        t &= ~r
    }
}
function cm(e) {
    if (ie & 6)
        throw Error(j(327));
    Bs();
    var t = sl(e, 0);
    if (!(t & 1))
        return ct(e, Pe()),
        null;
    var n = Sl(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = zc(e);
        r !== 0 && (t = r,
        n = pd(e, r))
    }
    if (n === 1)
        throw n = To,
        Qr(e, 0),
        Yn(e, t),
        ct(e, Pe()),
        n;
    if (n === 6)
        throw Error(j(345));
    return e.finishedWork = e.current.alternate,
    e.finishedLanes = t,
    Lr(e, ot, xn),
    ct(e, Pe()),
    null
}
function Qf(e, t) {
    var n = ie;
    ie |= 1;
    try {
        return e(t)
    } finally {
        ie = n,
        ie === 0 && (ii = Pe() + 500,
        Yl && Rr())
    }
}
function rs(e) {
    rr !== null && rr.tag === 0 && !(ie & 6) && Bs();
    var t = ie;
    ie |= 1;
    var n = _t.transition
      , r = ce;
    try {
        if (_t.transition = null,
        ce = 1,
        e)
            return e()
    } finally {
        ce = r,
        _t.transition = n,
        ie = t,
        !(ie & 6) && Rr()
    }
}
function Yf() {
    ht = Ns.current,
    ge(Ns)
}
function Qr(e, t) {
    e.finishedWork = null,
    e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1,
    jC(n)),
    Ae !== null)
        for (n = Ae.return; n !== null; ) {
            var r = n;
            switch (Af(r),
            r.tag) {
            case 1:
                r = r.type.childContextTypes,
                r != null && ul();
                break;
            case 3:
                ri(),
                ge(lt),
                ge(Ye),
                Ff();
                break;
            case 5:
                Vf(r);
                break;
            case 4:
                ri();
                break;
            case 13:
                ge(we);
                break;
            case 19:
                ge(we);
                break;
            case 10:
                Of(r.type._context);
                break;
            case 22:
            case 23:
                Yf()
            }
            n = n.return
        }
    if (Ve = e,
    Ae = e = pr(e.current, null),
    Be = ht = t,
    De = 0,
    To = null,
    Gf = eu = ns = 0,
    ot = to = null,
    Fr !== null) {
        for (t = 0; t < Fr.length; t++)
            if (n = Fr[t],
            r = n.interleaved,
            r !== null) {
                n.interleaved = null;
                var s = r.next
                  , i = n.pending;
                if (i !== null) {
                    var o = i.next;
                    i.next = s,
                    r.next = o
                }
                n.pending = r
            }
        Fr = null
    }
    return e
}
function W0(e, t) {
    do {
        var n = Ae;
        try {
            if (Mf(),
            Va.current = vl,
            yl) {
                for (var r = Se.memoizedState; r !== null; ) {
                    var s = r.queue;
                    s !== null && (s.pending = null),
                    r = r.next
                }
                yl = !1
            }
            if (ts = 0,
            Ie = Me = Se = null,
            Ji = !1,
            So = 0,
            Kf.current = null,
            n === null || n.return === null) {
                De = 1,
                To = t,
                Ae = null;
                break
            }
            e: {
                var i = e
                  , o = n.return
                  , a = n
                  , l = t;
                if (t = Be,
                a.flags |= 32768,
                l !== null && typeof l == "object" && typeof l.then == "function") {
                    var u = l
                      , c = a
                      , d = c.tag;
                    if (!(c.mode & 1) && (d === 0 || d === 11 || d === 15)) {
                        var f = c.alternate;
                        f ? (c.updateQueue = f.updateQueue,
                        c.memoizedState = f.memoizedState,
                        c.lanes = f.lanes) : (c.updateQueue = null,
                        c.memoizedState = null)
                    }
                    var h = Xp(o);
                    if (h !== null) {
                        h.flags &= -257,
                        qp(h, o, a, i, t),
                        h.mode & 1 && Yp(i, u, t),
                        t = h,
                        l = u;
                        var v = t.updateQueue;
                        if (v === null) {
                            var g = new Set;
                            g.add(l),
                            t.updateQueue = g
                        } else
                            v.add(l);
                        break e
                    } else {
                        if (!(t & 1)) {
                            Yp(i, u, t),
                            Xf();
                            break e
                        }
                        l = Error(j(426))
                    }
                } else if (ve && a.mode & 1) {
                    var w = Xp(o);
                    if (w !== null) {
                        !(w.flags & 65536) && (w.flags |= 256),
                        qp(w, o, a, i, t),
                        Nf(si(l, a));
                        break e
                    }
                }
                i = l = si(l, a),
                De !== 4 && (De = 2),
                to === null ? to = [i] : to.push(i),
                i = o;
                do {
                    switch (i.tag) {
                    case 3:
                        i.flags |= 65536,
                        t &= -t,
                        i.lanes |= t;
                        var m = P0(i, l, t);
                        Wp(i, m);
                        break e;
                    case 1:
                        a = l;
                        var p = i.type
                          , y = i.stateNode;
                        if (!(i.flags & 128) && (typeof p.getDerivedStateFromError == "function" || y !== null && typeof y.componentDidCatch == "function" && (fr === null || !fr.has(y)))) {
                            i.flags |= 65536,
                            t &= -t,
                            i.lanes |= t;
                            var S = _0(i, a, t);
                            Wp(i, S);
                            break e
                        }
                    }
                    i = i.return
                } while (i !== null)
            }
            G0(n)
        } catch (C) {
            t = C,
            Ae === n && n !== null && (Ae = n = n.return);
            continue
        }
        break
    } while (!0)
}
function H0() {
    var e = xl.current;
    return xl.current = vl,
    e === null ? vl : e
}
function Xf() {
    (De === 0 || De === 3 || De === 2) && (De = 4),
    Ve === null || !(ns & 268435455) && !(eu & 268435455) || Yn(Ve, Be)
}
function Sl(e, t) {
    var n = ie;
    ie |= 2;
    var r = H0();
    (Ve !== e || Be !== t) && (xn = null,
    Qr(e, t));
    do
        try {
            rk();
            break
        } catch (s) {
            W0(e, s)
        }
    while (!0);
    if (Mf(),
    ie = n,
    xl.current = r,
    Ae !== null)
        throw Error(j(261));
    return Ve = null,
    Be = 0,
    De
}
function rk() {
    for (; Ae !== null; )
        K0(Ae)
}
function sk() {
    for (; Ae !== null && !RS(); )
        K0(Ae)
}
function K0(e) {
    var t = Q0(e.alternate, e, ht);
    e.memoizedProps = e.pendingProps,
    t === null ? G0(e) : Ae = t,
    Kf.current = null
}
function G0(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return,
        t.flags & 32768) {
            if (n = XC(n, t),
            n !== null) {
                n.flags &= 32767,
                Ae = n;
                return
            }
            if (e !== null)
                e.flags |= 32768,
                e.subtreeFlags = 0,
                e.deletions = null;
            else {
                De = 6,
                Ae = null;
                return
            }
        } else if (n = YC(n, t, ht),
        n !== null) {
            Ae = n;
            return
        }
        if (t = t.sibling,
        t !== null) {
            Ae = t;
            return
        }
        Ae = t = e
    } while (t !== null);
    De === 0 && (De = 5)
}
function Lr(e, t, n) {
    var r = ce
      , s = _t.transition;
    try {
        _t.transition = null,
        ce = 1,
        ik(e, t, n, r)
    } finally {
        _t.transition = s,
        ce = r
    }
    return null
}
function ik(e, t, n, r) {
    do
        Bs();
    while (rr !== null);
    if (ie & 6)
        throw Error(j(327));
    n = e.finishedWork;
    var s = e.finishedLanes;
    if (n === null)
        return null;
    if (e.finishedWork = null,
    e.finishedLanes = 0,
    n === e.current)
        throw Error(j(177));
    e.callbackNode = null,
    e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (FS(e, i),
    e === Ve && (Ae = Ve = null,
    Be = 0),
    !(n.subtreeFlags & 2064) && !(n.flags & 2064) || xa || (xa = !0,
    Y0(rl, function() {
        return Bs(),
        null
    })),
    i = (n.flags & 15990) !== 0,
    n.subtreeFlags & 15990 || i) {
        i = _t.transition,
        _t.transition = null;
        var o = ce;
        ce = 1;
        var a = ie;
        ie |= 4,
        Kf.current = null,
        JC(e, n),
        $0(n, e),
        TC(Kc),
        il = !!Hc,
        Kc = Hc = null,
        e.current = n,
        ek(n),
        AS(),
        ie = a,
        ce = o,
        _t.transition = i
    } else
        e.current = n;
    if (xa && (xa = !1,
    rr = e,
    bl = s),
    i = e.pendingLanes,
    i === 0 && (fr = null),
    MS(n.stateNode),
    ct(e, Pe()),
    t !== null)
        for (r = e.onRecoverableError,
        n = 0; n < t.length; n++)
            s = t[n],
            r(s.value, {
                componentStack: s.stack,
                digest: s.digest
            });
    if (wl)
        throw wl = !1,
        e = fd,
        fd = null,
        e;
    return bl & 1 && e.tag !== 0 && Bs(),
    i = e.pendingLanes,
    i & 1 ? e === hd ? no++ : (no = 0,
    hd = e) : no = 0,
    Rr(),
    null
}
function Bs() {
    if (rr !== null) {
        var e = Pv(bl)
          , t = _t.transition
          , n = ce;
        try {
            if (_t.transition = null,
            ce = 16 > e ? 16 : e,
            rr === null)
                var r = !1;
            else {
                if (e = rr,
                rr = null,
                bl = 0,
                ie & 6)
                    throw Error(j(331));
                var s = ie;
                for (ie |= 4,
                z = e.current; z !== null; ) {
                    var i = z
                      , o = i.child;
                    if (z.flags & 16) {
                        var a = i.deletions;
                        if (a !== null) {
                            for (var l = 0; l < a.length; l++) {
                                var u = a[l];
                                for (z = u; z !== null; ) {
                                    var c = z;
                                    switch (c.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        eo(8, c, i)
                                    }
                                    var d = c.child;
                                    if (d !== null)
                                        d.return = c,
                                        z = d;
                                    else
                                        for (; z !== null; ) {
                                            c = z;
                                            var f = c.sibling
                                              , h = c.return;
                                            if (V0(c),
                                            c === u) {
                                                z = null;
                                                break
                                            }
                                            if (f !== null) {
                                                f.return = h,
                                                z = f;
                                                break
                                            }
                                            z = h
                                        }
                                }
                            }
                            var v = i.alternate;
                            if (v !== null) {
                                var g = v.child;
                                if (g !== null) {
                                    v.child = null;
                                    do {
                                        var w = g.sibling;
                                        g.sibling = null,
                                        g = w
                                    } while (g !== null)
                                }
                            }
                            z = i
                        }
                    }
                    if (i.subtreeFlags & 2064 && o !== null)
                        o.return = i,
                        z = o;
                    else
                        e: for (; z !== null; ) {
                            if (i = z,
                            i.flags & 2048)
                                switch (i.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    eo(9, i, i.return)
                                }
                            var m = i.sibling;
                            if (m !== null) {
                                m.return = i.return,
                                z = m;
                                break e
                            }
                            z = i.return
                        }
                }
                var p = e.current;
                for (z = p; z !== null; ) {
                    o = z;
                    var y = o.child;
                    if (o.subtreeFlags & 2064 && y !== null)
                        y.return = o,
                        z = y;
                    else
                        e: for (o = p; z !== null; ) {
                            if (a = z,
                            a.flags & 2048)
                                try {
                                    switch (a.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Jl(9, a)
                                    }
                                } catch (C) {
                                    Ee(a, a.return, C)
                                }
                            if (a === o) {
                                z = null;
                                break e
                            }
                            var S = a.sibling;
                            if (S !== null) {
                                S.return = a.return,
                                z = S;
                                break e
                            }
                            z = a.return
                        }
                }
                if (ie = s,
                Rr(),
                un && typeof un.onPostCommitFiberRoot == "function")
                    try {
                        un.onPostCommitFiberRoot(Hl, e)
                    } catch {}
                r = !0
            }
            return r
        } finally {
            ce = n,
            _t.transition = t
        }
    }
    return !1
}
function dm(e, t, n) {
    t = si(n, t),
    t = P0(e, t, 1),
    e = dr(e, t, 1),
    t = nt(),
    e !== null && (Bo(e, 1, t),
    ct(e, t))
}
function Ee(e, t, n) {
    if (e.tag === 3)
        dm(e, e, n);
    else
        for (; t !== null; ) {
            if (t.tag === 3) {
                dm(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (fr === null || !fr.has(r))) {
                    e = si(n, e),
                    e = _0(t, e, 1),
                    t = dr(t, e, 1),
                    e = nt(),
                    t !== null && (Bo(t, 1, e),
                    ct(t, e));
                    break
                }
            }
            t = t.return
        }
}
function ok(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
    t = nt(),
    e.pingedLanes |= e.suspendedLanes & n,
    Ve === e && (Be & n) === n && (De === 4 || De === 3 && (Be & 130023424) === Be && 500 > Pe() - Zf ? Qr(e, 0) : Gf |= n),
    ct(e, t)
}
function Z0(e, t) {
    t === 0 && (e.mode & 1 ? (t = ua,
    ua <<= 1,
    !(ua & 130023424) && (ua = 4194304)) : t = 1);
    var n = nt();
    e = Pn(e, t),
    e !== null && (Bo(e, t, n),
    ct(e, n))
}
function ak(e) {
    var t = e.memoizedState
      , n = 0;
    t !== null && (n = t.retryLane),
    Z0(e, n)
}
function lk(e, t) {
    var n = 0;
    switch (e.tag) {
    case 13:
        var r = e.stateNode
          , s = e.memoizedState;
        s !== null && (n = s.retryLane);
        break;
    case 19:
        r = e.stateNode;
        break;
    default:
        throw Error(j(314))
    }
    r !== null && r.delete(t),
    Z0(e, n)
}
var Q0;
Q0 = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || lt.current)
            at = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128))
                return at = !1,
                QC(e, t, n);
            at = !!(e.flags & 131072)
        }
    else
        at = !1,
        ve && t.flags & 1048576 && Jv(t, fl, t.index);
    switch (t.lanes = 0,
    t.tag) {
    case 2:
        var r = t.type;
        za(e, t),
        e = t.pendingProps;
        var s = ei(t, Ye.current);
        $s(t, n),
        s = $f(null, t, r, e, s, n);
        var i = Bf();
        return t.flags |= 1,
        typeof s == "object" && s !== null && typeof s.render == "function" && s.$$typeof === void 0 ? (t.tag = 1,
        t.memoizedState = null,
        t.updateQueue = null,
        ut(r) ? (i = !0,
        cl(t)) : i = !1,
        t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null,
        Lf(t),
        s.updater = ql,
        t.stateNode = s,
        s._reactInternals = t,
        td(t, r, e, n),
        t = sd(null, t, r, !0, i, n)) : (t.tag = 0,
        ve && i && Rf(t),
        qe(null, t, s, n),
        t = t.child),
        t;
    case 16:
        r = t.elementType;
        e: {
            switch (za(e, t),
            e = t.pendingProps,
            s = r._init,
            r = s(r._payload),
            t.type = r,
            s = t.tag = ck(r),
            e = zt(r, e),
            s) {
            case 0:
                t = rd(null, t, r, e, n);
                break e;
            case 1:
                t = tm(null, t, r, e, n);
                break e;
            case 11:
                t = Jp(null, t, r, e, n);
                break e;
            case 14:
                t = em(null, t, r, zt(r.type, e), n);
                break e
            }
            throw Error(j(306, r, ""))
        }
        return t;
    case 0:
        return r = t.type,
        s = t.pendingProps,
        s = t.elementType === r ? s : zt(r, s),
        rd(e, t, r, s, n);
    case 1:
        return r = t.type,
        s = t.pendingProps,
        s = t.elementType === r ? s : zt(r, s),
        tm(e, t, r, s, n);
    case 3:
        e: {
            if (j0(t),
            e === null)
                throw Error(j(387));
            r = t.pendingProps,
            i = t.memoizedState,
            s = i.element,
            i0(e, t),
            ml(t, r, null, n);
            var o = t.memoizedState;
            if (r = o.element,
            i.isDehydrated)
                if (i = {
                    element: r,
                    isDehydrated: !1,
                    cache: o.cache,
                    pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
                    transitions: o.transitions
                },
                t.updateQueue.baseState = i,
                t.memoizedState = i,
                t.flags & 256) {
                    s = si(Error(j(423)), t),
                    t = nm(e, t, r, n, s);
                    break e
                } else if (r !== s) {
                    s = si(Error(j(424)), t),
                    t = nm(e, t, r, n, s);
                    break e
                } else
                    for (mt = cr(t.stateNode.containerInfo.firstChild),
                    gt = t,
                    ve = !0,
                    Ht = null,
                    n = r0(t, null, r, n),
                    t.child = n; n; )
                        n.flags = n.flags & -3 | 4096,
                        n = n.sibling;
            else {
                if (ti(),
                r === s) {
                    t = _n(e, t, n);
                    break e
                }
                qe(e, t, r, n)
            }
            t = t.child
        }
        return t;
    case 5:
        return o0(t),
        e === null && qc(t),
        r = t.type,
        s = t.pendingProps,
        i = e !== null ? e.memoizedProps : null,
        o = s.children,
        Gc(r, s) ? o = null : i !== null && Gc(r, i) && (t.flags |= 32),
        N0(e, t),
        qe(e, t, o, n),
        t.child;
    case 6:
        return e === null && qc(t),
        null;
    case 13:
        return M0(e, t, n);
    case 4:
        return If(t, t.stateNode.containerInfo),
        r = t.pendingProps,
        e === null ? t.child = ni(t, null, r, n) : qe(e, t, r, n),
        t.child;
    case 11:
        return r = t.type,
        s = t.pendingProps,
        s = t.elementType === r ? s : zt(r, s),
        Jp(e, t, r, s, n);
    case 7:
        return qe(e, t, t.pendingProps, n),
        t.child;
    case 8:
        return qe(e, t, t.pendingProps.children, n),
        t.child;
    case 12:
        return qe(e, t, t.pendingProps.children, n),
        t.child;
    case 10:
        e: {
            if (r = t.type._context,
            s = t.pendingProps,
            i = t.memoizedProps,
            o = s.value,
            fe(hl, r._currentValue),
            r._currentValue = o,
            i !== null)
                if (Yt(i.value, o)) {
                    if (i.children === s.children && !lt.current) {
                        t = _n(e, t, n);
                        break e
                    }
                } else
                    for (i = t.child,
                    i !== null && (i.return = t); i !== null; ) {
                        var a = i.dependencies;
                        if (a !== null) {
                            o = i.child;
                            for (var l = a.firstContext; l !== null; ) {
                                if (l.context === r) {
                                    if (i.tag === 1) {
                                        l = kn(-1, n & -n),
                                        l.tag = 2;
                                        var u = i.updateQueue;
                                        if (u !== null) {
                                            u = u.shared;
                                            var c = u.pending;
                                            c === null ? l.next = l : (l.next = c.next,
                                            c.next = l),
                                            u.pending = l
                                        }
                                    }
                                    i.lanes |= n,
                                    l = i.alternate,
                                    l !== null && (l.lanes |= n),
                                    Jc(i.return, n, t),
                                    a.lanes |= n;
                                    break
                                }
                                l = l.next
                            }
                        } else if (i.tag === 10)
                            o = i.type === t.type ? null : i.child;
                        else if (i.tag === 18) {
                            if (o = i.return,
                            o === null)
                                throw Error(j(341));
                            o.lanes |= n,
                            a = o.alternate,
                            a !== null && (a.lanes |= n),
                            Jc(o, n, t),
                            o = i.sibling
                        } else
                            o = i.child;
                        if (o !== null)
                            o.return = i;
                        else
                            for (o = i; o !== null; ) {
                                if (o === t) {
                                    o = null;
                                    break
                                }
                                if (i = o.sibling,
                                i !== null) {
                                    i.return = o.return,
                                    o = i;
                                    break
                                }
                                o = o.return
                            }
                        i = o
                    }
            qe(e, t, s.children, n),
            t = t.child
        }
        return t;
    case 9:
        return s = t.type,
        r = t.pendingProps.children,
        $s(t, n),
        s = At(s),
        r = r(s),
        t.flags |= 1,
        qe(e, t, r, n),
        t.child;
    case 14:
        return r = t.type,
        s = zt(r, t.pendingProps),
        s = zt(r.type, s),
        em(e, t, r, s, n);
    case 15:
        return R0(e, t, t.type, t.pendingProps, n);
    case 17:
        return r = t.type,
        s = t.pendingProps,
        s = t.elementType === r ? s : zt(r, s),
        za(e, t),
        t.tag = 1,
        ut(r) ? (e = !0,
        cl(t)) : e = !1,
        $s(t, n),
        E0(t, r, s),
        td(t, r, s, n),
        sd(null, t, r, !0, e, n);
    case 19:
        return O0(e, t, n);
    case 22:
        return A0(e, t, n)
    }
    throw Error(j(156, t.tag))
}
;
function Y0(e, t) {
    return Cv(e, t)
}
function uk(e, t, n, r) {
    this.tag = e,
    this.key = n,
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
    this.index = 0,
    this.ref = null,
    this.pendingProps = t,
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
    this.mode = r,
    this.subtreeFlags = this.flags = 0,
    this.deletions = null,
    this.childLanes = this.lanes = 0,
    this.alternate = null
}
function Et(e, t, n, r) {
    return new uk(e,t,n,r)
}
function qf(e) {
    return e = e.prototype,
    !(!e || !e.isReactComponent)
}
function ck(e) {
    if (typeof e == "function")
        return qf(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof,
        e === yf)
            return 11;
        if (e === vf)
            return 14
    }
    return 2
}
function pr(e, t) {
    var n = e.alternate;
    return n === null ? (n = Et(e.tag, t, e.key, e.mode),
    n.elementType = e.elementType,
    n.type = e.type,
    n.stateNode = e.stateNode,
    n.alternate = e,
    e.alternate = n) : (n.pendingProps = t,
    n.type = e.type,
    n.flags = 0,
    n.subtreeFlags = 0,
    n.deletions = null),
    n.flags = e.flags & 14680064,
    n.childLanes = e.childLanes,
    n.lanes = e.lanes,
    n.child = e.child,
    n.memoizedProps = e.memoizedProps,
    n.memoizedState = e.memoizedState,
    n.updateQueue = e.updateQueue,
    t = e.dependencies,
    n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    },
    n.sibling = e.sibling,
    n.index = e.index,
    n.ref = e.ref,
    n
}
function Ua(e, t, n, r, s, i) {
    var o = 2;
    if (r = e,
    typeof e == "function")
        qf(e) && (o = 1);
    else if (typeof e == "string")
        o = 5;
    else
        e: switch (e) {
        case bs:
            return Yr(n.children, s, i, t);
        case gf:
            o = 8,
            s |= 8;
            break;
        case Tc:
            return e = Et(12, n, t, s | 2),
            e.elementType = Tc,
            e.lanes = i,
            e;
        case Ec:
            return e = Et(13, n, t, s),
            e.elementType = Ec,
            e.lanes = i,
            e;
        case Pc:
            return e = Et(19, n, t, s),
            e.elementType = Pc,
            e.lanes = i,
            e;
        case ov:
            return tu(n, s, i, t);
        default:
            if (typeof e == "object" && e !== null)
                switch (e.$$typeof) {
                case sv:
                    o = 10;
                    break e;
                case iv:
                    o = 9;
                    break e;
                case yf:
                    o = 11;
                    break e;
                case vf:
                    o = 14;
                    break e;
                case Kn:
                    o = 16,
                    r = null;
                    break e
                }
            throw Error(j(130, e == null ? e : typeof e, ""))
        }
    return t = Et(o, n, t, s),
    t.elementType = e,
    t.type = r,
    t.lanes = i,
    t
}
function Yr(e, t, n, r) {
    return e = Et(7, e, r, t),
    e.lanes = n,
    e
}
function tu(e, t, n, r) {
    return e = Et(22, e, r, t),
    e.elementType = ov,
    e.lanes = n,
    e.stateNode = {
        isHidden: !1
    },
    e
}
function Xu(e, t, n) {
    return e = Et(6, e, null, t),
    e.lanes = n,
    e
}
function qu(e, t, n) {
    return t = Et(4, e.children !== null ? e.children : [], e.key, t),
    t.lanes = n,
    t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    },
    t
}
function dk(e, t, n, r, s) {
    this.tag = t,
    this.containerInfo = e,
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
    this.timeoutHandle = -1,
    this.callbackNode = this.pendingContext = this.context = null,
    this.callbackPriority = 0,
    this.eventTimes = ju(0),
    this.expirationTimes = ju(-1),
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
    this.entanglements = ju(0),
    this.identifierPrefix = r,
    this.onRecoverableError = s,
    this.mutableSourceEagerHydrationData = null
}
function Jf(e, t, n, r, s, i, o, a, l) {
    return e = new dk(e,t,n,a,l),
    t === 1 ? (t = 1,
    i === !0 && (t |= 8)) : t = 0,
    i = Et(3, null, null, t),
    e.current = i,
    i.stateNode = e,
    i.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    },
    Lf(i),
    e
}
function fk(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: ws,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}
function X0(e) {
    if (!e)
        return vr;
    e = e._reactInternals;
    e: {
        if (as(e) !== e || e.tag !== 1)
            throw Error(j(170));
        var t = e;
        do {
            switch (t.tag) {
            case 3:
                t = t.stateNode.context;
                break e;
            case 1:
                if (ut(t.type)) {
                    t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                    break e
                }
            }
            t = t.return
        } while (t !== null);
        throw Error(j(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (ut(n))
            return Xv(e, n, t)
    }
    return t
}
function q0(e, t, n, r, s, i, o, a, l) {
    return e = Jf(n, r, !0, e, s, i, o, a, l),
    e.context = X0(null),
    n = e.current,
    r = nt(),
    s = hr(n),
    i = kn(r, s),
    i.callback = t ?? null,
    dr(n, i, s),
    e.current.lanes = s,
    Bo(e, s, r),
    ct(e, r),
    e
}
function nu(e, t, n, r) {
    var s = t.current
      , i = nt()
      , o = hr(s);
    return n = X0(n),
    t.context === null ? t.context = n : t.pendingContext = n,
    t = kn(i, o),
    t.payload = {
        element: e
    },
    r = r === void 0 ? null : r,
    r !== null && (t.callback = r),
    e = dr(s, t, o),
    e !== null && (Gt(e, s, o, i),
    Ia(e, s, o)),
    o
}
function Cl(e) {
    if (e = e.current,
    !e.child)
        return null;
    switch (e.child.tag) {
    case 5:
        return e.child.stateNode;
    default:
        return e.child.stateNode
    }
}
function fm(e, t) {
    if (e = e.memoizedState,
    e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}
function eh(e, t) {
    fm(e, t),
    (e = e.alternate) && fm(e, t)
}
function hk() {
    return null
}
var J0 = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
}
;
function th(e) {
    this._internalRoot = e
}
ru.prototype.render = th.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null)
        throw Error(j(409));
    nu(e, t, null, null)
}
;
ru.prototype.unmount = th.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        rs(function() {
            nu(null, e, null, null)
        }),
        t[En] = null
    }
}
;
function ru(e) {
    this._internalRoot = e
}
ru.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = Av();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < Qn.length && t !== 0 && t < Qn[n].priority; n++)
            ;
        Qn.splice(n, 0, e),
        n === 0 && jv(e)
    }
}
;
function nh(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function su(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function hm() {}
function pk(e, t, n, r, s) {
    if (s) {
        if (typeof r == "function") {
            var i = r;
            r = function() {
                var u = Cl(o);
                i.call(u)
            }
        }
        var o = q0(t, r, e, 0, null, !1, !1, "", hm);
        return e._reactRootContainer = o,
        e[En] = o.current,
        yo(e.nodeType === 8 ? e.parentNode : e),
        rs(),
        o
    }
    for (; s = e.lastChild; )
        e.removeChild(s);
    if (typeof r == "function") {
        var a = r;
        r = function() {
            var u = Cl(l);
            a.call(u)
        }
    }
    var l = Jf(e, 0, !1, null, null, !1, !1, "", hm);
    return e._reactRootContainer = l,
    e[En] = l.current,
    yo(e.nodeType === 8 ? e.parentNode : e),
    rs(function() {
        nu(t, l, n, r)
    }),
    l
}
function iu(e, t, n, r, s) {
    var i = n._reactRootContainer;
    if (i) {
        var o = i;
        if (typeof s == "function") {
            var a = s;
            s = function() {
                var l = Cl(o);
                a.call(l)
            }
        }
        nu(t, o, e, s)
    } else
        o = pk(n, t, e, s, r);
    return Cl(o)
}
_v = function(e) {
    switch (e.tag) {
    case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
            var n = Wi(t.pendingLanes);
            n !== 0 && (bf(t, n | 1),
            ct(t, Pe()),
            !(ie & 6) && (ii = Pe() + 500,
            Rr()))
        }
        break;
    case 13:
        rs(function() {
            var r = Pn(e, 1);
            if (r !== null) {
                var s = nt();
                Gt(r, e, 1, s)
            }
        }),
        eh(e, 1)
    }
}
;
Sf = function(e) {
    if (e.tag === 13) {
        var t = Pn(e, 134217728);
        if (t !== null) {
            var n = nt();
            Gt(t, e, 134217728, n)
        }
        eh(e, 134217728)
    }
}
;
Rv = function(e) {
    if (e.tag === 13) {
        var t = hr(e)
          , n = Pn(e, t);
        if (n !== null) {
            var r = nt();
            Gt(n, e, t, r)
        }
        eh(e, t)
    }
}
;
Av = function() {
    return ce
}
;
Nv = function(e, t) {
    var n = ce;
    try {
        return ce = e,
        t()
    } finally {
        ce = n
    }
}
;
Ic = function(e, t, n) {
    switch (t) {
    case "input":
        if (Ac(e, n),
        t = n.name,
        n.type === "radio" && t != null) {
            for (n = e; n.parentNode; )
                n = n.parentNode;
            for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
            t = 0; t < n.length; t++) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                    var s = Ql(r);
                    if (!s)
                        throw Error(j(90));
                    lv(r),
                    Ac(r, s)
                }
            }
        }
        break;
    case "textarea":
        cv(e, n);
        break;
    case "select":
        t = n.value,
        t != null && Is(e, !!n.multiple, t, !1)
    }
}
;
yv = Qf;
vv = rs;
var mk = {
    usingClientEntryPoint: !1,
    Events: [Wo, Ts, Ql, mv, gv, Qf]
}
  , Vi = {
    findFiberByHostInstance: Vr,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom"
}
  , gk = {
    bundleType: Vi.bundleType,
    version: Vi.version,
    rendererPackageName: Vi.rendererPackageName,
    rendererConfig: Vi.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: jn.ReactCurrentDispatcher,
    findHostInstanceByFiber: function(e) {
        return e = bv(e),
        e === null ? null : e.stateNode
    },
    findFiberByHostInstance: Vi.findFiberByHostInstance || hk,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var wa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!wa.isDisabled && wa.supportsFiber)
        try {
            Hl = wa.inject(gk),
            un = wa
        } catch {}
}
wt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = mk;
wt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!nh(t))
        throw Error(j(200));
    return fk(e, t, null, n)
}
;
wt.createRoot = function(e, t) {
    if (!nh(e))
        throw Error(j(299));
    var n = !1
      , r = ""
      , s = J0;
    return t != null && (t.unstable_strictMode === !0 && (n = !0),
    t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
    t.onRecoverableError !== void 0 && (s = t.onRecoverableError)),
    t = Jf(e, 1, !1, null, null, n, !1, r, s),
    e[En] = t.current,
    yo(e.nodeType === 8 ? e.parentNode : e),
    new th(t)
}
;
wt.findDOMNode = function(e) {
    if (e == null)
        return null;
    if (e.nodeType === 1)
        return e;
    var t = e._reactInternals;
    if (t === void 0)
        throw typeof e.render == "function" ? Error(j(188)) : (e = Object.keys(e).join(","),
        Error(j(268, e)));
    return e = bv(t),
    e = e === null ? null : e.stateNode,
    e
}
;
wt.flushSync = function(e) {
    return rs(e)
}
;
wt.hydrate = function(e, t, n) {
    if (!su(t))
        throw Error(j(200));
    return iu(null, e, t, !0, n)
}
;
wt.hydrateRoot = function(e, t, n) {
    if (!nh(e))
        throw Error(j(405));
    var r = n != null && n.hydratedSources || null
      , s = !1
      , i = ""
      , o = J0;
    if (n != null && (n.unstable_strictMode === !0 && (s = !0),
    n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
    n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
    t = q0(t, null, e, 1, n ?? null, s, !1, i, o),
    e[En] = t.current,
    yo(e),
    r)
        for (e = 0; e < r.length; e++)
            n = r[e],
            s = n._getVersion,
            s = s(n._source),
            t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, s] : t.mutableSourceEagerHydrationData.push(n, s);
    return new ru(t)
}
;
wt.render = function(e, t, n) {
    if (!su(t))
        throw Error(j(200));
    return iu(null, e, t, !1, n)
}
;
wt.unmountComponentAtNode = function(e) {
    if (!su(e))
        throw Error(j(40));
    return e._reactRootContainer ? (rs(function() {
        iu(null, null, e, !1, function() {
            e._reactRootContainer = null,
            e[En] = null
        })
    }),
    !0) : !1
}
;
wt.unstable_batchedUpdates = Qf;
wt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!su(n))
        throw Error(j(200));
    if (e == null || e._reactInternals === void 0)
        throw Error(j(38));
    return iu(e, t, n, !1, r)
}
;
wt.version = "18.3.1-next-f1338f8080-20240426";
function ex() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ex)
        } catch (e) {
            console.error(e)
        }
}
ex(),
ev.exports = wt;
var Ko = ev.exports;
const tx = $y(Ko);
var nx, pm = Ko;
nx = pm.createRoot,
pm.hydrateRoot;
var ou = class {
    constructor() {
        this.listeners = new Set,
        this.subscribe = this.subscribe.bind(this)
    }
    subscribe(e) {
        return this.listeners.add(e),
        this.onSubscribe(),
        () => {
            this.listeners.delete(e),
            this.onUnsubscribe()
        }
    }
    hasListeners() {
        return this.listeners.size > 0
    }
    onSubscribe() {}
    onUnsubscribe() {}
}
  , au = typeof window > "u" || "Deno"in globalThis;
function $t() {}
function yk(e, t) {
    return typeof e == "function" ? e(t) : e
}
function vk(e) {
    return typeof e == "number" && e >= 0 && e !== 1 / 0
}
function xk(e, t) {
    return Math.max(e + (t || 0) - Date.now(), 0)
}
function gd(e, t) {
    return typeof e == "function" ? e(t) : e
}
function wk(e, t) {
    return typeof e == "function" ? e(t) : e
}
function mm(e, t) {
    const {type: n="all", exact: r, fetchStatus: s, predicate: i, queryKey: o, stale: a} = e;
    if (o) {
        if (r) {
            if (t.queryHash !== rh(o, t.options))
                return !1
        } else if (!Po(t.queryKey, o))
            return !1
    }
    if (n !== "all") {
        const l = t.isActive();
        if (n === "active" && !l || n === "inactive" && l)
            return !1
    }
    return !(typeof a == "boolean" && t.isStale() !== a || s && s !== t.state.fetchStatus || i && !i(t))
}
function gm(e, t) {
    const {exact: n, status: r, predicate: s, mutationKey: i} = e;
    if (i) {
        if (!t.options.mutationKey)
            return !1;
        if (n) {
            if (Eo(t.options.mutationKey) !== Eo(i))
                return !1
        } else if (!Po(t.options.mutationKey, i))
            return !1
    }
    return !(r && t.state.status !== r || s && !s(t))
}
function rh(e, t) {
    return ((t == null ? void 0 : t.queryKeyHashFn) || Eo)(e)
}
function Eo(e) {
    return JSON.stringify(e, (t, n) => yd(n) ? Object.keys(n).sort().reduce( (r, s) => (r[s] = n[s],
    r), {}) : n)
}
function Po(e, t) {
    return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? Object.keys(t).every(n => Po(e[n], t[n])) : !1
}
function rx(e, t) {
    if (e === t)
        return e;
    const n = ym(e) && ym(t);
    if (n || yd(e) && yd(t)) {
        const r = n ? e : Object.keys(e)
          , s = r.length
          , i = n ? t : Object.keys(t)
          , o = i.length
          , a = n ? [] : {}
          , l = new Set(r);
        let u = 0;
        for (let c = 0; c < o; c++) {
            const d = n ? c : i[c];
            (!n && l.has(d) || n) && e[d] === void 0 && t[d] === void 0 ? (a[d] = void 0,
            u++) : (a[d] = rx(e[d], t[d]),
            a[d] === e[d] && e[d] !== void 0 && u++)
        }
        return s === o && u === s ? e : a
    }
    return t
}
function ym(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length
}
function yd(e) {
    if (!vm(e))
        return !1;
    const t = e.constructor;
    if (t === void 0)
        return !0;
    const n = t.prototype;
    return !(!vm(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}
function vm(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}
function bk(e) {
    return new Promise(t => {
        setTimeout(t, e)
    }
    )
}
function Sk(e, t, n) {
    return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? rx(e, t) : t
}
function Ck(e, t, n=0) {
    const r = [...e, t];
    return n && r.length > n ? r.slice(1) : r
}
function kk(e, t, n=0) {
    const r = [t, ...e];
    return n && r.length > n ? r.slice(0, -1) : r
}
var sh = Symbol();
function sx(e, t) {
    return !e.queryFn && (t != null && t.initialPromise) ? () => t.initialPromise : !e.queryFn || e.queryFn === sh ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}
var Ur, Xn, Hs, My, Tk = (My = class extends ou {
    constructor() {
        super();
        ae(this, Ur);
        ae(this, Xn);
        ae(this, Hs);
        J(this, Hs, t => {
            if (!au && window.addEventListener) {
                const n = () => t();
                return window.addEventListener("visibilitychange", n, !1),
                () => {
                    window.removeEventListener("visibilitychange", n)
                }
            }
        }
        )
    }
    onSubscribe() {
        A(this, Xn) || this.setEventListener(A(this, Hs))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = A(this, Xn)) == null || t.call(this),
        J(this, Xn, void 0))
    }
    setEventListener(t) {
        var n;
        J(this, Hs, t),
        (n = A(this, Xn)) == null || n.call(this),
        J(this, Xn, t(r => {
            typeof r == "boolean" ? this.setFocused(r) : this.onFocus()
        }
        ))
    }
    setFocused(t) {
        A(this, Ur) !== t && (J(this, Ur, t),
        this.onFocus())
    }
    onFocus() {
        const t = this.isFocused();
        this.listeners.forEach(n => {
            n(t)
        }
        )
    }
    isFocused() {
        var t;
        return typeof A(this, Ur) == "boolean" ? A(this, Ur) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden"
    }
}
,
Ur = new WeakMap,
Xn = new WeakMap,
Hs = new WeakMap,
My), ix = new Tk, Ks, qn, Gs, Oy, Ek = (Oy = class extends ou {
    constructor() {
        super();
        ae(this, Ks, !0);
        ae(this, qn);
        ae(this, Gs);
        J(this, Gs, t => {
            if (!au && window.addEventListener) {
                const n = () => t(!0)
                  , r = () => t(!1);
                return window.addEventListener("online", n, !1),
                window.addEventListener("offline", r, !1),
                () => {
                    window.removeEventListener("online", n),
                    window.removeEventListener("offline", r)
                }
            }
        }
        )
    }
    onSubscribe() {
        A(this, qn) || this.setEventListener(A(this, Gs))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = A(this, qn)) == null || t.call(this),
        J(this, qn, void 0))
    }
    setEventListener(t) {
        var n;
        J(this, Gs, t),
        (n = A(this, qn)) == null || n.call(this),
        J(this, qn, t(this.setOnline.bind(this)))
    }
    setOnline(t) {
        A(this, Ks) !== t && (J(this, Ks, t),
        this.listeners.forEach(r => {
            r(t)
        }
        ))
    }
    isOnline() {
        return A(this, Ks)
    }
}
,
Ks = new WeakMap,
qn = new WeakMap,
Gs = new WeakMap,
Oy), kl = new Ek;
function Pk() {
    let e, t;
    const n = new Promise( (s, i) => {
        e = s,
        t = i
    }
    );
    n.status = "pending",
    n.catch( () => {}
    );
    function r(s) {
        Object.assign(n, s),
        delete n.resolve,
        delete n.reject
    }
    return n.resolve = s => {
        r({
            status: "fulfilled",
            value: s
        }),
        e(s)
    }
    ,
    n.reject = s => {
        r({
            status: "rejected",
            reason: s
        }),
        t(s)
    }
    ,
    n
}
function _k(e) {
    return Math.min(1e3 * 2 ** e, 3e4)
}
function ox(e) {
    return (e ?? "online") === "online" ? kl.isOnline() : !0
}
var ax = class extends Error {
    constructor(e) {
        super("CancelledError"),
        this.revert = e == null ? void 0 : e.revert,
        this.silent = e == null ? void 0 : e.silent
    }
}
;
function Ju(e) {
    return e instanceof ax
}
function lx(e) {
    let t = !1, n = 0, r = !1, s;
    const i = Pk()
      , o = g => {
        var w;
        r || (f(new ax(g)),
        (w = e.abort) == null || w.call(e))
    }
      , a = () => {
        t = !0
    }
      , l = () => {
        t = !1
    }
      , u = () => ix.isFocused() && (e.networkMode === "always" || kl.isOnline()) && e.canRun()
      , c = () => ox(e.networkMode) && e.canRun()
      , d = g => {
        var w;
        r || (r = !0,
        (w = e.onSuccess) == null || w.call(e, g),
        s == null || s(),
        i.resolve(g))
    }
      , f = g => {
        var w;
        r || (r = !0,
        (w = e.onError) == null || w.call(e, g),
        s == null || s(),
        i.reject(g))
    }
      , h = () => new Promise(g => {
        var w;
        s = m => {
            (r || u()) && g(m)
        }
        ,
        (w = e.onPause) == null || w.call(e)
    }
    ).then( () => {
        var g;
        s = void 0,
        r || (g = e.onContinue) == null || g.call(e)
    }
    )
      , v = () => {
        if (r)
            return;
        let g;
        const w = n === 0 ? e.initialPromise : void 0;
        try {
            g = w ?? e.fn()
        } catch (m) {
            g = Promise.reject(m)
        }
        Promise.resolve(g).then(d).catch(m => {
            var k;
            if (r)
                return;
            const p = e.retry ?? (au ? 0 : 3)
              , y = e.retryDelay ?? _k
              , S = typeof y == "function" ? y(n, m) : y
              , C = p === !0 || typeof p == "number" && n < p || typeof p == "function" && p(n, m);
            if (t || !C) {
                f(m);
                return
            }
            n++,
            (k = e.onFail) == null || k.call(e, n, m),
            bk(S).then( () => u() ? void 0 : h()).then( () => {
                t ? f(m) : v()
            }
            )
        }
        )
    }
    ;
    return {
        promise: i,
        cancel: o,
        continue: () => (s == null || s(),
        i),
        cancelRetry: a,
        continueRetry: l,
        canStart: c,
        start: () => (c() ? v() : h().then(v),
        i)
    }
}
var Rk = e => setTimeout(e, 0);
function Ak() {
    let e = []
      , t = 0
      , n = a => {
        a()
    }
      , r = a => {
        a()
    }
      , s = Rk;
    const i = a => {
        t ? e.push(a) : s( () => {
            n(a)
        }
        )
    }
      , o = () => {
        const a = e;
        e = [],
        a.length && s( () => {
            r( () => {
                a.forEach(l => {
                    n(l)
                }
                )
            }
            )
        }
        )
    }
    ;
    return {
        batch: a => {
            let l;
            t++;
            try {
                l = a()
            } finally {
                t--,
                t || o()
            }
            return l
        }
        ,
        batchCalls: a => (...l) => {
            i( () => {
                a(...l)
            }
            )
        }
        ,
        schedule: i,
        setNotifyFunction: a => {
            n = a
        }
        ,
        setBatchNotifyFunction: a => {
            r = a
        }
        ,
        setScheduler: a => {
            s = a
        }
    }
}
var Je = Ak(), Wr, Dy, ux = (Dy = class {
    constructor() {
        ae(this, Wr)
    }
    destroy() {
        this.clearGcTimeout()
    }
    scheduleGc() {
        this.clearGcTimeout(),
        vk(this.gcTime) && J(this, Wr, setTimeout( () => {
            this.optionalRemove()
        }
        , this.gcTime))
    }
    updateGcTime(e) {
        this.gcTime = Math.max(this.gcTime || 0, e ?? (au ? 1 / 0 : 5 * 60 * 1e3))
    }
    clearGcTimeout() {
        A(this, Wr) && (clearTimeout(A(this, Wr)),
        J(this, Wr, void 0))
    }
}
,
Wr = new WeakMap,
Dy), Zs, Hr, Ct, Kr, Ze, Fo, Gr, Bt, vn, Ly, Nk = (Ly = class extends ux {
    constructor(t) {
        super();
        ae(this, Bt);
        ae(this, Zs);
        ae(this, Hr);
        ae(this, Ct);
        ae(this, Kr);
        ae(this, Ze);
        ae(this, Fo);
        ae(this, Gr);
        J(this, Gr, !1),
        J(this, Fo, t.defaultOptions),
        this.setOptions(t.options),
        this.observers = [],
        J(this, Kr, t.client),
        J(this, Ct, A(this, Kr).getQueryCache()),
        this.queryKey = t.queryKey,
        this.queryHash = t.queryHash,
        J(this, Zs, Mk(this.options)),
        this.state = t.state ?? A(this, Zs),
        this.scheduleGc()
    }
    get meta() {
        return this.options.meta
    }
    get promise() {
        var t;
        return (t = A(this, Ze)) == null ? void 0 : t.promise
    }
    setOptions(t) {
        this.options = {
            ...A(this, Fo),
            ...t
        },
        this.updateGcTime(this.options.gcTime)
    }
    optionalRemove() {
        !this.observers.length && this.state.fetchStatus === "idle" && A(this, Ct).remove(this)
    }
    setData(t, n) {
        const r = Sk(this.state.data, t, this.options);
        return He(this, Bt, vn).call(this, {
            data: r,
            type: "success",
            dataUpdatedAt: n == null ? void 0 : n.updatedAt,
            manual: n == null ? void 0 : n.manual
        }),
        r
    }
    setState(t, n) {
        He(this, Bt, vn).call(this, {
            type: "setState",
            state: t,
            setStateOptions: n
        })
    }
    cancel(t) {
        var r, s;
        const n = (r = A(this, Ze)) == null ? void 0 : r.promise;
        return (s = A(this, Ze)) == null || s.cancel(t),
        n ? n.then($t).catch($t) : Promise.resolve()
    }
    destroy() {
        super.destroy(),
        this.cancel({
            silent: !0
        })
    }
    reset() {
        this.destroy(),
        this.setState(A(this, Zs))
    }
    isActive() {
        return this.observers.some(t => wk(t.options.enabled, this) !== !1)
    }
    isDisabled() {
        return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === sh || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
    }
    isStatic() {
        return this.getObserversCount() > 0 ? this.observers.some(t => gd(t.options.staleTime, this) === "static") : !1
    }
    isStale() {
        return this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
    }
    isStaleByTime(t=0) {
        return this.state.data === void 0 ? !0 : t === "static" ? !1 : this.state.isInvalidated ? !0 : !xk(this.state.dataUpdatedAt, t)
    }
    onFocus() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnWindowFocus());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = A(this, Ze)) == null || n.continue()
    }
    onOnline() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnReconnect());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = A(this, Ze)) == null || n.continue()
    }
    addObserver(t) {
        this.observers.includes(t) || (this.observers.push(t),
        this.clearGcTimeout(),
        A(this, Ct).notify({
            type: "observerAdded",
            query: this,
            observer: t
        }))
    }
    removeObserver(t) {
        this.observers.includes(t) && (this.observers = this.observers.filter(n => n !== t),
        this.observers.length || (A(this, Ze) && (A(this, Gr) ? A(this, Ze).cancel({
            revert: !0
        }) : A(this, Ze).cancelRetry()),
        this.scheduleGc()),
        A(this, Ct).notify({
            type: "observerRemoved",
            query: this,
            observer: t
        }))
    }
    getObserversCount() {
        return this.observers.length
    }
    invalidate() {
        this.state.isInvalidated || He(this, Bt, vn).call(this, {
            type: "invalidate"
        })
    }
    fetch(t, n) {
        var u, c, d;
        if (this.state.fetchStatus !== "idle") {
            if (this.state.data !== void 0 && (n != null && n.cancelRefetch))
                this.cancel({
                    silent: !0
                });
            else if (A(this, Ze))
                return A(this, Ze).continueRetry(),
                A(this, Ze).promise
        }
        if (t && this.setOptions(t),
        !this.options.queryFn) {
            const f = this.observers.find(h => h.options.queryFn);
            f && this.setOptions(f.options)
        }
        const r = new AbortController
          , s = f => {
            Object.defineProperty(f, "signal", {
                enumerable: !0,
                get: () => (J(this, Gr, !0),
                r.signal)
            })
        }
          , i = () => {
            const f = sx(this.options, n)
              , v = ( () => {
                const g = {
                    client: A(this, Kr),
                    queryKey: this.queryKey,
                    meta: this.meta
                };
                return s(g),
                g
            }
            )();
            return J(this, Gr, !1),
            this.options.persister ? this.options.persister(f, v, this) : f(v)
        }
          , a = ( () => {
            const f = {
                fetchOptions: n,
                options: this.options,
                queryKey: this.queryKey,
                client: A(this, Kr),
                state: this.state,
                fetchFn: i
            };
            return s(f),
            f
        }
        )();
        (u = this.options.behavior) == null || u.onFetch(a, this),
        J(this, Hr, this.state),
        (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((c = a.fetchOptions) == null ? void 0 : c.meta)) && He(this, Bt, vn).call(this, {
            type: "fetch",
            meta: (d = a.fetchOptions) == null ? void 0 : d.meta
        });
        const l = f => {
            var h, v, g, w;
            Ju(f) && f.silent || He(this, Bt, vn).call(this, {
                type: "error",
                error: f
            }),
            Ju(f) || ((v = (h = A(this, Ct).config).onError) == null || v.call(h, f, this),
            (w = (g = A(this, Ct).config).onSettled) == null || w.call(g, this.state.data, f, this)),
            this.scheduleGc()
        }
        ;
        return J(this, Ze, lx({
            initialPromise: n == null ? void 0 : n.initialPromise,
            fn: a.fetchFn,
            abort: r.abort.bind(r),
            onSuccess: f => {
                var h, v, g, w;
                if (f === void 0) {
                    l(new Error(`${this.queryHash} data is undefined`));
                    return
                }
                try {
                    this.setData(f)
                } catch (m) {
                    l(m);
                    return
                }
                (v = (h = A(this, Ct).config).onSuccess) == null || v.call(h, f, this),
                (w = (g = A(this, Ct).config).onSettled) == null || w.call(g, f, this.state.error, this),
                this.scheduleGc()
            }
            ,
            onError: l,
            onFail: (f, h) => {
                He(this, Bt, vn).call(this, {
                    type: "failed",
                    failureCount: f,
                    error: h
                })
            }
            ,
            onPause: () => {
                He(this, Bt, vn).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: () => {
                He(this, Bt, vn).call(this, {
                    type: "continue"
                })
            }
            ,
            retry: a.options.retry,
            retryDelay: a.options.retryDelay,
            networkMode: a.options.networkMode,
            canRun: () => !0
        })),
        A(this, Ze).start()
    }
}
,
Zs = new WeakMap,
Hr = new WeakMap,
Ct = new WeakMap,
Kr = new WeakMap,
Ze = new WeakMap,
Fo = new WeakMap,
Gr = new WeakMap,
Bt = new WeakSet,
vn = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                fetchFailureCount: t.failureCount,
                fetchFailureReason: t.error
            };
        case "pause":
            return {
                ...r,
                fetchStatus: "paused"
            };
        case "continue":
            return {
                ...r,
                fetchStatus: "fetching"
            };
        case "fetch":
            return {
                ...r,
                ...jk(r.data, this.options),
                fetchMeta: t.meta ?? null
            };
        case "success":
            return J(this, Hr, void 0),
            {
                ...r,
                data: t.data,
                dataUpdateCount: r.dataUpdateCount + 1,
                dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
                error: null,
                isInvalidated: !1,
                status: "success",
                ...!t.manual && {
                    fetchStatus: "idle",
                    fetchFailureCount: 0,
                    fetchFailureReason: null
                }
            };
        case "error":
            const s = t.error;
            return Ju(s) && s.revert && A(this, Hr) ? {
                ...A(this, Hr),
                fetchStatus: "idle"
            } : {
                ...r,
                error: s,
                errorUpdateCount: r.errorUpdateCount + 1,
                errorUpdatedAt: Date.now(),
                fetchFailureCount: r.fetchFailureCount + 1,
                fetchFailureReason: s,
                fetchStatus: "idle",
                status: "error"
            };
        case "invalidate":
            return {
                ...r,
                isInvalidated: !0
            };
        case "setState":
            return {
                ...r,
                ...t.state
            }
        }
    }
    ;
    this.state = n(this.state),
    Je.batch( () => {
        this.observers.forEach(r => {
            r.onQueryUpdate()
        }
        ),
        A(this, Ct).notify({
            query: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
Ly);
function jk(e, t) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: ox(t.networkMode) ? "fetching" : "paused",
        ...e === void 0 && {
            error: null,
            status: "pending"
        }
    }
}
function Mk(e) {
    const t = typeof e.initialData == "function" ? e.initialData() : e.initialData
      , n = t !== void 0
      , r = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
    return {
        data: t,
        dataUpdateCount: 0,
        dataUpdatedAt: n ? r ?? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: n ? "success" : "pending",
        fetchStatus: "idle"
    }
}
var rn, Iy, Ok = (Iy = class extends ou {
    constructor(t={}) {
        super();
        ae(this, rn);
        this.config = t,
        J(this, rn, new Map)
    }
    build(t, n, r) {
        const s = n.queryKey
          , i = n.queryHash ?? rh(s, n);
        let o = this.get(i);
        return o || (o = new Nk({
            client: t,
            queryKey: s,
            queryHash: i,
            options: t.defaultQueryOptions(n),
            state: r,
            defaultOptions: t.getQueryDefaults(s)
        }),
        this.add(o)),
        o
    }
    add(t) {
        A(this, rn).has(t.queryHash) || (A(this, rn).set(t.queryHash, t),
        this.notify({
            type: "added",
            query: t
        }))
    }
    remove(t) {
        const n = A(this, rn).get(t.queryHash);
        n && (t.destroy(),
        n === t && A(this, rn).delete(t.queryHash),
        this.notify({
            type: "removed",
            query: t
        }))
    }
    clear() {
        Je.batch( () => {
            this.getAll().forEach(t => {
                this.remove(t)
            }
            )
        }
        )
    }
    get(t) {
        return A(this, rn).get(t)
    }
    getAll() {
        return [...A(this, rn).values()]
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => mm(n, r))
    }
    findAll(t={}) {
        const n = this.getAll();
        return Object.keys(t).length > 0 ? n.filter(r => mm(t, r)) : n
    }
    notify(t) {
        Je.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    onFocus() {
        Je.batch( () => {
            this.getAll().forEach(t => {
                t.onFocus()
            }
            )
        }
        )
    }
    onOnline() {
        Je.batch( () => {
            this.getAll().forEach(t => {
                t.onOnline()
            }
            )
        }
        )
    }
}
,
rn = new WeakMap,
Iy), sn, Xe, Zr, on, Bn, Vy, Dk = (Vy = class extends ux {
    constructor(t) {
        super();
        ae(this, on);
        ae(this, sn);
        ae(this, Xe);
        ae(this, Zr);
        this.mutationId = t.mutationId,
        J(this, Xe, t.mutationCache),
        J(this, sn, []),
        this.state = t.state || Lk(),
        this.setOptions(t.options),
        this.scheduleGc()
    }
    setOptions(t) {
        this.options = t,
        this.updateGcTime(this.options.gcTime)
    }
    get meta() {
        return this.options.meta
    }
    addObserver(t) {
        A(this, sn).includes(t) || (A(this, sn).push(t),
        this.clearGcTimeout(),
        A(this, Xe).notify({
            type: "observerAdded",
            mutation: this,
            observer: t
        }))
    }
    removeObserver(t) {
        J(this, sn, A(this, sn).filter(n => n !== t)),
        this.scheduleGc(),
        A(this, Xe).notify({
            type: "observerRemoved",
            mutation: this,
            observer: t
        })
    }
    optionalRemove() {
        A(this, sn).length || (this.state.status === "pending" ? this.scheduleGc() : A(this, Xe).remove(this))
    }
    continue() {
        var t;
        return ((t = A(this, Zr)) == null ? void 0 : t.continue()) ?? this.execute(this.state.variables)
    }
    async execute(t) {
        var i, o, a, l, u, c, d, f, h, v, g, w, m, p, y, S, C, k, T, E;
        const n = () => {
            He(this, on, Bn).call(this, {
                type: "continue"
            })
        }
        ;
        J(this, Zr, lx({
            fn: () => this.options.mutationFn ? this.options.mutationFn(t) : Promise.reject(new Error("No mutationFn found")),
            onFail: (N, _) => {
                He(this, on, Bn).call(this, {
                    type: "failed",
                    failureCount: N,
                    error: _
                })
            }
            ,
            onPause: () => {
                He(this, on, Bn).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: n,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => A(this, Xe).canRun(this)
        }));
        const r = this.state.status === "pending"
          , s = !A(this, Zr).canStart();
        try {
            if (r)
                n();
            else {
                He(this, on, Bn).call(this, {
                    type: "pending",
                    variables: t,
                    isPaused: s
                }),
                await ((o = (i = A(this, Xe).config).onMutate) == null ? void 0 : o.call(i, t, this));
                const _ = await ((l = (a = this.options).onMutate) == null ? void 0 : l.call(a, t));
                _ !== this.state.context && He(this, on, Bn).call(this, {
                    type: "pending",
                    context: _,
                    variables: t,
                    isPaused: s
                })
            }
            const N = await A(this, Zr).start();
            return await ((c = (u = A(this, Xe).config).onSuccess) == null ? void 0 : c.call(u, N, t, this.state.context, this)),
            await ((f = (d = this.options).onSuccess) == null ? void 0 : f.call(d, N, t, this.state.context)),
            await ((v = (h = A(this, Xe).config).onSettled) == null ? void 0 : v.call(h, N, null, this.state.variables, this.state.context, this)),
            await ((w = (g = this.options).onSettled) == null ? void 0 : w.call(g, N, null, t, this.state.context)),
            He(this, on, Bn).call(this, {
                type: "success",
                data: N
            }),
            N
        } catch (N) {
            try {
                throw await ((p = (m = A(this, Xe).config).onError) == null ? void 0 : p.call(m, N, t, this.state.context, this)),
                await ((S = (y = this.options).onError) == null ? void 0 : S.call(y, N, t, this.state.context)),
                await ((k = (C = A(this, Xe).config).onSettled) == null ? void 0 : k.call(C, void 0, N, this.state.variables, this.state.context, this)),
                await ((E = (T = this.options).onSettled) == null ? void 0 : E.call(T, void 0, N, t, this.state.context)),
                N
            } finally {
                He(this, on, Bn).call(this, {
                    type: "error",
                    error: N
                })
            }
        } finally {
            A(this, Xe).runNext(this)
        }
    }
}
,
sn = new WeakMap,
Xe = new WeakMap,
Zr = new WeakMap,
on = new WeakSet,
Bn = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                failureCount: t.failureCount,
                failureReason: t.error
            };
        case "pause":
            return {
                ...r,
                isPaused: !0
            };
        case "continue":
            return {
                ...r,
                isPaused: !1
            };
        case "pending":
            return {
                ...r,
                context: t.context,
                data: void 0,
                failureCount: 0,
                failureReason: null,
                error: null,
                isPaused: t.isPaused,
                status: "pending",
                variables: t.variables,
                submittedAt: Date.now()
            };
        case "success":
            return {
                ...r,
                data: t.data,
                failureCount: 0,
                failureReason: null,
                error: null,
                status: "success",
                isPaused: !1
            };
        case "error":
            return {
                ...r,
                data: void 0,
                error: t.error,
                failureCount: r.failureCount + 1,
                failureReason: t.error,
                isPaused: !1,
                status: "error"
            }
        }
    }
    ;
    this.state = n(this.state),
    Je.batch( () => {
        A(this, sn).forEach(r => {
            r.onMutationUpdate(t)
        }
        ),
        A(this, Xe).notify({
            mutation: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
Vy);
function Lk() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var bn, Ut, zo, Fy, Ik = (Fy = class extends ou {
    constructor(t={}) {
        super();
        ae(this, bn);
        ae(this, Ut);
        ae(this, zo);
        this.config = t,
        J(this, bn, new Set),
        J(this, Ut, new Map),
        J(this, zo, 0)
    }
    build(t, n, r) {
        const s = new Dk({
            mutationCache: this,
            mutationId: ++ra(this, zo)._,
            options: t.defaultMutationOptions(n),
            state: r
        });
        return this.add(s),
        s
    }
    add(t) {
        A(this, bn).add(t);
        const n = ba(t);
        if (typeof n == "string") {
            const r = A(this, Ut).get(n);
            r ? r.push(t) : A(this, Ut).set(n, [t])
        }
        this.notify({
            type: "added",
            mutation: t
        })
    }
    remove(t) {
        if (A(this, bn).delete(t)) {
            const n = ba(t);
            if (typeof n == "string") {
                const r = A(this, Ut).get(n);
                if (r)
                    if (r.length > 1) {
                        const s = r.indexOf(t);
                        s !== -1 && r.splice(s, 1)
                    } else
                        r[0] === t && A(this, Ut).delete(n)
            }
        }
        this.notify({
            type: "removed",
            mutation: t
        })
    }
    canRun(t) {
        const n = ba(t);
        if (typeof n == "string") {
            const r = A(this, Ut).get(n)
              , s = r == null ? void 0 : r.find(i => i.state.status === "pending");
            return !s || s === t
        } else
            return !0
    }
    runNext(t) {
        var r;
        const n = ba(t);
        if (typeof n == "string") {
            const s = (r = A(this, Ut).get(n)) == null ? void 0 : r.find(i => i !== t && i.state.isPaused);
            return (s == null ? void 0 : s.continue()) ?? Promise.resolve()
        } else
            return Promise.resolve()
    }
    clear() {
        Je.batch( () => {
            A(this, bn).forEach(t => {
                this.notify({
                    type: "removed",
                    mutation: t
                })
            }
            ),
            A(this, bn).clear(),
            A(this, Ut).clear()
        }
        )
    }
    getAll() {
        return Array.from(A(this, bn))
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => gm(n, r))
    }
    findAll(t={}) {
        return this.getAll().filter(n => gm(t, n))
    }
    notify(t) {
        Je.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    resumePausedMutations() {
        const t = this.getAll().filter(n => n.state.isPaused);
        return Je.batch( () => Promise.all(t.map(n => n.continue().catch($t))))
    }
}
,
bn = new WeakMap,
Ut = new WeakMap,
zo = new WeakMap,
Fy);
function ba(e) {
    var t;
    return (t = e.options.scope) == null ? void 0 : t.id
}
function xm(e) {
    return {
        onFetch: (t, n) => {
            var c, d, f, h, v;
            const r = t.options
              , s = (f = (d = (c = t.fetchOptions) == null ? void 0 : c.meta) == null ? void 0 : d.fetchMore) == null ? void 0 : f.direction
              , i = ((h = t.state.data) == null ? void 0 : h.pages) || []
              , o = ((v = t.state.data) == null ? void 0 : v.pageParams) || [];
            let a = {
                pages: [],
                pageParams: []
            }
              , l = 0;
            const u = async () => {
                let g = !1;
                const w = y => {
                    Object.defineProperty(y, "signal", {
                        enumerable: !0,
                        get: () => (t.signal.aborted ? g = !0 : t.signal.addEventListener("abort", () => {
                            g = !0
                        }
                        ),
                        t.signal)
                    })
                }
                  , m = sx(t.options, t.fetchOptions)
                  , p = async (y, S, C) => {
                    if (g)
                        return Promise.reject();
                    if (S == null && y.pages.length)
                        return Promise.resolve(y);
                    const T = ( () => {
                        const V = {
                            client: t.client,
                            queryKey: t.queryKey,
                            pageParam: S,
                            direction: C ? "backward" : "forward",
                            meta: t.options.meta
                        };
                        return w(V),
                        V
                    }
                    )()
                      , E = await m(T)
                      , {maxPages: N} = t.options
                      , _ = C ? kk : Ck;
                    return {
                        pages: _(y.pages, E, N),
                        pageParams: _(y.pageParams, S, N)
                    }
                }
                ;
                if (s && i.length) {
                    const y = s === "backward"
                      , S = y ? Vk : wm
                      , C = {
                        pages: i,
                        pageParams: o
                    }
                      , k = S(r, C);
                    a = await p(C, k, y)
                } else {
                    const y = e ?? i.length;
                    do {
                        const S = l === 0 ? o[0] ?? r.initialPageParam : wm(r, a);
                        if (l > 0 && S == null)
                            break;
                        a = await p(a, S),
                        l++
                    } while (l < y)
                }
                return a
            }
            ;
            t.options.persister ? t.fetchFn = () => {
                var g, w;
                return (w = (g = t.options).persister) == null ? void 0 : w.call(g, u, {
                    client: t.client,
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal
                }, n)
            }
            : t.fetchFn = u
        }
    }
}
function wm(e, {pages: t, pageParams: n}) {
    const r = t.length - 1;
    return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0
}
function Vk(e, {pages: t, pageParams: n}) {
    var r;
    return t.length > 0 ? (r = e.getPreviousPageParam) == null ? void 0 : r.call(e, t[0], t, n[0], n) : void 0
}
var ke, Jn, er, Qs, Ys, tr, Xs, qs, zy, Fk = (zy = class {
    constructor(e={}) {
        ae(this, ke);
        ae(this, Jn);
        ae(this, er);
        ae(this, Qs);
        ae(this, Ys);
        ae(this, tr);
        ae(this, Xs);
        ae(this, qs);
        J(this, ke, e.queryCache || new Ok),
        J(this, Jn, e.mutationCache || new Ik),
        J(this, er, e.defaultOptions || {}),
        J(this, Qs, new Map),
        J(this, Ys, new Map),
        J(this, tr, 0)
    }
    mount() {
        ra(this, tr)._++,
        A(this, tr) === 1 && (J(this, Xs, ix.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            A(this, ke).onFocus())
        }
        )),
        J(this, qs, kl.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            A(this, ke).onOnline())
        }
        )))
    }
    unmount() {
        var e, t;
        ra(this, tr)._--,
        A(this, tr) === 0 && ((e = A(this, Xs)) == null || e.call(this),
        J(this, Xs, void 0),
        (t = A(this, qs)) == null || t.call(this),
        J(this, qs, void 0))
    }
    isFetching(e) {
        return A(this, ke).findAll({
            ...e,
            fetchStatus: "fetching"
        }).length
    }
    isMutating(e) {
        return A(this, Jn).findAll({
            ...e,
            status: "pending"
        }).length
    }
    getQueryData(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = A(this, ke).get(t.queryHash)) == null ? void 0 : n.state.data
    }
    ensureQueryData(e) {
        const t = this.defaultQueryOptions(e)
          , n = A(this, ke).build(this, t)
          , r = n.state.data;
        return r === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && n.isStaleByTime(gd(t.staleTime, n)) && this.prefetchQuery(t),
        Promise.resolve(r))
    }
    getQueriesData(e) {
        return A(this, ke).findAll(e).map( ({queryKey: t, state: n}) => {
            const r = n.data;
            return [t, r]
        }
        )
    }
    setQueryData(e, t, n) {
        const r = this.defaultQueryOptions({
            queryKey: e
        })
          , s = A(this, ke).get(r.queryHash)
          , i = s == null ? void 0 : s.state.data
          , o = yk(t, i);
        if (o !== void 0)
            return A(this, ke).build(this, r).setData(o, {
                ...n,
                manual: !0
            })
    }
    setQueriesData(e, t, n) {
        return Je.batch( () => A(this, ke).findAll(e).map( ({queryKey: r}) => [r, this.setQueryData(r, t, n)]))
    }
    getQueryState(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = A(this, ke).get(t.queryHash)) == null ? void 0 : n.state
    }
    removeQueries(e) {
        const t = A(this, ke);
        Je.batch( () => {
            t.findAll(e).forEach(n => {
                t.remove(n)
            }
            )
        }
        )
    }
    resetQueries(e, t) {
        const n = A(this, ke);
        return Je.batch( () => (n.findAll(e).forEach(r => {
            r.reset()
        }
        ),
        this.refetchQueries({
            type: "active",
            ...e
        }, t)))
    }
    cancelQueries(e, t={}) {
        const n = {
            revert: !0,
            ...t
        }
          , r = Je.batch( () => A(this, ke).findAll(e).map(s => s.cancel(n)));
        return Promise.all(r).then($t).catch($t)
    }
    invalidateQueries(e, t={}) {
        return Je.batch( () => (A(this, ke).findAll(e).forEach(n => {
            n.invalidate()
        }
        ),
        (e == null ? void 0 : e.refetchType) === "none" ? Promise.resolve() : this.refetchQueries({
            ...e,
            type: (e == null ? void 0 : e.refetchType) ?? (e == null ? void 0 : e.type) ?? "active"
        }, t)))
    }
    refetchQueries(e, t={}) {
        const n = {
            ...t,
            cancelRefetch: t.cancelRefetch ?? !0
        }
          , r = Je.batch( () => A(this, ke).findAll(e).filter(s => !s.isDisabled() && !s.isStatic()).map(s => {
            let i = s.fetch(void 0, n);
            return n.throwOnError || (i = i.catch($t)),
            s.state.fetchStatus === "paused" ? Promise.resolve() : i
        }
        ));
        return Promise.all(r).then($t)
    }
    fetchQuery(e) {
        const t = this.defaultQueryOptions(e);
        t.retry === void 0 && (t.retry = !1);
        const n = A(this, ke).build(this, t);
        return n.isStaleByTime(gd(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data)
    }
    prefetchQuery(e) {
        return this.fetchQuery(e).then($t).catch($t)
    }
    fetchInfiniteQuery(e) {
        return e.behavior = xm(e.pages),
        this.fetchQuery(e)
    }
    prefetchInfiniteQuery(e) {
        return this.fetchInfiniteQuery(e).then($t).catch($t)
    }
    ensureInfiniteQueryData(e) {
        return e.behavior = xm(e.pages),
        this.ensureQueryData(e)
    }
    resumePausedMutations() {
        return kl.isOnline() ? A(this, Jn).resumePausedMutations() : Promise.resolve()
    }
    getQueryCache() {
        return A(this, ke)
    }
    getMutationCache() {
        return A(this, Jn)
    }
    getDefaultOptions() {
        return A(this, er)
    }
    setDefaultOptions(e) {
        J(this, er, e)
    }
    setQueryDefaults(e, t) {
        A(this, Qs).set(Eo(e), {
            queryKey: e,
            defaultOptions: t
        })
    }
    getQueryDefaults(e) {
        const t = [...A(this, Qs).values()]
          , n = {};
        return t.forEach(r => {
            Po(e, r.queryKey) && Object.assign(n, r.defaultOptions)
        }
        ),
        n
    }
    setMutationDefaults(e, t) {
        A(this, Ys).set(Eo(e), {
            mutationKey: e,
            defaultOptions: t
        })
    }
    getMutationDefaults(e) {
        const t = [...A(this, Ys).values()]
          , n = {};
        return t.forEach(r => {
            Po(e, r.mutationKey) && Object.assign(n, r.defaultOptions)
        }
        ),
        n
    }
    defaultQueryOptions(e) {
        if (e._defaulted)
            return e;
        const t = {
            ...A(this, er).queries,
            ...this.getQueryDefaults(e.queryKey),
            ...e,
            _defaulted: !0
        };
        return t.queryHash || (t.queryHash = rh(t.queryKey, t)),
        t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
        t.queryFn === sh && (t.enabled = !1),
        t
    }
    defaultMutationOptions(e) {
        return e != null && e._defaulted ? e : {
            ...A(this, er).mutations,
            ...(e == null ? void 0 : e.mutationKey) && this.getMutationDefaults(e.mutationKey),
            ...e,
            _defaulted: !0
        }
    }
    clear() {
        A(this, ke).clear(),
        A(this, Jn).clear()
    }
}
,
ke = new WeakMap,
Jn = new WeakMap,
er = new WeakMap,
Qs = new WeakMap,
Ys = new WeakMap,
tr = new WeakMap,
Xs = new WeakMap,
qs = new WeakMap,
zy), zk = b.createContext(void 0), $k = ({client: e, children: t}) => (b.useEffect( () => (e.mount(),
() => {
    e.unmount()
}
), [e]),
x.jsx(zk.Provider, {
    value: e,
    children: t
}));
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function _o() {
    return _o = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    _o.apply(this, arguments)
}
var sr;
(function(e) {
    e.Pop = "POP",
    e.Push = "PUSH",
    e.Replace = "REPLACE"
}
)(sr || (sr = {}));
const bm = "popstate";
function Bk(e) {
    e === void 0 && (e = {});
    function t(r, s) {
        let {pathname: i, search: o, hash: a} = r.location;
        return vd("", {
            pathname: i,
            search: o,
            hash: a
        }, s.state && s.state.usr || null, s.state && s.state.key || "default")
    }
    function n(r, s) {
        return typeof s == "string" ? s : Tl(s)
    }
    return Wk(t, n, null, e)
}
function Ne(e, t) {
    if (e === !1 || e === null || typeof e > "u")
        throw new Error(t)
}
function cx(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}
function Uk() {
    return Math.random().toString(36).substr(2, 8)
}
function Sm(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}
function vd(e, t, n, r) {
    return n === void 0 && (n = null),
    _o({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? vi(t) : t, {
        state: n,
        key: t && t.key || r || Uk()
    })
}
function Tl(e) {
    let {pathname: t="/", search: n="", hash: r=""} = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
}
function vi(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substr(n),
        e = e.substr(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substr(r),
        e = e.substr(0, r)),
        e && (t.pathname = e)
    }
    return t
}
function Wk(e, t, n, r) {
    r === void 0 && (r = {});
    let {window: s=document.defaultView, v5Compat: i=!1} = r
      , o = s.history
      , a = sr.Pop
      , l = null
      , u = c();
    u == null && (u = 0,
    o.replaceState(_o({}, o.state, {
        idx: u
    }), ""));
    function c() {
        return (o.state || {
            idx: null
        }).idx
    }
    function d() {
        a = sr.Pop;
        let w = c()
          , m = w == null ? null : w - u;
        u = w,
        l && l({
            action: a,
            location: g.location,
            delta: m
        })
    }
    function f(w, m) {
        a = sr.Push;
        let p = vd(g.location, w, m);
        u = c() + 1;
        let y = Sm(p, u)
          , S = g.createHref(p);
        try {
            o.pushState(y, "", S)
        } catch (C) {
            if (C instanceof DOMException && C.name === "DataCloneError")
                throw C;
            s.location.assign(S)
        }
        i && l && l({
            action: a,
            location: g.location,
            delta: 1
        })
    }
    function h(w, m) {
        a = sr.Replace;
        let p = vd(g.location, w, m);
        u = c();
        let y = Sm(p, u)
          , S = g.createHref(p);
        o.replaceState(y, "", S),
        i && l && l({
            action: a,
            location: g.location,
            delta: 0
        })
    }
    function v(w) {
        let m = s.location.origin !== "null" ? s.location.origin : s.location.href
          , p = typeof w == "string" ? w : Tl(w);
        return p = p.replace(/ $/, "%20"),
        Ne(m, "No window.location.(origin|href) available to create URL for href: " + p),
        new URL(p,m)
    }
    let g = {
        get action() {
            return a
        },
        get location() {
            return e(s, o)
        },
        listen(w) {
            if (l)
                throw new Error("A history only accepts one active listener");
            return s.addEventListener(bm, d),
            l = w,
            () => {
                s.removeEventListener(bm, d),
                l = null
            }
        },
        createHref(w) {
            return t(s, w)
        },
        createURL: v,
        encodeLocation(w) {
            let m = v(w);
            return {
                pathname: m.pathname,
                search: m.search,
                hash: m.hash
            }
        },
        push: f,
        replace: h,
        go(w) {
            return o.go(w)
        }
    };
    return g
}
var Cm;
(function(e) {
    e.data = "data",
    e.deferred = "deferred",
    e.redirect = "redirect",
    e.error = "error"
}
)(Cm || (Cm = {}));
function Hk(e, t, n) {
    return n === void 0 && (n = "/"),
    Kk(e, t, n, !1)
}
function Kk(e, t, n, r) {
    let s = typeof t == "string" ? vi(t) : t
      , i = ih(s.pathname || "/", n);
    if (i == null)
        return null;
    let o = dx(e);
    Gk(o);
    let a = null;
    for (let l = 0; a == null && l < o.length; ++l) {
        let u = sT(i);
        a = nT(o[l], u, r)
    }
    return a
}
function dx(e, t, n, r) {
    t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = "");
    let s = (i, o, a) => {
        let l = {
            relativePath: a === void 0 ? i.path || "" : a,
            caseSensitive: i.caseSensitive === !0,
            childrenIndex: o,
            route: i
        };
        l.relativePath.startsWith("/") && (Ne(l.relativePath.startsWith(r), 'Absolute route path "' + l.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."),
        l.relativePath = l.relativePath.slice(r.length));
        let u = mr([r, l.relativePath])
          , c = n.concat(l);
        i.children && i.children.length > 0 && (Ne(i.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + u + '".')),
        dx(i.children, t, c, u)),
        !(i.path == null && !i.index) && t.push({
            path: u,
            score: eT(u, i.index),
            routesMeta: c
        })
    }
    ;
    return e.forEach( (i, o) => {
        var a;
        if (i.path === "" || !((a = i.path) != null && a.includes("?")))
            s(i, o);
        else
            for (let l of fx(i.path))
                s(i, o, l)
    }
    ),
    t
}
function fx(e) {
    let t = e.split("/");
    if (t.length === 0)
        return [];
    let[n,...r] = t
      , s = n.endsWith("?")
      , i = n.replace(/\?$/, "");
    if (r.length === 0)
        return s ? [i, ""] : [i];
    let o = fx(r.join("/"))
      , a = [];
    return a.push(...o.map(l => l === "" ? i : [i, l].join("/"))),
    s && a.push(...o),
    a.map(l => e.startsWith("/") && l === "" ? "/" : l)
}
function Gk(e) {
    e.sort( (t, n) => t.score !== n.score ? n.score - t.score : tT(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const Zk = /^:[\w-]+$/
  , Qk = 3
  , Yk = 2
  , Xk = 1
  , qk = 10
  , Jk = -2
  , km = e => e === "*";
function eT(e, t) {
    let n = e.split("/")
      , r = n.length;
    return n.some(km) && (r += Jk),
    t && (r += Yk),
    n.filter(s => !km(s)).reduce( (s, i) => s + (Zk.test(i) ? Qk : i === "" ? Xk : qk), r)
}
function tT(e, t) {
    return e.length === t.length && e.slice(0, -1).every( (r, s) => r === t[s]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function nT(e, t, n) {
    let {routesMeta: r} = e
      , s = {}
      , i = "/"
      , o = [];
    for (let a = 0; a < r.length; ++a) {
        let l = r[a]
          , u = a === r.length - 1
          , c = i === "/" ? t : t.slice(i.length) || "/"
          , d = Tm({
            path: l.relativePath,
            caseSensitive: l.caseSensitive,
            end: u
        }, c)
          , f = l.route;
        if (!d && u && n && !r[r.length - 1].route.index && (d = Tm({
            path: l.relativePath,
            caseSensitive: l.caseSensitive,
            end: !1
        }, c)),
        !d)
            return null;
        Object.assign(s, d.params),
        o.push({
            params: s,
            pathname: mr([i, d.pathname]),
            pathnameBase: lT(mr([i, d.pathnameBase])),
            route: f
        }),
        d.pathnameBase !== "/" && (i = mr([i, d.pathnameBase]))
    }
    return o
}
function Tm(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let[n,r] = rT(e.path, e.caseSensitive, e.end)
      , s = t.match(n);
    if (!s)
        return null;
    let i = s[0]
      , o = i.replace(/(.)\/+$/, "$1")
      , a = s.slice(1);
    return {
        params: r.reduce( (u, c, d) => {
            let {paramName: f, isOptional: h} = c;
            if (f === "*") {
                let g = a[d] || "";
                o = i.slice(0, i.length - g.length).replace(/(.)\/+$/, "$1")
            }
            const v = a[d];
            return h && !v ? u[f] = void 0 : u[f] = (v || "").replace(/%2F/g, "/"),
            u
        }
        , {}),
        pathname: i,
        pathnameBase: o,
        pattern: e
    }
}
function rT(e, t, n) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    cx(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
    let r = []
      , s = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (o, a, l) => (r.push({
        paramName: a,
        isOptional: l != null
    }),
    l ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push({
        paramName: "*"
    }),
    s += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? s += "\\/*$" : e !== "" && e !== "/" && (s += "(?:(?=\\/|$))"),
    [new RegExp(s,t ? void 0 : "i"), r]
}
function sT(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return cx(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")),
        e
    }
}
function ih(e, t) {
    if (t === "/")
        return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase()))
        return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length
      , r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}
function iT(e, t) {
    t === void 0 && (t = "/");
    let {pathname: n, search: r="", hash: s=""} = typeof e == "string" ? vi(e) : e;
    return {
        pathname: n ? n.startsWith("/") ? n : oT(n, t) : t,
        search: uT(r),
        hash: cT(s)
    }
}
function oT(e, t) {
    let n = t.replace(/\/+$/, "").split("/");
    return e.split("/").forEach(s => {
        s === ".." ? n.length > 1 && n.pop() : s !== "." && n.push(s)
    }
    ),
    n.length > 1 ? n.join("/") : "/"
}
function ec(e, t, n, r) {
    return "Cannot include a '" + e + "' character in a manually specified " + ("`to." + t + "` field [" + JSON.stringify(r) + "].  Please separate it out to the ") + ("`to." + n + "` field. Alternatively you may provide the full path as ") + 'a string in <Link to="..."> and the router will parse it for you.'
}
function aT(e) {
    return e.filter( (t, n) => n === 0 || t.route.path && t.route.path.length > 0)
}
function hx(e, t) {
    let n = aT(e);
    return t ? n.map( (r, s) => s === n.length - 1 ? r.pathname : r.pathnameBase) : n.map(r => r.pathnameBase)
}
function px(e, t, n, r) {
    r === void 0 && (r = !1);
    let s;
    typeof e == "string" ? s = vi(e) : (s = _o({}, e),
    Ne(!s.pathname || !s.pathname.includes("?"), ec("?", "pathname", "search", s)),
    Ne(!s.pathname || !s.pathname.includes("#"), ec("#", "pathname", "hash", s)),
    Ne(!s.search || !s.search.includes("#"), ec("#", "search", "hash", s)));
    let i = e === "" || s.pathname === "", o = i ? "/" : s.pathname, a;
    if (o == null)
        a = n;
    else {
        let d = t.length - 1;
        if (!r && o.startsWith("..")) {
            let f = o.split("/");
            for (; f[0] === ".."; )
                f.shift(),
                d -= 1;
            s.pathname = f.join("/")
        }
        a = d >= 0 ? t[d] : "/"
    }
    let l = iT(s, a)
      , u = o && o !== "/" && o.endsWith("/")
      , c = (i || o === ".") && n.endsWith("/");
    return !l.pathname.endsWith("/") && (u || c) && (l.pathname += "/"),
    l
}
const mr = e => e.join("/").replace(/\/\/+/g, "/")
  , lT = e => e.replace(/\/+$/, "").replace(/^\/*/, "/")
  , uT = e => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e
  , cT = e => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e;
function dT(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data"in e
}
const mx = ["post", "put", "patch", "delete"];
new Set(mx);
const fT = ["get", ...mx];
new Set(fT);
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Ro() {
    return Ro = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Ro.apply(this, arguments)
}
const oh = b.createContext(null)
  , hT = b.createContext(null)
  , ls = b.createContext(null)
  , lu = b.createContext(null)
  , us = b.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
})
  , gx = b.createContext(null);
function pT(e, t) {
    let {relative: n} = t === void 0 ? {} : t;
    Go() || Ne(!1);
    let {basename: r, navigator: s} = b.useContext(ls)
      , {hash: i, pathname: o, search: a} = vx(e, {
        relative: n
    })
      , l = o;
    return r !== "/" && (l = o === "/" ? r : mr([r, o])),
    s.createHref({
        pathname: l,
        search: a,
        hash: i
    })
}
function Go() {
    return b.useContext(lu) != null
}
function xi() {
    return Go() || Ne(!1),
    b.useContext(lu).location
}
function yx(e) {
    b.useContext(ls).static || b.useLayoutEffect(e)
}
function mT() {
    let {isDataRoute: e} = b.useContext(us);
    return e ? _T() : gT()
}
function gT() {
    Go() || Ne(!1);
    let e = b.useContext(oh)
      , {basename: t, future: n, navigator: r} = b.useContext(ls)
      , {matches: s} = b.useContext(us)
      , {pathname: i} = xi()
      , o = JSON.stringify(hx(s, n.v7_relativeSplatPath))
      , a = b.useRef(!1);
    return yx( () => {
        a.current = !0
    }
    ),
    b.useCallback(function(u, c) {
        if (c === void 0 && (c = {}),
        !a.current)
            return;
        if (typeof u == "number") {
            r.go(u);
            return
        }
        let d = px(u, JSON.parse(o), i, c.relative === "path");
        e == null && t !== "/" && (d.pathname = d.pathname === "/" ? t : mr([t, d.pathname])),
        (c.replace ? r.replace : r.push)(d, c.state, c)
    }, [t, r, o, i, e])
}
function vx(e, t) {
    let {relative: n} = t === void 0 ? {} : t
      , {future: r} = b.useContext(ls)
      , {matches: s} = b.useContext(us)
      , {pathname: i} = xi()
      , o = JSON.stringify(hx(s, r.v7_relativeSplatPath));
    return b.useMemo( () => px(e, JSON.parse(o), i, n === "path"), [e, o, i, n])
}
function yT(e, t) {
    return vT(e, t)
}
function vT(e, t, n, r) {
    Go() || Ne(!1);
    let {navigator: s} = b.useContext(ls)
      , {matches: i} = b.useContext(us)
      , o = i[i.length - 1]
      , a = o ? o.params : {};
    o && o.pathname;
    let l = o ? o.pathnameBase : "/";
    o && o.route;
    let u = xi(), c;
    if (t) {
        var d;
        let w = typeof t == "string" ? vi(t) : t;
        l === "/" || (d = w.pathname) != null && d.startsWith(l) || Ne(!1),
        c = w
    } else
        c = u;
    let f = c.pathname || "/"
      , h = f;
    if (l !== "/") {
        let w = l.replace(/^\//, "").split("/");
        h = "/" + f.replace(/^\//, "").split("/").slice(w.length).join("/")
    }
    let v = Hk(e, {
        pathname: h
    })
      , g = CT(v && v.map(w => Object.assign({}, w, {
        params: Object.assign({}, a, w.params),
        pathname: mr([l, s.encodeLocation ? s.encodeLocation(w.pathname).pathname : w.pathname]),
        pathnameBase: w.pathnameBase === "/" ? l : mr([l, s.encodeLocation ? s.encodeLocation(w.pathnameBase).pathname : w.pathnameBase])
    })), i, n, r);
    return t && g ? b.createElement(lu.Provider, {
        value: {
            location: Ro({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, c),
            navigationType: sr.Pop
        }
    }, g) : g
}
function xT() {
    let e = PT()
      , t = dT(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e)
      , n = e instanceof Error ? e.stack : null
      , s = {
        padding: "0.5rem",
        backgroundColor: "rgba(200,200,200, 0.5)"
    };
    return b.createElement(b.Fragment, null, b.createElement("h2", null, "Unexpected Application Error!"), b.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? b.createElement("pre", {
        style: s
    }, n) : null, null)
}
const wT = b.createElement(xT, null);
class bT extends b.Component {
    constructor(t) {
        super(t),
        this.state = {
            location: t.location,
            revalidation: t.revalidation,
            error: t.error
        }
    }
    static getDerivedStateFromError(t) {
        return {
            error: t
        }
    }
    static getDerivedStateFromProps(t, n) {
        return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
            error: t.error,
            location: t.location,
            revalidation: t.revalidation
        } : {
            error: t.error !== void 0 ? t.error : n.error,
            location: n.location,
            revalidation: t.revalidation || n.revalidation
        }
    }
    componentDidCatch(t, n) {
        console.error("React Router caught the following error during render", t, n)
    }
    render() {
        return this.state.error !== void 0 ? b.createElement(us.Provider, {
            value: this.props.routeContext
        }, b.createElement(gx.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}
function ST(e) {
    let {routeContext: t, match: n, children: r} = e
      , s = b.useContext(oh);
    return s && s.static && s.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (s.staticContext._deepestRenderedBoundaryId = n.route.id),
    b.createElement(us.Provider, {
        value: t
    }, r)
}
function CT(e, t, n, r) {
    var s;
    if (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null) {
        var i;
        if (!n)
            return null;
        if (n.errors)
            e = n.matches;
        else if ((i = r) != null && i.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0)
            e = n.matches;
        else
            return null
    }
    let o = e
      , a = (s = n) == null ? void 0 : s.errors;
    if (a != null) {
        let c = o.findIndex(d => d.route.id && (a == null ? void 0 : a[d.route.id]) !== void 0);
        c >= 0 || Ne(!1),
        o = o.slice(0, Math.min(o.length, c + 1))
    }
    let l = !1
      , u = -1;
    if (n && r && r.v7_partialHydration)
        for (let c = 0; c < o.length; c++) {
            let d = o[c];
            if ((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (u = c),
            d.route.id) {
                let {loaderData: f, errors: h} = n
                  , v = d.route.loader && f[d.route.id] === void 0 && (!h || h[d.route.id] === void 0);
                if (d.route.lazy || v) {
                    l = !0,
                    u >= 0 ? o = o.slice(0, u + 1) : o = [o[0]];
                    break
                }
            }
        }
    return o.reduceRight( (c, d, f) => {
        let h, v = !1, g = null, w = null;
        n && (h = a && d.route.id ? a[d.route.id] : void 0,
        g = d.route.errorElement || wT,
        l && (u < 0 && f === 0 ? (v = !0,
        w = null) : u === f && (v = !0,
        w = d.route.hydrateFallbackElement || null)));
        let m = t.concat(o.slice(0, f + 1))
          , p = () => {
            let y;
            return h ? y = g : v ? y = w : d.route.Component ? y = b.createElement(d.route.Component, null) : d.route.element ? y = d.route.element : y = c,
            b.createElement(ST, {
                match: d,
                routeContext: {
                    outlet: c,
                    matches: m,
                    isDataRoute: n != null
                },
                children: y
            })
        }
        ;
        return n && (d.route.ErrorBoundary || d.route.errorElement || f === 0) ? b.createElement(bT, {
            location: n.location,
            revalidation: n.revalidation,
            component: g,
            error: h,
            children: p(),
            routeContext: {
                outlet: null,
                matches: m,
                isDataRoute: !0
            }
        }) : p()
    }
    , null)
}
var xx = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e
}(xx || {})
  , El = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseLoaderData = "useLoaderData",
    e.UseActionData = "useActionData",
    e.UseRouteError = "useRouteError",
    e.UseNavigation = "useNavigation",
    e.UseRouteLoaderData = "useRouteLoaderData",
    e.UseMatches = "useMatches",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e.UseRouteId = "useRouteId",
    e
}(El || {});
function kT(e) {
    let t = b.useContext(oh);
    return t || Ne(!1),
    t
}
function TT(e) {
    let t = b.useContext(hT);
    return t || Ne(!1),
    t
}
function ET(e) {
    let t = b.useContext(us);
    return t || Ne(!1),
    t
}
function wx(e) {
    let t = ET()
      , n = t.matches[t.matches.length - 1];
    return n.route.id || Ne(!1),
    n.route.id
}
function PT() {
    var e;
    let t = b.useContext(gx)
      , n = TT(El.UseRouteError)
      , r = wx(El.UseRouteError);
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r]
}
function _T() {
    let {router: e} = kT(xx.UseNavigateStable)
      , t = wx(El.UseNavigateStable)
      , n = b.useRef(!1);
    return yx( () => {
        n.current = !0
    }
    ),
    b.useCallback(function(s, i) {
        i === void 0 && (i = {}),
        n.current && (typeof s == "number" ? e.navigate(s) : e.navigate(s, Ro({
            fromRouteId: t
        }, i)))
    }, [e, t])
}
function RT(e, t) {
    e == null || e.v7_startTransition,
    e == null || e.v7_relativeSplatPath
}
function Un(e) {
    Ne(!1)
}
function AT(e) {
    let {basename: t="/", children: n=null, location: r, navigationType: s=sr.Pop, navigator: i, static: o=!1, future: a} = e;
    Go() && Ne(!1);
    let l = t.replace(/^\/*/, "/")
      , u = b.useMemo( () => ({
        basename: l,
        navigator: i,
        static: o,
        future: Ro({
            v7_relativeSplatPath: !1
        }, a)
    }), [l, a, i, o]);
    typeof r == "string" && (r = vi(r));
    let {pathname: c="/", search: d="", hash: f="", state: h=null, key: v="default"} = r
      , g = b.useMemo( () => {
        let w = ih(c, l);
        return w == null ? null : {
            location: {
                pathname: w,
                search: d,
                hash: f,
                state: h,
                key: v
            },
            navigationType: s
        }
    }
    , [l, c, d, f, h, v, s]);
    return g == null ? null : b.createElement(ls.Provider, {
        value: u
    }, b.createElement(lu.Provider, {
        children: n,
        value: g
    }))
}
function NT(e) {
    let {children: t, location: n} = e;
    return yT(xd(t), n)
}
new Promise( () => {}
);
function xd(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return b.Children.forEach(e, (r, s) => {
        if (!b.isValidElement(r))
            return;
        let i = [...t, s];
        if (r.type === b.Fragment) {
            n.push.apply(n, xd(r.props.children, i));
            return
        }
        r.type !== Un && Ne(!1),
        !r.props.index || !r.props.children || Ne(!1);
        let o = {
            id: r.props.id || i.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (o.children = xd(r.props.children, i)),
        n.push(o)
    }
    ),
    n
}
/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function wd() {
    return wd = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    wd.apply(this, arguments)
}
function jT(e, t) {
    if (e == null)
        return {};
    var n = {}, r = Object.keys(e), s, i;
    for (i = 0; i < r.length; i++)
        s = r[i],
        !(t.indexOf(s) >= 0) && (n[s] = e[s]);
    return n
}
function MT(e) {
    return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}
function OT(e, t) {
    return e.button === 0 && (!t || t === "_self") && !MT(e)
}
const DT = ["onClick", "relative", "reloadDocument", "replace", "state", "target", "to", "preventScrollReset", "viewTransition"]
  , LT = "6";
try {
    window.__reactRouterVersion = LT
} catch {}
const IT = "startTransition"
  , Em = qy[IT];
function VT(e) {
    let {basename: t, children: n, future: r, window: s} = e
      , i = b.useRef();
    i.current == null && (i.current = Bk({
        window: s,
        v5Compat: !0
    }));
    let o = i.current
      , [a,l] = b.useState({
        action: o.action,
        location: o.location
    })
      , {v7_startTransition: u} = r || {}
      , c = b.useCallback(d => {
        u && Em ? Em( () => l(d)) : l(d)
    }
    , [l, u]);
    return b.useLayoutEffect( () => o.listen(c), [o, c]),
    b.useEffect( () => RT(r), [r]),
    b.createElement(AT, {
        basename: t,
        children: n,
        location: a.location,
        navigationType: a.action,
        navigator: o,
        future: r
    })
}
const FT = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u"
  , zT = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , Zt = b.forwardRef(function(t, n) {
    let {onClick: r, relative: s, reloadDocument: i, replace: o, state: a, target: l, to: u, preventScrollReset: c, viewTransition: d} = t, f = jT(t, DT), {basename: h} = b.useContext(ls), v, g = !1;
    if (typeof u == "string" && zT.test(u) && (v = u,
    FT))
        try {
            let y = new URL(window.location.href)
              , S = u.startsWith("//") ? new URL(y.protocol + u) : new URL(u)
              , C = ih(S.pathname, h);
            S.origin === y.origin && C != null ? u = C + S.search + S.hash : g = !0
        } catch {}
    let w = pT(u, {
        relative: s
    })
      , m = $T(u, {
        replace: o,
        state: a,
        target: l,
        preventScrollReset: c,
        relative: s,
        viewTransition: d
    });
    function p(y) {
        r && r(y),
        y.defaultPrevented || m(y)
    }
    return b.createElement("a", wd({}, f, {
        href: v || w,
        onClick: g || i ? r : p,
        ref: n,
        target: l
    }))
});
var Pm;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration",
    e.UseSubmit = "useSubmit",
    e.UseSubmitFetcher = "useSubmitFetcher",
    e.UseFetcher = "useFetcher",
    e.useViewTransitionState = "useViewTransitionState"
}
)(Pm || (Pm = {}));
var _m;
(function(e) {
    e.UseFetcher = "useFetcher",
    e.UseFetchers = "useFetchers",
    e.UseScrollRestoration = "useScrollRestoration"
}
)(_m || (_m = {}));
function $T(e, t) {
    let {target: n, replace: r, state: s, preventScrollReset: i, relative: o, viewTransition: a} = t === void 0 ? {} : t
      , l = mT()
      , u = xi()
      , c = vx(e, {
        relative: o
    });
    return b.useCallback(d => {
        if (OT(d, n)) {
            d.preventDefault();
            let f = r !== void 0 ? r : Tl(u) === Tl(c);
            l(e, {
                replace: f,
                state: s,
                preventScrollReset: i,
                relative: o,
                viewTransition: a
            })
        }
    }
    , [u, l, c, r, s, n, e, i, o, a])
}
var Rm = ["light", "dark"]
  , BT = "(prefers-color-scheme: dark)"
  , UT = b.createContext(void 0)
  , WT = {
    setTheme: e => {}
    ,
    themes: []
}
  , HT = () => {
    var e;
    return (e = b.useContext(UT)) != null ? e : WT
}
;
b.memo( ({forcedTheme: e, storageKey: t, attribute: n, enableSystem: r, enableColorScheme: s, defaultTheme: i, value: o, attrs: a, nonce: l}) => {
    let u = i === "system"
      , c = n === "class" ? `var d=document.documentElement,c=d.classList;${`c.remove(${a.map(v => `'${v}'`).join(",")})`};` : `var d=document.documentElement,n='${n}',s='setAttribute';`
      , d = s ? Rm.includes(i) && i ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${i}'` : "if(e==='light'||e==='dark')d.style.colorScheme=e" : ""
      , f = (v, g=!1, w=!0) => {
        let m = o ? o[v] : v
          , p = g ? v + "|| ''" : `'${m}'`
          , y = "";
        return s && w && !g && Rm.includes(v) && (y += `d.style.colorScheme = '${v}';`),
        n === "class" ? g || m ? y += `c.add(${p})` : y += "null" : m && (y += `d[s](n,${p})`),
        y
    }
      , h = e ? `!function(){${c}${f(e)}}()` : r ? `!function(){try{${c}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${u})){var t='${BT}',m=window.matchMedia(t);if(m.media!==t||m.matches){${f("dark")}}else{${f("light")}}}else if(e){${o ? `var x=${JSON.stringify(o)};` : ""}${f(o ? "x[e]" : "e", !0)}}${u ? "" : "else{" + f(i, !1, !1) + "}"}${d}}catch(e){}}()` : `!function(){try{${c}var e=localStorage.getItem('${t}');if(e){${o ? `var x=${JSON.stringify(o)};` : ""}${f(o ? "x[e]" : "e", !0)}}else{${f(i, !1, !1)};}${d}}catch(t){}}();`;
    return b.createElement("script", {
        nonce: l,
        dangerouslySetInnerHTML: {
            __html: h
        }
    })
}
);
var KT = e => {
    switch (e) {
    case "success":
        return QT;
    case "info":
        return XT;
    case "warning":
        return YT;
    case "error":
        return qT;
    default:
        return null
    }
}
  , GT = Array(12).fill(0)
  , ZT = ({visible: e, className: t}) => O.createElement("div", {
    className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
    "data-visible": e
}, O.createElement("div", {
    className: "sonner-spinner"
}, GT.map( (n, r) => O.createElement("div", {
    className: "sonner-loading-bar",
    key: `spinner-bar-${r}`
}))))
  , QT = O.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, O.createElement("path", {
    fillRule: "evenodd",
    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
    clipRule: "evenodd"
}))
  , YT = O.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    height: "20",
    width: "20"
}, O.createElement("path", {
    fillRule: "evenodd",
    d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
    clipRule: "evenodd"
}))
  , XT = O.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, O.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
    clipRule: "evenodd"
}))
  , qT = O.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, O.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
    clipRule: "evenodd"
}))
  , JT = O.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
}, O.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
}), O.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
}))
  , eE = () => {
    let[e,t] = O.useState(document.hidden);
    return O.useEffect( () => {
        let n = () => {
            t(document.hidden)
        }
        ;
        return document.addEventListener("visibilitychange", n),
        () => window.removeEventListener("visibilitychange", n)
    }
    , []),
    e
}
  , bd = 1
  , tE = class {
    constructor() {
        this.subscribe = e => (this.subscribers.push(e),
        () => {
            let t = this.subscribers.indexOf(e);
            this.subscribers.splice(t, 1)
        }
        ),
        this.publish = e => {
            this.subscribers.forEach(t => t(e))
        }
        ,
        this.addToast = e => {
            this.publish(e),
            this.toasts = [...this.toasts, e]
        }
        ,
        this.create = e => {
            var t;
            let {message: n, ...r} = e
              , s = typeof (e == null ? void 0 : e.id) == "number" || ((t = e.id) == null ? void 0 : t.length) > 0 ? e.id : bd++
              , i = this.toasts.find(a => a.id === s)
              , o = e.dismissible === void 0 ? !0 : e.dismissible;
            return this.dismissedToasts.has(s) && this.dismissedToasts.delete(s),
            i ? this.toasts = this.toasts.map(a => a.id === s ? (this.publish({
                ...a,
                ...e,
                id: s,
                title: n
            }),
            {
                ...a,
                ...e,
                id: s,
                dismissible: o,
                title: n
            }) : a) : this.addToast({
                title: n,
                ...r,
                dismissible: o,
                id: s
            }),
            s
        }
        ,
        this.dismiss = e => (this.dismissedToasts.add(e),
        e || this.toasts.forEach(t => {
            this.subscribers.forEach(n => n({
                id: t.id,
                dismiss: !0
            }))
        }
        ),
        this.subscribers.forEach(t => t({
            id: e,
            dismiss: !0
        })),
        e),
        this.message = (e, t) => this.create({
            ...t,
            message: e
        }),
        this.error = (e, t) => this.create({
            ...t,
            message: e,
            type: "error"
        }),
        this.success = (e, t) => this.create({
            ...t,
            type: "success",
            message: e
        }),
        this.info = (e, t) => this.create({
            ...t,
            type: "info",
            message: e
        }),
        this.warning = (e, t) => this.create({
            ...t,
            type: "warning",
            message: e
        }),
        this.loading = (e, t) => this.create({
            ...t,
            type: "loading",
            message: e
        }),
        this.promise = (e, t) => {
            if (!t)
                return;
            let n;
            t.loading !== void 0 && (n = this.create({
                ...t,
                promise: e,
                type: "loading",
                message: t.loading,
                description: typeof t.description != "function" ? t.description : void 0
            }));
            let r = e instanceof Promise ? e : e(), s = n !== void 0, i, o = r.then(async l => {
                if (i = ["resolve", l],
                O.isValidElement(l))
                    s = !1,
                    this.create({
                        id: n,
                        type: "default",
                        message: l
                    });
                else if (rE(l) && !l.ok) {
                    s = !1;
                    let u = typeof t.error == "function" ? await t.error(`HTTP error! status: ${l.status}`) : t.error
                      , c = typeof t.description == "function" ? await t.description(`HTTP error! status: ${l.status}`) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: u,
                        description: c
                    })
                } else if (t.success !== void 0) {
                    s = !1;
                    let u = typeof t.success == "function" ? await t.success(l) : t.success
                      , c = typeof t.description == "function" ? await t.description(l) : t.description;
                    this.create({
                        id: n,
                        type: "success",
                        message: u,
                        description: c
                    })
                }
            }
            ).catch(async l => {
                if (i = ["reject", l],
                t.error !== void 0) {
                    s = !1;
                    let u = typeof t.error == "function" ? await t.error(l) : t.error
                      , c = typeof t.description == "function" ? await t.description(l) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: u,
                        description: c
                    })
                }
            }
            ).finally( () => {
                var l;
                s && (this.dismiss(n),
                n = void 0),
                (l = t.finally) == null || l.call(t)
            }
            ), a = () => new Promise( (l, u) => o.then( () => i[0] === "reject" ? u(i[1]) : l(i[1])).catch(u));
            return typeof n != "string" && typeof n != "number" ? {
                unwrap: a
            } : Object.assign(n, {
                unwrap: a
            })
        }
        ,
        this.custom = (e, t) => {
            let n = (t == null ? void 0 : t.id) || bd++;
            return this.create({
                jsx: e(n),
                id: n,
                ...t
            }),
            n
        }
        ,
        this.getActiveToasts = () => this.toasts.filter(e => !this.dismissedToasts.has(e.id)),
        this.subscribers = [],
        this.toasts = [],
        this.dismissedToasts = new Set
    }
}
  , it = new tE
  , nE = (e, t) => {
    let n = (t == null ? void 0 : t.id) || bd++;
    return it.addToast({
        title: e,
        ...t,
        id: n
    }),
    n
}
  , rE = e => e && typeof e == "object" && "ok"in e && typeof e.ok == "boolean" && "status"in e && typeof e.status == "number"
  , sE = nE
  , iE = () => it.toasts
  , oE = () => it.getActiveToasts()
  , Sd = Object.assign(sE, {
    success: it.success,
    info: it.info,
    warning: it.warning,
    error: it.error,
    custom: it.custom,
    message: it.message,
    promise: it.promise,
    dismiss: it.dismiss,
    loading: it.loading
}, {
    getHistory: iE,
    getToasts: oE
});
function aE(e, {insertAt: t}={}) {
    if (typeof document > "u")
        return;
    let n = document.head || document.getElementsByTagName("head")[0]
      , r = document.createElement("style");
    r.type = "text/css",
    t === "top" && n.firstChild ? n.insertBefore(r, n.firstChild) : n.appendChild(r),
    r.styleSheet ? r.styleSheet.cssText = e : r.appendChild(document.createTextNode(e))
}
aE(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function Sa(e) {
    return e.label !== void 0
}
var lE = 3
  , uE = "32px"
  , cE = "16px"
  , Am = 4e3
  , dE = 356
  , fE = 14
  , hE = 20
  , pE = 200;
function It(...e) {
    return e.filter(Boolean).join(" ")
}
function mE(e) {
    let[t,n] = e.split("-")
      , r = [];
    return t && r.push(t),
    n && r.push(n),
    r
}
var gE = e => {
    var t, n, r, s, i, o, a, l, u, c, d;
    let {invert: f, toast: h, unstyled: v, interacting: g, setHeights: w, visibleToasts: m, heights: p, index: y, toasts: S, expanded: C, removeToast: k, defaultRichColors: T, closeButton: E, style: N, cancelButtonStyle: _, actionButtonStyle: V, className: L="", descriptionClassName: G="", duration: D, position: Z, gap: W, loadingIcon: X, expandByDefault: P, classNames: R, icons: I, closeButtonAriaLabel: K="Close toast", pauseWhenPageIsHidden: H} = e
      , [ne,se] = O.useState(null)
      , [_e,We] = O.useState(null)
      , [ue,ds] = O.useState(!1)
      , [Mn,Nr] = O.useState(!1)
      , [On,fs] = O.useState(!1)
      , [Dn,ea] = O.useState(!1)
      , [Su,ta] = O.useState(!1)
      , [Cu,Ri] = O.useState(0)
      , [hs,Jh] = O.useState(0)
      , Ai = O.useRef(h.duration || D || Am)
      , ep = O.useRef(null)
      , jr = O.useRef(null)
      , Lb = y === 0
      , Ib = y + 1 <= m
      , St = h.type
      , ps = h.dismissible !== !1
      , Vb = h.className || ""
      , Fb = h.descriptionClassName || ""
      , na = O.useMemo( () => p.findIndex(q => q.toastId === h.id) || 0, [p, h.id])
      , zb = O.useMemo( () => {
        var q;
        return (q = h.closeButton) != null ? q : E
    }
    , [h.closeButton, E])
      , tp = O.useMemo( () => h.duration || D || Am, [h.duration, D])
      , ku = O.useRef(0)
      , ms = O.useRef(0)
      , np = O.useRef(0)
      , gs = O.useRef(null)
      , [$b,Bb] = Z.split("-")
      , rp = O.useMemo( () => p.reduce( (q, de, ye) => ye >= na ? q : q + de.height, 0), [p, na])
      , sp = eE()
      , Ub = h.invert || f
      , Tu = St === "loading";
    ms.current = O.useMemo( () => na * W + rp, [na, rp]),
    O.useEffect( () => {
        Ai.current = tp
    }
    , [tp]),
    O.useEffect( () => {
        ds(!0)
    }
    , []),
    O.useEffect( () => {
        let q = jr.current;
        if (q) {
            let de = q.getBoundingClientRect().height;
            return Jh(de),
            w(ye => [{
                toastId: h.id,
                height: de,
                position: h.position
            }, ...ye]),
            () => w(ye => ye.filter(Mt => Mt.toastId !== h.id))
        }
    }
    , [w, h.id]),
    O.useLayoutEffect( () => {
        if (!ue)
            return;
        let q = jr.current
          , de = q.style.height;
        q.style.height = "auto";
        let ye = q.getBoundingClientRect().height;
        q.style.height = de,
        Jh(ye),
        w(Mt => Mt.find(Ot => Ot.toastId === h.id) ? Mt.map(Ot => Ot.toastId === h.id ? {
            ...Ot,
            height: ye
        } : Ot) : [{
            toastId: h.id,
            height: ye,
            position: h.position
        }, ...Mt])
    }
    , [ue, h.title, h.description, w, h.id]);
    let Ln = O.useCallback( () => {
        Nr(!0),
        Ri(ms.current),
        w(q => q.filter(de => de.toastId !== h.id)),
        setTimeout( () => {
            k(h)
        }
        , pE)
    }
    , [h, k, w, ms]);
    O.useEffect( () => {
        if (h.promise && St === "loading" || h.duration === 1 / 0 || h.type === "loading")
            return;
        let q;
        return C || g || H && sp ? ( () => {
            if (np.current < ku.current) {
                let de = new Date().getTime() - ku.current;
                Ai.current = Ai.current - de
            }
            np.current = new Date().getTime()
        }
        )() : Ai.current !== 1 / 0 && (ku.current = new Date().getTime(),
        q = setTimeout( () => {
            var de;
            (de = h.onAutoClose) == null || de.call(h, h),
            Ln()
        }
        , Ai.current)),
        () => clearTimeout(q)
    }
    , [C, g, h, St, H, sp, Ln]),
    O.useEffect( () => {
        h.delete && Ln()
    }
    , [Ln, h.delete]);
    function Wb() {
        var q, de, ye;
        return I != null && I.loading ? O.createElement("div", {
            className: It(R == null ? void 0 : R.loader, (q = h == null ? void 0 : h.classNames) == null ? void 0 : q.loader, "sonner-loader"),
            "data-visible": St === "loading"
        }, I.loading) : X ? O.createElement("div", {
            className: It(R == null ? void 0 : R.loader, (de = h == null ? void 0 : h.classNames) == null ? void 0 : de.loader, "sonner-loader"),
            "data-visible": St === "loading"
        }, X) : O.createElement(ZT, {
            className: It(R == null ? void 0 : R.loader, (ye = h == null ? void 0 : h.classNames) == null ? void 0 : ye.loader),
            visible: St === "loading"
        })
    }
    return O.createElement("li", {
        tabIndex: 0,
        ref: jr,
        className: It(L, Vb, R == null ? void 0 : R.toast, (t = h == null ? void 0 : h.classNames) == null ? void 0 : t.toast, R == null ? void 0 : R.default, R == null ? void 0 : R[St], (n = h == null ? void 0 : h.classNames) == null ? void 0 : n[St]),
        "data-sonner-toast": "",
        "data-rich-colors": (r = h.richColors) != null ? r : T,
        "data-styled": !(h.jsx || h.unstyled || v),
        "data-mounted": ue,
        "data-promise": !!h.promise,
        "data-swiped": Su,
        "data-removed": Mn,
        "data-visible": Ib,
        "data-y-position": $b,
        "data-x-position": Bb,
        "data-index": y,
        "data-front": Lb,
        "data-swiping": On,
        "data-dismissible": ps,
        "data-type": St,
        "data-invert": Ub,
        "data-swipe-out": Dn,
        "data-swipe-direction": _e,
        "data-expanded": !!(C || P && ue),
        style: {
            "--index": y,
            "--toasts-before": y,
            "--z-index": S.length - y,
            "--offset": `${Mn ? Cu : ms.current}px`,
            "--initial-height": P ? "auto" : `${hs}px`,
            ...N,
            ...h.style
        },
        onDragEnd: () => {
            fs(!1),
            se(null),
            gs.current = null
        }
        ,
        onPointerDown: q => {
            Tu || !ps || (ep.current = new Date,
            Ri(ms.current),
            q.target.setPointerCapture(q.pointerId),
            q.target.tagName !== "BUTTON" && (fs(!0),
            gs.current = {
                x: q.clientX,
                y: q.clientY
            }))
        }
        ,
        onPointerUp: () => {
            var q, de, ye, Mt;
            if (Dn || !ps)
                return;
            gs.current = null;
            let Ot = Number(((q = jr.current) == null ? void 0 : q.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0)
              , In = Number(((de = jr.current) == null ? void 0 : de.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0)
              , Mr = new Date().getTime() - ((ye = ep.current) == null ? void 0 : ye.getTime())
              , Dt = ne === "x" ? Ot : In
              , Vn = Math.abs(Dt) / Mr;
            if (Math.abs(Dt) >= hE || Vn > .11) {
                Ri(ms.current),
                (Mt = h.onDismiss) == null || Mt.call(h, h),
                We(ne === "x" ? Ot > 0 ? "right" : "left" : In > 0 ? "down" : "up"),
                Ln(),
                ea(!0),
                ta(!1);
                return
            }
            fs(!1),
            se(null)
        }
        ,
        onPointerMove: q => {
            var de, ye, Mt, Ot;
            if (!gs.current || !ps || ((de = window.getSelection()) == null ? void 0 : de.toString().length) > 0)
                return;
            let In = q.clientY - gs.current.y
              , Mr = q.clientX - gs.current.x
              , Dt = (ye = e.swipeDirections) != null ? ye : mE(Z);
            !ne && (Math.abs(Mr) > 1 || Math.abs(In) > 1) && se(Math.abs(Mr) > Math.abs(In) ? "x" : "y");
            let Vn = {
                x: 0,
                y: 0
            };
            ne === "y" ? (Dt.includes("top") || Dt.includes("bottom")) && (Dt.includes("top") && In < 0 || Dt.includes("bottom") && In > 0) && (Vn.y = In) : ne === "x" && (Dt.includes("left") || Dt.includes("right")) && (Dt.includes("left") && Mr < 0 || Dt.includes("right") && Mr > 0) && (Vn.x = Mr),
            (Math.abs(Vn.x) > 0 || Math.abs(Vn.y) > 0) && ta(!0),
            (Mt = jr.current) == null || Mt.style.setProperty("--swipe-amount-x", `${Vn.x}px`),
            (Ot = jr.current) == null || Ot.style.setProperty("--swipe-amount-y", `${Vn.y}px`)
        }
    }, zb && !h.jsx ? O.createElement("button", {
        "aria-label": K,
        "data-disabled": Tu,
        "data-close-button": !0,
        onClick: Tu || !ps ? () => {}
        : () => {
            var q;
            Ln(),
            (q = h.onDismiss) == null || q.call(h, h)
        }
        ,
        className: It(R == null ? void 0 : R.closeButton, (s = h == null ? void 0 : h.classNames) == null ? void 0 : s.closeButton)
    }, (i = I == null ? void 0 : I.close) != null ? i : JT) : null, h.jsx || b.isValidElement(h.title) ? h.jsx ? h.jsx : typeof h.title == "function" ? h.title() : h.title : O.createElement(O.Fragment, null, St || h.icon || h.promise ? O.createElement("div", {
        "data-icon": "",
        className: It(R == null ? void 0 : R.icon, (o = h == null ? void 0 : h.classNames) == null ? void 0 : o.icon)
    }, h.promise || h.type === "loading" && !h.icon ? h.icon || Wb() : null, h.type !== "loading" ? h.icon || (I == null ? void 0 : I[St]) || KT(St) : null) : null, O.createElement("div", {
        "data-content": "",
        className: It(R == null ? void 0 : R.content, (a = h == null ? void 0 : h.classNames) == null ? void 0 : a.content)
    }, O.createElement("div", {
        "data-title": "",
        className: It(R == null ? void 0 : R.title, (l = h == null ? void 0 : h.classNames) == null ? void 0 : l.title)
    }, typeof h.title == "function" ? h.title() : h.title), h.description ? O.createElement("div", {
        "data-description": "",
        className: It(G, Fb, R == null ? void 0 : R.description, (u = h == null ? void 0 : h.classNames) == null ? void 0 : u.description)
    }, typeof h.description == "function" ? h.description() : h.description) : null), b.isValidElement(h.cancel) ? h.cancel : h.cancel && Sa(h.cancel) ? O.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: h.cancelButtonStyle || _,
        onClick: q => {
            var de, ye;
            Sa(h.cancel) && ps && ((ye = (de = h.cancel).onClick) == null || ye.call(de, q),
            Ln())
        }
        ,
        className: It(R == null ? void 0 : R.cancelButton, (c = h == null ? void 0 : h.classNames) == null ? void 0 : c.cancelButton)
    }, h.cancel.label) : null, b.isValidElement(h.action) ? h.action : h.action && Sa(h.action) ? O.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: h.actionButtonStyle || V,
        onClick: q => {
            var de, ye;
            Sa(h.action) && ((ye = (de = h.action).onClick) == null || ye.call(de, q),
            !q.defaultPrevented && Ln())
        }
        ,
        className: It(R == null ? void 0 : R.actionButton, (d = h == null ? void 0 : h.classNames) == null ? void 0 : d.actionButton)
    }, h.action.label) : null))
}
;
function Nm() {
    if (typeof window > "u" || typeof document > "u")
        return "ltr";
    let e = document.documentElement.getAttribute("dir");
    return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e
}
function yE(e, t) {
    let n = {};
    return [e, t].forEach( (r, s) => {
        let i = s === 1
          , o = i ? "--mobile-offset" : "--offset"
          , a = i ? cE : uE;
        function l(u) {
            ["top", "right", "bottom", "left"].forEach(c => {
                n[`${o}-${c}`] = typeof u == "number" ? `${u}px` : u
            }
            )
        }
        typeof r == "number" || typeof r == "string" ? l(r) : typeof r == "object" ? ["top", "right", "bottom", "left"].forEach(u => {
            r[u] === void 0 ? n[`${o}-${u}`] = a : n[`${o}-${u}`] = typeof r[u] == "number" ? `${r[u]}px` : r[u]
        }
        ) : l(a)
    }
    ),
    n
}
var vE = b.forwardRef(function(e, t) {
    let {invert: n, position: r="bottom-right", hotkey: s=["altKey", "KeyT"], expand: i, closeButton: o, className: a, offset: l, mobileOffset: u, theme: c="light", richColors: d, duration: f, style: h, visibleToasts: v=lE, toastOptions: g, dir: w=Nm(), gap: m=fE, loadingIcon: p, icons: y, containerAriaLabel: S="Notifications", pauseWhenPageIsHidden: C} = e
      , [k,T] = O.useState([])
      , E = O.useMemo( () => Array.from(new Set([r].concat(k.filter(H => H.position).map(H => H.position)))), [k, r])
      , [N,_] = O.useState([])
      , [V,L] = O.useState(!1)
      , [G,D] = O.useState(!1)
      , [Z,W] = O.useState(c !== "system" ? c : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      , X = O.useRef(null)
      , P = s.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , R = O.useRef(null)
      , I = O.useRef(!1)
      , K = O.useCallback(H => {
        T(ne => {
            var se;
            return (se = ne.find(_e => _e.id === H.id)) != null && se.delete || it.dismiss(H.id),
            ne.filter( ({id: _e}) => _e !== H.id)
        }
        )
    }
    , []);
    return O.useEffect( () => it.subscribe(H => {
        if (H.dismiss) {
            T(ne => ne.map(se => se.id === H.id ? {
                ...se,
                delete: !0
            } : se));
            return
        }
        setTimeout( () => {
            tx.flushSync( () => {
                T(ne => {
                    let se = ne.findIndex(_e => _e.id === H.id);
                    return se !== -1 ? [...ne.slice(0, se), {
                        ...ne[se],
                        ...H
                    }, ...ne.slice(se + 1)] : [H, ...ne]
                }
                )
            }
            )
        }
        )
    }
    ), []),
    O.useEffect( () => {
        if (c !== "system") {
            W(c);
            return
        }
        if (c === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? W("dark") : W("light")),
        typeof window > "u")
            return;
        let H = window.matchMedia("(prefers-color-scheme: dark)");
        try {
            H.addEventListener("change", ({matches: ne}) => {
                W(ne ? "dark" : "light")
            }
            )
        } catch {
            H.addListener( ({matches: se}) => {
                try {
                    W(se ? "dark" : "light")
                } catch (_e) {
                    console.error(_e)
                }
            }
            )
        }
    }
    , [c]),
    O.useEffect( () => {
        k.length <= 1 && L(!1)
    }
    , [k]),
    O.useEffect( () => {
        let H = ne => {
            var se, _e;
            s.every(We => ne[We] || ne.code === We) && (L(!0),
            (se = X.current) == null || se.focus()),
            ne.code === "Escape" && (document.activeElement === X.current || (_e = X.current) != null && _e.contains(document.activeElement)) && L(!1)
        }
        ;
        return document.addEventListener("keydown", H),
        () => document.removeEventListener("keydown", H)
    }
    , [s]),
    O.useEffect( () => {
        if (X.current)
            return () => {
                R.current && (R.current.focus({
                    preventScroll: !0
                }),
                R.current = null,
                I.current = !1)
            }
    }
    , [X.current]),
    O.createElement("section", {
        ref: t,
        "aria-label": `${S} ${P}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0
    }, E.map( (H, ne) => {
        var se;
        let[_e,We] = H.split("-");
        return k.length ? O.createElement("ol", {
            key: H,
            dir: w === "auto" ? Nm() : w,
            tabIndex: -1,
            ref: X,
            className: a,
            "data-sonner-toaster": !0,
            "data-theme": Z,
            "data-y-position": _e,
            "data-lifted": V && k.length > 1 && !i,
            "data-x-position": We,
            style: {
                "--front-toast-height": `${((se = N[0]) == null ? void 0 : se.height) || 0}px`,
                "--width": `${dE}px`,
                "--gap": `${m}px`,
                ...h,
                ...yE(l, u)
            },
            onBlur: ue => {
                I.current && !ue.currentTarget.contains(ue.relatedTarget) && (I.current = !1,
                R.current && (R.current.focus({
                    preventScroll: !0
                }),
                R.current = null))
            }
            ,
            onFocus: ue => {
                ue.target instanceof HTMLElement && ue.target.dataset.dismissible === "false" || I.current || (I.current = !0,
                R.current = ue.relatedTarget)
            }
            ,
            onMouseEnter: () => L(!0),
            onMouseMove: () => L(!0),
            onMouseLeave: () => {
                G || L(!1)
            }
            ,
            onDragEnd: () => L(!1),
            onPointerDown: ue => {
                ue.target instanceof HTMLElement && ue.target.dataset.dismissible === "false" || D(!0)
            }
            ,
            onPointerUp: () => D(!1)
        }, k.filter(ue => !ue.position && ne === 0 || ue.position === H).map( (ue, ds) => {
            var Mn, Nr;
            return O.createElement(gE, {
                key: ue.id,
                icons: y,
                index: ds,
                toast: ue,
                defaultRichColors: d,
                duration: (Mn = g == null ? void 0 : g.duration) != null ? Mn : f,
                className: g == null ? void 0 : g.className,
                descriptionClassName: g == null ? void 0 : g.descriptionClassName,
                invert: n,
                visibleToasts: v,
                closeButton: (Nr = g == null ? void 0 : g.closeButton) != null ? Nr : o,
                interacting: G,
                position: H,
                style: g == null ? void 0 : g.style,
                unstyled: g == null ? void 0 : g.unstyled,
                classNames: g == null ? void 0 : g.classNames,
                cancelButtonStyle: g == null ? void 0 : g.cancelButtonStyle,
                actionButtonStyle: g == null ? void 0 : g.actionButtonStyle,
                removeToast: K,
                toasts: k.filter(On => On.position == ue.position),
                heights: N.filter(On => On.position == ue.position),
                setHeights: _,
                expandByDefault: i,
                gap: m,
                loadingIcon: p,
                expanded: V,
                pauseWhenPageIsHidden: C,
                swipeDirections: e.swipeDirections
            })
        }
        )) : null
    }
    ))
});
const xE = ({...e}) => {
    const {theme: t="system"} = HT();
    return x.jsx(vE, {
        theme: t,
        className: "toaster group",
        toastOptions: {
            classNames: {
                toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                description: "group-[.toast]:text-muted-foreground",
                actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
            }
        },
        ...e
    })
}
  , wE = 1
  , bE = 1e6;
let tc = 0;
function SE() {
    return tc = (tc + 1) % Number.MAX_SAFE_INTEGER,
    tc.toString()
}
const nc = new Map
  , jm = e => {
    if (nc.has(e))
        return;
    const t = setTimeout( () => {
        nc.delete(e),
        ro({
            type: "REMOVE_TOAST",
            toastId: e
        })
    }
    , bE);
    nc.set(e, t)
}
  , CE = (e, t) => {
    switch (t.type) {
    case "ADD_TOAST":
        return {
            ...e,
            toasts: [t.toast, ...e.toasts].slice(0, wE)
        };
    case "UPDATE_TOAST":
        return {
            ...e,
            toasts: e.toasts.map(n => n.id === t.toast.id ? {
                ...n,
                ...t.toast
            } : n)
        };
    case "DISMISS_TOAST":
        {
            const {toastId: n} = t;
            return n ? jm(n) : e.toasts.forEach(r => {
                jm(r.id)
            }
            ),
            {
                ...e,
                toasts: e.toasts.map(r => r.id === n || n === void 0 ? {
                    ...r,
                    open: !1
                } : r)
            }
        }
    case "REMOVE_TOAST":
        return t.toastId === void 0 ? {
            ...e,
            toasts: []
        } : {
            ...e,
            toasts: e.toasts.filter(n => n.id !== t.toastId)
        }
    }
}
  , Wa = [];
let Ha = {
    toasts: []
};
function ro(e) {
    Ha = CE(Ha, e),
    Wa.forEach(t => {
        t(Ha)
    }
    )
}
function kE({...e}) {
    const t = SE()
      , n = s => ro({
        type: "UPDATE_TOAST",
        toast: {
            ...s,
            id: t
        }
    })
      , r = () => ro({
        type: "DISMISS_TOAST",
        toastId: t
    });
    return ro({
        type: "ADD_TOAST",
        toast: {
            ...e,
            id: t,
            open: !0,
            onOpenChange: s => {
                s || r()
            }
        }
    }),
    {
        id: t,
        dismiss: r,
        update: n
    }
}
function TE() {
    const [e,t] = b.useState(Ha);
    return b.useEffect( () => (Wa.push(t),
    () => {
        const n = Wa.indexOf(t);
        n > -1 && Wa.splice(n, 1)
    }
    ), [e]),
    {
        ...e,
        toast: kE,
        dismiss: n => ro({
            type: "DISMISS_TOAST",
            toastId: n
        })
    }
}
function Oe(e, t, {checkForDefaultPrevented: n=!0}={}) {
    return function(s) {
        if (e == null || e(s),
        n === !1 || !s.defaultPrevented)
            return t == null ? void 0 : t(s)
    }
}
function Mm(e, t) {
    if (typeof e == "function")
        return e(t);
    e != null && (e.current = t)
}
function bx(...e) {
    return t => {
        let n = !1;
        const r = e.map(s => {
            const i = Mm(s, t);
            return !n && typeof i == "function" && (n = !0),
            i
        }
        );
        if (n)
            return () => {
                for (let s = 0; s < r.length; s++) {
                    const i = r[s];
                    typeof i == "function" ? i() : Mm(e[s], null)
                }
            }
    }
}
function Xt(...e) {
    return b.useCallback(bx(...e), e)
}
function uu(e, t=[]) {
    let n = [];
    function r(i, o) {
        const a = b.createContext(o)
          , l = n.length;
        n = [...n, o];
        const u = d => {
            var m;
            const {scope: f, children: h, ...v} = d
              , g = ((m = f == null ? void 0 : f[e]) == null ? void 0 : m[l]) || a
              , w = b.useMemo( () => v, Object.values(v));
            return x.jsx(g.Provider, {
                value: w,
                children: h
            })
        }
        ;
        u.displayName = i + "Provider";
        function c(d, f) {
            var g;
            const h = ((g = f == null ? void 0 : f[e]) == null ? void 0 : g[l]) || a
              , v = b.useContext(h);
            if (v)
                return v;
            if (o !== void 0)
                return o;
            throw new Error(`\`${d}\` must be used within \`${i}\``)
        }
        return [u, c]
    }
    const s = () => {
        const i = n.map(o => b.createContext(o));
        return function(a) {
            const l = (a == null ? void 0 : a[e]) || i;
            return b.useMemo( () => ({
                [`__scope${e}`]: {
                    ...a,
                    [e]: l
                }
            }), [a, l])
        }
    }
    ;
    return s.scopeName = e,
    [r, EE(s, ...t)]
}
function EE(...e) {
    const t = e[0];
    if (e.length === 1)
        return t;
    const n = () => {
        const r = e.map(s => ({
            useScope: s(),
            scopeName: s.scopeName
        }));
        return function(i) {
            const o = r.reduce( (a, {useScope: l, scopeName: u}) => {
                const d = l(i)[`__scope${u}`];
                return {
                    ...a,
                    ...d
                }
            }
            , {});
            return b.useMemo( () => ({
                [`__scope${t.scopeName}`]: o
            }), [o])
        }
    }
    ;
    return n.scopeName = t.scopeName,
    n
}
function Cd(e) {
    const t = PE(e)
      , n = b.forwardRef( (r, s) => {
        const {children: i, ...o} = r
          , a = b.Children.toArray(i)
          , l = a.find(RE);
        if (l) {
            const u = l.props.children
              , c = a.map(d => d === l ? b.Children.count(u) > 1 ? b.Children.only(null) : b.isValidElement(u) ? u.props.children : null : d);
            return x.jsx(t, {
                ...o,
                ref: s,
                children: b.isValidElement(u) ? b.cloneElement(u, void 0, c) : null
            })
        }
        return x.jsx(t, {
            ...o,
            ref: s,
            children: i
        })
    }
    );
    return n.displayName = `${e}.Slot`,
    n
}
function PE(e) {
    const t = b.forwardRef( (n, r) => {
        const {children: s, ...i} = n;
        if (b.isValidElement(s)) {
            const o = NE(s)
              , a = AE(i, s.props);
            return s.type !== b.Fragment && (a.ref = r ? bx(r, o) : o),
            b.cloneElement(s, a)
        }
        return b.Children.count(s) > 1 ? b.Children.only(null) : null
    }
    );
    return t.displayName = `${e}.SlotClone`,
    t
}
var Sx = Symbol("radix.slottable");
function _E(e) {
    const t = ({children: n}) => x.jsx(x.Fragment, {
        children: n
    });
    return t.displayName = `${e}.Slottable`,
    t.__radixId = Sx,
    t
}
function RE(e) {
    return b.isValidElement(e) && typeof e.type == "function" && "__radixId"in e.type && e.type.__radixId === Sx
}
function AE(e, t) {
    const n = {
        ...t
    };
    for (const r in t) {
        const s = e[r]
          , i = t[r];
        /^on[A-Z]/.test(r) ? s && i ? n[r] = (...a) => {
            const l = i(...a);
            return s(...a),
            l
        }
        : s && (n[r] = s) : r === "style" ? n[r] = {
            ...s,
            ...i
        } : r === "className" && (n[r] = [s, i].filter(Boolean).join(" "))
    }
    return {
        ...e,
        ...n
    }
}
function NE(e) {
    var r, s;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
function jE(e) {
    const t = e + "CollectionProvider"
      , [n,r] = uu(t)
      , [s,i] = n(t, {
        collectionRef: {
            current: null
        },
        itemMap: new Map
    })
      , o = g => {
        const {scope: w, children: m} = g
          , p = O.useRef(null)
          , y = O.useRef(new Map).current;
        return x.jsx(s, {
            scope: w,
            itemMap: y,
            collectionRef: p,
            children: m
        })
    }
    ;
    o.displayName = t;
    const a = e + "CollectionSlot"
      , l = Cd(a)
      , u = O.forwardRef( (g, w) => {
        const {scope: m, children: p} = g
          , y = i(a, m)
          , S = Xt(w, y.collectionRef);
        return x.jsx(l, {
            ref: S,
            children: p
        })
    }
    );
    u.displayName = a;
    const c = e + "CollectionItemSlot"
      , d = "data-radix-collection-item"
      , f = Cd(c)
      , h = O.forwardRef( (g, w) => {
        const {scope: m, children: p, ...y} = g
          , S = O.useRef(null)
          , C = Xt(w, S)
          , k = i(c, m);
        return O.useEffect( () => (k.itemMap.set(S, {
            ref: S,
            ...y
        }),
        () => void k.itemMap.delete(S))),
        x.jsx(f, {
            [d]: "",
            ref: C,
            children: p
        })
    }
    );
    h.displayName = c;
    function v(g) {
        const w = i(e + "CollectionConsumer", g);
        return O.useCallback( () => {
            const p = w.collectionRef.current;
            if (!p)
                return [];
            const y = Array.from(p.querySelectorAll(`[${d}]`));
            return Array.from(w.itemMap.values()).sort( (k, T) => y.indexOf(k.ref.current) - y.indexOf(T.ref.current))
        }
        , [w.collectionRef, w.itemMap])
    }
    return [{
        Provider: o,
        Slot: u,
        ItemSlot: h
    }, v, r]
}
var ME = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"]
  , ft = ME.reduce( (e, t) => {
    const n = Cd(`Primitive.${t}`)
      , r = b.forwardRef( (s, i) => {
        const {asChild: o, ...a} = s
          , l = o ? n : t;
        return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
        x.jsx(l, {
            ...a,
            ref: i
        })
    }
    );
    return r.displayName = `Primitive.${t}`,
    {
        ...e,
        [t]: r
    }
}
, {});
function Cx(e, t) {
    e && Ko.flushSync( () => e.dispatchEvent(t))
}
function xr(e) {
    const t = b.useRef(e);
    return b.useEffect( () => {
        t.current = e
    }
    ),
    b.useMemo( () => (...n) => {
        var r;
        return (r = t.current) == null ? void 0 : r.call(t, ...n)
    }
    , [])
}
function OE(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = xr(e);
    b.useEffect( () => {
        const r = s => {
            s.key === "Escape" && n(s)
        }
        ;
        return t.addEventListener("keydown", r, {
            capture: !0
        }),
        () => t.removeEventListener("keydown", r, {
            capture: !0
        })
    }
    , [n, t])
}
var DE = "DismissableLayer", kd = "dismissableLayer.update", LE = "dismissableLayer.pointerDownOutside", IE = "dismissableLayer.focusOutside", Om, kx = b.createContext({
    layers: new Set,
    layersWithOutsidePointerEventsDisabled: new Set,
    branches: new Set
}), ah = b.forwardRef( (e, t) => {
    const {disableOutsidePointerEvents: n=!1, onEscapeKeyDown: r, onPointerDownOutside: s, onFocusOutside: i, onInteractOutside: o, onDismiss: a, ...l} = e
      , u = b.useContext(kx)
      , [c,d] = b.useState(null)
      , f = (c == null ? void 0 : c.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document)
      , [,h] = b.useState({})
      , v = Xt(t, T => d(T))
      , g = Array.from(u.layers)
      , [w] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1)
      , m = g.indexOf(w)
      , p = c ? g.indexOf(c) : -1
      , y = u.layersWithOutsidePointerEventsDisabled.size > 0
      , S = p >= m
      , C = FE(T => {
        const E = T.target
          , N = [...u.branches].some(_ => _.contains(E));
        !S || N || (s == null || s(T),
        o == null || o(T),
        T.defaultPrevented || a == null || a())
    }
    , f)
      , k = zE(T => {
        const E = T.target;
        [...u.branches].some(_ => _.contains(E)) || (i == null || i(T),
        o == null || o(T),
        T.defaultPrevented || a == null || a())
    }
    , f);
    return OE(T => {
        p === u.layers.size - 1 && (r == null || r(T),
        !T.defaultPrevented && a && (T.preventDefault(),
        a()))
    }
    , f),
    b.useEffect( () => {
        if (c)
            return n && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (Om = f.body.style.pointerEvents,
            f.body.style.pointerEvents = "none"),
            u.layersWithOutsidePointerEventsDisabled.add(c)),
            u.layers.add(c),
            Dm(),
            () => {
                n && u.layersWithOutsidePointerEventsDisabled.size === 1 && (f.body.style.pointerEvents = Om)
            }
    }
    , [c, f, n, u]),
    b.useEffect( () => () => {
        c && (u.layers.delete(c),
        u.layersWithOutsidePointerEventsDisabled.delete(c),
        Dm())
    }
    , [c, u]),
    b.useEffect( () => {
        const T = () => h({});
        return document.addEventListener(kd, T),
        () => document.removeEventListener(kd, T)
    }
    , []),
    x.jsx(ft.div, {
        ...l,
        ref: v,
        style: {
            pointerEvents: y ? S ? "auto" : "none" : void 0,
            ...e.style
        },
        onFocusCapture: Oe(e.onFocusCapture, k.onFocusCapture),
        onBlurCapture: Oe(e.onBlurCapture, k.onBlurCapture),
        onPointerDownCapture: Oe(e.onPointerDownCapture, C.onPointerDownCapture)
    })
}
);
ah.displayName = DE;
var VE = "DismissableLayerBranch"
  , Tx = b.forwardRef( (e, t) => {
    const n = b.useContext(kx)
      , r = b.useRef(null)
      , s = Xt(t, r);
    return b.useEffect( () => {
        const i = r.current;
        if (i)
            return n.branches.add(i),
            () => {
                n.branches.delete(i)
            }
    }
    , [n.branches]),
    x.jsx(ft.div, {
        ...e,
        ref: s
    })
}
);
Tx.displayName = VE;
function FE(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = xr(e)
      , r = b.useRef(!1)
      , s = b.useRef( () => {}
    );
    return b.useEffect( () => {
        const i = a => {
            if (a.target && !r.current) {
                let l = function() {
                    Ex(LE, n, u, {
                        discrete: !0
                    })
                };
                const u = {
                    originalEvent: a
                };
                a.pointerType === "touch" ? (t.removeEventListener("click", s.current),
                s.current = l,
                t.addEventListener("click", s.current, {
                    once: !0
                })) : l()
            } else
                t.removeEventListener("click", s.current);
            r.current = !1
        }
          , o = window.setTimeout( () => {
            t.addEventListener("pointerdown", i)
        }
        , 0);
        return () => {
            window.clearTimeout(o),
            t.removeEventListener("pointerdown", i),
            t.removeEventListener("click", s.current)
        }
    }
    , [t, n]),
    {
        onPointerDownCapture: () => r.current = !0
    }
}
function zE(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = xr(e)
      , r = b.useRef(!1);
    return b.useEffect( () => {
        const s = i => {
            i.target && !r.current && Ex(IE, n, {
                originalEvent: i
            }, {
                discrete: !1
            })
        }
        ;
        return t.addEventListener("focusin", s),
        () => t.removeEventListener("focusin", s)
    }
    , [t, n]),
    {
        onFocusCapture: () => r.current = !0,
        onBlurCapture: () => r.current = !1
    }
}
function Dm() {
    const e = new CustomEvent(kd);
    document.dispatchEvent(e)
}
function Ex(e, t, n, {discrete: r}) {
    const s = n.originalEvent.target
      , i = new CustomEvent(e,{
        bubbles: !1,
        cancelable: !0,
        detail: n
    });
    t && s.addEventListener(e, t, {
        once: !0
    }),
    r ? Cx(s, i) : s.dispatchEvent(i)
}
var $E = ah
  , BE = Tx
  , wr = globalThis != null && globalThis.document ? b.useLayoutEffect : () => {}
  , UE = "Portal"
  , Px = b.forwardRef( (e, t) => {
    var a;
    const {container: n, ...r} = e
      , [s,i] = b.useState(!1);
    wr( () => i(!0), []);
    const o = n || s && ((a = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : a.body);
    return o ? tx.createPortal(x.jsx(ft.div, {
        ...r,
        ref: t
    }), o) : null
}
);
Px.displayName = UE;
function WE(e, t) {
    return b.useReducer( (n, r) => t[n][r] ?? n, e)
}
var lh = e => {
    const {present: t, children: n} = e
      , r = HE(t)
      , s = typeof n == "function" ? n({
        present: r.isPresent
    }) : b.Children.only(n)
      , i = Xt(r.ref, KE(s));
    return typeof n == "function" || r.isPresent ? b.cloneElement(s, {
        ref: i
    }) : null
}
;
lh.displayName = "Presence";
function HE(e) {
    const [t,n] = b.useState()
      , r = b.useRef(null)
      , s = b.useRef(e)
      , i = b.useRef("none")
      , o = e ? "mounted" : "unmounted"
      , [a,l] = WE(o, {
        mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
        },
        unmounted: {
            MOUNT: "mounted"
        }
    });
    return b.useEffect( () => {
        const u = Ca(r.current);
        i.current = a === "mounted" ? u : "none"
    }
    , [a]),
    wr( () => {
        const u = r.current
          , c = s.current;
        if (c !== e) {
            const f = i.current
              , h = Ca(u);
            e ? l("MOUNT") : h === "none" || (u == null ? void 0 : u.display) === "none" ? l("UNMOUNT") : l(c && f !== h ? "ANIMATION_OUT" : "UNMOUNT"),
            s.current = e
        }
    }
    , [e, l]),
    wr( () => {
        if (t) {
            let u;
            const c = t.ownerDocument.defaultView ?? window
              , d = h => {
                const g = Ca(r.current).includes(h.animationName);
                if (h.target === t && g && (l("ANIMATION_END"),
                !s.current)) {
                    const w = t.style.animationFillMode;
                    t.style.animationFillMode = "forwards",
                    u = c.setTimeout( () => {
                        t.style.animationFillMode === "forwards" && (t.style.animationFillMode = w)
                    }
                    )
                }
            }
              , f = h => {
                h.target === t && (i.current = Ca(r.current))
            }
            ;
            return t.addEventListener("animationstart", f),
            t.addEventListener("animationcancel", d),
            t.addEventListener("animationend", d),
            () => {
                c.clearTimeout(u),
                t.removeEventListener("animationstart", f),
                t.removeEventListener("animationcancel", d),
                t.removeEventListener("animationend", d)
            }
        } else
            l("ANIMATION_END")
    }
    , [t, l]),
    {
        isPresent: ["mounted", "unmountSuspended"].includes(a),
        ref: b.useCallback(u => {
            r.current = u ? getComputedStyle(u) : null,
            n(u)
        }
        , [])
    }
}
function Ca(e) {
    return (e == null ? void 0 : e.animationName) || "none"
}
function KE(e) {
    var r, s;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
var GE = qy[" useInsertionEffect ".trim().toString()] || wr;
function ZE({prop: e, defaultProp: t, onChange: n= () => {}
, caller: r}) {
    const [s,i,o] = QE({
        defaultProp: t,
        onChange: n
    })
      , a = e !== void 0
      , l = a ? e : s;
    {
        const c = b.useRef(e !== void 0);
        b.useEffect( () => {
            const d = c.current;
            d !== a && console.warn(`${r} is changing from ${d ? "controlled" : "uncontrolled"} to ${a ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`),
            c.current = a
        }
        , [a, r])
    }
    const u = b.useCallback(c => {
        var d;
        if (a) {
            const f = YE(c) ? c(e) : c;
            f !== e && ((d = o.current) == null || d.call(o, f))
        } else
            i(c)
    }
    , [a, e, i, o]);
    return [l, u]
}
function QE({defaultProp: e, onChange: t}) {
    const [n,r] = b.useState(e)
      , s = b.useRef(n)
      , i = b.useRef(t);
    return GE( () => {
        i.current = t
    }
    , [t]),
    b.useEffect( () => {
        var o;
        s.current !== n && ((o = i.current) == null || o.call(i, n),
        s.current = n)
    }
    , [n, s]),
    [n, r, i]
}
function YE(e) {
    return typeof e == "function"
}
var XE = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal"
})
  , qE = "VisuallyHidden"
  , cu = b.forwardRef( (e, t) => x.jsx(ft.span, {
    ...e,
    ref: t,
    style: {
        ...XE,
        ...e.style
    }
}));
cu.displayName = qE;
var JE = cu
  , uh = "ToastProvider"
  , [ch,eP,tP] = jE("Toast")
  , [_x,WO] = uu("Toast", [tP])
  , [nP,du] = _x(uh)
  , Rx = e => {
    const {__scopeToast: t, label: n="Notification", duration: r=5e3, swipeDirection: s="right", swipeThreshold: i=50, children: o} = e
      , [a,l] = b.useState(null)
      , [u,c] = b.useState(0)
      , d = b.useRef(!1)
      , f = b.useRef(!1);
    return n.trim() || console.error(`Invalid prop \`label\` supplied to \`${uh}\`. Expected non-empty \`string\`.`),
    x.jsx(ch.Provider, {
        scope: t,
        children: x.jsx(nP, {
            scope: t,
            label: n,
            duration: r,
            swipeDirection: s,
            swipeThreshold: i,
            toastCount: u,
            viewport: a,
            onViewportChange: l,
            onToastAdd: b.useCallback( () => c(h => h + 1), []),
            onToastRemove: b.useCallback( () => c(h => h - 1), []),
            isFocusedToastEscapeKeyDownRef: d,
            isClosePausedRef: f,
            children: o
        })
    })
}
;
Rx.displayName = uh;
var Ax = "ToastViewport"
  , rP = ["F8"]
  , Td = "toast.viewportPause"
  , Ed = "toast.viewportResume"
  , Nx = b.forwardRef( (e, t) => {
    const {__scopeToast: n, hotkey: r=rP, label: s="Notifications ({hotkey})", ...i} = e
      , o = du(Ax, n)
      , a = eP(n)
      , l = b.useRef(null)
      , u = b.useRef(null)
      , c = b.useRef(null)
      , d = b.useRef(null)
      , f = Xt(t, d, o.onViewportChange)
      , h = r.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , v = o.toastCount > 0;
    b.useEffect( () => {
        const w = m => {
            var y;
            r.length !== 0 && r.every(S => m[S] || m.code === S) && ((y = d.current) == null || y.focus())
        }
        ;
        return document.addEventListener("keydown", w),
        () => document.removeEventListener("keydown", w)
    }
    , [r]),
    b.useEffect( () => {
        const w = l.current
          , m = d.current;
        if (v && w && m) {
            const p = () => {
                if (!o.isClosePausedRef.current) {
                    const k = new CustomEvent(Td);
                    m.dispatchEvent(k),
                    o.isClosePausedRef.current = !0
                }
            }
              , y = () => {
                if (o.isClosePausedRef.current) {
                    const k = new CustomEvent(Ed);
                    m.dispatchEvent(k),
                    o.isClosePausedRef.current = !1
                }
            }
              , S = k => {
                !w.contains(k.relatedTarget) && y()
            }
              , C = () => {
                w.contains(document.activeElement) || y()
            }
            ;
            return w.addEventListener("focusin", p),
            w.addEventListener("focusout", S),
            w.addEventListener("pointermove", p),
            w.addEventListener("pointerleave", C),
            window.addEventListener("blur", p),
            window.addEventListener("focus", y),
            () => {
                w.removeEventListener("focusin", p),
                w.removeEventListener("focusout", S),
                w.removeEventListener("pointermove", p),
                w.removeEventListener("pointerleave", C),
                window.removeEventListener("blur", p),
                window.removeEventListener("focus", y)
            }
        }
    }
    , [v, o.isClosePausedRef]);
    const g = b.useCallback( ({tabbingDirection: w}) => {
        const p = a().map(y => {
            const S = y.ref.current
              , C = [S, ...gP(S)];
            return w === "forwards" ? C : C.reverse()
        }
        );
        return (w === "forwards" ? p.reverse() : p).flat()
    }
    , [a]);
    return b.useEffect( () => {
        const w = d.current;
        if (w) {
            const m = p => {
                var C, k, T;
                const y = p.altKey || p.ctrlKey || p.metaKey;
                if (p.key === "Tab" && !y) {
                    const E = document.activeElement
                      , N = p.shiftKey;
                    if (p.target === w && N) {
                        (C = u.current) == null || C.focus();
                        return
                    }
                    const L = g({
                        tabbingDirection: N ? "backwards" : "forwards"
                    })
                      , G = L.findIndex(D => D === E);
                    rc(L.slice(G + 1)) ? p.preventDefault() : N ? (k = u.current) == null || k.focus() : (T = c.current) == null || T.focus()
                }
            }
            ;
            return w.addEventListener("keydown", m),
            () => w.removeEventListener("keydown", m)
        }
    }
    , [a, g]),
    x.jsxs(BE, {
        ref: l,
        role: "region",
        "aria-label": s.replace("{hotkey}", h),
        tabIndex: -1,
        style: {
            pointerEvents: v ? void 0 : "none"
        },
        children: [v && x.jsx(Pd, {
            ref: u,
            onFocusFromOutsideViewport: () => {
                const w = g({
                    tabbingDirection: "forwards"
                });
                rc(w)
            }
        }), x.jsx(ch.Slot, {
            scope: n,
            children: x.jsx(ft.ol, {
                tabIndex: -1,
                ...i,
                ref: f
            })
        }), v && x.jsx(Pd, {
            ref: c,
            onFocusFromOutsideViewport: () => {
                const w = g({
                    tabbingDirection: "backwards"
                });
                rc(w)
            }
        })]
    })
}
);
Nx.displayName = Ax;
var jx = "ToastFocusProxy"
  , Pd = b.forwardRef( (e, t) => {
    const {__scopeToast: n, onFocusFromOutsideViewport: r, ...s} = e
      , i = du(jx, n);
    return x.jsx(cu, {
        "aria-hidden": !0,
        tabIndex: 0,
        ...s,
        ref: t,
        style: {
            position: "fixed"
        },
        onFocus: o => {
            var u;
            const a = o.relatedTarget;
            !((u = i.viewport) != null && u.contains(a)) && r()
        }
    })
}
);
Pd.displayName = jx;
var Zo = "Toast"
  , sP = "toast.swipeStart"
  , iP = "toast.swipeMove"
  , oP = "toast.swipeCancel"
  , aP = "toast.swipeEnd"
  , Mx = b.forwardRef( (e, t) => {
    const {forceMount: n, open: r, defaultOpen: s, onOpenChange: i, ...o} = e
      , [a,l] = ZE({
        prop: r,
        defaultProp: s ?? !0,
        onChange: i,
        caller: Zo
    });
    return x.jsx(lh, {
        present: n || a,
        children: x.jsx(cP, {
            open: a,
            ...o,
            ref: t,
            onClose: () => l(!1),
            onPause: xr(e.onPause),
            onResume: xr(e.onResume),
            onSwipeStart: Oe(e.onSwipeStart, u => {
                u.currentTarget.setAttribute("data-swipe", "start")
            }
            ),
            onSwipeMove: Oe(e.onSwipeMove, u => {
                const {x: c, y: d} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "move"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${c}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${d}px`)
            }
            ),
            onSwipeCancel: Oe(e.onSwipeCancel, u => {
                u.currentTarget.setAttribute("data-swipe", "cancel"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
            }
            ),
            onSwipeEnd: Oe(e.onSwipeEnd, u => {
                const {x: c, y: d} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "end"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${c}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${d}px`),
                l(!1)
            }
            )
        })
    })
}
);
Mx.displayName = Zo;
var [lP,uP] = _x(Zo, {
    onClose() {}
})
  , cP = b.forwardRef( (e, t) => {
    const {__scopeToast: n, type: r="foreground", duration: s, open: i, onClose: o, onEscapeKeyDown: a, onPause: l, onResume: u, onSwipeStart: c, onSwipeMove: d, onSwipeCancel: f, onSwipeEnd: h, ...v} = e
      , g = du(Zo, n)
      , [w,m] = b.useState(null)
      , p = Xt(t, D => m(D))
      , y = b.useRef(null)
      , S = b.useRef(null)
      , C = s || g.duration
      , k = b.useRef(0)
      , T = b.useRef(C)
      , E = b.useRef(0)
      , {onToastAdd: N, onToastRemove: _} = g
      , V = xr( () => {
        var Z;
        (w == null ? void 0 : w.contains(document.activeElement)) && ((Z = g.viewport) == null || Z.focus()),
        o()
    }
    )
      , L = b.useCallback(D => {
        !D || D === 1 / 0 || (window.clearTimeout(E.current),
        k.current = new Date().getTime(),
        E.current = window.setTimeout(V, D))
    }
    , [V]);
    b.useEffect( () => {
        const D = g.viewport;
        if (D) {
            const Z = () => {
                L(T.current),
                u == null || u()
            }
              , W = () => {
                const X = new Date().getTime() - k.current;
                T.current = T.current - X,
                window.clearTimeout(E.current),
                l == null || l()
            }
            ;
            return D.addEventListener(Td, W),
            D.addEventListener(Ed, Z),
            () => {
                D.removeEventListener(Td, W),
                D.removeEventListener(Ed, Z)
            }
        }
    }
    , [g.viewport, C, l, u, L]),
    b.useEffect( () => {
        i && !g.isClosePausedRef.current && L(C)
    }
    , [i, C, g.isClosePausedRef, L]),
    b.useEffect( () => (N(),
    () => _()), [N, _]);
    const G = b.useMemo( () => w ? zx(w) : null, [w]);
    return g.viewport ? x.jsxs(x.Fragment, {
        children: [G && x.jsx(dP, {
            __scopeToast: n,
            role: "status",
            "aria-live": r === "foreground" ? "assertive" : "polite",
            "aria-atomic": !0,
            children: G
        }), x.jsx(lP, {
            scope: n,
            onClose: V,
            children: Ko.createPortal(x.jsx(ch.ItemSlot, {
                scope: n,
                children: x.jsx($E, {
                    asChild: !0,
                    onEscapeKeyDown: Oe(a, () => {
                        g.isFocusedToastEscapeKeyDownRef.current || V(),
                        g.isFocusedToastEscapeKeyDownRef.current = !1
                    }
                    ),
                    children: x.jsx(ft.li, {
                        role: "status",
                        "aria-live": "off",
                        "aria-atomic": !0,
                        tabIndex: 0,
                        "data-state": i ? "open" : "closed",
                        "data-swipe-direction": g.swipeDirection,
                        ...v,
                        ref: p,
                        style: {
                            userSelect: "none",
                            touchAction: "none",
                            ...e.style
                        },
                        onKeyDown: Oe(e.onKeyDown, D => {
                            D.key === "Escape" && (a == null || a(D.nativeEvent),
                            D.nativeEvent.defaultPrevented || (g.isFocusedToastEscapeKeyDownRef.current = !0,
                            V()))
                        }
                        ),
                        onPointerDown: Oe(e.onPointerDown, D => {
                            D.button === 0 && (y.current = {
                                x: D.clientX,
                                y: D.clientY
                            })
                        }
                        ),
                        onPointerMove: Oe(e.onPointerMove, D => {
                            if (!y.current)
                                return;
                            const Z = D.clientX - y.current.x
                              , W = D.clientY - y.current.y
                              , X = !!S.current
                              , P = ["left", "right"].includes(g.swipeDirection)
                              , R = ["left", "up"].includes(g.swipeDirection) ? Math.min : Math.max
                              , I = P ? R(0, Z) : 0
                              , K = P ? 0 : R(0, W)
                              , H = D.pointerType === "touch" ? 10 : 2
                              , ne = {
                                x: I,
                                y: K
                            }
                              , se = {
                                originalEvent: D,
                                delta: ne
                            };
                            X ? (S.current = ne,
                            ka(iP, d, se, {
                                discrete: !1
                            })) : Lm(ne, g.swipeDirection, H) ? (S.current = ne,
                            ka(sP, c, se, {
                                discrete: !1
                            }),
                            D.target.setPointerCapture(D.pointerId)) : (Math.abs(Z) > H || Math.abs(W) > H) && (y.current = null)
                        }
                        ),
                        onPointerUp: Oe(e.onPointerUp, D => {
                            const Z = S.current
                              , W = D.target;
                            if (W.hasPointerCapture(D.pointerId) && W.releasePointerCapture(D.pointerId),
                            S.current = null,
                            y.current = null,
                            Z) {
                                const X = D.currentTarget
                                  , P = {
                                    originalEvent: D,
                                    delta: Z
                                };
                                Lm(Z, g.swipeDirection, g.swipeThreshold) ? ka(aP, h, P, {
                                    discrete: !0
                                }) : ka(oP, f, P, {
                                    discrete: !0
                                }),
                                X.addEventListener("click", R => R.preventDefault(), {
                                    once: !0
                                })
                            }
                        }
                        )
                    })
                })
            }), g.viewport)
        })]
    }) : null
}
)
  , dP = e => {
    const {__scopeToast: t, children: n, ...r} = e
      , s = du(Zo, t)
      , [i,o] = b.useState(!1)
      , [a,l] = b.useState(!1);
    return pP( () => o(!0)),
    b.useEffect( () => {
        const u = window.setTimeout( () => l(!0), 1e3);
        return () => window.clearTimeout(u)
    }
    , []),
    a ? null : x.jsx(Px, {
        asChild: !0,
        children: x.jsx(cu, {
            ...r,
            children: i && x.jsxs(x.Fragment, {
                children: [s.label, " ", n]
            })
        })
    })
}
  , fP = "ToastTitle"
  , Ox = b.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return x.jsx(ft.div, {
        ...r,
        ref: t
    })
}
);
Ox.displayName = fP;
var hP = "ToastDescription"
  , Dx = b.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return x.jsx(ft.div, {
        ...r,
        ref: t
    })
}
);
Dx.displayName = hP;
var Lx = "ToastAction"
  , Ix = b.forwardRef( (e, t) => {
    const {altText: n, ...r} = e;
    return n.trim() ? x.jsx(Fx, {
        altText: n,
        asChild: !0,
        children: x.jsx(dh, {
            ...r,
            ref: t
        })
    }) : (console.error(`Invalid prop \`altText\` supplied to \`${Lx}\`. Expected non-empty \`string\`.`),
    null)
}
);
Ix.displayName = Lx;
var Vx = "ToastClose"
  , dh = b.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e
      , s = uP(Vx, n);
    return x.jsx(Fx, {
        asChild: !0,
        children: x.jsx(ft.button, {
            type: "button",
            ...r,
            ref: t,
            onClick: Oe(e.onClick, s.onClose)
        })
    })
}
);
dh.displayName = Vx;
var Fx = b.forwardRef( (e, t) => {
    const {__scopeToast: n, altText: r, ...s} = e;
    return x.jsx(ft.div, {
        "data-radix-toast-announce-exclude": "",
        "data-radix-toast-announce-alt": r || void 0,
        ...s,
        ref: t
    })
}
);
function zx(e) {
    const t = [];
    return Array.from(e.childNodes).forEach(r => {
        if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent),
        mP(r)) {
            const s = r.ariaHidden || r.hidden || r.style.display === "none"
              , i = r.dataset.radixToastAnnounceExclude === "";
            if (!s)
                if (i) {
                    const o = r.dataset.radixToastAnnounceAlt;
                    o && t.push(o)
                } else
                    t.push(...zx(r))
        }
    }
    ),
    t
}
function ka(e, t, n, {discrete: r}) {
    const s = n.originalEvent.currentTarget
      , i = new CustomEvent(e,{
        bubbles: !0,
        cancelable: !0,
        detail: n
    });
    t && s.addEventListener(e, t, {
        once: !0
    }),
    r ? Cx(s, i) : s.dispatchEvent(i)
}
var Lm = (e, t, n=0) => {
    const r = Math.abs(e.x)
      , s = Math.abs(e.y)
      , i = r > s;
    return t === "left" || t === "right" ? i && r > n : !i && s > n
}
;
function pP(e= () => {}
) {
    const t = xr(e);
    wr( () => {
        let n = 0
          , r = 0;
        return n = window.requestAnimationFrame( () => r = window.requestAnimationFrame(t)),
        () => {
            window.cancelAnimationFrame(n),
            window.cancelAnimationFrame(r)
        }
    }
    , [t])
}
function mP(e) {
    return e.nodeType === e.ELEMENT_NODE
}
function gP(e) {
    const t = []
      , n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
        acceptNode: r => {
            const s = r.tagName === "INPUT" && r.type === "hidden";
            return r.disabled || r.hidden || s ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
        }
    });
    for (; n.nextNode(); )
        t.push(n.currentNode);
    return t
}
function rc(e) {
    const t = document.activeElement;
    return e.some(n => n === t ? !0 : (n.focus(),
    document.activeElement !== t))
}
var yP = Rx
  , $x = Nx
  , Bx = Mx
  , Ux = Ox
  , Wx = Dx
  , Hx = Ix
  , Kx = dh;
function Gx(e) {
    var t, n, r = "";
    if (typeof e == "string" || typeof e == "number")
        r += e;
    else if (typeof e == "object")
        if (Array.isArray(e)) {
            var s = e.length;
            for (t = 0; t < s; t++)
                e[t] && (n = Gx(e[t])) && (r && (r += " "),
                r += n)
        } else
            for (n in e)
                e[n] && (r && (r += " "),
                r += n);
    return r
}
function Zx() {
    for (var e, t, n = 0, r = "", s = arguments.length; n < s; n++)
        (e = arguments[n]) && (t = Gx(e)) && (r && (r += " "),
        r += t);
    return r
}
const Im = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e
  , Vm = Zx
  , vP = (e, t) => n => {
    var r;
    if ((t == null ? void 0 : t.variants) == null)
        return Vm(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
    const {variants: s, defaultVariants: i} = t
      , o = Object.keys(s).map(u => {
        const c = n == null ? void 0 : n[u]
          , d = i == null ? void 0 : i[u];
        if (c === null)
            return null;
        const f = Im(c) || Im(d);
        return s[u][f]
    }
    )
      , a = n && Object.entries(n).reduce( (u, c) => {
        let[d,f] = c;
        return f === void 0 || (u[d] = f),
        u
    }
    , {})
      , l = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce( (u, c) => {
        let {class: d, className: f, ...h} = c;
        return Object.entries(h).every(v => {
            let[g,w] = v;
            return Array.isArray(w) ? w.includes({
                ...i,
                ...a
            }[g]) : {
                ...i,
                ...a
            }[g] === w
        }
        ) ? [...u, d, f] : u
    }
    , []);
    return Vm(e, o, l, n == null ? void 0 : n.class, n == null ? void 0 : n.className)
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xP = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
  , Qx = (...e) => e.filter( (t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var wP = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bP = b.forwardRef( ({color: e="currentColor", size: t=24, strokeWidth: n=2, absoluteStrokeWidth: r, className: s="", children: i, iconNode: o, ...a}, l) => b.createElement("svg", {
    ref: l,
    ...wP,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: Qx("lucide", s),
    ...a
}, [...o.map( ([u,c]) => b.createElement(u, c)), ...Array.isArray(i) ? i : [i]]));
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wi = (e, t) => {
    const n = b.forwardRef( ({className: r, ...s}, i) => b.createElement(bP, {
        ref: i,
        iconNode: t,
        className: Qx(`lucide-${xP(e)}`, r),
        ...s
    }));
    return n.displayName = `${e}`,
    n
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yx = wi("Award", [["path", {
    d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
    key: "1yiouv"
}], ["circle", {
    cx: "12",
    cy: "8",
    r: "6",
    key: "1vp47v"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xx = wi("CircleCheckBig", [["path", {
    d: "M21.801 10A10 10 0 1 1 17 3.335",
    key: "yps3ct"
}], ["path", {
    d: "m9 11 3 3L22 4",
    key: "1pflzl"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qx = wi("Leaf", [["path", {
    d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",
    key: "nnexq3"
}], ["path", {
    d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",
    key: "mt58a7"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const SP = wi("Menu", [["line", {
    x1: "4",
    x2: "20",
    y1: "12",
    y2: "12",
    key: "1e0a9i"
}], ["line", {
    x1: "4",
    x2: "20",
    y1: "6",
    y2: "6",
    key: "1owob3"
}], ["line", {
    x1: "4",
    x2: "20",
    y1: "18",
    y2: "18",
    key: "yk5zj1"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jx = wi("Shield", [["path", {
    d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    key: "oel41y"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ew = wi("X", [["path", {
    d: "M18 6 6 18",
    key: "1bl5f8"
}], ["path", {
    d: "m6 6 12 12",
    key: "d8bk6v"
}]])
  , fh = "-"
  , CP = e => {
    const t = TP(e)
      , {conflictingClassGroups: n, conflictingClassGroupModifiers: r} = e;
    return {
        getClassGroupId: o => {
            const a = o.split(fh);
            return a[0] === "" && a.length !== 1 && a.shift(),
            tw(a, t) || kP(o)
        }
        ,
        getConflictingClassGroupIds: (o, a) => {
            const l = n[o] || [];
            return a && r[o] ? [...l, ...r[o]] : l
        }
    }
}
  , tw = (e, t) => {
    var o;
    if (e.length === 0)
        return t.classGroupId;
    const n = e[0]
      , r = t.nextPart.get(n)
      , s = r ? tw(e.slice(1), r) : void 0;
    if (s)
        return s;
    if (t.validators.length === 0)
        return;
    const i = e.join(fh);
    return (o = t.validators.find( ({validator: a}) => a(i))) == null ? void 0 : o.classGroupId
}
  , Fm = /^\[(.+)\]$/
  , kP = e => {
    if (Fm.test(e)) {
        const t = Fm.exec(e)[1]
          , n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
        if (n)
            return "arbitrary.." + n
    }
}
  , TP = e => {
    const {theme: t, prefix: n} = e
      , r = {
        nextPart: new Map,
        validators: []
    };
    return PP(Object.entries(e.classGroups), n).forEach( ([i,o]) => {
        _d(o, r, i, t)
    }
    ),
    r
}
  , _d = (e, t, n, r) => {
    e.forEach(s => {
        if (typeof s == "string") {
            const i = s === "" ? t : zm(t, s);
            i.classGroupId = n;
            return
        }
        if (typeof s == "function") {
            if (EP(s)) {
                _d(s(r), t, n, r);
                return
            }
            t.validators.push({
                validator: s,
                classGroupId: n
            });
            return
        }
        Object.entries(s).forEach( ([i,o]) => {
            _d(o, zm(t, i), n, r)
        }
        )
    }
    )
}
  , zm = (e, t) => {
    let n = e;
    return t.split(fh).forEach(r => {
        n.nextPart.has(r) || n.nextPart.set(r, {
            nextPart: new Map,
            validators: []
        }),
        n = n.nextPart.get(r)
    }
    ),
    n
}
  , EP = e => e.isThemeGetter
  , PP = (e, t) => t ? e.map( ([n,r]) => {
    const s = r.map(i => typeof i == "string" ? t + i : typeof i == "object" ? Object.fromEntries(Object.entries(i).map( ([o,a]) => [t + o, a])) : i);
    return [n, s]
}
) : e
  , _P = e => {
    if (e < 1)
        return {
            get: () => {}
            ,
            set: () => {}
        };
    let t = 0
      , n = new Map
      , r = new Map;
    const s = (i, o) => {
        n.set(i, o),
        t++,
        t > e && (t = 0,
        r = n,
        n = new Map)
    }
    ;
    return {
        get(i) {
            let o = n.get(i);
            if (o !== void 0)
                return o;
            if ((o = r.get(i)) !== void 0)
                return s(i, o),
                o
        },
        set(i, o) {
            n.has(i) ? n.set(i, o) : s(i, o)
        }
    }
}
  , nw = "!"
  , RP = e => {
    const {separator: t, experimentalParseClassName: n} = e
      , r = t.length === 1
      , s = t[0]
      , i = t.length
      , o = a => {
        const l = [];
        let u = 0, c = 0, d;
        for (let w = 0; w < a.length; w++) {
            let m = a[w];
            if (u === 0) {
                if (m === s && (r || a.slice(w, w + i) === t)) {
                    l.push(a.slice(c, w)),
                    c = w + i;
                    continue
                }
                if (m === "/") {
                    d = w;
                    continue
                }
            }
            m === "[" ? u++ : m === "]" && u--
        }
        const f = l.length === 0 ? a : a.substring(c)
          , h = f.startsWith(nw)
          , v = h ? f.substring(1) : f
          , g = d && d > c ? d - c : void 0;
        return {
            modifiers: l,
            hasImportantModifier: h,
            baseClassName: v,
            maybePostfixModifierPosition: g
        }
    }
    ;
    return n ? a => n({
        className: a,
        parseClassName: o
    }) : o
}
  , AP = e => {
    if (e.length <= 1)
        return e;
    const t = [];
    let n = [];
    return e.forEach(r => {
        r[0] === "[" ? (t.push(...n.sort(), r),
        n = []) : n.push(r)
    }
    ),
    t.push(...n.sort()),
    t
}
  , NP = e => ({
    cache: _P(e.cacheSize),
    parseClassName: RP(e),
    ...CP(e)
})
  , jP = /\s+/
  , MP = (e, t) => {
    const {parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: s} = t
      , i = []
      , o = e.trim().split(jP);
    let a = "";
    for (let l = o.length - 1; l >= 0; l -= 1) {
        const u = o[l]
          , {modifiers: c, hasImportantModifier: d, baseClassName: f, maybePostfixModifierPosition: h} = n(u);
        let v = !!h
          , g = r(v ? f.substring(0, h) : f);
        if (!g) {
            if (!v) {
                a = u + (a.length > 0 ? " " + a : a);
                continue
            }
            if (g = r(f),
            !g) {
                a = u + (a.length > 0 ? " " + a : a);
                continue
            }
            v = !1
        }
        const w = AP(c).join(":")
          , m = d ? w + nw : w
          , p = m + g;
        if (i.includes(p))
            continue;
        i.push(p);
        const y = s(g, v);
        for (let S = 0; S < y.length; ++S) {
            const C = y[S];
            i.push(m + C)
        }
        a = u + (a.length > 0 ? " " + a : a)
    }
    return a
}
;
function OP() {
    let e = 0, t, n, r = "";
    for (; e < arguments.length; )
        (t = arguments[e++]) && (n = rw(t)) && (r && (r += " "),
        r += n);
    return r
}
const rw = e => {
    if (typeof e == "string")
        return e;
    let t, n = "";
    for (let r = 0; r < e.length; r++)
        e[r] && (t = rw(e[r])) && (n && (n += " "),
        n += t);
    return n
}
;
function DP(e, ...t) {
    let n, r, s, i = o;
    function o(l) {
        const u = t.reduce( (c, d) => d(c), e());
        return n = NP(u),
        r = n.cache.get,
        s = n.cache.set,
        i = a,
        a(l)
    }
    function a(l) {
        const u = r(l);
        if (u)
            return u;
        const c = MP(l, n);
        return s(l, c),
        c
    }
    return function() {
        return i(OP.apply(null, arguments))
    }
}
const pe = e => {
    const t = n => n[e] || [];
    return t.isThemeGetter = !0,
    t
}
  , sw = /^\[(?:([a-z-]+):)?(.+)\]$/i
  , LP = /^\d+\/\d+$/
  , IP = new Set(["px", "full", "screen"])
  , VP = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/
  , FP = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/
  , zP = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/
  , $P = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/
  , BP = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/
  , yn = e => Us(e) || IP.has(e) || LP.test(e)
  , zn = e => bi(e, "length", YP)
  , Us = e => !!e && !Number.isNaN(Number(e))
  , sc = e => bi(e, "number", Us)
  , Fi = e => !!e && Number.isInteger(Number(e))
  , UP = e => e.endsWith("%") && Us(e.slice(0, -1))
  , ee = e => sw.test(e)
  , $n = e => VP.test(e)
  , WP = new Set(["length", "size", "percentage"])
  , HP = e => bi(e, WP, iw)
  , KP = e => bi(e, "position", iw)
  , GP = new Set(["image", "url"])
  , ZP = e => bi(e, GP, qP)
  , QP = e => bi(e, "", XP)
  , zi = () => !0
  , bi = (e, t, n) => {
    const r = sw.exec(e);
    return r ? r[1] ? typeof t == "string" ? r[1] === t : t.has(r[1]) : n(r[2]) : !1
}
  , YP = e => FP.test(e) && !zP.test(e)
  , iw = () => !1
  , XP = e => $P.test(e)
  , qP = e => BP.test(e)
  , JP = () => {
    const e = pe("colors")
      , t = pe("spacing")
      , n = pe("blur")
      , r = pe("brightness")
      , s = pe("borderColor")
      , i = pe("borderRadius")
      , o = pe("borderSpacing")
      , a = pe("borderWidth")
      , l = pe("contrast")
      , u = pe("grayscale")
      , c = pe("hueRotate")
      , d = pe("invert")
      , f = pe("gap")
      , h = pe("gradientColorStops")
      , v = pe("gradientColorStopPositions")
      , g = pe("inset")
      , w = pe("margin")
      , m = pe("opacity")
      , p = pe("padding")
      , y = pe("saturate")
      , S = pe("scale")
      , C = pe("sepia")
      , k = pe("skew")
      , T = pe("space")
      , E = pe("translate")
      , N = () => ["auto", "contain", "none"]
      , _ = () => ["auto", "hidden", "clip", "visible", "scroll"]
      , V = () => ["auto", ee, t]
      , L = () => [ee, t]
      , G = () => ["", yn, zn]
      , D = () => ["auto", Us, ee]
      , Z = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"]
      , W = () => ["solid", "dashed", "dotted", "double", "none"]
      , X = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"]
      , P = () => ["start", "end", "center", "between", "around", "evenly", "stretch"]
      , R = () => ["", "0", ee]
      , I = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"]
      , K = () => [Us, ee];
    return {
        cacheSize: 500,
        separator: ":",
        theme: {
            colors: [zi],
            spacing: [yn, zn],
            blur: ["none", "", $n, ee],
            brightness: K(),
            borderColor: [e],
            borderRadius: ["none", "", "full", $n, ee],
            borderSpacing: L(),
            borderWidth: G(),
            contrast: K(),
            grayscale: R(),
            hueRotate: K(),
            invert: R(),
            gap: L(),
            gradientColorStops: [e],
            gradientColorStopPositions: [UP, zn],
            inset: V(),
            margin: V(),
            opacity: K(),
            padding: L(),
            saturate: K(),
            scale: K(),
            sepia: R(),
            skew: K(),
            space: L(),
            translate: L()
        },
        classGroups: {
            aspect: [{
                aspect: ["auto", "square", "video", ee]
            }],
            container: ["container"],
            columns: [{
                columns: [$n]
            }],
            "break-after": [{
                "break-after": I()
            }],
            "break-before": [{
                "break-before": I()
            }],
            "break-inside": [{
                "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
            }],
            "box-decoration": [{
                "box-decoration": ["slice", "clone"]
            }],
            box: [{
                box: ["border", "content"]
            }],
            display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
            float: [{
                float: ["right", "left", "none", "start", "end"]
            }],
            clear: [{
                clear: ["left", "right", "both", "none", "start", "end"]
            }],
            isolation: ["isolate", "isolation-auto"],
            "object-fit": [{
                object: ["contain", "cover", "fill", "none", "scale-down"]
            }],
            "object-position": [{
                object: [...Z(), ee]
            }],
            overflow: [{
                overflow: _()
            }],
            "overflow-x": [{
                "overflow-x": _()
            }],
            "overflow-y": [{
                "overflow-y": _()
            }],
            overscroll: [{
                overscroll: N()
            }],
            "overscroll-x": [{
                "overscroll-x": N()
            }],
            "overscroll-y": [{
                "overscroll-y": N()
            }],
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            inset: [{
                inset: [g]
            }],
            "inset-x": [{
                "inset-x": [g]
            }],
            "inset-y": [{
                "inset-y": [g]
            }],
            start: [{
                start: [g]
            }],
            end: [{
                end: [g]
            }],
            top: [{
                top: [g]
            }],
            right: [{
                right: [g]
            }],
            bottom: [{
                bottom: [g]
            }],
            left: [{
                left: [g]
            }],
            visibility: ["visible", "invisible", "collapse"],
            z: [{
                z: ["auto", Fi, ee]
            }],
            basis: [{
                basis: V()
            }],
            "flex-direction": [{
                flex: ["row", "row-reverse", "col", "col-reverse"]
            }],
            "flex-wrap": [{
                flex: ["wrap", "wrap-reverse", "nowrap"]
            }],
            flex: [{
                flex: ["1", "auto", "initial", "none", ee]
            }],
            grow: [{
                grow: R()
            }],
            shrink: [{
                shrink: R()
            }],
            order: [{
                order: ["first", "last", "none", Fi, ee]
            }],
            "grid-cols": [{
                "grid-cols": [zi]
            }],
            "col-start-end": [{
                col: ["auto", {
                    span: ["full", Fi, ee]
                }, ee]
            }],
            "col-start": [{
                "col-start": D()
            }],
            "col-end": [{
                "col-end": D()
            }],
            "grid-rows": [{
                "grid-rows": [zi]
            }],
            "row-start-end": [{
                row: ["auto", {
                    span: [Fi, ee]
                }, ee]
            }],
            "row-start": [{
                "row-start": D()
            }],
            "row-end": [{
                "row-end": D()
            }],
            "grid-flow": [{
                "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
            }],
            "auto-cols": [{
                "auto-cols": ["auto", "min", "max", "fr", ee]
            }],
            "auto-rows": [{
                "auto-rows": ["auto", "min", "max", "fr", ee]
            }],
            gap: [{
                gap: [f]
            }],
            "gap-x": [{
                "gap-x": [f]
            }],
            "gap-y": [{
                "gap-y": [f]
            }],
            "justify-content": [{
                justify: ["normal", ...P()]
            }],
            "justify-items": [{
                "justify-items": ["start", "end", "center", "stretch"]
            }],
            "justify-self": [{
                "justify-self": ["auto", "start", "end", "center", "stretch"]
            }],
            "align-content": [{
                content: ["normal", ...P(), "baseline"]
            }],
            "align-items": [{
                items: ["start", "end", "center", "baseline", "stretch"]
            }],
            "align-self": [{
                self: ["auto", "start", "end", "center", "stretch", "baseline"]
            }],
            "place-content": [{
                "place-content": [...P(), "baseline"]
            }],
            "place-items": [{
                "place-items": ["start", "end", "center", "baseline", "stretch"]
            }],
            "place-self": [{
                "place-self": ["auto", "start", "end", "center", "stretch"]
            }],
            p: [{
                p: [p]
            }],
            px: [{
                px: [p]
            }],
            py: [{
                py: [p]
            }],
            ps: [{
                ps: [p]
            }],
            pe: [{
                pe: [p]
            }],
            pt: [{
                pt: [p]
            }],
            pr: [{
                pr: [p]
            }],
            pb: [{
                pb: [p]
            }],
            pl: [{
                pl: [p]
            }],
            m: [{
                m: [w]
            }],
            mx: [{
                mx: [w]
            }],
            my: [{
                my: [w]
            }],
            ms: [{
                ms: [w]
            }],
            me: [{
                me: [w]
            }],
            mt: [{
                mt: [w]
            }],
            mr: [{
                mr: [w]
            }],
            mb: [{
                mb: [w]
            }],
            ml: [{
                ml: [w]
            }],
            "space-x": [{
                "space-x": [T]
            }],
            "space-x-reverse": ["space-x-reverse"],
            "space-y": [{
                "space-y": [T]
            }],
            "space-y-reverse": ["space-y-reverse"],
            w: [{
                w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", ee, t]
            }],
            "min-w": [{
                "min-w": [ee, t, "min", "max", "fit"]
            }],
            "max-w": [{
                "max-w": [ee, t, "none", "full", "min", "max", "fit", "prose", {
                    screen: [$n]
                }, $n]
            }],
            h: [{
                h: [ee, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "min-h": [{
                "min-h": [ee, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "max-h": [{
                "max-h": [ee, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            size: [{
                size: [ee, t, "auto", "min", "max", "fit"]
            }],
            "font-size": [{
                text: ["base", $n, zn]
            }],
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            "font-style": ["italic", "not-italic"],
            "font-weight": [{
                font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", sc]
            }],
            "font-family": [{
                font: [zi]
            }],
            "fvn-normal": ["normal-nums"],
            "fvn-ordinal": ["ordinal"],
            "fvn-slashed-zero": ["slashed-zero"],
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
            tracking: [{
                tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", ee]
            }],
            "line-clamp": [{
                "line-clamp": ["none", Us, sc]
            }],
            leading: [{
                leading: ["none", "tight", "snug", "normal", "relaxed", "loose", yn, ee]
            }],
            "list-image": [{
                "list-image": ["none", ee]
            }],
            "list-style-type": [{
                list: ["none", "disc", "decimal", ee]
            }],
            "list-style-position": [{
                list: ["inside", "outside"]
            }],
            "placeholder-color": [{
                placeholder: [e]
            }],
            "placeholder-opacity": [{
                "placeholder-opacity": [m]
            }],
            "text-alignment": [{
                text: ["left", "center", "right", "justify", "start", "end"]
            }],
            "text-color": [{
                text: [e]
            }],
            "text-opacity": [{
                "text-opacity": [m]
            }],
            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
            "text-decoration-style": [{
                decoration: [...W(), "wavy"]
            }],
            "text-decoration-thickness": [{
                decoration: ["auto", "from-font", yn, zn]
            }],
            "underline-offset": [{
                "underline-offset": ["auto", yn, ee]
            }],
            "text-decoration-color": [{
                decoration: [e]
            }],
            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            "text-wrap": [{
                text: ["wrap", "nowrap", "balance", "pretty"]
            }],
            indent: [{
                indent: L()
            }],
            "vertical-align": [{
                align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", ee]
            }],
            whitespace: [{
                whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
            }],
            break: [{
                break: ["normal", "words", "all", "keep"]
            }],
            hyphens: [{
                hyphens: ["none", "manual", "auto"]
            }],
            content: [{
                content: ["none", ee]
            }],
            "bg-attachment": [{
                bg: ["fixed", "local", "scroll"]
            }],
            "bg-clip": [{
                "bg-clip": ["border", "padding", "content", "text"]
            }],
            "bg-opacity": [{
                "bg-opacity": [m]
            }],
            "bg-origin": [{
                "bg-origin": ["border", "padding", "content"]
            }],
            "bg-position": [{
                bg: [...Z(), KP]
            }],
            "bg-repeat": [{
                bg: ["no-repeat", {
                    repeat: ["", "x", "y", "round", "space"]
                }]
            }],
            "bg-size": [{
                bg: ["auto", "cover", "contain", HP]
            }],
            "bg-image": [{
                bg: ["none", {
                    "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                }, ZP]
            }],
            "bg-color": [{
                bg: [e]
            }],
            "gradient-from-pos": [{
                from: [v]
            }],
            "gradient-via-pos": [{
                via: [v]
            }],
            "gradient-to-pos": [{
                to: [v]
            }],
            "gradient-from": [{
                from: [h]
            }],
            "gradient-via": [{
                via: [h]
            }],
            "gradient-to": [{
                to: [h]
            }],
            rounded: [{
                rounded: [i]
            }],
            "rounded-s": [{
                "rounded-s": [i]
            }],
            "rounded-e": [{
                "rounded-e": [i]
            }],
            "rounded-t": [{
                "rounded-t": [i]
            }],
            "rounded-r": [{
                "rounded-r": [i]
            }],
            "rounded-b": [{
                "rounded-b": [i]
            }],
            "rounded-l": [{
                "rounded-l": [i]
            }],
            "rounded-ss": [{
                "rounded-ss": [i]
            }],
            "rounded-se": [{
                "rounded-se": [i]
            }],
            "rounded-ee": [{
                "rounded-ee": [i]
            }],
            "rounded-es": [{
                "rounded-es": [i]
            }],
            "rounded-tl": [{
                "rounded-tl": [i]
            }],
            "rounded-tr": [{
                "rounded-tr": [i]
            }],
            "rounded-br": [{
                "rounded-br": [i]
            }],
            "rounded-bl": [{
                "rounded-bl": [i]
            }],
            "border-w": [{
                border: [a]
            }],
            "border-w-x": [{
                "border-x": [a]
            }],
            "border-w-y": [{
                "border-y": [a]
            }],
            "border-w-s": [{
                "border-s": [a]
            }],
            "border-w-e": [{
                "border-e": [a]
            }],
            "border-w-t": [{
                "border-t": [a]
            }],
            "border-w-r": [{
                "border-r": [a]
            }],
            "border-w-b": [{
                "border-b": [a]
            }],
            "border-w-l": [{
                "border-l": [a]
            }],
            "border-opacity": [{
                "border-opacity": [m]
            }],
            "border-style": [{
                border: [...W(), "hidden"]
            }],
            "divide-x": [{
                "divide-x": [a]
            }],
            "divide-x-reverse": ["divide-x-reverse"],
            "divide-y": [{
                "divide-y": [a]
            }],
            "divide-y-reverse": ["divide-y-reverse"],
            "divide-opacity": [{
                "divide-opacity": [m]
            }],
            "divide-style": [{
                divide: W()
            }],
            "border-color": [{
                border: [s]
            }],
            "border-color-x": [{
                "border-x": [s]
            }],
            "border-color-y": [{
                "border-y": [s]
            }],
            "border-color-s": [{
                "border-s": [s]
            }],
            "border-color-e": [{
                "border-e": [s]
            }],
            "border-color-t": [{
                "border-t": [s]
            }],
            "border-color-r": [{
                "border-r": [s]
            }],
            "border-color-b": [{
                "border-b": [s]
            }],
            "border-color-l": [{
                "border-l": [s]
            }],
            "divide-color": [{
                divide: [s]
            }],
            "outline-style": [{
                outline: ["", ...W()]
            }],
            "outline-offset": [{
                "outline-offset": [yn, ee]
            }],
            "outline-w": [{
                outline: [yn, zn]
            }],
            "outline-color": [{
                outline: [e]
            }],
            "ring-w": [{
                ring: G()
            }],
            "ring-w-inset": ["ring-inset"],
            "ring-color": [{
                ring: [e]
            }],
            "ring-opacity": [{
                "ring-opacity": [m]
            }],
            "ring-offset-w": [{
                "ring-offset": [yn, zn]
            }],
            "ring-offset-color": [{
                "ring-offset": [e]
            }],
            shadow: [{
                shadow: ["", "inner", "none", $n, QP]
            }],
            "shadow-color": [{
                shadow: [zi]
            }],
            opacity: [{
                opacity: [m]
            }],
            "mix-blend": [{
                "mix-blend": [...X(), "plus-lighter", "plus-darker"]
            }],
            "bg-blend": [{
                "bg-blend": X()
            }],
            filter: [{
                filter: ["", "none"]
            }],
            blur: [{
                blur: [n]
            }],
            brightness: [{
                brightness: [r]
            }],
            contrast: [{
                contrast: [l]
            }],
            "drop-shadow": [{
                "drop-shadow": ["", "none", $n, ee]
            }],
            grayscale: [{
                grayscale: [u]
            }],
            "hue-rotate": [{
                "hue-rotate": [c]
            }],
            invert: [{
                invert: [d]
            }],
            saturate: [{
                saturate: [y]
            }],
            sepia: [{
                sepia: [C]
            }],
            "backdrop-filter": [{
                "backdrop-filter": ["", "none"]
            }],
            "backdrop-blur": [{
                "backdrop-blur": [n]
            }],
            "backdrop-brightness": [{
                "backdrop-brightness": [r]
            }],
            "backdrop-contrast": [{
                "backdrop-contrast": [l]
            }],
            "backdrop-grayscale": [{
                "backdrop-grayscale": [u]
            }],
            "backdrop-hue-rotate": [{
                "backdrop-hue-rotate": [c]
            }],
            "backdrop-invert": [{
                "backdrop-invert": [d]
            }],
            "backdrop-opacity": [{
                "backdrop-opacity": [m]
            }],
            "backdrop-saturate": [{
                "backdrop-saturate": [y]
            }],
            "backdrop-sepia": [{
                "backdrop-sepia": [C]
            }],
            "border-collapse": [{
                border: ["collapse", "separate"]
            }],
            "border-spacing": [{
                "border-spacing": [o]
            }],
            "border-spacing-x": [{
                "border-spacing-x": [o]
            }],
            "border-spacing-y": [{
                "border-spacing-y": [o]
            }],
            "table-layout": [{
                table: ["auto", "fixed"]
            }],
            caption: [{
                caption: ["top", "bottom"]
            }],
            transition: [{
                transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", ee]
            }],
            duration: [{
                duration: K()
            }],
            ease: [{
                ease: ["linear", "in", "out", "in-out", ee]
            }],
            delay: [{
                delay: K()
            }],
            animate: [{
                animate: ["none", "spin", "ping", "pulse", "bounce", ee]
            }],
            transform: [{
                transform: ["", "gpu", "none"]
            }],
            scale: [{
                scale: [S]
            }],
            "scale-x": [{
                "scale-x": [S]
            }],
            "scale-y": [{
                "scale-y": [S]
            }],
            rotate: [{
                rotate: [Fi, ee]
            }],
            "translate-x": [{
                "translate-x": [E]
            }],
            "translate-y": [{
                "translate-y": [E]
            }],
            "skew-x": [{
                "skew-x": [k]
            }],
            "skew-y": [{
                "skew-y": [k]
            }],
            "transform-origin": [{
                origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", ee]
            }],
            accent: [{
                accent: ["auto", e]
            }],
            appearance: [{
                appearance: ["none", "auto"]
            }],
            cursor: [{
                cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", ee]
            }],
            "caret-color": [{
                caret: [e]
            }],
            "pointer-events": [{
                "pointer-events": ["none", "auto"]
            }],
            resize: [{
                resize: ["none", "y", "x", ""]
            }],
            "scroll-behavior": [{
                scroll: ["auto", "smooth"]
            }],
            "scroll-m": [{
                "scroll-m": L()
            }],
            "scroll-mx": [{
                "scroll-mx": L()
            }],
            "scroll-my": [{
                "scroll-my": L()
            }],
            "scroll-ms": [{
                "scroll-ms": L()
            }],
            "scroll-me": [{
                "scroll-me": L()
            }],
            "scroll-mt": [{
                "scroll-mt": L()
            }],
            "scroll-mr": [{
                "scroll-mr": L()
            }],
            "scroll-mb": [{
                "scroll-mb": L()
            }],
            "scroll-ml": [{
                "scroll-ml": L()
            }],
            "scroll-p": [{
                "scroll-p": L()
            }],
            "scroll-px": [{
                "scroll-px": L()
            }],
            "scroll-py": [{
                "scroll-py": L()
            }],
            "scroll-ps": [{
                "scroll-ps": L()
            }],
            "scroll-pe": [{
                "scroll-pe": L()
            }],
            "scroll-pt": [{
                "scroll-pt": L()
            }],
            "scroll-pr": [{
                "scroll-pr": L()
            }],
            "scroll-pb": [{
                "scroll-pb": L()
            }],
            "scroll-pl": [{
                "scroll-pl": L()
            }],
            "snap-align": [{
                snap: ["start", "end", "center", "align-none"]
            }],
            "snap-stop": [{
                snap: ["normal", "always"]
            }],
            "snap-type": [{
                snap: ["none", "x", "y", "both"]
            }],
            "snap-strictness": [{
                snap: ["mandatory", "proximity"]
            }],
            touch: [{
                touch: ["auto", "none", "manipulation"]
            }],
            "touch-x": [{
                "touch-pan": ["x", "left", "right"]
            }],
            "touch-y": [{
                "touch-pan": ["y", "up", "down"]
            }],
            "touch-pz": ["touch-pinch-zoom"],
            select: [{
                select: ["none", "text", "all", "auto"]
            }],
            "will-change": [{
                "will-change": ["auto", "scroll", "contents", "transform", ee]
            }],
            fill: [{
                fill: [e, "none"]
            }],
            "stroke-w": [{
                stroke: [yn, zn, sc]
            }],
            stroke: [{
                stroke: [e, "none"]
            }],
            sr: ["sr-only", "not-sr-only"],
            "forced-color-adjust": [{
                "forced-color-adjust": ["auto", "none"]
            }]
        },
        conflictingClassGroups: {
            overflow: ["overflow-x", "overflow-y"],
            overscroll: ["overscroll-x", "overscroll-y"],
            inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
            "inset-x": ["right", "left"],
            "inset-y": ["top", "bottom"],
            flex: ["basis", "grow", "shrink"],
            gap: ["gap-x", "gap-y"],
            p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
            px: ["pr", "pl"],
            py: ["pt", "pb"],
            m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
            mx: ["mr", "ml"],
            my: ["mt", "mb"],
            size: ["w", "h"],
            "font-size": ["leading"],
            "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
            "fvn-ordinal": ["fvn-normal"],
            "fvn-slashed-zero": ["fvn-normal"],
            "fvn-figure": ["fvn-normal"],
            "fvn-spacing": ["fvn-normal"],
            "fvn-fraction": ["fvn-normal"],
            "line-clamp": ["display", "overflow"],
            rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
            "rounded-s": ["rounded-ss", "rounded-es"],
            "rounded-e": ["rounded-se", "rounded-ee"],
            "rounded-t": ["rounded-tl", "rounded-tr"],
            "rounded-r": ["rounded-tr", "rounded-br"],
            "rounded-b": ["rounded-br", "rounded-bl"],
            "rounded-l": ["rounded-tl", "rounded-bl"],
            "border-spacing": ["border-spacing-x", "border-spacing-y"],
            "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
            "border-w-x": ["border-w-r", "border-w-l"],
            "border-w-y": ["border-w-t", "border-w-b"],
            "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
            "border-color-x": ["border-color-r", "border-color-l"],
            "border-color-y": ["border-color-t", "border-color-b"],
            "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
            "scroll-mx": ["scroll-mr", "scroll-ml"],
            "scroll-my": ["scroll-mt", "scroll-mb"],
            "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
            "scroll-px": ["scroll-pr", "scroll-pl"],
            "scroll-py": ["scroll-pt", "scroll-pb"],
            touch: ["touch-x", "touch-y", "touch-pz"],
            "touch-x": ["touch"],
            "touch-y": ["touch"],
            "touch-pz": ["touch"]
        },
        conflictingClassGroupModifiers: {
            "font-size": ["leading"]
        }
    }
}
  , e_ = DP(JP);
function cs(...e) {
    return e_(Zx(e))
}
const t_ = yP
  , ow = b.forwardRef( ({className: e, ...t}, n) => x.jsx($x, {
    ref: n,
    className: cs("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", e),
    ...t
}));
ow.displayName = $x.displayName;
const n_ = vP("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
    variants: {
        variant: {
            default: "border bg-background text-foreground",
            destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
})
  , aw = b.forwardRef( ({className: e, variant: t, ...n}, r) => x.jsx(Bx, {
    ref: r,
    className: cs(n_({
        variant: t
    }), e),
    ...n
}));
aw.displayName = Bx.displayName;
const r_ = b.forwardRef( ({className: e, ...t}, n) => x.jsx(Hx, {
    ref: n,
    className: cs("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50", e),
    ...t
}));
r_.displayName = Hx.displayName;
const lw = b.forwardRef( ({className: e, ...t}, n) => x.jsx(Kx, {
    ref: n,
    className: cs("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
    "toast-close": "",
    ...t,
    children: x.jsx(ew, {
        className: "h-4 w-4"
    })
}));
lw.displayName = Kx.displayName;
const uw = b.forwardRef( ({className: e, ...t}, n) => x.jsx(Ux, {
    ref: n,
    className: cs("text-sm font-semibold", e),
    ...t
}));
uw.displayName = Ux.displayName;
const cw = b.forwardRef( ({className: e, ...t}, n) => x.jsx(Wx, {
    ref: n,
    className: cs("text-sm opacity-90", e),
    ...t
}));
cw.displayName = Wx.displayName;
function s_() {
    const {toasts: e} = TE();
    return x.jsxs(t_, {
        children: [e.map(function({id: t, title: n, description: r, action: s, ...i}) {
            return x.jsxs(aw, {
                ...i,
                children: [x.jsxs("div", {
                    className: "grid gap-1",
                    children: [n && x.jsx(uw, {
                        children: n
                    }), r && x.jsx(cw, {
                        children: r
                    })]
                }), s, x.jsx(lw, {})]
            }, t)
        }), x.jsx(ow, {})]
    })
}
const i_ = ["top", "right", "bottom", "left"]
  , br = Math.min
  , pt = Math.max
  , Pl = Math.round
  , Ta = Math.floor
  , dn = e => ({
    x: e,
    y: e
})
  , o_ = {
    left: "right",
    right: "left",
    bottom: "top",
    top: "bottom"
}
  , a_ = {
    start: "end",
    end: "start"
};
function Rd(e, t, n) {
    return pt(e, br(t, n))
}
function Rn(e, t) {
    return typeof e == "function" ? e(t) : e
}
function An(e) {
    return e.split("-")[0]
}
function Si(e) {
    return e.split("-")[1]
}
function hh(e) {
    return e === "x" ? "y" : "x"
}
function ph(e) {
    return e === "y" ? "height" : "width"
}
const l_ = new Set(["top", "bottom"]);
function ln(e) {
    return l_.has(An(e)) ? "y" : "x"
}
function mh(e) {
    return hh(ln(e))
}
function u_(e, t, n) {
    n === void 0 && (n = !1);
    const r = Si(e)
      , s = mh(e)
      , i = ph(s);
    let o = s === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
    return t.reference[i] > t.floating[i] && (o = _l(o)),
    [o, _l(o)]
}
function c_(e) {
    const t = _l(e);
    return [Ad(e), t, Ad(t)]
}
function Ad(e) {
    return e.replace(/start|end/g, t => a_[t])
}
const $m = ["left", "right"]
  , Bm = ["right", "left"]
  , d_ = ["top", "bottom"]
  , f_ = ["bottom", "top"];
function h_(e, t, n) {
    switch (e) {
    case "top":
    case "bottom":
        return n ? t ? Bm : $m : t ? $m : Bm;
    case "left":
    case "right":
        return t ? d_ : f_;
    default:
        return []
    }
}
function p_(e, t, n, r) {
    const s = Si(e);
    let i = h_(An(e), n === "start", r);
    return s && (i = i.map(o => o + "-" + s),
    t && (i = i.concat(i.map(Ad)))),
    i
}
function _l(e) {
    return e.replace(/left|right|bottom|top/g, t => o_[t])
}
function m_(e) {
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...e
    }
}
function dw(e) {
    return typeof e != "number" ? m_(e) : {
        top: e,
        right: e,
        bottom: e,
        left: e
    }
}
function Rl(e) {
    const {x: t, y: n, width: r, height: s} = e;
    return {
        width: r,
        height: s,
        top: n,
        left: t,
        right: t + r,
        bottom: n + s,
        x: t,
        y: n
    }
}
function Um(e, t, n) {
    let {reference: r, floating: s} = e;
    const i = ln(t)
      , o = mh(t)
      , a = ph(o)
      , l = An(t)
      , u = i === "y"
      , c = r.x + r.width / 2 - s.width / 2
      , d = r.y + r.height / 2 - s.height / 2
      , f = r[a] / 2 - s[a] / 2;
    let h;
    switch (l) {
    case "top":
        h = {
            x: c,
            y: r.y - s.height
        };
        break;
    case "bottom":
        h = {
            x: c,
            y: r.y + r.height
        };
        break;
    case "right":
        h = {
            x: r.x + r.width,
            y: d
        };
        break;
    case "left":
        h = {
            x: r.x - s.width,
            y: d
        };
        break;
    default:
        h = {
            x: r.x,
            y: r.y
        }
    }
    switch (Si(t)) {
    case "start":
        h[o] -= f * (n && u ? -1 : 1);
        break;
    case "end":
        h[o] += f * (n && u ? -1 : 1);
        break
    }
    return h
}
const g_ = async (e, t, n) => {
    const {placement: r="bottom", strategy: s="absolute", middleware: i=[], platform: o} = n
      , a = i.filter(Boolean)
      , l = await (o.isRTL == null ? void 0 : o.isRTL(t));
    let u = await o.getElementRects({
        reference: e,
        floating: t,
        strategy: s
    })
      , {x: c, y: d} = Um(u, r, l)
      , f = r
      , h = {}
      , v = 0;
    for (let g = 0; g < a.length; g++) {
        const {name: w, fn: m} = a[g]
          , {x: p, y, data: S, reset: C} = await m({
            x: c,
            y: d,
            initialPlacement: r,
            placement: f,
            strategy: s,
            middlewareData: h,
            rects: u,
            platform: o,
            elements: {
                reference: e,
                floating: t
            }
        });
        c = p ?? c,
        d = y ?? d,
        h = {
            ...h,
            [w]: {
                ...h[w],
                ...S
            }
        },
        C && v <= 50 && (v++,
        typeof C == "object" && (C.placement && (f = C.placement),
        C.rects && (u = C.rects === !0 ? await o.getElementRects({
            reference: e,
            floating: t,
            strategy: s
        }) : C.rects),
        {x: c, y: d} = Um(u, f, l)),
        g = -1)
    }
    return {
        x: c,
        y: d,
        placement: f,
        strategy: s,
        middlewareData: h
    }
}
;
async function Ao(e, t) {
    var n;
    t === void 0 && (t = {});
    const {x: r, y: s, platform: i, rects: o, elements: a, strategy: l} = e
      , {boundary: u="clippingAncestors", rootBoundary: c="viewport", elementContext: d="floating", altBoundary: f=!1, padding: h=0} = Rn(t, e)
      , v = dw(h)
      , w = a[f ? d === "floating" ? "reference" : "floating" : d]
      , m = Rl(await i.getClippingRect({
        element: (n = await (i.isElement == null ? void 0 : i.isElement(w))) == null || n ? w : w.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(a.floating)),
        boundary: u,
        rootBoundary: c,
        strategy: l
    }))
      , p = d === "floating" ? {
        x: r,
        y: s,
        width: o.floating.width,
        height: o.floating.height
    } : o.reference
      , y = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(a.floating))
      , S = await (i.isElement == null ? void 0 : i.isElement(y)) ? await (i.getScale == null ? void 0 : i.getScale(y)) || {
        x: 1,
        y: 1
    } : {
        x: 1,
        y: 1
    }
      , C = Rl(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: a,
        rect: p,
        offsetParent: y,
        strategy: l
    }) : p);
    return {
        top: (m.top - C.top + v.top) / S.y,
        bottom: (C.bottom - m.bottom + v.bottom) / S.y,
        left: (m.left - C.left + v.left) / S.x,
        right: (C.right - m.right + v.right) / S.x
    }
}
const y_ = e => ({
    name: "arrow",
    options: e,
    async fn(t) {
        const {x: n, y: r, placement: s, rects: i, platform: o, elements: a, middlewareData: l} = t
          , {element: u, padding: c=0} = Rn(e, t) || {};
        if (u == null)
            return {};
        const d = dw(c)
          , f = {
            x: n,
            y: r
        }
          , h = mh(s)
          , v = ph(h)
          , g = await o.getDimensions(u)
          , w = h === "y"
          , m = w ? "top" : "left"
          , p = w ? "bottom" : "right"
          , y = w ? "clientHeight" : "clientWidth"
          , S = i.reference[v] + i.reference[h] - f[h] - i.floating[v]
          , C = f[h] - i.reference[h]
          , k = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(u));
        let T = k ? k[y] : 0;
        (!T || !await (o.isElement == null ? void 0 : o.isElement(k))) && (T = a.floating[y] || i.floating[v]);
        const E = S / 2 - C / 2
          , N = T / 2 - g[v] / 2 - 1
          , _ = br(d[m], N)
          , V = br(d[p], N)
          , L = _
          , G = T - g[v] - V
          , D = T / 2 - g[v] / 2 + E
          , Z = Rd(L, D, G)
          , W = !l.arrow && Si(s) != null && D !== Z && i.reference[v] / 2 - (D < L ? _ : V) - g[v] / 2 < 0
          , X = W ? D < L ? D - L : D - G : 0;
        return {
            [h]: f[h] + X,
            data: {
                [h]: Z,
                centerOffset: D - Z - X,
                ...W && {
                    alignmentOffset: X
                }
            },
            reset: W
        }
    }
})
  , v_ = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "flip",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: s, middlewareData: i, rects: o, initialPlacement: a, platform: l, elements: u} = t
              , {mainAxis: c=!0, crossAxis: d=!0, fallbackPlacements: f, fallbackStrategy: h="bestFit", fallbackAxisSideDirection: v="none", flipAlignment: g=!0, ...w} = Rn(e, t);
            if ((n = i.arrow) != null && n.alignmentOffset)
                return {};
            const m = An(s)
              , p = ln(a)
              , y = An(a) === a
              , S = await (l.isRTL == null ? void 0 : l.isRTL(u.floating))
              , C = f || (y || !g ? [_l(a)] : c_(a))
              , k = v !== "none";
            !f && k && C.push(...p_(a, g, v, S));
            const T = [a, ...C]
              , E = await Ao(t, w)
              , N = [];
            let _ = ((r = i.flip) == null ? void 0 : r.overflows) || [];
            if (c && N.push(E[m]),
            d) {
                const D = u_(s, o, S);
                N.push(E[D[0]], E[D[1]])
            }
            if (_ = [..._, {
                placement: s,
                overflows: N
            }],
            !N.every(D => D <= 0)) {
                var V, L;
                const D = (((V = i.flip) == null ? void 0 : V.index) || 0) + 1
                  , Z = T[D];
                if (Z && (!(d === "alignment" ? p !== ln(Z) : !1) || _.every(P => P.overflows[0] > 0 && ln(P.placement) === p)))
                    return {
                        data: {
                            index: D,
                            overflows: _
                        },
                        reset: {
                            placement: Z
                        }
                    };
                let W = (L = _.filter(X => X.overflows[0] <= 0).sort( (X, P) => X.overflows[1] - P.overflows[1])[0]) == null ? void 0 : L.placement;
                if (!W)
                    switch (h) {
                    case "bestFit":
                        {
                            var G;
                            const X = (G = _.filter(P => {
                                if (k) {
                                    const R = ln(P.placement);
                                    return R === p || R === "y"
                                }
                                return !0
                            }
                            ).map(P => [P.placement, P.overflows.filter(R => R > 0).reduce( (R, I) => R + I, 0)]).sort( (P, R) => P[1] - R[1])[0]) == null ? void 0 : G[0];
                            X && (W = X);
                            break
                        }
                    case "initialPlacement":
                        W = a;
                        break
                    }
                if (s !== W)
                    return {
                        reset: {
                            placement: W
                        }
                    }
            }
            return {}
        }
    }
};
function Wm(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width
    }
}
function Hm(e) {
    return i_.some(t => e[t] >= 0)
}
const x_ = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "hide",
        options: e,
        async fn(t) {
            const {rects: n} = t
              , {strategy: r="referenceHidden", ...s} = Rn(e, t);
            switch (r) {
            case "referenceHidden":
                {
                    const i = await Ao(t, {
                        ...s,
                        elementContext: "reference"
                    })
                      , o = Wm(i, n.reference);
                    return {
                        data: {
                            referenceHiddenOffsets: o,
                            referenceHidden: Hm(o)
                        }
                    }
                }
            case "escaped":
                {
                    const i = await Ao(t, {
                        ...s,
                        altBoundary: !0
                    })
                      , o = Wm(i, n.floating);
                    return {
                        data: {
                            escapedOffsets: o,
                            escaped: Hm(o)
                        }
                    }
                }
            default:
                return {}
            }
        }
    }
}
  , fw = new Set(["left", "top"]);
async function w_(e, t) {
    const {placement: n, platform: r, elements: s} = e
      , i = await (r.isRTL == null ? void 0 : r.isRTL(s.floating))
      , o = An(n)
      , a = Si(n)
      , l = ln(n) === "y"
      , u = fw.has(o) ? -1 : 1
      , c = i && l ? -1 : 1
      , d = Rn(t, e);
    let {mainAxis: f, crossAxis: h, alignmentAxis: v} = typeof d == "number" ? {
        mainAxis: d,
        crossAxis: 0,
        alignmentAxis: null
    } : {
        mainAxis: d.mainAxis || 0,
        crossAxis: d.crossAxis || 0,
        alignmentAxis: d.alignmentAxis
    };
    return a && typeof v == "number" && (h = a === "end" ? v * -1 : v),
    l ? {
        x: h * c,
        y: f * u
    } : {
        x: f * u,
        y: h * c
    }
}
const b_ = function(e) {
    return e === void 0 && (e = 0),
    {
        name: "offset",
        options: e,
        async fn(t) {
            var n, r;
            const {x: s, y: i, placement: o, middlewareData: a} = t
              , l = await w_(t, e);
            return o === ((n = a.offset) == null ? void 0 : n.placement) && (r = a.arrow) != null && r.alignmentOffset ? {} : {
                x: s + l.x,
                y: i + l.y,
                data: {
                    ...l,
                    placement: o
                }
            }
        }
    }
}
  , S_ = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "shift",
        options: e,
        async fn(t) {
            const {x: n, y: r, placement: s} = t
              , {mainAxis: i=!0, crossAxis: o=!1, limiter: a={
                fn: w => {
                    let {x: m, y: p} = w;
                    return {
                        x: m,
                        y: p
                    }
                }
            }, ...l} = Rn(e, t)
              , u = {
                x: n,
                y: r
            }
              , c = await Ao(t, l)
              , d = ln(An(s))
              , f = hh(d);
            let h = u[f]
              , v = u[d];
            if (i) {
                const w = f === "y" ? "top" : "left"
                  , m = f === "y" ? "bottom" : "right"
                  , p = h + c[w]
                  , y = h - c[m];
                h = Rd(p, h, y)
            }
            if (o) {
                const w = d === "y" ? "top" : "left"
                  , m = d === "y" ? "bottom" : "right"
                  , p = v + c[w]
                  , y = v - c[m];
                v = Rd(p, v, y)
            }
            const g = a.fn({
                ...t,
                [f]: h,
                [d]: v
            });
            return {
                ...g,
                data: {
                    x: g.x - n,
                    y: g.y - r,
                    enabled: {
                        [f]: i,
                        [d]: o
                    }
                }
            }
        }
    }
}
  , C_ = function(e) {
    return e === void 0 && (e = {}),
    {
        options: e,
        fn(t) {
            const {x: n, y: r, placement: s, rects: i, middlewareData: o} = t
              , {offset: a=0, mainAxis: l=!0, crossAxis: u=!0} = Rn(e, t)
              , c = {
                x: n,
                y: r
            }
              , d = ln(s)
              , f = hh(d);
            let h = c[f]
              , v = c[d];
            const g = Rn(a, t)
              , w = typeof g == "number" ? {
                mainAxis: g,
                crossAxis: 0
            } : {
                mainAxis: 0,
                crossAxis: 0,
                ...g
            };
            if (l) {
                const y = f === "y" ? "height" : "width"
                  , S = i.reference[f] - i.floating[y] + w.mainAxis
                  , C = i.reference[f] + i.reference[y] - w.mainAxis;
                h < S ? h = S : h > C && (h = C)
            }
            if (u) {
                var m, p;
                const y = f === "y" ? "width" : "height"
                  , S = fw.has(An(s))
                  , C = i.reference[d] - i.floating[y] + (S && ((m = o.offset) == null ? void 0 : m[d]) || 0) + (S ? 0 : w.crossAxis)
                  , k = i.reference[d] + i.reference[y] + (S ? 0 : ((p = o.offset) == null ? void 0 : p[d]) || 0) - (S ? w.crossAxis : 0);
                v < C ? v = C : v > k && (v = k)
            }
            return {
                [f]: h,
                [d]: v
            }
        }
    }
}
  , k_ = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "size",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: s, rects: i, platform: o, elements: a} = t
              , {apply: l= () => {}
            , ...u} = Rn(e, t)
              , c = await Ao(t, u)
              , d = An(s)
              , f = Si(s)
              , h = ln(s) === "y"
              , {width: v, height: g} = i.floating;
            let w, m;
            d === "top" || d === "bottom" ? (w = d,
            m = f === (await (o.isRTL == null ? void 0 : o.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (m = d,
            w = f === "end" ? "top" : "bottom");
            const p = g - c.top - c.bottom
              , y = v - c.left - c.right
              , S = br(g - c[w], p)
              , C = br(v - c[m], y)
              , k = !t.middlewareData.shift;
            let T = S
              , E = C;
            if ((n = t.middlewareData.shift) != null && n.enabled.x && (E = y),
            (r = t.middlewareData.shift) != null && r.enabled.y && (T = p),
            k && !f) {
                const _ = pt(c.left, 0)
                  , V = pt(c.right, 0)
                  , L = pt(c.top, 0)
                  , G = pt(c.bottom, 0);
                h ? E = v - 2 * (_ !== 0 || V !== 0 ? _ + V : pt(c.left, c.right)) : T = g - 2 * (L !== 0 || G !== 0 ? L + G : pt(c.top, c.bottom))
            }
            await l({
                ...t,
                availableWidth: E,
                availableHeight: T
            });
            const N = await o.getDimensions(a.floating);
            return v !== N.width || g !== N.height ? {
                reset: {
                    rects: !0
                }
            } : {}
        }
    }
};
function fu() {
    return typeof window < "u"
}
function Ci(e) {
    return hw(e) ? (e.nodeName || "").toLowerCase() : "#document"
}
function yt(e) {
    var t;
    return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}
function gn(e) {
    var t;
    return (t = (hw(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement
}
function hw(e) {
    return fu() ? e instanceof Node || e instanceof yt(e).Node : !1
}
function qt(e) {
    return fu() ? e instanceof Element || e instanceof yt(e).Element : !1
}
function pn(e) {
    return fu() ? e instanceof HTMLElement || e instanceof yt(e).HTMLElement : !1
}
function Km(e) {
    return !fu() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof yt(e).ShadowRoot
}
const T_ = new Set(["inline", "contents"]);
function Qo(e) {
    const {overflow: t, overflowX: n, overflowY: r, display: s} = Jt(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !T_.has(s)
}
const E_ = new Set(["table", "td", "th"]);
function P_(e) {
    return E_.has(Ci(e))
}
const __ = [":popover-open", ":modal"];
function hu(e) {
    return __.some(t => {
        try {
            return e.matches(t)
        } catch {
            return !1
        }
    }
    )
}
const R_ = ["transform", "translate", "scale", "rotate", "perspective"]
  , A_ = ["transform", "translate", "scale", "rotate", "perspective", "filter"]
  , N_ = ["paint", "layout", "strict", "content"];
function gh(e) {
    const t = yh()
      , n = qt(e) ? Jt(e) : e;
    return R_.some(r => n[r] ? n[r] !== "none" : !1) || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || A_.some(r => (n.willChange || "").includes(r)) || N_.some(r => (n.contain || "").includes(r))
}
function j_(e) {
    let t = Sr(e);
    for (; pn(t) && !oi(t); ) {
        if (gh(t))
            return t;
        if (hu(t))
            return null;
        t = Sr(t)
    }
    return null
}
function yh() {
    return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none")
}
const M_ = new Set(["html", "body", "#document"]);
function oi(e) {
    return M_.has(Ci(e))
}
function Jt(e) {
    return yt(e).getComputedStyle(e)
}
function pu(e) {
    return qt(e) ? {
        scrollLeft: e.scrollLeft,
        scrollTop: e.scrollTop
    } : {
        scrollLeft: e.scrollX,
        scrollTop: e.scrollY
    }
}
function Sr(e) {
    if (Ci(e) === "html")
        return e;
    const t = e.assignedSlot || e.parentNode || Km(e) && e.host || gn(e);
    return Km(t) ? t.host : t
}
function pw(e) {
    const t = Sr(e);
    return oi(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : pn(t) && Qo(t) ? t : pw(t)
}
function No(e, t, n) {
    var r;
    t === void 0 && (t = []),
    n === void 0 && (n = !0);
    const s = pw(e)
      , i = s === ((r = e.ownerDocument) == null ? void 0 : r.body)
      , o = yt(s);
    if (i) {
        const a = Nd(o);
        return t.concat(o, o.visualViewport || [], Qo(s) ? s : [], a && n ? No(a) : [])
    }
    return t.concat(s, No(s, [], n))
}
function Nd(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}
function mw(e) {
    const t = Jt(e);
    let n = parseFloat(t.width) || 0
      , r = parseFloat(t.height) || 0;
    const s = pn(e)
      , i = s ? e.offsetWidth : n
      , o = s ? e.offsetHeight : r
      , a = Pl(n) !== i || Pl(r) !== o;
    return a && (n = i,
    r = o),
    {
        width: n,
        height: r,
        $: a
    }
}
function vh(e) {
    return qt(e) ? e : e.contextElement
}
function Ws(e) {
    const t = vh(e);
    if (!pn(t))
        return dn(1);
    const n = t.getBoundingClientRect()
      , {width: r, height: s, $: i} = mw(t);
    let o = (i ? Pl(n.width) : n.width) / r
      , a = (i ? Pl(n.height) : n.height) / s;
    return (!o || !Number.isFinite(o)) && (o = 1),
    (!a || !Number.isFinite(a)) && (a = 1),
    {
        x: o,
        y: a
    }
}
const O_ = dn(0);
function gw(e) {
    const t = yt(e);
    return !yh() || !t.visualViewport ? O_ : {
        x: t.visualViewport.offsetLeft,
        y: t.visualViewport.offsetTop
    }
}
function D_(e, t, n) {
    return t === void 0 && (t = !1),
    !n || t && n !== yt(e) ? !1 : t
}
function ss(e, t, n, r) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !1);
    const s = e.getBoundingClientRect()
      , i = vh(e);
    let o = dn(1);
    t && (r ? qt(r) && (o = Ws(r)) : o = Ws(e));
    const a = D_(i, n, r) ? gw(i) : dn(0);
    let l = (s.left + a.x) / o.x
      , u = (s.top + a.y) / o.y
      , c = s.width / o.x
      , d = s.height / o.y;
    if (i) {
        const f = yt(i)
          , h = r && qt(r) ? yt(r) : r;
        let v = f
          , g = Nd(v);
        for (; g && r && h !== v; ) {
            const w = Ws(g)
              , m = g.getBoundingClientRect()
              , p = Jt(g)
              , y = m.left + (g.clientLeft + parseFloat(p.paddingLeft)) * w.x
              , S = m.top + (g.clientTop + parseFloat(p.paddingTop)) * w.y;
            l *= w.x,
            u *= w.y,
            c *= w.x,
            d *= w.y,
            l += y,
            u += S,
            v = yt(g),
            g = Nd(v)
        }
    }
    return Rl({
        width: c,
        height: d,
        x: l,
        y: u
    })
}
function xh(e, t) {
    const n = pu(e).scrollLeft;
    return t ? t.left + n : ss(gn(e)).left + n
}
function yw(e, t, n) {
    n === void 0 && (n = !1);
    const r = e.getBoundingClientRect()
      , s = r.left + t.scrollLeft - (n ? 0 : xh(e, r))
      , i = r.top + t.scrollTop;
    return {
        x: s,
        y: i
    }
}
function L_(e) {
    let {elements: t, rect: n, offsetParent: r, strategy: s} = e;
    const i = s === "fixed"
      , o = gn(r)
      , a = t ? hu(t.floating) : !1;
    if (r === o || a && i)
        return n;
    let l = {
        scrollLeft: 0,
        scrollTop: 0
    }
      , u = dn(1);
    const c = dn(0)
      , d = pn(r);
    if ((d || !d && !i) && ((Ci(r) !== "body" || Qo(o)) && (l = pu(r)),
    pn(r))) {
        const h = ss(r);
        u = Ws(r),
        c.x = h.x + r.clientLeft,
        c.y = h.y + r.clientTop
    }
    const f = o && !d && !i ? yw(o, l, !0) : dn(0);
    return {
        width: n.width * u.x,
        height: n.height * u.y,
        x: n.x * u.x - l.scrollLeft * u.x + c.x + f.x,
        y: n.y * u.y - l.scrollTop * u.y + c.y + f.y
    }
}
function I_(e) {
    return Array.from(e.getClientRects())
}
function V_(e) {
    const t = gn(e)
      , n = pu(e)
      , r = e.ownerDocument.body
      , s = pt(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth)
      , i = pt(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
    let o = -n.scrollLeft + xh(e);
    const a = -n.scrollTop;
    return Jt(r).direction === "rtl" && (o += pt(t.clientWidth, r.clientWidth) - s),
    {
        width: s,
        height: i,
        x: o,
        y: a
    }
}
function F_(e, t) {
    const n = yt(e)
      , r = gn(e)
      , s = n.visualViewport;
    let i = r.clientWidth
      , o = r.clientHeight
      , a = 0
      , l = 0;
    if (s) {
        i = s.width,
        o = s.height;
        const u = yh();
        (!u || u && t === "fixed") && (a = s.offsetLeft,
        l = s.offsetTop)
    }
    return {
        width: i,
        height: o,
        x: a,
        y: l
    }
}
const z_ = new Set(["absolute", "fixed"]);
function $_(e, t) {
    const n = ss(e, !0, t === "fixed")
      , r = n.top + e.clientTop
      , s = n.left + e.clientLeft
      , i = pn(e) ? Ws(e) : dn(1)
      , o = e.clientWidth * i.x
      , a = e.clientHeight * i.y
      , l = s * i.x
      , u = r * i.y;
    return {
        width: o,
        height: a,
        x: l,
        y: u
    }
}
function Gm(e, t, n) {
    let r;
    if (t === "viewport")
        r = F_(e, n);
    else if (t === "document")
        r = V_(gn(e));
    else if (qt(t))
        r = $_(t, n);
    else {
        const s = gw(e);
        r = {
            x: t.x - s.x,
            y: t.y - s.y,
            width: t.width,
            height: t.height
        }
    }
    return Rl(r)
}
function vw(e, t) {
    const n = Sr(e);
    return n === t || !qt(n) || oi(n) ? !1 : Jt(n).position === "fixed" || vw(n, t)
}
function B_(e, t) {
    const n = t.get(e);
    if (n)
        return n;
    let r = No(e, [], !1).filter(a => qt(a) && Ci(a) !== "body")
      , s = null;
    const i = Jt(e).position === "fixed";
    let o = i ? Sr(e) : e;
    for (; qt(o) && !oi(o); ) {
        const a = Jt(o)
          , l = gh(o);
        !l && a.position === "fixed" && (s = null),
        (i ? !l && !s : !l && a.position === "static" && !!s && z_.has(s.position) || Qo(o) && !l && vw(e, o)) ? r = r.filter(c => c !== o) : s = a,
        o = Sr(o)
    }
    return t.set(e, r),
    r
}
function U_(e) {
    let {element: t, boundary: n, rootBoundary: r, strategy: s} = e;
    const o = [...n === "clippingAncestors" ? hu(t) ? [] : B_(t, this._c) : [].concat(n), r]
      , a = o[0]
      , l = o.reduce( (u, c) => {
        const d = Gm(t, c, s);
        return u.top = pt(d.top, u.top),
        u.right = br(d.right, u.right),
        u.bottom = br(d.bottom, u.bottom),
        u.left = pt(d.left, u.left),
        u
    }
    , Gm(t, a, s));
    return {
        width: l.right - l.left,
        height: l.bottom - l.top,
        x: l.left,
        y: l.top
    }
}
function W_(e) {
    const {width: t, height: n} = mw(e);
    return {
        width: t,
        height: n
    }
}
function H_(e, t, n) {
    const r = pn(t)
      , s = gn(t)
      , i = n === "fixed"
      , o = ss(e, !0, i, t);
    let a = {
        scrollLeft: 0,
        scrollTop: 0
    };
    const l = dn(0);
    function u() {
        l.x = xh(s)
    }
    if (r || !r && !i)
        if ((Ci(t) !== "body" || Qo(s)) && (a = pu(t)),
        r) {
            const h = ss(t, !0, i, t);
            l.x = h.x + t.clientLeft,
            l.y = h.y + t.clientTop
        } else
            s && u();
    i && !r && s && u();
    const c = s && !r && !i ? yw(s, a) : dn(0)
      , d = o.left + a.scrollLeft - l.x - c.x
      , f = o.top + a.scrollTop - l.y - c.y;
    return {
        x: d,
        y: f,
        width: o.width,
        height: o.height
    }
}
function ic(e) {
    return Jt(e).position === "static"
}
function Zm(e, t) {
    if (!pn(e) || Jt(e).position === "fixed")
        return null;
    if (t)
        return t(e);
    let n = e.offsetParent;
    return gn(e) === n && (n = n.ownerDocument.body),
    n
}
function xw(e, t) {
    const n = yt(e);
    if (hu(e))
        return n;
    if (!pn(e)) {
        let s = Sr(e);
        for (; s && !oi(s); ) {
            if (qt(s) && !ic(s))
                return s;
            s = Sr(s)
        }
        return n
    }
    let r = Zm(e, t);
    for (; r && P_(r) && ic(r); )
        r = Zm(r, t);
    return r && oi(r) && ic(r) && !gh(r) ? n : r || j_(e) || n
}
const K_ = async function(e) {
    const t = this.getOffsetParent || xw
      , n = this.getDimensions
      , r = await n(e.floating);
    return {
        reference: H_(e.reference, await t(e.floating), e.strategy),
        floating: {
            x: 0,
            y: 0,
            width: r.width,
            height: r.height
        }
    }
};
function G_(e) {
    return Jt(e).direction === "rtl"
}
const Z_ = {
    convertOffsetParentRelativeRectToViewportRelativeRect: L_,
    getDocumentElement: gn,
    getClippingRect: U_,
    getOffsetParent: xw,
    getElementRects: K_,
    getClientRects: I_,
    getDimensions: W_,
    getScale: Ws,
    isElement: qt,
    isRTL: G_
};
function ww(e, t) {
    return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
}
function Q_(e, t) {
    let n = null, r;
    const s = gn(e);
    function i() {
        var a;
        clearTimeout(r),
        (a = n) == null || a.disconnect(),
        n = null
    }
    function o(a, l) {
        a === void 0 && (a = !1),
        l === void 0 && (l = 1),
        i();
        const u = e.getBoundingClientRect()
          , {left: c, top: d, width: f, height: h} = u;
        if (a || t(),
        !f || !h)
            return;
        const v = Ta(d)
          , g = Ta(s.clientWidth - (c + f))
          , w = Ta(s.clientHeight - (d + h))
          , m = Ta(c)
          , y = {
            rootMargin: -v + "px " + -g + "px " + -w + "px " + -m + "px",
            threshold: pt(0, br(1, l)) || 1
        };
        let S = !0;
        function C(k) {
            const T = k[0].intersectionRatio;
            if (T !== l) {
                if (!S)
                    return o();
                T ? o(!1, T) : r = setTimeout( () => {
                    o(!1, 1e-7)
                }
                , 1e3)
            }
            T === 1 && !ww(u, e.getBoundingClientRect()) && o(),
            S = !1
        }
        try {
            n = new IntersectionObserver(C,{
                ...y,
                root: s.ownerDocument
            })
        } catch {
            n = new IntersectionObserver(C,y)
        }
        n.observe(e)
    }
    return o(!0),
    i
}
function Y_(e, t, n, r) {
    r === void 0 && (r = {});
    const {ancestorScroll: s=!0, ancestorResize: i=!0, elementResize: o=typeof ResizeObserver == "function", layoutShift: a=typeof IntersectionObserver == "function", animationFrame: l=!1} = r
      , u = vh(e)
      , c = s || i ? [...u ? No(u) : [], ...No(t)] : [];
    c.forEach(m => {
        s && m.addEventListener("scroll", n, {
            passive: !0
        }),
        i && m.addEventListener("resize", n)
    }
    );
    const d = u && a ? Q_(u, n) : null;
    let f = -1
      , h = null;
    o && (h = new ResizeObserver(m => {
        let[p] = m;
        p && p.target === u && h && (h.unobserve(t),
        cancelAnimationFrame(f),
        f = requestAnimationFrame( () => {
            var y;
            (y = h) == null || y.observe(t)
        }
        )),
        n()
    }
    ),
    u && !l && h.observe(u),
    h.observe(t));
    let v, g = l ? ss(e) : null;
    l && w();
    function w() {
        const m = ss(e);
        g && !ww(g, m) && n(),
        g = m,
        v = requestAnimationFrame(w)
    }
    return n(),
    () => {
        var m;
        c.forEach(p => {
            s && p.removeEventListener("scroll", n),
            i && p.removeEventListener("resize", n)
        }
        ),
        d == null || d(),
        (m = h) == null || m.disconnect(),
        h = null,
        l && cancelAnimationFrame(v)
    }
}
const X_ = b_
  , q_ = S_
  , J_ = v_
  , eR = k_
  , tR = x_
  , Qm = y_
  , nR = C_
  , rR = (e, t, n) => {
    const r = new Map
      , s = {
        platform: Z_,
        ...n
    }
      , i = {
        ...s.platform,
        _c: r
    };
    return g_(e, t, {
        ...s,
        platform: i
    })
}
;
var sR = typeof document < "u"
  , iR = function() {}
  , Ka = sR ? b.useLayoutEffect : iR;
function Al(e, t) {
    if (e === t)
        return !0;
    if (typeof e != typeof t)
        return !1;
    if (typeof e == "function" && e.toString() === t.toString())
        return !0;
    let n, r, s;
    if (e && t && typeof e == "object") {
        if (Array.isArray(e)) {
            if (n = e.length,
            n !== t.length)
                return !1;
            for (r = n; r-- !== 0; )
                if (!Al(e[r], t[r]))
                    return !1;
            return !0
        }
        if (s = Object.keys(e),
        n = s.length,
        n !== Object.keys(t).length)
            return !1;
        for (r = n; r-- !== 0; )
            if (!{}.hasOwnProperty.call(t, s[r]))
                return !1;
        for (r = n; r-- !== 0; ) {
            const i = s[r];
            if (!(i === "_owner" && e.$$typeof) && !Al(e[i], t[i]))
                return !1
        }
        return !0
    }
    return e !== e && t !== t
}
function bw(e) {
    return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}
function Ym(e, t) {
    const n = bw(e);
    return Math.round(t * n) / n
}
function oc(e) {
    const t = b.useRef(e);
    return Ka( () => {
        t.current = e
    }
    ),
    t
}
function oR(e) {
    e === void 0 && (e = {});
    const {placement: t="bottom", strategy: n="absolute", middleware: r=[], platform: s, elements: {reference: i, floating: o}={}, transform: a=!0, whileElementsMounted: l, open: u} = e
      , [c,d] = b.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1
    })
      , [f,h] = b.useState(r);
    Al(f, r) || h(r);
    const [v,g] = b.useState(null)
      , [w,m] = b.useState(null)
      , p = b.useCallback(P => {
        P !== k.current && (k.current = P,
        g(P))
    }
    , [])
      , y = b.useCallback(P => {
        P !== T.current && (T.current = P,
        m(P))
    }
    , [])
      , S = i || v
      , C = o || w
      , k = b.useRef(null)
      , T = b.useRef(null)
      , E = b.useRef(c)
      , N = l != null
      , _ = oc(l)
      , V = oc(s)
      , L = oc(u)
      , G = b.useCallback( () => {
        if (!k.current || !T.current)
            return;
        const P = {
            placement: t,
            strategy: n,
            middleware: f
        };
        V.current && (P.platform = V.current),
        rR(k.current, T.current, P).then(R => {
            const I = {
                ...R,
                isPositioned: L.current !== !1
            };
            D.current && !Al(E.current, I) && (E.current = I,
            Ko.flushSync( () => {
                d(I)
            }
            ))
        }
        )
    }
    , [f, t, n, V, L]);
    Ka( () => {
        u === !1 && E.current.isPositioned && (E.current.isPositioned = !1,
        d(P => ({
            ...P,
            isPositioned: !1
        })))
    }
    , [u]);
    const D = b.useRef(!1);
    Ka( () => (D.current = !0,
    () => {
        D.current = !1
    }
    ), []),
    Ka( () => {
        if (S && (k.current = S),
        C && (T.current = C),
        S && C) {
            if (_.current)
                return _.current(S, C, G);
            G()
        }
    }
    , [S, C, G, _, N]);
    const Z = b.useMemo( () => ({
        reference: k,
        floating: T,
        setReference: p,
        setFloating: y
    }), [p, y])
      , W = b.useMemo( () => ({
        reference: S,
        floating: C
    }), [S, C])
      , X = b.useMemo( () => {
        const P = {
            position: n,
            left: 0,
            top: 0
        };
        if (!W.floating)
            return P;
        const R = Ym(W.floating, c.x)
          , I = Ym(W.floating, c.y);
        return a ? {
            ...P,
            transform: "translate(" + R + "px, " + I + "px)",
            ...bw(W.floating) >= 1.5 && {
                willChange: "transform"
            }
        } : {
            position: n,
            left: R,
            top: I
        }
    }
    , [n, a, W.floating, c.x, c.y]);
    return b.useMemo( () => ({
        ...c,
        update: G,
        refs: Z,
        elements: W,
        floatingStyles: X
    }), [c, G, Z, W, X])
}
const aR = e => {
    function t(n) {
        return {}.hasOwnProperty.call(n, "current")
    }
    return {
        name: "arrow",
        options: e,
        fn(n) {
            const {element: r, padding: s} = typeof e == "function" ? e(n) : e;
            return r && t(r) ? r.current != null ? Qm({
                element: r.current,
                padding: s
            }).fn(n) : {} : r ? Qm({
                element: r,
                padding: s
            }).fn(n) : {}
        }
    }
}
  , lR = (e, t) => ({
    ...X_(e),
    options: [e, t]
})
  , uR = (e, t) => ({
    ...q_(e),
    options: [e, t]
})
  , cR = (e, t) => ({
    ...nR(e),
    options: [e, t]
})
  , dR = (e, t) => ({
    ...J_(e),
    options: [e, t]
})
  , fR = (e, t) => ({
    ...eR(e),
    options: [e, t]
})
  , hR = (e, t) => ({
    ...tR(e),
    options: [e, t]
})
  , pR = (e, t) => ({
    ...aR(e),
    options: [e, t]
});
var mR = "Arrow"
  , Sw = b.forwardRef( (e, t) => {
    const {children: n, width: r=10, height: s=5, ...i} = e;
    return x.jsx(ft.svg, {
        ...i,
        ref: t,
        width: r,
        height: s,
        viewBox: "0 0 30 10",
        preserveAspectRatio: "none",
        children: e.asChild ? n : x.jsx("polygon", {
            points: "0,0 30,0 15,10"
        })
    })
}
);
Sw.displayName = mR;
var gR = Sw;
function yR(e) {
    const [t,n] = b.useState(void 0);
    return wr( () => {
        if (e) {
            n({
                width: e.offsetWidth,
                height: e.offsetHeight
            });
            const r = new ResizeObserver(s => {
                if (!Array.isArray(s) || !s.length)
                    return;
                const i = s[0];
                let o, a;
                if ("borderBoxSize"in i) {
                    const l = i.borderBoxSize
                      , u = Array.isArray(l) ? l[0] : l;
                    o = u.inlineSize,
                    a = u.blockSize
                } else
                    o = e.offsetWidth,
                    a = e.offsetHeight;
                n({
                    width: o,
                    height: a
                })
            }
            );
            return r.observe(e, {
                box: "border-box"
            }),
            () => r.unobserve(e)
        } else
            n(void 0)
    }
    , [e]),
    t
}
var Cw = "Popper"
  , [kw,Tw] = uu(Cw)
  , [HO,Ew] = kw(Cw)
  , Pw = "PopperAnchor"
  , _w = b.forwardRef( (e, t) => {
    const {__scopePopper: n, virtualRef: r, ...s} = e
      , i = Ew(Pw, n)
      , o = b.useRef(null)
      , a = Xt(t, o);
    return b.useEffect( () => {
        i.onAnchorChange((r == null ? void 0 : r.current) || o.current)
    }
    ),
    r ? null : x.jsx(ft.div, {
        ...s,
        ref: a
    })
}
);
_w.displayName = Pw;
var wh = "PopperContent"
  , [vR,xR] = kw(wh)
  , Rw = b.forwardRef( (e, t) => {
    var ue, ds, Mn, Nr, On, fs;
    const {__scopePopper: n, side: r="bottom", sideOffset: s=0, align: i="center", alignOffset: o=0, arrowPadding: a=0, avoidCollisions: l=!0, collisionBoundary: u=[], collisionPadding: c=0, sticky: d="partial", hideWhenDetached: f=!1, updatePositionStrategy: h="optimized", onPlaced: v, ...g} = e
      , w = Ew(wh, n)
      , [m,p] = b.useState(null)
      , y = Xt(t, Dn => p(Dn))
      , [S,C] = b.useState(null)
      , k = yR(S)
      , T = (k == null ? void 0 : k.width) ?? 0
      , E = (k == null ? void 0 : k.height) ?? 0
      , N = r + (i !== "center" ? "-" + i : "")
      , _ = typeof c == "number" ? c : {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...c
    }
      , V = Array.isArray(u) ? u : [u]
      , L = V.length > 0
      , G = {
        padding: _,
        boundary: V.filter(bR),
        altBoundary: L
    }
      , {refs: D, floatingStyles: Z, placement: W, isPositioned: X, middlewareData: P} = oR({
        strategy: "fixed",
        placement: N,
        whileElementsMounted: (...Dn) => Y_(...Dn, {
            animationFrame: h === "always"
        }),
        elements: {
            reference: w.anchor
        },
        middleware: [lR({
            mainAxis: s + E,
            alignmentAxis: o
        }), l && uR({
            mainAxis: !0,
            crossAxis: !1,
            limiter: d === "partial" ? cR() : void 0,
            ...G
        }), l && dR({
            ...G
        }), fR({
            ...G,
            apply: ({elements: Dn, rects: ea, availableWidth: Su, availableHeight: ta}) => {
                const {width: Cu, height: Ri} = ea.reference
                  , hs = Dn.floating.style;
                hs.setProperty("--radix-popper-available-width", `${Su}px`),
                hs.setProperty("--radix-popper-available-height", `${ta}px`),
                hs.setProperty("--radix-popper-anchor-width", `${Cu}px`),
                hs.setProperty("--radix-popper-anchor-height", `${Ri}px`)
            }
        }), S && pR({
            element: S,
            padding: a
        }), SR({
            arrowWidth: T,
            arrowHeight: E
        }), f && hR({
            strategy: "referenceHidden",
            ...G
        })]
    })
      , [R,I] = jw(W)
      , K = xr(v);
    wr( () => {
        X && (K == null || K())
    }
    , [X, K]);
    const H = (ue = P.arrow) == null ? void 0 : ue.x
      , ne = (ds = P.arrow) == null ? void 0 : ds.y
      , se = ((Mn = P.arrow) == null ? void 0 : Mn.centerOffset) !== 0
      , [_e,We] = b.useState();
    return wr( () => {
        m && We(window.getComputedStyle(m).zIndex)
    }
    , [m]),
    x.jsx("div", {
        ref: D.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
            ...Z,
            transform: X ? Z.transform : "translate(0, -200%)",
            minWidth: "max-content",
            zIndex: _e,
            "--radix-popper-transform-origin": [(Nr = P.transformOrigin) == null ? void 0 : Nr.x, (On = P.transformOrigin) == null ? void 0 : On.y].join(" "),
            ...((fs = P.hide) == null ? void 0 : fs.referenceHidden) && {
                visibility: "hidden",
                pointerEvents: "none"
            }
        },
        dir: e.dir,
        children: x.jsx(vR, {
            scope: n,
            placedSide: R,
            onArrowChange: C,
            arrowX: H,
            arrowY: ne,
            shouldHideArrow: se,
            children: x.jsx(ft.div, {
                "data-side": R,
                "data-align": I,
                ...g,
                ref: y,
                style: {
                    ...g.style,
                    animation: X ? void 0 : "none"
                }
            })
        })
    })
}
);
Rw.displayName = wh;
var Aw = "PopperArrow"
  , wR = {
    top: "bottom",
    right: "left",
    bottom: "top",
    left: "right"
}
  , Nw = b.forwardRef(function(t, n) {
    const {__scopePopper: r, ...s} = t
      , i = xR(Aw, r)
      , o = wR[i.placedSide];
    return x.jsx("span", {
        ref: i.onArrowChange,
        style: {
            position: "absolute",
            left: i.arrowX,
            top: i.arrowY,
            [o]: 0,
            transformOrigin: {
                top: "",
                right: "0 0",
                bottom: "center 0",
                left: "100% 0"
            }[i.placedSide],
            transform: {
                top: "translateY(100%)",
                right: "translateY(50%) rotate(90deg) translateX(-50%)",
                bottom: "rotate(180deg)",
                left: "translateY(50%) rotate(-90deg) translateX(50%)"
            }[i.placedSide],
            visibility: i.shouldHideArrow ? "hidden" : void 0
        },
        children: x.jsx(gR, {
            ...s,
            ref: n,
            style: {
                ...s.style,
                display: "block"
            }
        })
    })
});
Nw.displayName = Aw;
function bR(e) {
    return e !== null
}
var SR = e => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
        var w, m, p;
        const {placement: n, rects: r, middlewareData: s} = t
          , o = ((w = s.arrow) == null ? void 0 : w.centerOffset) !== 0
          , a = o ? 0 : e.arrowWidth
          , l = o ? 0 : e.arrowHeight
          , [u,c] = jw(n)
          , d = {
            start: "0%",
            center: "50%",
            end: "100%"
        }[c]
          , f = (((m = s.arrow) == null ? void 0 : m.x) ?? 0) + a / 2
          , h = (((p = s.arrow) == null ? void 0 : p.y) ?? 0) + l / 2;
        let v = ""
          , g = "";
        return u === "bottom" ? (v = o ? d : `${f}px`,
        g = `${-l}px`) : u === "top" ? (v = o ? d : `${f}px`,
        g = `${r.floating.height + l}px`) : u === "right" ? (v = `${-l}px`,
        g = o ? d : `${h}px`) : u === "left" && (v = `${r.floating.width + l}px`,
        g = o ? d : `${h}px`),
        {
            data: {
                x: v,
                y: g
            }
        }
    }
});
function jw(e) {
    const [t,n="center"] = e.split("-");
    return [t, n]
}
var CR = _w
  , kR = Rw
  , TR = Nw
  , [mu,KO] = uu("Tooltip", [Tw])
  , bh = Tw()
  , Mw = "TooltipProvider"
  , ER = 700
  , Xm = "tooltip.open"
  , [PR,Ow] = mu(Mw)
  , Dw = e => {
    const {__scopeTooltip: t, delayDuration: n=ER, skipDelayDuration: r=300, disableHoverableContent: s=!1, children: i} = e
      , o = b.useRef(!0)
      , a = b.useRef(!1)
      , l = b.useRef(0);
    return b.useEffect( () => {
        const u = l.current;
        return () => window.clearTimeout(u)
    }
    , []),
    x.jsx(PR, {
        scope: t,
        isOpenDelayedRef: o,
        delayDuration: n,
        onOpen: b.useCallback( () => {
            window.clearTimeout(l.current),
            o.current = !1
        }
        , []),
        onClose: b.useCallback( () => {
            window.clearTimeout(l.current),
            l.current = window.setTimeout( () => o.current = !0, r)
        }
        , [r]),
        isPointerInTransitRef: a,
        onPointerInTransitChange: b.useCallback(u => {
            a.current = u
        }
        , []),
        disableHoverableContent: s,
        children: i
    })
}
;
Dw.displayName = Mw;
var Lw = "Tooltip"
  , [GO,gu] = mu(Lw)
  , jd = "TooltipTrigger"
  , _R = b.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , s = gu(jd, n)
      , i = Ow(jd, n)
      , o = bh(n)
      , a = b.useRef(null)
      , l = Xt(t, a, s.onTriggerChange)
      , u = b.useRef(!1)
      , c = b.useRef(!1)
      , d = b.useCallback( () => u.current = !1, []);
    return b.useEffect( () => () => document.removeEventListener("pointerup", d), [d]),
    x.jsx(CR, {
        asChild: !0,
        ...o,
        children: x.jsx(ft.button, {
            "aria-describedby": s.open ? s.contentId : void 0,
            "data-state": s.stateAttribute,
            ...r,
            ref: l,
            onPointerMove: Oe(e.onPointerMove, f => {
                f.pointerType !== "touch" && !c.current && !i.isPointerInTransitRef.current && (s.onTriggerEnter(),
                c.current = !0)
            }
            ),
            onPointerLeave: Oe(e.onPointerLeave, () => {
                s.onTriggerLeave(),
                c.current = !1
            }
            ),
            onPointerDown: Oe(e.onPointerDown, () => {
                s.open && s.onClose(),
                u.current = !0,
                document.addEventListener("pointerup", d, {
                    once: !0
                })
            }
            ),
            onFocus: Oe(e.onFocus, () => {
                u.current || s.onOpen()
            }
            ),
            onBlur: Oe(e.onBlur, s.onClose),
            onClick: Oe(e.onClick, s.onClose)
        })
    })
}
);
_R.displayName = jd;
var RR = "TooltipPortal"
  , [ZO,AR] = mu(RR, {
    forceMount: void 0
})
  , ai = "TooltipContent"
  , Iw = b.forwardRef( (e, t) => {
    const n = AR(ai, e.__scopeTooltip)
      , {forceMount: r=n.forceMount, side: s="top", ...i} = e
      , o = gu(ai, e.__scopeTooltip);
    return x.jsx(lh, {
        present: r || o.open,
        children: o.disableHoverableContent ? x.jsx(Vw, {
            side: s,
            ...i,
            ref: t
        }) : x.jsx(NR, {
            side: s,
            ...i,
            ref: t
        })
    })
}
)
  , NR = b.forwardRef( (e, t) => {
    const n = gu(ai, e.__scopeTooltip)
      , r = Ow(ai, e.__scopeTooltip)
      , s = b.useRef(null)
      , i = Xt(t, s)
      , [o,a] = b.useState(null)
      , {trigger: l, onClose: u} = n
      , c = s.current
      , {onPointerInTransitChange: d} = r
      , f = b.useCallback( () => {
        a(null),
        d(!1)
    }
    , [d])
      , h = b.useCallback( (v, g) => {
        const w = v.currentTarget
          , m = {
            x: v.clientX,
            y: v.clientY
        }
          , p = LR(m, w.getBoundingClientRect())
          , y = IR(m, p)
          , S = VR(g.getBoundingClientRect())
          , C = zR([...y, ...S]);
        a(C),
        d(!0)
    }
    , [d]);
    return b.useEffect( () => () => f(), [f]),
    b.useEffect( () => {
        if (l && c) {
            const v = w => h(w, c)
              , g = w => h(w, l);
            return l.addEventListener("pointerleave", v),
            c.addEventListener("pointerleave", g),
            () => {
                l.removeEventListener("pointerleave", v),
                c.removeEventListener("pointerleave", g)
            }
        }
    }
    , [l, c, h, f]),
    b.useEffect( () => {
        if (o) {
            const v = g => {
                const w = g.target
                  , m = {
                    x: g.clientX,
                    y: g.clientY
                }
                  , p = (l == null ? void 0 : l.contains(w)) || (c == null ? void 0 : c.contains(w))
                  , y = !FR(m, o);
                p ? f() : y && (f(),
                u())
            }
            ;
            return document.addEventListener("pointermove", v),
            () => document.removeEventListener("pointermove", v)
        }
    }
    , [l, c, o, u, f]),
    x.jsx(Vw, {
        ...e,
        ref: i
    })
}
)
  , [jR,MR] = mu(Lw, {
    isInside: !1
})
  , OR = _E("TooltipContent")
  , Vw = b.forwardRef( (e, t) => {
    const {__scopeTooltip: n, children: r, "aria-label": s, onEscapeKeyDown: i, onPointerDownOutside: o, ...a} = e
      , l = gu(ai, n)
      , u = bh(n)
      , {onClose: c} = l;
    return b.useEffect( () => (document.addEventListener(Xm, c),
    () => document.removeEventListener(Xm, c)), [c]),
    b.useEffect( () => {
        if (l.trigger) {
            const d = f => {
                const h = f.target;
                h != null && h.contains(l.trigger) && c()
            }
            ;
            return window.addEventListener("scroll", d, {
                capture: !0
            }),
            () => window.removeEventListener("scroll", d, {
                capture: !0
            })
        }
    }
    , [l.trigger, c]),
    x.jsx(ah, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: i,
        onPointerDownOutside: o,
        onFocusOutside: d => d.preventDefault(),
        onDismiss: c,
        children: x.jsxs(kR, {
            "data-state": l.stateAttribute,
            ...u,
            ...a,
            ref: t,
            style: {
                ...a.style,
                "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [x.jsx(OR, {
                children: r
            }), x.jsx(jR, {
                scope: n,
                isInside: !0,
                children: x.jsx(JE, {
                    id: l.contentId,
                    role: "tooltip",
                    children: s || r
                })
            })]
        })
    })
}
);
Iw.displayName = ai;
var Fw = "TooltipArrow"
  , DR = b.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , s = bh(n);
    return MR(Fw, n).isInside ? null : x.jsx(TR, {
        ...s,
        ...r,
        ref: t
    })
}
);
DR.displayName = Fw;
function LR(e, t) {
    const n = Math.abs(t.top - e.y)
      , r = Math.abs(t.bottom - e.y)
      , s = Math.abs(t.right - e.x)
      , i = Math.abs(t.left - e.x);
    switch (Math.min(n, r, s, i)) {
    case i:
        return "left";
    case s:
        return "right";
    case n:
        return "top";
    case r:
        return "bottom";
    default:
        throw new Error("unreachable")
    }
}
function IR(e, t, n=5) {
    const r = [];
    switch (t) {
    case "top":
        r.push({
            x: e.x - n,
            y: e.y + n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "bottom":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y - n
        });
        break;
    case "left":
        r.push({
            x: e.x + n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "right":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x - n,
            y: e.y + n
        });
        break
    }
    return r
}
function VR(e) {
    const {top: t, right: n, bottom: r, left: s} = e;
    return [{
        x: s,
        y: t
    }, {
        x: n,
        y: t
    }, {
        x: n,
        y: r
    }, {
        x: s,
        y: r
    }]
}
function FR(e, t) {
    const {x: n, y: r} = e;
    let s = !1;
    for (let i = 0, o = t.length - 1; i < t.length; o = i++) {
        const a = t[i]
          , l = t[o]
          , u = a.x
          , c = a.y
          , d = l.x
          , f = l.y;
        c > r != f > r && n < (d - u) * (r - c) / (f - c) + u && (s = !s)
    }
    return s
}
function zR(e) {
    const t = e.slice();
    return t.sort( (n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0),
    $R(t)
}
function $R(e) {
    if (e.length <= 1)
        return e.slice();
    const t = [];
    for (let r = 0; r < e.length; r++) {
        const s = e[r];
        for (; t.length >= 2; ) {
            const i = t[t.length - 1]
              , o = t[t.length - 2];
            if ((i.x - o.x) * (s.y - o.y) >= (i.y - o.y) * (s.x - o.x))
                t.pop();
            else
                break
        }
        t.push(s)
    }
    t.pop();
    const n = [];
    for (let r = e.length - 1; r >= 0; r--) {
        const s = e[r];
        for (; n.length >= 2; ) {
            const i = n[n.length - 1]
              , o = n[n.length - 2];
            if ((i.x - o.x) * (s.y - o.y) >= (i.y - o.y) * (s.x - o.x))
                n.pop();
            else
                break
        }
        n.push(s)
    }
    return n.pop(),
    t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n)
}
var BR = Dw
  , zw = Iw;
const UR = BR
  , WR = b.forwardRef( ({className: e, sideOffset: t=4, ...n}, r) => x.jsx(zw, {
    ref: r,
    sideOffset: t,
    className: cs("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
    ...n
}));
WR.displayName = zw.displayName;
const Sh = b.createContext({});
function Ch(e) {
    const t = b.useRef(null);
    return t.current === null && (t.current = e()),
    t.current
}
const HR = typeof window < "u"
  , $w = HR ? b.useLayoutEffect : b.useEffect
  , yu = b.createContext(null);
function kh(e, t) {
    e.indexOf(t) === -1 && e.push(t)
}
function Nl(e, t) {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
const mn = (e, t, n) => n > t ? t : n < e ? e : n;
let vu = () => {}
  , li = () => {}
;
const Cr = {}
  , Bw = e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
function Uw(e) {
    return typeof e == "object" && e !== null
}
const Ww = e => /^0[^.\s]+$/u.test(e);
function Hw(e) {
    let t;
    return () => (t === void 0 && (t = e()),
    t)
}
const Rt = e => e
  , KR = (e, t) => n => t(e(n))
  , Yo = (...e) => e.reduce(KR)
  , jo = (e, t, n) => {
    const r = t - e;
    return r === 0 ? 1 : (n - e) / r
}
;
class Th {
    constructor() {
        this.subscriptions = []
    }
    add(t) {
        return kh(this.subscriptions, t),
        () => Nl(this.subscriptions, t)
    }
    notify(t, n, r) {
        const s = this.subscriptions.length;
        if (s)
            if (s === 1)
                this.subscriptions[0](t, n, r);
            else
                for (let i = 0; i < s; i++) {
                    const o = this.subscriptions[i];
                    o && o(t, n, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
const dt = e => e * 1e3
  , Pt = e => e / 1e3;
function Kw(e, t) {
    return t ? e * (1e3 / t) : 0
}
const Gw = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e
  , GR = 1e-7
  , ZR = 12;
function QR(e, t, n, r, s) {
    let i, o, a = 0;
    do
        o = t + (n - t) / 2,
        i = Gw(o, r, s) - e,
        i > 0 ? n = o : t = o;
    while (Math.abs(i) > GR && ++a < ZR);
    return o
}
function Xo(e, t, n, r) {
    if (e === t && n === r)
        return Rt;
    const s = i => QR(i, 0, 1, e, n);
    return i => i === 0 || i === 1 ? i : Gw(s(i), t, r)
}
const Zw = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2
  , Qw = e => t => 1 - e(1 - t)
  , Yw = Xo(.33, 1.53, .69, .99)
  , Eh = Qw(Yw)
  , Xw = Zw(Eh)
  , qw = e => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * Eh(e) : .5 * (2 - Math.pow(2, -10 * (e - 1)))
  , Ph = e => 1 - Math.sin(Math.acos(e))
  , Jw = Qw(Ph)
  , e1 = Zw(Ph)
  , YR = Xo(.42, 0, 1, 1)
  , XR = Xo(0, 0, .58, 1)
  , t1 = Xo(.42, 0, .58, 1)
  , qR = e => Array.isArray(e) && typeof e[0] != "number"
  , n1 = e => Array.isArray(e) && typeof e[0] == "number"
  , qm = {
    linear: Rt,
    easeIn: YR,
    easeInOut: t1,
    easeOut: XR,
    circIn: Ph,
    circInOut: e1,
    circOut: Jw,
    backIn: Eh,
    backInOut: Xw,
    backOut: Yw,
    anticipate: qw
}
  , JR = e => typeof e == "string"
  , Jm = e => {
    if (n1(e)) {
        li(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
        const [t,n,r,s] = e;
        return Xo(t, n, r, s)
    } else if (JR(e))
        return li(qm[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"),
        qm[e];
    return e
}
  , Ea = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"]
  , eg = {
    value: null,
    addProjectionMetrics: null
};
function eA(e, t) {
    let n = new Set
      , r = new Set
      , s = !1
      , i = !1;
    const o = new WeakSet;
    let a = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , l = 0;
    function u(d) {
        o.has(d) && (c.schedule(d),
        e()),
        l++,
        d(a)
    }
    const c = {
        schedule: (d, f=!1, h=!1) => {
            const g = h && s ? n : r;
            return f && o.add(d),
            g.add(d),
            d
        }
        ,
        cancel: d => {
            r.delete(d),
            o.delete(d)
        }
        ,
        process: d => {
            if (a = d,
            s) {
                i = !0;
                return
            }
            s = !0;
            const f = n;
            n = r,
            r = f,
            n.forEach(u),
            t && eg.value && eg.value.frameloop[t].push(l),
            l = 0,
            n.clear(),
            s = !1,
            i && (i = !1,
            c.process(d))
        }
    };
    return c
}
const tA = 40;
function r1(e, t) {
    let n = !1
      , r = !0;
    const s = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , i = () => n = !0
      , o = Ea.reduce( (y, S) => (y[S] = eA(i, t ? S : void 0),
    y), {})
      , {setup: a, read: l, resolveKeyframes: u, preUpdate: c, update: d, preRender: f, render: h, postRender: v} = o
      , g = () => {
        const y = Cr.useManualTiming
          , S = y ? s.timestamp : performance.now();
        n = !1,
        y || (s.delta = r ? 1e3 / 60 : Math.max(Math.min(S - s.timestamp, tA), 1)),
        s.timestamp = S,
        s.isProcessing = !0,
        a.process(s),
        l.process(s),
        u.process(s),
        c.process(s),
        d.process(s),
        f.process(s),
        h.process(s),
        v.process(s),
        s.isProcessing = !1,
        n && t && (r = !1,
        e(g))
    }
      , w = () => {
        n = !0,
        r = !0,
        s.isProcessing || e(g)
    }
    ;
    return {
        schedule: Ea.reduce( (y, S) => {
            const C = o[S];
            return y[S] = (k, T=!1, E=!1) => (n || w(),
            C.schedule(k, T, E)),
            y
        }
        , {}),
        cancel: y => {
            for (let S = 0; S < Ea.length; S++)
                o[Ea[S]].cancel(y)
        }
        ,
        state: s,
        steps: o
    }
}
const {schedule: he, cancel: kr, state: ze, steps: ac} = r1(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Rt, !0);
let Ga;
function nA() {
    Ga = void 0
}
const et = {
    now: () => (Ga === void 0 && et.set(ze.isProcessing || Cr.useManualTiming ? ze.timestamp : performance.now()),
    Ga),
    set: e => {
        Ga = e,
        queueMicrotask(nA)
    }
}
  , s1 = e => t => typeof t == "string" && t.startsWith(e)
  , i1 = s1("--")
  , rA = s1("var(--")
  , _h = e => rA(e) ? sA.test(e.split("/*")[0].trim()) : !1
  , sA = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function tg(e) {
    return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--")
}
const ki = {
    test: e => typeof e == "number",
    parse: parseFloat,
    transform: e => e
}
  , Mo = {
    ...ki,
    transform: e => mn(0, 1, e)
}
  , Pa = {
    ...ki,
    default: 1
}
  , so = e => Math.round(e * 1e5) / 1e5
  , Rh = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function iA(e) {
    return e == null
}
const oA = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu
  , Ah = (e, t) => n => !!(typeof n == "string" && oA.test(n) && n.startsWith(e) || t && !iA(n) && Object.prototype.hasOwnProperty.call(n, t))
  , o1 = (e, t, n) => r => {
    if (typeof r != "string")
        return r;
    const [s,i,o,a] = r.match(Rh);
    return {
        [e]: parseFloat(s),
        [t]: parseFloat(i),
        [n]: parseFloat(o),
        alpha: a !== void 0 ? parseFloat(a) : 1
    }
}
  , aA = e => mn(0, 255, e)
  , lc = {
    ...ki,
    transform: e => Math.round(aA(e))
}
  , $r = {
    test: Ah("rgb", "red"),
    parse: o1("red", "green", "blue"),
    transform: ({red: e, green: t, blue: n, alpha: r=1}) => "rgba(" + lc.transform(e) + ", " + lc.transform(t) + ", " + lc.transform(n) + ", " + so(Mo.transform(r)) + ")"
};
function lA(e) {
    let t = ""
      , n = ""
      , r = ""
      , s = "";
    return e.length > 5 ? (t = e.substring(1, 3),
    n = e.substring(3, 5),
    r = e.substring(5, 7),
    s = e.substring(7, 9)) : (t = e.substring(1, 2),
    n = e.substring(2, 3),
    r = e.substring(3, 4),
    s = e.substring(4, 5),
    t += t,
    n += n,
    r += r,
    s += s),
    {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: s ? parseInt(s, 16) / 255 : 1
    }
}
const Md = {
    test: Ah("#"),
    parse: lA,
    transform: $r.transform
}
  , qo = e => ({
    test: t => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: t => `${t}${e}`
})
  , Wn = qo("deg")
  , fn = qo("%")
  , $ = qo("px")
  , uA = qo("vh")
  , cA = qo("vw")
  , ng = {
    ...fn,
    parse: e => fn.parse(e) / 100,
    transform: e => fn.transform(e * 100)
}
  , js = {
    test: Ah("hsl", "hue"),
    parse: o1("hue", "saturation", "lightness"),
    transform: ({hue: e, saturation: t, lightness: n, alpha: r=1}) => "hsla(" + Math.round(e) + ", " + fn.transform(so(t)) + ", " + fn.transform(so(n)) + ", " + so(Mo.transform(r)) + ")"
}
  , Re = {
    test: e => $r.test(e) || Md.test(e) || js.test(e),
    parse: e => $r.test(e) ? $r.parse(e) : js.test(e) ? js.parse(e) : Md.parse(e),
    transform: e => typeof e == "string" ? e : e.hasOwnProperty("red") ? $r.transform(e) : js.transform(e),
    getAnimatableNone: e => {
        const t = Re.parse(e);
        return t.alpha = 0,
        Re.transform(t)
    }
}
  , dA = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function fA(e) {
    var t, n;
    return isNaN(e) && typeof e == "string" && (((t = e.match(Rh)) == null ? void 0 : t.length) || 0) + (((n = e.match(dA)) == null ? void 0 : n.length) || 0) > 0
}
const a1 = "number"
  , l1 = "color"
  , hA = "var"
  , pA = "var("
  , rg = "${}"
  , mA = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ui(e) {
    const t = e.toString()
      , n = []
      , r = {
        color: [],
        number: [],
        var: []
    }
      , s = [];
    let i = 0;
    const a = t.replace(mA, l => (Re.test(l) ? (r.color.push(i),
    s.push(l1),
    n.push(Re.parse(l))) : l.startsWith(pA) ? (r.var.push(i),
    s.push(hA),
    n.push(l)) : (r.number.push(i),
    s.push(a1),
    n.push(parseFloat(l))),
    ++i,
    rg)).split(rg);
    return {
        values: n,
        split: a,
        indexes: r,
        types: s
    }
}
function gA(e) {
    return ui(e).values
}
function u1({split: e, types: t}) {
    const n = e.length;
    return r => {
        let s = "";
        for (let i = 0; i < n; i++)
            if (s += e[i],
            r[i] !== void 0) {
                const o = t[i];
                o === a1 ? s += so(r[i]) : o === l1 ? s += Re.transform(r[i]) : s += r[i]
            }
        return s
    }
}
function yA(e) {
    return u1(ui(e))
}
const vA = e => typeof e == "number" ? 0 : Re.test(e) ? Re.getAnimatableNone(e) : e
  , xA = (e, t) => typeof e == "number" ? t != null && t.trim().endsWith("/") ? e : 0 : vA(e);
function wA(e) {
    const t = ui(e);
    return u1(t)(t.values.map( (r, s) => xA(r, t.split[s])))
}
const Qt = {
    test: fA,
    parse: gA,
    createTransformer: yA,
    getAnimatableNone: wA
};
function uc(e, t, n) {
    return n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}
function bA({hue: e, saturation: t, lightness: n, alpha: r}) {
    e /= 360,
    t /= 100,
    n /= 100;
    let s = 0
      , i = 0
      , o = 0;
    if (!t)
        s = i = o = n;
    else {
        const a = n < .5 ? n * (1 + t) : n + t - n * t
          , l = 2 * n - a;
        s = uc(l, a, e + 1 / 3),
        i = uc(l, a, e),
        o = uc(l, a, e - 1 / 3)
    }
    return {
        red: Math.round(s * 255),
        green: Math.round(i * 255),
        blue: Math.round(o * 255),
        alpha: r
    }
}
function jl(e, t) {
    return n => n > 0 ? t : e
}
const be = (e, t, n) => e + (t - e) * n
  , cc = (e, t, n) => {
    const r = e * e
      , s = n * (t * t - r) + r;
    return s < 0 ? 0 : Math.sqrt(s)
}
  , SA = [Md, $r, js]
  , CA = e => SA.find(t => t.test(e));
function sg(e) {
    const t = CA(e);
    if (vu(!!t, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"),
    !t)
        return !1;
    let n = t.parse(e);
    return t === js && (n = bA(n)),
    n
}
const ig = (e, t) => {
    const n = sg(e)
      , r = sg(t);
    if (!n || !r)
        return jl(e, t);
    const s = {
        ...n
    };
    return i => (s.red = cc(n.red, r.red, i),
    s.green = cc(n.green, r.green, i),
    s.blue = cc(n.blue, r.blue, i),
    s.alpha = be(n.alpha, r.alpha, i),
    $r.transform(s))
}
  , Od = new Set(["none", "hidden"]);
function kA(e, t) {
    return Od.has(e) ? n => n <= 0 ? e : t : n => n >= 1 ? t : e
}
function TA(e, t) {
    return n => be(e, t, n)
}
function Nh(e) {
    return typeof e == "number" ? TA : typeof e == "string" ? _h(e) ? jl : Re.test(e) ? ig : _A : Array.isArray(e) ? c1 : typeof e == "object" ? Re.test(e) ? ig : EA : jl
}
function c1(e, t) {
    const n = [...e]
      , r = n.length
      , s = e.map( (i, o) => Nh(i)(i, t[o]));
    return i => {
        for (let o = 0; o < r; o++)
            n[o] = s[o](i);
        return n
    }
}
function EA(e, t) {
    const n = {
        ...e,
        ...t
    }
      , r = {};
    for (const s in n)
        e[s] !== void 0 && t[s] !== void 0 && (r[s] = Nh(e[s])(e[s], t[s]));
    return s => {
        for (const i in r)
            n[i] = r[i](s);
        return n
    }
}
function PA(e, t) {
    const n = []
      , r = {
        color: 0,
        var: 0,
        number: 0
    };
    for (let s = 0; s < t.values.length; s++) {
        const i = t.types[s]
          , o = e.indexes[i][r[i]]
          , a = e.values[o] ?? 0;
        n[s] = a,
        r[i]++
    }
    return n
}
const _A = (e, t) => {
    const n = Qt.createTransformer(t)
      , r = ui(e)
      , s = ui(t);
    return r.indexes.var.length === s.indexes.var.length && r.indexes.color.length === s.indexes.color.length && r.indexes.number.length >= s.indexes.number.length ? Od.has(e) && !s.values.length || Od.has(t) && !r.values.length ? kA(e, t) : Yo(c1(PA(r, s), s.values), n) : (vu(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"),
    jl(e, t))
}
;
function d1(e, t, n) {
    return typeof e == "number" && typeof t == "number" && typeof n == "number" ? be(e, t, n) : Nh(e)(e, t)
}
const RA = e => {
    const t = ({timestamp: n}) => e(n);
    return {
        start: (n=!0) => he.update(t, n),
        stop: () => kr(t),
        now: () => ze.isProcessing ? ze.timestamp : et.now()
    }
}
  , f1 = (e, t, n=10) => {
    let r = "";
    const s = Math.max(Math.round(t / n), 2);
    for (let i = 0; i < s; i++)
        r += Math.round(e(i / (s - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${r.substring(0, r.length - 2)})`
}
  , Ml = 2e4;
function jh(e) {
    let t = 0;
    const n = 50;
    let r = e.next(t);
    for (; !r.done && t < Ml; )
        t += n,
        r = e.next(t);
    return t >= Ml ? 1 / 0 : t
}
function AA(e, t=100, n) {
    const r = n({
        ...e,
        keyframes: [0, t]
    })
      , s = Math.min(jh(r), Ml);
    return {
        type: "keyframes",
        ease: i => r.next(s * i).value / t,
        duration: Pt(s)
    }
}
const xe = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: .3,
    visualDuration: .3,
    restSpeed: {
        granular: .01,
        default: 2
    },
    restDelta: {
        granular: .005,
        default: .5
    },
    minDuration: .01,
    maxDuration: 10,
    minDamping: .05,
    maxDamping: 1
};
function Dd(e, t) {
    return e * Math.sqrt(1 - t * t)
}
const NA = 12;
function jA(e, t, n) {
    let r = n;
    for (let s = 1; s < NA; s++)
        r = r - e(r) / t(r);
    return r
}
const dc = .001;
function MA({duration: e=xe.duration, bounce: t=xe.bounce, velocity: n=xe.velocity, mass: r=xe.mass}) {
    let s, i;
    vu(e <= dt(xe.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
    let o = 1 - t;
    o = mn(xe.minDamping, xe.maxDamping, o),
    e = mn(xe.minDuration, xe.maxDuration, Pt(e)),
    o < 1 ? (s = u => {
        const c = u * o
          , d = c * e
          , f = c - n
          , h = Dd(u, o)
          , v = Math.exp(-d);
        return dc - f / h * v
    }
    ,
    i = u => {
        const d = u * o * e
          , f = d * n + n
          , h = Math.pow(o, 2) * Math.pow(u, 2) * e
          , v = Math.exp(-d)
          , g = Dd(Math.pow(u, 2), o);
        return (-s(u) + dc > 0 ? -1 : 1) * ((f - h) * v) / g
    }
    ) : (s = u => {
        const c = Math.exp(-u * e)
          , d = (u - n) * e + 1;
        return -dc + c * d
    }
    ,
    i = u => {
        const c = Math.exp(-u * e)
          , d = (n - u) * (e * e);
        return c * d
    }
    );
    const a = 5 / e
      , l = jA(s, i, a);
    if (e = dt(e),
    isNaN(l))
        return {
            stiffness: xe.stiffness,
            damping: xe.damping,
            duration: e
        };
    {
        const u = Math.pow(l, 2) * r;
        return {
            stiffness: u,
            damping: o * 2 * Math.sqrt(r * u),
            duration: e
        }
    }
}
const OA = ["duration", "bounce"]
  , DA = ["stiffness", "damping", "mass"];
function og(e, t) {
    return t.some(n => e[n] !== void 0)
}
function LA(e) {
    let t = {
        velocity: xe.velocity,
        stiffness: xe.stiffness,
        damping: xe.damping,
        mass: xe.mass,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!og(e, DA) && og(e, OA))
        if (t.velocity = 0,
        e.visualDuration) {
            const n = e.visualDuration
              , r = 2 * Math.PI / (n * 1.2)
              , s = r * r
              , i = 2 * mn(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(s);
            t = {
                ...t,
                mass: xe.mass,
                stiffness: s,
                damping: i
            }
        } else {
            const n = MA({
                ...e,
                velocity: 0
            });
            t = {
                ...t,
                ...n,
                mass: xe.mass
            },
            t.isResolvedFromDuration = !0
        }
    return t
}
function Ol(e=xe.visualDuration, t=xe.bounce) {
    const n = typeof e != "object" ? {
        visualDuration: e,
        keyframes: [0, 1],
        bounce: t
    } : e;
    let {restSpeed: r, restDelta: s} = n;
    const i = n.keyframes[0]
      , o = n.keyframes[n.keyframes.length - 1]
      , a = {
        done: !1,
        value: i
    }
      , {stiffness: l, damping: u, mass: c, duration: d, velocity: f, isResolvedFromDuration: h} = LA({
        ...n,
        velocity: -Pt(n.velocity || 0)
    })
      , v = f || 0
      , g = u / (2 * Math.sqrt(l * c))
      , w = o - i
      , m = Pt(Math.sqrt(l / c))
      , p = Math.abs(w) < 5;
    r || (r = p ? xe.restSpeed.granular : xe.restSpeed.default),
    s || (s = p ? xe.restDelta.granular : xe.restDelta.default);
    let y, S, C, k, T, E;
    if (g < 1)
        C = Dd(m, g),
        k = (v + g * m * w) / C,
        y = _ => {
            const V = Math.exp(-g * m * _);
            return o - V * (k * Math.sin(C * _) + w * Math.cos(C * _))
        }
        ,
        T = g * m * k + w * C,
        E = g * m * w - k * C,
        S = _ => Math.exp(-g * m * _) * (T * Math.sin(C * _) + E * Math.cos(C * _));
    else if (g === 1) {
        y = V => o - Math.exp(-m * V) * (w + (v + m * w) * V);
        const _ = v + m * w;
        S = V => Math.exp(-m * V) * (m * _ * V - v)
    } else {
        const _ = m * Math.sqrt(g * g - 1);
        y = D => {
            const Z = Math.exp(-g * m * D)
              , W = Math.min(_ * D, 300);
            return o - Z * ((v + g * m * w) * Math.sinh(W) + _ * w * Math.cosh(W)) / _
        }
        ;
        const V = (v + g * m * w) / _
          , L = g * m * V - w * _
          , G = g * m * w - V * _;
        S = D => {
            const Z = Math.exp(-g * m * D)
              , W = Math.min(_ * D, 300);
            return Z * (L * Math.sinh(W) + G * Math.cosh(W))
        }
    }
    const N = {
        calculatedDuration: h && d || null,
        velocity: _ => dt(S(_)),
        next: _ => {
            if (!h && g < 1) {
                const L = Math.exp(-g * m * _)
                  , G = Math.sin(C * _)
                  , D = Math.cos(C * _)
                  , Z = o - L * (k * G + w * D)
                  , W = dt(L * (T * G + E * D));
                return a.done = Math.abs(W) <= r && Math.abs(o - Z) <= s,
                a.value = a.done ? o : Z,
                a
            }
            const V = y(_);
            if (h)
                a.done = _ >= d;
            else {
                const L = dt(S(_));
                a.done = Math.abs(L) <= r && Math.abs(o - V) <= s
            }
            return a.value = a.done ? o : V,
            a
        }
        ,
        toString: () => {
            const _ = Math.min(jh(N), Ml)
              , V = f1(L => N.next(_ * L).value, _, 30);
            return _ + "ms " + V
        }
        ,
        toTransition: () => {}
    };
    return N
}
Ol.applyToOptions = e => {
    const t = AA(e, 100, Ol);
    return e.ease = t.ease,
    e.duration = dt(t.duration),
    e.type = "keyframes",
    e
}
;
const IA = 5;
function h1(e, t, n) {
    const r = Math.max(t - IA, 0);
    return Kw(n - e(r), t - r)
}
function Ld({keyframes: e, velocity: t=0, power: n=.8, timeConstant: r=325, bounceDamping: s=10, bounceStiffness: i=500, modifyTarget: o, min: a, max: l, restDelta: u=.5, restSpeed: c}) {
    const d = e[0]
      , f = {
        done: !1,
        value: d
    }
      , h = E => a !== void 0 && E < a || l !== void 0 && E > l
      , v = E => a === void 0 ? l : l === void 0 || Math.abs(a - E) < Math.abs(l - E) ? a : l;
    let g = n * t;
    const w = d + g
      , m = o === void 0 ? w : o(w);
    m !== w && (g = m - d);
    const p = E => -g * Math.exp(-E / r)
      , y = E => m + p(E)
      , S = E => {
        const N = p(E)
          , _ = y(E);
        f.done = Math.abs(N) <= u,
        f.value = f.done ? m : _
    }
    ;
    let C, k;
    const T = E => {
        h(f.value) && (C = E,
        k = Ol({
            keyframes: [f.value, v(f.value)],
            velocity: h1(y, E, f.value),
            damping: s,
            stiffness: i,
            restDelta: u,
            restSpeed: c
        }))
    }
    ;
    return T(0),
    {
        calculatedDuration: null,
        next: E => {
            let N = !1;
            return !k && C === void 0 && (N = !0,
            S(E),
            T(E)),
            C !== void 0 && E >= C ? k.next(E - C) : (!N && S(E),
            f)
        }
    }
}
function VA(e, t, n) {
    const r = []
      , s = n || Cr.mix || d1
      , i = e.length - 1;
    for (let o = 0; o < i; o++) {
        let a = s(e[o], e[o + 1]);
        if (t) {
            const l = Array.isArray(t) ? t[o] || Rt : t;
            a = Yo(l, a)
        }
        r.push(a)
    }
    return r
}
function FA(e, t, {clamp: n=!0, ease: r, mixer: s}={}) {
    const i = e.length;
    if (li(i === t.length, "Both input and output ranges must be the same length", "range-length"),
    i === 1)
        return () => t[0];
    if (i === 2 && t[0] === t[1])
        return () => t[1];
    const o = e[0] === e[1];
    e[0] > e[i - 1] && (e = [...e].reverse(),
    t = [...t].reverse());
    const a = VA(t, r, s)
      , l = a.length
      , u = c => {
        if (o && c < e[0])
            return t[0];
        let d = 0;
        if (l > 1)
            for (; d < e.length - 2 && !(c < e[d + 1]); d++)
                ;
        const f = jo(e[d], e[d + 1], c);
        return a[d](f)
    }
    ;
    return n ? c => u(mn(e[0], e[i - 1], c)) : u
}
function zA(e, t) {
    const n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
        const s = jo(0, t, r);
        e.push(be(n, 1, s))
    }
}
function $A(e) {
    const t = [0];
    return zA(t, e.length - 1),
    t
}
function BA(e, t) {
    return e.map(n => n * t)
}
function UA(e, t) {
    return e.map( () => t || t1).splice(0, e.length - 1)
}
function io({duration: e=300, keyframes: t, times: n, ease: r="easeInOut"}) {
    const s = qR(r) ? r.map(Jm) : Jm(r)
      , i = {
        done: !1,
        value: t[0]
    }
      , o = BA(n && n.length === t.length ? n : $A(t), e)
      , a = FA(o, t, {
        ease: Array.isArray(s) ? s : UA(t, s)
    });
    return {
        calculatedDuration: e,
        next: l => (i.value = a(l),
        i.done = l >= e,
        i)
    }
}
const WA = e => e !== null;
function Mh(e, {repeat: t, repeatType: n="loop"}, r, s=1) {
    const i = e.filter(WA)
      , a = s < 0 || t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
    return !a || r === void 0 ? i[a] : r
}
const HA = {
    decay: Ld,
    inertia: Ld,
    tween: io,
    keyframes: io,
    spring: Ol
};
function p1(e) {
    typeof e.type == "string" && (e.type = HA[e.type])
}
class Oh {
    constructor() {
        this.updateFinished()
    }
    get finished() {
        return this._finished
    }
    updateFinished() {
        this._finished = new Promise(t => {
            this.resolve = t
        }
        )
    }
    notifyFinished() {
        this.resolve()
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
}
const KA = e => e / 100;
class Dh extends Oh {
    constructor(t) {
        super(),
        this.state = "idle",
        this.startTime = null,
        this.isStopped = !1,
        this.currentTime = 0,
        this.holdTime = null,
        this.playbackSpeed = 1,
        this.stop = () => {
            var r, s;
            const {motionValue: n} = this.options;
            n && n.updatedAt !== et.now() && this.tick(et.now()),
            this.isStopped = !0,
            this.state !== "idle" && (this.teardown(),
            (s = (r = this.options).onStop) == null || s.call(r))
        }
        ,
        this.options = t,
        this.initAnimation(),
        this.play(),
        t.autoplay === !1 && this.pause()
    }
    initAnimation() {
        const {options: t} = this;
        p1(t);
        const {type: n=io, repeat: r=0, repeatDelay: s=0, repeatType: i, velocity: o=0} = t;
        let {keyframes: a} = t;
        const l = n || io;
        l !== io && typeof a[0] != "number" && (this.mixKeyframes = Yo(KA, d1(a[0], a[1])),
        a = [0, 100]);
        const u = l({
            ...t,
            keyframes: a
        });
        i === "mirror" && (this.mirroredGenerator = l({
            ...t,
            keyframes: [...a].reverse(),
            velocity: -o
        })),
        u.calculatedDuration === null && (u.calculatedDuration = jh(u));
        const {calculatedDuration: c} = u;
        this.calculatedDuration = c,
        this.resolvedDuration = c + s,
        this.totalDuration = this.resolvedDuration * (r + 1) - s,
        this.generator = u
    }
    updateTime(t) {
        const n = Math.round(t - this.startTime) * this.playbackSpeed;
        this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n
    }
    tick(t, n=!1) {
        const {generator: r, totalDuration: s, mixKeyframes: i, mirroredGenerator: o, resolvedDuration: a, calculatedDuration: l} = this;
        if (this.startTime === null)
            return r.next(0);
        const {delay: u=0, keyframes: c, repeat: d, repeatType: f, repeatDelay: h, type: v, onUpdate: g, finalKeyframe: w} = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - s / this.speed, this.startTime)),
        n ? this.currentTime = t : this.updateTime(t);
        const m = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1)
          , p = this.playbackSpeed >= 0 ? m < 0 : m > s;
        this.currentTime = Math.max(m, 0),
        this.state === "finished" && this.holdTime === null && (this.currentTime = s);
        let y = this.currentTime
          , S = r;
        if (d) {
            const E = Math.min(this.currentTime, s) / a;
            let N = Math.floor(E)
              , _ = E % 1;
            !_ && E >= 1 && (_ = 1),
            _ === 1 && N--,
            N = Math.min(N, d + 1),
            !!(N % 2) && (f === "reverse" ? (_ = 1 - _,
            h && (_ -= h / a)) : f === "mirror" && (S = o)),
            y = mn(0, 1, _) * a
        }
        const C = p ? {
            done: !1,
            value: c[0]
        } : S.next(y);
        i && !p && (C.value = i(C.value));
        let {done: k} = C;
        !p && l !== null && (k = this.playbackSpeed >= 0 ? this.currentTime >= s : this.currentTime <= 0);
        const T = this.holdTime === null && (this.state === "finished" || this.state === "running" && k);
        return T && v !== Ld && (C.value = Mh(c, this.options, w, this.speed)),
        g && g(C.value),
        T && this.finish(),
        C
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
    get duration() {
        return Pt(this.calculatedDuration)
    }
    get iterationDuration() {
        const {delay: t=0} = this.options || {};
        return this.duration + Pt(t)
    }
    get time() {
        return Pt(this.currentTime)
    }
    set time(t) {
        t = dt(t),
        this.currentTime = t,
        this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed),
        this.driver ? this.driver.start(!1) : (this.startTime = 0,
        this.state = "paused",
        this.holdTime = t,
        this.tick(t))
    }
    getGeneratorVelocity() {
        const t = this.currentTime;
        if (t <= 0)
            return this.options.velocity || 0;
        if (this.generator.velocity)
            return this.generator.velocity(t);
        const n = this.generator.next(t).value;
        return h1(r => this.generator.next(r).value, t, n)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(t) {
        const n = this.playbackSpeed !== t;
        n && this.driver && this.updateTime(et.now()),
        this.playbackSpeed = t,
        n && this.driver && (this.time = Pt(this.currentTime))
    }
    play() {
        var s, i;
        if (this.isStopped)
            return;
        const {driver: t=RA, startTime: n} = this.options;
        this.driver || (this.driver = t(o => this.tick(o))),
        (i = (s = this.options).onPlay) == null || i.call(s);
        const r = this.driver.now();
        this.state === "finished" ? (this.updateFinished(),
        this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = n ?? r),
        this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration),
        this.holdTime = null,
        this.state = "running",
        this.driver.start()
    }
    pause() {
        this.state = "paused",
        this.updateTime(et.now()),
        this.holdTime = this.currentTime
    }
    complete() {
        this.state !== "running" && this.play(),
        this.state = "finished",
        this.holdTime = null
    }
    finish() {
        var t, n;
        this.notifyFinished(),
        this.teardown(),
        this.state = "finished",
        (n = (t = this.options).onComplete) == null || n.call(t)
    }
    cancel() {
        var t, n;
        this.holdTime = null,
        this.startTime = 0,
        this.tick(0),
        this.teardown(),
        (n = (t = this.options).onCancel) == null || n.call(t)
    }
    teardown() {
        this.state = "idle",
        this.stopDriver(),
        this.startTime = this.holdTime = null
    }
    stopDriver() {
        this.driver && (this.driver.stop(),
        this.driver = void 0)
    }
    sample(t) {
        return this.startTime = 0,
        this.tick(t, !0)
    }
    attachTimeline(t) {
        var n;
        return this.options.allowFlatten && (this.options.type = "keyframes",
        this.options.ease = "linear",
        this.initAnimation()),
        (n = this.driver) == null || n.stop(),
        t.observe(this)
    }
}
function GA(e) {
    for (let t = 1; t < e.length; t++)
        e[t] ?? (e[t] = e[t - 1])
}
const Br = e => e * 180 / Math.PI
  , Id = e => {
    const t = Br(Math.atan2(e[1], e[0]));
    return Vd(t)
}
  , ZA = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: e => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
    rotate: Id,
    rotateZ: Id,
    skewX: e => Br(Math.atan(e[1])),
    skewY: e => Br(Math.atan(e[2])),
    skew: e => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}
  , Vd = e => (e = e % 360,
e < 0 && (e += 360),
e)
  , ag = Id
  , lg = e => Math.sqrt(e[0] * e[0] + e[1] * e[1])
  , ug = e => Math.sqrt(e[4] * e[4] + e[5] * e[5])
  , QA = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: lg,
    scaleY: ug,
    scale: e => (lg(e) + ug(e)) / 2,
    rotateX: e => Vd(Br(Math.atan2(e[6], e[5]))),
    rotateY: e => Vd(Br(Math.atan2(-e[2], e[0]))),
    rotateZ: ag,
    rotate: ag,
    skewX: e => Br(Math.atan(e[4])),
    skewY: e => Br(Math.atan(e[1])),
    skew: e => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function Fd(e) {
    return e.includes("scale") ? 1 : 0
}
function zd(e, t) {
    if (!e || e === "none")
        return Fd(t);
    const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
    let r, s;
    if (n)
        r = QA,
        s = n;
    else {
        const a = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        r = ZA,
        s = a
    }
    if (!s)
        return Fd(t);
    const i = r[t]
      , o = s[1].split(",").map(XA);
    return typeof i == "function" ? i(o) : o[i]
}
const YA = (e, t) => {
    const {transform: n="none"} = getComputedStyle(e);
    return zd(n, t)
}
;
function XA(e) {
    return parseFloat(e.trim())
}
const Ti = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"]
  , Ei = new Set(Ti)
  , cg = e => e === ki || e === $
  , qA = new Set(["x", "y", "z"])
  , JA = Ti.filter(e => !qA.has(e));
function eN(e) {
    const t = [];
    return JA.forEach(n => {
        const r = e.getValue(n);
        r !== void 0 && (t.push([n, r.get()]),
        r.set(n.startsWith("scale") ? 1 : 0))
    }
    ),
    t
}
const ir = {
    width: ({x: e}, {paddingLeft: t="0", paddingRight: n="0", boxSizing: r}) => {
        const s = e.max - e.min;
        return r === "border-box" ? s : s - parseFloat(t) - parseFloat(n)
    }
    ,
    height: ({y: e}, {paddingTop: t="0", paddingBottom: n="0", boxSizing: r}) => {
        const s = e.max - e.min;
        return r === "border-box" ? s : s - parseFloat(t) - parseFloat(n)
    }
    ,
    top: (e, {top: t}) => parseFloat(t),
    left: (e, {left: t}) => parseFloat(t),
    bottom: ({y: e}, {top: t}) => parseFloat(t) + (e.max - e.min),
    right: ({x: e}, {left: t}) => parseFloat(t) + (e.max - e.min),
    x: (e, {transform: t}) => zd(t, "x"),
    y: (e, {transform: t}) => zd(t, "y")
};
ir.translateX = ir.x;
ir.translateY = ir.y;
const Xr = new Set;
let $d = !1
  , Bd = !1
  , Ud = !1;
function m1() {
    if (Bd) {
        const e = Array.from(Xr).filter(r => r.needsMeasurement)
          , t = new Set(e.map(r => r.element))
          , n = new Map;
        t.forEach(r => {
            const s = eN(r);
            s.length && (n.set(r, s),
            r.render())
        }
        ),
        e.forEach(r => r.measureInitialState()),
        t.forEach(r => {
            r.render();
            const s = n.get(r);
            s && s.forEach( ([i,o]) => {
                var a;
                (a = r.getValue(i)) == null || a.set(o)
            }
            )
        }
        ),
        e.forEach(r => r.measureEndState()),
        e.forEach(r => {
            r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY)
        }
        )
    }
    Bd = !1,
    $d = !1,
    Xr.forEach(e => e.complete(Ud)),
    Xr.clear()
}
function g1() {
    Xr.forEach(e => {
        e.readKeyframes(),
        e.needsMeasurement && (Bd = !0)
    }
    )
}
function tN() {
    Ud = !0,
    g1(),
    m1(),
    Ud = !1
}
class Lh {
    constructor(t, n, r, s, i, o=!1) {
        this.state = "pending",
        this.isAsync = !1,
        this.needsMeasurement = !1,
        this.unresolvedKeyframes = [...t],
        this.onComplete = n,
        this.name = r,
        this.motionValue = s,
        this.element = i,
        this.isAsync = o
    }
    scheduleResolve() {
        this.state = "scheduled",
        this.isAsync ? (Xr.add(this),
        $d || ($d = !0,
        he.read(g1),
        he.resolveKeyframes(m1))) : (this.readKeyframes(),
        this.complete())
    }
    readKeyframes() {
        const {unresolvedKeyframes: t, name: n, element: r, motionValue: s} = this;
        if (t[0] === null) {
            const i = s == null ? void 0 : s.get()
              , o = t[t.length - 1];
            if (i !== void 0)
                t[0] = i;
            else if (r && n) {
                const a = r.readValue(n, o);
                a != null && (t[0] = a)
            }
            t[0] === void 0 && (t[0] = o),
            s && i === void 0 && s.set(t[0])
        }
        GA(t)
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(t=!1) {
        this.state = "complete",
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
        Xr.delete(this)
    }
    cancel() {
        this.state === "scheduled" && (Xr.delete(this),
        this.state = "pending")
    }
    resume() {
        this.state === "pending" && this.scheduleResolve()
    }
}
const nN = e => e.startsWith("--");
function y1(e, t, n) {
    nN(t) ? e.style.setProperty(t, n) : e.style[t] = n
}
const rN = {};
function v1(e, t) {
    const n = Hw(e);
    return () => rN[t] ?? n()
}
const sN = v1( () => window.ScrollTimeline !== void 0, "scrollTimeline")
  , x1 = v1( () => {
    try {
        document.createElement("div").animate({
            opacity: 0
        }, {
            easing: "linear(0, 1)"
        })
    } catch {
        return !1
    }
    return !0
}
, "linearEasing")
  , Ki = ([e,t,n,r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`
  , dg = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: Ki([0, .65, .55, 1]),
    circOut: Ki([.55, 0, 1, .45]),
    backIn: Ki([.31, .01, .66, -.59]),
    backOut: Ki([.33, 1.53, .69, .99])
};
function w1(e, t) {
    if (e)
        return typeof e == "function" ? x1() ? f1(e, t) : "ease-out" : n1(e) ? Ki(e) : Array.isArray(e) ? e.map(n => w1(n, t) || dg.easeOut) : dg[e]
}
function iN(e, t, n, {delay: r=0, duration: s=300, repeat: i=0, repeatType: o="loop", ease: a="easeOut", times: l}={}, u=void 0) {
    const c = {
        [t]: n
    };
    l && (c.offset = l);
    const d = w1(a, s);
    Array.isArray(d) && (c.easing = d);
    const f = {
        delay: r,
        duration: s,
        easing: Array.isArray(d) ? "linear" : d,
        fill: "both",
        iterations: i + 1,
        direction: o === "reverse" ? "alternate" : "normal"
    };
    return u && (f.pseudoElement = u),
    e.animate(c, f)
}
function b1(e) {
    return typeof e == "function" && "applyToOptions"in e
}
function oN({type: e, ...t}) {
    return b1(e) && x1() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300),
    t.ease ?? (t.ease = "easeOut"),
    t)
}
class S1 extends Oh {
    constructor(t) {
        if (super(),
        this.finishedTime = null,
        this.isStopped = !1,
        this.manualStartTime = null,
        !t)
            return;
        const {element: n, name: r, keyframes: s, pseudoElement: i, allowFlatten: o=!1, finalKeyframe: a, onComplete: l} = t;
        this.isPseudoElement = !!i,
        this.allowFlatten = o,
        this.options = t,
        li(typeof t.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
        const u = oN(t);
        this.animation = iN(n, r, s, u, i),
        u.autoplay === !1 && this.animation.pause(),
        this.animation.onfinish = () => {
            if (this.finishedTime = this.time,
            !i) {
                const c = Mh(s, this.options, a, this.speed);
                this.updateMotionValue && this.updateMotionValue(c),
                y1(n, r, c),
                this.animation.cancel()
            }
            l == null || l(),
            this.notifyFinished()
        }
    }
    play() {
        this.isStopped || (this.manualStartTime = null,
        this.animation.play(),
        this.state === "finished" && this.updateFinished())
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        var t, n;
        (n = (t = this.animation).finish) == null || n.call(t)
    }
    cancel() {
        try {
            this.animation.cancel()
        } catch {}
    }
    stop() {
        if (this.isStopped)
            return;
        this.isStopped = !0;
        const {state: t} = this;
        t === "idle" || t === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
        this.isPseudoElement || this.cancel())
    }
    commitStyles() {
        var n, r, s;
        const t = (n = this.options) == null ? void 0 : n.element;
        !this.isPseudoElement && (t != null && t.isConnected) && ((s = (r = this.animation).commitStyles) == null || s.call(r))
    }
    get duration() {
        var n, r;
        const t = ((r = (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) == null ? void 0 : r.call(n).duration) || 0;
        return Pt(Number(t))
    }
    get iterationDuration() {
        const {delay: t=0} = this.options || {};
        return this.duration + Pt(t)
    }
    get time() {
        return Pt(Number(this.animation.currentTime) || 0)
    }
    set time(t) {
        const n = this.finishedTime !== null;
        this.manualStartTime = null,
        this.finishedTime = null,
        this.animation.currentTime = dt(t),
        n && this.animation.pause()
    }
    get speed() {
        return this.animation.playbackRate
    }
    set speed(t) {
        t < 0 && (this.finishedTime = null),
        this.animation.playbackRate = t
    }
    get state() {
        return this.finishedTime !== null ? "finished" : this.animation.playState
    }
    get startTime() {
        return this.manualStartTime ?? Number(this.animation.startTime)
    }
    set startTime(t) {
        this.manualStartTime = this.animation.startTime = t
    }
    attachTimeline({timeline: t, rangeStart: n, rangeEnd: r, observe: s}) {
        var i;
        return this.allowFlatten && ((i = this.animation.effect) == null || i.updateTiming({
            easing: "linear"
        })),
        this.animation.onfinish = null,
        t && sN() ? (this.animation.timeline = t,
        n && (this.animation.rangeStart = n),
        r && (this.animation.rangeEnd = r),
        Rt) : s(this)
    }
}
const C1 = {
    anticipate: qw,
    backInOut: Xw,
    circInOut: e1
};
function aN(e) {
    return e in C1
}
function lN(e) {
    typeof e.ease == "string" && aN(e.ease) && (e.ease = C1[e.ease])
}
const fc = 10;
class uN extends S1 {
    constructor(t) {
        lN(t),
        p1(t),
        super(t),
        t.startTime !== void 0 && t.autoplay !== !1 && (this.startTime = t.startTime),
        this.options = t
    }
    updateMotionValue(t) {
        const {motionValue: n, onUpdate: r, onComplete: s, element: i, ...o} = this.options;
        if (!n)
            return;
        if (t !== void 0) {
            n.set(t);
            return
        }
        const a = new Dh({
            ...o,
            autoplay: !1
        })
          , l = Math.max(fc, et.now() - this.startTime)
          , u = mn(0, fc, l - fc)
          , c = a.sample(l).value
          , {name: d} = this.options;
        i && d && y1(i, d, c),
        n.setWithVelocity(a.sample(Math.max(0, l - u)).value, c, u),
        a.stop()
    }
}
const fg = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (Qt.test(e) || e === "0") && !e.startsWith("url("));
function cN(e) {
    const t = e[0];
    if (e.length === 1)
        return !0;
    for (let n = 0; n < e.length; n++)
        if (e[n] !== t)
            return !0
}
function dN(e, t, n, r) {
    const s = e[0];
    if (s === null)
        return !1;
    if (t === "display" || t === "visibility")
        return !0;
    const i = e[e.length - 1]
      , o = fg(s, t)
      , a = fg(i, t);
    return vu(o === a, `You are trying to animate ${t} from "${s}" to "${i}". "${o ? i : s}" is not an animatable value.`, "value-not-animatable"),
    !o || !a ? !1 : cN(e) || (n === "spring" || b1(n)) && r
}
function Wd(e) {
    e.duration = 0,
    e.type = "keyframes"
}
const fN = new Set(["opacity", "clipPath", "filter", "transform"])
  , hN = Hw( () => Object.hasOwnProperty.call(Element.prototype, "animate"));
function pN(e) {
    var c;
    const {motionValue: t, name: n, repeatDelay: r, repeatType: s, damping: i, type: o} = e;
    if (!(((c = t == null ? void 0 : t.owner) == null ? void 0 : c.current)instanceof HTMLElement))
        return !1;
    const {onUpdate: l, transformTemplate: u} = t.owner.getProps();
    return hN() && n && fN.has(n) && (n !== "transform" || !u) && !l && !r && s !== "mirror" && i !== 0 && o !== "inertia"
}
const mN = 40;
class gN extends Oh {
    constructor({autoplay: t=!0, delay: n=0, type: r="keyframes", repeat: s=0, repeatDelay: i=0, repeatType: o="loop", keyframes: a, name: l, motionValue: u, element: c, ...d}) {
        var v;
        super(),
        this.stop = () => {
            var g, w;
            this._animation && (this._animation.stop(),
            (g = this.stopTimeline) == null || g.call(this)),
            (w = this.keyframeResolver) == null || w.cancel()
        }
        ,
        this.createdAt = et.now();
        const f = {
            autoplay: t,
            delay: n,
            type: r,
            repeat: s,
            repeatDelay: i,
            repeatType: o,
            name: l,
            motionValue: u,
            element: c,
            ...d
        }
          , h = (c == null ? void 0 : c.KeyframeResolver) || Lh;
        this.keyframeResolver = new h(a, (g, w, m) => this.onKeyframesResolved(g, w, f, !m),l,u,c),
        (v = this.keyframeResolver) == null || v.scheduleResolve()
    }
    onKeyframesResolved(t, n, r, s) {
        var m, p;
        this.keyframeResolver = void 0;
        const {name: i, type: o, velocity: a, delay: l, isHandoff: u, onUpdate: c} = r;
        this.resolvedAt = et.now();
        let d = !0;
        dN(t, i, o, a) || (d = !1,
        (Cr.instantAnimations || !l) && (c == null || c(Mh(t, r, n))),
        t[0] = t[t.length - 1],
        Wd(r),
        r.repeat = 0);
        const h = {
            startTime: s ? this.resolvedAt ? this.resolvedAt - this.createdAt > mN ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
            finalKeyframe: n,
            ...r,
            keyframes: t
        }
          , v = d && !u && pN(h)
          , g = (p = (m = h.motionValue) == null ? void 0 : m.owner) == null ? void 0 : p.current
          , w = v ? new uN({
            ...h,
            element: g
        }) : new Dh(h);
        w.finished.then( () => {
            this.notifyFinished()
        }
        ).catch(Rt),
        this.pendingTimeline && (this.stopTimeline = w.attachTimeline(this.pendingTimeline),
        this.pendingTimeline = void 0),
        this._animation = w
    }
    get finished() {
        return this._animation ? this.animation.finished : this._finished
    }
    then(t, n) {
        return this.finished.finally(t).then( () => {}
        )
    }
    get animation() {
        var t;
        return this._animation || ((t = this.keyframeResolver) == null || t.resume(),
        tN()),
        this._animation
    }
    get duration() {
        return this.animation.duration
    }
    get iterationDuration() {
        return this.animation.iterationDuration
    }
    get time() {
        return this.animation.time
    }
    set time(t) {
        this.animation.time = t
    }
    get speed() {
        return this.animation.speed
    }
    get state() {
        return this.animation.state
    }
    set speed(t) {
        this.animation.speed = t
    }
    get startTime() {
        return this.animation.startTime
    }
    attachTimeline(t) {
        return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t,
        () => this.stop()
    }
    play() {
        this.animation.play()
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.complete()
    }
    cancel() {
        var t;
        this._animation && this.animation.cancel(),
        (t = this.keyframeResolver) == null || t.cancel()
    }
}
function k1(e, t, n, r=0, s=1) {
    const i = Array.from(e).sort( (u, c) => u.sortNodePosition(c)).indexOf(t)
      , o = e.size
      , a = (o - 1) * r;
    return typeof n == "function" ? n(i, o) : s === 1 ? i * r : a - i * r
}
const yN = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function vN(e) {
    const t = yN.exec(e);
    if (!t)
        return [, ];
    const [,n,r,s] = t;
    return [`--${n ?? r}`, s]
}
const xN = 4;
function T1(e, t, n=1) {
    li(n <= xN, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
    const [r,s] = vN(e);
    if (!r)
        return;
    const i = window.getComputedStyle(t).getPropertyValue(r);
    if (i) {
        const o = i.trim();
        return Bw(o) ? parseFloat(o) : o
    }
    return _h(s) ? T1(s, t, n + 1) : s
}
const wN = {
    type: "spring",
    stiffness: 500,
    damping: 25,
    restSpeed: 10
}
  , bN = e => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10
})
  , SN = {
    type: "keyframes",
    duration: .8
}
  , CN = {
    type: "keyframes",
    ease: [.25, .1, .35, 1],
    duration: .3
}
  , kN = (e, {keyframes: t}) => t.length > 2 ? SN : Ei.has(e) ? e.startsWith("scale") ? bN(t[1]) : wN : CN
  , TN = e => e !== null;
function EN(e, {repeat: t, repeatType: n="loop"}, r) {
    const s = e.filter(TN)
      , i = t && n !== "loop" && t % 2 === 1 ? 0 : s.length - 1;
    return !i || r === void 0 ? s[i] : r
}
function E1(e, t) {
    if (e != null && e.inherit && t) {
        const {inherit: n, ...r} = e;
        return {
            ...t,
            ...r
        }
    }
    return e
}
function Ih(e, t) {
    const n = (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
    return n !== e ? E1(n, e) : n
}
function PN({when: e, delay: t, delayChildren: n, staggerChildren: r, staggerDirection: s, repeat: i, repeatType: o, repeatDelay: a, from: l, elapsed: u, ...c}) {
    return !!Object.keys(c).length
}
const Vh = (e, t, n, r={}, s, i) => o => {
    const a = Ih(r, e) || {}
      , l = a.delay || r.delay || 0;
    let {elapsed: u=0} = r;
    u = u - dt(l);
    const c = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: "easeOut",
        velocity: t.getVelocity(),
        ...a,
        delay: -u,
        onUpdate: f => {
            t.set(f),
            a.onUpdate && a.onUpdate(f)
        }
        ,
        onComplete: () => {
            o(),
            a.onComplete && a.onComplete()
        }
        ,
        name: e,
        motionValue: t,
        element: i ? void 0 : s
    };
    PN(a) || Object.assign(c, kN(e, c)),
    c.duration && (c.duration = dt(c.duration)),
    c.repeatDelay && (c.repeatDelay = dt(c.repeatDelay)),
    c.from !== void 0 && (c.keyframes[0] = c.from);
    let d = !1;
    if ((c.type === !1 || c.duration === 0 && !c.repeatDelay) && (Wd(c),
    c.delay === 0 && (d = !0)),
    (Cr.instantAnimations || Cr.skipAnimations || s != null && s.shouldSkipAnimations) && (d = !0,
    Wd(c),
    c.delay = 0),
    c.allowFlatten = !a.type && !a.ease,
    d && !i && t.get() !== void 0) {
        const f = EN(c.keyframes, a);
        if (f !== void 0) {
            he.update( () => {
                c.onUpdate(f),
                c.onComplete()
            }
            );
            return
        }
    }
    return a.isSync ? new Dh(c) : new gN(c)
}
;
function hg(e) {
    const t = [{}, {}];
    return e == null || e.values.forEach( (n, r) => {
        t[0][r] = n.get(),
        t[1][r] = n.getVelocity()
    }
    ),
    t
}
function Fh(e, t, n, r) {
    if (typeof t == "function") {
        const [s,i] = hg(r);
        t = t(n !== void 0 ? n : e.custom, s, i)
    }
    if (typeof t == "string" && (t = e.variants && e.variants[t]),
    typeof t == "function") {
        const [s,i] = hg(r);
        t = t(n !== void 0 ? n : e.custom, s, i)
    }
    return t
}
function qr(e, t, n) {
    const r = e.getProps();
    return Fh(r, t, n !== void 0 ? n : r.custom, e)
}
const P1 = new Set(["width", "height", "top", "left", "right", "bottom", ...Ti])
  , pg = 30
  , _N = e => !isNaN(parseFloat(e));
class RN {
    constructor(t, n={}) {
        this.canTrackVelocity = null,
        this.events = {},
        this.updateAndNotify = r => {
            var i;
            const s = et.now();
            if (this.updatedAt !== s && this.setPrevFrameValue(),
            this.prev = this.current,
            this.setCurrent(r),
            this.current !== this.prev && ((i = this.events.change) == null || i.notify(this.current),
            this.dependents))
                for (const o of this.dependents)
                    o.dirty()
        }
        ,
        this.hasAnimated = !1,
        this.setCurrent(t),
        this.owner = n.owner
    }
    setCurrent(t) {
        this.current = t,
        this.updatedAt = et.now(),
        this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = _N(this.current))
    }
    setPrevFrameValue(t=this.current) {
        this.prevFrameValue = t,
        this.prevUpdatedAt = this.updatedAt
    }
    onChange(t) {
        return this.on("change", t)
    }
    on(t, n) {
        this.events[t] || (this.events[t] = new Th);
        const r = this.events[t].add(n);
        return t === "change" ? () => {
            r(),
            he.read( () => {
                this.events.change.getSize() || this.stop()
            }
            )
        }
        : r
    }
    clearListeners() {
        for (const t in this.events)
            this.events[t].clear()
    }
    attach(t, n) {
        this.passiveEffect = t,
        this.stopPassiveEffect = n
    }
    set(t) {
        this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t)
    }
    setWithVelocity(t, n, r) {
        this.set(n),
        this.prev = void 0,
        this.prevFrameValue = t,
        this.prevUpdatedAt = this.updatedAt - r
    }
    jump(t, n=!0) {
        this.updateAndNotify(t),
        this.prev = t,
        this.prevUpdatedAt = this.prevFrameValue = void 0,
        n && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
    dirty() {
        var t;
        (t = this.events.change) == null || t.notify(this.current)
    }
    addDependent(t) {
        this.dependents || (this.dependents = new Set),
        this.dependents.add(t)
    }
    removeDependent(t) {
        this.dependents && this.dependents.delete(t)
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        const t = et.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > pg)
            return 0;
        const n = Math.min(this.updatedAt - this.prevUpdatedAt, pg);
        return Kw(parseFloat(this.current) - parseFloat(this.prevFrameValue), n)
    }
    start(t) {
        return this.stop(),
        new Promise(n => {
            this.hasAnimated = !0,
            this.animation = t(n),
            this.events.animationStart && this.events.animationStart.notify()
        }
        ).then( () => {
            this.events.animationComplete && this.events.animationComplete.notify(),
            this.clearAnimation()
        }
        )
    }
    stop() {
        this.animation && (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        var t, n;
        (t = this.dependents) == null || t.clear(),
        (n = this.events.destroy) == null || n.notify(),
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
}
function ci(e, t) {
    return new RN(e,t)
}
const Hd = e => Array.isArray(e);
function AN(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, ci(n))
}
function NN(e) {
    return Hd(e) ? e[e.length - 1] || 0 : e
}
function jN(e, t) {
    const n = qr(e, t);
    let {transitionEnd: r={}, transition: s={}, ...i} = n || {};
    i = {
        ...i,
        ...r
    };
    for (const o in i) {
        const a = NN(i[o]);
        AN(e, o, a)
    }
}
const $e = e => !!(e && e.getVelocity);
function MN(e) {
    return !!($e(e) && e.add)
}
function Kd(e, t) {
    const n = e.getValue("willChange");
    if (MN(n))
        return n.add(t);
    if (!n && Cr.WillChange) {
        const r = new Cr.WillChange("auto");
        e.addValue("willChange", r),
        r.add(t)
    }
}
function zh(e) {
    return e.replace(/([A-Z])/g, t => `-${t.toLowerCase()}`)
}
const ON = "framerAppearId"
  , _1 = "data-" + zh(ON);
function R1(e) {
    return e.props[_1]
}
function DN({protectedKeys: e, needsAnimating: t}, n) {
    const r = e.hasOwnProperty(n) && t[n] !== !0;
    return t[n] = !1,
    r
}
function A1(e, t, {delay: n=0, transitionOverride: r, type: s}={}) {
    let {transition: i, transitionEnd: o, ...a} = t;
    const l = e.getDefaultTransition();
    i = i ? E1(i, l) : l;
    const u = i == null ? void 0 : i.reduceMotion;
    r && (i = r);
    const c = []
      , d = s && e.animationState && e.animationState.getState()[s];
    for (const f in a) {
        const h = e.getValue(f, e.latestValues[f] ?? null)
          , v = a[f];
        if (v === void 0 || d && DN(d, f))
            continue;
        const g = {
            delay: n,
            ...Ih(i || {}, f)
        }
          , w = h.get();
        if (w !== void 0 && !h.isAnimating && !Array.isArray(v) && v === w && !g.velocity)
            continue;
        let m = !1;
        if (window.MotionHandoffAnimation) {
            const S = R1(e);
            if (S) {
                const C = window.MotionHandoffAnimation(S, f, he);
                C !== null && (g.startTime = C,
                m = !0)
            }
        }
        Kd(e, f);
        const p = u ?? e.shouldReduceMotion;
        h.start(Vh(f, h, v, p && P1.has(f) ? {
            type: !1
        } : g, e, m));
        const y = h.animation;
        y && c.push(y)
    }
    if (o) {
        const f = () => he.update( () => {
            o && jN(e, o)
        }
        );
        c.length ? Promise.all(c).then(f) : f()
    }
    return c
}
function Gd(e, t, n={}) {
    var l;
    const r = qr(e, t, n.type === "exit" ? (l = e.presenceContext) == null ? void 0 : l.custom : void 0);
    let {transition: s=e.getDefaultTransition() || {}} = r || {};
    n.transitionOverride && (s = n.transitionOverride);
    const i = r ? () => Promise.all(A1(e, r, n)) : () => Promise.resolve()
      , o = e.variantChildren && e.variantChildren.size ? (u=0) => {
        const {delayChildren: c=0, staggerChildren: d, staggerDirection: f} = s;
        return LN(e, t, u, c, d, f, n)
    }
    : () => Promise.resolve()
      , {when: a} = s;
    if (a) {
        const [u,c] = a === "beforeChildren" ? [i, o] : [o, i];
        return u().then( () => c())
    } else
        return Promise.all([i(), o(n.delay)])
}
function LN(e, t, n=0, r=0, s=0, i=1, o) {
    const a = [];
    for (const l of e.variantChildren)
        l.notify("AnimationStart", t),
        a.push(Gd(l, t, {
            ...o,
            delay: n + (typeof r == "function" ? 0 : r) + k1(e.variantChildren, l, r, s, i)
        }).then( () => l.notify("AnimationComplete", t)));
    return Promise.all(a)
}
function IN(e, t, n={}) {
    e.notify("AnimationStart", t);
    let r;
    if (Array.isArray(t)) {
        const s = t.map(i => Gd(e, i, n));
        r = Promise.all(s)
    } else if (typeof t == "string")
        r = Gd(e, t, n);
    else {
        const s = typeof t == "function" ? qr(e, t, n.custom) : t;
        r = Promise.all(A1(e, s, n))
    }
    return r.then( () => {
        e.notify("AnimationComplete", t)
    }
    )
}
const VN = {
    test: e => e === "auto",
    parse: e => e
}
  , N1 = e => t => t.test(e)
  , j1 = [ki, $, fn, Wn, cA, uA, VN]
  , mg = e => j1.find(N1(e));
function FN(e) {
    return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || Ww(e) : !0
}
const zN = new Set(["brightness", "contrast", "saturate", "opacity"]);
function $N(e) {
    const [t,n] = e.slice(0, -1).split("(");
    if (t === "drop-shadow")
        return e;
    const [r] = n.match(Rh) || [];
    if (!r)
        return e;
    const s = n.replace(r, "");
    let i = zN.has(t) ? 1 : 0;
    return r !== n && (i *= 100),
    t + "(" + i + s + ")"
}
const BN = /\b([a-z-]*)\(.*?\)/gu
  , Zd = {
    ...Qt,
    getAnimatableNone: e => {
        const t = e.match(BN);
        return t ? t.map($N).join(" ") : e
    }
}
  , Qd = {
    ...Qt,
    getAnimatableNone: e => {
        const t = Qt.parse(e);
        return Qt.createTransformer(e)(t.map(r => typeof r == "number" ? 0 : typeof r == "object" ? {
            ...r,
            alpha: 1
        } : r))
    }
}
  , gg = {
    ...ki,
    transform: Math.round
}
  , UN = {
    rotate: Wn,
    rotateX: Wn,
    rotateY: Wn,
    rotateZ: Wn,
    scale: Pa,
    scaleX: Pa,
    scaleY: Pa,
    scaleZ: Pa,
    skew: Wn,
    skewX: Wn,
    skewY: Wn,
    distance: $,
    translateX: $,
    translateY: $,
    translateZ: $,
    x: $,
    y: $,
    z: $,
    perspective: $,
    transformPerspective: $,
    opacity: Mo,
    originX: ng,
    originY: ng,
    originZ: $
}
  , $h = {
    borderWidth: $,
    borderTopWidth: $,
    borderRightWidth: $,
    borderBottomWidth: $,
    borderLeftWidth: $,
    borderRadius: $,
    borderTopLeftRadius: $,
    borderTopRightRadius: $,
    borderBottomRightRadius: $,
    borderBottomLeftRadius: $,
    width: $,
    maxWidth: $,
    height: $,
    maxHeight: $,
    top: $,
    right: $,
    bottom: $,
    left: $,
    inset: $,
    insetBlock: $,
    insetBlockStart: $,
    insetBlockEnd: $,
    insetInline: $,
    insetInlineStart: $,
    insetInlineEnd: $,
    padding: $,
    paddingTop: $,
    paddingRight: $,
    paddingBottom: $,
    paddingLeft: $,
    paddingBlock: $,
    paddingBlockStart: $,
    paddingBlockEnd: $,
    paddingInline: $,
    paddingInlineStart: $,
    paddingInlineEnd: $,
    margin: $,
    marginTop: $,
    marginRight: $,
    marginBottom: $,
    marginLeft: $,
    marginBlock: $,
    marginBlockStart: $,
    marginBlockEnd: $,
    marginInline: $,
    marginInlineStart: $,
    marginInlineEnd: $,
    fontSize: $,
    backgroundPositionX: $,
    backgroundPositionY: $,
    ...UN,
    zIndex: gg,
    fillOpacity: Mo,
    strokeOpacity: Mo,
    numOctaves: gg
}
  , WN = {
    ...$h,
    color: Re,
    backgroundColor: Re,
    outlineColor: Re,
    fill: Re,
    stroke: Re,
    borderColor: Re,
    borderTopColor: Re,
    borderRightColor: Re,
    borderBottomColor: Re,
    borderLeftColor: Re,
    filter: Zd,
    WebkitFilter: Zd,
    mask: Qd,
    WebkitMask: Qd
}
  , M1 = e => WN[e]
  , HN = new Set([Zd, Qd]);
function O1(e, t) {
    let n = M1(e);
    return HN.has(n) || (n = Qt),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
}
const KN = new Set(["auto", "none", "0"]);
function GN(e, t, n) {
    let r = 0, s;
    for (; r < e.length && !s; ) {
        const i = e[r];
        typeof i == "string" && !KN.has(i) && ui(i).values.length && (s = e[r]),
        r++
    }
    if (s && n)
        for (const i of t)
            e[i] = O1(n, s)
}
class ZN extends Lh {
    constructor(t, n, r, s, i) {
        super(t, n, r, s, i, !0)
    }
    readKeyframes() {
        const {unresolvedKeyframes: t, element: n, name: r} = this;
        if (!n || !n.current)
            return;
        super.readKeyframes();
        for (let c = 0; c < t.length; c++) {
            let d = t[c];
            if (typeof d == "string" && (d = d.trim(),
            _h(d))) {
                const f = T1(d, n.current);
                f !== void 0 && (t[c] = f),
                c === t.length - 1 && (this.finalKeyframe = d)
            }
        }
        if (this.resolveNoneKeyframes(),
        !P1.has(r) || t.length !== 2)
            return;
        const [s,i] = t
          , o = mg(s)
          , a = mg(i)
          , l = tg(s)
          , u = tg(i);
        if (l !== u && ir[r]) {
            this.needsMeasurement = !0;
            return
        }
        if (o !== a)
            if (cg(o) && cg(a))
                for (let c = 0; c < t.length; c++) {
                    const d = t[c];
                    typeof d == "string" && (t[c] = parseFloat(d))
                }
            else
                ir[r] && (this.needsMeasurement = !0)
    }
    resolveNoneKeyframes() {
        const {unresolvedKeyframes: t, name: n} = this
          , r = [];
        for (let s = 0; s < t.length; s++)
            (t[s] === null || FN(t[s])) && r.push(s);
        r.length && GN(t, r, n)
    }
    measureInitialState() {
        const {element: t, unresolvedKeyframes: n, name: r} = this;
        if (!t || !t.current)
            return;
        r === "height" && (this.suspendedScrollY = window.pageYOffset),
        this.measuredOrigin = ir[r](t.measureViewportBox(), window.getComputedStyle(t.current)),
        n[0] = this.measuredOrigin;
        const s = n[n.length - 1];
        s !== void 0 && t.getValue(r, s).jump(s, !1)
    }
    measureEndState() {
        var a;
        const {element: t, name: n, unresolvedKeyframes: r} = this;
        if (!t || !t.current)
            return;
        const s = t.getValue(n);
        s && s.jump(this.measuredOrigin, !1);
        const i = r.length - 1
          , o = r[i];
        r[i] = ir[n](t.measureViewportBox(), window.getComputedStyle(t.current)),
        o !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = o),
        (a = this.removedTransforms) != null && a.length && this.removedTransforms.forEach( ([l,u]) => {
            t.getValue(l).set(u)
        }
        ),
        this.resolveNoneKeyframes()
    }
}
const QN = new Set(["opacity", "clipPath", "filter", "transform"]);
function D1(e, t, n) {
    if (e == null)
        return [];
    if (e instanceof EventTarget)
        return [e];
    if (typeof e == "string") {
        const s = document.querySelectorAll(e);
        return s ? Array.from(s) : []
    }
    return Array.from(e).filter(r => r != null)
}
const L1 = (e, t) => t && typeof e == "number" ? t.transform(e) : e;
function Za(e) {
    return Uw(e) && "offsetHeight"in e && !("ownerSVGElement"in e)
}
const {schedule: Bh, cancel: QO} = r1(queueMicrotask, !1)
  , Ft = {
    x: !1,
    y: !1
};
function I1() {
    return Ft.x || Ft.y
}
function YN(e) {
    return e === "x" || e === "y" ? Ft[e] ? null : (Ft[e] = !0,
    () => {
        Ft[e] = !1
    }
    ) : Ft.x || Ft.y ? null : (Ft.x = Ft.y = !0,
    () => {
        Ft.x = Ft.y = !1
    }
    )
}
function V1(e, t) {
    const n = D1(e)
      , r = new AbortController
      , s = {
        passive: !0,
        ...t,
        signal: r.signal
    };
    return [n, s, () => r.abort()]
}
function XN(e) {
    return !(e.pointerType === "touch" || I1())
}
function qN(e, t, n={}) {
    const [r,s,i] = V1(e, n);
    return r.forEach(o => {
        let a = !1, l = !1, u;
        const c = () => {
            o.removeEventListener("pointerleave", v)
        }
          , d = w => {
            u && (u(w),
            u = void 0),
            c()
        }
          , f = w => {
            a = !1,
            window.removeEventListener("pointerup", f),
            window.removeEventListener("pointercancel", f),
            l && (l = !1,
            d(w))
        }
          , h = () => {
            a = !0,
            window.addEventListener("pointerup", f, s),
            window.addEventListener("pointercancel", f, s)
        }
          , v = w => {
            if (w.pointerType !== "touch") {
                if (a) {
                    l = !0;
                    return
                }
                d(w)
            }
        }
          , g = w => {
            if (!XN(w))
                return;
            l = !1;
            const m = t(o, w);
            typeof m == "function" && (u = m,
            o.addEventListener("pointerleave", v, s))
        }
        ;
        o.addEventListener("pointerenter", g, s),
        o.addEventListener("pointerdown", h, s)
    }
    ),
    i
}
const F1 = (e, t) => t ? e === t ? !0 : F1(e, t.parentElement) : !1
  , Uh = e => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1
  , JN = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function e2(e) {
    return JN.has(e.tagName) || e.isContentEditable === !0
}
const t2 = new Set(["INPUT", "SELECT", "TEXTAREA"]);
function n2(e) {
    return t2.has(e.tagName) || e.isContentEditable === !0
}
const Qa = new WeakSet;
function yg(e) {
    return t => {
        t.key === "Enter" && e(t)
    }
}
function hc(e, t) {
    e.dispatchEvent(new PointerEvent("pointer" + t,{
        isPrimary: !0,
        bubbles: !0
    }))
}
const r2 = (e, t) => {
    const n = e.currentTarget;
    if (!n)
        return;
    const r = yg( () => {
        if (Qa.has(n))
            return;
        hc(n, "down");
        const s = yg( () => {
            hc(n, "up")
        }
        )
          , i = () => hc(n, "cancel");
        n.addEventListener("keyup", s, t),
        n.addEventListener("blur", i, t)
    }
    );
    n.addEventListener("keydown", r, t),
    n.addEventListener("blur", () => n.removeEventListener("keydown", r), t)
}
;
function vg(e) {
    return Uh(e) && !I1()
}
const xg = new WeakSet;
function s2(e, t, n={}) {
    const [r,s,i] = V1(e, n)
      , o = a => {
        const l = a.currentTarget;
        if (!vg(a) || xg.has(a))
            return;
        Qa.add(l),
        n.stopPropagation && xg.add(a);
        const u = t(l, a)
          , c = (h, v) => {
            window.removeEventListener("pointerup", d),
            window.removeEventListener("pointercancel", f),
            Qa.has(l) && Qa.delete(l),
            vg(h) && typeof u == "function" && u(h, {
                success: v
            })
        }
          , d = h => {
            c(h, l === window || l === document || n.useGlobalTarget || F1(l, h.target))
        }
          , f = h => {
            c(h, !1)
        }
        ;
        window.addEventListener("pointerup", d, s),
        window.addEventListener("pointercancel", f, s)
    }
    ;
    return r.forEach(a => {
        (n.useGlobalTarget ? window : a).addEventListener("pointerdown", o, s),
        Za(a) && (a.addEventListener("focus", u => r2(u, s)),
        !e2(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0))
    }
    ),
    i
}
function Wh(e) {
    return Uw(e) && "ownerSVGElement"in e
}
const Ya = new WeakMap;
let Hn;
const z1 = (e, t, n) => (r, s) => s && s[0] ? s[0][e + "Size"] : Wh(r) && "getBBox"in r ? r.getBBox()[t] : r[n]
  , i2 = z1("inline", "width", "offsetWidth")
  , o2 = z1("block", "height", "offsetHeight");
function a2({target: e, borderBoxSize: t}) {
    var n;
    (n = Ya.get(e)) == null || n.forEach(r => {
        r(e, {
            get width() {
                return i2(e, t)
            },
            get height() {
                return o2(e, t)
            }
        })
    }
    )
}
function l2(e) {
    e.forEach(a2)
}
function u2() {
    typeof ResizeObserver > "u" || (Hn = new ResizeObserver(l2))
}
function c2(e, t) {
    Hn || u2();
    const n = D1(e);
    return n.forEach(r => {
        let s = Ya.get(r);
        s || (s = new Set,
        Ya.set(r, s)),
        s.add(t),
        Hn == null || Hn.observe(r)
    }
    ),
    () => {
        n.forEach(r => {
            const s = Ya.get(r);
            s == null || s.delete(t),
            s != null && s.size || Hn == null || Hn.unobserve(r)
        }
        )
    }
}
const Xa = new Set;
let Ms;
function d2() {
    Ms = () => {
        const e = {
            get width() {
                return window.innerWidth
            },
            get height() {
                return window.innerHeight
            }
        };
        Xa.forEach(t => t(e))
    }
    ,
    window.addEventListener("resize", Ms)
}
function f2(e) {
    return Xa.add(e),
    Ms || d2(),
    () => {
        Xa.delete(e),
        !Xa.size && typeof Ms == "function" && (window.removeEventListener("resize", Ms),
        Ms = void 0)
    }
}
function wg(e, t) {
    return typeof e == "function" ? f2(e) : c2(e, t)
}
function h2(e) {
    return Wh(e) && e.tagName === "svg"
}
const p2 = [...j1, Re, Qt]
  , m2 = e => p2.find(N1(e))
  , bg = () => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0
})
  , Os = () => ({
    x: bg(),
    y: bg()
})
  , Sg = () => ({
    min: 0,
    max: 0
})
  , je = () => ({
    x: Sg(),
    y: Sg()
})
  , g2 = new WeakMap;
function xu(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function"
}
function Oo(e) {
    return typeof e == "string" || Array.isArray(e)
}
const Hh = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"]
  , Kh = ["initial", ...Hh];
function wu(e) {
    return xu(e.animate) || Kh.some(t => Oo(e[t]))
}
function $1(e) {
    return !!(wu(e) || e.variants)
}
function y2(e, t, n) {
    for (const r in t) {
        const s = t[r]
          , i = n[r];
        if ($e(s))
            e.addValue(r, s);
        else if ($e(i))
            e.addValue(r, ci(s, {
                owner: e
            }));
        else if (i !== s)
            if (e.hasValue(r)) {
                const o = e.getValue(r);
                o.liveStyle === !0 ? o.jump(s) : o.hasAnimated || o.set(s)
            } else {
                const o = e.getStaticValue(r);
                e.addValue(r, ci(o !== void 0 ? o : s, {
                    owner: e
                }))
            }
    }
    for (const r in n)
        t[r] === void 0 && e.removeValue(r);
    return t
}
const Yd = {
    current: null
}
  , B1 = {
    current: !1
}
  , v2 = typeof window < "u";
function x2() {
    if (B1.current = !0,
    !!v2)
        if (window.matchMedia) {
            const e = window.matchMedia("(prefers-reduced-motion)")
              , t = () => Yd.current = e.matches;
            e.addEventListener("change", t),
            t()
        } else
            Yd.current = !1
}
const Cg = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
let Dl = {};
function U1(e) {
    Dl = e
}
function w2() {
    return Dl
}
class b2 {
    scrapeMotionValuesFromProps(t, n, r) {
        return {}
    }
    constructor({parent: t, props: n, presenceContext: r, reducedMotionConfig: s, skipAnimations: i, blockInitialAnimation: o, visualState: a}, l={}) {
        this.current = null,
        this.children = new Set,
        this.isVariantNode = !1,
        this.isControllingVariants = !1,
        this.shouldReduceMotion = null,
        this.shouldSkipAnimations = !1,
        this.values = new Map,
        this.KeyframeResolver = Lh,
        this.features = {},
        this.valueSubscriptions = new Map,
        this.prevMotionValues = {},
        this.hasBeenMounted = !1,
        this.events = {},
        this.propEventSubscriptions = {},
        this.notifyUpdate = () => this.notify("Update", this.latestValues),
        this.render = () => {
            this.current && (this.triggerBuild(),
            this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }
        ,
        this.renderScheduledAt = 0,
        this.scheduleRender = () => {
            const h = et.now();
            this.renderScheduledAt < h && (this.renderScheduledAt = h,
            he.render(this.render, !1, !0))
        }
        ;
        const {latestValues: u, renderState: c} = a;
        this.latestValues = u,
        this.baseTarget = {
            ...u
        },
        this.initialValues = n.initial ? {
            ...u
        } : {},
        this.renderState = c,
        this.parent = t,
        this.props = n,
        this.presenceContext = r,
        this.depth = t ? t.depth + 1 : 0,
        this.reducedMotionConfig = s,
        this.skipAnimationsConfig = i,
        this.options = l,
        this.blockInitialAnimation = !!o,
        this.isControllingVariants = wu(n),
        this.isVariantNode = $1(n),
        this.isVariantNode && (this.variantChildren = new Set),
        this.manuallyAnimateOnMount = !!(t && t.current);
        const {willChange: d, ...f} = this.scrapeMotionValuesFromProps(n, {}, this);
        for (const h in f) {
            const v = f[h];
            u[h] !== void 0 && $e(v) && v.set(u[h])
        }
    }
    mount(t) {
        var n, r;
        if (this.hasBeenMounted)
            for (const s in this.initialValues)
                (n = this.values.get(s)) == null || n.jump(this.initialValues[s]),
                this.latestValues[s] = this.initialValues[s];
        this.current = t,
        g2.set(t, this),
        this.projection && !this.projection.instance && this.projection.mount(t),
        this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach( (s, i) => this.bindToMotionValue(i, s)),
        this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (B1.current || x2(),
        this.shouldReduceMotion = Yd.current),
        this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1,
        (r = this.parent) == null || r.addChild(this),
        this.update(this.props, this.presenceContext),
        this.hasBeenMounted = !0
    }
    unmount() {
        var t;
        this.projection && this.projection.unmount(),
        kr(this.notifyUpdate),
        kr(this.render),
        this.valueSubscriptions.forEach(n => n()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        (t = this.parent) == null || t.removeChild(this);
        for (const n in this.events)
            this.events[n].clear();
        for (const n in this.features) {
            const r = this.features[n];
            r && (r.unmount(),
            r.isMounted = !1)
        }
        this.current = null
    }
    addChild(t) {
        this.children.add(t),
        this.enteringChildren ?? (this.enteringChildren = new Set),
        this.enteringChildren.add(t)
    }
    removeChild(t) {
        this.children.delete(t),
        this.enteringChildren && this.enteringChildren.delete(t)
    }
    bindToMotionValue(t, n) {
        if (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(),
        n.accelerate && QN.has(t) && this.current instanceof HTMLElement) {
            const {factory: o, keyframes: a, times: l, ease: u, duration: c} = n.accelerate
              , d = new S1({
                element: this.current,
                name: t,
                keyframes: a,
                times: l,
                ease: u,
                duration: dt(c)
            })
              , f = o(d);
            this.valueSubscriptions.set(t, () => {
                f(),
                d.cancel()
            }
            );
            return
        }
        const r = Ei.has(t);
        r && this.onBindTransform && this.onBindTransform();
        const s = n.on("change", o => {
            this.latestValues[t] = o,
            this.props.onUpdate && he.preRender(this.notifyUpdate),
            r && this.projection && (this.projection.isTransformDirty = !0),
            this.scheduleRender()
        }
        );
        let i;
        typeof window < "u" && window.MotionCheckAppearSync && (i = window.MotionCheckAppearSync(this, t, n)),
        this.valueSubscriptions.set(t, () => {
            s(),
            i && i(),
            n.owner && n.stop()
        }
        )
    }
    sortNodePosition(t) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current)
    }
    updateFeatures() {
        let t = "animation";
        for (t in Dl) {
            const n = Dl[t];
            if (!n)
                continue;
            const {isEnabled: r, Feature: s} = n;
            if (!this.features[t] && s && r(this.props) && (this.features[t] = new s(this)),
            this.features[t]) {
                const i = this.features[t];
                i.isMounted ? i.update() : (i.mount(),
                i.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : je()
    }
    getStaticValue(t) {
        return this.latestValues[t]
    }
    setStaticValue(t, n) {
        this.latestValues[t] = n
    }
    update(t, n) {
        (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
        this.prevProps = this.props,
        this.props = t,
        this.prevPresenceContext = this.presenceContext,
        this.presenceContext = n;
        for (let r = 0; r < Cg.length; r++) {
            const s = Cg[r];
            this.propEventSubscriptions[s] && (this.propEventSubscriptions[s](),
            delete this.propEventSubscriptions[s]);
            const i = "on" + s
              , o = t[i];
            o && (this.propEventSubscriptions[s] = this.on(s, o))
        }
        this.prevMotionValues = y2(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues),
        this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(t) {
        return this.props.variants ? this.props.variants[t] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(t) {
        const n = this.getClosestVariantNode();
        if (n)
            return n.variantChildren && n.variantChildren.add(t),
            () => n.variantChildren.delete(t)
    }
    addValue(t, n) {
        const r = this.values.get(t);
        n !== r && (r && this.removeValue(t),
        this.bindToMotionValue(t, n),
        this.values.set(t, n),
        this.latestValues[t] = n.get())
    }
    removeValue(t) {
        this.values.delete(t);
        const n = this.valueSubscriptions.get(t);
        n && (n(),
        this.valueSubscriptions.delete(t)),
        delete this.latestValues[t],
        this.removeValueFromRenderState(t, this.renderState)
    }
    hasValue(t) {
        return this.values.has(t)
    }
    getValue(t, n) {
        if (this.props.values && this.props.values[t])
            return this.props.values[t];
        let r = this.values.get(t);
        return r === void 0 && n !== void 0 && (r = ci(n === null ? void 0 : n, {
            owner: this
        }),
        this.addValue(t, r)),
        r
    }
    readValue(t, n) {
        let r = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ?? this.readValueFromInstance(this.current, t, this.options);
        return r != null && (typeof r == "string" && (Bw(r) || Ww(r)) ? r = parseFloat(r) : !m2(r) && Qt.test(n) && (r = O1(t, n)),
        this.setBaseTarget(t, $e(r) ? r.get() : r)),
        $e(r) ? r.get() : r
    }
    setBaseTarget(t, n) {
        this.baseTarget[t] = n
    }
    getBaseTarget(t) {
        var i;
        const {initial: n} = this.props;
        let r;
        if (typeof n == "string" || typeof n == "object") {
            const o = Fh(this.props, n, (i = this.presenceContext) == null ? void 0 : i.custom);
            o && (r = o[t])
        }
        if (n && r !== void 0)
            return r;
        const s = this.getBaseTargetFromProps(this.props, t);
        return s !== void 0 && !$e(s) ? s : this.initialValues[t] !== void 0 && r === void 0 ? void 0 : this.baseTarget[t]
    }
    on(t, n) {
        return this.events[t] || (this.events[t] = new Th),
        this.events[t].add(n)
    }
    notify(t, ...n) {
        this.events[t] && this.events[t].notify(...n)
    }
    scheduleRenderMicrotask() {
        Bh.render(this.render)
    }
}
class W1 extends b2 {
    constructor() {
        super(...arguments),
        this.KeyframeResolver = ZN
    }
    sortInstanceNodePosition(t, n) {
        return t.compareDocumentPosition(n) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(t, n) {
        const r = t.style;
        return r ? r[n] : void 0
    }
    removeValueFromRenderState(t, {vars: n, style: r}) {
        delete n[t],
        delete r[t]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(),
        delete this.childSubscription);
        const {children: t} = this.props;
        $e(t) && (this.childSubscription = t.on("change", n => {
            this.current && (this.current.textContent = `${n}`)
        }
        ))
    }
}
class Ar {
    constructor(t) {
        this.isMounted = !1,
        this.node = t
    }
    update() {}
}
function H1({top: e, left: t, right: n, bottom: r}) {
    return {
        x: {
            min: t,
            max: n
        },
        y: {
            min: e,
            max: r
        }
    }
}
function S2({x: e, y: t}) {
    return {
        top: t.min,
        right: e.max,
        bottom: t.max,
        left: e.min
    }
}
function C2(e, t) {
    if (!t)
        return e;
    const n = t({
        x: e.left,
        y: e.top
    })
      , r = t({
        x: e.right,
        y: e.bottom
    });
    return {
        top: n.y,
        left: n.x,
        bottom: r.y,
        right: r.x
    }
}
function pc(e) {
    return e === void 0 || e === 1
}
function Xd({scale: e, scaleX: t, scaleY: n}) {
    return !pc(e) || !pc(t) || !pc(n)
}
function Ir(e) {
    return Xd(e) || K1(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY
}
function K1(e) {
    return kg(e.x) || kg(e.y)
}
function kg(e) {
    return e && e !== "0%"
}
function Ll(e, t, n) {
    const r = e - n
      , s = t * r;
    return n + s
}
function Tg(e, t, n, r, s) {
    return s !== void 0 && (e = Ll(e, s, r)),
    Ll(e, n, r) + t
}
function qd(e, t=0, n=1, r, s) {
    e.min = Tg(e.min, t, n, r, s),
    e.max = Tg(e.max, t, n, r, s)
}
function G1(e, {x: t, y: n}) {
    qd(e.x, t.translate, t.scale, t.originPoint),
    qd(e.y, n.translate, n.scale, n.originPoint)
}
const Eg = .999999999999
  , Pg = 1.0000000000001;
function k2(e, t, n, r=!1) {
    var a;
    const s = n.length;
    if (!s)
        return;
    t.x = t.y = 1;
    let i, o;
    for (let l = 0; l < s; l++) {
        i = n[l],
        o = i.projectionDelta;
        const {visualElement: u} = i.options;
        u && u.props.style && u.props.style.display === "contents" || (r && i.options.layoutScroll && i.scroll && i !== i.root && Ls(e, {
            x: -i.scroll.offset.x,
            y: -i.scroll.offset.y
        }),
        o && (t.x *= o.x.scale,
        t.y *= o.y.scale,
        G1(e, o)),
        r && Ir(i.latestValues) && Ls(e, i.latestValues, (a = i.layout) == null ? void 0 : a.layoutBox))
    }
    t.x < Pg && t.x > Eg && (t.x = 1),
    t.y < Pg && t.y > Eg && (t.y = 1)
}
function Ds(e, t) {
    e.min = e.min + t,
    e.max = e.max + t
}
function _g(e, t, n, r, s=.5) {
    const i = be(e.min, e.max, s);
    qd(e, t, n, i, r)
}
function Rg(e, t) {
    return typeof e == "string" ? parseFloat(e) / 100 * (t.max - t.min) : e
}
function Ls(e, t, n) {
    const r = n ?? e;
    _g(e.x, Rg(t.x, r.x), t.scaleX, t.scale, t.originX),
    _g(e.y, Rg(t.y, r.y), t.scaleY, t.scale, t.originY)
}
function Z1(e, t) {
    return H1(C2(e.getBoundingClientRect(), t))
}
function T2(e, t, n) {
    const r = Z1(e, n)
      , {scroll: s} = t;
    return s && (Ds(r.x, s.offset.x),
    Ds(r.y, s.offset.y)),
    r
}
const E2 = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective"
}
  , P2 = Ti.length;
function _2(e, t, n) {
    let r = ""
      , s = !0;
    for (let i = 0; i < P2; i++) {
        const o = Ti[i]
          , a = e[o];
        if (a === void 0)
            continue;
        let l = !0;
        if (typeof a == "number")
            l = a === (o.startsWith("scale") ? 1 : 0);
        else {
            const u = parseFloat(a);
            l = o.startsWith("scale") ? u === 1 : u === 0
        }
        if (!l || n) {
            const u = L1(a, $h[o]);
            if (!l) {
                s = !1;
                const c = E2[o] || o;
                r += `${c}(${u}) `
            }
            n && (t[o] = u)
        }
    }
    return r = r.trim(),
    n ? r = n(t, s ? "" : r) : s && (r = "none"),
    r
}
function Gh(e, t, n) {
    const {style: r, vars: s, transformOrigin: i} = e;
    let o = !1
      , a = !1;
    for (const l in t) {
        const u = t[l];
        if (Ei.has(l)) {
            o = !0;
            continue
        } else if (i1(l)) {
            s[l] = u;
            continue
        } else {
            const c = L1(u, $h[l]);
            l.startsWith("origin") ? (a = !0,
            i[l] = c) : r[l] = c
        }
    }
    if (t.transform || (o || n ? r.transform = _2(t, e.transform, n) : r.transform && (r.transform = "none")),
    a) {
        const {originX: l="50%", originY: u="50%", originZ: c=0} = i;
        r.transformOrigin = `${l} ${u} ${c}`
    }
}
function Q1(e, {style: t, vars: n}, r, s) {
    const i = e.style;
    let o;
    for (o in t)
        i[o] = t[o];
    s == null || s.applyProjectionStyles(i, r);
    for (o in n)
        i.setProperty(o, n[o])
}
function Ag(e, t) {
    return t.max === t.min ? 0 : e / (t.max - t.min) * 100
}
const $i = {
    correct: (e, t) => {
        if (!t.target)
            return e;
        if (typeof e == "string")
            if ($.test(e))
                e = parseFloat(e);
            else
                return e;
        const n = Ag(e, t.target.x)
          , r = Ag(e, t.target.y);
        return `${n}% ${r}%`
    }
}
  , R2 = {
    correct: (e, {treeScale: t, projectionDelta: n}) => {
        const r = e
          , s = Qt.parse(e);
        if (s.length > 5)
            return r;
        const i = Qt.createTransformer(e)
          , o = typeof s[0] != "number" ? 1 : 0
          , a = n.x.scale * t.x
          , l = n.y.scale * t.y;
        s[0 + o] /= a,
        s[1 + o] /= l;
        const u = be(a, l, .5);
        return typeof s[2 + o] == "number" && (s[2 + o] /= u),
        typeof s[3 + o] == "number" && (s[3 + o] /= u),
        i(s)
    }
}
  , Jd = {
    borderRadius: {
        ...$i,
        applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
    },
    borderTopLeftRadius: $i,
    borderTopRightRadius: $i,
    borderBottomLeftRadius: $i,
    borderBottomRightRadius: $i,
    boxShadow: R2
};
function Y1(e, {layout: t, layoutId: n}) {
    return Ei.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!Jd[e] || e === "opacity")
}
function Zh(e, t, n) {
    var o;
    const r = e.style
      , s = t == null ? void 0 : t.style
      , i = {};
    if (!r)
        return i;
    for (const a in r)
        ($e(r[a]) || s && $e(s[a]) || Y1(a, e) || ((o = n == null ? void 0 : n.getValue(a)) == null ? void 0 : o.liveStyle) !== void 0) && (i[a] = r[a]);
    return i
}
function A2(e) {
    return window.getComputedStyle(e)
}
class N2 extends W1 {
    constructor() {
        super(...arguments),
        this.type = "html",
        this.renderInstance = Q1
    }
    readValueFromInstance(t, n) {
        var r;
        if (Ei.has(n))
            return (r = this.projection) != null && r.isProjecting ? Fd(n) : YA(t, n);
        {
            const s = A2(t)
              , i = (i1(n) ? s.getPropertyValue(n) : s[n]) || 0;
            return typeof i == "string" ? i.trim() : i
        }
    }
    measureInstanceViewportBox(t, {transformPagePoint: n}) {
        return Z1(t, n)
    }
    build(t, n, r) {
        Gh(t, n, r.transformTemplate)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return Zh(t, n, r)
    }
}
const j2 = {
    offset: "stroke-dashoffset",
    array: "stroke-dasharray"
}
  , M2 = {
    offset: "strokeDashoffset",
    array: "strokeDasharray"
};
function O2(e, t, n=1, r=0, s=!0) {
    e.pathLength = 1;
    const i = s ? j2 : M2;
    e[i.offset] = `${-r}`,
    e[i.array] = `${t} ${n}`
}
const D2 = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function X1(e, {attrX: t, attrY: n, attrScale: r, pathLength: s, pathSpacing: i=1, pathOffset: o=0, ...a}, l, u, c) {
    if (Gh(e, a, u),
    l) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style,
    e.style = {};
    const {attrs: d, style: f} = e;
    d.transform && (f.transform = d.transform,
    delete d.transform),
    (f.transform || d.transformOrigin) && (f.transformOrigin = d.transformOrigin ?? "50% 50%",
    delete d.transformOrigin),
    f.transform && (f.transformBox = (c == null ? void 0 : c.transformBox) ?? "fill-box",
    delete d.transformBox);
    for (const h of D2)
        d[h] !== void 0 && (f[h] = d[h],
        delete d[h]);
    t !== void 0 && (d.x = t),
    n !== void 0 && (d.y = n),
    r !== void 0 && (d.scale = r),
    s !== void 0 && O2(d, s, i, o, !1)
}
const q1 = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"])
  , J1 = e => typeof e == "string" && e.toLowerCase() === "svg";
function L2(e, t, n, r) {
    Q1(e, t, void 0, r);
    for (const s in t.attrs)
        e.setAttribute(q1.has(s) ? s : zh(s), t.attrs[s])
}
function eb(e, t, n) {
    const r = Zh(e, t, n);
    for (const s in e)
        if ($e(e[s]) || $e(t[s])) {
            const i = Ti.indexOf(s) !== -1 ? "attr" + s.charAt(0).toUpperCase() + s.substring(1) : s;
            r[i] = e[s]
        }
    return r
}
class I2 extends W1 {
    constructor() {
        super(...arguments),
        this.type = "svg",
        this.isSVGTag = !1,
        this.measureInstanceViewportBox = je
    }
    getBaseTargetFromProps(t, n) {
        return t[n]
    }
    readValueFromInstance(t, n) {
        if (Ei.has(n)) {
            const r = M1(n);
            return r && r.default || 0
        }
        return n = q1.has(n) ? n : zh(n),
        t.getAttribute(n)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return eb(t, n, r)
    }
    build(t, n, r) {
        X1(t, n, this.isSVGTag, r.transformTemplate, r.style)
    }
    renderInstance(t, n, r, s) {
        L2(t, n, r, s)
    }
    mount(t) {
        this.isSVGTag = J1(t.tagName),
        super.mount(t)
    }
}
const V2 = Kh.length;
function tb(e) {
    if (!e)
        return;
    if (!e.isControllingVariants) {
        const n = e.parent ? tb(e.parent) || {} : {};
        return e.props.initial !== void 0 && (n.initial = e.props.initial),
        n
    }
    const t = {};
    for (let n = 0; n < V2; n++) {
        const r = Kh[n]
          , s = e.props[r];
        (Oo(s) || s === !1) && (t[r] = s)
    }
    return t
}
function nb(e, t) {
    if (!Array.isArray(t))
        return !1;
    const n = t.length;
    if (n !== e.length)
        return !1;
    for (let r = 0; r < n; r++)
        if (t[r] !== e[r])
            return !1;
    return !0
}
const F2 = [...Hh].reverse()
  , z2 = Hh.length;
function $2(e) {
    return t => Promise.all(t.map( ({animation: n, options: r}) => IN(e, n, r)))
}
function B2(e) {
    let t = $2(e)
      , n = Ng()
      , r = !0
      , s = !1;
    const i = u => (c, d) => {
        var h;
        const f = qr(e, d, u === "exit" ? (h = e.presenceContext) == null ? void 0 : h.custom : void 0);
        if (f) {
            const {transition: v, transitionEnd: g, ...w} = f;
            c = {
                ...c,
                ...w,
                ...g
            }
        }
        return c
    }
    ;
    function o(u) {
        t = u(e)
    }
    function a(u) {
        const {props: c} = e
          , d = tb(e.parent) || {}
          , f = []
          , h = new Set;
        let v = {}
          , g = 1 / 0;
        for (let m = 0; m < z2; m++) {
            const p = F2[m]
              , y = n[p]
              , S = c[p] !== void 0 ? c[p] : d[p]
              , C = Oo(S)
              , k = p === u ? y.isActive : null;
            k === !1 && (g = m);
            let T = S === d[p] && S !== c[p] && C;
            if (T && (r || s) && e.manuallyAnimateOnMount && (T = !1),
            y.protectedKeys = {
                ...v
            },
            !y.isActive && k === null || !S && !y.prevProp || xu(S) || typeof S == "boolean")
                continue;
            if (p === "exit" && y.isActive && k !== !0) {
                y.prevResolvedValues && (v = {
                    ...v,
                    ...y.prevResolvedValues
                });
                continue
            }
            const E = U2(y.prevProp, S);
            let N = E || p === u && y.isActive && !T && C || m > g && C
              , _ = !1;
            const V = Array.isArray(S) ? S : [S];
            let L = V.reduce(i(p), {});
            k === !1 && (L = {});
            const {prevResolvedValues: G={}} = y
              , D = {
                ...G,
                ...L
            }
              , Z = P => {
                N = !0,
                h.has(P) && (_ = !0,
                h.delete(P)),
                y.needsAnimating[P] = !0;
                const R = e.getValue(P);
                R && (R.liveStyle = !1)
            }
            ;
            for (const P in D) {
                const R = L[P]
                  , I = G[P];
                if (v.hasOwnProperty(P))
                    continue;
                let K = !1;
                Hd(R) && Hd(I) ? K = !nb(R, I) : K = R !== I,
                K ? R != null ? Z(P) : h.add(P) : R !== void 0 && h.has(P) ? Z(P) : y.protectedKeys[P] = !0
            }
            y.prevProp = S,
            y.prevResolvedValues = L,
            y.isActive && (v = {
                ...v,
                ...L
            }),
            (r || s) && e.blockInitialAnimation && (N = !1);
            const W = T && E;
            N && (!W || _) && f.push(...V.map(P => {
                const R = {
                    type: p
                };
                if (typeof P == "string" && (r || s) && !W && e.manuallyAnimateOnMount && e.parent) {
                    const {parent: I} = e
                      , K = qr(I, P);
                    if (I.enteringChildren && K) {
                        const {delayChildren: H} = K.transition || {};
                        R.delay = k1(I.enteringChildren, e, H)
                    }
                }
                return {
                    animation: P,
                    options: R
                }
            }
            ))
        }
        if (h.size) {
            const m = {};
            if (typeof c.initial != "boolean") {
                const p = qr(e, Array.isArray(c.initial) ? c.initial[0] : c.initial);
                p && p.transition && (m.transition = p.transition)
            }
            h.forEach(p => {
                const y = e.getBaseTarget(p)
                  , S = e.getValue(p);
                S && (S.liveStyle = !0),
                m[p] = y ?? null
            }
            ),
            f.push({
                animation: m
            })
        }
        let w = !!f.length;
        return r && (c.initial === !1 || c.initial === c.animate) && !e.manuallyAnimateOnMount && (w = !1),
        r = !1,
        s = !1,
        w ? t(f) : Promise.resolve()
    }
    function l(u, c) {
        var f;
        if (n[u].isActive === c)
            return Promise.resolve();
        (f = e.variantChildren) == null || f.forEach(h => {
            var v;
            return (v = h.animationState) == null ? void 0 : v.setActive(u, c)
        }
        ),
        n[u].isActive = c;
        const d = a(u);
        for (const h in n)
            n[h].protectedKeys = {};
        return d
    }
    return {
        animateChanges: a,
        setActive: l,
        setAnimateFunction: o,
        getState: () => n,
        reset: () => {
            n = Ng(),
            s = !0
        }
    }
}
function U2(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !nb(t, e) : !1
}
function Or(e=!1) {
    return {
        isActive: e,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}
function Ng() {
    return {
        animate: Or(!0),
        whileInView: Or(),
        whileHover: Or(),
        whileTap: Or(),
        whileDrag: Or(),
        whileFocus: Or(),
        exit: Or()
    }
}
function ef(e, t) {
    e.min = t.min,
    e.max = t.max
}
function Vt(e, t) {
    ef(e.x, t.x),
    ef(e.y, t.y)
}
function jg(e, t) {
    e.translate = t.translate,
    e.scale = t.scale,
    e.originPoint = t.originPoint,
    e.origin = t.origin
}
const rb = 1e-4
  , W2 = 1 - rb
  , H2 = 1 + rb
  , sb = .01
  , K2 = 0 - sb
  , G2 = 0 + sb;
function tt(e) {
    return e.max - e.min
}
function Z2(e, t, n) {
    return Math.abs(e - t) <= n
}
function Mg(e, t, n, r=.5) {
    e.origin = r,
    e.originPoint = be(t.min, t.max, e.origin),
    e.scale = tt(n) / tt(t),
    e.translate = be(n.min, n.max, e.origin) - e.originPoint,
    (e.scale >= W2 && e.scale <= H2 || isNaN(e.scale)) && (e.scale = 1),
    (e.translate >= K2 && e.translate <= G2 || isNaN(e.translate)) && (e.translate = 0)
}
function oo(e, t, n, r) {
    Mg(e.x, t.x, n.x, r ? r.originX : void 0),
    Mg(e.y, t.y, n.y, r ? r.originY : void 0)
}
function Og(e, t, n) {
    e.min = n.min + t.min,
    e.max = e.min + tt(t)
}
function Q2(e, t, n) {
    Og(e.x, t.x, n.x),
    Og(e.y, t.y, n.y)
}
function Dg(e, t, n) {
    e.min = t.min - n.min,
    e.max = e.min + tt(t)
}
function Il(e, t, n) {
    Dg(e.x, t.x, n.x),
    Dg(e.y, t.y, n.y)
}
function Lg(e, t, n, r, s) {
    return e -= t,
    e = Ll(e, 1 / n, r),
    s !== void 0 && (e = Ll(e, 1 / s, r)),
    e
}
function Y2(e, t=0, n=1, r=.5, s, i=e, o=e) {
    if (fn.test(t) && (t = parseFloat(t),
    t = be(o.min, o.max, t / 100) - o.min),
    typeof t != "number")
        return;
    let a = be(i.min, i.max, r);
    e === i && (a -= t),
    e.min = Lg(e.min, t, n, a, s),
    e.max = Lg(e.max, t, n, a, s)
}
function Ig(e, t, [n,r,s], i, o) {
    Y2(e, t[n], t[r], t[s], t.scale, i, o)
}
const X2 = ["x", "scaleX", "originX"]
  , q2 = ["y", "scaleY", "originY"];
function Vg(e, t, n, r) {
    Ig(e.x, t, X2, n ? n.x : void 0, r ? r.x : void 0),
    Ig(e.y, t, q2, n ? n.y : void 0, r ? r.y : void 0)
}
function Fg(e) {
    return e.translate === 0 && e.scale === 1
}
function ib(e) {
    return Fg(e.x) && Fg(e.y)
}
function zg(e, t) {
    return e.min === t.min && e.max === t.max
}
function J2(e, t) {
    return zg(e.x, t.x) && zg(e.y, t.y)
}
function $g(e, t) {
    return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max)
}
function ob(e, t) {
    return $g(e.x, t.x) && $g(e.y, t.y)
}
function Bg(e) {
    return tt(e.x) / tt(e.y)
}
function Ug(e, t) {
    return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint
}
function nn(e) {
    return [e("x"), e("y")]
}
function ej(e, t, n) {
    let r = "";
    const s = e.x.translate / t.x
      , i = e.y.translate / t.y
      , o = (n == null ? void 0 : n.z) || 0;
    if ((s || i || o) && (r = `translate3d(${s}px, ${i}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n) {
        const {transformPerspective: u, rotate: c, rotateX: d, rotateY: f, skewX: h, skewY: v} = n;
        u && (r = `perspective(${u}px) ${r}`),
        c && (r += `rotate(${c}deg) `),
        d && (r += `rotateX(${d}deg) `),
        f && (r += `rotateY(${f}deg) `),
        h && (r += `skewX(${h}deg) `),
        v && (r += `skewY(${v}deg) `)
    }
    const a = e.x.scale * t.x
      , l = e.y.scale * t.y;
    return (a !== 1 || l !== 1) && (r += `scale(${a}, ${l})`),
    r || "none"
}
const ab = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"]
  , tj = ab.length
  , Wg = e => typeof e == "string" ? parseFloat(e) : e
  , Hg = e => typeof e == "number" || $.test(e);
function nj(e, t, n, r, s, i) {
    s ? (e.opacity = be(0, n.opacity ?? 1, rj(r)),
    e.opacityExit = be(t.opacity ?? 1, 0, sj(r))) : i && (e.opacity = be(t.opacity ?? 1, n.opacity ?? 1, r));
    for (let o = 0; o < tj; o++) {
        const a = `border${ab[o]}Radius`;
        let l = Kg(t, a)
          , u = Kg(n, a);
        if (l === void 0 && u === void 0)
            continue;
        l || (l = 0),
        u || (u = 0),
        l === 0 || u === 0 || Hg(l) === Hg(u) ? (e[a] = Math.max(be(Wg(l), Wg(u), r), 0),
        (fn.test(u) || fn.test(l)) && (e[a] += "%")) : e[a] = u
    }
    (t.rotate || n.rotate) && (e.rotate = be(t.rotate || 0, n.rotate || 0, r))
}
function Kg(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius
}
const rj = lb(0, .5, Jw)
  , sj = lb(.5, .95, Rt);
function lb(e, t, n) {
    return r => r < e ? 0 : r > t ? 1 : n(jo(e, t, r))
}
function ij(e, t, n) {
    const r = $e(e) ? e : ci(e);
    return r.start(Vh("", r, t, n)),
    r.animation
}
function Do(e, t, n, r={
    passive: !0
}) {
    return e.addEventListener(t, n, r),
    () => e.removeEventListener(t, n)
}
const oj = (e, t) => e.depth - t.depth;
class aj {
    constructor() {
        this.children = [],
        this.isDirty = !1
    }
    add(t) {
        kh(this.children, t),
        this.isDirty = !0
    }
    remove(t) {
        Nl(this.children, t),
        this.isDirty = !0
    }
    forEach(t) {
        this.isDirty && this.children.sort(oj),
        this.isDirty = !1,
        this.children.forEach(t)
    }
}
function lj(e, t) {
    const n = et.now()
      , r = ({timestamp: s}) => {
        const i = s - n;
        i >= t && (kr(r),
        e(i - t))
    }
    ;
    return he.setup(r, !0),
    () => kr(r)
}
function qa(e) {
    return $e(e) ? e.get() : e
}
class uj {
    constructor() {
        this.members = []
    }
    add(t) {
        kh(this.members, t);
        for (let n = this.members.length - 1; n >= 0; n--) {
            const r = this.members[n];
            if (r === t || r === this.lead || r === this.prevLead)
                continue;
            const s = r.instance;
            (!s || s.isConnected === !1) && !r.snapshot && (Nl(this.members, r),
            r.unmount())
        }
        t.scheduleRender()
    }
    remove(t) {
        if (Nl(this.members, t),
        t === this.prevLead && (this.prevLead = void 0),
        t === this.lead) {
            const n = this.members[this.members.length - 1];
            n && this.promote(n)
        }
    }
    relegate(t) {
        var n;
        for (let r = this.members.indexOf(t) - 1; r >= 0; r--) {
            const s = this.members[r];
            if (s.isPresent !== !1 && ((n = s.instance) == null ? void 0 : n.isConnected) !== !1)
                return this.promote(s),
                !0
        }
        return !1
    }
    promote(t, n) {
        var s;
        const r = this.lead;
        if (t !== r && (this.prevLead = r,
        this.lead = t,
        t.show(),
        r)) {
            r.updateSnapshot(),
            t.scheduleRender();
            const {layoutDependency: i} = r.options
              , {layoutDependency: o} = t.options;
            (i === void 0 || i !== o) && (t.resumeFrom = r,
            n && (r.preserveOpacity = !0),
            r.snapshot && (t.snapshot = r.snapshot,
            t.snapshot.latestValues = r.animationValues || r.latestValues),
            (s = t.root) != null && s.isUpdating && (t.isLayoutDirty = !0)),
            t.options.crossfade === !1 && r.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(t => {
            var n, r, s, i, o;
            (r = (n = t.options).onExitComplete) == null || r.call(n),
            (o = (s = t.resumingFrom) == null ? void 0 : (i = s.options).onExitComplete) == null || o.call(i)
        }
        )
    }
    scheduleRender() {
        this.members.forEach(t => t.instance && t.scheduleRender(!1))
    }
    removeLeadSnapshot() {
        var t;
        (t = this.lead) != null && t.snapshot && (this.lead.snapshot = void 0)
    }
}
const Ja = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
}
  , mc = ["", "X", "Y", "Z"]
  , cj = 1e3;
let dj = 0;
function gc(e, t, n, r) {
    const {latestValues: s} = t;
    s[e] && (n[e] = s[e],
    t.setStaticValue(e, 0),
    r && (r[e] = 0))
}
function ub(e) {
    if (e.hasCheckedOptimisedAppear = !0,
    e.root === e)
        return;
    const {visualElement: t} = e.options;
    if (!t)
        return;
    const n = R1(t);
    if (window.MotionHasOptimisedAnimation(n, "transform")) {
        const {layout: s, layoutId: i} = e.options;
        window.MotionCancelOptimisedAnimation(n, "transform", he, !(s || i))
    }
    const {parent: r} = e;
    r && !r.hasCheckedOptimisedAppear && ub(r)
}
function cb({attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: s}) {
    return class {
        constructor(o={}, a=t == null ? void 0 : t()) {
            this.id = dj++,
            this.animationId = 0,
            this.animationCommitId = 0,
            this.children = new Set,
            this.options = {},
            this.isTreeAnimating = !1,
            this.isAnimationBlocked = !1,
            this.isLayoutDirty = !1,
            this.isProjectionDirty = !1,
            this.isSharedProjectionDirty = !1,
            this.isTransformDirty = !1,
            this.updateManuallyBlocked = !1,
            this.updateBlockedByResize = !1,
            this.isUpdating = !1,
            this.isSVG = !1,
            this.needsReset = !1,
            this.shouldResetTransform = !1,
            this.hasCheckedOptimisedAppear = !1,
            this.treeScale = {
                x: 1,
                y: 1
            },
            this.eventHandlers = new Map,
            this.hasTreeAnimated = !1,
            this.layoutVersion = 0,
            this.updateScheduled = !1,
            this.scheduleUpdate = () => this.update(),
            this.projectionUpdateScheduled = !1,
            this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1,
                this.clearAllSnapshots())
            }
            ,
            this.updateProjection = () => {
                this.projectionUpdateScheduled = !1,
                this.nodes.forEach(pj),
                this.nodes.forEach(vj),
                this.nodes.forEach(xj),
                this.nodes.forEach(mj)
            }
            ,
            this.resolvedRelativeTargetAt = 0,
            this.linkedParentVersion = 0,
            this.hasProjected = !1,
            this.isVisible = !0,
            this.animationProgress = 0,
            this.sharedNodes = new Map,
            this.latestValues = o,
            this.root = a ? a.root || a : this,
            this.path = a ? [...a.path, a] : [],
            this.parent = a,
            this.depth = a ? a.depth + 1 : 0;
            for (let l = 0; l < this.path.length; l++)
                this.path[l].shouldResetTransform = !0;
            this.root === this && (this.nodes = new aj)
        }
        addEventListener(o, a) {
            return this.eventHandlers.has(o) || this.eventHandlers.set(o, new Th),
            this.eventHandlers.get(o).add(a)
        }
        notifyListeners(o, ...a) {
            const l = this.eventHandlers.get(o);
            l && l.notify(...a)
        }
        hasListeners(o) {
            return this.eventHandlers.has(o)
        }
        mount(o) {
            if (this.instance)
                return;
            this.isSVG = Wh(o) && !h2(o),
            this.instance = o;
            const {layoutId: a, layout: l, visualElement: u} = this.options;
            if (u && !u.current && u.mount(o),
            this.root.nodes.add(this),
            this.parent && this.parent.children.add(this),
            this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0),
            e) {
                let c, d = 0;
                const f = () => this.root.updateBlockedByResize = !1;
                he.read( () => {
                    d = window.innerWidth
                }
                ),
                e(o, () => {
                    const h = window.innerWidth;
                    h !== d && (d = h,
                    this.root.updateBlockedByResize = !0,
                    c && c(),
                    c = lj(f, 250),
                    Ja.hasAnimatedSinceResize && (Ja.hasAnimatedSinceResize = !1,
                    this.nodes.forEach(Qg)))
                }
                )
            }
            a && this.root.registerSharedNode(a, this),
            this.options.animate !== !1 && u && (a || l) && this.addEventListener("didUpdate", ({delta: c, hasLayoutChanged: d, hasRelativeLayoutChanged: f, layout: h}) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0,
                    this.relativeTarget = void 0;
                    return
                }
                const v = this.options.transition || u.getDefaultTransition() || kj
                  , {onLayoutAnimationStart: g, onLayoutAnimationComplete: w} = u.getProps()
                  , m = !this.targetLayout || !ob(this.targetLayout, h)
                  , p = !d && f;
                if (this.options.layoutRoot || this.resumeFrom || p || d && (m || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom,
                    this.resumingFrom.resumingFrom = void 0);
                    const y = {
                        ...Ih(v, "layout"),
                        onPlay: g,
                        onComplete: w
                    };
                    (u.shouldReduceMotion || this.options.layoutRoot) && (y.delay = 0,
                    y.type = !1),
                    this.startAnimation(y),
                    this.setAnimationOrigin(c, p)
                } else
                    d || Qg(this),
                    this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = h
            }
            )
        }
        unmount() {
            this.options.layoutId && this.willUpdate(),
            this.root.nodes.remove(this);
            const o = this.getStack();
            o && o.remove(this),
            this.parent && this.parent.children.delete(this),
            this.instance = void 0,
            this.eventHandlers.clear(),
            kr(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0,
            this.nodes && this.nodes.forEach(wj),
            this.animationId++)
        }
        getTransformTemplate() {
            const {visualElement: o} = this.options;
            return o && o.getProps().transformTemplate
        }
        willUpdate(o=!0) {
            if (this.root.hasTreeAnimated = !0,
            this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && ub(this),
            !this.root.isUpdating && this.root.startUpdate(),
            this.isLayoutDirty)
                return;
            this.isLayoutDirty = !0;
            for (let c = 0; c < this.path.length; c++) {
                const d = this.path[c];
                d.shouldResetTransform = !0,
                (typeof d.latestValues.x == "string" || typeof d.latestValues.y == "string") && (d.isLayoutDirty = !0),
                d.updateScroll("snapshot"),
                d.options.layoutRoot && d.willUpdate(!1)
            }
            const {layoutId: a, layout: l} = this.options;
            if (a === void 0 && !l)
                return;
            const u = this.getTransformTemplate();
            this.prevTransformTemplateValue = u ? u(this.latestValues, "") : void 0,
            this.updateSnapshot(),
            o && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1,
            this.isUpdateBlocked()) {
                this.unblockUpdate(),
                this.clearAllSnapshots(),
                this.nodes.forEach(Gg);
                return
            }
            if (this.animationId <= this.animationCommitId) {
                this.nodes.forEach(Zg);
                return
            }
            this.animationCommitId = this.animationId,
            this.isUpdating ? (this.isUpdating = !1,
            this.nodes.forEach(yj),
            this.nodes.forEach(fj),
            this.nodes.forEach(hj)) : this.nodes.forEach(Zg),
            this.clearAllSnapshots();
            const a = et.now();
            ze.delta = mn(0, 1e3 / 60, a - ze.timestamp),
            ze.timestamp = a,
            ze.isProcessing = !0,
            ac.update.process(ze),
            ac.preRender.process(ze),
            ac.render.process(ze),
            ze.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0,
            Bh.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(gj),
            this.sharedNodes.forEach(bj)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0,
            he.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            he.postRender( () => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            }
            )
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure(),
            this.snapshot && !tt(this.snapshot.measuredBox.x) && !tt(this.snapshot.measuredBox.y) && (this.snapshot = void 0))
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
                return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let l = 0; l < this.path.length; l++)
                    this.path[l].updateScroll();
            const o = this.layout;
            this.layout = this.measure(!1),
            this.layoutVersion++,
            this.layoutCorrected = je(),
            this.isLayoutDirty = !1,
            this.projectionDelta = void 0,
            this.notifyListeners("measure", this.layout.layoutBox);
            const {visualElement: a} = this.options;
            a && a.notify("LayoutMeasure", this.layout.layoutBox, o ? o.layoutBox : void 0)
        }
        updateScroll(o="measure") {
            let a = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === o && (a = !1),
            a && this.instance) {
                const l = r(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: o,
                    isRoot: l,
                    offset: n(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : l
                }
            }
        }
        resetTransform() {
            if (!s)
                return;
            const o = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout
              , a = this.projectionDelta && !ib(this.projectionDelta)
              , l = this.getTransformTemplate()
              , u = l ? l(this.latestValues, "") : void 0
              , c = u !== this.prevTransformTemplateValue;
            o && this.instance && (a || Ir(this.latestValues) || c) && (s(this.instance, u),
            this.shouldResetTransform = !1,
            this.scheduleRender())
        }
        measure(o=!0) {
            const a = this.measurePageBox();
            let l = this.removeElementScroll(a);
            return o && (l = this.removeTransform(l)),
            Tj(l),
            {
                animationId: this.root.animationId,
                measuredBox: a,
                layoutBox: l,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            var u;
            const {visualElement: o} = this.options;
            if (!o)
                return je();
            const a = o.measureViewportBox();
            if (!(((u = this.scroll) == null ? void 0 : u.wasRoot) || this.path.some(Ej))) {
                const {scroll: c} = this.root;
                c && (Ds(a.x, c.offset.x),
                Ds(a.y, c.offset.y))
            }
            return a
        }
        removeElementScroll(o) {
            var l;
            const a = je();
            if (Vt(a, o),
            (l = this.scroll) != null && l.wasRoot)
                return a;
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u]
                  , {scroll: d, options: f} = c;
                c !== this.root && d && f.layoutScroll && (d.wasRoot && Vt(a, o),
                Ds(a.x, d.offset.x),
                Ds(a.y, d.offset.y))
            }
            return a
        }
        applyTransform(o, a=!1) {
            var u, c;
            const l = je();
            Vt(l, o);
            for (let d = 0; d < this.path.length; d++) {
                const f = this.path[d];
                !a && f.options.layoutScroll && f.scroll && f !== f.root && Ls(l, {
                    x: -f.scroll.offset.x,
                    y: -f.scroll.offset.y
                }),
                Ir(f.latestValues) && Ls(l, f.latestValues, (u = f.layout) == null ? void 0 : u.layoutBox)
            }
            return Ir(this.latestValues) && Ls(l, this.latestValues, (c = this.layout) == null ? void 0 : c.layoutBox),
            l
        }
        removeTransform(o) {
            var l;
            const a = je();
            Vt(a, o);
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u];
                if (!Ir(c.latestValues))
                    continue;
                let d;
                c.instance && (Xd(c.latestValues) && c.updateSnapshot(),
                d = je(),
                Vt(d, c.measurePageBox())),
                Vg(a, c.latestValues, (l = c.snapshot) == null ? void 0 : l.layoutBox, d)
            }
            return Ir(this.latestValues) && Vg(a, this.latestValues),
            a
        }
        setTargetDelta(o) {
            this.targetDelta = o,
            this.root.scheduleUpdateProjection(),
            this.isProjectionDirty = !0
        }
        setOptions(o) {
            this.options = {
                ...this.options,
                ...o,
                crossfade: o.crossfade !== void 0 ? o.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0,
            this.layout = void 0,
            this.snapshot = void 0,
            this.prevTransformTemplateValue = void 0,
            this.targetDelta = void 0,
            this.target = void 0,
            this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== ze.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(o=!1) {
            var h;
            const a = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty),
            this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty),
            this.isSharedProjectionDirty || (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
            const l = !!this.resumingFrom || this !== a;
            if (!(o || l && this.isSharedProjectionDirty || this.isProjectionDirty || (h = this.parent) != null && h.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
                return;
            const {layout: c, layoutId: d} = this.options;
            if (!this.layout || !(c || d))
                return;
            this.resolvedRelativeTargetAt = ze.timestamp;
            const f = this.getClosestProjectingParent();
            f && this.linkedParentVersion !== f.layoutVersion && !f.options.layoutRoot && this.removeRelativeTarget(),
            !this.targetDelta && !this.relativeTarget && (f && f.layout ? this.createRelativeTarget(f, this.layout.layoutBox, f.layout.layoutBox) : this.removeRelativeTarget()),
            !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = je(),
            this.targetWithTransforms = je()),
            this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(),
            Q2(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Vt(this.target, this.layout.layoutBox),
            G1(this.target, this.targetDelta)) : Vt(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1,
            f && !!f.resumingFrom == !!this.resumingFrom && !f.options.layoutScroll && f.target && this.animationProgress !== 1 ? this.createRelativeTarget(f, this.target, f.target) : this.relativeParent = this.relativeTarget = void 0))
        }
        getClosestProjectingParent() {
            if (!(!this.parent || Xd(this.parent.latestValues) || K1(this.parent.latestValues)))
                return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        createRelativeTarget(o, a, l) {
            this.relativeParent = o,
            this.linkedParentVersion = o.layoutVersion,
            this.forceRelativeParentToResolveTarget(),
            this.relativeTarget = je(),
            this.relativeTargetOrigin = je(),
            Il(this.relativeTargetOrigin, a, l),
            Vt(this.relativeTarget, this.relativeTargetOrigin)
        }
        removeRelativeTarget() {
            this.relativeParent = this.relativeTarget = void 0
        }
        calcProjection() {
            var v;
            const o = this.getLead()
              , a = !!this.resumingFrom || this !== o;
            let l = !0;
            if ((this.isProjectionDirty || (v = this.parent) != null && v.isProjectionDirty) && (l = !1),
            a && (this.isSharedProjectionDirty || this.isTransformDirty) && (l = !1),
            this.resolvedRelativeTargetAt === ze.timestamp && (l = !1),
            l)
                return;
            const {layout: u, layoutId: c} = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation),
            this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(u || c))
                return;
            Vt(this.layoutCorrected, this.layout.layoutBox);
            const d = this.treeScale.x
              , f = this.treeScale.y;
            k2(this.layoutCorrected, this.treeScale, this.path, a),
            o.layout && !o.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (o.target = o.layout.layoutBox,
            o.targetWithTransforms = je());
            const {target: h} = o;
            if (!h) {
                this.prevProjectionDelta && (this.createProjectionDeltas(),
                this.scheduleRender());
                return
            }
            !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (jg(this.prevProjectionDelta.x, this.projectionDelta.x),
            jg(this.prevProjectionDelta.y, this.projectionDelta.y)),
            oo(this.projectionDelta, this.layoutCorrected, h, this.latestValues),
            (this.treeScale.x !== d || this.treeScale.y !== f || !Ug(this.projectionDelta.x, this.prevProjectionDelta.x) || !Ug(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0,
            this.scheduleRender(),
            this.notifyListeners("projectionUpdate", h))
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(o=!0) {
            var a;
            if ((a = this.options.visualElement) == null || a.scheduleRender(),
            o) {
                const l = this.getStack();
                l && l.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = Os(),
            this.projectionDelta = Os(),
            this.projectionDeltaWithTransform = Os()
        }
        setAnimationOrigin(o, a=!1) {
            const l = this.snapshot
              , u = l ? l.latestValues : {}
              , c = {
                ...this.latestValues
            }
              , d = Os();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0),
            this.attemptToResolveRelativeTarget = !a;
            const f = je()
              , h = l ? l.source : void 0
              , v = this.layout ? this.layout.source : void 0
              , g = h !== v
              , w = this.getStack()
              , m = !w || w.members.length <= 1
              , p = !!(g && !m && this.options.crossfade === !0 && !this.path.some(Cj));
            this.animationProgress = 0;
            let y;
            this.mixTargetDelta = S => {
                const C = S / 1e3;
                Yg(d.x, o.x, C),
                Yg(d.y, o.y, C),
                this.setTargetDelta(d),
                this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Il(f, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
                Sj(this.relativeTarget, this.relativeTargetOrigin, f, C),
                y && J2(this.relativeTarget, y) && (this.isProjectionDirty = !1),
                y || (y = je()),
                Vt(y, this.relativeTarget)),
                g && (this.animationValues = c,
                nj(c, u, this.latestValues, C, p, m)),
                this.root.scheduleUpdateProjection(),
                this.scheduleRender(),
                this.animationProgress = C
            }
            ,
            this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(o) {
            var a, l, u;
            this.notifyListeners("animationStart"),
            (a = this.currentAnimation) == null || a.stop(),
            (u = (l = this.resumingFrom) == null ? void 0 : l.currentAnimation) == null || u.stop(),
            this.pendingAnimation && (kr(this.pendingAnimation),
            this.pendingAnimation = void 0),
            this.pendingAnimation = he.update( () => {
                Ja.hasAnimatedSinceResize = !0,
                this.motionValue || (this.motionValue = ci(0)),
                this.motionValue.jump(0, !1),
                this.currentAnimation = ij(this.motionValue, [0, 1e3], {
                    ...o,
                    velocity: 0,
                    isSync: !0,
                    onUpdate: c => {
                        this.mixTargetDelta(c),
                        o.onUpdate && o.onUpdate(c)
                    }
                    ,
                    onStop: () => {}
                    ,
                    onComplete: () => {
                        o.onComplete && o.onComplete(),
                        this.completeAnimation()
                    }
                }),
                this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
                this.pendingAnimation = void 0
            }
            )
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0,
            this.resumingFrom.preserveOpacity = void 0);
            const o = this.getStack();
            o && o.exitAnimationComplete(),
            this.resumingFrom = this.currentAnimation = this.animationValues = void 0,
            this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(cj),
            this.currentAnimation.stop()),
            this.completeAnimation()
        }
        applyTransformsToTarget() {
            const o = this.getLead();
            let {targetWithTransforms: a, target: l, layout: u, latestValues: c} = o;
            if (!(!a || !l || !u)) {
                if (this !== o && this.layout && u && db(this.options.animationType, this.layout.layoutBox, u.layoutBox)) {
                    l = this.target || je();
                    const d = tt(this.layout.layoutBox.x);
                    l.x.min = o.target.x.min,
                    l.x.max = l.x.min + d;
                    const f = tt(this.layout.layoutBox.y);
                    l.y.min = o.target.y.min,
                    l.y.max = l.y.min + f
                }
                Vt(a, l),
                Ls(a, c),
                oo(this.projectionDeltaWithTransform, this.layoutCorrected, a, c)
            }
        }
        registerSharedNode(o, a) {
            this.sharedNodes.has(o) || this.sharedNodes.set(o, new uj),
            this.sharedNodes.get(o).add(a);
            const u = a.options.initialPromotionConfig;
            a.promote({
                transition: u ? u.transition : void 0,
                preserveFollowOpacity: u && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(a) : void 0
            })
        }
        isLead() {
            const o = this.getStack();
            return o ? o.lead === this : !0
        }
        getLead() {
            var a;
            const {layoutId: o} = this.options;
            return o ? ((a = this.getStack()) == null ? void 0 : a.lead) || this : this
        }
        getPrevLead() {
            var a;
            const {layoutId: o} = this.options;
            return o ? (a = this.getStack()) == null ? void 0 : a.prevLead : void 0
        }
        getStack() {
            const {layoutId: o} = this.options;
            if (o)
                return this.root.sharedNodes.get(o)
        }
        promote({needsReset: o, transition: a, preserveFollowOpacity: l}={}) {
            const u = this.getStack();
            u && u.promote(this, l),
            o && (this.projectionDelta = void 0,
            this.needsReset = !0),
            a && this.setOptions({
                transition: a
            })
        }
        relegate() {
            const o = this.getStack();
            return o ? o.relegate(this) : !1
        }
        resetSkewAndRotation() {
            const {visualElement: o} = this.options;
            if (!o)
                return;
            let a = !1;
            const {latestValues: l} = o;
            if ((l.z || l.rotate || l.rotateX || l.rotateY || l.rotateZ || l.skewX || l.skewY) && (a = !0),
            !a)
                return;
            const u = {};
            l.z && gc("z", o, u, this.animationValues);
            for (let c = 0; c < mc.length; c++)
                gc(`rotate${mc[c]}`, o, u, this.animationValues),
                gc(`skew${mc[c]}`, o, u, this.animationValues);
            o.render();
            for (const c in u)
                o.setStaticValue(c, u[c]),
                this.animationValues && (this.animationValues[c] = u[c]);
            o.scheduleRender()
        }
        applyProjectionStyles(o, a) {
            if (!this.instance || this.isSVG)
                return;
            if (!this.isVisible) {
                o.visibility = "hidden";
                return
            }
            const l = this.getTransformTemplate();
            if (this.needsReset) {
                this.needsReset = !1,
                o.visibility = "",
                o.opacity = "",
                o.pointerEvents = qa(a == null ? void 0 : a.pointerEvents) || "",
                o.transform = l ? l(this.latestValues, "") : "none";
                return
            }
            const u = this.getLead();
            if (!this.projectionDelta || !this.layout || !u.target) {
                this.options.layoutId && (o.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1,
                o.pointerEvents = qa(a == null ? void 0 : a.pointerEvents) || ""),
                this.hasProjected && !Ir(this.latestValues) && (o.transform = l ? l({}, "") : "none",
                this.hasProjected = !1);
                return
            }
            o.visibility = "";
            const c = u.animationValues || u.latestValues;
            this.applyTransformsToTarget();
            let d = ej(this.projectionDeltaWithTransform, this.treeScale, c);
            l && (d = l(c, d)),
            o.transform = d;
            const {x: f, y: h} = this.projectionDelta;
            o.transformOrigin = `${f.origin * 100}% ${h.origin * 100}% 0`,
            u.animationValues ? o.opacity = u === this ? c.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : c.opacityExit : o.opacity = u === this ? c.opacity !== void 0 ? c.opacity : "" : c.opacityExit !== void 0 ? c.opacityExit : 0;
            for (const v in Jd) {
                if (c[v] === void 0)
                    continue;
                const {correct: g, applyTo: w, isCSSVariable: m} = Jd[v]
                  , p = d === "none" ? c[v] : g(c[v], u);
                if (w) {
                    const y = w.length;
                    for (let S = 0; S < y; S++)
                        o[w[S]] = p
                } else
                    m ? this.options.visualElement.renderState.vars[v] = p : o[v] = p
            }
            this.options.layoutId && (o.pointerEvents = u === this ? qa(a == null ? void 0 : a.pointerEvents) || "" : "none")
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(o => {
                var a;
                return (a = o.currentAnimation) == null ? void 0 : a.stop()
            }
            ),
            this.root.nodes.forEach(Gg),
            this.root.sharedNodes.clear()
        }
    }
}
function fj(e) {
    e.updateLayout()
}
function hj(e) {
    var n;
    const t = ((n = e.resumeFrom) == null ? void 0 : n.snapshot) || e.snapshot;
    if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
        const {layoutBox: r, measuredBox: s} = e.layout
          , {animationType: i} = e.options
          , o = t.source !== e.layout.source;
        if (i === "size")
            nn(d => {
                const f = o ? t.measuredBox[d] : t.layoutBox[d]
                  , h = tt(f);
                f.min = r[d].min,
                f.max = f.min + h
            }
            );
        else if (i === "x" || i === "y") {
            const d = i === "x" ? "y" : "x";
            ef(o ? t.measuredBox[d] : t.layoutBox[d], r[d])
        } else
            db(i, t.layoutBox, r) && nn(d => {
                const f = o ? t.measuredBox[d] : t.layoutBox[d]
                  , h = tt(r[d]);
                f.max = f.min + h,
                e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0,
                e.relativeTarget[d].max = e.relativeTarget[d].min + h)
            }
            );
        const a = Os();
        oo(a, r, t.layoutBox);
        const l = Os();
        o ? oo(l, e.applyTransform(s, !0), t.measuredBox) : oo(l, r, t.layoutBox);
        const u = !ib(a);
        let c = !1;
        if (!e.resumeFrom) {
            const d = e.getClosestProjectingParent();
            if (d && !d.resumeFrom) {
                const {snapshot: f, layout: h} = d;
                if (f && h) {
                    const v = je();
                    Il(v, t.layoutBox, f.layoutBox);
                    const g = je();
                    Il(g, r, h.layoutBox),
                    ob(v, g) || (c = !0),
                    d.options.layoutRoot && (e.relativeTarget = g,
                    e.relativeTargetOrigin = v,
                    e.relativeParent = d)
                }
            }
        }
        e.notifyListeners("didUpdate", {
            layout: r,
            snapshot: t,
            delta: l,
            layoutDelta: a,
            hasLayoutChanged: u,
            hasRelativeLayoutChanged: c
        })
    } else if (e.isLead()) {
        const {onExitComplete: r} = e.options;
        r && r()
    }
    e.options.transition = void 0
}
function pj(e) {
    e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
    e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)),
    e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty))
}
function mj(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
}
function gj(e) {
    e.clearSnapshot()
}
function Gg(e) {
    e.clearMeasurements()
}
function Zg(e) {
    e.isLayoutDirty = !1
}
function yj(e) {
    const {visualElement: t} = e.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
    e.resetTransform()
}
function Qg(e) {
    e.finishAnimation(),
    e.targetDelta = e.relativeTarget = e.target = void 0,
    e.isProjectionDirty = !0
}
function vj(e) {
    e.resolveTargetDelta()
}
function xj(e) {
    e.calcProjection()
}
function wj(e) {
    e.resetSkewAndRotation()
}
function bj(e) {
    e.removeLeadSnapshot()
}
function Yg(e, t, n) {
    e.translate = be(t.translate, 0, n),
    e.scale = be(t.scale, 1, n),
    e.origin = t.origin,
    e.originPoint = t.originPoint
}
function Xg(e, t, n, r) {
    e.min = be(t.min, n.min, r),
    e.max = be(t.max, n.max, r)
}
function Sj(e, t, n, r) {
    Xg(e.x, t.x, n.x, r),
    Xg(e.y, t.y, n.y, r)
}
function Cj(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0
}
const kj = {
    duration: .45,
    ease: [.4, 0, .1, 1]
}
  , qg = e => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e)
  , Jg = qg("applewebkit/") && !qg("chrome/") ? Math.round : Rt;
function ey(e) {
    e.min = Jg(e.min),
    e.max = Jg(e.max)
}
function Tj(e) {
    ey(e.x),
    ey(e.y)
}
function db(e, t, n) {
    return e === "position" || e === "preserve-aspect" && !Z2(Bg(t), Bg(n), .2)
}
function Ej(e) {
    var t;
    return e !== e.root && ((t = e.scroll) == null ? void 0 : t.wasRoot)
}
const Pj = cb({
    attachResizeListener: (e, t) => Do(e, "resize", t),
    measureScroll: () => {
        var e, t;
        return {
            x: document.documentElement.scrollLeft || ((e = document.body) == null ? void 0 : e.scrollLeft) || 0,
            y: document.documentElement.scrollTop || ((t = document.body) == null ? void 0 : t.scrollTop) || 0
        }
    }
    ,
    checkIsScrollRoot: () => !0
})
  , yc = {
    current: void 0
}
  , fb = cb({
    measureScroll: e => ({
        x: e.scrollLeft,
        y: e.scrollTop
    }),
    defaultParent: () => {
        if (!yc.current) {
            const e = new Pj({});
            e.mount(window),
            e.setOptions({
                layoutScroll: !0
            }),
            yc.current = e
        }
        return yc.current
    }
    ,
    resetTransform: (e, t) => {
        e.style.transform = t !== void 0 ? t : "none"
    }
    ,
    checkIsScrollRoot: e => window.getComputedStyle(e).position === "fixed"
})
  , Qh = b.createContext({
    transformPagePoint: e => e,
    isStatic: !1,
    reducedMotion: "never"
});
function ty(e, t) {
    if (typeof e == "function")
        return e(t);
    e != null && (e.current = t)
}
function _j(...e) {
    return t => {
        let n = !1;
        const r = e.map(s => {
            const i = ty(s, t);
            return !n && typeof i == "function" && (n = !0),
            i
        }
        );
        if (n)
            return () => {
                for (let s = 0; s < r.length; s++) {
                    const i = r[s];
                    typeof i == "function" ? i() : ty(e[s], null)
                }
            }
    }
}
function Rj(...e) {
    return b.useCallback(_j(...e), e)
}
class Aj extends b.Component {
    getSnapshotBeforeUpdate(t) {
        const n = this.props.childRef.current;
        if (Za(n) && t.isPresent && !this.props.isPresent && this.props.pop !== !1) {
            const r = n.offsetParent
              , s = Za(r) && r.offsetWidth || 0
              , i = Za(r) && r.offsetHeight || 0
              , o = getComputedStyle(n)
              , a = this.props.sizeRef.current;
            a.height = parseFloat(o.height),
            a.width = parseFloat(o.width),
            a.top = n.offsetTop,
            a.left = n.offsetLeft,
            a.right = s - a.width - a.left,
            a.bottom = i - a.height - a.top
        }
        return null
    }
    componentDidUpdate() {}
    render() {
        return this.props.children
    }
}
function Nj({children: e, isPresent: t, anchorX: n, anchorY: r, root: s, pop: i}) {
    var f;
    const o = b.useId()
      , a = b.useRef(null)
      , l = b.useRef({
        width: 0,
        height: 0,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0
    })
      , {nonce: u} = b.useContext(Qh)
      , c = ((f = e.props) == null ? void 0 : f.ref) ?? (e == null ? void 0 : e.ref)
      , d = Rj(a, c);
    return b.useInsertionEffect( () => {
        const {width: h, height: v, top: g, left: w, right: m, bottom: p} = l.current;
        if (t || i === !1 || !a.current || !h || !v)
            return;
        const y = n === "left" ? `left: ${w}` : `right: ${m}`
          , S = r === "bottom" ? `bottom: ${p}` : `top: ${g}`;
        a.current.dataset.motionPopId = o;
        const C = document.createElement("style");
        u && (C.nonce = u);
        const k = s ?? document.head;
        return k.appendChild(C),
        C.sheet && C.sheet.insertRule(`
          [data-motion-pop-id="${o}"] {
            position: absolute !important;
            width: ${h}px !important;
            height: ${v}px !important;
            ${y}px !important;
            ${S}px !important;
          }
        `),
        () => {
            var T;
            (T = a.current) == null || T.removeAttribute("data-motion-pop-id"),
            k.contains(C) && k.removeChild(C)
        }
    }
    , [t]),
    x.jsx(Aj, {
        isPresent: t,
        childRef: a,
        sizeRef: l,
        pop: i,
        children: i === !1 ? e : b.cloneElement(e, {
            ref: d
        })
    })
}
const jj = ({children: e, initial: t, isPresent: n, onExitComplete: r, custom: s, presenceAffectsLayout: i, mode: o, anchorX: a, anchorY: l, root: u}) => {
    const c = Ch(Mj)
      , d = b.useId();
    let f = !0
      , h = b.useMemo( () => (f = !1,
    {
        id: d,
        initial: t,
        isPresent: n,
        custom: s,
        onExitComplete: v => {
            c.set(v, !0);
            for (const g of c.values())
                if (!g)
                    return;
            r && r()
        }
        ,
        register: v => (c.set(v, !1),
        () => c.delete(v))
    }), [n, c, r]);
    return i && f && (h = {
        ...h
    }),
    b.useMemo( () => {
        c.forEach( (v, g) => c.set(g, !1))
    }
    , [n]),
    b.useEffect( () => {
        !n && !c.size && r && r()
    }
    , [n]),
    e = x.jsx(Nj, {
        pop: o === "popLayout",
        isPresent: n,
        anchorX: a,
        anchorY: l,
        root: u,
        children: e
    }),
    x.jsx(yu.Provider, {
        value: h,
        children: e
    })
}
;
function Mj() {
    return new Map
}
function hb(e=!0) {
    const t = b.useContext(yu);
    if (t === null)
        return [!0, null];
    const {isPresent: n, onExitComplete: r, register: s} = t
      , i = b.useId();
    b.useEffect( () => {
        if (e)
            return s(i)
    }
    , [e]);
    const o = b.useCallback( () => e && r && r(i), [i, r, e]);
    return !n && r ? [!1, o] : [!0]
}
const _a = e => e.key || "";
function ny(e) {
    const t = [];
    return b.Children.forEach(e, n => {
        b.isValidElement(n) && t.push(n)
    }
    ),
    t
}
const Oj = ({children: e, custom: t, initial: n=!0, onExitComplete: r, presenceAffectsLayout: s=!0, mode: i="sync", propagate: o=!1, anchorX: a="left", anchorY: l="top", root: u}) => {
    const [c,d] = hb(o)
      , f = b.useMemo( () => ny(e), [e])
      , h = o && !c ? [] : f.map(_a)
      , v = b.useRef(!0)
      , g = b.useRef(f)
      , w = Ch( () => new Map)
      , m = b.useRef(new Set)
      , [p,y] = b.useState(f)
      , [S,C] = b.useState(f);
    $w( () => {
        v.current = !1,
        g.current = f;
        for (let E = 0; E < S.length; E++) {
            const N = _a(S[E]);
            h.includes(N) ? (w.delete(N),
            m.current.delete(N)) : w.get(N) !== !0 && w.set(N, !1)
        }
    }
    , [S, h.length, h.join("-")]);
    const k = [];
    if (f !== p) {
        let E = [...f];
        for (let N = 0; N < S.length; N++) {
            const _ = S[N]
              , V = _a(_);
            h.includes(V) || (E.splice(N, 0, _),
            k.push(_))
        }
        return i === "wait" && k.length && (E = k),
        C(ny(E)),
        y(f),
        null
    }
    const {forceRender: T} = b.useContext(Sh);
    return x.jsx(x.Fragment, {
        children: S.map(E => {
            const N = _a(E)
              , _ = o && !c ? !1 : f === S || h.includes(N)
              , V = () => {
                if (m.current.has(N))
                    return;
                if (w.has(N))
                    m.current.add(N),
                    w.set(N, !0);
                else
                    return;
                let L = !0;
                w.forEach(G => {
                    G || (L = !1)
                }
                ),
                L && (T == null || T(),
                C(g.current),
                o && (d == null || d()),
                r && r())
            }
            ;
            return x.jsx(jj, {
                isPresent: _,
                initial: !v.current || n ? void 0 : !1,
                custom: t,
                presenceAffectsLayout: s,
                mode: i,
                root: u,
                onExitComplete: _ ? void 0 : V,
                anchorX: a,
                anchorY: l,
                children: E
            }, N)
        }
        )
    })
}
  , pb = b.createContext({
    strict: !1
})
  , ry = {
    animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"]
};
let sy = !1;
function Dj() {
    if (sy)
        return;
    const e = {};
    for (const t in ry)
        e[t] = {
            isEnabled: n => ry[t].some(r => !!n[r])
        };
    U1(e),
    sy = !0
}
function mb() {
    return Dj(),
    w2()
}
function Lj(e) {
    const t = mb();
    for (const n in e)
        t[n] = {
            ...t[n],
            ...e[n]
        };
    U1(t)
}
const Ij = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);
function Vl(e) {
    return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || Ij.has(e)
}
let gb = e => !Vl(e);
function Vj(e) {
    typeof e == "function" && (gb = t => t.startsWith("on") ? !Vl(t) : e(t))
}
try {
    Vj(require("@emotion/is-prop-valid").default)
} catch {}
function Fj(e, t, n) {
    const r = {};
    for (const s in e)
        s === "values" && typeof e.values == "object" || $e(e[s]) || (gb(s) || n === !0 && Vl(s) || !t && !Vl(s) || e.draggable && s.startsWith("onDrag")) && (r[s] = e[s]);
    return r
}
const bu = b.createContext({});
function zj(e, t) {
    if (wu(e)) {
        const {initial: n, animate: r} = e;
        return {
            initial: n === !1 || Oo(n) ? n : void 0,
            animate: Oo(r) ? r : void 0
        }
    }
    return e.inherit !== !1 ? t : {}
}
function $j(e) {
    const {initial: t, animate: n} = zj(e, b.useContext(bu));
    return b.useMemo( () => ({
        initial: t,
        animate: n
    }), [iy(t), iy(n)])
}
function iy(e) {
    return Array.isArray(e) ? e.join(" ") : e
}
const Yh = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
});
function yb(e, t, n) {
    for (const r in t)
        !$e(t[r]) && !Y1(r, n) && (e[r] = t[r])
}
function Bj({transformTemplate: e}, t) {
    return b.useMemo( () => {
        const n = Yh();
        return Gh(n, t, e),
        Object.assign({}, n.vars, n.style)
    }
    , [t])
}
function Uj(e, t) {
    const n = e.style || {}
      , r = {};
    return yb(r, n, e),
    Object.assign(r, Bj(e, t)),
    r
}
function Wj(e, t) {
    const n = {}
      , r = Uj(e, t);
    return e.drag && e.dragListener !== !1 && (n.draggable = !1,
    r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none",
    r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`),
    e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0),
    n.style = r,
    n
}
const vb = () => ({
    ...Yh(),
    attrs: {}
});
function Hj(e, t, n, r) {
    const s = b.useMemo( () => {
        const i = vb();
        return X1(i, t, J1(r), e.transformTemplate, e.style),
        {
            ...i.attrs,
            style: {
                ...i.style
            }
        }
    }
    , [t]);
    if (e.style) {
        const i = {};
        yb(i, e.style, e),
        s.style = {
            ...i,
            ...s.style
        }
    }
    return s
}
const Kj = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
function Xh(e) {
    return typeof e != "string" || e.includes("-") ? !1 : !!(Kj.indexOf(e) > -1 || /[A-Z]/u.test(e))
}
function Gj(e, t, n, {latestValues: r}, s, i=!1, o) {
    const l = (o ?? Xh(e) ? Hj : Wj)(t, r, s, e)
      , u = Fj(t, typeof e == "string", i)
      , c = e !== b.Fragment ? {
        ...u,
        ...l,
        ref: n
    } : {}
      , {children: d} = t
      , f = b.useMemo( () => $e(d) ? d.get() : d, [d]);
    return b.createElement(e, {
        ...c,
        children: f
    })
}
function Zj({scrapeMotionValuesFromProps: e, createRenderState: t}, n, r, s) {
    return {
        latestValues: Qj(n, r, s, e),
        renderState: t()
    }
}
function Qj(e, t, n, r) {
    const s = {}
      , i = r(e, {});
    for (const f in i)
        s[f] = qa(i[f]);
    let {initial: o, animate: a} = e;
    const l = wu(e)
      , u = $1(e);
    t && u && !l && e.inherit !== !1 && (o === void 0 && (o = t.initial),
    a === void 0 && (a = t.animate));
    let c = n ? n.initial === !1 : !1;
    c = c || o === !1;
    const d = c ? a : o;
    if (d && typeof d != "boolean" && !xu(d)) {
        const f = Array.isArray(d) ? d : [d];
        for (let h = 0; h < f.length; h++) {
            const v = Fh(e, f[h]);
            if (v) {
                const {transitionEnd: g, transition: w, ...m} = v;
                for (const p in m) {
                    let y = m[p];
                    if (Array.isArray(y)) {
                        const S = c ? y.length - 1 : 0;
                        y = y[S]
                    }
                    y !== null && (s[p] = y)
                }
                for (const p in g)
                    s[p] = g[p]
            }
        }
    }
    return s
}
const xb = e => (t, n) => {
    const r = b.useContext(bu)
      , s = b.useContext(yu)
      , i = () => Zj(e, t, r, s);
    return n ? i() : Ch(i)
}
  , Yj = xb({
    scrapeMotionValuesFromProps: Zh,
    createRenderState: Yh
})
  , Xj = xb({
    scrapeMotionValuesFromProps: eb,
    createRenderState: vb
})
  , qj = Symbol.for("motionComponentSymbol");
function Jj(e, t, n) {
    const r = b.useRef(n);
    b.useInsertionEffect( () => {
        r.current = n
    }
    );
    const s = b.useRef(null);
    return b.useCallback(i => {
        var a;
        i && ((a = e.onMount) == null || a.call(e, i));
        const o = r.current;
        if (typeof o == "function")
            if (i) {
                const l = o(i);
                typeof l == "function" && (s.current = l)
            } else
                s.current ? (s.current(),
                s.current = null) : o(i);
        else
            o && (o.current = i);
        t && (i ? t.mount(i) : t.unmount())
    }
    , [t])
}
const wb = b.createContext({});
function vs(e) {
    return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current")
}
function eM(e, t, n, r, s, i) {
    var y, S;
    const {visualElement: o} = b.useContext(bu)
      , a = b.useContext(pb)
      , l = b.useContext(yu)
      , u = b.useContext(Qh)
      , c = u.reducedMotion
      , d = u.skipAnimations
      , f = b.useRef(null)
      , h = b.useRef(!1);
    r = r || a.renderer,
    !f.current && r && (f.current = r(e, {
        visualState: t,
        parent: o,
        props: n,
        presenceContext: l,
        blockInitialAnimation: l ? l.initial === !1 : !1,
        reducedMotionConfig: c,
        skipAnimations: d,
        isSVG: i
    }),
    h.current && f.current && (f.current.manuallyAnimateOnMount = !0));
    const v = f.current
      , g = b.useContext(wb);
    v && !v.projection && s && (v.type === "html" || v.type === "svg") && tM(f.current, n, s, g);
    const w = b.useRef(!1);
    b.useInsertionEffect( () => {
        v && w.current && v.update(n, l)
    }
    );
    const m = n[_1]
      , p = b.useRef(!!m && typeof window < "u" && !((y = window.MotionHandoffIsComplete) != null && y.call(window, m)) && ((S = window.MotionHasOptimisedAnimation) == null ? void 0 : S.call(window, m)));
    return $w( () => {
        h.current = !0,
        v && (w.current = !0,
        window.MotionIsMounted = !0,
        v.updateFeatures(),
        v.scheduleRenderMicrotask(),
        p.current && v.animationState && v.animationState.animateChanges())
    }
    ),
    b.useEffect( () => {
        v && (!p.current && v.animationState && v.animationState.animateChanges(),
        p.current && (queueMicrotask( () => {
            var C;
            (C = window.MotionHandoffMarkAsComplete) == null || C.call(window, m)
        }
        ),
        p.current = !1),
        v.enteringChildren = void 0)
    }
    ),
    v
}
function tM(e, t, n, r) {
    const {layoutId: s, layout: i, drag: o, dragConstraints: a, layoutScroll: l, layoutRoot: u, layoutCrossfade: c} = t;
    e.projection = new n(e.latestValues,t["data-framer-portal-id"] ? void 0 : bb(e.parent)),
    e.projection.setOptions({
        layoutId: s,
        layout: i,
        alwaysMeasureLayout: !!o || a && vs(a),
        visualElement: e,
        animationType: typeof i == "string" ? i : "both",
        initialPromotionConfig: r,
        crossfade: c,
        layoutScroll: l,
        layoutRoot: u
    })
}
function bb(e) {
    if (e)
        return e.options.allowProjection !== !1 ? e.projection : bb(e.parent)
}
function vc(e, {forwardMotionProps: t=!1, type: n}={}, r, s) {
    r && Lj(r);
    const i = n ? n === "svg" : Xh(e)
      , o = i ? Xj : Yj;
    function a(u, c) {
        let d;
        const f = {
            ...b.useContext(Qh),
            ...u,
            layoutId: nM(u)
        }
          , {isStatic: h} = f
          , v = $j(u)
          , g = o(u, h);
        if (!h && typeof window < "u") {
            rM();
            const w = sM(f);
            d = w.MeasureLayout,
            v.visualElement = eM(e, g, f, s, w.ProjectionNode, i)
        }
        return x.jsxs(bu.Provider, {
            value: v,
            children: [d && v.visualElement ? x.jsx(d, {
                visualElement: v.visualElement,
                ...f
            }) : null, Gj(e, u, Jj(g, v.visualElement, c), g, h, t, i)]
        })
    }
    a.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
    const l = b.forwardRef(a);
    return l[qj] = e,
    l
}
function nM({layoutId: e}) {
    const t = b.useContext(Sh).id;
    return t && e !== void 0 ? t + "-" + e : e
}
function rM(e, t) {
    b.useContext(pb).strict
}
function sM(e) {
    const t = mb()
      , {drag: n, layout: r} = t;
    if (!n && !r)
        return {};
    const s = {
        ...n,
        ...r
    };
    return {
        MeasureLayout: n != null && n.isEnabled(e) || r != null && r.isEnabled(e) ? s.MeasureLayout : void 0,
        ProjectionNode: s.ProjectionNode
    }
}
function iM(e, t) {
    if (typeof Proxy > "u")
        return vc;
    const n = new Map
      , r = (i, o) => vc(i, o, e, t)
      , s = (i, o) => r(i, o);
    return new Proxy(s,{
        get: (i, o) => o === "create" ? r : (n.has(o) || n.set(o, vc(o, void 0, e, t)),
        n.get(o))
    })
}
const oM = (e, t) => t.isSVG ?? Xh(e) ? new I2(t) : new N2(t,{
    allowProjection: e !== b.Fragment
});
class aM extends Ar {
    constructor(t) {
        super(t),
        t.animationState || (t.animationState = B2(t))
    }
    updateAnimationControlsSubscription() {
        const {animate: t} = this.node.getProps();
        xu(t) && (this.unmountControls = t.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {animate: t} = this.node.getProps()
          , {animate: n} = this.node.prevProps || {};
        t !== n && this.updateAnimationControlsSubscription()
    }
    unmount() {
        var t;
        this.node.animationState.reset(),
        (t = this.unmountControls) == null || t.call(this)
    }
}
let lM = 0;
class uM extends Ar {
    constructor() {
        super(...arguments),
        this.id = lM++,
        this.isExitComplete = !1
    }
    update() {
        var i;
        if (!this.node.presenceContext)
            return;
        const {isPresent: t, onExitComplete: n} = this.node.presenceContext
          , {isPresent: r} = this.node.prevPresenceContext || {};
        if (!this.node.animationState || t === r)
            return;
        if (t && r === !1) {
            if (this.isExitComplete) {
                const {initial: o, custom: a} = this.node.getProps();
                if (typeof o == "string") {
                    const l = qr(this.node, o, a);
                    if (l) {
                        const {transition: u, transitionEnd: c, ...d} = l;
                        for (const f in d)
                            (i = this.node.getValue(f)) == null || i.jump(d[f])
                    }
                }
                this.node.animationState.reset(),
                this.node.animationState.animateChanges()
            } else
                this.node.animationState.setActive("exit", !1);
            this.isExitComplete = !1;
            return
        }
        const s = this.node.animationState.setActive("exit", !t);
        n && !t && s.then( () => {
            this.isExitComplete = !0,
            n(this.id)
        }
        )
    }
    mount() {
        const {register: t, onExitComplete: n} = this.node.presenceContext || {};
        n && n(this.id),
        t && (this.unmount = t(this.id))
    }
    unmount() {}
}
const cM = {
    animation: {
        Feature: aM
    },
    exit: {
        Feature: uM
    }
};
function Jo(e) {
    return {
        point: {
            x: e.pageX,
            y: e.pageY
        }
    }
}
const dM = e => t => Uh(t) && e(t, Jo(t));
function ao(e, t, n, r) {
    return Do(e, t, dM(n), r)
}
const Sb = ({current: e}) => e ? e.ownerDocument.defaultView : null
  , oy = (e, t) => Math.abs(e - t);
function fM(e, t) {
    const n = oy(e.x, t.x)
      , r = oy(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2)
}
const ay = new Set(["auto", "scroll"]);
class Cb {
    constructor(t, n, {transformPagePoint: r, contextWindow: s=window, dragSnapToOrigin: i=!1, distanceThreshold: o=3, element: a}={}) {
        if (this.startEvent = null,
        this.lastMoveEvent = null,
        this.lastMoveEventInfo = null,
        this.lastRawMoveEventInfo = null,
        this.handlers = {},
        this.contextWindow = window,
        this.scrollPositions = new Map,
        this.removeScrollListeners = null,
        this.onElementScroll = h => {
            this.handleScroll(h.target)
        }
        ,
        this.onWindowScroll = () => {
            this.handleScroll(window)
        }
        ,
        this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Ra(this.lastRawMoveEventInfo, this.transformPagePoint));
            const h = xc(this.lastMoveEventInfo, this.history)
              , v = this.startEvent !== null
              , g = fM(h.offset, {
                x: 0,
                y: 0
            }) >= this.distanceThreshold;
            if (!v && !g)
                return;
            const {point: w} = h
              , {timestamp: m} = ze;
            this.history.push({
                ...w,
                timestamp: m
            });
            const {onStart: p, onMove: y} = this.handlers;
            v || (p && p(this.lastMoveEvent, h),
            this.startEvent = this.lastMoveEvent),
            y && y(this.lastMoveEvent, h)
        }
        ,
        this.handlePointerMove = (h, v) => {
            this.lastMoveEvent = h,
            this.lastRawMoveEventInfo = v,
            this.lastMoveEventInfo = Ra(v, this.transformPagePoint),
            he.update(this.updatePoint, !0)
        }
        ,
        this.handlePointerUp = (h, v) => {
            this.end();
            const {onEnd: g, onSessionEnd: w, resumeAnimation: m} = this.handlers;
            if ((this.dragSnapToOrigin || !this.startEvent) && m && m(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const p = xc(h.type === "pointercancel" ? this.lastMoveEventInfo : Ra(v, this.transformPagePoint), this.history);
            this.startEvent && g && g(h, p),
            w && w(h, p)
        }
        ,
        !Uh(t))
            return;
        this.dragSnapToOrigin = i,
        this.handlers = n,
        this.transformPagePoint = r,
        this.distanceThreshold = o,
        this.contextWindow = s || window;
        const l = Jo(t)
          , u = Ra(l, this.transformPagePoint)
          , {point: c} = u
          , {timestamp: d} = ze;
        this.history = [{
            ...c,
            timestamp: d
        }];
        const {onSessionStart: f} = n;
        f && f(t, xc(u, this.history)),
        this.removeListeners = Yo(ao(this.contextWindow, "pointermove", this.handlePointerMove), ao(this.contextWindow, "pointerup", this.handlePointerUp), ao(this.contextWindow, "pointercancel", this.handlePointerUp)),
        a && this.startScrollTracking(a)
    }
    startScrollTracking(t) {
        let n = t.parentElement;
        for (; n; ) {
            const r = getComputedStyle(n);
            (ay.has(r.overflowX) || ay.has(r.overflowY)) && this.scrollPositions.set(n, {
                x: n.scrollLeft,
                y: n.scrollTop
            }),
            n = n.parentElement
        }
        this.scrollPositions.set(window, {
            x: window.scrollX,
            y: window.scrollY
        }),
        window.addEventListener("scroll", this.onElementScroll, {
            capture: !0
        }),
        window.addEventListener("scroll", this.onWindowScroll),
        this.removeScrollListeners = () => {
            window.removeEventListener("scroll", this.onElementScroll, {
                capture: !0
            }),
            window.removeEventListener("scroll", this.onWindowScroll)
        }
    }
    handleScroll(t) {
        const n = this.scrollPositions.get(t);
        if (!n)
            return;
        const r = t === window
          , s = r ? {
            x: window.scrollX,
            y: window.scrollY
        } : {
            x: t.scrollLeft,
            y: t.scrollTop
        }
          , i = {
            x: s.x - n.x,
            y: s.y - n.y
        };
        i.x === 0 && i.y === 0 || (r ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += i.x,
        this.lastMoveEventInfo.point.y += i.y) : this.history.length > 0 && (this.history[0].x -= i.x,
        this.history[0].y -= i.y),
        this.scrollPositions.set(t, s),
        he.update(this.updatePoint, !0))
    }
    updateHandlers(t) {
        this.handlers = t
    }
    end() {
        this.removeListeners && this.removeListeners(),
        this.removeScrollListeners && this.removeScrollListeners(),
        this.scrollPositions.clear(),
        kr(this.updatePoint)
    }
}
function Ra(e, t) {
    return t ? {
        point: t(e.point)
    } : e
}
function ly(e, t) {
    return {
        x: e.x - t.x,
        y: e.y - t.y
    }
}
function xc({point: e}, t) {
    return {
        point: e,
        delta: ly(e, kb(t)),
        offset: ly(e, hM(t)),
        velocity: pM(t, .1)
    }
}
function hM(e) {
    return e[0]
}
function kb(e) {
    return e[e.length - 1]
}
function pM(e, t) {
    if (e.length < 2)
        return {
            x: 0,
            y: 0
        };
    let n = e.length - 1
      , r = null;
    const s = kb(e);
    for (; n >= 0 && (r = e[n],
    !(s.timestamp - r.timestamp > dt(t))); )
        n--;
    if (!r)
        return {
            x: 0,
            y: 0
        };
    r === e[0] && e.length > 2 && s.timestamp - r.timestamp > dt(t) * 2 && (r = e[1]);
    const i = Pt(s.timestamp - r.timestamp);
    if (i === 0)
        return {
            x: 0,
            y: 0
        };
    const o = {
        x: (s.x - r.x) / i,
        y: (s.y - r.y) / i
    };
    return o.x === 1 / 0 && (o.x = 0),
    o.y === 1 / 0 && (o.y = 0),
    o
}
function mM(e, {min: t, max: n}, r) {
    return t !== void 0 && e < t ? e = r ? be(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? be(n, e, r.max) : Math.min(e, n)),
    e
}
function uy(e, t, n) {
    return {
        min: t !== void 0 ? e.min + t : void 0,
        max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
    }
}
function gM(e, {top: t, left: n, bottom: r, right: s}) {
    return {
        x: uy(e.x, n, s),
        y: uy(e.y, t, r)
    }
}
function cy(e, t) {
    let n = t.min - e.min
      , r = t.max - e.max;
    return t.max - t.min < e.max - e.min && ([n,r] = [r, n]),
    {
        min: n,
        max: r
    }
}
function yM(e, t) {
    return {
        x: cy(e.x, t.x),
        y: cy(e.y, t.y)
    }
}
function vM(e, t) {
    let n = .5;
    const r = tt(e)
      , s = tt(t);
    return s > r ? n = jo(t.min, t.max - r, e.min) : r > s && (n = jo(e.min, e.max - s, t.min)),
    mn(0, 1, n)
}
function xM(e, t) {
    const n = {};
    return t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
}
const tf = .35;
function wM(e=tf) {
    return e === !1 ? e = 0 : e === !0 && (e = tf),
    {
        x: dy(e, "left", "right"),
        y: dy(e, "top", "bottom")
    }
}
function dy(e, t, n) {
    return {
        min: fy(e, t),
        max: fy(e, n)
    }
}
function fy(e, t) {
    return typeof e == "number" ? e : e[t] || 0
}
const bM = new WeakMap;
class SM {
    constructor(t) {
        this.openDragLock = null,
        this.isDragging = !1,
        this.currentDirection = null,
        this.originPoint = {
            x: 0,
            y: 0
        },
        this.constraints = !1,
        this.hasMutatedConstraints = !1,
        this.elastic = je(),
        this.latestPointerEvent = null,
        this.latestPanInfo = null,
        this.visualElement = t
    }
    start(t, {snapToCursor: n=!1, distanceThreshold: r}={}) {
        const {presenceContext: s} = this.visualElement;
        if (s && s.isPresent === !1)
            return;
        const i = d => {
            n && this.snapToCursor(Jo(d).point),
            this.stopAnimation()
        }
          , o = (d, f) => {
            const {drag: h, dragPropagation: v, onDragStart: g} = this.getProps();
            if (h && !v && (this.openDragLock && this.openDragLock(),
            this.openDragLock = YN(h),
            !this.openDragLock))
                return;
            this.latestPointerEvent = d,
            this.latestPanInfo = f,
            this.isDragging = !0,
            this.currentDirection = null,
            this.resolveConstraints(),
            this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0,
            this.visualElement.projection.target = void 0),
            nn(m => {
                let p = this.getAxisMotionValue(m).get() || 0;
                if (fn.test(p)) {
                    const {projection: y} = this.visualElement;
                    if (y && y.layout) {
                        const S = y.layout.layoutBox[m];
                        S && (p = tt(S) * (parseFloat(p) / 100))
                    }
                }
                this.originPoint[m] = p
            }
            ),
            g && he.update( () => g(d, f), !1, !0),
            Kd(this.visualElement, "transform");
            const {animationState: w} = this.visualElement;
            w && w.setActive("whileDrag", !0)
        }
          , a = (d, f) => {
            this.latestPointerEvent = d,
            this.latestPanInfo = f;
            const {dragPropagation: h, dragDirectionLock: v, onDirectionLock: g, onDrag: w} = this.getProps();
            if (!h && !this.openDragLock)
                return;
            const {offset: m} = f;
            if (v && this.currentDirection === null) {
                this.currentDirection = kM(m),
                this.currentDirection !== null && g && g(this.currentDirection);
                return
            }
            this.updateAxis("x", f.point, m),
            this.updateAxis("y", f.point, m),
            this.visualElement.render(),
            w && he.update( () => w(d, f), !1, !0)
        }
          , l = (d, f) => {
            this.latestPointerEvent = d,
            this.latestPanInfo = f,
            this.stop(d, f),
            this.latestPointerEvent = null,
            this.latestPanInfo = null
        }
          , u = () => {
            const {dragSnapToOrigin: d} = this.getProps();
            (d || this.constraints) && this.startAnimation({
                x: 0,
                y: 0
            })
        }
          , {dragSnapToOrigin: c} = this.getProps();
        this.panSession = new Cb(t,{
            onSessionStart: i,
            onStart: o,
            onMove: a,
            onSessionEnd: l,
            resumeAnimation: u
        },{
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: c,
            distanceThreshold: r,
            contextWindow: Sb(this.visualElement),
            element: this.visualElement.current
        })
    }
    stop(t, n) {
        const r = t || this.latestPointerEvent
          , s = n || this.latestPanInfo
          , i = this.isDragging;
        if (this.cancel(),
        !i || !s || !r)
            return;
        const {velocity: o} = s;
        this.startAnimation(o);
        const {onDragEnd: a} = this.getProps();
        a && he.postRender( () => a(r, s))
    }
    cancel() {
        this.isDragging = !1;
        const {projection: t, animationState: n} = this.visualElement;
        t && (t.isAnimationBlocked = !1),
        this.endPanSession();
        const {dragPropagation: r} = this.getProps();
        !r && this.openDragLock && (this.openDragLock(),
        this.openDragLock = null),
        n && n.setActive("whileDrag", !1)
    }
    endPanSession() {
        this.panSession && this.panSession.end(),
        this.panSession = void 0
    }
    updateAxis(t, n, r) {
        const {drag: s} = this.getProps();
        if (!r || !Aa(t, s, this.currentDirection))
            return;
        const i = this.getAxisMotionValue(t);
        let o = this.originPoint[t] + r[t];
        this.constraints && this.constraints[t] && (o = mM(o, this.constraints[t], this.elastic[t])),
        i.set(o)
    }
    resolveConstraints() {
        var i;
        const {dragConstraints: t, dragElastic: n} = this.getProps()
          , r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (i = this.visualElement.projection) == null ? void 0 : i.layout
          , s = this.constraints;
        t && vs(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && r ? this.constraints = gM(r.layoutBox, t) : this.constraints = !1,
        this.elastic = wM(n),
        s !== this.constraints && !vs(t) && r && this.constraints && !this.hasMutatedConstraints && nn(o => {
            this.constraints !== !1 && this.getAxisMotionValue(o) && (this.constraints[o] = xM(r.layoutBox[o], this.constraints[o]))
        }
        )
    }
    resolveRefConstraints() {
        const {dragConstraints: t, onMeasureDragConstraints: n} = this.getProps();
        if (!t || !vs(t))
            return !1;
        const r = t.current;
        li(r !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
        const {projection: s} = this.visualElement;
        if (!s || !s.layout)
            return !1;
        const i = T2(r, s.root, this.visualElement.getTransformPagePoint());
        let o = yM(s.layout.layoutBox, i);
        if (n) {
            const a = n(S2(o));
            this.hasMutatedConstraints = !!a,
            a && (o = H1(a))
        }
        return o
    }
    startAnimation(t) {
        const {drag: n, dragMomentum: r, dragElastic: s, dragTransition: i, dragSnapToOrigin: o, onDragTransitionEnd: a} = this.getProps()
          , l = this.constraints || {}
          , u = nn(c => {
            if (!Aa(c, n, this.currentDirection))
                return;
            let d = l && l[c] || {};
            (o === !0 || o === c) && (d = {
                min: 0,
                max: 0
            });
            const f = s ? 200 : 1e6
              , h = s ? 40 : 1e7
              , v = {
                type: "inertia",
                velocity: r ? t[c] : 0,
                bounceStiffness: f,
                bounceDamping: h,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...i,
                ...d
            };
            return this.startAxisValueAnimation(c, v)
        }
        );
        return Promise.all(u).then(a)
    }
    startAxisValueAnimation(t, n) {
        const r = this.getAxisMotionValue(t);
        return Kd(this.visualElement, t),
        r.start(Vh(t, r, 0, n, this.visualElement, !1))
    }
    stopAnimation() {
        nn(t => this.getAxisMotionValue(t).stop())
    }
    getAxisMotionValue(t) {
        const n = `_drag${t.toUpperCase()}`
          , r = this.visualElement.getProps()
          , s = r[n];
        return s || this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    }
    snapToCursor(t) {
        nn(n => {
            const {drag: r} = this.getProps();
            if (!Aa(n, r, this.currentDirection))
                return;
            const {projection: s} = this.visualElement
              , i = this.getAxisMotionValue(n);
            if (s && s.layout) {
                const {min: o, max: a} = s.layout.layoutBox[n]
                  , l = i.get() || 0;
                i.set(t[n] - be(o, a, .5) + l)
            }
        }
        )
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current)
            return;
        const {drag: t, dragConstraints: n} = this.getProps()
          , {projection: r} = this.visualElement;
        if (!vs(n) || !r || !this.constraints)
            return;
        this.stopAnimation();
        const s = {
            x: 0,
            y: 0
        };
        nn(o => {
            const a = this.getAxisMotionValue(o);
            if (a && this.constraints !== !1) {
                const l = a.get();
                s[o] = vM({
                    min: l,
                    max: l
                }, this.constraints[o])
            }
        }
        );
        const {transformTemplate: i} = this.visualElement.getProps();
        this.visualElement.current.style.transform = i ? i({}, "") : "none",
        r.root && r.root.updateScroll(),
        r.updateLayout(),
        this.constraints = !1,
        this.resolveConstraints(),
        nn(o => {
            if (!Aa(o, t, null))
                return;
            const a = this.getAxisMotionValue(o)
              , {min: l, max: u} = this.constraints[o];
            a.set(be(l, u, s[o]))
        }
        ),
        this.visualElement.render()
    }
    addListeners() {
        if (!this.visualElement.current)
            return;
        bM.set(this.visualElement, this);
        const t = this.visualElement.current
          , n = ao(t, "pointerdown", u => {
            const {drag: c, dragListener: d=!0} = this.getProps()
              , f = u.target
              , h = f !== t && n2(f);
            c && d && !h && this.start(u)
        }
        );
        let r;
        const s = () => {
            const {dragConstraints: u} = this.getProps();
            vs(u) && u.current && (this.constraints = this.resolveRefConstraints(),
            r || (r = CM(t, u.current, () => this.scalePositionWithinConstraints())))
        }
          , {projection: i} = this.visualElement
          , o = i.addEventListener("measure", s);
        i && !i.layout && (i.root && i.root.updateScroll(),
        i.updateLayout()),
        he.read(s);
        const a = Do(window, "resize", () => this.scalePositionWithinConstraints())
          , l = i.addEventListener("didUpdate", ({delta: u, hasLayoutChanged: c}) => {
            this.isDragging && c && (nn(d => {
                const f = this.getAxisMotionValue(d);
                f && (this.originPoint[d] += u[d].translate,
                f.set(f.get() + u[d].translate))
            }
            ),
            this.visualElement.render())
        }
        );
        return () => {
            a(),
            n(),
            o(),
            l && l(),
            r && r()
        }
    }
    getProps() {
        const t = this.visualElement.getProps()
          , {drag: n=!1, dragDirectionLock: r=!1, dragPropagation: s=!1, dragConstraints: i=!1, dragElastic: o=tf, dragMomentum: a=!0} = t;
        return {
            ...t,
            drag: n,
            dragDirectionLock: r,
            dragPropagation: s,
            dragConstraints: i,
            dragElastic: o,
            dragMomentum: a
        }
    }
}
function hy(e) {
    let t = !0;
    return () => {
        if (t) {
            t = !1;
            return
        }
        e()
    }
}
function CM(e, t, n) {
    const r = wg(e, hy(n))
      , s = wg(t, hy(n));
    return () => {
        r(),
        s()
    }
}
function Aa(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e)
}
function kM(e, t=10) {
    let n = null;
    return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"),
    n
}
class TM extends Ar {
    constructor(t) {
        super(t),
        this.removeGroupControls = Rt,
        this.removeListeners = Rt,
        this.controls = new SM(t)
    }
    mount() {
        const {dragControls: t} = this.node.getProps();
        t && (this.removeGroupControls = t.subscribe(this.controls)),
        this.removeListeners = this.controls.addListeners() || Rt
    }
    update() {
        const {dragControls: t} = this.node.getProps()
          , {dragControls: n} = this.node.prevProps || {};
        t !== n && (this.removeGroupControls(),
        t && (this.removeGroupControls = t.subscribe(this.controls)))
    }
    unmount() {
        this.removeGroupControls(),
        this.removeListeners(),
        this.controls.isDragging || this.controls.endPanSession()
    }
}
const wc = e => (t, n) => {
    e && he.update( () => e(t, n), !1, !0)
}
;
class EM extends Ar {
    constructor() {
        super(...arguments),
        this.removePointerDownListener = Rt
    }
    onPointerDown(t) {
        this.session = new Cb(t,this.createPanHandlers(),{
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: Sb(this.node)
        })
    }
    createPanHandlers() {
        const {onPanSessionStart: t, onPanStart: n, onPan: r, onPanEnd: s} = this.node.getProps();
        return {
            onSessionStart: wc(t),
            onStart: wc(n),
            onMove: wc(r),
            onEnd: (i, o) => {
                delete this.session,
                s && he.postRender( () => s(i, o))
            }
        }
    }
    mount() {
        this.removePointerDownListener = ao(this.node.current, "pointerdown", t => this.onPointerDown(t))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(),
        this.session && this.session.end()
    }
}
let bc = !1;
class PM extends b.Component {
    componentDidMount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r, layoutId: s} = this.props
          , {projection: i} = t;
        i && (n.group && n.group.add(i),
        r && r.register && s && r.register(i),
        bc && i.root.didUpdate(),
        i.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }
        ),
        i.setOptions({
            ...i.options,
            layoutDependency: this.props.layoutDependency,
            onExitComplete: () => this.safeToRemove()
        })),
        Ja.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(t) {
        const {layoutDependency: n, visualElement: r, drag: s, isPresent: i} = this.props
          , {projection: o} = r;
        return o && (o.isPresent = i,
        t.layoutDependency !== n && o.setOptions({
            ...o.options,
            layoutDependency: n
        }),
        bc = !0,
        s || t.layoutDependency !== n || n === void 0 || t.isPresent !== i ? o.willUpdate() : this.safeToRemove(),
        t.isPresent !== i && (i ? o.promote() : o.relegate() || he.postRender( () => {
            const a = o.getStack();
            (!a || !a.members.length) && this.safeToRemove()
        }
        ))),
        null
    }
    componentDidUpdate() {
        const {projection: t} = this.props.visualElement;
        t && (t.root.didUpdate(),
        Bh.postRender( () => {
            !t.currentAnimation && t.isLead() && this.safeToRemove()
        }
        ))
    }
    componentWillUnmount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r} = this.props
          , {projection: s} = t;
        bc = !0,
        s && (s.scheduleCheckAfterUnmount(),
        n && n.group && n.group.remove(s),
        r && r.deregister && r.deregister(s))
    }
    safeToRemove() {
        const {safeToRemove: t} = this.props;
        t && t()
    }
    render() {
        return null
    }
}
function Tb(e) {
    const [t,n] = hb()
      , r = b.useContext(Sh);
    return x.jsx(PM, {
        ...e,
        layoutGroup: r,
        switchLayoutGroup: b.useContext(wb),
        isPresent: t,
        safeToRemove: n
    })
}
const _M = {
    pan: {
        Feature: EM
    },
    drag: {
        Feature: TM,
        ProjectionNode: fb,
        MeasureLayout: Tb
    }
};
function py(e, t, n) {
    const {props: r} = e;
    e.animationState && r.whileHover && e.animationState.setActive("whileHover", n === "Start");
    const s = "onHover" + n
      , i = r[s];
    i && he.postRender( () => i(t, Jo(t)))
}
class RM extends Ar {
    mount() {
        const {current: t} = this.node;
        t && (this.unmount = qN(t, (n, r) => (py(this.node, r, "Start"),
        s => py(this.node, s, "End"))))
    }
    unmount() {}
}
class AM extends Ar {
    constructor() {
        super(...arguments),
        this.isActive = !1
    }
    onFocus() {
        let t = !1;
        try {
            t = this.node.current.matches(":focus-visible")
        } catch {
            t = !0
        }
        !t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0),
        this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1),
        this.isActive = !1)
    }
    mount() {
        this.unmount = Yo(Do(this.node.current, "focus", () => this.onFocus()), Do(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}
function my(e, t, n) {
    const {props: r} = e;
    if (e.current instanceof HTMLButtonElement && e.current.disabled)
        return;
    e.animationState && r.whileTap && e.animationState.setActive("whileTap", n === "Start");
    const s = "onTap" + (n === "End" ? "" : n)
      , i = r[s];
    i && he.postRender( () => i(t, Jo(t)))
}
class NM extends Ar {
    mount() {
        const {current: t} = this.node;
        if (!t)
            return;
        const {globalTapTarget: n, propagate: r} = this.node.props;
        this.unmount = s2(t, (s, i) => (my(this.node, i, "Start"),
        (o, {success: a}) => my(this.node, o, a ? "End" : "Cancel")), {
            useGlobalTarget: n,
            stopPropagation: (r == null ? void 0 : r.tap) === !1
        })
    }
    unmount() {}
}
const nf = new WeakMap
  , Sc = new WeakMap
  , jM = e => {
    const t = nf.get(e.target);
    t && t(e)
}
  , MM = e => {
    e.forEach(jM)
}
;
function OM({root: e, ...t}) {
    const n = e || document;
    Sc.has(n) || Sc.set(n, {});
    const r = Sc.get(n)
      , s = JSON.stringify(t);
    return r[s] || (r[s] = new IntersectionObserver(MM,{
        root: e,
        ...t
    })),
    r[s]
}
function DM(e, t, n) {
    const r = OM(t);
    return nf.set(e, n),
    r.observe(e),
    () => {
        nf.delete(e),
        r.unobserve(e)
    }
}
const LM = {
    some: 0,
    all: 1
};
class IM extends Ar {
    constructor() {
        super(...arguments),
        this.hasEnteredView = !1,
        this.isInView = !1
    }
    startObserver() {
        this.unmount();
        const {viewport: t={}} = this.node.getProps()
          , {root: n, margin: r, amount: s="some", once: i} = t
          , o = {
            root: n ? n.current : void 0,
            rootMargin: r,
            threshold: typeof s == "number" ? s : LM[s]
        }
          , a = l => {
            const {isIntersecting: u} = l;
            if (this.isInView === u || (this.isInView = u,
            i && !u && this.hasEnteredView))
                return;
            u && (this.hasEnteredView = !0),
            this.node.animationState && this.node.animationState.setActive("whileInView", u);
            const {onViewportEnter: c, onViewportLeave: d} = this.node.getProps()
              , f = u ? c : d;
            f && f(l)
        }
        ;
        return DM(this.node.current, o, a)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u")
            return;
        const {props: t, prevProps: n} = this.node;
        ["amount", "margin", "root"].some(VM(t, n)) && this.startObserver()
    }
    unmount() {}
}
function VM({viewport: e={}}, {viewport: t={}}={}) {
    return n => e[n] !== t[n]
}
const FM = {
    inView: {
        Feature: IM
    },
    tap: {
        Feature: NM
    },
    focus: {
        Feature: AM
    },
    hover: {
        Feature: RM
    }
}
  , zM = {
    layout: {
        ProjectionNode: fb,
        MeasureLayout: Tb
    }
}
  , $M = {
    ...cM,
    ...FM,
    ..._M,
    ...zM
}
  , Le = iM($M, oM)
  , gy = [{
    label: "Home",
    to: "/"
}, {
    label: "Products",
    to: "/products"
}, {
    label: "Certifications",
    to: "/certifications"
}, {
    label: "Cooking Oil Guide",
    to: "/cooking-oil-guide"
}, {
    label: "About",
    to: "/about"
}, {
    label: "Contact",
    to: "/contact"
}]
  , Pi = () => {
    const [e,t] = b.useState(!1)
      , n = xi();
    return x.jsxs("nav", {
        className: "fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md",
        children: [x.jsx("div", {
            className: "container-custom section-padding !py-0",
            children: x.jsxs("div", {
                className: "flex items-center justify-between h-20",
                children: [x.jsxs(Zt, {
                    to: "/",
                    className: "font-heading text-2xl font-bold text-primary-foreground tracking-wide",
                    children: ["Terra", x.jsx("span", {
                        className: "text-secondary",
                        children: " Vita"
                    })]
                }), x.jsx("div", {
                    className: "hidden lg:flex items-center gap-8",
                    children: gy.map(r => x.jsx(Zt, {
                        to: r.to,
                        className: `text-sm font-body tracking-wide transition-colors duration-200 ${n.pathname === r.to ? "text-secondary" : "text-primary-foreground/80 hover:text-secondary"}`,
                        children: r.label
                    }, r.to))
                }), x.jsx("button", {
                    onClick: () => t(!e),
                    className: "lg:hidden text-primary-foreground p-2",
                    "aria-label": "Toggle menu",
                    children: e ? x.jsx(ew, {
                        size: 24
                    }) : x.jsx(SP, {
                        size: 24
                    })
                })]
            })
        }), x.jsx(Oj, {
            children: e && x.jsx(Le.div, {
                initial: {
                    height: 0,
                    opacity: 0
                },
                animate: {
                    height: "auto",
                    opacity: 1
                },
                exit: {
                    height: 0,
                    opacity: 0
                },
                transition: {
                    duration: .3
                },
                className: "lg:hidden bg-primary overflow-hidden",
                children: x.jsx("div", {
                    className: "px-6 pb-6 flex flex-col gap-4",
                    children: gy.map(r => x.jsx(Zt, {
                        to: r.to,
                        onClick: () => t(!1),
                        className: `text-base font-body py-2 border-b border-primary-foreground/10 transition-colors ${n.pathname === r.to ? "text-secondary" : "text-primary-foreground/80 hover:text-secondary"}`,
                        children: r.label
                    }, r.to))
                })
            })
        })]
    })
}
  , BM = "/assets/hero-kitchen-nC69uWmF.jpg"
  , UM = () => x.jsxs("section", {
    className: "relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden",
    children: [x.jsx("img", {
        src: BM,
        alt: "Premium cooking oil in elegant kitchen",
        className: "absolute inset-0 w-full h-full object-cover",
        loading: "eager"
    }), x.jsx("div", {
        className: "absolute inset-0 bg-foreground/60"
    }), x.jsxs("div", {
        className: "relative z-10 text-center px-4 max-w-4xl mx-auto",
        children: [x.jsx(Le.h1, {
            initial: {
                opacity: 0,
                y: 40
            },
            animate: {
                opacity: 1,
                y: 0
            },
            transition: {
                duration: 1,
                delay: .2
            },
            className: "font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-background leading-tight mb-6",
            children: "Premium Cooking Oils Crafted for Exceptional Flavor"
        }), x.jsx(Le.p, {
            initial: {
                opacity: 0,
                y: 30
            },
            animate: {
                opacity: 1,
                y: 0
            },
            transition: {
                duration: 1,
                delay: .5
            },
            className: "font-body text-lg sm:text-xl text-background/80 mb-10 max-w-2xl mx-auto",
            children: "From farm to table, we source the finest ingredients to elevate every dish you create."
        }), x.jsxs(Le.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            animate: {
                opacity: 1,
                y: 0
            },
            transition: {
                duration: 1,
                delay: .8
            },
            className: "flex flex-col sm:flex-row gap-4 justify-center",
            children: [x.jsx(Zt, {
                to: "/products",
                className: "inline-block px-8 py-4 bg-secondary text-secondary-foreground font-body font-semibold text-sm tracking-wider uppercase rounded-sm hover:bg-secondary/90 transition-colors",
                children: "View Products"
            }), x.jsx(Zt, {
                to: "/about",
                className: "inline-block px-8 py-4 border-2 border-background text-background font-body font-semibold text-sm tracking-wider uppercase rounded-sm hover:bg-background/10 transition-colors",
                children: "Learn More"
            })]
        })]
    })]
})
  , Eb = "/assets/cooking-oils-Ci8Jc2Cn.jpg"
  , Pb = "/assets/premium-sugars-CTD0Tbhp.jpg"
  , _b = "/assets/grains-staples-DIp-myhr.jpg"
  , Rb = "/assets/fresh-produce-Blj3pjpE.jpg"
  , Ab = "/assets/foodservice-bulk-BzoDTMQs.jpg"
  , Nb = "/assets/spices-seasonings-BhjDqjmg.jpg"
  , WM = [{
    name: "Cooking Oils",
    image: Eb
}, {
    name: "Premium Sugars",
    image: Pb
}, {
    name: "Grains & Staples",
    image: _b
}, {
    name: "Fresh Produce",
    image: Rb
}, {
    name: "Foodservice / Bulk",
    image: Ab
}, {
    name: "Spices & Seasonings",
    image: Nb
}]
  , HM = () => x.jsx("section", {
    className: "section-padding bg-background",
    children: x.jsxs("div", {
        className: "container-custom",
        children: [x.jsxs("div", {
            className: "text-center mb-14",
            children: [x.jsx("h2", {
                className: "font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4",
                children: "Our Product Categories"
            }), x.jsx("p", {
                className: "font-body text-muted-foreground max-w-2xl mx-auto",
                children: "Discover our carefully curated selection of premium ingredients sourced from trusted producers worldwide."
            })]
        }), x.jsx("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
            children: WM.map( (e, t) => x.jsx(Le.div, {
                initial: {
                    opacity: 0,
                    y: 30
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .6,
                    delay: t * .1
                },
                className: `group relative overflow-hidden rounded-sm cursor-pointer ${t >= 3 ? "sm:col-span-1 lg:col-span-1" : ""} ${t === 3 ? "lg:col-span-1" : ""}`,
                children: x.jsxs(Zt, {
                    to: "/products",
                    className: "block",
                    children: [x.jsx("div", {
                        className: "aspect-[4/3] overflow-hidden",
                        children: x.jsx("img", {
                            src: e.image,
                            alt: e.name,
                            className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110",
                            loading: "lazy"
                        })
                    }), x.jsx("div", {
                        className: "absolute inset-0 bg-foreground/40 group-hover:bg-foreground/50 transition-colors duration-300"
                    }), x.jsxs("div", {
                        className: "absolute inset-0 flex flex-col items-center justify-center",
                        children: [x.jsx("h3", {
                            className: "font-heading text-xl sm:text-2xl font-bold text-background mb-3",
                            children: e.name
                        }), x.jsx("span", {
                            className: "font-body text-xs tracking-widest uppercase text-secondary border border-secondary px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                            children: "Explore"
                        })]
                    })]
                })
            }, e.name))
        })]
    })
})
  , KM = "/assets/olive-oil-8-U-CGMP.jpg"
  , GM = "/assets/sunflower-oil-qep_2M6p.jpg"
  , ZM = "/assets/coconut-oil-5-EoLfc1.jpg"
  , QM = "/assets/avocado-oil-SrlsYTrB.jpg"
  , YM = [{
    name: "Extra Virgin Olive Oil",
    size: "500ml / 1L",
    desc: "Cold-pressed from select Mediterranean olives",
    image: KM
}, {
    name: "Pure Sunflower Oil",
    size: "1L / 5L",
    desc: "Light and versatile for everyday cooking",
    image: GM
}, {
    name: "Organic Coconut Oil",
    size: "500ml",
    desc: "Unrefined, cold-pressed organic coconut",
    image: ZM
}, {
    name: "Premium Avocado Oil",
    size: "500ml / 1L",
    desc: "High smoke point for searing and grilling",
    image: QM
}]
  , XM = () => x.jsx("section", {
    className: "section-padding bg-muted",
    children: x.jsxs("div", {
        className: "container-custom",
        children: [x.jsxs("div", {
            className: "text-center mb-14",
            children: [x.jsx("h2", {
                className: "font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4",
                children: "Featured Products"
            }), x.jsx("p", {
                className: "font-body text-muted-foreground max-w-2xl mx-auto",
                children: "Our best-selling premium oils trusted by home cooks and professional chefs alike."
            })]
        }), x.jsx("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
            children: YM.map( (e, t) => x.jsxs(Le.div, {
                initial: {
                    opacity: 0,
                    y: 30
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .5,
                    delay: t * .1
                },
                className: "bg-card rounded-sm overflow-hidden group shadow-sm hover:shadow-md transition-shadow",
                children: [x.jsx("div", {
                    className: "aspect-square overflow-hidden",
                    children: x.jsx("img", {
                        src: e.image,
                        alt: e.name,
                        className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105",
                        loading: "lazy"
                    })
                }), x.jsxs("div", {
                    className: "p-6",
                    children: [x.jsx("h3", {
                        className: "font-heading text-lg font-semibold text-card-foreground mb-1",
                        children: e.name
                    }), x.jsx("p", {
                        className: "font-body text-xs text-secondary font-medium tracking-wide uppercase mb-2",
                        children: e.size
                    }), x.jsx("p", {
                        className: "font-body text-sm text-muted-foreground mb-4",
                        children: e.desc
                    }), x.jsx("button", {
                        className: "font-body text-xs tracking-widest uppercase text-primary border border-primary px-5 py-2.5 hover:bg-primary hover:text-primary-foreground transition-colors duration-300",
                        children: "View Product"
                    })]
                })]
            }, e.name))
        })]
    })
})
  , jb = "/assets/brand-story-F2CMgI_u.jpg"
  , qM = () => x.jsx("section", {
    className: "section-padding bg-background",
    children: x.jsx("div", {
        className: "container-custom",
        children: x.jsxs("div", {
            className: "grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center",
            children: [x.jsx(Le.div, {
                initial: {
                    opacity: 0,
                    x: -40
                },
                whileInView: {
                    opacity: 1,
                    x: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .8
                },
                className: "overflow-hidden rounded-sm",
                children: x.jsx("img", {
                    src: jb,
                    alt: "Terra Vita sourcing fields",
                    className: "w-full h-full object-cover",
                    loading: "lazy"
                })
            }), x.jsxs(Le.div, {
                initial: {
                    opacity: 0,
                    x: 40
                },
                whileInView: {
                    opacity: 1,
                    x: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .8,
                    delay: .2
                },
                children: [x.jsx("span", {
                    className: "font-body text-xs tracking-[0.25em] uppercase text-secondary font-semibold",
                    children: "Our Story"
                }), x.jsx("h2", {
                    className: "font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6 leading-tight",
                    children: "From the Finest Fields to Your Table"
                }), x.jsx("p", {
                    className: "font-body text-muted-foreground leading-relaxed mb-4",
                    children: "Terra Vita was founded on a simple belief: exceptional food begins with exceptional ingredients. We partner directly with trusted growers and producers around the globe, ensuring every product meets our uncompromising standards for quality, purity, and sustainability."
                }), x.jsx("p", {
                    className: "font-body text-muted-foreground leading-relaxed mb-8",
                    children: "Whether you're a home cook seeking the perfect olive oil or a restaurant sourcing bulk premium ingredients, Terra Vita delivers the quality your dishes deserve."
                }), x.jsx(Zt, {
                    to: "/about",
                    className: "inline-block font-body text-xs tracking-widest uppercase text-primary border-b-2 border-secondary pb-1 hover:text-secondary transition-colors",
                    children: "Learn More About Us"
                })]
            })]
        })
    })
})
  , JM = () => x.jsx("section", {
    className: "relative py-24 overflow-hidden bg-primary",
    children: x.jsx("div", {
        className: "container-custom px-4 sm:px-6 lg:px-8 relative z-10",
        children: x.jsxs(Le.div, {
            initial: {
                opacity: 0,
                y: 30
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            transition: {
                duration: .8
            },
            className: "text-center max-w-3xl mx-auto",
            children: [x.jsx("span", {
                className: "font-body text-xs tracking-[0.25em] uppercase text-secondary font-semibold",
                children: "For Business"
            }), x.jsx("h2", {
                className: "font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mt-3 mb-6",
                children: "Trusted by Restaurants, Chefs & Distributors"
            }), x.jsx("p", {
                className: "font-body text-primary-foreground/70 text-lg mb-10",
                children: "From local restaurants to national distributors, Terra Vita supplies premium ingredients at scale. Competitive wholesale pricing with reliable delivery across the U.S."
            }), x.jsxs("div", {
                className: "flex flex-col sm:flex-row gap-4 justify-center",
                children: [x.jsx(Zt, {
                    to: "/contact",
                    className: "inline-block px-8 py-4 bg-secondary text-secondary-foreground font-body font-semibold text-sm tracking-wider uppercase rounded-sm hover:bg-secondary/90 transition-colors",
                    children: "Become a Distributor"
                }), x.jsx(Zt, {
                    to: "/contact",
                    className: "inline-block px-8 py-4 border-2 border-primary-foreground text-primary-foreground font-body font-semibold text-sm tracking-wider uppercase rounded-sm hover:bg-primary-foreground/10 transition-colors",
                    children: "Wholesale Inquiry"
                })]
            })]
        })
    })
})
  , eO = [{
    icon: Jx,
    label: "SQF Certified",
    desc: "Safe Quality Food certification"
}, {
    icon: Yx,
    label: "Kosher",
    desc: "Certified Kosher products"
}, {
    icon: Xx,
    label: "HACCP",
    desc: "Hazard analysis & critical control"
}, {
    icon: qx,
    label: "Non-GMO",
    desc: "Non-GMO verified ingredients"
}]
  , tO = () => x.jsx("section", {
    className: "section-padding bg-muted",
    children: x.jsxs("div", {
        className: "container-custom",
        children: [x.jsxs("div", {
            className: "text-center mb-14",
            children: [x.jsx("h2", {
                className: "font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4",
                children: "Quality You Can Trust"
            }), x.jsx("p", {
                className: "font-body text-muted-foreground max-w-2xl mx-auto",
                children: "Our products meet the highest standards of food safety, quality, and integrity."
            })]
        }), x.jsx("div", {
            className: "grid grid-cols-2 lg:grid-cols-4 gap-6",
            children: eO.map( (e, t) => x.jsxs(Le.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .5,
                    delay: t * .1
                },
                className: "bg-card rounded-sm p-8 text-center shadow-sm",
                children: [x.jsx(e.icon, {
                    className: "w-10 h-10 text-secondary mx-auto mb-4",
                    strokeWidth: 1.5
                }), x.jsx("h3", {
                    className: "font-heading text-lg font-semibold text-card-foreground mb-2",
                    children: e.label
                }), x.jsx("p", {
                    className: "font-body text-sm text-muted-foreground",
                    children: e.desc
                })]
            }, e.label))
        })]
    })
})
  , nO = () => {
    const [e,t] = b.useState("")
      , n = r => {
        if (r.preventDefault(),
        !e || !e.includes("@")) {
            Sd.error("Please enter a valid email address.");
            return
        }
        Sd.success("Thank you for subscribing!"),
        t("")
    }
    ;
    return x.jsx("section", {
        className: "section-padding bg-background",
        children: x.jsx("div", {
            className: "container-custom",
            children: x.jsxs(Le.div, {
                initial: {
                    opacity: 0,
                    y: 30
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .8
                },
                className: "max-w-2xl mx-auto text-center",
                children: [x.jsx("h2", {
                    className: "font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4",
                    children: "Subscribe to Our Newsletter"
                }), x.jsx("p", {
                    className: "font-body text-muted-foreground mb-8",
                    children: "Get recipes, product updates, and food inspiration delivered to your inbox."
                }), x.jsxs("form", {
                    onSubmit: n,
                    className: "flex flex-col sm:flex-row gap-3 max-w-md mx-auto",
                    children: [x.jsx("input", {
                        type: "email",
                        value: e,
                        onChange: r => t(r.target.value),
                        placeholder: "Enter your email",
                        className: "flex-1 px-4 py-3 font-body text-sm bg-muted border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-secondary text-foreground placeholder:text-muted-foreground",
                        maxLength: 255
                    }), x.jsx("button", {
                        type: "submit",
                        className: "px-6 py-3 bg-secondary text-secondary-foreground font-body font-semibold text-sm tracking-wider uppercase rounded-sm hover:bg-secondary/90 transition-colors",
                        children: "Subscribe"
                    })]
                })]
            })
        })
    })
}
  , _i = () => x.jsx("footer", {
    className: "bg-primary text-primary-foreground",
    children: x.jsxs("div", {
        className: "container-custom section-padding !py-16",
        children: [x.jsxs("div", {
            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10",
            children: [x.jsxs("div", {
                children: [x.jsxs("h3", {
                    className: "font-heading text-2xl font-bold mb-4",
                    children: ["Terra", x.jsx("span", {
                        className: "text-secondary",
                        children: " Vita"
                    })]
                }), x.jsx("p", {
                    className: "text-primary-foreground/70 text-sm font-body leading-relaxed",
                    children: "Premium cooking oils and specialty pantry ingredients sourced with care, crafted for exceptional flavor."
                })]
            }), x.jsxs("div", {
                children: [x.jsx("h4", {
                    className: "font-heading text-lg font-semibold mb-4",
                    children: "Quick Links"
                }), x.jsx("ul", {
                    className: "space-y-2 font-body text-sm",
                    children: [{
                        label: "Products",
                        to: "/products"
                    }, {
                        label: "About Us",
                        to: "/about"
                    }, {
                        label: "Certifications",
                        to: "/certifications"
                    }, {
                        label: "Contact",
                        to: "/contact"
                    }].map(e => x.jsx("li", {
                        children: x.jsx(Zt, {
                            to: e.to,
                            className: "text-primary-foreground/70 hover:text-secondary transition-colors",
                            children: e.label
                        })
                    }, e.to))
                })]
            }), x.jsxs("div", {
                children: [x.jsx("h4", {
                    className: "font-heading text-lg font-semibold mb-4",
                    children: "Products"
                }), x.jsxs("ul", {
                    className: "space-y-2 font-body text-sm text-primary-foreground/70",
                    children: [x.jsx("li", {
                        children: "Cooking Oils"
                    }), x.jsx("li", {
                        children: "Premium Sugars"
                    }), x.jsx("li", {
                        children: "Grains & Staples"
                    }), x.jsx("li", {
                        children: "Fresh Produce"
                    }), x.jsx("li", {
                        children: "Foodservice / Bulk"
                    })]
                })]
            }), x.jsxs("div", {
                children: [x.jsx("h4", {
                    className: "font-heading text-lg font-semibold mb-4",
                    children: "Contact"
                }), x.jsxs("div", {
                    className: "font-body text-sm text-primary-foreground/70 space-y-2",
                    children: [x.jsx("p", {
                        children: "123 Premium Way"
                    }), x.jsx("p", {
                        children: "Los Angeles, CA 90001"
                    }), x.jsx("p", {
                        children: "info@terravita.com"
                    }), x.jsx("p", {
                        children: "(800) 555-VITA"
                    })]
                })]
            })]
        }), x.jsxs("div", {
            className: "mt-12 pt-8 border-t border-primary-foreground/10 text-center font-body text-sm text-primary-foreground/50",
            children: ["© ", new Date().getFullYear(), " Terra Vita. All rights reserved."]
        })]
    })
})
  , rO = () => x.jsxs("div", {
    className: "min-h-screen",
    children: [x.jsx(Pi, {}), x.jsxs("main", {
        children: [x.jsx(UM, {}), x.jsx(HM, {}), x.jsx(XM, {}), x.jsx(qM, {}), x.jsx(JM, {}), x.jsx(tO, {}), x.jsx(nO, {})]
    }), x.jsx(_i, {})]
})
  , sO = [{
    name: "Cooking Oils",
    image: Eb,
    desc: "Premium olive, sunflower, coconut, and avocado oils for every culinary need."
}, {
    name: "Premium Sugars",
    image: Pb,
    desc: "Refined and raw sugars sourced from the finest producers."
}, {
    name: "Grains & Staples",
    image: _b,
    desc: "Rice, quinoa, and essential pantry grains of exceptional quality."
}, {
    name: "Fresh Produce",
    image: Rb,
    desc: "Seasonal fruits and vegetables from trusted organic farms."
}, {
    name: "Foodservice / Bulk",
    image: Ab,
    desc: "Bulk packaging and supply solutions for restaurants and distributors."
}, {
    name: "Spices & Seasonings",
    image: Nb,
    desc: "Artisan spices and premium seasonings to elevate every dish."
}]
  , iO = () => x.jsxs("div", {
    className: "min-h-screen",
    children: [x.jsx(Pi, {}), x.jsx("main", {
        className: "pt-20",
        children: x.jsx("section", {
            className: "section-padding bg-background",
            children: x.jsxs("div", {
                className: "container-custom",
                children: [x.jsxs("div", {
                    className: "text-center mb-14",
                    children: [x.jsx("span", {
                        className: "font-body text-xs tracking-[0.25em] uppercase text-secondary font-semibold",
                        children: "Our Range"
                    }), x.jsx("h1", {
                        className: "font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mt-3 mb-4",
                        children: "Product Categories"
                    }), x.jsx("p", {
                        className: "font-body text-muted-foreground max-w-2xl mx-auto",
                        children: "Explore our complete range of premium food products, each sourced with care and crafted for quality."
                    })]
                }), x.jsx("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8",
                    children: sO.map( (e, t) => x.jsxs(Le.div, {
                        initial: {
                            opacity: 0,
                            y: 30
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0
                        },
                        transition: {
                            duration: .5,
                            delay: t * .1
                        },
                        className: "bg-card rounded-sm overflow-hidden shadow-sm group",
                        children: [x.jsx("div", {
                            className: "aspect-[4/3] overflow-hidden",
                            children: x.jsx("img", {
                                src: e.image,
                                alt: e.name,
                                className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-700",
                                loading: "lazy"
                            })
                        }), x.jsxs("div", {
                            className: "p-6",
                            children: [x.jsx("h2", {
                                className: "font-heading text-xl font-bold text-card-foreground mb-2",
                                children: e.name
                            }), x.jsx("p", {
                                className: "font-body text-sm text-muted-foreground mb-4",
                                children: e.desc
                            }), x.jsx(Zt, {
                                to: "/contact",
                                className: "font-body text-xs tracking-widest uppercase text-primary border border-primary px-5 py-2.5 hover:bg-primary hover:text-primary-foreground transition-colors duration-300 inline-block",
                                children: "Inquire Now"
                            })]
                        })]
                    }, e.name))
                })]
            })
        })
    }), x.jsx(_i, {})]
})
  , oO = () => x.jsxs("div", {
    className: "min-h-screen",
    children: [x.jsx(Pi, {}), x.jsxs("main", {
        className: "pt-20",
        children: [x.jsx("section", {
            className: "section-padding bg-background",
            children: x.jsx("div", {
                className: "container-custom",
                children: x.jsxs("div", {
                    className: "grid grid-cols-1 lg:grid-cols-2 gap-16 items-center",
                    children: [x.jsxs(Le.div, {
                        initial: {
                            opacity: 0,
                            x: -30
                        },
                        animate: {
                            opacity: 1,
                            x: 0
                        },
                        transition: {
                            duration: .8
                        },
                        children: [x.jsx("span", {
                            className: "font-body text-xs tracking-[0.25em] uppercase text-secondary font-semibold",
                            children: "About Us"
                        }), x.jsx("h1", {
                            className: "font-heading text-4xl sm:text-5xl font-bold text-foreground mt-3 mb-6",
                            children: "The Terra Vita Story"
                        }), x.jsx("p", {
                            className: "font-body text-muted-foreground leading-relaxed mb-4",
                            children: "Terra Vita was born from a passion for exceptional food. We believe every great meal starts with the highest quality ingredients — oils pressed from the finest olives, sugars harvested at their peak, and grains selected for superior taste and texture."
                        }), x.jsx("p", {
                            className: "font-body text-muted-foreground leading-relaxed mb-4",
                            children: "We work directly with trusted farmers and producers worldwide, building long-term partnerships rooted in mutual respect, fair trade practices, and sustainable agriculture."
                        }), x.jsx("p", {
                            className: "font-body text-muted-foreground leading-relaxed",
                            children: "Today, Terra Vita supplies premium pantry ingredients to home cooks, professional chefs, restaurants, and distributors across the United States — delivering the quality your dishes deserve, every time."
                        })]
                    }), x.jsx(Le.div, {
                        initial: {
                            opacity: 0,
                            x: 30
                        },
                        animate: {
                            opacity: 1,
                            x: 0
                        },
                        transition: {
                            duration: .8,
                            delay: .2
                        },
                        className: "rounded-sm overflow-hidden",
                        children: x.jsx("img", {
                            src: jb,
                            alt: "Terra Vita sourcing fields",
                            className: "w-full h-full object-cover",
                            loading: "lazy"
                        })
                    })]
                })
            })
        }), x.jsx("section", {
            className: "section-padding bg-muted",
            children: x.jsxs("div", {
                className: "container-custom text-center max-w-3xl mx-auto",
                children: [x.jsx("h2", {
                    className: "font-heading text-3xl sm:text-4xl font-bold text-foreground mb-6",
                    children: "Our Mission"
                }), x.jsx("p", {
                    className: "font-body text-lg text-muted-foreground leading-relaxed",
                    children: "To make premium, responsibly sourced food ingredients accessible to every kitchen in America — empowering people to cook with confidence and elevate every meal they prepare."
                })]
            })
        })]
    }), x.jsx(_i, {})]
});
var le;
(function(e) {
    e.assertEqual = s => {}
    ;
    function t(s) {}
    e.assertIs = t;
    function n(s) {
        throw new Error
    }
    e.assertNever = n,
    e.arrayToEnum = s => {
        const i = {};
        for (const o of s)
            i[o] = o;
        return i
    }
    ,
    e.getValidEnumValues = s => {
        const i = e.objectKeys(s).filter(a => typeof s[s[a]] != "number")
          , o = {};
        for (const a of i)
            o[a] = s[a];
        return e.objectValues(o)
    }
    ,
    e.objectValues = s => e.objectKeys(s).map(function(i) {
        return s[i]
    }),
    e.objectKeys = typeof Object.keys == "function" ? s => Object.keys(s) : s => {
        const i = [];
        for (const o in s)
            Object.prototype.hasOwnProperty.call(s, o) && i.push(o);
        return i
    }
    ,
    e.find = (s, i) => {
        for (const o of s)
            if (i(o))
                return o
    }
    ,
    e.isInteger = typeof Number.isInteger == "function" ? s => Number.isInteger(s) : s => typeof s == "number" && Number.isFinite(s) && Math.floor(s) === s;
    function r(s, i=" | ") {
        return s.map(o => typeof o == "string" ? `'${o}'` : o).join(i)
    }
    e.joinValues = r,
    e.jsonStringifyReplacer = (s, i) => typeof i == "bigint" ? i.toString() : i
}
)(le || (le = {}));
var yy;
(function(e) {
    e.mergeShapes = (t, n) => ({
        ...t,
        ...n
    })
}
)(yy || (yy = {}));
const B = le.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"])
  , Zn = e => {
    switch (typeof e) {
    case "undefined":
        return B.undefined;
    case "string":
        return B.string;
    case "number":
        return Number.isNaN(e) ? B.nan : B.number;
    case "boolean":
        return B.boolean;
    case "function":
        return B.function;
    case "bigint":
        return B.bigint;
    case "symbol":
        return B.symbol;
    case "object":
        return Array.isArray(e) ? B.array : e === null ? B.null : e.then && typeof e.then == "function" && e.catch && typeof e.catch == "function" ? B.promise : typeof Map < "u" && e instanceof Map ? B.map : typeof Set < "u" && e instanceof Set ? B.set : typeof Date < "u" && e instanceof Date ? B.date : B.object;
    default:
        return B.unknown
    }
}
  , M = le.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
class Nn extends Error {
    get errors() {
        return this.issues
    }
    constructor(t) {
        super(),
        this.issues = [],
        this.addIssue = r => {
            this.issues = [...this.issues, r]
        }
        ,
        this.addIssues = (r=[]) => {
            this.issues = [...this.issues, ...r]
        }
        ;
        const n = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, n) : this.__proto__ = n,
        this.name = "ZodError",
        this.issues = t
    }
    format(t) {
        const n = t || function(i) {
            return i.message
        }
          , r = {
            _errors: []
        }
          , s = i => {
            for (const o of i.issues)
                if (o.code === "invalid_union")
                    o.unionErrors.map(s);
                else if (o.code === "invalid_return_type")
                    s(o.returnTypeError);
                else if (o.code === "invalid_arguments")
                    s(o.argumentsError);
                else if (o.path.length === 0)
                    r._errors.push(n(o));
                else {
                    let a = r
                      , l = 0;
                    for (; l < o.path.length; ) {
                        const u = o.path[l];
                        l === o.path.length - 1 ? (a[u] = a[u] || {
                            _errors: []
                        },
                        a[u]._errors.push(n(o))) : a[u] = a[u] || {
                            _errors: []
                        },
                        a = a[u],
                        l++
                    }
                }
        }
        ;
        return s(this),
        r
    }
    static assert(t) {
        if (!(t instanceof Nn))
            throw new Error(`Not a ZodError: ${t}`)
    }
    toString() {
        return this.message
    }
    get message() {
        return JSON.stringify(this.issues, le.jsonStringifyReplacer, 2)
    }
    get isEmpty() {
        return this.issues.length === 0
    }
    flatten(t=n => n.message) {
        const n = {}
          , r = [];
        for (const s of this.issues)
            if (s.path.length > 0) {
                const i = s.path[0];
                n[i] = n[i] || [],
                n[i].push(t(s))
            } else
                r.push(t(s));
        return {
            formErrors: r,
            fieldErrors: n
        }
    }
    get formErrors() {
        return this.flatten()
    }
}
Nn.create = e => new Nn(e);
const rf = (e, t) => {
    let n;
    switch (e.code) {
    case M.invalid_type:
        e.received === B.undefined ? n = "Required" : n = `Expected ${e.expected}, received ${e.received}`;
        break;
    case M.invalid_literal:
        n = `Invalid literal value, expected ${JSON.stringify(e.expected, le.jsonStringifyReplacer)}`;
        break;
    case M.unrecognized_keys:
        n = `Unrecognized key(s) in object: ${le.joinValues(e.keys, ", ")}`;
        break;
    case M.invalid_union:
        n = "Invalid input";
        break;
    case M.invalid_union_discriminator:
        n = `Invalid discriminator value. Expected ${le.joinValues(e.options)}`;
        break;
    case M.invalid_enum_value:
        n = `Invalid enum value. Expected ${le.joinValues(e.options)}, received '${e.received}'`;
        break;
    case M.invalid_arguments:
        n = "Invalid function arguments";
        break;
    case M.invalid_return_type:
        n = "Invalid function return type";
        break;
    case M.invalid_date:
        n = "Invalid date";
        break;
    case M.invalid_string:
        typeof e.validation == "object" ? "includes"in e.validation ? (n = `Invalid input: must include "${e.validation.includes}"`,
        typeof e.validation.position == "number" && (n = `${n} at one or more positions greater than or equal to ${e.validation.position}`)) : "startsWith"in e.validation ? n = `Invalid input: must start with "${e.validation.startsWith}"` : "endsWith"in e.validation ? n = `Invalid input: must end with "${e.validation.endsWith}"` : le.assertNever(e.validation) : e.validation !== "regex" ? n = `Invalid ${e.validation}` : n = "Invalid";
        break;
    case M.too_small:
        e.type === "array" ? n = `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "more than"} ${e.minimum} element(s)` : e.type === "string" ? n = `String must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "over"} ${e.minimum} character(s)` : e.type === "number" ? n = `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}` : e.type === "bigint" ? n = `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}` : e.type === "date" ? n = `Date must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(e.minimum))}` : n = "Invalid input";
        break;
    case M.too_big:
        e.type === "array" ? n = `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "less than"} ${e.maximum} element(s)` : e.type === "string" ? n = `String must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "under"} ${e.maximum} character(s)` : e.type === "number" ? n = `Number must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : e.type === "bigint" ? n = `BigInt must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : e.type === "date" ? n = `Date must be ${e.exact ? "exactly" : e.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(e.maximum))}` : n = "Invalid input";
        break;
    case M.custom:
        n = "Invalid input";
        break;
    case M.invalid_intersection_types:
        n = "Intersection results could not be merged";
        break;
    case M.not_multiple_of:
        n = `Number must be a multiple of ${e.multipleOf}`;
        break;
    case M.not_finite:
        n = "Number must be finite";
        break;
    default:
        n = t.defaultError,
        le.assertNever(e)
    }
    return {
        message: n
    }
}
;
let aO = rf;
function lO() {
    return aO
}
const uO = e => {
    const {data: t, path: n, errorMaps: r, issueData: s} = e
      , i = [...n, ...s.path || []]
      , o = {
        ...s,
        path: i
    };
    if (s.message !== void 0)
        return {
            ...s,
            path: i,
            message: s.message
        };
    let a = "";
    const l = r.filter(u => !!u).slice().reverse();
    for (const u of l)
        a = u(o, {
            data: t,
            defaultError: a
        }).message;
    return {
        ...s,
        path: i,
        message: a
    }
}
;
function F(e, t) {
    const n = lO()
      , r = uO({
        issueData: t,
        data: e.data,
        path: e.path,
        errorMaps: [e.common.contextualErrorMap, e.schemaErrorMap, n, n === rf ? void 0 : rf].filter(s => !!s)
    });
    e.common.issues.push(r)
}
class xt {
    constructor() {
        this.value = "valid"
    }
    dirty() {
        this.value === "valid" && (this.value = "dirty")
    }
    abort() {
        this.value !== "aborted" && (this.value = "aborted")
    }
    static mergeArray(t, n) {
        const r = [];
        for (const s of n) {
            if (s.status === "aborted")
                return Q;
            s.status === "dirty" && t.dirty(),
            r.push(s.value)
        }
        return {
            status: t.value,
            value: r
        }
    }
    static async mergeObjectAsync(t, n) {
        const r = [];
        for (const s of n) {
            const i = await s.key
              , o = await s.value;
            r.push({
                key: i,
                value: o
            })
        }
        return xt.mergeObjectSync(t, r)
    }
    static mergeObjectSync(t, n) {
        const r = {};
        for (const s of n) {
            const {key: i, value: o} = s;
            if (i.status === "aborted" || o.status === "aborted")
                return Q;
            i.status === "dirty" && t.dirty(),
            o.status === "dirty" && t.dirty(),
            i.value !== "__proto__" && (typeof o.value < "u" || s.alwaysSet) && (r[i.value] = o.value)
        }
        return {
            status: t.value,
            value: r
        }
    }
}
const Q = Object.freeze({
    status: "aborted"
})
  , Gi = e => ({
    status: "dirty",
    value: e
})
  , jt = e => ({
    status: "valid",
    value: e
})
  , vy = e => e.status === "aborted"
  , xy = e => e.status === "dirty"
  , di = e => e.status === "valid"
  , Fl = e => typeof Promise < "u" && e instanceof Promise;
var U;
(function(e) {
    e.errToObj = t => typeof t == "string" ? {
        message: t
    } : t || {},
    e.toString = t => typeof t == "string" ? t : t == null ? void 0 : t.message
}
)(U || (U = {}));
class Tr {
    constructor(t, n, r, s) {
        this._cachedPath = [],
        this.parent = t,
        this.data = n,
        this._path = r,
        this._key = s
    }
    get path() {
        return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)),
        this._cachedPath
    }
}
const wy = (e, t) => {
    if (di(t))
        return {
            success: !0,
            data: t.value
        };
    if (!e.common.issues.length)
        throw new Error("Validation failed but no issues detected.");
    return {
        success: !1,
        get error() {
            if (this._error)
                return this._error;
            const n = new Nn(e.common.issues);
            return this._error = n,
            this._error
        }
    }
}
;
function te(e) {
    if (!e)
        return {};
    const {errorMap: t, invalid_type_error: n, required_error: r, description: s} = e;
    if (t && (n || r))
        throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
    return t ? {
        errorMap: t,
        description: s
    } : {
        errorMap: (o, a) => {
            const {message: l} = e;
            return o.code === "invalid_enum_value" ? {
                message: l ?? a.defaultError
            } : typeof a.data > "u" ? {
                message: l ?? r ?? a.defaultError
            } : o.code !== "invalid_type" ? {
                message: a.defaultError
            } : {
                message: l ?? n ?? a.defaultError
            }
        }
        ,
        description: s
    }
}
class oe {
    get description() {
        return this._def.description
    }
    _getType(t) {
        return Zn(t.data)
    }
    _getOrReturnCtx(t, n) {
        return n || {
            common: t.parent.common,
            data: t.data,
            parsedType: Zn(t.data),
            schemaErrorMap: this._def.errorMap,
            path: t.path,
            parent: t.parent
        }
    }
    _processInputParams(t) {
        return {
            status: new xt,
            ctx: {
                common: t.parent.common,
                data: t.data,
                parsedType: Zn(t.data),
                schemaErrorMap: this._def.errorMap,
                path: t.path,
                parent: t.parent
            }
        }
    }
    _parseSync(t) {
        const n = this._parse(t);
        if (Fl(n))
            throw new Error("Synchronous parse encountered promise.");
        return n
    }
    _parseAsync(t) {
        const n = this._parse(t);
        return Promise.resolve(n)
    }
    parse(t, n) {
        const r = this.safeParse(t, n);
        if (r.success)
            return r.data;
        throw r.error
    }
    safeParse(t, n) {
        const r = {
            common: {
                issues: [],
                async: (n == null ? void 0 : n.async) ?? !1,
                contextualErrorMap: n == null ? void 0 : n.errorMap
            },
            path: (n == null ? void 0 : n.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: t,
            parsedType: Zn(t)
        }
          , s = this._parseSync({
            data: t,
            path: r.path,
            parent: r
        });
        return wy(r, s)
    }
    "~validate"(t) {
        var r, s;
        const n = {
            common: {
                issues: [],
                async: !!this["~standard"].async
            },
            path: [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: t,
            parsedType: Zn(t)
        };
        if (!this["~standard"].async)
            try {
                const i = this._parseSync({
                    data: t,
                    path: [],
                    parent: n
                });
                return di(i) ? {
                    value: i.value
                } : {
                    issues: n.common.issues
                }
            } catch (i) {
                (s = (r = i == null ? void 0 : i.message) == null ? void 0 : r.toLowerCase()) != null && s.includes("encountered") && (this["~standard"].async = !0),
                n.common = {
                    issues: [],
                    async: !0
                }
            }
        return this._parseAsync({
            data: t,
            path: [],
            parent: n
        }).then(i => di(i) ? {
            value: i.value
        } : {
            issues: n.common.issues
        })
    }
    async parseAsync(t, n) {
        const r = await this.safeParseAsync(t, n);
        if (r.success)
            return r.data;
        throw r.error
    }
    async safeParseAsync(t, n) {
        const r = {
            common: {
                issues: [],
                contextualErrorMap: n == null ? void 0 : n.errorMap,
                async: !0
            },
            path: (n == null ? void 0 : n.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: t,
            parsedType: Zn(t)
        }
          , s = this._parse({
            data: t,
            path: r.path,
            parent: r
        })
          , i = await (Fl(s) ? s : Promise.resolve(s));
        return wy(r, i)
    }
    refine(t, n) {
        const r = s => typeof n == "string" || typeof n > "u" ? {
            message: n
        } : typeof n == "function" ? n(s) : n;
        return this._refinement( (s, i) => {
            const o = t(s)
              , a = () => i.addIssue({
                code: M.custom,
                ...r(s)
            });
            return typeof Promise < "u" && o instanceof Promise ? o.then(l => l ? !0 : (a(),
            !1)) : o ? !0 : (a(),
            !1)
        }
        )
    }
    refinement(t, n) {
        return this._refinement( (r, s) => t(r) ? !0 : (s.addIssue(typeof n == "function" ? n(r, s) : n),
        !1))
    }
    _refinement(t) {
        return new hi({
            schema: this,
            typeName: Y.ZodEffects,
            effect: {
                type: "refinement",
                refinement: t
            }
        })
    }
    superRefine(t) {
        return this._refinement(t)
    }
    constructor(t) {
        this.spa = this.safeParseAsync,
        this._def = t,
        this.parse = this.parse.bind(this),
        this.safeParse = this.safeParse.bind(this),
        this.parseAsync = this.parseAsync.bind(this),
        this.safeParseAsync = this.safeParseAsync.bind(this),
        this.spa = this.spa.bind(this),
        this.refine = this.refine.bind(this),
        this.refinement = this.refinement.bind(this),
        this.superRefine = this.superRefine.bind(this),
        this.optional = this.optional.bind(this),
        this.nullable = this.nullable.bind(this),
        this.nullish = this.nullish.bind(this),
        this.array = this.array.bind(this),
        this.promise = this.promise.bind(this),
        this.or = this.or.bind(this),
        this.and = this.and.bind(this),
        this.transform = this.transform.bind(this),
        this.brand = this.brand.bind(this),
        this.default = this.default.bind(this),
        this.catch = this.catch.bind(this),
        this.describe = this.describe.bind(this),
        this.pipe = this.pipe.bind(this),
        this.readonly = this.readonly.bind(this),
        this.isNullable = this.isNullable.bind(this),
        this.isOptional = this.isOptional.bind(this),
        this["~standard"] = {
            version: 1,
            vendor: "zod",
            validate: n => this["~validate"](n)
        }
    }
    optional() {
        return gr.create(this, this._def)
    }
    nullable() {
        return pi.create(this, this._def)
    }
    nullish() {
        return this.nullable().optional()
    }
    array() {
        return hn.create(this)
    }
    promise() {
        return Ul.create(this, this._def)
    }
    or(t) {
        return $l.create([this, t], this._def)
    }
    and(t) {
        return Bl.create(this, t, this._def)
    }
    transform(t) {
        return new hi({
            ...te(this._def),
            schema: this,
            typeName: Y.ZodEffects,
            effect: {
                type: "transform",
                transform: t
            }
        })
    }
    default(t) {
        const n = typeof t == "function" ? t : () => t;
        return new of({
            ...te(this._def),
            innerType: this,
            defaultValue: n,
            typeName: Y.ZodDefault
        })
    }
    brand() {
        return new jO({
            typeName: Y.ZodBranded,
            type: this,
            ...te(this._def)
        })
    }
    catch(t) {
        const n = typeof t == "function" ? t : () => t;
        return new af({
            ...te(this._def),
            innerType: this,
            catchValue: n,
            typeName: Y.ZodCatch
        })
    }
    describe(t) {
        const n = this.constructor;
        return new n({
            ...this._def,
            description: t
        })
    }
    pipe(t) {
        return qh.create(this, t)
    }
    readonly() {
        return lf.create(this)
    }
    isOptional() {
        return this.safeParse(void 0).success
    }
    isNullable() {
        return this.safeParse(null).success
    }
}
const cO = /^c[^\s-]{8,}$/i
  , dO = /^[0-9a-z]+$/
  , fO = /^[0-9A-HJKMNP-TV-Z]{26}$/i
  , hO = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i
  , pO = /^[a-z0-9_-]{21}$/i
  , mO = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/
  , gO = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/
  , yO = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i
  , vO = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
let Cc;
const xO = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/
  , wO = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/
  , bO = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/
  , SO = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/
  , CO = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/
  , kO = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/
  , Mb = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))"
  , TO = new RegExp(`^${Mb}$`);
function Ob(e) {
    let t = "[0-5]\\d";
    e.precision ? t = `${t}\\.\\d{${e.precision}}` : e.precision == null && (t = `${t}(\\.\\d+)?`);
    const n = e.precision ? "+" : "?";
    return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${n}`
}
function EO(e) {
    return new RegExp(`^${Ob(e)}$`)
}
function PO(e) {
    let t = `${Mb}T${Ob(e)}`;
    const n = [];
    return n.push(e.local ? "Z?" : "Z"),
    e.offset && n.push("([+-]\\d{2}:?\\d{2})"),
    t = `${t}(${n.join("|")})`,
    new RegExp(`^${t}$`)
}
function _O(e, t) {
    return !!((t === "v4" || !t) && xO.test(e) || (t === "v6" || !t) && bO.test(e))
}
function RO(e, t) {
    if (!mO.test(e))
        return !1;
    try {
        const [n] = e.split(".");
        if (!n)
            return !1;
        const r = n.replace(/-/g, "+").replace(/_/g, "/").padEnd(n.length + (4 - n.length % 4) % 4, "=")
          , s = JSON.parse(atob(r));
        return !(typeof s != "object" || s === null || "typ"in s && (s == null ? void 0 : s.typ) !== "JWT" || !s.alg || t && s.alg !== t)
    } catch {
        return !1
    }
}
function AO(e, t) {
    return !!((t === "v4" || !t) && wO.test(e) || (t === "v6" || !t) && SO.test(e))
}
class or extends oe {
    _parse(t) {
        if (this._def.coerce && (t.data = String(t.data)),
        this._getType(t) !== B.string) {
            const i = this._getOrReturnCtx(t);
            return F(i, {
                code: M.invalid_type,
                expected: B.string,
                received: i.parsedType
            }),
            Q
        }
        const r = new xt;
        let s;
        for (const i of this._def.checks)
            if (i.kind === "min")
                t.data.length < i.value && (s = this._getOrReturnCtx(t, s),
                F(s, {
                    code: M.too_small,
                    minimum: i.value,
                    type: "string",
                    inclusive: !0,
                    exact: !1,
                    message: i.message
                }),
                r.dirty());
            else if (i.kind === "max")
                t.data.length > i.value && (s = this._getOrReturnCtx(t, s),
                F(s, {
                    code: M.too_big,
                    maximum: i.value,
                    type: "string",
                    inclusive: !0,
                    exact: !1,
                    message: i.message
                }),
                r.dirty());
            else if (i.kind === "length") {
                const o = t.data.length > i.value
                  , a = t.data.length < i.value;
                (o || a) && (s = this._getOrReturnCtx(t, s),
                o ? F(s, {
                    code: M.too_big,
                    maximum: i.value,
                    type: "string",
                    inclusive: !0,
                    exact: !0,
                    message: i.message
                }) : a && F(s, {
                    code: M.too_small,
                    minimum: i.value,
                    type: "string",
                    inclusive: !0,
                    exact: !0,
                    message: i.message
                }),
                r.dirty())
            } else if (i.kind === "email")
                yO.test(t.data) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    validation: "email",
                    code: M.invalid_string,
                    message: i.message
                }),
                r.dirty());
            else if (i.kind === "emoji")
                Cc || (Cc = new RegExp(vO,"u")),
                Cc.test(t.data) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    validation: "emoji",
                    code: M.invalid_string,
                    message: i.message
                }),
                r.dirty());
            else if (i.kind === "uuid")
                hO.test(t.data) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    validation: "uuid",
                    code: M.invalid_string,
                    message: i.message
                }),
                r.dirty());
            else if (i.kind === "nanoid")
                pO.test(t.data) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    validation: "nanoid",
                    code: M.invalid_string,
                    message: i.message
                }),
                r.dirty());
            else if (i.kind === "cuid")
                cO.test(t.data) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    validation: "cuid",
                    code: M.invalid_string,
                    message: i.message
                }),
                r.dirty());
            else if (i.kind === "cuid2")
                dO.test(t.data) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    validation: "cuid2",
                    code: M.invalid_string,
                    message: i.message
                }),
                r.dirty());
            else if (i.kind === "ulid")
                fO.test(t.data) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    validation: "ulid",
                    code: M.invalid_string,
                    message: i.message
                }),
                r.dirty());
            else if (i.kind === "url")
                try {
                    new URL(t.data)
                } catch {
                    s = this._getOrReturnCtx(t, s),
                    F(s, {
                        validation: "url",
                        code: M.invalid_string,
                        message: i.message
                    }),
                    r.dirty()
                }
            else
                i.kind === "regex" ? (i.regex.lastIndex = 0,
                i.regex.test(t.data) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    validation: "regex",
                    code: M.invalid_string,
                    message: i.message
                }),
                r.dirty())) : i.kind === "trim" ? t.data = t.data.trim() : i.kind === "includes" ? t.data.includes(i.value, i.position) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    code: M.invalid_string,
                    validation: {
                        includes: i.value,
                        position: i.position
                    },
                    message: i.message
                }),
                r.dirty()) : i.kind === "toLowerCase" ? t.data = t.data.toLowerCase() : i.kind === "toUpperCase" ? t.data = t.data.toUpperCase() : i.kind === "startsWith" ? t.data.startsWith(i.value) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    code: M.invalid_string,
                    validation: {
                        startsWith: i.value
                    },
                    message: i.message
                }),
                r.dirty()) : i.kind === "endsWith" ? t.data.endsWith(i.value) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    code: M.invalid_string,
                    validation: {
                        endsWith: i.value
                    },
                    message: i.message
                }),
                r.dirty()) : i.kind === "datetime" ? PO(i).test(t.data) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    code: M.invalid_string,
                    validation: "datetime",
                    message: i.message
                }),
                r.dirty()) : i.kind === "date" ? TO.test(t.data) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    code: M.invalid_string,
                    validation: "date",
                    message: i.message
                }),
                r.dirty()) : i.kind === "time" ? EO(i).test(t.data) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    code: M.invalid_string,
                    validation: "time",
                    message: i.message
                }),
                r.dirty()) : i.kind === "duration" ? gO.test(t.data) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    validation: "duration",
                    code: M.invalid_string,
                    message: i.message
                }),
                r.dirty()) : i.kind === "ip" ? _O(t.data, i.version) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    validation: "ip",
                    code: M.invalid_string,
                    message: i.message
                }),
                r.dirty()) : i.kind === "jwt" ? RO(t.data, i.alg) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    validation: "jwt",
                    code: M.invalid_string,
                    message: i.message
                }),
                r.dirty()) : i.kind === "cidr" ? AO(t.data, i.version) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    validation: "cidr",
                    code: M.invalid_string,
                    message: i.message
                }),
                r.dirty()) : i.kind === "base64" ? CO.test(t.data) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    validation: "base64",
                    code: M.invalid_string,
                    message: i.message
                }),
                r.dirty()) : i.kind === "base64url" ? kO.test(t.data) || (s = this._getOrReturnCtx(t, s),
                F(s, {
                    validation: "base64url",
                    code: M.invalid_string,
                    message: i.message
                }),
                r.dirty()) : le.assertNever(i);
        return {
            status: r.value,
            value: t.data
        }
    }
    _regex(t, n, r) {
        return this.refinement(s => t.test(s), {
            validation: n,
            code: M.invalid_string,
            ...U.errToObj(r)
        })
    }
    _addCheck(t) {
        return new or({
            ...this._def,
            checks: [...this._def.checks, t]
        })
    }
    email(t) {
        return this._addCheck({
            kind: "email",
            ...U.errToObj(t)
        })
    }
    url(t) {
        return this._addCheck({
            kind: "url",
            ...U.errToObj(t)
        })
    }
    emoji(t) {
        return this._addCheck({
            kind: "emoji",
            ...U.errToObj(t)
        })
    }
    uuid(t) {
        return this._addCheck({
            kind: "uuid",
            ...U.errToObj(t)
        })
    }
    nanoid(t) {
        return this._addCheck({
            kind: "nanoid",
            ...U.errToObj(t)
        })
    }
    cuid(t) {
        return this._addCheck({
            kind: "cuid",
            ...U.errToObj(t)
        })
    }
    cuid2(t) {
        return this._addCheck({
            kind: "cuid2",
            ...U.errToObj(t)
        })
    }
    ulid(t) {
        return this._addCheck({
            kind: "ulid",
            ...U.errToObj(t)
        })
    }
    base64(t) {
        return this._addCheck({
            kind: "base64",
            ...U.errToObj(t)
        })
    }
    base64url(t) {
        return this._addCheck({
            kind: "base64url",
            ...U.errToObj(t)
        })
    }
    jwt(t) {
        return this._addCheck({
            kind: "jwt",
            ...U.errToObj(t)
        })
    }
    ip(t) {
        return this._addCheck({
            kind: "ip",
            ...U.errToObj(t)
        })
    }
    cidr(t) {
        return this._addCheck({
            kind: "cidr",
            ...U.errToObj(t)
        })
    }
    datetime(t) {
        return typeof t == "string" ? this._addCheck({
            kind: "datetime",
            precision: null,
            offset: !1,
            local: !1,
            message: t
        }) : this._addCheck({
            kind: "datetime",
            precision: typeof (t == null ? void 0 : t.precision) > "u" ? null : t == null ? void 0 : t.precision,
            offset: (t == null ? void 0 : t.offset) ?? !1,
            local: (t == null ? void 0 : t.local) ?? !1,
            ...U.errToObj(t == null ? void 0 : t.message)
        })
    }
    date(t) {
        return this._addCheck({
            kind: "date",
            message: t
        })
    }
    time(t) {
        return typeof t == "string" ? this._addCheck({
            kind: "time",
            precision: null,
            message: t
        }) : this._addCheck({
            kind: "time",
            precision: typeof (t == null ? void 0 : t.precision) > "u" ? null : t == null ? void 0 : t.precision,
            ...U.errToObj(t == null ? void 0 : t.message)
        })
    }
    duration(t) {
        return this._addCheck({
            kind: "duration",
            ...U.errToObj(t)
        })
    }
    regex(t, n) {
        return this._addCheck({
            kind: "regex",
            regex: t,
            ...U.errToObj(n)
        })
    }
    includes(t, n) {
        return this._addCheck({
            kind: "includes",
            value: t,
            position: n == null ? void 0 : n.position,
            ...U.errToObj(n == null ? void 0 : n.message)
        })
    }
    startsWith(t, n) {
        return this._addCheck({
            kind: "startsWith",
            value: t,
            ...U.errToObj(n)
        })
    }
    endsWith(t, n) {
        return this._addCheck({
            kind: "endsWith",
            value: t,
            ...U.errToObj(n)
        })
    }
    min(t, n) {
        return this._addCheck({
            kind: "min",
            value: t,
            ...U.errToObj(n)
        })
    }
    max(t, n) {
        return this._addCheck({
            kind: "max",
            value: t,
            ...U.errToObj(n)
        })
    }
    length(t, n) {
        return this._addCheck({
            kind: "length",
            value: t,
            ...U.errToObj(n)
        })
    }
    nonempty(t) {
        return this.min(1, U.errToObj(t))
    }
    trim() {
        return new or({
            ...this._def,
            checks: [...this._def.checks, {
                kind: "trim"
            }]
        })
    }
    toLowerCase() {
        return new or({
            ...this._def,
            checks: [...this._def.checks, {
                kind: "toLowerCase"
            }]
        })
    }
    toUpperCase() {
        return new or({
            ...this._def,
            checks: [...this._def.checks, {
                kind: "toUpperCase"
            }]
        })
    }
    get isDatetime() {
        return !!this._def.checks.find(t => t.kind === "datetime")
    }
    get isDate() {
        return !!this._def.checks.find(t => t.kind === "date")
    }
    get isTime() {
        return !!this._def.checks.find(t => t.kind === "time")
    }
    get isDuration() {
        return !!this._def.checks.find(t => t.kind === "duration")
    }
    get isEmail() {
        return !!this._def.checks.find(t => t.kind === "email")
    }
    get isURL() {
        return !!this._def.checks.find(t => t.kind === "url")
    }
    get isEmoji() {
        return !!this._def.checks.find(t => t.kind === "emoji")
    }
    get isUUID() {
        return !!this._def.checks.find(t => t.kind === "uuid")
    }
    get isNANOID() {
        return !!this._def.checks.find(t => t.kind === "nanoid")
    }
    get isCUID() {
        return !!this._def.checks.find(t => t.kind === "cuid")
    }
    get isCUID2() {
        return !!this._def.checks.find(t => t.kind === "cuid2")
    }
    get isULID() {
        return !!this._def.checks.find(t => t.kind === "ulid")
    }
    get isIP() {
        return !!this._def.checks.find(t => t.kind === "ip")
    }
    get isCIDR() {
        return !!this._def.checks.find(t => t.kind === "cidr")
    }
    get isBase64() {
        return !!this._def.checks.find(t => t.kind === "base64")
    }
    get isBase64url() {
        return !!this._def.checks.find(t => t.kind === "base64url")
    }
    get minLength() {
        let t = null;
        for (const n of this._def.checks)
            n.kind === "min" && (t === null || n.value > t) && (t = n.value);
        return t
    }
    get maxLength() {
        let t = null;
        for (const n of this._def.checks)
            n.kind === "max" && (t === null || n.value < t) && (t = n.value);
        return t
    }
}
or.create = e => new or({
    checks: [],
    typeName: Y.ZodString,
    coerce: (e == null ? void 0 : e.coerce) ?? !1,
    ...te(e)
});
function NO(e, t) {
    const n = (e.toString().split(".")[1] || "").length
      , r = (t.toString().split(".")[1] || "").length
      , s = n > r ? n : r
      , i = Number.parseInt(e.toFixed(s).replace(".", ""))
      , o = Number.parseInt(t.toFixed(s).replace(".", ""));
    return i % o / 10 ** s
}
class Lo extends oe {
    constructor() {
        super(...arguments),
        this.min = this.gte,
        this.max = this.lte,
        this.step = this.multipleOf
    }
    _parse(t) {
        if (this._def.coerce && (t.data = Number(t.data)),
        this._getType(t) !== B.number) {
            const i = this._getOrReturnCtx(t);
            return F(i, {
                code: M.invalid_type,
                expected: B.number,
                received: i.parsedType
            }),
            Q
        }
        let r;
        const s = new xt;
        for (const i of this._def.checks)
            i.kind === "int" ? le.isInteger(t.data) || (r = this._getOrReturnCtx(t, r),
            F(r, {
                code: M.invalid_type,
                expected: "integer",
                received: "float",
                message: i.message
            }),
            s.dirty()) : i.kind === "min" ? (i.inclusive ? t.data < i.value : t.data <= i.value) && (r = this._getOrReturnCtx(t, r),
            F(r, {
                code: M.too_small,
                minimum: i.value,
                type: "number",
                inclusive: i.inclusive,
                exact: !1,
                message: i.message
            }),
            s.dirty()) : i.kind === "max" ? (i.inclusive ? t.data > i.value : t.data >= i.value) && (r = this._getOrReturnCtx(t, r),
            F(r, {
                code: M.too_big,
                maximum: i.value,
                type: "number",
                inclusive: i.inclusive,
                exact: !1,
                message: i.message
            }),
            s.dirty()) : i.kind === "multipleOf" ? NO(t.data, i.value) !== 0 && (r = this._getOrReturnCtx(t, r),
            F(r, {
                code: M.not_multiple_of,
                multipleOf: i.value,
                message: i.message
            }),
            s.dirty()) : i.kind === "finite" ? Number.isFinite(t.data) || (r = this._getOrReturnCtx(t, r),
            F(r, {
                code: M.not_finite,
                message: i.message
            }),
            s.dirty()) : le.assertNever(i);
        return {
            status: s.value,
            value: t.data
        }
    }
    gte(t, n) {
        return this.setLimit("min", t, !0, U.toString(n))
    }
    gt(t, n) {
        return this.setLimit("min", t, !1, U.toString(n))
    }
    lte(t, n) {
        return this.setLimit("max", t, !0, U.toString(n))
    }
    lt(t, n) {
        return this.setLimit("max", t, !1, U.toString(n))
    }
    setLimit(t, n, r, s) {
        return new Lo({
            ...this._def,
            checks: [...this._def.checks, {
                kind: t,
                value: n,
                inclusive: r,
                message: U.toString(s)
            }]
        })
    }
    _addCheck(t) {
        return new Lo({
            ...this._def,
            checks: [...this._def.checks, t]
        })
    }
    int(t) {
        return this._addCheck({
            kind: "int",
            message: U.toString(t)
        })
    }
    positive(t) {
        return this._addCheck({
            kind: "min",
            value: 0,
            inclusive: !1,
            message: U.toString(t)
        })
    }
    negative(t) {
        return this._addCheck({
            kind: "max",
            value: 0,
            inclusive: !1,
            message: U.toString(t)
        })
    }
    nonpositive(t) {
        return this._addCheck({
            kind: "max",
            value: 0,
            inclusive: !0,
            message: U.toString(t)
        })
    }
    nonnegative(t) {
        return this._addCheck({
            kind: "min",
            value: 0,
            inclusive: !0,
            message: U.toString(t)
        })
    }
    multipleOf(t, n) {
        return this._addCheck({
            kind: "multipleOf",
            value: t,
            message: U.toString(n)
        })
    }
    finite(t) {
        return this._addCheck({
            kind: "finite",
            message: U.toString(t)
        })
    }
    safe(t) {
        return this._addCheck({
            kind: "min",
            inclusive: !0,
            value: Number.MIN_SAFE_INTEGER,
            message: U.toString(t)
        })._addCheck({
            kind: "max",
            inclusive: !0,
            value: Number.MAX_SAFE_INTEGER,
            message: U.toString(t)
        })
    }
    get minValue() {
        let t = null;
        for (const n of this._def.checks)
            n.kind === "min" && (t === null || n.value > t) && (t = n.value);
        return t
    }
    get maxValue() {
        let t = null;
        for (const n of this._def.checks)
            n.kind === "max" && (t === null || n.value < t) && (t = n.value);
        return t
    }
    get isInt() {
        return !!this._def.checks.find(t => t.kind === "int" || t.kind === "multipleOf" && le.isInteger(t.value))
    }
    get isFinite() {
        let t = null
          , n = null;
        for (const r of this._def.checks) {
            if (r.kind === "finite" || r.kind === "int" || r.kind === "multipleOf")
                return !0;
            r.kind === "min" ? (n === null || r.value > n) && (n = r.value) : r.kind === "max" && (t === null || r.value < t) && (t = r.value)
        }
        return Number.isFinite(n) && Number.isFinite(t)
    }
}
Lo.create = e => new Lo({
    checks: [],
    typeName: Y.ZodNumber,
    coerce: (e == null ? void 0 : e.coerce) || !1,
    ...te(e)
});
class Io extends oe {
    constructor() {
        super(...arguments),
        this.min = this.gte,
        this.max = this.lte
    }
    _parse(t) {
        if (this._def.coerce)
            try {
                t.data = BigInt(t.data)
            } catch {
                return this._getInvalidInput(t)
            }
        if (this._getType(t) !== B.bigint)
            return this._getInvalidInput(t);
        let r;
        const s = new xt;
        for (const i of this._def.checks)
            i.kind === "min" ? (i.inclusive ? t.data < i.value : t.data <= i.value) && (r = this._getOrReturnCtx(t, r),
            F(r, {
                code: M.too_small,
                type: "bigint",
                minimum: i.value,
                inclusive: i.inclusive,
                message: i.message
            }),
            s.dirty()) : i.kind === "max" ? (i.inclusive ? t.data > i.value : t.data >= i.value) && (r = this._getOrReturnCtx(t, r),
            F(r, {
                code: M.too_big,
                type: "bigint",
                maximum: i.value,
                inclusive: i.inclusive,
                message: i.message
            }),
            s.dirty()) : i.kind === "multipleOf" ? t.data % i.value !== BigInt(0) && (r = this._getOrReturnCtx(t, r),
            F(r, {
                code: M.not_multiple_of,
                multipleOf: i.value,
                message: i.message
            }),
            s.dirty()) : le.assertNever(i);
        return {
            status: s.value,
            value: t.data
        }
    }
    _getInvalidInput(t) {
        const n = this._getOrReturnCtx(t);
        return F(n, {
            code: M.invalid_type,
            expected: B.bigint,
            received: n.parsedType
        }),
        Q
    }
    gte(t, n) {
        return this.setLimit("min", t, !0, U.toString(n))
    }
    gt(t, n) {
        return this.setLimit("min", t, !1, U.toString(n))
    }
    lte(t, n) {
        return this.setLimit("max", t, !0, U.toString(n))
    }
    lt(t, n) {
        return this.setLimit("max", t, !1, U.toString(n))
    }
    setLimit(t, n, r, s) {
        return new Io({
            ...this._def,
            checks: [...this._def.checks, {
                kind: t,
                value: n,
                inclusive: r,
                message: U.toString(s)
            }]
        })
    }
    _addCheck(t) {
        return new Io({
            ...this._def,
            checks: [...this._def.checks, t]
        })
    }
    positive(t) {
        return this._addCheck({
            kind: "min",
            value: BigInt(0),
            inclusive: !1,
            message: U.toString(t)
        })
    }
    negative(t) {
        return this._addCheck({
            kind: "max",
            value: BigInt(0),
            inclusive: !1,
            message: U.toString(t)
        })
    }
    nonpositive(t) {
        return this._addCheck({
            kind: "max",
            value: BigInt(0),
            inclusive: !0,
            message: U.toString(t)
        })
    }
    nonnegative(t) {
        return this._addCheck({
            kind: "min",
            value: BigInt(0),
            inclusive: !0,
            message: U.toString(t)
        })
    }
    multipleOf(t, n) {
        return this._addCheck({
            kind: "multipleOf",
            value: t,
            message: U.toString(n)
        })
    }
    get minValue() {
        let t = null;
        for (const n of this._def.checks)
            n.kind === "min" && (t === null || n.value > t) && (t = n.value);
        return t
    }
    get maxValue() {
        let t = null;
        for (const n of this._def.checks)
            n.kind === "max" && (t === null || n.value < t) && (t = n.value);
        return t
    }
}
Io.create = e => new Io({
    checks: [],
    typeName: Y.ZodBigInt,
    coerce: (e == null ? void 0 : e.coerce) ?? !1,
    ...te(e)
});
class by extends oe {
    _parse(t) {
        if (this._def.coerce && (t.data = !!t.data),
        this._getType(t) !== B.boolean) {
            const r = this._getOrReturnCtx(t);
            return F(r, {
                code: M.invalid_type,
                expected: B.boolean,
                received: r.parsedType
            }),
            Q
        }
        return jt(t.data)
    }
}
by.create = e => new by({
    typeName: Y.ZodBoolean,
    coerce: (e == null ? void 0 : e.coerce) || !1,
    ...te(e)
});
class zl extends oe {
    _parse(t) {
        if (this._def.coerce && (t.data = new Date(t.data)),
        this._getType(t) !== B.date) {
            const i = this._getOrReturnCtx(t);
            return F(i, {
                code: M.invalid_type,
                expected: B.date,
                received: i.parsedType
            }),
            Q
        }
        if (Number.isNaN(t.data.getTime())) {
            const i = this._getOrReturnCtx(t);
            return F(i, {
                code: M.invalid_date
            }),
            Q
        }
        const r = new xt;
        let s;
        for (const i of this._def.checks)
            i.kind === "min" ? t.data.getTime() < i.value && (s = this._getOrReturnCtx(t, s),
            F(s, {
                code: M.too_small,
                message: i.message,
                inclusive: !0,
                exact: !1,
                minimum: i.value,
                type: "date"
            }),
            r.dirty()) : i.kind === "max" ? t.data.getTime() > i.value && (s = this._getOrReturnCtx(t, s),
            F(s, {
                code: M.too_big,
                message: i.message,
                inclusive: !0,
                exact: !1,
                maximum: i.value,
                type: "date"
            }),
            r.dirty()) : le.assertNever(i);
        return {
            status: r.value,
            value: new Date(t.data.getTime())
        }
    }
    _addCheck(t) {
        return new zl({
            ...this._def,
            checks: [...this._def.checks, t]
        })
    }
    min(t, n) {
        return this._addCheck({
            kind: "min",
            value: t.getTime(),
            message: U.toString(n)
        })
    }
    max(t, n) {
        return this._addCheck({
            kind: "max",
            value: t.getTime(),
            message: U.toString(n)
        })
    }
    get minDate() {
        let t = null;
        for (const n of this._def.checks)
            n.kind === "min" && (t === null || n.value > t) && (t = n.value);
        return t != null ? new Date(t) : null
    }
    get maxDate() {
        let t = null;
        for (const n of this._def.checks)
            n.kind === "max" && (t === null || n.value < t) && (t = n.value);
        return t != null ? new Date(t) : null
    }
}
zl.create = e => new zl({
    checks: [],
    coerce: (e == null ? void 0 : e.coerce) || !1,
    typeName: Y.ZodDate,
    ...te(e)
});
class Sy extends oe {
    _parse(t) {
        if (this._getType(t) !== B.symbol) {
            const r = this._getOrReturnCtx(t);
            return F(r, {
                code: M.invalid_type,
                expected: B.symbol,
                received: r.parsedType
            }),
            Q
        }
        return jt(t.data)
    }
}
Sy.create = e => new Sy({
    typeName: Y.ZodSymbol,
    ...te(e)
});
class Cy extends oe {
    _parse(t) {
        if (this._getType(t) !== B.undefined) {
            const r = this._getOrReturnCtx(t);
            return F(r, {
                code: M.invalid_type,
                expected: B.undefined,
                received: r.parsedType
            }),
            Q
        }
        return jt(t.data)
    }
}
Cy.create = e => new Cy({
    typeName: Y.ZodUndefined,
    ...te(e)
});
class ky extends oe {
    _parse(t) {
        if (this._getType(t) !== B.null) {
            const r = this._getOrReturnCtx(t);
            return F(r, {
                code: M.invalid_type,
                expected: B.null,
                received: r.parsedType
            }),
            Q
        }
        return jt(t.data)
    }
}
ky.create = e => new ky({
    typeName: Y.ZodNull,
    ...te(e)
});
class Ty extends oe {
    constructor() {
        super(...arguments),
        this._any = !0
    }
    _parse(t) {
        return jt(t.data)
    }
}
Ty.create = e => new Ty({
    typeName: Y.ZodAny,
    ...te(e)
});
class Ey extends oe {
    constructor() {
        super(...arguments),
        this._unknown = !0
    }
    _parse(t) {
        return jt(t.data)
    }
}
Ey.create = e => new Ey({
    typeName: Y.ZodUnknown,
    ...te(e)
});
class Er extends oe {
    _parse(t) {
        const n = this._getOrReturnCtx(t);
        return F(n, {
            code: M.invalid_type,
            expected: B.never,
            received: n.parsedType
        }),
        Q
    }
}
Er.create = e => new Er({
    typeName: Y.ZodNever,
    ...te(e)
});
class Py extends oe {
    _parse(t) {
        if (this._getType(t) !== B.undefined) {
            const r = this._getOrReturnCtx(t);
            return F(r, {
                code: M.invalid_type,
                expected: B.void,
                received: r.parsedType
            }),
            Q
        }
        return jt(t.data)
    }
}
Py.create = e => new Py({
    typeName: Y.ZodVoid,
    ...te(e)
});
class hn extends oe {
    _parse(t) {
        const {ctx: n, status: r} = this._processInputParams(t)
          , s = this._def;
        if (n.parsedType !== B.array)
            return F(n, {
                code: M.invalid_type,
                expected: B.array,
                received: n.parsedType
            }),
            Q;
        if (s.exactLength !== null) {
            const o = n.data.length > s.exactLength.value
              , a = n.data.length < s.exactLength.value;
            (o || a) && (F(n, {
                code: o ? M.too_big : M.too_small,
                minimum: a ? s.exactLength.value : void 0,
                maximum: o ? s.exactLength.value : void 0,
                type: "array",
                inclusive: !0,
                exact: !0,
                message: s.exactLength.message
            }),
            r.dirty())
        }
        if (s.minLength !== null && n.data.length < s.minLength.value && (F(n, {
            code: M.too_small,
            minimum: s.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: s.minLength.message
        }),
        r.dirty()),
        s.maxLength !== null && n.data.length > s.maxLength.value && (F(n, {
            code: M.too_big,
            maximum: s.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: s.maxLength.message
        }),
        r.dirty()),
        n.common.async)
            return Promise.all([...n.data].map( (o, a) => s.type._parseAsync(new Tr(n,o,n.path,a)))).then(o => xt.mergeArray(r, o));
        const i = [...n.data].map( (o, a) => s.type._parseSync(new Tr(n,o,n.path,a)));
        return xt.mergeArray(r, i)
    }
    get element() {
        return this._def.type
    }
    min(t, n) {
        return new hn({
            ...this._def,
            minLength: {
                value: t,
                message: U.toString(n)
            }
        })
    }
    max(t, n) {
        return new hn({
            ...this._def,
            maxLength: {
                value: t,
                message: U.toString(n)
            }
        })
    }
    length(t, n) {
        return new hn({
            ...this._def,
            exactLength: {
                value: t,
                message: U.toString(n)
            }
        })
    }
    nonempty(t) {
        return this.min(1, t)
    }
}
hn.create = (e, t) => new hn({
    type: e,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: Y.ZodArray,
    ...te(t)
});
function xs(e) {
    if (e instanceof Te) {
        const t = {};
        for (const n in e.shape) {
            const r = e.shape[n];
            t[n] = gr.create(xs(r))
        }
        return new Te({
            ...e._def,
            shape: () => t
        })
    } else
        return e instanceof hn ? new hn({
            ...e._def,
            type: xs(e.element)
        }) : e instanceof gr ? gr.create(xs(e.unwrap())) : e instanceof pi ? pi.create(xs(e.unwrap())) : e instanceof is ? is.create(e.items.map(t => xs(t))) : e
}
class Te extends oe {
    constructor() {
        super(...arguments),
        this._cached = null,
        this.nonstrict = this.passthrough,
        this.augment = this.extend
    }
    _getCached() {
        if (this._cached !== null)
            return this._cached;
        const t = this._def.shape()
          , n = le.objectKeys(t);
        return this._cached = {
            shape: t,
            keys: n
        },
        this._cached
    }
    _parse(t) {
        if (this._getType(t) !== B.object) {
            const u = this._getOrReturnCtx(t);
            return F(u, {
                code: M.invalid_type,
                expected: B.object,
                received: u.parsedType
            }),
            Q
        }
        const {status: r, ctx: s} = this._processInputParams(t)
          , {shape: i, keys: o} = this._getCached()
          , a = [];
        if (!(this._def.catchall instanceof Er && this._def.unknownKeys === "strip"))
            for (const u in s.data)
                o.includes(u) || a.push(u);
        const l = [];
        for (const u of o) {
            const c = i[u]
              , d = s.data[u];
            l.push({
                key: {
                    status: "valid",
                    value: u
                },
                value: c._parse(new Tr(s,d,s.path,u)),
                alwaysSet: u in s.data
            })
        }
        if (this._def.catchall instanceof Er) {
            const u = this._def.unknownKeys;
            if (u === "passthrough")
                for (const c of a)
                    l.push({
                        key: {
                            status: "valid",
                            value: c
                        },
                        value: {
                            status: "valid",
                            value: s.data[c]
                        }
                    });
            else if (u === "strict")
                a.length > 0 && (F(s, {
                    code: M.unrecognized_keys,
                    keys: a
                }),
                r.dirty());
            else if (u !== "strip")
                throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
            const u = this._def.catchall;
            for (const c of a) {
                const d = s.data[c];
                l.push({
                    key: {
                        status: "valid",
                        value: c
                    },
                    value: u._parse(new Tr(s,d,s.path,c)),
                    alwaysSet: c in s.data
                })
            }
        }
        return s.common.async ? Promise.resolve().then(async () => {
            const u = [];
            for (const c of l) {
                const d = await c.key
                  , f = await c.value;
                u.push({
                    key: d,
                    value: f,
                    alwaysSet: c.alwaysSet
                })
            }
            return u
        }
        ).then(u => xt.mergeObjectSync(r, u)) : xt.mergeObjectSync(r, l)
    }
    get shape() {
        return this._def.shape()
    }
    strict(t) {
        return U.errToObj,
        new Te({
            ...this._def,
            unknownKeys: "strict",
            ...t !== void 0 ? {
                errorMap: (n, r) => {
                    var i, o;
                    const s = ((o = (i = this._def).errorMap) == null ? void 0 : o.call(i, n, r).message) ?? r.defaultError;
                    return n.code === "unrecognized_keys" ? {
                        message: U.errToObj(t).message ?? s
                    } : {
                        message: s
                    }
                }
            } : {}
        })
    }
    strip() {
        return new Te({
            ...this._def,
            unknownKeys: "strip"
        })
    }
    passthrough() {
        return new Te({
            ...this._def,
            unknownKeys: "passthrough"
        })
    }
    extend(t) {
        return new Te({
            ...this._def,
            shape: () => ({
                ...this._def.shape(),
                ...t
            })
        })
    }
    merge(t) {
        return new Te({
            unknownKeys: t._def.unknownKeys,
            catchall: t._def.catchall,
            shape: () => ({
                ...this._def.shape(),
                ...t._def.shape()
            }),
            typeName: Y.ZodObject
        })
    }
    setKey(t, n) {
        return this.augment({
            [t]: n
        })
    }
    catchall(t) {
        return new Te({
            ...this._def,
            catchall: t
        })
    }
    pick(t) {
        const n = {};
        for (const r of le.objectKeys(t))
            t[r] && this.shape[r] && (n[r] = this.shape[r]);
        return new Te({
            ...this._def,
            shape: () => n
        })
    }
    omit(t) {
        const n = {};
        for (const r of le.objectKeys(this.shape))
            t[r] || (n[r] = this.shape[r]);
        return new Te({
            ...this._def,
            shape: () => n
        })
    }
    deepPartial() {
        return xs(this)
    }
    partial(t) {
        const n = {};
        for (const r of le.objectKeys(this.shape)) {
            const s = this.shape[r];
            t && !t[r] ? n[r] = s : n[r] = s.optional()
        }
        return new Te({
            ...this._def,
            shape: () => n
        })
    }
    required(t) {
        const n = {};
        for (const r of le.objectKeys(this.shape))
            if (t && !t[r])
                n[r] = this.shape[r];
            else {
                let i = this.shape[r];
                for (; i instanceof gr; )
                    i = i._def.innerType;
                n[r] = i
            }
        return new Te({
            ...this._def,
            shape: () => n
        })
    }
    keyof() {
        return Db(le.objectKeys(this.shape))
    }
}
Te.create = (e, t) => new Te({
    shape: () => e,
    unknownKeys: "strip",
    catchall: Er.create(),
    typeName: Y.ZodObject,
    ...te(t)
});
Te.strictCreate = (e, t) => new Te({
    shape: () => e,
    unknownKeys: "strict",
    catchall: Er.create(),
    typeName: Y.ZodObject,
    ...te(t)
});
Te.lazycreate = (e, t) => new Te({
    shape: e,
    unknownKeys: "strip",
    catchall: Er.create(),
    typeName: Y.ZodObject,
    ...te(t)
});
class $l extends oe {
    _parse(t) {
        const {ctx: n} = this._processInputParams(t)
          , r = this._def.options;
        function s(i) {
            for (const a of i)
                if (a.result.status === "valid")
                    return a.result;
            for (const a of i)
                if (a.result.status === "dirty")
                    return n.common.issues.push(...a.ctx.common.issues),
                    a.result;
            const o = i.map(a => new Nn(a.ctx.common.issues));
            return F(n, {
                code: M.invalid_union,
                unionErrors: o
            }),
            Q
        }
        if (n.common.async)
            return Promise.all(r.map(async i => {
                const o = {
                    ...n,
                    common: {
                        ...n.common,
                        issues: []
                    },
                    parent: null
                };
                return {
                    result: await i._parseAsync({
                        data: n.data,
                        path: n.path,
                        parent: o
                    }),
                    ctx: o
                }
            }
            )).then(s);
        {
            let i;
            const o = [];
            for (const l of r) {
                const u = {
                    ...n,
                    common: {
                        ...n.common,
                        issues: []
                    },
                    parent: null
                }
                  , c = l._parseSync({
                    data: n.data,
                    path: n.path,
                    parent: u
                });
                if (c.status === "valid")
                    return c;
                c.status === "dirty" && !i && (i = {
                    result: c,
                    ctx: u
                }),
                u.common.issues.length && o.push(u.common.issues)
            }
            if (i)
                return n.common.issues.push(...i.ctx.common.issues),
                i.result;
            const a = o.map(l => new Nn(l));
            return F(n, {
                code: M.invalid_union,
                unionErrors: a
            }),
            Q
        }
    }
    get options() {
        return this._def.options
    }
}
$l.create = (e, t) => new $l({
    options: e,
    typeName: Y.ZodUnion,
    ...te(t)
});
function sf(e, t) {
    const n = Zn(e)
      , r = Zn(t);
    if (e === t)
        return {
            valid: !0,
            data: e
        };
    if (n === B.object && r === B.object) {
        const s = le.objectKeys(t)
          , i = le.objectKeys(e).filter(a => s.indexOf(a) !== -1)
          , o = {
            ...e,
            ...t
        };
        for (const a of i) {
            const l = sf(e[a], t[a]);
            if (!l.valid)
                return {
                    valid: !1
                };
            o[a] = l.data
        }
        return {
            valid: !0,
            data: o
        }
    } else if (n === B.array && r === B.array) {
        if (e.length !== t.length)
            return {
                valid: !1
            };
        const s = [];
        for (let i = 0; i < e.length; i++) {
            const o = e[i]
              , a = t[i]
              , l = sf(o, a);
            if (!l.valid)
                return {
                    valid: !1
                };
            s.push(l.data)
        }
        return {
            valid: !0,
            data: s
        }
    } else
        return n === B.date && r === B.date && +e == +t ? {
            valid: !0,
            data: e
        } : {
            valid: !1
        }
}
class Bl extends oe {
    _parse(t) {
        const {status: n, ctx: r} = this._processInputParams(t)
          , s = (i, o) => {
            if (vy(i) || vy(o))
                return Q;
            const a = sf(i.value, o.value);
            return a.valid ? ((xy(i) || xy(o)) && n.dirty(),
            {
                status: n.value,
                value: a.data
            }) : (F(r, {
                code: M.invalid_intersection_types
            }),
            Q)
        }
        ;
        return r.common.async ? Promise.all([this._def.left._parseAsync({
            data: r.data,
            path: r.path,
            parent: r
        }), this._def.right._parseAsync({
            data: r.data,
            path: r.path,
            parent: r
        })]).then( ([i,o]) => s(i, o)) : s(this._def.left._parseSync({
            data: r.data,
            path: r.path,
            parent: r
        }), this._def.right._parseSync({
            data: r.data,
            path: r.path,
            parent: r
        }))
    }
}
Bl.create = (e, t, n) => new Bl({
    left: e,
    right: t,
    typeName: Y.ZodIntersection,
    ...te(n)
});
class is extends oe {
    _parse(t) {
        const {status: n, ctx: r} = this._processInputParams(t);
        if (r.parsedType !== B.array)
            return F(r, {
                code: M.invalid_type,
                expected: B.array,
                received: r.parsedType
            }),
            Q;
        if (r.data.length < this._def.items.length)
            return F(r, {
                code: M.too_small,
                minimum: this._def.items.length,
                inclusive: !0,
                exact: !1,
                type: "array"
            }),
            Q;
        !this._def.rest && r.data.length > this._def.items.length && (F(r, {
            code: M.too_big,
            maximum: this._def.items.length,
            inclusive: !0,
            exact: !1,
            type: "array"
        }),
        n.dirty());
        const i = [...r.data].map( (o, a) => {
            const l = this._def.items[a] || this._def.rest;
            return l ? l._parse(new Tr(r,o,r.path,a)) : null
        }
        ).filter(o => !!o);
        return r.common.async ? Promise.all(i).then(o => xt.mergeArray(n, o)) : xt.mergeArray(n, i)
    }
    get items() {
        return this._def.items
    }
    rest(t) {
        return new is({
            ...this._def,
            rest: t
        })
    }
}
is.create = (e, t) => {
    if (!Array.isArray(e))
        throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
    return new is({
        items: e,
        typeName: Y.ZodTuple,
        rest: null,
        ...te(t)
    })
}
;
class _y extends oe {
    get keySchema() {
        return this._def.keyType
    }
    get valueSchema() {
        return this._def.valueType
    }
    _parse(t) {
        const {status: n, ctx: r} = this._processInputParams(t);
        if (r.parsedType !== B.map)
            return F(r, {
                code: M.invalid_type,
                expected: B.map,
                received: r.parsedType
            }),
            Q;
        const s = this._def.keyType
          , i = this._def.valueType
          , o = [...r.data.entries()].map( ([a,l], u) => ({
            key: s._parse(new Tr(r,a,r.path,[u, "key"])),
            value: i._parse(new Tr(r,l,r.path,[u, "value"]))
        }));
        if (r.common.async) {
            const a = new Map;
            return Promise.resolve().then(async () => {
                for (const l of o) {
                    const u = await l.key
                      , c = await l.value;
                    if (u.status === "aborted" || c.status === "aborted")
                        return Q;
                    (u.status === "dirty" || c.status === "dirty") && n.dirty(),
                    a.set(u.value, c.value)
                }
                return {
                    status: n.value,
                    value: a
                }
            }
            )
        } else {
            const a = new Map;
            for (const l of o) {
                const u = l.key
                  , c = l.value;
                if (u.status === "aborted" || c.status === "aborted")
                    return Q;
                (u.status === "dirty" || c.status === "dirty") && n.dirty(),
                a.set(u.value, c.value)
            }
            return {
                status: n.value,
                value: a
            }
        }
    }
}
_y.create = (e, t, n) => new _y({
    valueType: t,
    keyType: e,
    typeName: Y.ZodMap,
    ...te(n)
});
class Vo extends oe {
    _parse(t) {
        const {status: n, ctx: r} = this._processInputParams(t);
        if (r.parsedType !== B.set)
            return F(r, {
                code: M.invalid_type,
                expected: B.set,
                received: r.parsedType
            }),
            Q;
        const s = this._def;
        s.minSize !== null && r.data.size < s.minSize.value && (F(r, {
            code: M.too_small,
            minimum: s.minSize.value,
            type: "set",
            inclusive: !0,
            exact: !1,
            message: s.minSize.message
        }),
        n.dirty()),
        s.maxSize !== null && r.data.size > s.maxSize.value && (F(r, {
            code: M.too_big,
            maximum: s.maxSize.value,
            type: "set",
            inclusive: !0,
            exact: !1,
            message: s.maxSize.message
        }),
        n.dirty());
        const i = this._def.valueType;
        function o(l) {
            const u = new Set;
            for (const c of l) {
                if (c.status === "aborted")
                    return Q;
                c.status === "dirty" && n.dirty(),
                u.add(c.value)
            }
            return {
                status: n.value,
                value: u
            }
        }
        const a = [...r.data.values()].map( (l, u) => i._parse(new Tr(r,l,r.path,u)));
        return r.common.async ? Promise.all(a).then(l => o(l)) : o(a)
    }
    min(t, n) {
        return new Vo({
            ...this._def,
            minSize: {
                value: t,
                message: U.toString(n)
            }
        })
    }
    max(t, n) {
        return new Vo({
            ...this._def,
            maxSize: {
                value: t,
                message: U.toString(n)
            }
        })
    }
    size(t, n) {
        return this.min(t, n).max(t, n)
    }
    nonempty(t) {
        return this.min(1, t)
    }
}
Vo.create = (e, t) => new Vo({
    valueType: e,
    minSize: null,
    maxSize: null,
    typeName: Y.ZodSet,
    ...te(t)
});
class Ry extends oe {
    get schema() {
        return this._def.getter()
    }
    _parse(t) {
        const {ctx: n} = this._processInputParams(t);
        return this._def.getter()._parse({
            data: n.data,
            path: n.path,
            parent: n
        })
    }
}
Ry.create = (e, t) => new Ry({
    getter: e,
    typeName: Y.ZodLazy,
    ...te(t)
});
class Ay extends oe {
    _parse(t) {
        if (t.data !== this._def.value) {
            const n = this._getOrReturnCtx(t);
            return F(n, {
                received: n.data,
                code: M.invalid_literal,
                expected: this._def.value
            }),
            Q
        }
        return {
            status: "valid",
            value: t.data
        }
    }
    get value() {
        return this._def.value
    }
}
Ay.create = (e, t) => new Ay({
    value: e,
    typeName: Y.ZodLiteral,
    ...te(t)
});
function Db(e, t) {
    return new fi({
        values: e,
        typeName: Y.ZodEnum,
        ...te(t)
    })
}
class fi extends oe {
    _parse(t) {
        if (typeof t.data != "string") {
            const n = this._getOrReturnCtx(t)
              , r = this._def.values;
            return F(n, {
                expected: le.joinValues(r),
                received: n.parsedType,
                code: M.invalid_type
            }),
            Q
        }
        if (this._cache || (this._cache = new Set(this._def.values)),
        !this._cache.has(t.data)) {
            const n = this._getOrReturnCtx(t)
              , r = this._def.values;
            return F(n, {
                received: n.data,
                code: M.invalid_enum_value,
                options: r
            }),
            Q
        }
        return jt(t.data)
    }
    get options() {
        return this._def.values
    }
    get enum() {
        const t = {};
        for (const n of this._def.values)
            t[n] = n;
        return t
    }
    get Values() {
        const t = {};
        for (const n of this._def.values)
            t[n] = n;
        return t
    }
    get Enum() {
        const t = {};
        for (const n of this._def.values)
            t[n] = n;
        return t
    }
    extract(t, n=this._def) {
        return fi.create(t, {
            ...this._def,
            ...n
        })
    }
    exclude(t, n=this._def) {
        return fi.create(this.options.filter(r => !t.includes(r)), {
            ...this._def,
            ...n
        })
    }
}
fi.create = Db;
class Ny extends oe {
    _parse(t) {
        const n = le.getValidEnumValues(this._def.values)
          , r = this._getOrReturnCtx(t);
        if (r.parsedType !== B.string && r.parsedType !== B.number) {
            const s = le.objectValues(n);
            return F(r, {
                expected: le.joinValues(s),
                received: r.parsedType,
                code: M.invalid_type
            }),
            Q
        }
        if (this._cache || (this._cache = new Set(le.getValidEnumValues(this._def.values))),
        !this._cache.has(t.data)) {
            const s = le.objectValues(n);
            return F(r, {
                received: r.data,
                code: M.invalid_enum_value,
                options: s
            }),
            Q
        }
        return jt(t.data)
    }
    get enum() {
        return this._def.values
    }
}
Ny.create = (e, t) => new Ny({
    values: e,
    typeName: Y.ZodNativeEnum,
    ...te(t)
});
class Ul extends oe {
    unwrap() {
        return this._def.type
    }
    _parse(t) {
        const {ctx: n} = this._processInputParams(t);
        if (n.parsedType !== B.promise && n.common.async === !1)
            return F(n, {
                code: M.invalid_type,
                expected: B.promise,
                received: n.parsedType
            }),
            Q;
        const r = n.parsedType === B.promise ? n.data : Promise.resolve(n.data);
        return jt(r.then(s => this._def.type.parseAsync(s, {
            path: n.path,
            errorMap: n.common.contextualErrorMap
        })))
    }
}
Ul.create = (e, t) => new Ul({
    type: e,
    typeName: Y.ZodPromise,
    ...te(t)
});
class hi extends oe {
    innerType() {
        return this._def.schema
    }
    sourceType() {
        return this._def.schema._def.typeName === Y.ZodEffects ? this._def.schema.sourceType() : this._def.schema
    }
    _parse(t) {
        const {status: n, ctx: r} = this._processInputParams(t)
          , s = this._def.effect || null
          , i = {
            addIssue: o => {
                F(r, o),
                o.fatal ? n.abort() : n.dirty()
            }
            ,
            get path() {
                return r.path
            }
        };
        if (i.addIssue = i.addIssue.bind(i),
        s.type === "preprocess") {
            const o = s.transform(r.data, i);
            if (r.common.async)
                return Promise.resolve(o).then(async a => {
                    if (n.value === "aborted")
                        return Q;
                    const l = await this._def.schema._parseAsync({
                        data: a,
                        path: r.path,
                        parent: r
                    });
                    return l.status === "aborted" ? Q : l.status === "dirty" || n.value === "dirty" ? Gi(l.value) : l
                }
                );
            {
                if (n.value === "aborted")
                    return Q;
                const a = this._def.schema._parseSync({
                    data: o,
                    path: r.path,
                    parent: r
                });
                return a.status === "aborted" ? Q : a.status === "dirty" || n.value === "dirty" ? Gi(a.value) : a
            }
        }
        if (s.type === "refinement") {
            const o = a => {
                const l = s.refinement(a, i);
                if (r.common.async)
                    return Promise.resolve(l);
                if (l instanceof Promise)
                    throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
                return a
            }
            ;
            if (r.common.async === !1) {
                const a = this._def.schema._parseSync({
                    data: r.data,
                    path: r.path,
                    parent: r
                });
                return a.status === "aborted" ? Q : (a.status === "dirty" && n.dirty(),
                o(a.value),
                {
                    status: n.value,
                    value: a.value
                })
            } else
                return this._def.schema._parseAsync({
                    data: r.data,
                    path: r.path,
                    parent: r
                }).then(a => a.status === "aborted" ? Q : (a.status === "dirty" && n.dirty(),
                o(a.value).then( () => ({
                    status: n.value,
                    value: a.value
                }))))
        }
        if (s.type === "transform")
            if (r.common.async === !1) {
                const o = this._def.schema._parseSync({
                    data: r.data,
                    path: r.path,
                    parent: r
                });
                if (!di(o))
                    return Q;
                const a = s.transform(o.value, i);
                if (a instanceof Promise)
                    throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
                return {
                    status: n.value,
                    value: a
                }
            } else
                return this._def.schema._parseAsync({
                    data: r.data,
                    path: r.path,
                    parent: r
                }).then(o => di(o) ? Promise.resolve(s.transform(o.value, i)).then(a => ({
                    status: n.value,
                    value: a
                })) : Q);
        le.assertNever(s)
    }
}
hi.create = (e, t, n) => new hi({
    schema: e,
    typeName: Y.ZodEffects,
    effect: t,
    ...te(n)
});
hi.createWithPreprocess = (e, t, n) => new hi({
    schema: t,
    effect: {
        type: "preprocess",
        transform: e
    },
    typeName: Y.ZodEffects,
    ...te(n)
});
class gr extends oe {
    _parse(t) {
        return this._getType(t) === B.undefined ? jt(void 0) : this._def.innerType._parse(t)
    }
    unwrap() {
        return this._def.innerType
    }
}
gr.create = (e, t) => new gr({
    innerType: e,
    typeName: Y.ZodOptional,
    ...te(t)
});
class pi extends oe {
    _parse(t) {
        return this._getType(t) === B.null ? jt(null) : this._def.innerType._parse(t)
    }
    unwrap() {
        return this._def.innerType
    }
}
pi.create = (e, t) => new pi({
    innerType: e,
    typeName: Y.ZodNullable,
    ...te(t)
});
class of extends oe {
    _parse(t) {
        const {ctx: n} = this._processInputParams(t);
        let r = n.data;
        return n.parsedType === B.undefined && (r = this._def.defaultValue()),
        this._def.innerType._parse({
            data: r,
            path: n.path,
            parent: n
        })
    }
    removeDefault() {
        return this._def.innerType
    }
}
of.create = (e, t) => new of({
    innerType: e,
    typeName: Y.ZodDefault,
    defaultValue: typeof t.default == "function" ? t.default : () => t.default,
    ...te(t)
});
class af extends oe {
    _parse(t) {
        const {ctx: n} = this._processInputParams(t)
          , r = {
            ...n,
            common: {
                ...n.common,
                issues: []
            }
        }
          , s = this._def.innerType._parse({
            data: r.data,
            path: r.path,
            parent: {
                ...r
            }
        });
        return Fl(s) ? s.then(i => ({
            status: "valid",
            value: i.status === "valid" ? i.value : this._def.catchValue({
                get error() {
                    return new Nn(r.common.issues)
                },
                input: r.data
            })
        })) : {
            status: "valid",
            value: s.status === "valid" ? s.value : this._def.catchValue({
                get error() {
                    return new Nn(r.common.issues)
                },
                input: r.data
            })
        }
    }
    removeCatch() {
        return this._def.innerType
    }
}
af.create = (e, t) => new af({
    innerType: e,
    typeName: Y.ZodCatch,
    catchValue: typeof t.catch == "function" ? t.catch : () => t.catch,
    ...te(t)
});
class jy extends oe {
    _parse(t) {
        if (this._getType(t) !== B.nan) {
            const r = this._getOrReturnCtx(t);
            return F(r, {
                code: M.invalid_type,
                expected: B.nan,
                received: r.parsedType
            }),
            Q
        }
        return {
            status: "valid",
            value: t.data
        }
    }
}
jy.create = e => new jy({
    typeName: Y.ZodNaN,
    ...te(e)
});
class jO extends oe {
    _parse(t) {
        const {ctx: n} = this._processInputParams(t)
          , r = n.data;
        return this._def.type._parse({
            data: r,
            path: n.path,
            parent: n
        })
    }
    unwrap() {
        return this._def.type
    }
}
class qh extends oe {
    _parse(t) {
        const {status: n, ctx: r} = this._processInputParams(t);
        if (r.common.async)
            return (async () => {
                const i = await this._def.in._parseAsync({
                    data: r.data,
                    path: r.path,
                    parent: r
                });
                return i.status === "aborted" ? Q : i.status === "dirty" ? (n.dirty(),
                Gi(i.value)) : this._def.out._parseAsync({
                    data: i.value,
                    path: r.path,
                    parent: r
                })
            }
            )();
        {
            const s = this._def.in._parseSync({
                data: r.data,
                path: r.path,
                parent: r
            });
            return s.status === "aborted" ? Q : s.status === "dirty" ? (n.dirty(),
            {
                status: "dirty",
                value: s.value
            }) : this._def.out._parseSync({
                data: s.value,
                path: r.path,
                parent: r
            })
        }
    }
    static create(t, n) {
        return new qh({
            in: t,
            out: n,
            typeName: Y.ZodPipeline
        })
    }
}
class lf extends oe {
    _parse(t) {
        const n = this._def.innerType._parse(t)
          , r = s => (di(s) && (s.value = Object.freeze(s.value)),
        s);
        return Fl(n) ? n.then(s => r(s)) : r(n)
    }
    unwrap() {
        return this._def.innerType
    }
}
lf.create = (e, t) => new lf({
    innerType: e,
    typeName: Y.ZodReadonly,
    ...te(t)
});
Te.lazycreate;
var Y;
(function(e) {
    e.ZodString = "ZodString",
    e.ZodNumber = "ZodNumber",
    e.ZodNaN = "ZodNaN",
    e.ZodBigInt = "ZodBigInt",
    e.ZodBoolean = "ZodBoolean",
    e.ZodDate = "ZodDate",
    e.ZodSymbol = "ZodSymbol",
    e.ZodUndefined = "ZodUndefined",
    e.ZodNull = "ZodNull",
    e.ZodAny = "ZodAny",
    e.ZodUnknown = "ZodUnknown",
    e.ZodNever = "ZodNever",
    e.ZodVoid = "ZodVoid",
    e.ZodArray = "ZodArray",
    e.ZodObject = "ZodObject",
    e.ZodUnion = "ZodUnion",
    e.ZodDiscriminatedUnion = "ZodDiscriminatedUnion",
    e.ZodIntersection = "ZodIntersection",
    e.ZodTuple = "ZodTuple",
    e.ZodRecord = "ZodRecord",
    e.ZodMap = "ZodMap",
    e.ZodSet = "ZodSet",
    e.ZodFunction = "ZodFunction",
    e.ZodLazy = "ZodLazy",
    e.ZodLiteral = "ZodLiteral",
    e.ZodEnum = "ZodEnum",
    e.ZodEffects = "ZodEffects",
    e.ZodNativeEnum = "ZodNativeEnum",
    e.ZodOptional = "ZodOptional",
    e.ZodNullable = "ZodNullable",
    e.ZodDefault = "ZodDefault",
    e.ZodCatch = "ZodCatch",
    e.ZodPromise = "ZodPromise",
    e.ZodBranded = "ZodBranded",
    e.ZodPipeline = "ZodPipeline",
    e.ZodReadonly = "ZodReadonly"
}
)(Y || (Y = {}));
const Na = or.create;
Er.create;
hn.create;
const MO = Te.create;
Te.strictCreate;
$l.create;
Bl.create;
is.create;
fi.create;
Ul.create;
gr.create;
pi.create;
const OO = MO({
    name: Na().trim().min(1, "Name is required").max(100),
    email: Na().trim().email("Invalid email").max(255),
    company: Na().trim().max(100).optional(),
    message: Na().trim().min(1, "Message is required").max(1e3)
})
  , DO = () => {
    const [e,t] = b.useState({
        name: "",
        email: "",
        company: "",
        message: ""
    })
      , [n,r] = b.useState({})
      , s = o => {
        o.preventDefault();
        const a = OO.safeParse(e);
        if (!a.success) {
            const l = {};
            a.error.errors.forEach(u => {
                u.path[0] && (l[u.path[0]] = u.message)
            }
            ),
            r(l);
            return
        }
        r({}),
        Sd.success("Thank you for reaching out! We'll be in touch soon."),
        t({
            name: "",
            email: "",
            company: "",
            message: ""
        })
    }
      , i = "w-full px-4 py-3 font-body text-sm bg-muted border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-secondary text-foreground placeholder:text-muted-foreground";
    return x.jsxs("div", {
        className: "min-h-screen",
        children: [x.jsx(Pi, {}), x.jsx("main", {
            className: "pt-20",
            children: x.jsx("section", {
                className: "section-padding bg-background",
                children: x.jsx("div", {
                    className: "container-custom max-w-5xl mx-auto",
                    children: x.jsxs("div", {
                        className: "grid grid-cols-1 lg:grid-cols-2 gap-16",
                        children: [x.jsxs(Le.div, {
                            initial: {
                                opacity: 0,
                                x: -30
                            },
                            animate: {
                                opacity: 1,
                                x: 0
                            },
                            transition: {
                                duration: .8
                            },
                            children: [x.jsx("span", {
                                className: "font-body text-xs tracking-[0.25em] uppercase text-secondary font-semibold",
                                children: "Get In Touch"
                            }), x.jsx("h1", {
                                className: "font-heading text-4xl sm:text-5xl font-bold text-foreground mt-3 mb-6",
                                children: "Contact Us"
                            }), x.jsx("p", {
                                className: "font-body text-muted-foreground leading-relaxed mb-8",
                                children: "Whether you're interested in wholesale pricing, distribution partnerships, or have questions about our products, we'd love to hear from you."
                            }), x.jsxs("div", {
                                className: "font-body text-sm text-muted-foreground space-y-3",
                                children: [x.jsxs("p", {
                                    children: [x.jsx("strong", {
                                        className: "text-foreground",
                                        children: "Address:"
                                    }), " 123 Premium Way, Los Angeles, CA 90001"]
                                }), x.jsxs("p", {
                                    children: [x.jsx("strong", {
                                        className: "text-foreground",
                                        children: "Phone:"
                                    }), " (800) 555-VITA"]
                                }), x.jsxs("p", {
                                    children: [x.jsx("strong", {
                                        className: "text-foreground",
                                        children: "Email:"
                                    }), " info@terravita.com"]
                                })]
                            })]
                        }), x.jsxs(Le.form, {
                            onSubmit: s,
                            initial: {
                                opacity: 0,
                                x: 30
                            },
                            animate: {
                                opacity: 1,
                                x: 0
                            },
                            transition: {
                                duration: .8,
                                delay: .2
                            },
                            className: "space-y-5",
                            children: [x.jsxs("div", {
                                children: [x.jsx("input", {
                                    type: "text",
                                    placeholder: "Name *",
                                    value: e.name,
                                    onChange: o => t({
                                        ...e,
                                        name: o.target.value
                                    }),
                                    className: i,
                                    maxLength: 100
                                }), n.name && x.jsx("p", {
                                    className: "font-body text-xs text-destructive mt-1",
                                    children: n.name
                                })]
                            }), x.jsxs("div", {
                                children: [x.jsx("input", {
                                    type: "email",
                                    placeholder: "Email *",
                                    value: e.email,
                                    onChange: o => t({
                                        ...e,
                                        email: o.target.value
                                    }),
                                    className: i,
                                    maxLength: 255
                                }), n.email && x.jsx("p", {
                                    className: "font-body text-xs text-destructive mt-1",
                                    children: n.email
                                })]
                            }), x.jsx("div", {
                                children: x.jsx("input", {
                                    type: "text",
                                    placeholder: "Company (optional)",
                                    value: e.company,
                                    onChange: o => t({
                                        ...e,
                                        company: o.target.value
                                    }),
                                    className: i,
                                    maxLength: 100
                                })
                            }), x.jsxs("div", {
                                children: [x.jsx("textarea", {
                                    placeholder: "Message *",
                                    value: e.message,
                                    onChange: o => t({
                                        ...e,
                                        message: o.target.value
                                    }),
                                    rows: 5,
                                    className: i,
                                    maxLength: 1e3
                                }), n.message && x.jsx("p", {
                                    className: "font-body text-xs text-destructive mt-1",
                                    children: n.message
                                })]
                            }), x.jsx("button", {
                                type: "submit",
                                className: "w-full px-8 py-4 bg-secondary text-secondary-foreground font-body font-semibold text-sm tracking-wider uppercase rounded-sm hover:bg-secondary/90 transition-colors",
                                children: "Send Message"
                            })]
                        })]
                    })
                })
            })
        }), x.jsx(_i, {})]
    })
}
  , LO = [{
    icon: Jx,
    label: "SQF Certified",
    desc: "Safe Quality Food Program ensures the highest food safety standards throughout our supply chain."
}, {
    icon: Yx,
    label: "Kosher Certified",
    desc: "Our products are certified Kosher, meeting all dietary requirements and rabbinic supervision standards."
}, {
    icon: Xx,
    label: "HACCP Compliant",
    desc: "Hazard Analysis and Critical Control Points — systematic preventive approach to food safety."
}, {
    icon: qx,
    label: "Non-GMO Verified",
    desc: "Our ingredients are verified non-GMO, ensuring natural and unmodified food products."
}]
  , IO = () => x.jsxs("div", {
    className: "min-h-screen",
    children: [x.jsx(Pi, {}), x.jsx("main", {
        className: "pt-20",
        children: x.jsx("section", {
            className: "section-padding bg-background",
            children: x.jsxs("div", {
                className: "container-custom",
                children: [x.jsxs("div", {
                    className: "text-center mb-14",
                    children: [x.jsx("span", {
                        className: "font-body text-xs tracking-[0.25em] uppercase text-secondary font-semibold",
                        children: "Standards"
                    }), x.jsx("h1", {
                        className: "font-heading text-4xl sm:text-5xl font-bold text-foreground mt-3 mb-4",
                        children: "Our Certifications"
                    }), x.jsx("p", {
                        className: "font-body text-muted-foreground max-w-2xl mx-auto",
                        children: "Quality and safety are at the heart of everything we do. Our certifications reflect our commitment to excellence."
                    })]
                }), x.jsx("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto",
                    children: LO.map( (e, t) => x.jsxs(Le.div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0
                        },
                        transition: {
                            duration: .5,
                            delay: t * .1
                        },
                        className: "bg-card p-8 rounded-sm shadow-sm",
                        children: [x.jsx(e.icon, {
                            className: "w-12 h-12 text-secondary mb-4",
                            strokeWidth: 1.5
                        }), x.jsx("h2", {
                            className: "font-heading text-xl font-bold text-card-foreground mb-3",
                            children: e.label
                        }), x.jsx("p", {
                            className: "font-body text-muted-foreground leading-relaxed",
                            children: e.desc
                        })]
                    }, e.label))
                })]
            })
        })
    }), x.jsx(_i, {})]
})
  , VO = "/assets/oil-guide-hero-D6FABH1j.jpg"
  , FO = () => x.jsxs("div", {
    className: "min-h-screen",
    children: [x.jsx(Pi, {}), x.jsx("main", {
        className: "pt-20",
        children: x.jsx("section", {
            className: "section-padding bg-background",
            children: x.jsxs("div", {
                className: "container-custom max-w-3xl mx-auto",
                children: [x.jsxs("div", {
                    className: "text-center mb-14",
                    children: [x.jsx("span", {
                        className: "font-body text-xs tracking-[0.25em] uppercase text-secondary font-semibold",
                        children: "Education"
                    }), x.jsx("h1", {
                        className: "font-heading text-4xl sm:text-5xl font-bold text-foreground mt-3 mb-4",
                        children: "Learn About Cooking Oil"
                    }), x.jsx("p", {
                        className: "font-body text-muted-foreground",
                        children: "Your complete guide to choosing and using premium cooking oils."
                    })]
                }), x.jsx(Le.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        duration: .6
                    },
                    className: "mb-14 rounded-sm overflow-hidden",
                    children: x.jsx("img", {
                        src: VO,
                        alt: "Premium cooking oil being poured",
                        className: "w-full h-auto object-cover",
                        loading: "lazy"
                    })
                }), [{
                    title: "Choosing the Right Oil",
                    content: "Different oils have different smoke points, flavors, and nutritional profiles. Extra virgin olive oil excels in dressings and low-heat cooking, while avocado oil is perfect for high-heat searing. Sunflower oil offers a neutral flavor for everyday frying."
                }, {
                    title: "Smoke Points Matter",
                    content: "The smoke point is the temperature at which oil begins to break down and produce harmful compounds. For deep frying, use oils with high smoke points like refined sunflower (450°F) or avocado oil (520°F). For sautéing, extra virgin olive oil (375°F) works beautifully."
                }, {
                    title: "Storage & Freshness",
                    content: "Store oils in a cool, dark place away from heat and light. Premium oils like extra virgin olive oil are best used within 12–18 months of production. Always check the harvest date on the label for maximum freshness and flavor."
                }, {
                    title: "Health Benefits",
                    content: "Premium cooking oils are rich in healthy fats. Olive oil provides heart-healthy monounsaturated fats and antioxidants. Coconut oil offers medium-chain triglycerides (MCTs). Avocado oil is rich in oleic acid and vitamin E."
                }].map( (e, t) => x.jsxs(Le.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        duration: .5,
                        delay: t * .1
                    },
                    className: "mb-10",
                    children: [x.jsx("h2", {
                        className: "font-heading text-2xl font-bold text-foreground mb-3",
                        children: e.title
                    }), x.jsx("p", {
                        className: "font-body text-muted-foreground leading-relaxed",
                        children: e.content
                    })]
                }, e.title))]
            })
        })
    }), x.jsx(_i, {})]
})
  , zO = () => {
    const e = xi();
    return b.useEffect( () => {
        console.error("404 Error: User attempted to access non-existent route:", e.pathname)
    }
    , [e.pathname]),
    x.jsx("div", {
        className: "flex min-h-screen items-center justify-center bg-muted",
        children: x.jsxs("div", {
            className: "text-center",
            children: [x.jsx("h1", {
                className: "mb-4 text-4xl font-bold",
                children: "404"
            }), x.jsx("p", {
                className: "mb-4 text-xl text-muted-foreground",
                children: "Oops! Page not found"
            }), x.jsx("a", {
                href: "/",
                className: "text-primary underline hover:text-primary/90",
                children: "Return to Home"
            })]
        })
    })
}
  , $O = new Fk
  , BO = () => x.jsx($k, {
    client: $O,
    children: x.jsxs(UR, {
        children: [x.jsx(s_, {}), x.jsx(xE, {}), x.jsx(VT, {
            children: x.jsxs(NT, {
                children: [x.jsx(Un, {
                    path: "/",
                    element: x.jsx(rO, {})
                }), x.jsx(Un, {
                    path: "/products",
                    element: x.jsx(iO, {})
                }), x.jsx(Un, {
                    path: "/about",
                    element: x.jsx(oO, {})
                }), x.jsx(Un, {
                    path: "/contact",
                    element: x.jsx(DO, {})
                }), x.jsx(Un, {
                    path: "/certifications",
                    element: x.jsx(IO, {})
                }), x.jsx(Un, {
                    path: "/cooking-oil-guide",
                    element: x.jsx(FO, {})
                }), x.jsx(Un, {
                    path: "*",
                    element: x.jsx(zO, {})
                })]
            })
        })]
    })
});
nx(document.getElementById("root")).render(x.jsx(BO, {}));

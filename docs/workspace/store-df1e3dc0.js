define(['exports'], (function (exports) { 'use strict';

	var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};

	function getDefaultExportFromCjs (x) {
		return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
	}

	function getAugmentedNamespace(n) {
	  if (n.__esModule) return n;
	  var f = n.default;
		if (typeof f == "function") {
			var a = function a () {
				if (this instanceof a) {
					var args = [null];
					args.push.apply(args, arguments);
					var Ctor = Function.bind.apply(f, args);
					return new Ctor();
				}
				return f.apply(this, arguments);
			};
			a.prototype = f.prototype;
	  } else a = {};
	  Object.defineProperty(a, '__esModule', {value: true});
		Object.keys(n).forEach(function (k) {
			var d = Object.getOwnPropertyDescriptor(n, k);
			Object.defineProperty(a, k, d.get ? d : {
				enumerable: true,
				get: function () {
					return n[k];
				}
			});
		});
		return a;
	}

	exports.reactExports = {};
	var react = {
	  get exports(){ return exports.reactExports; },
	  set exports(v){ exports.reactExports = v; },
	};

	var react_production_min = {};

	/**
	 * @license React
	 * react.production.min.js
	 *
	 * Copyright (c) Facebook, Inc. and its affiliates.
	 *
	 * This source code is licensed under the MIT license found in the
	 * LICENSE file in the root directory of this source tree.
	 */

	var hasRequiredReact_production_min;

	function requireReact_production_min () {
		if (hasRequiredReact_production_min) return react_production_min;
		hasRequiredReact_production_min = 1;
	var l=Symbol.for("react.element"),n=Symbol.for("react.portal"),p=Symbol.for("react.fragment"),q=Symbol.for("react.strict_mode"),r=Symbol.for("react.profiler"),t=Symbol.for("react.provider"),u=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),w=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),z=Symbol.iterator;function A(a){if(null===a||"object"!==typeof a)return null;a=z&&a[z]||a["@@iterator"];return "function"===typeof a?a:null}
		var B={isMounted:function(){return !1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,D={};function E(a,b,e){this.props=a;this.context=b;this.refs=D;this.updater=e||B;}E.prototype.isReactComponent={};
		E.prototype.setState=function(a,b){if("object"!==typeof a&&"function"!==typeof a&&null!=a)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,a,b,"setState");};E.prototype.forceUpdate=function(a){this.updater.enqueueForceUpdate(this,a,"forceUpdate");};function F(){}F.prototype=E.prototype;function G(a,b,e){this.props=a;this.context=b;this.refs=D;this.updater=e||B;}var H=G.prototype=new F;
		H.constructor=G;C(H,E.prototype);H.isPureReactComponent=!0;var I=Array.isArray,J=Object.prototype.hasOwnProperty,K={current:null},L={key:!0,ref:!0,__self:!0,__source:!0};
		function M(a,b,e){var d,c={},k=null,h=null;if(null!=b)for(d in void 0!==b.ref&&(h=b.ref),void 0!==b.key&&(k=""+b.key),b)J.call(b,d)&&!L.hasOwnProperty(d)&&(c[d]=b[d]);var g=arguments.length-2;if(1===g)c.children=e;else if(1<g){for(var f=Array(g),m=0;m<g;m++)f[m]=arguments[m+2];c.children=f;}if(a&&a.defaultProps)for(d in g=a.defaultProps,g)void 0===c[d]&&(c[d]=g[d]);return {$$typeof:l,type:a,key:k,ref:h,props:c,_owner:K.current}}
		function N(a,b){return {$$typeof:l,type:a.type,key:b,ref:a.ref,props:a.props,_owner:a._owner}}function O(a){return "object"===typeof a&&null!==a&&a.$$typeof===l}function escape(a){var b={"=":"=0",":":"=2"};return "$"+a.replace(/[=:]/g,function(a){return b[a]})}var P=/\/+/g;function Q(a,b){return "object"===typeof a&&null!==a&&null!=a.key?escape(""+a.key):b.toString(36)}
		function R(a,b,e,d,c){var k=typeof a;if("undefined"===k||"boolean"===k)a=null;var h=!1;if(null===a)h=!0;else switch(k){case "string":case "number":h=!0;break;case "object":switch(a.$$typeof){case l:case n:h=!0;}}if(h)return h=a,c=c(h),a=""===d?"."+Q(h,0):d,I(c)?(e="",null!=a&&(e=a.replace(P,"$&/")+"/"),R(c,b,e,"",function(a){return a})):null!=c&&(O(c)&&(c=N(c,e+(!c.key||h&&h.key===c.key?"":(""+c.key).replace(P,"$&/")+"/")+a)),b.push(c)),1;h=0;d=""===d?".":d+":";if(I(a))for(var g=0;g<a.length;g++){k=
		a[g];var f=d+Q(k,g);h+=R(k,b,e,f,c);}else if(f=A(a),"function"===typeof f)for(a=f.call(a),g=0;!(k=a.next()).done;)k=k.value,f=d+Q(k,g++),h+=R(k,b,e,f,c);else if("object"===k)throw b=String(a),Error("Objects are not valid as a React child (found: "+("[object Object]"===b?"object with keys {"+Object.keys(a).join(", ")+"}":b)+"). If you meant to render a collection of children, use an array instead.");return h}
		function S(a,b,e){if(null==a)return a;var d=[],c=0;R(a,d,"","",function(a){return b.call(e,a,c++)});return d}function T(a){if(-1===a._status){var b=a._result;b=b();b.then(function(b){if(0===a._status||-1===a._status)a._status=1,a._result=b;},function(b){if(0===a._status||-1===a._status)a._status=2,a._result=b;});-1===a._status&&(a._status=0,a._result=b);}if(1===a._status)return a._result.default;throw a._result;}
		var U={current:null},V={transition:null},W={ReactCurrentDispatcher:U,ReactCurrentBatchConfig:V,ReactCurrentOwner:K};react_production_min.Children={map:S,forEach:function(a,b,e){S(a,function(){b.apply(this,arguments);},e);},count:function(a){var b=0;S(a,function(){b++;});return b},toArray:function(a){return S(a,function(a){return a})||[]},only:function(a){if(!O(a))throw Error("React.Children.only expected to receive a single React element child.");return a}};react_production_min.Component=E;react_production_min.Fragment=p;
		react_production_min.Profiler=r;react_production_min.PureComponent=G;react_production_min.StrictMode=q;react_production_min.Suspense=w;react_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W;
		react_production_min.cloneElement=function(a,b,e){if(null===a||void 0===a)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+a+".");var d=C({},a.props),c=a.key,k=a.ref,h=a._owner;if(null!=b){void 0!==b.ref&&(k=b.ref,h=K.current);void 0!==b.key&&(c=""+b.key);if(a.type&&a.type.defaultProps)var g=a.type.defaultProps;for(f in b)J.call(b,f)&&!L.hasOwnProperty(f)&&(d[f]=void 0===b[f]&&void 0!==g?g[f]:b[f]);}var f=arguments.length-2;if(1===f)d.children=e;else if(1<f){g=Array(f);
		for(var m=0;m<f;m++)g[m]=arguments[m+2];d.children=g;}return {$$typeof:l,type:a.type,key:c,ref:k,props:d,_owner:h}};react_production_min.createContext=function(a){a={$$typeof:u,_currentValue:a,_currentValue2:a,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null};a.Provider={$$typeof:t,_context:a};return a.Consumer=a};react_production_min.createElement=M;react_production_min.createFactory=function(a){var b=M.bind(null,a);b.type=a;return b};react_production_min.createRef=function(){return {current:null}};
		react_production_min.forwardRef=function(a){return {$$typeof:v,render:a}};react_production_min.isValidElement=O;react_production_min.lazy=function(a){return {$$typeof:y,_payload:{_status:-1,_result:a},_init:T}};react_production_min.memo=function(a,b){return {$$typeof:x,type:a,compare:void 0===b?null:b}};react_production_min.startTransition=function(a){var b=V.transition;V.transition={};try{a();}finally{V.transition=b;}};react_production_min.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.");};
		react_production_min.useCallback=function(a,b){return U.current.useCallback(a,b)};react_production_min.useContext=function(a){return U.current.useContext(a)};react_production_min.useDebugValue=function(){};react_production_min.useDeferredValue=function(a){return U.current.useDeferredValue(a)};react_production_min.useEffect=function(a,b){return U.current.useEffect(a,b)};react_production_min.useId=function(){return U.current.useId()};react_production_min.useImperativeHandle=function(a,b,e){return U.current.useImperativeHandle(a,b,e)};
		react_production_min.useInsertionEffect=function(a,b){return U.current.useInsertionEffect(a,b)};react_production_min.useLayoutEffect=function(a,b){return U.current.useLayoutEffect(a,b)};react_production_min.useMemo=function(a,b){return U.current.useMemo(a,b)};react_production_min.useReducer=function(a,b,e){return U.current.useReducer(a,b,e)};react_production_min.useRef=function(a){return U.current.useRef(a)};react_production_min.useState=function(a){return U.current.useState(a)};react_production_min.useSyncExternalStore=function(a,b,e){return U.current.useSyncExternalStore(a,b,e)};
		react_production_min.useTransition=function(){return U.current.useTransition()};react_production_min.version="18.2.0";
		return react_production_min;
	}

	(function (module) {

		{
		  module.exports = requireReact_production_min();
		}
	} (react));

	var React = /*@__PURE__*/getDefaultExportFromCjs(exports.reactExports);

	var has = Object.prototype.hasOwnProperty;

	function find$1(iter, tar, key) {
		for (key of iter.keys()) {
			if (dequal(key, tar)) return key;
		}
	}

	function dequal(foo, bar) {
		var ctor, len, tmp;
		if (foo === bar) return true;

		if (foo && bar && (ctor=foo.constructor) === bar.constructor) {
			if (ctor === Date) return foo.getTime() === bar.getTime();
			if (ctor === RegExp) return foo.toString() === bar.toString();

			if (ctor === Array) {
				if ((len=foo.length) === bar.length) {
					while (len-- && dequal(foo[len], bar[len]));
				}
				return len === -1;
			}

			if (ctor === Set) {
				if (foo.size !== bar.size) {
					return false;
				}
				for (len of foo) {
					tmp = len;
					if (tmp && typeof tmp === 'object') {
						tmp = find$1(bar, tmp);
						if (!tmp) return false;
					}
					if (!bar.has(tmp)) return false;
				}
				return true;
			}

			if (ctor === Map) {
				if (foo.size !== bar.size) {
					return false;
				}
				for (len of foo) {
					tmp = len[0];
					if (tmp && typeof tmp === 'object') {
						tmp = find$1(bar, tmp);
						if (!tmp) return false;
					}
					if (!dequal(len[1], bar.get(tmp))) {
						return false;
					}
				}
				return true;
			}

			if (ctor === ArrayBuffer) {
				foo = new Uint8Array(foo);
				bar = new Uint8Array(bar);
			} else if (ctor === DataView) {
				if ((len=foo.byteLength) === bar.byteLength) {
					while (len-- && foo.getInt8(len) === bar.getInt8(len));
				}
				return len === -1;
			}

			if (ArrayBuffer.isView(foo)) {
				if ((len=foo.byteLength) === bar.byteLength) {
					while (len-- && foo[len] === bar[len]);
				}
				return len === -1;
			}

			if (!ctor || typeof foo === 'object') {
				len = 0;
				for (ctor in foo) {
					if (has.call(foo, ctor) && ++len && !has.call(bar, ctor)) return false;
					if (!(ctor in bar) || !dequal(foo[ctor], bar[ctor])) return false;
				}
				return Object.keys(bar).length === len;
			}
		}

		return foo !== foo && bar !== bar;
	}

	/** Holds the current value. A new object each time the value changes. */

	const WORKER_THUNK = "react-redux-omt/thunk";

	const listeners = new Map();
	const lastSent = new Map();
	function initializeWorkerStore(store, selectors, thunks = {}) {
	  addEventListener("message", ({
	    data
	  }) => {
	    switch (data.type) {
	      case "dispatch":
	        dispatch(data.action);
	        break;
	      case "subscriptions":
	        data.remove.forEach(id => {
	          listeners.delete(id);
	          lastSent.delete(id);
	        });
	        data.add.forEach(subscription => {
	          listeners.set(subscription.id, subscription);
	          lastSent.delete(subscription.id);
	        });
	        // Results that are due will include these, from the same state.
	        if (!resultsDue) sendResults(data.add);
	        break;
	    }
	  });

	  // The message to itself arrives after the actions that are already waiting,
	  // so a backlog runs the selectors once instead of once per action.
	  const {
	    port1,
	    port2
	  } = new MessageChannel();
	  let resultsDue = false;
	  port1.onmessage = () => {
	    resultsDue = false;
	    sendResults(listeners.values());
	  };
	  store.subscribe(() => {
	    if (resultsDue) return;
	    resultsDue = true;
	    port2.postMessage(null);
	  });

	  // Thunks get this dispatch too, so one worker thunk can call another.
	  function dispatch(action) {
	    if (action?.type !== WORKER_THUNK) return store.dispatch(action);
	    const {
	      name,
	      args
	    } = action;
	    const thunk = thunks[name];
	    if (!thunk) {
	      throw new Error(`No thunk named "${name}" was passed to initializeWorkerStore`);
	    }
	    return thunk.fn(...args)(dispatch, store.getState);
	  }

	  // One message per batch lets React commit every result in a single render.
	  function sendResults(targets) {
	    const results = [];
	    const errors = [];
	    for (const {
	      id,
	      selector: name,
	      params
	    } of targets) {
	      const selector = selectors?.[name]?.fn;
	      if (selector) {
	        try {
	          const value = selector(store.getState(), ...params);
	          if (!lastSent.has(id) || !Object.is(lastSent.get(id), value)) {
	            results.push({
	              id,
	              value
	            });
	          }
	        } catch (error) {
	          errors.push(error);
	        }
	      }
	    }
	    try {
	      post(results);
	    } catch {
	      // One result that cannot be cloned must not hold back the others.
	      for (const result of results) {
	        try {
	          post([result]);
	        } catch (error) {
	          errors.push(error);
	        }
	      }
	    }
	    if (errors.length) throw errors[0];
	  }
	}
	function post(results) {
	  if (results.length) postMessage(results);
	  // Recorded after posting, so results that failed to post are sent again.
	  results.forEach(({
	    id,
	    value
	  }) => lastSent.set(id, value));
	}
	function createWorkerSelector(name, selector) {
	  return {
	    name,
	    fn: selector
	  };
	}

	/** The name must match the key the thunk has in the object passed to `initializeWorkerStore`. */
	function createWorkerThunk(name, thunk) {
	  return Object.assign((...args) => ({
	    type: WORKER_THUNK,
	    name,
	    args
	  }), {
	    fn: thunk
	  });
	}

	function n(n){for(var r=arguments.length,t=Array(r>1?r-1:0),e=1;e<r;e++)t[e-1]=arguments[e];throw Error("[Immer] minified error nr: "+n+(t.length?" "+t.map((function(n){return "'"+n+"'"})).join(","):"")+". Find the full error at: https://bit.ly/3cXEKWf")}function r(n){return !!n&&!!n[Q]}function t(n){var r;return !!n&&(function(n){if(!n||"object"!=typeof n)return !1;var r=Object.getPrototypeOf(n);if(null===r)return !0;var t=Object.hasOwnProperty.call(r,"constructor")&&r.constructor;return t===Object||"function"==typeof t&&Function.toString.call(t)===Z}(n)||Array.isArray(n)||!!n[L]||!!(null===(r=n.constructor)||void 0===r?void 0:r[L])||s(n)||v(n))}function i(n,r,t){void 0===t&&(t=!1),0===o(n)?(t?Object.keys:nn)(n).forEach((function(e){t&&"symbol"==typeof e||r(e,n[e],n);})):n.forEach((function(t,e){return r(e,t,n)}));}function o(n){var r=n[Q];return r?r.i>3?r.i-4:r.i:Array.isArray(n)?1:s(n)?2:v(n)?3:0}function u(n,r){return 2===o(n)?n.has(r):Object.prototype.hasOwnProperty.call(n,r)}function a(n,r){return 2===o(n)?n.get(r):n[r]}function f(n,r,t){var e=o(n);2===e?n.set(r,t):3===e?n.add(t):n[r]=t;}function c(n,r){return n===r?0!==n||1/n==1/r:n!=n&&r!=r}function s(n){return X&&n instanceof Map}function v(n){return q&&n instanceof Set}function p(n){return n.o||n.t}function l(n){if(Array.isArray(n))return Array.prototype.slice.call(n);var r=rn(n);delete r[Q];for(var t=nn(r),e=0;e<t.length;e++){var i=t[e],o=r[i];!1===o.writable&&(o.writable=!0,o.configurable=!0),(o.get||o.set)&&(r[i]={configurable:!0,writable:!0,enumerable:o.enumerable,value:n[i]});}return Object.create(Object.getPrototypeOf(n),r)}function d(n,e){return void 0===e&&(e=!1),y(n)||r(n)||!t(n)||(o(n)>1&&(n.set=n.add=n.clear=n.delete=h),Object.freeze(n),e&&i(n,(function(n,r){return d(r,!0)}),!0)),n}function h(){n(2);}function y(n){return null==n||"object"!=typeof n||Object.isFrozen(n)}function b(r){var t=tn[r];return t||n(18,r),t}function m(n,r){tn[n]||(tn[n]=r);}function _(){return U}function j(n,r){r&&(b("Patches"),n.u=[],n.s=[],n.v=r);}function O(n){g(n),n.p.forEach(S),n.p=null;}function g(n){n===U&&(U=n.l);}function w(n){return U={p:[],l:U,h:n,m:!0,_:0}}function S(n){var r=n[Q];0===r.i||1===r.i?r.j():r.O=!0;}function P(r,e){e._=e.p.length;var i=e.p[0],o=void 0!==r&&r!==i;return e.h.g||b("ES5").S(e,r,o),o?(i[Q].P&&(O(e),n(4)),t(r)&&(r=M(e,r),e.l||x(e,r)),e.u&&b("Patches").M(i[Q].t,r,e.u,e.s)):r=M(e,i,[]),O(e),e.u&&e.v(e.u,e.s),r!==H?r:void 0}function M(n,r,t){if(y(r))return r;var e=r[Q];if(!e)return i(r,(function(i,o){return A(n,e,r,i,o,t)}),!0),r;if(e.A!==n)return r;if(!e.P)return x(n,e.t,!0),e.t;if(!e.I){e.I=!0,e.A._--;var o=4===e.i||5===e.i?e.o=l(e.k):e.o,u=o,a=!1;3===e.i&&(u=new Set(o),o.clear(),a=!0),i(u,(function(r,i){return A(n,e,o,r,i,t,a)})),x(n,o,!1),t&&n.u&&b("Patches").N(e,t,n.u,n.s);}return e.o}function A(e,i,o,a,c,s,v){if(r(c)){var p=M(e,c,s&&i&&3!==i.i&&!u(i.R,a)?s.concat(a):void 0);if(f(o,a,p),!r(p))return;e.m=!1;}else v&&o.add(c);if(t(c)&&!y(c)){if(!e.h.D&&e._<1)return;M(e,c),i&&i.A.l||x(e,c);}}function x(n,r,t){void 0===t&&(t=!1),!n.l&&n.h.D&&n.m&&d(r,t);}function z(n,r){var t=n[Q];return (t?p(t):n)[r]}function I(n,r){if(r in n)for(var t=Object.getPrototypeOf(n);t;){var e=Object.getOwnPropertyDescriptor(t,r);if(e)return e;t=Object.getPrototypeOf(t);}}function k(n){n.P||(n.P=!0,n.l&&k(n.l));}function E(n){n.o||(n.o=l(n.t));}function N(n,r,t){var e=s(r)?b("MapSet").F(r,t):v(r)?b("MapSet").T(r,t):n.g?function(n,r){var t=Array.isArray(n),e={i:t?1:0,A:r?r.A:_(),P:!1,I:!1,R:{},l:r,t:n,k:null,o:null,j:null,C:!1},i=e,o=en;t&&(i=[e],o=on);var u=Proxy.revocable(i,o),a=u.revoke,f=u.proxy;return e.k=f,e.j=a,f}(r,t):b("ES5").J(r,t);return (t?t.A:_()).p.push(e),e}function R(e){return r(e)||n(22,e),function n(r){if(!t(r))return r;var e,u=r[Q],c=o(r);if(u){if(!u.P&&(u.i<4||!b("ES5").K(u)))return u.t;u.I=!0,e=D(r,c),u.I=!1;}else e=D(r,c);return i(e,(function(r,t){u&&a(u.t,r)===t||f(e,r,n(t));})),3===c?new Set(e):e}(e)}function D(n,r){switch(r){case 2:return new Map(n);case 3:return Array.from(n)}return l(n)}function F(){function t(n,r){var t=s[n];return t?t.enumerable=r:s[n]=t={configurable:!0,enumerable:r,get:function(){var r=this[Q];return en.get(r,n)},set:function(r){var t=this[Q];en.set(t,n,r);}},t}function e(n){for(var r=n.length-1;r>=0;r--){var t=n[r][Q];if(!t.P)switch(t.i){case 5:a(t)&&k(t);break;case 4:o(t)&&k(t);}}}function o(n){for(var r=n.t,t=n.k,e=nn(t),i=e.length-1;i>=0;i--){var o=e[i];if(o!==Q){var a=r[o];if(void 0===a&&!u(r,o))return !0;var f=t[o],s=f&&f[Q];if(s?s.t!==a:!c(f,a))return !0}}var v=!!r[Q];return e.length!==nn(r).length+(v?0:1)}function a(n){var r=n.k;if(r.length!==n.t.length)return !0;var t=Object.getOwnPropertyDescriptor(r,r.length-1);if(t&&!t.get)return !0;for(var e=0;e<r.length;e++)if(!r.hasOwnProperty(e))return !0;return !1}var s={};m("ES5",{J:function(n,r){var e=Array.isArray(n),i=function(n,r){if(n){for(var e=Array(r.length),i=0;i<r.length;i++)Object.defineProperty(e,""+i,t(i,!0));return e}var o=rn(r);delete o[Q];for(var u=nn(o),a=0;a<u.length;a++){var f=u[a];o[f]=t(f,n||!!o[f].enumerable);}return Object.create(Object.getPrototypeOf(r),o)}(e,n),o={i:e?5:4,A:r?r.A:_(),P:!1,I:!1,R:{},l:r,t:n,k:i,o:null,O:!1,C:!1};return Object.defineProperty(i,Q,{value:o,writable:!0}),i},S:function(n,t,o){o?r(t)&&t[Q].A===n&&e(n.p):(n.u&&function n(r){if(r&&"object"==typeof r){var t=r[Q];if(t){var e=t.t,o=t.k,f=t.R,c=t.i;if(4===c)i(o,(function(r){r!==Q&&(void 0!==e[r]||u(e,r)?f[r]||n(o[r]):(f[r]=!0,k(t)));})),i(e,(function(n){void 0!==o[n]||u(o,n)||(f[n]=!1,k(t));}));else if(5===c){if(a(t)&&(k(t),f.length=!0),o.length<e.length)for(var s=o.length;s<e.length;s++)f[s]=!1;else for(var v=e.length;v<o.length;v++)f[v]=!0;for(var p=Math.min(o.length,e.length),l=0;l<p;l++)o.hasOwnProperty(l)||(f[l]=!0),void 0===f[l]&&n(o[l]);}}}}(n.p[0]),e(n.p));},K:function(n){return 4===n.i?o(n):a(n)}});}var G,U,W="undefined"!=typeof Symbol&&"symbol"==typeof Symbol("x"),X="undefined"!=typeof Map,q="undefined"!=typeof Set,B="undefined"!=typeof Proxy&&void 0!==Proxy.revocable&&"undefined"!=typeof Reflect,H=W?Symbol.for("immer-nothing"):((G={})["immer-nothing"]=!0,G),L=W?Symbol.for("immer-draftable"):"__$immer_draftable",Q=W?Symbol.for("immer-state"):"__$immer_state",Z=""+Object.prototype.constructor,nn="undefined"!=typeof Reflect&&Reflect.ownKeys?Reflect.ownKeys:void 0!==Object.getOwnPropertySymbols?function(n){return Object.getOwnPropertyNames(n).concat(Object.getOwnPropertySymbols(n))}:Object.getOwnPropertyNames,rn=Object.getOwnPropertyDescriptors||function(n){var r={};return nn(n).forEach((function(t){r[t]=Object.getOwnPropertyDescriptor(n,t);})),r},tn={},en={get:function(n,r){if(r===Q)return n;var e=p(n);if(!u(e,r))return function(n,r,t){var e,i=I(r,t);return i?"value"in i?i.value:null===(e=i.get)||void 0===e?void 0:e.call(n.k):void 0}(n,e,r);var i=e[r];return n.I||!t(i)?i:i===z(n.t,r)?(E(n),n.o[r]=N(n.A.h,i,n)):i},has:function(n,r){return r in p(n)},ownKeys:function(n){return Reflect.ownKeys(p(n))},set:function(n,r,t){var e=I(p(n),r);if(null==e?void 0:e.set)return e.set.call(n.k,t),!0;if(!n.P){var i=z(p(n),r),o=null==i?void 0:i[Q];if(o&&o.t===t)return n.o[r]=t,n.R[r]=!1,!0;if(c(t,i)&&(void 0!==t||u(n.t,r)))return !0;E(n),k(n);}return n.o[r]===t&&(void 0!==t||r in n.o)||Number.isNaN(t)&&Number.isNaN(n.o[r])||(n.o[r]=t,n.R[r]=!0),!0},deleteProperty:function(n,r){return void 0!==z(n.t,r)||r in n.t?(n.R[r]=!1,E(n),k(n)):delete n.R[r],n.o&&delete n.o[r],!0},getOwnPropertyDescriptor:function(n,r){var t=p(n),e=Reflect.getOwnPropertyDescriptor(t,r);return e?{writable:!0,configurable:1!==n.i||"length"!==r,enumerable:e.enumerable,value:t[r]}:e},defineProperty:function(){n(11);},getPrototypeOf:function(n){return Object.getPrototypeOf(n.t)},setPrototypeOf:function(){n(12);}},on={};i(en,(function(n,r){on[n]=function(){return arguments[0]=arguments[0][0],r.apply(this,arguments)};})),on.deleteProperty=function(r,t){return on.set.call(this,r,t,void 0)},on.set=function(r,t,e){return en.set.call(this,r[0],t,e,r[0])};var un=function(){function e(r){var e=this;this.g=B,this.D=!0,this.produce=function(r,i,o){if("function"==typeof r&&"function"!=typeof i){var u=i;i=r;var a=e;return function(n){var r=this;void 0===n&&(n=u);for(var t=arguments.length,e=Array(t>1?t-1:0),o=1;o<t;o++)e[o-1]=arguments[o];return a.produce(n,(function(n){var t;return (t=i).call.apply(t,[r,n].concat(e))}))}}var f;if("function"!=typeof i&&n(6),void 0!==o&&"function"!=typeof o&&n(7),t(r)){var c=w(e),s=N(e,r,void 0),v=!0;try{f=i(s),v=!1;}finally{v?O(c):g(c);}return "undefined"!=typeof Promise&&f instanceof Promise?f.then((function(n){return j(c,o),P(n,c)}),(function(n){throw O(c),n})):(j(c,o),P(f,c))}if(!r||"object"!=typeof r){if(void 0===(f=i(r))&&(f=r),f===H&&(f=void 0),e.D&&d(f,!0),o){var p=[],l=[];b("Patches").M(r,f,p,l),o(p,l);}return f}n(21,r);},this.produceWithPatches=function(n,r){if("function"==typeof n)return function(r){for(var t=arguments.length,i=Array(t>1?t-1:0),o=1;o<t;o++)i[o-1]=arguments[o];return e.produceWithPatches(r,(function(r){return n.apply(void 0,[r].concat(i))}))};var t,i,o=e.produce(n,r,(function(n,r){t=n,i=r;}));return "undefined"!=typeof Promise&&o instanceof Promise?o.then((function(n){return [n,t,i]})):[o,t,i]},"boolean"==typeof(null==r?void 0:r.useProxies)&&this.setUseProxies(r.useProxies),"boolean"==typeof(null==r?void 0:r.autoFreeze)&&this.setAutoFreeze(r.autoFreeze);}var i=e.prototype;return i.createDraft=function(e){t(e)||n(8),r(e)&&(e=R(e));var i=w(this),o=N(this,e,void 0);return o[Q].C=!0,g(i),o},i.finishDraft=function(r,t){var e=r&&r[Q];var i=e.A;return j(i,t),P(void 0,i)},i.setAutoFreeze=function(n){this.D=n;},i.setUseProxies=function(r){r&&!B&&n(20),this.g=r;},i.applyPatches=function(n,t){var e;for(e=t.length-1;e>=0;e--){var i=t[e];if(0===i.path.length&&"replace"===i.op){n=i.value;break}}e>-1&&(t=t.slice(e+1));var o=b("Patches").$;return r(n)?o(n,t):this.produce(n,(function(n){return o(n,t)}))},e}(),an=new un;an.produce;an.produceWithPatches.bind(an);an.setAutoFreeze.bind(an);an.setUseProxies.bind(an);an.applyPatches.bind(an);an.createDraft.bind(an);an.finishDraft.bind(an);

	function _defineProperty(obj, key, value) {
	  if (key in obj) {
	    Object.defineProperty(obj, key, {
	      value: value,
	      enumerable: true,
	      configurable: true,
	      writable: true
	    });
	  } else {
	    obj[key] = value;
	  }

	  return obj;
	}

	function ownKeys(object, enumerableOnly) {
	  var keys = Object.keys(object);

	  if (Object.getOwnPropertySymbols) {
	    var symbols = Object.getOwnPropertySymbols(object);

	    if (enumerableOnly) {
	      symbols = symbols.filter(function (sym) {
	        return Object.getOwnPropertyDescriptor(object, sym).enumerable;
	      });
	    }

	    keys.push.apply(keys, symbols);
	  }

	  return keys;
	}

	function _objectSpread2(target) {
	  for (var i = 1; i < arguments.length; i++) {
	    var source = arguments[i] != null ? arguments[i] : {};

	    if (i % 2) {
	      ownKeys(Object(source), true).forEach(function (key) {
	        _defineProperty(target, key, source[key]);
	      });
	    } else if (Object.getOwnPropertyDescriptors) {
	      Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
	    } else {
	      ownKeys(Object(source)).forEach(function (key) {
	        Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
	      });
	    }
	  }

	  return target;
	}

	/**
	 * Adapted from React: https://github.com/facebook/react/blob/master/packages/shared/formatProdErrorMessage.js
	 *
	 * Do not require this module directly! Use normal throw error calls. These messages will be replaced with error codes
	 * during build.
	 * @param {number} code
	 */
	function formatProdErrorMessage(code) {
	  return "Minified Redux error #" + code + "; visit https://redux.js.org/Errors?code=" + code + " for the full message or " + 'use the non-minified dev environment for full errors. ';
	}

	// Inlined version of the `symbol-observable` polyfill
	var $$observable = (function () {
	  return typeof Symbol === 'function' && Symbol.observable || '@@observable';
	})();

	/**
	 * These are private action types reserved by Redux.
	 * For any unknown actions, you must return the current state.
	 * If the current state is undefined, you must return the initial state.
	 * Do not reference these action types directly in your code.
	 */
	var randomString = function randomString() {
	  return Math.random().toString(36).substring(7).split('').join('.');
	};

	var ActionTypes = {
	  INIT: "@@redux/INIT" + randomString(),
	  REPLACE: "@@redux/REPLACE" + randomString(),
	  PROBE_UNKNOWN_ACTION: function PROBE_UNKNOWN_ACTION() {
	    return "@@redux/PROBE_UNKNOWN_ACTION" + randomString();
	  }
	};

	/**
	 * @param {any} obj The object to inspect.
	 * @returns {boolean} True if the argument appears to be a plain object.
	 */
	function isPlainObject$1(obj) {
	  if (typeof obj !== 'object' || obj === null) return false;
	  var proto = obj;

	  while (Object.getPrototypeOf(proto) !== null) {
	    proto = Object.getPrototypeOf(proto);
	  }

	  return Object.getPrototypeOf(obj) === proto;
	}

	/**
	 * @deprecated
	 *
	 * **We recommend using the `configureStore` method
	 * of the `@reduxjs/toolkit` package**, which replaces `createStore`.
	 *
	 * Redux Toolkit is our recommended approach for writing Redux logic today,
	 * including store setup, reducers, data fetching, and more.
	 *
	 * **For more details, please read this Redux docs page:**
	 * **https://redux.js.org/introduction/why-rtk-is-redux-today**
	 *
	 * `configureStore` from Redux Toolkit is an improved version of `createStore` that
	 * simplifies setup and helps avoid common bugs.
	 *
	 * You should not be using the `redux` core package by itself today, except for learning purposes.
	 * The `createStore` method from the core `redux` package will not be removed, but we encourage
	 * all users to migrate to using Redux Toolkit for all Redux code.
	 *
	 * If you want to use `createStore` without this visual deprecation warning, use
	 * the `legacy_createStore` import instead:
	 *
	 * `import { legacy_createStore as createStore} from 'redux'`
	 *
	 */

	function createStore$1(reducer, preloadedState, enhancer) {
	  var _ref2;

	  if (typeof preloadedState === 'function' && typeof enhancer === 'function' || typeof enhancer === 'function' && typeof arguments[3] === 'function') {
	    throw new Error(formatProdErrorMessage(0) );
	  }

	  if (typeof preloadedState === 'function' && typeof enhancer === 'undefined') {
	    enhancer = preloadedState;
	    preloadedState = undefined;
	  }

	  if (typeof enhancer !== 'undefined') {
	    if (typeof enhancer !== 'function') {
	      throw new Error(formatProdErrorMessage(1) );
	    }

	    return enhancer(createStore$1)(reducer, preloadedState);
	  }

	  if (typeof reducer !== 'function') {
	    throw new Error(formatProdErrorMessage(2) );
	  }

	  var currentReducer = reducer;
	  var currentState = preloadedState;
	  var currentListeners = [];
	  var nextListeners = currentListeners;
	  var isDispatching = false;
	  /**
	   * This makes a shallow copy of currentListeners so we can use
	   * nextListeners as a temporary list while dispatching.
	   *
	   * This prevents any bugs around consumers calling
	   * subscribe/unsubscribe in the middle of a dispatch.
	   */

	  function ensureCanMutateNextListeners() {
	    if (nextListeners === currentListeners) {
	      nextListeners = currentListeners.slice();
	    }
	  }
	  /**
	   * Reads the state tree managed by the store.
	   *
	   * @returns {any} The current state tree of your application.
	   */


	  function getState() {
	    if (isDispatching) {
	      throw new Error(formatProdErrorMessage(3) );
	    }

	    return currentState;
	  }
	  /**
	   * Adds a change listener. It will be called any time an action is dispatched,
	   * and some part of the state tree may potentially have changed. You may then
	   * call `getState()` to read the current state tree inside the callback.
	   *
	   * You may call `dispatch()` from a change listener, with the following
	   * caveats:
	   *
	   * 1. The subscriptions are snapshotted just before every `dispatch()` call.
	   * If you subscribe or unsubscribe while the listeners are being invoked, this
	   * will not have any effect on the `dispatch()` that is currently in progress.
	   * However, the next `dispatch()` call, whether nested or not, will use a more
	   * recent snapshot of the subscription list.
	   *
	   * 2. The listener should not expect to see all state changes, as the state
	   * might have been updated multiple times during a nested `dispatch()` before
	   * the listener is called. It is, however, guaranteed that all subscribers
	   * registered before the `dispatch()` started will be called with the latest
	   * state by the time it exits.
	   *
	   * @param {Function} listener A callback to be invoked on every dispatch.
	   * @returns {Function} A function to remove this change listener.
	   */


	  function subscribe(listener) {
	    if (typeof listener !== 'function') {
	      throw new Error(formatProdErrorMessage(4) );
	    }

	    if (isDispatching) {
	      throw new Error(formatProdErrorMessage(5) );
	    }

	    var isSubscribed = true;
	    ensureCanMutateNextListeners();
	    nextListeners.push(listener);
	    return function unsubscribe() {
	      if (!isSubscribed) {
	        return;
	      }

	      if (isDispatching) {
	        throw new Error(formatProdErrorMessage(6) );
	      }

	      isSubscribed = false;
	      ensureCanMutateNextListeners();
	      var index = nextListeners.indexOf(listener);
	      nextListeners.splice(index, 1);
	      currentListeners = null;
	    };
	  }
	  /**
	   * Dispatches an action. It is the only way to trigger a state change.
	   *
	   * The `reducer` function, used to create the store, will be called with the
	   * current state tree and the given `action`. Its return value will
	   * be considered the **next** state of the tree, and the change listeners
	   * will be notified.
	   *
	   * The base implementation only supports plain object actions. If you want to
	   * dispatch a Promise, an Observable, a thunk, or something else, you need to
	   * wrap your store creating function into the corresponding middleware. For
	   * example, see the documentation for the `redux-thunk` package. Even the
	   * middleware will eventually dispatch plain object actions using this method.
	   *
	   * @param {Object} action A plain object representing “what changed”. It is
	   * a good idea to keep actions serializable so you can record and replay user
	   * sessions, or use the time travelling `redux-devtools`. An action must have
	   * a `type` property which may not be `undefined`. It is a good idea to use
	   * string constants for action types.
	   *
	   * @returns {Object} For convenience, the same action object you dispatched.
	   *
	   * Note that, if you use a custom middleware, it may wrap `dispatch()` to
	   * return something else (for example, a Promise you can await).
	   */


	  function dispatch(action) {
	    if (!isPlainObject$1(action)) {
	      throw new Error(formatProdErrorMessage(7) );
	    }

	    if (typeof action.type === 'undefined') {
	      throw new Error(formatProdErrorMessage(8) );
	    }

	    if (isDispatching) {
	      throw new Error(formatProdErrorMessage(9) );
	    }

	    try {
	      isDispatching = true;
	      currentState = currentReducer(currentState, action);
	    } finally {
	      isDispatching = false;
	    }

	    var listeners = currentListeners = nextListeners;

	    for (var i = 0; i < listeners.length; i++) {
	      var listener = listeners[i];
	      listener();
	    }

	    return action;
	  }
	  /**
	   * Replaces the reducer currently used by the store to calculate the state.
	   *
	   * You might need this if your app implements code splitting and you want to
	   * load some of the reducers dynamically. You might also need this if you
	   * implement a hot reloading mechanism for Redux.
	   *
	   * @param {Function} nextReducer The reducer for the store to use instead.
	   * @returns {void}
	   */


	  function replaceReducer(nextReducer) {
	    if (typeof nextReducer !== 'function') {
	      throw new Error(formatProdErrorMessage(10) );
	    }

	    currentReducer = nextReducer; // This action has a similiar effect to ActionTypes.INIT.
	    // Any reducers that existed in both the new and old rootReducer
	    // will receive the previous state. This effectively populates
	    // the new state tree with any relevant data from the old one.

	    dispatch({
	      type: ActionTypes.REPLACE
	    });
	  }
	  /**
	   * Interoperability point for observable/reactive libraries.
	   * @returns {observable} A minimal observable of state changes.
	   * For more information, see the observable proposal:
	   * https://github.com/tc39/proposal-observable
	   */


	  function observable() {
	    var _ref;

	    var outerSubscribe = subscribe;
	    return _ref = {
	      /**
	       * The minimal observable subscription method.
	       * @param {Object} observer Any object that can be used as an observer.
	       * The observer object should have a `next` method.
	       * @returns {subscription} An object with an `unsubscribe` method that can
	       * be used to unsubscribe the observable from the store, and prevent further
	       * emission of values from the observable.
	       */
	      subscribe: function subscribe(observer) {
	        if (typeof observer !== 'object' || observer === null) {
	          throw new Error(formatProdErrorMessage(11) );
	        }

	        function observeState() {
	          if (observer.next) {
	            observer.next(getState());
	          }
	        }

	        observeState();
	        var unsubscribe = outerSubscribe(observeState);
	        return {
	          unsubscribe: unsubscribe
	        };
	      }
	    }, _ref[$$observable] = function () {
	      return this;
	    }, _ref;
	  } // When a store is created, an "INIT" action is dispatched so that every
	  // reducer returns their initial state. This effectively populates
	  // the initial state tree.


	  dispatch({
	    type: ActionTypes.INIT
	  });
	  return _ref2 = {
	    dispatch: dispatch,
	    subscribe: subscribe,
	    getState: getState,
	    replaceReducer: replaceReducer
	  }, _ref2[$$observable] = observable, _ref2;
	}

	function assertReducerShape(reducers) {
	  Object.keys(reducers).forEach(function (key) {
	    var reducer = reducers[key];
	    var initialState = reducer(undefined, {
	      type: ActionTypes.INIT
	    });

	    if (typeof initialState === 'undefined') {
	      throw new Error(formatProdErrorMessage(12) );
	    }

	    if (typeof reducer(undefined, {
	      type: ActionTypes.PROBE_UNKNOWN_ACTION()
	    }) === 'undefined') {
	      throw new Error(formatProdErrorMessage(13) );
	    }
	  });
	}
	/**
	 * Turns an object whose values are different reducer functions, into a single
	 * reducer function. It will call every child reducer, and gather their results
	 * into a single state object, whose keys correspond to the keys of the passed
	 * reducer functions.
	 *
	 * @param {Object} reducers An object whose values correspond to different
	 * reducer functions that need to be combined into one. One handy way to obtain
	 * it is to use ES6 `import * as reducers` syntax. The reducers may never return
	 * undefined for any action. Instead, they should return their initial state
	 * if the state passed to them was undefined, and the current state for any
	 * unrecognized action.
	 *
	 * @returns {Function} A reducer function that invokes every reducer inside the
	 * passed object, and builds a state object with the same shape.
	 */


	function combineReducers(reducers) {
	  var reducerKeys = Object.keys(reducers);
	  var finalReducers = {};

	  for (var i = 0; i < reducerKeys.length; i++) {
	    var key = reducerKeys[i];

	    if (typeof reducers[key] === 'function') {
	      finalReducers[key] = reducers[key];
	    }
	  }

	  var finalReducerKeys = Object.keys(finalReducers); // This is used to make sure we don't warn about the same

	  var shapeAssertionError;

	  try {
	    assertReducerShape(finalReducers);
	  } catch (e) {
	    shapeAssertionError = e;
	  }

	  return function combination(state, action) {
	    if (state === void 0) {
	      state = {};
	    }

	    if (shapeAssertionError) {
	      throw shapeAssertionError;
	    }

	    var hasChanged = false;
	    var nextState = {};

	    for (var _i = 0; _i < finalReducerKeys.length; _i++) {
	      var _key = finalReducerKeys[_i];
	      var reducer = finalReducers[_key];
	      var previousStateForKey = state[_key];
	      var nextStateForKey = reducer(previousStateForKey, action);

	      if (typeof nextStateForKey === 'undefined') {
	        action && action.type;
	        throw new Error(formatProdErrorMessage(14) );
	      }

	      nextState[_key] = nextStateForKey;
	      hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
	    }

	    hasChanged = hasChanged || finalReducerKeys.length !== Object.keys(state).length;
	    return hasChanged ? nextState : state;
	  };
	}

	/**
	 * Composes single-argument functions from right to left. The rightmost
	 * function can take multiple arguments as it provides the signature for
	 * the resulting composite function.
	 *
	 * @param {...Function} funcs The functions to compose.
	 * @returns {Function} A function obtained by composing the argument functions
	 * from right to left. For example, compose(f, g, h) is identical to doing
	 * (...args) => f(g(h(...args))).
	 */
	function compose() {
	  for (var _len = arguments.length, funcs = new Array(_len), _key = 0; _key < _len; _key++) {
	    funcs[_key] = arguments[_key];
	  }

	  if (funcs.length === 0) {
	    return function (arg) {
	      return arg;
	    };
	  }

	  if (funcs.length === 1) {
	    return funcs[0];
	  }

	  return funcs.reduce(function (a, b) {
	    return function () {
	      return a(b.apply(void 0, arguments));
	    };
	  });
	}

	/**
	 * Creates a store enhancer that applies middleware to the dispatch method
	 * of the Redux store. This is handy for a variety of tasks, such as expressing
	 * asynchronous actions in a concise manner, or logging every action payload.
	 *
	 * See `redux-thunk` package as an example of the Redux middleware.
	 *
	 * Because middleware is potentially asynchronous, this should be the first
	 * store enhancer in the composition chain.
	 *
	 * Note that each middleware will be given the `dispatch` and `getState` functions
	 * as named arguments.
	 *
	 * @param {...Function} middlewares The middleware chain to be applied.
	 * @returns {Function} A store enhancer applying the middleware.
	 */

	function applyMiddleware() {
	  for (var _len = arguments.length, middlewares = new Array(_len), _key = 0; _key < _len; _key++) {
	    middlewares[_key] = arguments[_key];
	  }

	  return function (createStore) {
	    return function () {
	      var store = createStore.apply(void 0, arguments);

	      var _dispatch = function dispatch() {
	        throw new Error(formatProdErrorMessage(15) );
	      };

	      var middlewareAPI = {
	        getState: store.getState,
	        dispatch: function dispatch() {
	          return _dispatch.apply(void 0, arguments);
	        }
	      };
	      var chain = middlewares.map(function (middleware) {
	        return middleware(middlewareAPI);
	      });
	      _dispatch = compose.apply(void 0, chain)(store.dispatch);
	      return _objectSpread2(_objectSpread2({}, store), {}, {
	        dispatch: _dispatch
	      });
	    };
	  };
	}

	// Cache implementation based on Erik Rasmussen's `lru-memoize`:
	// https://github.com/erikras/lru-memoize
	var NOT_FOUND = 'NOT_FOUND';

	function createSingletonCache(equals) {
	  var entry;
	  return {
	    get: function get(key) {
	      if (entry && equals(entry.key, key)) {
	        return entry.value;
	      }

	      return NOT_FOUND;
	    },
	    put: function put(key, value) {
	      entry = {
	        key: key,
	        value: value
	      };
	    },
	    getEntries: function getEntries() {
	      return entry ? [entry] : [];
	    },
	    clear: function clear() {
	      entry = undefined;
	    }
	  };
	}

	function createLruCache(maxSize, equals) {
	  var entries = [];

	  function get(key) {
	    var cacheIndex = entries.findIndex(function (entry) {
	      return equals(key, entry.key);
	    }); // We found a cached entry

	    if (cacheIndex > -1) {
	      var entry = entries[cacheIndex]; // Cached entry not at top of cache, move it to the top

	      if (cacheIndex > 0) {
	        entries.splice(cacheIndex, 1);
	        entries.unshift(entry);
	      }

	      return entry.value;
	    } // No entry found in cache, return sentinel


	    return NOT_FOUND;
	  }

	  function put(key, value) {
	    if (get(key) === NOT_FOUND) {
	      // TODO Is unshift slow?
	      entries.unshift({
	        key: key,
	        value: value
	      });

	      if (entries.length > maxSize) {
	        entries.pop();
	      }
	    }
	  }

	  function getEntries() {
	    return entries;
	  }

	  function clear() {
	    entries = [];
	  }

	  return {
	    get: get,
	    put: put,
	    getEntries: getEntries,
	    clear: clear
	  };
	}

	var defaultEqualityCheck = function defaultEqualityCheck(a, b) {
	  return a === b;
	};
	function createCacheKeyComparator(equalityCheck) {
	  return function areArgumentsShallowlyEqual(prev, next) {
	    if (prev === null || next === null || prev.length !== next.length) {
	      return false;
	    } // Do this in a for loop (and not a `forEach` or an `every`) so we can determine equality as fast as possible.


	    var length = prev.length;

	    for (var i = 0; i < length; i++) {
	      if (!equalityCheck(prev[i], next[i])) {
	        return false;
	      }
	    }

	    return true;
	  };
	}
	// defaultMemoize now supports a configurable cache size with LRU behavior,
	// and optional comparison of the result value with existing values
	function defaultMemoize(func, equalityCheckOrOptions) {
	  var providedOptions = typeof equalityCheckOrOptions === 'object' ? equalityCheckOrOptions : {
	    equalityCheck: equalityCheckOrOptions
	  };
	  var _providedOptions$equa = providedOptions.equalityCheck,
	      equalityCheck = _providedOptions$equa === void 0 ? defaultEqualityCheck : _providedOptions$equa,
	      _providedOptions$maxS = providedOptions.maxSize,
	      maxSize = _providedOptions$maxS === void 0 ? 1 : _providedOptions$maxS,
	      resultEqualityCheck = providedOptions.resultEqualityCheck;
	  var comparator = createCacheKeyComparator(equalityCheck);
	  var cache = maxSize === 1 ? createSingletonCache(comparator) : createLruCache(maxSize, comparator); // we reference arguments instead of spreading them for performance reasons

	  function memoized() {
	    var value = cache.get(arguments);

	    if (value === NOT_FOUND) {
	      // @ts-ignore
	      value = func.apply(null, arguments);

	      if (resultEqualityCheck) {
	        var entries = cache.getEntries();
	        var matchingEntry = entries.find(function (entry) {
	          return resultEqualityCheck(entry.value, value);
	        });

	        if (matchingEntry) {
	          value = matchingEntry.value;
	        }
	      }

	      cache.put(arguments, value);
	    }

	    return value;
	  }

	  memoized.clearCache = function () {
	    return cache.clear();
	  };

	  return memoized;
	}

	function getDependencies(funcs) {
	  var dependencies = Array.isArray(funcs[0]) ? funcs[0] : funcs;

	  if (!dependencies.every(function (dep) {
	    return typeof dep === 'function';
	  })) {
	    var dependencyTypes = dependencies.map(function (dep) {
	      return typeof dep === 'function' ? "function " + (dep.name || 'unnamed') + "()" : typeof dep;
	    }).join(', ');
	    throw new Error("createSelector expects all input-selectors to be functions, but received the following types: [" + dependencyTypes + "]");
	  }

	  return dependencies;
	}

	function createSelectorCreator(memoize) {
	  for (var _len = arguments.length, memoizeOptionsFromArgs = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
	    memoizeOptionsFromArgs[_key - 1] = arguments[_key];
	  }

	  var createSelector = function createSelector() {
	    for (var _len2 = arguments.length, funcs = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
	      funcs[_key2] = arguments[_key2];
	    }

	    var _recomputations = 0;

	    var _lastResult; // Due to the intricacies of rest params, we can't do an optional arg after `...funcs`.
	    // So, start by declaring the default value here.
	    // (And yes, the words 'memoize' and 'options' appear too many times in this next sequence.)


	    var directlyPassedOptions = {
	      memoizeOptions: undefined
	    }; // Normally, the result func or "output selector" is the last arg

	    var resultFunc = funcs.pop(); // If the result func is actually an _object_, assume it's our options object

	    if (typeof resultFunc === 'object') {
	      directlyPassedOptions = resultFunc; // and pop the real result func off

	      resultFunc = funcs.pop();
	    }

	    if (typeof resultFunc !== 'function') {
	      throw new Error("createSelector expects an output function after the inputs, but received: [" + typeof resultFunc + "]");
	    } // Determine which set of options we're using. Prefer options passed directly,
	    // but fall back to options given to createSelectorCreator.


	    var _directlyPassedOption = directlyPassedOptions,
	        _directlyPassedOption2 = _directlyPassedOption.memoizeOptions,
	        memoizeOptions = _directlyPassedOption2 === void 0 ? memoizeOptionsFromArgs : _directlyPassedOption2; // Simplifying assumption: it's unlikely that the first options arg of the provided memoizer
	    // is an array. In most libs I've looked at, it's an equality function or options object.
	    // Based on that, if `memoizeOptions` _is_ an array, we assume it's a full
	    // user-provided array of options. Otherwise, it must be just the _first_ arg, and so
	    // we wrap it in an array so we can apply it.

	    var finalMemoizeOptions = Array.isArray(memoizeOptions) ? memoizeOptions : [memoizeOptions];
	    var dependencies = getDependencies(funcs);
	    var memoizedResultFunc = memoize.apply(void 0, [function recomputationWrapper() {
	      _recomputations++; // apply arguments instead of spreading for performance.

	      return resultFunc.apply(null, arguments);
	    }].concat(finalMemoizeOptions)); // If a selector is called with the exact same arguments we don't need to traverse our dependencies again.

	    var selector = memoize(function dependenciesChecker() {
	      var params = [];
	      var length = dependencies.length;

	      for (var i = 0; i < length; i++) {
	        // apply arguments instead of spreading and mutate a local list of params for performance.
	        // @ts-ignore
	        params.push(dependencies[i].apply(null, arguments));
	      } // apply arguments instead of spreading for performance.


	      _lastResult = memoizedResultFunc.apply(null, params);
	      return _lastResult;
	    });
	    Object.assign(selector, {
	      resultFunc: resultFunc,
	      memoizedResultFunc: memoizedResultFunc,
	      dependencies: dependencies,
	      lastResult: function lastResult() {
	        return _lastResult;
	      },
	      recomputations: function recomputations() {
	        return _recomputations;
	      },
	      resetRecomputations: function resetRecomputations() {
	        return _recomputations = 0;
	      }
	    });
	    return selector;
	  }; // @ts-ignore


	  return createSelector;
	}
	var createSelector = /* #__PURE__ */createSelectorCreator(defaultMemoize);
	// Manual definition of state and output arguments
	var createStructuredSelector = function createStructuredSelector(selectors, selectorCreator) {
	  if (selectorCreator === void 0) {
	    selectorCreator = createSelector;
	  }

	  if (typeof selectors !== 'object') {
	    throw new Error('createStructuredSelector expects first argument to be an object ' + ("where each property is a selector, instead received a " + typeof selectors));
	  }

	  var objectKeys = Object.keys(selectors);
	  var resultSelector = selectorCreator( // @ts-ignore
	  objectKeys.map(function (key) {
	    return selectors[key];
	  }), function () {
	    for (var _len3 = arguments.length, values = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
	      values[_key3] = arguments[_key3];
	    }

	    return values.reduce(function (composition, value, index) {
	      composition[objectKeys[index]] = value;
	      return composition;
	    }, {});
	  });
	  return resultSelector;
	};

	var es = /*#__PURE__*/Object.freeze({
		__proto__: null,
		createSelector: createSelector,
		createSelectorCreator: createSelectorCreator,
		createStructuredSelector: createStructuredSelector,
		defaultEqualityCheck: defaultEqualityCheck,
		defaultMemoize: defaultMemoize
	});

	/** A function that accepts a potential "extra argument" value to be injected later,
	 * and returns an instance of the thunk middleware that uses that value
	 */
	function createThunkMiddleware(extraArgument) {
	  // Standard Redux middleware definition pattern:
	  // See: https://redux.js.org/tutorials/fundamentals/part-4-store#writing-custom-middleware
	  var middleware = function middleware(_ref) {
	    var dispatch = _ref.dispatch,
	        getState = _ref.getState;
	    return function (next) {
	      return function (action) {
	        // The thunk middleware looks for any functions that were passed to `store.dispatch`.
	        // If this "action" is really a function, call it and return the result.
	        if (typeof action === 'function') {
	          // Inject the store's `dispatch` and `getState` methods, as well as any "extra arg"
	          return action(dispatch, getState, extraArgument);
	        } // Otherwise, pass the action down the middleware chain as usual


	        return next(action);
	      };
	    };
	  };

	  return middleware;
	}

	var thunk = createThunkMiddleware(); // Attach the factory function so users can create a customized version
	// with whatever "extra arg" they want to inject into their thunks

	thunk.withExtraArgument = createThunkMiddleware;
	var thunkMiddleware = thunk;

	var __extends = (globalThis && globalThis.__extends) || (function () {
	    var extendStatics = function (d, b) {
	        extendStatics = Object.setPrototypeOf ||
	            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
	            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
	        return extendStatics(d, b);
	    };
	    return function (d, b) {
	        if (typeof b !== "function" && b !== null)
	            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
	        extendStatics(d, b);
	        function __() { this.constructor = d; }
	        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	    };
	})();
	var __generator = (globalThis && globalThis.__generator) || function (thisArg, body) {
	    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
	    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
	    function verb(n) { return function (v) { return step([n, v]); }; }
	    function step(op) {
	        if (f) throw new TypeError("Generator is already executing.");
	        while (_) try {
	            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
	            if (y = 0, t) op = [op[0] & 2, t.value];
	            switch (op[0]) {
	                case 0: case 1: t = op; break;
	                case 4: _.label++; return { value: op[1], done: false };
	                case 5: _.label++; y = op[1]; op = [0]; continue;
	                case 7: op = _.ops.pop(); _.trys.pop(); continue;
	                default:
	                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
	                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
	                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
	                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
	                    if (t[2]) _.ops.pop();
	                    _.trys.pop(); continue;
	            }
	            op = body.call(thisArg, _);
	        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
	        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
	    }
	};
	var __spreadArray = (globalThis && globalThis.__spreadArray) || function (to, from) {
	    for (var i = 0, il = from.length, j = to.length; i < il; i++, j++)
	        to[j] = from[i];
	    return to;
	};
	var __defProp = Object.defineProperty;
	var __defProps = Object.defineProperties;
	var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
	var __getOwnPropSymbols = Object.getOwnPropertySymbols;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __propIsEnum = Object.prototype.propertyIsEnumerable;
	var __defNormalProp = function (obj, key, value) { return key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value: value }) : obj[key] = value; };
	var __spreadValues = function (a, b) {
	    for (var prop in b || (b = {}))
	        if (__hasOwnProp.call(b, prop))
	            __defNormalProp(a, prop, b[prop]);
	    if (__getOwnPropSymbols)
	        for (var _i = 0, _c = __getOwnPropSymbols(b); _i < _c.length; _i++) {
	            var prop = _c[_i];
	            if (__propIsEnum.call(b, prop))
	                __defNormalProp(a, prop, b[prop]);
	        }
	    return a;
	};
	var __spreadProps = function (a, b) { return __defProps(a, __getOwnPropDescs(b)); };
	var __async = function (__this, __arguments, generator) {
	    return new Promise(function (resolve, reject) {
	        var fulfilled = function (value) {
	            try {
	                step(generator.next(value));
	            }
	            catch (e) {
	                reject(e);
	            }
	        };
	        var rejected = function (value) {
	            try {
	                step(generator.throw(value));
	            }
	            catch (e) {
	                reject(e);
	            }
	        };
	        var step = function (x) { return x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected); };
	        step((generator = generator.apply(__this, __arguments)).next());
	    });
	};
	var composeWithDevTools = typeof window !== "undefined" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ : function () {
	    if (arguments.length === 0)
	        return void 0;
	    if (typeof arguments[0] === "object")
	        return compose;
	    return compose.apply(null, arguments);
	};
	// src/isPlainObject.ts
	function isPlainObject(value) {
	    if (typeof value !== "object" || value === null)
	        return false;
	    var proto = Object.getPrototypeOf(value);
	    if (proto === null)
	        return true;
	    var baseProto = proto;
	    while (Object.getPrototypeOf(baseProto) !== null) {
	        baseProto = Object.getPrototypeOf(baseProto);
	    }
	    return proto === baseProto;
	}
	var MiddlewareArray = /** @class */ (function (_super) {
	    __extends(MiddlewareArray, _super);
	    function MiddlewareArray() {
	        var args = [];
	        for (var _i = 0; _i < arguments.length; _i++) {
	            args[_i] = arguments[_i];
	        }
	        var _this = _super.apply(this, args) || this;
	        Object.setPrototypeOf(_this, MiddlewareArray.prototype);
	        return _this;
	    }
	    Object.defineProperty(MiddlewareArray, Symbol.species, {
	        get: function () {
	            return MiddlewareArray;
	        },
	        enumerable: false,
	        configurable: true
	    });
	    MiddlewareArray.prototype.concat = function () {
	        var arr = [];
	        for (var _i = 0; _i < arguments.length; _i++) {
	            arr[_i] = arguments[_i];
	        }
	        return _super.prototype.concat.apply(this, arr);
	    };
	    MiddlewareArray.prototype.prepend = function () {
	        var arr = [];
	        for (var _i = 0; _i < arguments.length; _i++) {
	            arr[_i] = arguments[_i];
	        }
	        if (arr.length === 1 && Array.isArray(arr[0])) {
	            return new (MiddlewareArray.bind.apply(MiddlewareArray, __spreadArray([void 0], arr[0].concat(this))))();
	        }
	        return new (MiddlewareArray.bind.apply(MiddlewareArray, __spreadArray([void 0], arr.concat(this))))();
	    };
	    return MiddlewareArray;
	}(Array));
	// src/getDefaultMiddleware.ts
	function isBoolean(x) {
	    return typeof x === "boolean";
	}
	function curryGetDefaultMiddleware() {
	    return function curriedGetDefaultMiddleware(options) {
	        return getDefaultMiddleware(options);
	    };
	}
	function getDefaultMiddleware(options) {
	    if (options === void 0) { options = {}; }
	    var _c = options.thunk, thunk = _c === void 0 ? true : _c; options.immutableCheck; options.serializableCheck;
	    var middlewareArray = new MiddlewareArray();
	    if (thunk) {
	        if (isBoolean(thunk)) {
	            middlewareArray.push(thunkMiddleware);
	        }
	        else {
	            middlewareArray.push(thunkMiddleware.withExtraArgument(thunk.extraArgument));
	        }
	    }
	    return middlewareArray;
	}
	// src/configureStore.ts
	var IS_PRODUCTION = "production" === "production";
	function configureStore(options) {
	    var curriedGetDefaultMiddleware = curryGetDefaultMiddleware();
	    var _c = options || {}, _d = _c.reducer, reducer = _d === void 0 ? void 0 : _d, _e = _c.middleware, middleware = _e === void 0 ? curriedGetDefaultMiddleware() : _e, _f = _c.devTools, devTools = _f === void 0 ? true : _f, _g = _c.preloadedState, preloadedState = _g === void 0 ? void 0 : _g, _h = _c.enhancers, enhancers = _h === void 0 ? void 0 : _h;
	    var rootReducer;
	    if (typeof reducer === "function") {
	        rootReducer = reducer;
	    }
	    else if (isPlainObject(reducer)) {
	        rootReducer = combineReducers(reducer);
	    }
	    else {
	        throw new Error('"reducer" is a required argument, and must be a function or an object of functions that can be passed to combineReducers');
	    }
	    var finalMiddleware = middleware;
	    if (typeof finalMiddleware === "function") {
	        finalMiddleware = finalMiddleware(curriedGetDefaultMiddleware);
	    }
	    var middlewareEnhancer = applyMiddleware.apply(void 0, finalMiddleware);
	    var finalCompose = compose;
	    if (devTools) {
	        finalCompose = composeWithDevTools(__spreadValues({
	            trace: !IS_PRODUCTION
	        }, typeof devTools === "object" && devTools));
	    }
	    var storeEnhancers = [middlewareEnhancer];
	    if (Array.isArray(enhancers)) {
	        storeEnhancers = __spreadArray([middlewareEnhancer], enhancers);
	    }
	    else if (typeof enhancers === "function") {
	        storeEnhancers = enhancers(storeEnhancers);
	    }
	    var composedEnhancer = finalCompose.apply(void 0, storeEnhancers);
	    return createStore$1(rootReducer, preloadedState, composedEnhancer);
	}
	// src/createAction.ts
	function createAction(type, prepareAction) {
	    function actionCreator() {
	        var args = [];
	        for (var _i = 0; _i < arguments.length; _i++) {
	            args[_i] = arguments[_i];
	        }
	        if (prepareAction) {
	            var prepared = prepareAction.apply(void 0, args);
	            if (!prepared) {
	                throw new Error("prepareAction did not return an object");
	            }
	            return __spreadValues(__spreadValues({
	                type: type,
	                payload: prepared.payload
	            }, "meta" in prepared && { meta: prepared.meta }), "error" in prepared && { error: prepared.error });
	        }
	        return { type: type, payload: args[0] };
	    }
	    actionCreator.toString = function () { return "" + type; };
	    actionCreator.type = type;
	    actionCreator.match = function (action) { return action.type === type; };
	    return actionCreator;
	}
	// src/nanoid.ts
	var urlAlphabet = "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW";
	var nanoid = function (size) {
	    if (size === void 0) { size = 21; }
	    var id = "";
	    var i = size;
	    while (i--) {
	        id += urlAlphabet[Math.random() * 64 | 0];
	    }
	    return id;
	};
	// src/createAsyncThunk.ts
	var commonProperties = [
	    "name",
	    "message",
	    "stack",
	    "code"
	];
	var RejectWithValue = /** @class */ (function () {
	    function RejectWithValue(payload, meta) {
	        this.payload = payload;
	        this.meta = meta;
	    }
	    return RejectWithValue;
	}());
	var FulfillWithMeta = /** @class */ (function () {
	    function FulfillWithMeta(payload, meta) {
	        this.payload = payload;
	        this.meta = meta;
	    }
	    return FulfillWithMeta;
	}());
	var miniSerializeError = function (value) {
	    if (typeof value === "object" && value !== null) {
	        var simpleError = {};
	        for (var _i = 0, commonProperties_1 = commonProperties; _i < commonProperties_1.length; _i++) {
	            var property = commonProperties_1[_i];
	            if (typeof value[property] === "string") {
	                simpleError[property] = value[property];
	            }
	        }
	        return simpleError;
	    }
	    return { message: String(value) };
	};
	((function () {
	    function createAsyncThunk2(typePrefix, payloadCreator, options) {
	        var fulfilled = createAction(typePrefix + "/fulfilled", function (payload, requestId, arg, meta) { return ({
	            payload: payload,
	            meta: __spreadProps(__spreadValues({}, meta || {}), {
	                arg: arg,
	                requestId: requestId,
	                requestStatus: "fulfilled"
	            })
	        }); });
	        var pending = createAction(typePrefix + "/pending", function (requestId, arg, meta) { return ({
	            payload: void 0,
	            meta: __spreadProps(__spreadValues({}, meta || {}), {
	                arg: arg,
	                requestId: requestId,
	                requestStatus: "pending"
	            })
	        }); });
	        var rejected = createAction(typePrefix + "/rejected", function (error, requestId, arg, payload, meta) { return ({
	            payload: payload,
	            error: (options && options.serializeError || miniSerializeError)(error || "Rejected"),
	            meta: __spreadProps(__spreadValues({}, meta || {}), {
	                arg: arg,
	                requestId: requestId,
	                rejectedWithValue: !!payload,
	                requestStatus: "rejected",
	                aborted: (error == null ? void 0 : error.name) === "AbortError",
	                condition: (error == null ? void 0 : error.name) === "ConditionError"
	            })
	        }); });
	        var AC = typeof AbortController !== "undefined" ? AbortController : /** @class */ (function () {
	            function class_1() {
	                this.signal = {
	                    aborted: false,
	                    addEventListener: function () {
	                    },
	                    dispatchEvent: function () {
	                        return false;
	                    },
	                    onabort: function () {
	                    },
	                    removeEventListener: function () {
	                    },
	                    reason: void 0,
	                    throwIfAborted: function () {
	                    }
	                };
	            }
	            class_1.prototype.abort = function () {
	            };
	            return class_1;
	        }());
	        function actionCreator(arg) {
	            return function (dispatch, getState, extra) {
	                var requestId = (options == null ? void 0 : options.idGenerator) ? options.idGenerator(arg) : nanoid();
	                var abortController = new AC();
	                var abortReason;
	                function abort(reason) {
	                    abortReason = reason;
	                    abortController.abort();
	                }
	                var promise2 = function () {
	                    return __async(this, null, function () {
	                        var _a, _b, finalAction, conditionResult, abortedPromise, err_1, skipDispatch;
	                        return __generator(this, function (_c) {
	                            switch (_c.label) {
	                                case 0:
	                                    _c.trys.push([0, 4, , 5]);
	                                    conditionResult = (_a = options == null ? void 0 : options.condition) == null ? void 0 : _a.call(options, arg, { getState: getState, extra: extra });
	                                    if (!isThenable(conditionResult)) return [3 /*break*/, 2];
	                                    return [4 /*yield*/, conditionResult];
	                                case 1:
	                                    conditionResult = _c.sent();
	                                    _c.label = 2;
	                                case 2:
	                                    if (conditionResult === false || abortController.signal.aborted) {
	                                        throw {
	                                            name: "ConditionError",
	                                            message: "Aborted due to condition callback returning false."
	                                        };
	                                    }
	                                    abortedPromise = new Promise(function (_, reject) { return abortController.signal.addEventListener("abort", function () { return reject({
	                                        name: "AbortError",
	                                        message: abortReason || "Aborted"
	                                    }); }); });
	                                    dispatch(pending(requestId, arg, (_b = options == null ? void 0 : options.getPendingMeta) == null ? void 0 : _b.call(options, { requestId: requestId, arg: arg }, { getState: getState, extra: extra })));
	                                    return [4 /*yield*/, Promise.race([
	                                            abortedPromise,
	                                            Promise.resolve(payloadCreator(arg, {
	                                                dispatch: dispatch,
	                                                getState: getState,
	                                                extra: extra,
	                                                requestId: requestId,
	                                                signal: abortController.signal,
	                                                abort: abort,
	                                                rejectWithValue: function (value, meta) {
	                                                    return new RejectWithValue(value, meta);
	                                                },
	                                                fulfillWithValue: function (value, meta) {
	                                                    return new FulfillWithMeta(value, meta);
	                                                }
	                                            })).then(function (result) {
	                                                if (result instanceof RejectWithValue) {
	                                                    throw result;
	                                                }
	                                                if (result instanceof FulfillWithMeta) {
	                                                    return fulfilled(result.payload, requestId, arg, result.meta);
	                                                }
	                                                return fulfilled(result, requestId, arg);
	                                            })
	                                        ])];
	                                case 3:
	                                    finalAction = _c.sent();
	                                    return [3 /*break*/, 5];
	                                case 4:
	                                    err_1 = _c.sent();
	                                    finalAction = err_1 instanceof RejectWithValue ? rejected(null, requestId, arg, err_1.payload, err_1.meta) : rejected(err_1, requestId, arg);
	                                    return [3 /*break*/, 5];
	                                case 5:
	                                    skipDispatch = options && !options.dispatchConditionRejection && rejected.match(finalAction) && finalAction.meta.condition;
	                                    if (!skipDispatch) {
	                                        dispatch(finalAction);
	                                    }
	                                    return [2 /*return*/, finalAction];
	                            }
	                        });
	                    });
	                }();
	                return Object.assign(promise2, {
	                    abort: abort,
	                    requestId: requestId,
	                    arg: arg,
	                    unwrap: function () {
	                        return promise2.then(unwrapResult);
	                    }
	                });
	            };
	        }
	        return Object.assign(actionCreator, {
	            pending: pending,
	            rejected: rejected,
	            fulfilled: fulfilled,
	            typePrefix: typePrefix
	        });
	    }
	    createAsyncThunk2.withTypes = function () { return createAsyncThunk2; };
	    return createAsyncThunk2;
	}))();
	function unwrapResult(action) {
	    if (action.meta && action.meta.rejectedWithValue) {
	        throw action.payload;
	    }
	    if (action.error) {
	        throw action.error;
	    }
	    return action.payload;
	}
	function isThenable(value) {
	    return value !== null && typeof value === "object" && typeof value.then === "function";
	}
	var alm = "listenerMiddleware";
	createAction(alm + "/add");
	createAction(alm + "/removeAll");
	createAction(alm + "/remove");
	// src/autoBatchEnhancer.ts
	var SHOULD_AUTOBATCH = "RTK_autoBatch";
	var promise;
	var queueMicrotaskShim = typeof queueMicrotask === "function" ? queueMicrotask.bind(typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : globalThis) : function (cb) { return (promise || (promise = Promise.resolve())).then(cb).catch(function (err) { return setTimeout(function () {
	    throw err;
	}, 0); }); };
	var createQueueWithTimer = function (timeout) {
	    return function (notify) {
	        setTimeout(notify, timeout);
	    };
	};
	var rAF = typeof window !== "undefined" && window.requestAnimationFrame ? window.requestAnimationFrame : createQueueWithTimer(10);
	var autoBatchEnhancer = function (options) {
	    if (options === void 0) { options = { type: "raf" }; }
	    return function (next) { return function () {
	        var args = [];
	        for (var _i = 0; _i < arguments.length; _i++) {
	            args[_i] = arguments[_i];
	        }
	        var store = next.apply(void 0, args);
	        var notifying = true;
	        var shouldNotifyAtEndOfTick = false;
	        var notificationQueued = false;
	        var listeners = new Set();
	        var queueCallback = options.type === "tick" ? queueMicrotaskShim : options.type === "raf" ? rAF : options.type === "callback" ? options.queueNotification : createQueueWithTimer(options.timeout);
	        var notifyListeners = function () {
	            notificationQueued = false;
	            if (shouldNotifyAtEndOfTick) {
	                shouldNotifyAtEndOfTick = false;
	                listeners.forEach(function (l) { return l(); });
	            }
	        };
	        return Object.assign({}, store, {
	            subscribe: function (listener2) {
	                var wrappedListener = function () { return notifying && listener2(); };
	                var unsubscribe = store.subscribe(wrappedListener);
	                listeners.add(listener2);
	                return function () {
	                    unsubscribe();
	                    listeners.delete(listener2);
	                };
	            },
	            dispatch: function (action) {
	                var _a;
	                try {
	                    notifying = !((_a = action == null ? void 0 : action.meta) == null ? void 0 : _a[SHOULD_AUTOBATCH]);
	                    shouldNotifyAtEndOfTick = !notifying;
	                    if (shouldNotifyAtEndOfTick) {
	                        if (!notificationQueued) {
	                            notificationQueued = true;
	                            queueCallback(notifyListeners);
	                        }
	                    }
	                    return store.dispatch(action);
	                }
	                finally {
	                    notifying = true;
	                }
	            }
	        });
	    }; };
	};
	// src/index.ts
	F();

	// The workspace both stores hold. Also imported by run.mjs, which serves it as JSON,
	// so this file can only use TypeScript that Node can strip.
	const STATUSES = ["In review", "In progress", "Todo", "Backlog", "Done", "Canceled"];
	const DONE = 4;
	const isOpen$1 = issue => issue.status < DONE;
	const PEOPLE = 1_000;
	const TEAMS$1 = 40;
	const PROJECTS_PER_TEAM = 30;
	const CYCLES_PER_TEAM = 78;
	const LABELS$1 = 150;
	const COMMENTS_PER_ISSUE = 2;
	const DAY$2 = 86_400_000;
	const START = Date.UTC(2024, 0, 1);
	/** Three years after the first issue. */
	const NOW = START + CYCLES_PER_TEAM * 14 * DAY$2;
	const VERBS = ["Fix", "Add", "Investigate", "Remove", "Speed up", "Redesign", "Document", "Test"];
	const AREAS = ["checkout", "login", "search", "billing", "notifications", "onboarding", "import", "settings", "charts", "permissions"];
	const DETAILS = ["timeout on Android", "error on slow networks", "layout on small screens", "retries", "for large accounts", "flaky test", "keyboard shortcuts", "audit log", "empty state", "memory use"];
	const REPLIES = ["I can reproduce this on the latest build.", "Looking into it now, should have a fix up today.", "Can we split this into two issues?", "This also affects enterprise accounts.", "Merged, will go out with the next release.", "Added a test that covers this case."];
	/** Mulberry32: small, and gives the same workspace on every run. */
	function generator(seed) {
	  return () => {
	    seed = seed + 0x6d2b79f5 | 0;
	    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
	    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
	    return ((t ^ t >>> 14) >>> 0) / 2 ** 32;
	  };
	}
	const list = (length, create) => Array.from({
	  length
	}, (_, id) => create(id));
	function createWorkspace(issueCount) {
	  const random = generator(1);
	  const below = n => Math.floor(random() * n);
	  const pick = from => from[below(from.length)];
	  const chance = p => random() < p;
	  // The first team gets about five times the people and issues of the last.
	  const someTeam = () => Math.floor(TEAMS$1 * random() ** 1.5);
	  const teams = list(TEAMS$1, id => ({
	    id,
	    name: `Team ${id}`
	  }));
	  // The first people fill every team once, so none is empty.
	  const people = list(PEOPLE, id => ({
	    id,
	    name: `Person ${id}`,
	    team: id < TEAMS$1 ? id : someTeam()
	  }));
	  const members = teams.map(({
	    id
	  }) => people.filter(p => p.team === id));
	  const projects = list(TEAMS$1 * PROJECTS_PER_TEAM, id => {
	    const team = Math.floor(id / PROJECTS_PER_TEAM);
	    return {
	      id,
	      name: `Project ${id}`,
	      team,
	      lead: pick(members[team]).id
	    };
	  });
	  const cycles = list(TEAMS$1 * CYCLES_PER_TEAM, id => {
	    const number = id % CYCLES_PER_TEAM;
	    const start = START + number * 14 * DAY$2;
	    return {
	      id,
	      name: `Cycle ${number + 1}`,
	      team: Math.floor(id / CYCLES_PER_TEAM),
	      start,
	      end: start + 14 * DAY$2
	    };
	  });
	  const labels = list(LABELS$1, id => ({
	    id,
	    name: `Label ${id}`
	  }));
	  const earlier = teams.map(() => []);
	  const issues = list(issueCount, id => {
	    const age = 1 - id / issueCount;
	    const team = someTeam();
	    const recent = earlier[team].slice(-50);
	    earlier[team].push(id);
	    // Nearly everything older than two months is finished.
	    const old = age * CYCLES_PER_TEAM > 4;
	    const status = old && !chance(0.03) ? chance(0.9) ? 4 : 5 : old ? 3 : below(6);
	    const createdAt = NOW - Math.round(age * (NOW - START));
	    return {
	      id,
	      title: `${pick(VERBS)} ${pick(AREAS)} ${pick(DETAILS)}`,
	      team,
	      status,
	      priority: 1 + below(4),
	      points: pick([1, 2, 3, 5, 8]),
	      creator: below(PEOPLE),
	      assignee: status === 3 ? null : pick(members[team]).id,
	      project: chance(0.6) ? team * PROJECTS_PER_TEAM + below(PROJECTS_PER_TEAM) : null,
	      cycle: status === 3 ? null : team * CYCLES_PER_TEAM + Math.floor(id / issueCount * CYCLES_PER_TEAM),
	      labels: [...new Set(list(below(4), () => below(LABELS$1)))],
	      parent: recent.length && chance(0.15) ? pick(recent) : null,
	      blockedBy: recent.length && chance(0.08) ? pick(recent) : null,
	      createdAt,
	      updatedAt: Math.min(NOW, createdAt + below(14 * DAY$2))
	    };
	  });
	  const comments = list(issueCount * COMMENTS_PER_ISSUE, id => {
	    const issue = pick(issues);
	    return {
	      id,
	      issue: issue.id,
	      author: chance(0.8) ? pick(members[issue.team]).id : below(PEOPLE),
	      body: `${pick(REPLIES)} ${pick(REPLIES)}`,
	      createdAt: Math.min(NOW, issue.createdAt + below(14 * DAY$2))
	    };
	  }).sort((a, b) => a.createdAt - b.createdAt || a.id - b.id);
	  return {
	    people,
	    teams,
	    projects,
	    cycles,
	    labels,
	    issues,
	    comments
	  };
	}

	// The types, actions, and selector signatures every part of the demo shares.
	const PRIORITIES = ["No priority", "Urgent", "High", "Medium", "Low"];
	const SIZES = [10_000, 50_000, 300_000];
	/** The signed-in person. There is no authentication. */
	const ME = 0;

	// The data set ends at NOW, so the demo's clock starts there and runs in real time.
	const opened = Date.now();
	/** Page only: reducers and selectors take times from action payloads and params. */
	const now = () => NOW + Date.now() - opened;
	const viewOf = (scope, changes = {}) => ({
	  scope,
	  layout: "list",
	  query: "",
	  filters: {},
	  groupBy: "status",
	  orderBy: "priority",
	  collapsed: [],
	  ...changes
	});
	// Sent by the runtime and its loadWorkspace thunk. These do not count towards `revision`.
	const loading = createAction("workspace/loading");
	/** Resets everything, with a revision of 0. */
	const loaded = createAction("workspace/loaded");
	/** Applies actions the previous store had seen, in one update, and sets the revision. */
	const replayed = createAction("workspace/replayed");

	// Sent by the page. Each adds 1 to `revision`, even if it changes nothing else.
	const issueCreated = createAction("workspace/issueCreated");
	const issuesChanged = createAction("workspace/issuesChanged");
	const issuesDeleted = createAction("workspace/issuesDeleted");
	const commentAdded = createAction("workspace/commentAdded");
	const undone = createAction("workspace/undone");
	const notificationsRead = createAction("workspace/notificationsRead");
	const viewSaved = createAction("workspace/viewSaved");
	const viewDeleted = createAction("workspace/viewDeleted");
	const favoriteToggled = createAction("workspace/favoriteToggled");
	const projectCreated = createAction("workspace/projectCreated");
	/** Changes from teammates. They cannot be undone, and patches to missing issues are ignored. */
	const synced = createAction("workspace/synced");

	// What the selectors return: plain data, no larger than what the screen shows.

	const MAX_UNDO = 50;
	const MAX_NOTIFICATIONS = 200;
	const TODO = 2;
	const FIELD_NAMES = {
	  title: "title",
	  description: "description",
	  status: "status",
	  priority: "priority",
	  points: "estimate",
	  assignee: "assignee",
	  project: "project",
	  cycle: "cycle",
	  labels: "labels",
	  parent: "parent",
	  blockedBy: "blocker",
	  dueDate: "due date"
	};
	const FIELDS = Object.keys(FIELD_NAMES);

	/** What left the store along with deleted issues. */

	const empty = {
	  phase: "empty",
	  size: 0,
	  revision: 0,
	  people: {},
	  teams: {},
	  projects: {},
	  cycles: {},
	  labels: {},
	  issues: {},
	  commentsByIssue: {},
	  commentCount: 0,
	  activityByIssue: {},
	  notifications: [],
	  savedViews: [],
	  favorites: [],
	  undo: [],
	  numbers: {},
	  nextId: 0
	};
	function toTable(rows) {
	  const table = {};
	  for (const row of rows) table[row.id] = row;
	  return table;
	}
	function fromSeed(seed) {
	  const commentsByIssue = {};
	  for (const comment of seed.comments) (commentsByIssue[comment.issue] ??= []).push(comment);
	  const numbers = {};
	  for (const {
	    team,
	    number
	  } of seed.issues) numbers[team] = Math.max(numbers[team] ?? 0, number);
	  const team = seed.people[ME]?.team;
	  const project = seed.projects.find(p => p.team === team);
	  const favorites = [];
	  if (team !== undefined) favorites.push({
	    kind: "team",
	    id: team
	  });
	  if (project) favorites.push({
	    kind: "project",
	    id: project.id
	  });
	  return {
	    ...empty,
	    phase: "ready",
	    size: seed.size,
	    people: toTable(seed.people),
	    teams: toTable(seed.teams),
	    projects: toTable(seed.projects),
	    cycles: toTable(seed.cycles),
	    labels: toTable(seed.labels),
	    issues: toTable(seed.issues),
	    commentsByIssue,
	    commentCount: seed.comments.length,
	    notifications: seed.notifications,
	    favorites,
	    numbers
	  };
	}
	// One spread per table: V8 stops optimizing a spread that sees many shapes of object,
	// and then copying the issues takes 50 times longer.
	const copies = {
	  issues: table => ({
	    ...table
	  }),
	  commentsByIssue: table => ({
	    ...table
	  }),
	  activityByIssue: table => ({
	    ...table
	  })
	};

	/** A state being changed. Its large tables are copied before their first change, once per batch. */
	class Draft {
	  copied = new Set();
	  constructor(state) {
	    this.state = {
	      ...state
	    };
	  }
	  own(name) {
	    if (!this.copied.has(name)) {
	      this.copied.add(name);
	      this.state[name] = copies[name](this.state[name]);
	    }
	    return this.state[name];
	  }
	  put(issue) {
	    this.own("issues")[issue.id] = issue;
	    if (this.referrers) this.refer(this.referrers, issue);
	  }

	  /** Issues with one of these as their parent or blocker. */
	  referring(ids) {
	    // Built once per batch, so many deletions do not each scan every issue.
	    if (!this.referrers) {
	      this.referrers = new Map();
	      const {
	        issues
	      } = this.state;
	      for (const id in issues) this.refer(this.referrers, issues[id]);
	    }
	    const found = new Set();
	    for (const id of ids) {
	      for (const from of this.referrers.get(id) ?? []) {
	        // The index only grows, so the reference may be gone by now.
	        const issue = this.state.issues[from];
	        if (issue && (issue.parent === id || issue.blockedBy === id)) found.add(from);
	      }
	    }
	    return [...found];
	  }
	  refer(referrers, {
	    id,
	    parent,
	    blockedBy
	  }) {
	    for (const to of [parent, blockedBy]) {
	      if (to === null) continue;
	      const from = referrers.get(to);
	      if (from) from.push(id);else referrers.set(to, [id]);
	    }
	  }
	}
	const isSame = (a, b) => a === b || Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => x === b[i]);

	/** Whether `parent` is the issue itself or one of its descendants. */
	function isCycle(issues, id, parent) {
	  while (parent !== null && parent !== id) parent = issues[parent]?.parent ?? null;
	  return parent === id;
	}
	function isAllowed({
	  state
	}, {
	  id,
	  team
	}, field, value) {
	  if (value === undefined) return false;
	  if (value === null) return true;
	  const other = value;
	  if (field === "parent") return other in state.issues && !isCycle(state.issues, id, other);
	  if (field === "blockedBy") return other in state.issues && other !== id;
	  // A bulk change can include issues of other teams, and cycles belong to one.
	  if (field === "cycle") return state.cycles[other]?.team === team;
	  return true;
	}
	function addActivity(draft, entry) {
	  const table = draft.own("activityByIssue");
	  const activity = {
	    id: String(draft.state.nextId++),
	    ...entry
	  };
	  table[entry.issue] = [...(table[entry.issue] ?? []), activity];
	}

	/** Returns what the issue was, or null if nothing changed. */
	function change(draft, id, changes, actor, at) {
	  const before = draft.state.issues[id];
	  if (!before) return null;
	  const fields = FIELDS.filter(field => field in changes && !isSame(before[field], changes[field]) && isAllowed(draft, before, field, changes[field]));
	  if (!fields.length) return null;
	  const issue = {
	    ...before,
	    updatedAt: at
	  };
	  for (const field of fields) {
	    Object.assign(issue, {
	      [field]: changes[field]
	    });
	    addActivity(draft, {
	      issue: id,
	      actor,
	      at,
	      field,
	      from: before[field],
	      to: changes[field]
	    });
	  }
	  if (issue.status !== before.status) issue.completedAt = issue.status === DONE ? at : null;
	  draft.put(issue);
	  return before;
	}

	/** Returns the new issue, or null if it could not be created. */
	function create(draft, {
	  id,
	  team,
	  title,
	  ...rest
	}, actor, at) {
	  const {
	    state
	  } = draft;
	  if (id in state.issues || !(team in state.teams)) return null;
	  const number = (state.numbers[team] ?? 0) + 1;
	  state.numbers = {
	    ...state.numbers,
	    [team]: number
	  };
	  const status = rest.status ?? TODO;
	  const issue = {
	    id,
	    title,
	    team,
	    status,
	    priority: rest.priority ?? 0,
	    points: rest.points ?? 0,
	    creator: actor,
	    assignee: rest.assignee ?? null,
	    project: rest.project ?? null,
	    cycle: null,
	    labels: rest.labels ?? [],
	    parent: null,
	    blockedBy: null,
	    createdAt: at,
	    updatedAt: at,
	    number,
	    description: rest.description ?? "",
	    dueDate: rest.dueDate ?? null,
	    completedAt: status === DONE ? at : null
	  };
	  for (const field of ["cycle", "parent", "blockedBy"]) {
	    if (isAllowed(draft, issue, field, rest[field])) issue[field] = rest[field];
	  }
	  draft.put(issue);
	  addActivity(draft, {
	    issue: id,
	    actor,
	    at,
	    field: "created",
	    from: null,
	    to: null
	  });
	  return issue;
	}

	/** Removes issues that exist, and everything that refers to them. */
	function remove(draft, ids) {
	  const {
	    state
	  } = draft;
	  const before = [];
	  const removed = {
	    comments: {},
	    activity: {},
	    notifications: [],
	    favorites: []
	  };
	  if (!ids.length) return {
	    before,
	    removed
	  };
	  const gone = new Set(ids);
	  for (const id of draft.referring(ids)) {
	    if (gone.has(id)) continue;
	    const issue = state.issues[id];
	    before.push({
	      id,
	      issue
	    });
	    draft.put({
	      ...issue,
	      parent: issue.parent !== null && gone.has(issue.parent) ? null : issue.parent,
	      blockedBy: issue.blockedBy !== null && gone.has(issue.blockedBy) ? null : issue.blockedBy
	    });
	  }
	  for (const id of gone) {
	    before.push({
	      id,
	      issue: state.issues[id]
	    });
	    delete draft.own("issues")[id];
	    const comments = state.commentsByIssue[id];
	    if (comments) {
	      removed.comments[id] = comments;
	      state.commentCount -= comments.length;
	      delete draft.own("commentsByIssue")[id];
	    }
	    const activity = state.activityByIssue[id];
	    if (activity) {
	      removed.activity[id] = activity;
	      delete draft.own("activityByIssue")[id];
	    }
	  }
	  removed.notifications = state.notifications.filter(n => gone.has(n.issue));
	  if (removed.notifications.length) {
	    state.notifications = state.notifications.filter(n => !gone.has(n.issue));
	  }
	  state.favorites.forEach((favorite, index) => {
	    if (favorite.kind === "issue" && gone.has(Number(favorite.id))) {
	      removed.favorites.push({
	        index,
	        favorite
	      });
	    }
	  });
	  if (removed.favorites.length) {
	    state.favorites = state.favorites.filter(({
	      kind,
	      id
	    }) => kind !== "issue" || !gone.has(Number(id)));
	  }
	  return {
	    before,
	    removed
	  };
	}
	function addComment(draft, comment) {
	  if (!(comment.issue in draft.state.issues)) return false;
	  const table = draft.own("commentsByIssue");
	  table[comment.issue] = [...(table[comment.issue] ?? []), comment];
	  draft.state.commentCount++;
	  return true;
	}
	function addNotifications({
	  state
	}, added) {
	  if (!added.length) return;
	  state.notifications = [...added, ...state.notifications].sort((a, b) => b.at - a.at).slice(0, MAX_NOTIFICATIONS);
	}
	function addUndo({
	  state
	}, label, before, firstActivity, removed = {
	  comments: {},
	  activity: {},
	  notifications: [],
	  favorites: []
	}) {
	  const step = {
	    label,
	    before,
	    activity: [firstActivity, state.nextId],
	    removed
	  };
	  state.undo = [...state.undo, step].slice(-MAX_UNDO);
	}

	/** Puts back what a step changed, and keeps what teammates have changed since. */
	function revert({
	  state
	}, before, [first, end]) {
	  const current = state.issues[before.id];
	  if (!current) return before;
	  const since = (state.activityByIssue[before.id] ?? []).filter(({
	    id
	  }) => Number(id) >= first);
	  const own = since.filter(({
	    id
	  }) => Number(id) < end).map(({
	    field
	  }) => field);
	  // Deleting an issue clears references to it without adding activity.
	  const fields = own.length ? own : ["parent", "blockedBy"];
	  const issue = {
	    ...current
	  };
	  for (const field of fields) Object.assign(issue, {
	    [field]: before[field]
	  });
	  if (own.includes("status")) issue.completedAt = before.completedAt;
	  if (own.length === since.length) issue.updatedAt = before.updatedAt;
	  return issue;
	}
	function undo(draft) {
	  const {
	    state
	  } = draft;
	  const step = state.undo[state.undo.length - 1];
	  if (!step) return;
	  state.undo = state.undo.slice(0, -1);
	  remove(draft, step.before.filter(({
	    id,
	    issue
	  }) => !issue && id in state.issues).map(({
	    id
	  }) => id));
	  for (const {
	    issue
	  } of step.before) if (issue) draft.put(revert(draft, issue, step.activity));
	  for (const {
	    id
	  } of step.before) {
	    const issue = state.issues[id];
	    // A teammate may have moved the old parent under this issue since.
	    if (issue && issue.parent !== null && isCycle(state.issues, id, issue.parent)) {
	      draft.put({
	        ...issue,
	        parent: null
	      });
	    }
	  }
	  const [first, end] = step.activity;
	  if (first < end) {
	    const table = draft.own("activityByIssue");
	    for (const {
	      id
	    } of step.before) {
	      const kept = table[id]?.filter(a => Number(a.id) < first || Number(a.id) >= end);
	      if (kept?.length) table[id] = kept;else delete table[id];
	    }
	  }
	  const {
	    comments,
	    activity,
	    notifications,
	    favorites
	  } = step.removed;
	  for (const id in comments) {
	    draft.own("commentsByIssue")[id] = comments[id];
	    state.commentCount += comments[id].length;
	  }
	  for (const id in activity) draft.own("activityByIssue")[id] = activity[id];
	  addNotifications(draft, notifications);
	  if (favorites.length) {
	    state.favorites = [...state.favorites];
	    for (const {
	      index,
	      favorite
	    } of favorites) state.favorites.splice(index, 0, favorite);
	  }
	}
	function sync(draft, {
	  created,
	  issues,
	  comments
	}) {
	  const {
	    state
	  } = draft;
	  const added = [];
	  const notify = (kind, issue, actor, at) => {
	    if (actor === ME) return;
	    added.unshift({
	      id: String(state.nextId++),
	      issue,
	      actor,
	      at,
	      kind,
	      read: false
	    });
	  };
	  for (const {
	    issue,
	    actor,
	    at
	  } of created) {
	    if (create(draft, issue, actor, at)?.assignee === ME) notify("assigned", issue.id, actor, at);
	  }
	  for (const {
	    id,
	    changes,
	    actor,
	    at
	  } of issues) {
	    const before = change(draft, id, changes, actor, at);
	    if (!before) continue;
	    const {
	      assignee,
	      status
	    } = state.issues[id];
	    if (assignee === ME && before.assignee !== ME) notify("assigned", id, actor, at);else if (before.assignee === ME && status !== before.status) notify("status", id, actor, at);
	  }
	  for (const comment of comments) {
	    if (addComment(draft, comment) && state.issues[comment.issue].assignee === ME) {
	      notify("comment", comment.issue, comment.author, comment.createdAt);
	    }
	  }
	  addNotifications(draft, added);
	}
	const keyOf$1 = ({
	  teams
	}, {
	  team,
	  number
	}) => `${teams[team]?.key}-${number}`;

	/** Applies an action the page sent. Returns false if it is not one. */
	function apply(draft, action) {
	  const {
	    state
	  } = draft;
	  const firstActivity = state.nextId;
	  if (issueCreated.match(action)) {
	    const {
	      issue,
	      actor,
	      at
	    } = action.payload;
	    const created = create(draft, issue, actor, at);
	    if (created) {
	      const label = `Create ${keyOf$1(state, created)}`;
	      addUndo(draft, label, [{
	        id: created.id,
	        issue: null
	      }], firstActivity);
	    }
	  } else if (issuesChanged.match(action)) {
	    const {
	      ids,
	      changes,
	      actor,
	      at
	    } = action.payload;
	    const before = [];
	    for (const id of new Set(ids)) {
	      const issue = change(draft, id, changes, actor, at);
	      if (issue) before.push({
	        id,
	        issue
	      });
	    }
	    if (before.length) {
	      const names = FIELDS.filter(field => changes[field] !== undefined).map(f => FIELD_NAMES[f]);
	      const target = before.length === 1 ? keyOf$1(state, before[0].issue) : `${before.length} issues`;
	      addUndo(draft, `Change ${names.join(" and ")} of ${target}`, before, firstActivity);
	    }
	  } else if (issuesDeleted.match(action)) {
	    const ids = [...new Set(action.payload.ids)].filter(id => id in state.issues);
	    if (ids.length) {
	      const target = ids.length === 1 ? keyOf$1(state, state.issues[ids[0]]) : `${ids.length} issues`;
	      const {
	        before,
	        removed
	      } = remove(draft, ids);
	      addUndo(draft, `Delete ${target}`, before, firstActivity, removed);
	    }
	  } else if (commentAdded.match(action)) {
	    addComment(draft, action.payload);
	  } else if (undone.match(action)) {
	    undo(draft);
	  } else if (notificationsRead.match(action)) {
	    const {
	      ids,
	      read
	    } = action.payload;
	    const matches = new Set(ids === "all" ? [] : ids);
	    state.notifications = state.notifications.map(n => n.read !== read && (ids === "all" || matches.has(n.id)) ? {
	      ...n,
	      read
	    } : n);
	  } else if (viewSaved.match(action)) {
	    const view = action.payload;
	    state.savedViews = state.savedViews.some(v => v.id === view.id) ? state.savedViews.map(v => v.id === view.id ? view : v) : [...state.savedViews, view];
	  } else if (viewDeleted.match(action)) {
	    const id = action.payload;
	    state.savedViews = state.savedViews.filter(v => v.id !== id);
	    state.favorites = state.favorites.filter(f => f.kind !== "view" || f.id !== id);
	  } else if (favoriteToggled.match(action)) {
	    const {
	      kind,
	      id
	    } = action.payload;
	    const others = state.favorites.filter(f => f.kind !== kind || f.id !== id);
	    state.favorites = others.length < state.favorites.length ? others : [...others, action.payload];
	  } else if (projectCreated.match(action)) {
	    state.projects = {
	      ...state.projects,
	      [action.payload.id]: action.payload
	    };
	  } else if (synced.match(action)) {
	    sync(draft, action.payload);
	  } else {
	    return false;
	  }
	  state.revision++;
	  return true;
	}

	// Written without Immer, which takes about 70 ms to copy a table of 300,000 issues for one change.
	function workspace(state = empty, action) {
	  if (loading.match(action)) {
	    // Drops the old data first, so two workspaces are never in memory at once.
	    return {
	      ...empty,
	      phase: "loading",
	      size: action.payload.size,
	      revision: state.revision
	    };
	  }
	  if (loaded.match(action)) return fromSeed(action.payload);
	  const draft = new Draft(state);
	  if (replayed.match(action)) {
	    for (const one of action.payload.actions) apply(draft, one);
	    draft.state.revision = action.payload.revision;
	    return draft.state;
	  }
	  return apply(draft, action) ? draft.state : state;
	}

	// The benchmark's workspace, with the names, colors, and details that a person looks at.
	const DAY$1 = 86_400_000;
	const CYCLE = 14 * DAY$1;
	const UPCOMING_CYCLES = 2;
	const NOTIFICATIONS = 25;

	// Each is readable under white text, and as an icon on both themes.
	const COLORS = ["#c93a3a", "#b8511b", "#96650f", "#717411", "#3f7f22", "#16804b", "#0f7d78", "#1b75a8", "#3f69d6", "#6d5bd8", "#9a4bc9", "#bd3b94", "#c23a66", "#6b7280"];
	const FIRST = ["Maya", "Liam", "Aisha", "Noah", "Sofia", "Kenji", "Elena", "Omar", "Priya", "Lucas", "Ingrid", "Mateo", "Hannah", "Dmitri", "Amara", "Felix", "Yuki", "Rafael", "Clara", "Tariq", "Nina", "Oscar", "Leila", "Hugo", "Grace", "Andrei", "Zoe", "Samuel", "Mei", "Jonas", "Fatima", "Theo", "Ines", "Marcus", "Anika", "Diego", "Ruth", "Pavel", "Chloe", "Kwame"];
	const LAST = ["Chen", "Okafor", "Lindqvist", "Garcia", "Novak", "Tanaka", "Haddad", "Murphy", "Rossi", "Patel", "Weber", "Silva", "Kowalski", "Dubois", "Nguyen", "Bennett", "Yilmaz", "Andersen", "Mensah", "Romero", "Fischer", "Ivanova", "Sato", "Walker", "Moreau"];
	const TEAMS = [["Engineering", "ENG"], ["Design", "DES"], ["Mobile", "MOB"], ["Web Platform", "WEB"], ["Infrastructure", "INF"], ["Payments", "PAY"], ["Growth", "GRO"], ["Data", "DAT"], ["Security", "SEC"], ["Search", "SRC"], ["API", "API"], ["Customer Support", "SUP"], ["Machine Learning", "ML"], ["Billing", "BIL"], ["Identity", "IDN"], ["Integrations", "INT"], ["Reliability", "SRE"], ["Quality", "QA"], ["Developer Tools", "DEV"], ["Analytics", "ANA"], ["Notifications", "NOT"], ["Onboarding", "ONB"], ["Desktop", "DSK"], ["Marketing Site", "MKT"], ["Documentation", "DOC"], ["Research", "RES"], ["Compliance", "CMP"], ["Localization", "LOC"], ["Accessibility", "A11Y"], ["Collaboration", "COL"], ["Storage", "STO"], ["Networking", "NET"], ["Media", "MED"], ["Partnerships", "PRT"], ["Internal Tools", "ITL"], ["Sales Engineering", "SE"], ["Trust and Safety", "TNS"], ["Automation", "AUT"], ["Enterprise", "ENT"], ["Release", "REL"]];
	const SUBJECTS = ["Checkout", "Search", "Billing", "Dashboard", "Audit log", "Permissions", "Offline mode", "Mobile app", "Onboarding", "Webhooks", "Notifications", "Data export", "Single sign-on", "Public API", "File uploads", "Comments", "Editor", "Reporting", "Invoices", "Team invites", "Rate limits", "Backups", "Image pipeline", "Event stream", "Session handling", "Design tokens", "Admin console", "Usage metering", "Feature flags", "Email delivery", "Query engine", "Cache layer", "Localization", "Keyboard navigation", "Templates", "Integrations", "Activity feed", "Access logs", "Mobile sync", "Status page"];
	const EFFORTS = ["redesign", "rollout", "performance", "reliability", "migration", "beta", "launch", "cleanup", "foundations", "accessibility", "monitoring", "security review", "consolidation", "self-serve", "for enterprise", "v2", "test coverage", "cost reduction", "documentation", "error handling", "scaling", "quick wins", "instrumentation", "localization", "polish", "automation", "deprecation", "research", "customer requests", "incident follow-up"];
	const PROJECT_DESCRIPTIONS = ["Bring this up to the quality our largest customers expect, and remove the workarounds support relies on.", "Reduce the time it takes to finish the most common tasks, measured before and after.", "Replace the oldest parts first, behind a flag, with a rollback path at every step.", "Close the gaps found in customer interviews, starting with the most requested.", "Make failures visible and easy to recover from, for customers and for the team on call."];
	const LABELS = ["Bug", "Feature", "Improvement", "Regression", "Polish", "Documentation", "Security", "Performance", "Research", "Tech debt", "Accessibility", "Good first issue", "Customer request", "Needs design", "Needs repro", "Breaking change", "Incident", "Flaky test", "Dependencies", "Refactor", "Design system", "Enterprise", "Quick win", "Experiment", "Compliance", "Localization", "Analytics", "Infrastructure", "Release blocker", "Follow-up"];
	const SURFACES = ["iOS", "Android", "Web", "Desktop", "API", "Worker", "Database", "Email"];
	const TOPICS = ["crash", "latency", "memory", "layout", "auth", "logging", "caching", "tests", "copy", "upgrade", "timeout", "config", "metrics", "permissions", "cleanup"];

	// Shared by all issues, so 300,000 of them hold references and not copies.
	const DESCRIPTIONS = ["", "Several customers reported this over the last week.\n\nSteps to reproduce:\n1. Sign in with an account that has more than one workspace\n2. Open the page on a slow connection\n3. Go back before it finishes loading\n\nExpected: the previous page, as it was.\nActual: an empty page until it is reloaded.", "We see this in production about 40 times a day, always for accounts with more than 10,000 records.\n\nThe request succeeds, but takes longer than the client waits.", "Follow-up from the last review. The current behavior is confusing because nothing says that the change was saved.\n\nShow a short confirmation, and keep the focus where it was.", "This has grown to three code paths that do nearly the same thing. Settle on one, move the callers over, and delete the rest.\n\nNo change in behavior is expected.", "Goal: people can finish this without help from support.\n\nAcceptance criteria:\n- Works with only a keyboard\n- Errors say what to do next\n- Covered by an end to end test", "The p95 went from 180 ms to 650 ms after the last release. It looks like the index is no longer used when a filter is applied.", "Requested by two enterprise customers. They need it before their renewal, so a first version that covers the common case is enough.", "Fails about once in 50 runs on CI and never locally. The test probably depends on the order in which two requests finish.", "Design is ready. The only open question is what small screens show, and collapsing the side panel is a fine default."];

	/** Spreads ids evenly, to vary details without another random stream. */
	function hash(n) {
	  n = Math.imul(n ^ n >>> 16, 0x45d9f3b);
	  n = Math.imul(n ^ n >>> 16, 0x45d9f3b);
	  return (n ^ n >>> 16) >>> 0;
	}
	const pick = (from, n) => from[n % from.length];
	function createSeed(size) {
	  const data = createWorkspace(size);
	  const people = data.people.map(person => {
	    const first = person.id % FIRST.length;
	    // The shift by first name keeps neighbors from sharing a last name.
	    const last = first + Math.floor(person.id / FIRST.length);
	    return {
	      ...person,
	      name: `${FIRST[first]} ${pick(LAST, last)}`,
	      color: pick(COLORS, hash(person.id + 1))
	    };
	  });
	  const teams = data.teams.map(({
	    id
	  }) => {
	    const [name, key] = TEAMS[id];
	    return {
	      id,
	      name,
	      key,
	      color: pick(COLORS, id * 3)
	    };
	  });
	  const perTeam = data.projects.length / teams.length;
	  const projects = data.projects.map(project => {
	    const effort = project.id % perTeam;
	    const h = hash(project.id + 1);
	    return {
	      ...project,
	      name: `${pick(SUBJECTS, project.team + effort * 7)} ${EFFORTS[effort]}`,
	      color: pick(COLORS, h),
	      description: pick(PROJECT_DESCRIPTIONS, h >>> 4),
	      targetDate: h % 5 === 0 ? null : NOW + ((h >>> 8) % 300 - 60) * DAY$1
	    };
	  });
	  const labels = data.labels.map(({
	    id
	  }) => {
	    const n = id - LABELS.length;
	    const name = LABELS[id] ?? `${pick(SURFACES, n)} ${TOPICS[Math.floor(n / SURFACES.length)]}`;
	    return {
	      id,
	      name,
	      color: pick(COLORS, id * 5)
	    };
	  });

	  // The last cycle ends at NOW, so half a cycle later NOW falls in the middle of it.
	  const cycles = data.cycles.map(cycle => ({
	    ...cycle,
	    start: cycle.start + CYCLE / 2,
	    end: cycle.end + CYCLE / 2
	  }));
	  const cyclesPerTeam = cycles.length / teams.length;
	  for (const team of teams) {
	    for (let n = 0; n < UPCOMING_CYCLES; n++) {
	      const start = NOW + CYCLE / 2 + n * CYCLE;
	      const name = `Cycle ${cyclesPerTeam + n + 1}`;
	      cycles.push({
	        id: cycles.length,
	        name,
	        team: team.id,
	        start,
	        end: start + CYCLE
	      });
	    }
	  }
	  const numbers = teams.map(() => 0);
	  const issues = data.issues.map(issue => {
	    const h = hash(issue.id + 1);
	    return {
	      ...issue,
	      priority: h % 8 === 0 ? 0 : issue.priority,
	      number: ++numbers[issue.team],
	      description: pick(DESCRIPTIONS, h >>> 3),
	      dueDate: isOpen$1(issue) && (h >>> 8) % 3 === 0 ? NOW + ((h >>> 12) % 50 - 10) * DAY$1 : null,
	      completedAt: issue.status === DONE ? issue.updatedAt : null
	    };
	  });

	  // Comments and issues share newId, which starts above every seeded id. With comments below 0 the
	  // next issue follows the last one. A gap would turn the table into a hash map, which takes twice
	  // as long to copy.
	  for (const comment of data.comments) comment.id -= data.comments.length;
	  return {
	    size,
	    people,
	    teams,
	    projects,
	    cycles,
	    labels,
	    issues,
	    comments: data.comments,
	    notifications: notify(issues, data.comments, people)
	  };
	}

	/** Assigns some of the newest issues of ME's team to ME, and tells ME about them. */
	function notify(issues, comments, people) {
	  const team = people[ME].team;
	  const mates = people.filter(person => person.team === team && person.id !== ME);
	  const mine = new Map();
	  for (let id = issues.length - 1; id >= 0 && mine.size < NOTIFICATIONS; id--) {
	    const issue = issues[id];
	    if (issue.team !== team || issue.assignee === null) continue;
	    issue.assignee = ME;
	    mine.set(id, null);
	  }
	  for (const comment of comments) {
	    if (comment.author !== ME && mine.has(comment.issue)) mine.set(comment.issue, comment);
	  }
	  return [...mine].map(([id, comment], n) => {
	    const {
	      createdAt,
	      updatedAt
	    } = issues[id];
	    const actor = pick(mates, hash(id + 1)).id;
	    if (comment && n % 3 !== 0) {
	      return {
	        issue: id,
	        actor: comment.author,
	        at: comment.createdAt,
	        kind: "comment"
	      };
	    }
	    return n % 2 === 0 ? {
	      issue: id,
	      actor,
	      at: createdAt,
	      kind: "assigned"
	    } : {
	      issue: id,
	      actor,
	      at: updatedAt,
	      kind: "status"
	    };
	  }).sort((a, b) => b.at - a.at).map((notification, n) => ({
	    id: `seed-${n}`,
	    ...notification,
	    read: n >= 8
	  }));
	}

	var distExports = {};
	var dist = {
	  get exports(){ return distExports; },
	  set exports(v){ distExports = v; },
	};

	var require$$0 = /*@__PURE__*/getAugmentedNamespace(es);

	(function (module, exports) {
		(function (global, factory) {
		  factory(exports, require$$0) ;
		})(commonjsGlobal, (function (exports, reselect) {
		  function isStringOrNumber(value) {
		    return typeof value === 'string' || typeof value === 'number';
		  }

		  var FlatObjectCache = /*#__PURE__*/function () {
		    function FlatObjectCache() {
		      this._cache = {};
		    }

		    var _proto = FlatObjectCache.prototype;

		    _proto.set = function set(key, selectorFn) {
		      this._cache[key] = selectorFn;
		    };

		    _proto.get = function get(key) {
		      return this._cache[key];
		    };

		    _proto.remove = function remove(key) {
		      delete this._cache[key];
		    };

		    _proto.clear = function clear() {
		      this._cache = {};
		    };

		    _proto.isValidCacheKey = function isValidCacheKey(cacheKey) {
		      return isStringOrNumber(cacheKey);
		    };

		    return FlatObjectCache;
		  }();

		  var defaultCacheCreator = FlatObjectCache;

		  var defaultCacheKeyValidator = function defaultCacheKeyValidator() {
		    return true;
		  };

		  function createCachedSelector() {
		    for (var _len = arguments.length, funcs = new Array(_len), _key = 0; _key < _len; _key++) {
		      funcs[_key] = arguments[_key];
		    }

		    return function (polymorphicOptions, legacyOptions) {
		      if (legacyOptions) {
		        throw new Error('[re-reselect] "options" as second argument is not supported anymore. Please provide an option object as single argument.');
		      }

		      var options = typeof polymorphicOptions === 'function' ? {
		        keySelector: polymorphicOptions
		      } : Object.assign({}, polymorphicOptions); // https://github.com/reduxjs/reselect/blob/v4.0.0/src/index.js#L54

		      var recomputations = 0;
		      var resultFunc = funcs.pop();
		      var dependencies = Array.isArray(funcs[0]) ? funcs[0] : [].concat(funcs);

		      var resultFuncWithRecomputations = function resultFuncWithRecomputations() {
		        recomputations++;
		        return resultFunc.apply(void 0, arguments);
		      };

		      funcs.push(resultFuncWithRecomputations);
		      var cache = options.cacheObject || new defaultCacheCreator();
		      var selectorCreator = options.selectorCreator || reselect.createSelector;
		      var isValidCacheKey = cache.isValidCacheKey || defaultCacheKeyValidator;

		      if (options.keySelectorCreator) {
		        options.keySelector = options.keySelectorCreator({
		          keySelector: options.keySelector,
		          inputSelectors: dependencies,
		          resultFunc: resultFunc
		        });
		      } // Application receives this function


		      var selector = function selector() {
		        var cacheKey = options.keySelector.apply(options, arguments);

		        if (isValidCacheKey(cacheKey)) {
		          var cacheResponse = cache.get(cacheKey);

		          if (cacheResponse === undefined) {
		            cacheResponse = selectorCreator.apply(void 0, funcs);
		            cache.set(cacheKey, cacheResponse);
		          }

		          return cacheResponse.apply(void 0, arguments);
		        }

		        console.warn("[re-reselect] Invalid cache key \"" + cacheKey + "\" has been returned by keySelector function.");
		        return undefined;
		      }; // Further selector methods


		      selector.getMatchingSelector = function () {
		        var cacheKey = options.keySelector.apply(options, arguments); // @NOTE It might update cache hit count in LRU-like caches

		        return cache.get(cacheKey);
		      };

		      selector.removeMatchingSelector = function () {
		        var cacheKey = options.keySelector.apply(options, arguments);
		        cache.remove(cacheKey);
		      };

		      selector.clearCache = function () {
		        cache.clear();
		      };

		      selector.resultFunc = resultFunc;
		      selector.dependencies = dependencies;
		      selector.cache = cache;

		      selector.recomputations = function () {
		        return recomputations;
		      };

		      selector.resetRecomputations = function () {
		        return recomputations = 0;
		      };

		      selector.keySelector = options.keySelector;
		      return selector;
		    };
		  }

		  function createStructuredCachedSelector(selectors) {
		    return reselect.createStructuredSelector(selectors, createCachedSelector);
		  }

		  function validateCacheSize(cacheSize) {
		    if (cacheSize === undefined) {
		      throw new Error('Missing the required property "cacheSize".');
		    }

		    if (!Number.isInteger(cacheSize) || cacheSize <= 0) {
		      throw new Error('The "cacheSize" property must be a positive integer value.');
		    }
		  }

		  var FifoObjectCache = /*#__PURE__*/function () {
		    function FifoObjectCache(_temp) {
		      var _ref = _temp === void 0 ? {} : _temp,
		          cacheSize = _ref.cacheSize;

		      validateCacheSize(cacheSize);
		      this._cache = {};
		      this._cacheOrdering = [];
		      this._cacheSize = cacheSize;
		    }

		    var _proto = FifoObjectCache.prototype;

		    _proto.set = function set(key, selectorFn) {
		      this._cache[key] = selectorFn;

		      this._cacheOrdering.push(key);

		      if (this._cacheOrdering.length > this._cacheSize) {
		        var earliest = this._cacheOrdering[0];
		        this.remove(earliest);
		      }
		    };

		    _proto.get = function get(key) {
		      return this._cache[key];
		    };

		    _proto.remove = function remove(key) {
		      var index = this._cacheOrdering.indexOf(key);

		      if (index > -1) {
		        this._cacheOrdering.splice(index, 1);
		      }

		      delete this._cache[key];
		    };

		    _proto.clear = function clear() {
		      this._cache = {};
		      this._cacheOrdering = [];
		    };

		    _proto.isValidCacheKey = function isValidCacheKey(cacheKey) {
		      return isStringOrNumber(cacheKey);
		    };

		    return FifoObjectCache;
		  }();

		  var LruObjectCache = /*#__PURE__*/function () {
		    function LruObjectCache(_temp) {
		      var _ref = _temp === void 0 ? {} : _temp,
		          cacheSize = _ref.cacheSize;

		      validateCacheSize(cacheSize);
		      this._cache = {};
		      this._cacheOrdering = [];
		      this._cacheSize = cacheSize;
		    }

		    var _proto = LruObjectCache.prototype;

		    _proto.set = function set(key, selectorFn) {
		      this._cache[key] = selectorFn;

		      this._registerCacheHit(key);

		      if (this._cacheOrdering.length > this._cacheSize) {
		        var earliest = this._cacheOrdering[0];
		        this.remove(earliest);
		      }
		    };

		    _proto.get = function get(key) {
		      this._registerCacheHit(key);

		      return this._cache[key];
		    };

		    _proto.remove = function remove(key) {
		      this._deleteCacheHit(key);

		      delete this._cache[key];
		    };

		    _proto.clear = function clear() {
		      this._cache = {};
		      this._cacheOrdering = [];
		    };

		    _proto._registerCacheHit = function _registerCacheHit(key) {
		      this._deleteCacheHit(key);

		      this._cacheOrdering.push(key);
		    };

		    _proto._deleteCacheHit = function _deleteCacheHit(key) {
		      var index = this._cacheOrdering.indexOf(key);

		      if (index > -1) {
		        this._cacheOrdering.splice(index, 1);
		      }
		    };

		    _proto.isValidCacheKey = function isValidCacheKey(cacheKey) {
		      return isStringOrNumber(cacheKey);
		    };

		    return LruObjectCache;
		  }();

		  var FlatMapCache = /*#__PURE__*/function () {
		    function FlatMapCache() {
		      this._cache = new Map();
		    }

		    var _proto = FlatMapCache.prototype;

		    _proto.set = function set(key, selectorFn) {
		      this._cache.set(key, selectorFn);
		    };

		    _proto.get = function get(key) {
		      return this._cache.get(key);
		    };

		    _proto.remove = function remove(key) {
		      this._cache["delete"](key);
		    };

		    _proto.clear = function clear() {
		      this._cache.clear();
		    };

		    return FlatMapCache;
		  }();

		  var FifoMapCache = /*#__PURE__*/function () {
		    function FifoMapCache(_temp) {
		      var _ref = _temp === void 0 ? {} : _temp,
		          cacheSize = _ref.cacheSize;

		      validateCacheSize(cacheSize);
		      this._cache = new Map();
		      this._cacheSize = cacheSize;
		    }

		    var _proto = FifoMapCache.prototype;

		    _proto.set = function set(key, selectorFn) {
		      this._cache.set(key, selectorFn);

		      if (this._cache.size > this._cacheSize) {
		        var earliest = this._cache.keys().next().value;

		        this.remove(earliest);
		      }
		    };

		    _proto.get = function get(key) {
		      return this._cache.get(key);
		    };

		    _proto.remove = function remove(key) {
		      this._cache["delete"](key);
		    };

		    _proto.clear = function clear() {
		      this._cache.clear();
		    };

		    return FifoMapCache;
		  }();

		  var LruMapCache = /*#__PURE__*/function () {
		    function LruMapCache(_temp) {
		      var _ref = _temp === void 0 ? {} : _temp,
		          cacheSize = _ref.cacheSize;

		      validateCacheSize(cacheSize);
		      this._cache = new Map();
		      this._cacheSize = cacheSize;
		    }

		    var _proto = LruMapCache.prototype;

		    _proto.set = function set(key, selectorFn) {
		      this._cache.set(key, selectorFn);

		      if (this._cache.size > this._cacheSize) {
		        var earliest = this._cache.keys().next().value;

		        this.remove(earliest);
		      }
		    };

		    _proto.get = function get(key) {
		      var value = this._cache.get(key); // Register cache hit


		      if (this._cache.has(key)) {
		        this.remove(key);

		        this._cache.set(key, value);
		      }

		      return value;
		    };

		    _proto.remove = function remove(key) {
		      this._cache["delete"](key);
		    };

		    _proto.clear = function clear() {
		      this._cache.clear();
		    };

		    return LruMapCache;
		  }();

		  exports.FifoMapCache = FifoMapCache;
		  exports.FifoObjectCache = FifoObjectCache;
		  exports.FlatMapCache = FlatMapCache;
		  exports.FlatObjectCache = FlatObjectCache;
		  exports.LruMapCache = LruMapCache;
		  exports.LruObjectCache = LruObjectCache;
		  exports.createCachedSelector = createCachedSelector;
		  exports.createStructuredCachedSelector = createStructuredCachedSelector;
		  exports["default"] = createCachedSelector;

		  Object.defineProperty(exports, '__esModule', { value: true });

		}));
		
	} (dist, distExports));

	// Every selector of the demo. The main thread and the worker run these same functions.
	const DAY = 86_400_000;
	const WEEK = 7 * DAY;
	const WEEKS = 12;
	const MAX_IDS = 1_000;

	// A result equal to the last one keeps its identity, so it is neither rendered nor posted again.
	const createStableSelector = (...funcs) => createSelector(...funcs, {
	  memoizeOptions: {
	    resultEqualityCheck: dequal
	  }
	});

	/** Options for a selector that keeps the results of its `cacheSize` latest keys. */
	const latest = cacheSize => ({
	  selectorCreator: createStableSelector,
	  cacheObject: new distExports.LruMapCache({
	    cacheSize
	  })
	});
	const tables = state => state.workspace;
	const teamsOf = state => tables(state).teams;
	const projectsOf = state => tables(state).projects;
	const cyclesOf = state => tables(state).cycles;
	const issuesOf = state => tables(state).issues;
	const allIssues = createSelector(issuesOf, issues => Object.values(issues));
	const find = (table, id) => id == null ? undefined : table[id];

	/** One pass over the issues per issues table, shared by every view, row, and page. */
	const indexBy = field => createSelector(allIssues, issues => {
	  const index = {};
	  for (const issue of issues) {
	    const id = issue[field];
	    if (id !== null) (index[id] ??= []).push(issue);
	  }
	  return index;
	});
	const byTeam = indexBy("team");
	const byAssignee = indexBy("assignee");
	const byCreator = indexBy("creator");
	const byProject = indexBy("project");
	const byCycle = indexBy("cycle");
	const byParent = indexBy("parent");
	const byBlocker = indexBy("blockedBy");
	const isOpen = issue => issue.status < DONE;
	const countOpen = (issues = []) => issues.reduce((n, issue) => n + Number(isOpen(issue)), 0);
	const keyOf = (issue, teams) => `${teams[issue.team]?.key ?? "?"}-${issue.number}`;
	const refOf = (issue, teams) => ({
	  id: issue.id,
	  key: keyOf(issue, teams),
	  title: issue.title,
	  status: issue.status
	});

	/** Canceled issues are left out. */
	function progressOf(issues = [], weight = () => 1) {
	  const progress = {
	    done: 0,
	    total: 0,
	    started: 0
	  };
	  for (const issue of issues) {
	    if (issue.status > DONE) continue;
	    const amount = weight(issue);
	    progress.total += amount;
	    if (issue.status === DONE) progress.done += amount;
	    // In review and in progress come first in STATUSES.
	    if (issue.status < 2) progress.started += amount;
	  }
	  return progress;
	}
	const points = issue => issue.points;

	// Lists and boards

	const {
	  compare
	} = new Intl.Collator("en", {
	  numeric: true
	});
	/** No priority comes after low. */
	const priorityRank = priority => priority || PRIORITIES.length;
	const orders = {
	  priority: (a, b) => priorityRank(a.priority) - priorityRank(b.priority) || b.updatedAt - a.updatedAt,
	  updated: (a, b) => b.updatedAt - a.updatedAt,
	  created: (a, b) => b.createdAt - a.createdAt,
	  // Two issues without a due date must compare as 0, and Infinity - Infinity does not.
	  due: (a, b) => (a.dueDate ?? Number.MAX_VALUE) - (b.dueDate ?? Number.MAX_VALUE),
	  points: (a, b) => b.points - a.points,
	  title: (a, b) => compare(a.title, b.title)
	};

	// Groups are sorted when a window first shows them, since most issues sit in Done, far off screen.
	const sortedGroups = new WeakMap();
	function sorted(issues, orderBy) {
	  let orderings = sortedGroups.get(issues);
	  if (!orderings) sortedGroups.set(issues, orderings = {});
	  const order = orders[orderBy];
	  return orderings[orderBy] ??= [...issues].sort((a, b) => order(a, b) || a.id - b.id);
	}
	function matcher(query, filters, teams) {
	  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
	  const allows = (list, value) => !list?.length || list.includes(value);
	  const {
	    label
	  } = filters;
	  return issue => {
	    if (!allows(filters.status, issue.status)) return false;
	    if (!allows(filters.priority, issue.priority)) return false;
	    if (!allows(filters.assignee, issue.assignee)) return false;
	    if (!allows(filters.project, issue.project)) return false;
	    if (label?.length && !issue.labels.some(id => label.includes(id))) return false;
	    if (!words.length) return true;
	    const text = `${keyOf(issue, teams)} ${issue.title}`.toLowerCase();
	    return words.every(word => text.includes(word));
	  };
	}
	const groupIds = {
	  status: issue => issue.status,
	  priority: issue => issue.priority,
	  assignee: issue => issue.assignee,
	  project: issue => issue.project,
	  cycle: issue => issue.cycle,
	  label: issue => issue.labels[0] ?? null,
	  none: () => null
	};
	const ungrouped = {
	  status: "No status",
	  priority: PRIORITIES[0],
	  assignee: "Unassigned",
	  project: "No project",
	  cycle: "No cycle",
	  label: "No label",
	  none: "All issues"
	};
	/** The parts of a view that decide which issues are in which group. */
	const groupingKey = (_, {
	  scope,
	  query,
	  filters,
	  groupBy
	}) => JSON.stringify({
	  scope,
	  query,
	  filters,
	  groupBy
	});
	const scopes = {
	  team: byTeam,
	  assigned: byAssignee,
	  created: byCreator,
	  project: byProject,
	  cycle: byCycle
	};
	const inScope = (state, {
	  scope
	}) => scope.type === "all" ? allIssues(state) : scopes[scope.type](state)[scope.id];

	/** The filtered issues of a view by group, in group order. Shared by lists, ids, and boards. */
	const issueGroups = distExports.createCachedSelector(inScope, groupingKey, teamsOf, state => tables(state).people, projectsOf, cyclesOf, state => tables(state).labels, (issues = [], key, teams, people, projects, cycles, labels) => {
	  const {
	    scope,
	    query,
	    filters,
	    groupBy
	  } = JSON.parse(key);
	  const matches = matcher(query, filters, teams);
	  const idOf = groupIds[groupBy];
	  const found = new Map();
	  for (const issue of issues) {
	    if (!matches(issue)) continue;
	    const id = idOf(issue);
	    const group = found.get(id);
	    if (group) group.push(issue);else found.set(id, [issue]);
	  }
	  const cycleName = id => {
	    const cycle = cycles[id];
	    // Every team has a Cycle 1, so views of several teams say whose it is.
	    return cycle && scope.type !== "team" ? `${teams[cycle.team]?.key ?? "?"} ${cycle.name}` : cycle?.name;
	  };
	  const names = {
	    status: id => STATUSES[id],
	    priority: id => PRIORITIES[id],
	    assignee: id => people[id]?.name,
	    project: id => projects[id]?.name,
	    cycle: cycleName,
	    label: id => labels[id]?.name,
	    none: () => undefined
	  };
	  const byName = (a, b) => compare(names[groupBy](a) ?? "", names[groupBy](b) ?? "");
	  const compareIds = {
	    status: (a, b) => a - b,
	    priority: (a, b) => priorityRank(a) - priorityRank(b),
	    assignee: byName,
	    project: byName,
	    // Newest first.
	    cycle: (a, b) => (cycles[b]?.start ?? 0) - (cycles[a]?.start ?? 0) || byName(a, b),
	    label: byName,
	    none: () => 0
	  };
	  return [...found].sort(([a], [b]) => {
	    if (a === null || b === null) return Number(a === null) - Number(b === null);
	    return compareIds[groupBy](a, b) || a - b;
	  }).map(([id, group]) => ({
	    key: id === null ? "none" : String(id),
	    name: id === null ? ungrouped[groupBy] : names[groupBy](id) ?? "Unknown",
	    count: group.length,
	    issues: group
	  }));
	})({
	  keySelector: groupingKey,
	  cacheObject: new distExports.LruMapCache({
	    cacheSize: 10
	  })
	});

	// The selectors below take groups and rows in place of the state, because each cached
	// selector holds on to its last arguments, and an old state is a copy of the issues table.
	const groupsParam = groups => groups;
	const viewParam = (_, view) => view;
	const firstParam = (_, __, first) => first;
	const countParam = (_, __, ___, count) => count;
	const isCollapsed = ({
	  groupBy,
	  collapsed
	}, {
	  key
	}) => groupBy !== "none" && collapsed.includes(key);
	const listWindow = distExports.createCachedSelector(groupsParam, viewParam, firstParam, countParam, (groups, view, first, count) => {
	  const start = Math.max(0, first);
	  const end = start + count;
	  const items = [];
	  let total = 0;
	  let row = 0;
	  for (const group of groups) {
	    total += group.count;
	    if (view.groupBy !== "none") {
	      if (row >= start && row < end) {
	        const {
	          key,
	          name,
	          count
	        } = group;
	        items.push({
	          kind: "group",
	          group: {
	            key,
	            name,
	            count
	          }
	        });
	      }
	      row++;
	    }
	    if (isCollapsed(view, group)) continue;
	    const from = Math.max(0, start - row);
	    const to = Math.min(group.count, end - row);
	    if (from < to) {
	      for (const {
	        id
	      } of sorted(group.issues, view.orderBy).slice(from, to)) {
	        items.push({
	          kind: "issue",
	          id
	        });
	      }
	    }
	    row += group.count;
	  }
	  return {
	    total,
	    length: row,
	    first: start,
	    items
	  };
	})({
	  // A worker store keeps the windows just scrolled past subscribed for some seconds.
	  ...latest(50),
	  keySelector: (_, view, first, count) => JSON.stringify([view, first, count])
	});
	const listIds = distExports.createCachedSelector(groupsParam, viewParam, (groups, view) => {
	  const ids = [];
	  for (const group of groups) {
	    if (ids.length >= MAX_IDS) break;
	    // Boards have no collapsed groups.
	    if (view.layout === "list" && isCollapsed(view, group)) continue;
	    const issues = sorted(group.issues, view.orderBy).slice(0, MAX_IDS - ids.length);
	    ids.push(...issues.map(issue => issue.id));
	  }
	  return ids;
	})({
	  ...latest(10),
	  keySelector: (_, view) => JSON.stringify(view)
	});
	const boardColumns = distExports.createCachedSelector(groupsParam, viewParam, firstParam, (groups, {
	  groupBy,
	  orderBy
	}, perColumn) => {
	  const columns = groupBy === "status" ? STATUSES.map((name, status) => groups.find(group => group.key === String(status)) ?? {
	    key: String(status),
	    name,
	    count: 0,
	    issues: []
	  }) : groups;
	  return columns.map(({
	    key,
	    name,
	    count,
	    issues
	  }) => ({
	    key,
	    name,
	    count,
	    ids: sorted(issues, orderBy).slice(0, perColumn).map(issue => issue.id)
	  }));
	})({
	  ...latest(10),
	  keySelector: (_, view, perColumn) => JSON.stringify([view, perColumn])
	});

	// Issues

	const rowOf = distExports.createCachedSelector(issue => issue, (_, teams) => teams, (_, __, children) => children, (_, __, ___, blocker) => blocker, (issue, teams, children, blocker) => {
	  const {
	    done,
	    total
	  } = progressOf(children);
	  return {
	    ...refOf(issue, teams),
	    priority: issue.priority,
	    points: issue.points,
	    assignee: issue.assignee,
	    project: issue.project,
	    labels: issue.labels,
	    dueDate: issue.dueDate,
	    createdAt: issue.createdAt,
	    updatedAt: issue.updatedAt,
	    subIssues: total ? {
	      done,
	      total
	    } : null,
	    blocked: !!blocker && isOpen(blocker)
	  };
	})({
	  ...latest(2_000),
	  keySelector: issue => issue.id
	});
	const idParam = (_, id) => id;
	const issueDetail = distExports.createCachedSelector((state, id) => issuesOf(state)[id], (state, id) => find(issuesOf(state), issuesOf(state)[id]?.parent), (state, id) => find(issuesOf(state), issuesOf(state)[id]?.blockedBy), (state, id) => byBlocker(state)[id], (state, id) => byParent(state)[id], teamsOf, (issue, parent, blocker, blocks = [], children = [], teams) => issue ? {
	  ...issue,
	  key: keyOf(issue, teams),
	  parentRef: parent ? refOf(parent, teams) : null,
	  blockedByRef: blocker ? refOf(blocker, teams) : null,
	  blocks: blocks.map(other => refOf(other, teams)),
	  children: children.map(child => refOf(child, teams))
	} : null)({
	  ...latest(10),
	  keySelector: idParam
	});
	const timeline = distExports.createCachedSelector((state, id) => tables(state).commentsByIssue[id], (state, id) => tables(state).activityByIssue[id], (comments = [], activity = []) => {
	  const time = entry => entry.kind === "comment" ? entry.createdAt : entry.at;
	  return [...activity.map(entry => ({
	    kind: "activity",
	    ...entry
	  })), ...comments.map(entry => ({
	    kind: "comment",
	    ...entry
	  }))].sort((a, b) => time(a) - time(b));
	})({
	  ...latest(10),
	  keySelector: idParam
	});
	const search = distExports.createCachedSelector(allIssues, teamsOf, (_, query) => query.trim().toLowerCase(), (_, __, limit) => limit, (issues, teams, query, limit) => {
	  if (!query) return [];
	  const rank = issue => {
	    if (keyOf(issue, teams).toLowerCase() === query) return 0;
	    return (isOpen(issue) ? 1 : 3) + Number(!issue.title.toLowerCase().startsWith(query));
	  };
	  return issues.filter(matcher(query, {}, teams)).map(issue => ({
	    issue,
	    rank: rank(issue)
	  })).sort((a, b) => a.rank - b.rank || b.issue.updatedAt - a.issue.updatedAt || a.issue.id - b.issue.id).slice(0, limit).map(({
	    issue
	  }) => refOf(issue, teams));
	})({
	  ...latest(10),
	  keySelector: (_, query, limit) => `${limit} ${query}`
	});

	// Workspace

	const status = createStableSelector(state => tables(state).phase, state => tables(state).size, allIssues, state => tables(state).commentCount, (phase, size, issues, comments) => ({
	  phase,
	  size,
	  issues: issues.length,
	  comments
	}));
	const directory = createSelector(state => tables(state).people, teamsOf, projectsOf, state => tables(state).labels, (people, teams, projects, labels) => ({
	  people: Object.values(people),
	  teams: Object.values(teams),
	  projects: Object.values(projects),
	  labels: Object.values(labels)
	}));
	const openByTeam = createStableSelector(teamsOf, byTeam, (teams, index) => {
	  const open = {};
	  for (const {
	    id
	  } of Object.values(teams)) open[id] = countOpen(index[id]);
	  return open;
	});
	const favorites = createStableSelector(state => tables(state).favorites, state => tables(state).savedViews, teamsOf, projectsOf, issuesOf, (favorites, views, teams, projects, issues) => favorites.flatMap(favorite => {
	  const {
	    kind,
	    id
	  } = favorite;
	  const issue = kind === "issue" ? issues[Number(id)] : undefined;
	  const names = {
	    team: () => teams[Number(id)]?.name,
	    project: () => projects[Number(id)]?.name,
	    view: () => views.find(view => view.id === id)?.name,
	    issue: () => issue && `${keyOf(issue, teams)} ${issue.title}`
	  };
	  const name = names[kind]();
	  // Hidden while its record is gone, since a deleted issue can come back with undo.
	  return name === undefined ? [] : [{
	    ...favorite,
	    name
	  }];
	}));
	const sidebar = createStableSelector(openByTeam, state => tables(state).notifications, state => byAssignee(state)[ME], state => tables(state).savedViews, favorites, state => tables(state).undo, (open, notifications, mine, savedViews, favorites, undo) => ({
	  open,
	  unread: notifications.filter(notification => !notification.read).length,
	  assigned: countOpen(mine),
	  savedViews,
	  favorites,
	  undo: undo[undo.length - 1]?.label ?? null
	}));
	const summarizeProject = (project, issues) => ({
	  ...project,
	  progress: progressOf(issues)
	});
	const projects = distExports.createCachedSelector(projectsOf, byProject, (_, team) => team, (projects, index, team) => Object.values(projects).filter(project => team === null || project.team === team).map(project => summarizeProject(project, index[project.id])))({
	  ...latest(10),
	  keySelector: (_, team) => team
	});
	const project = distExports.createCachedSelector((state, id) => projectsOf(state)[id], (state, id) => byProject(state)[id], (project, issues) => project ? summarizeProject(project, issues) : null)({
	  ...latest(10),
	  keySelector: idParam
	});
	const summarizeCycle = (cycle, issues) => ({
	  ...cycle,
	  state: cycle.end <= NOW ? "past" : cycle.start <= NOW ? "current" : "upcoming",
	  progress: progressOf(issues, points)
	});
	const cycles = distExports.createCachedSelector(cyclesOf, byCycle, (_, team) => team, (cycles, index, team) => Object.values(cycles).filter(cycle => cycle.team === team).sort((a, b) => a.start - b.start || a.id - b.id).map(cycle => summarizeCycle(cycle, index[cycle.id])))({
	  ...latest(10),
	  keySelector: idParam
	});
	function burnup(cycle, issues) {
	  const days = [];
	  const end = Math.min(cycle.end, NOW);
	  for (let at = cycle.start; at < end; at += DAY) {
	    // The clock runs on past NOW, so today counts every change made in the demo.
	    const until = at + DAY >= NOW ? Infinity : at + DAY;
	    const day = {
	      at,
	      scope: 0,
	      done: 0
	    };
	    for (const issue of issues) {
	      if (issue.status > DONE || issue.createdAt > until) continue;
	      day.scope += issue.points;
	      if (issue.status === DONE && (issue.completedAt ?? issue.updatedAt) <= until) {
	        day.done += issue.points;
	      }
	    }
	    days.push(day);
	  }
	  return days;
	}
	const cycle = distExports.createCachedSelector((state, id) => cyclesOf(state)[id], (state, id) => byCycle(state)[id], (cycle, issues = []) => cycle ? {
	  ...summarizeCycle(cycle, issues),
	  burnup: burnup(cycle, issues)
	} : null)({
	  ...latest(10),
	  keySelector: idParam
	});
	const inbox = createStableSelector(state => tables(state).notifications, issuesOf, teamsOf, (notifications, issues, teams) => notifications.map(notification => {
	  const issue = issues[notification.issue];
	  return {
	    ...notification,
	    ref: issue ? refOf(issue, teams) : null
	  };
	}));
	function median(values) {
	  if (!values.length) return 0;
	  values.sort((a, b) => a - b);
	  const middle = values.length >> 1;
	  return values.length % 2 ? values[middle] : (values[middle - 1] + values[middle]) / 2;
	}
	const insights = distExports.createCachedSelector((state, team) => team === null ? allIssues(state) : byTeam(state)[team], state => tables(state).people, (issues = [], people) => {
	  const start = NOW - WEEKS * WEEK;
	  const weekly = Array.from({
	    length: WEEKS
	  }, (_, week) => ({
	    at: start + week * WEEK,
	    created: 0,
	    completed: 0
	  }));
	  // The clock runs on past NOW, and changes made in the demo belong to the last week.
	  const weekOf = at => weekly[Math.min(WEEKS - 1, Math.floor((at - start) / WEEK))];
	  const statuses = STATUSES.map(() => 0);
	  const priorities = PRIORITIES.map(() => 0);
	  const assignees = new Map();
	  const days = [];
	  for (const issue of issues) {
	    const {
	      assignee,
	      createdAt,
	      completedAt
	    } = issue;
	    statuses[issue.status]++;
	    priorities[issue.priority]++;
	    if (isOpen(issue) && assignee !== null) {
	      assignees.set(assignee, (assignees.get(assignee) ?? 0) + 1);
	    }
	    const created = weekOf(createdAt);
	    if (created) created.created++;
	    const completed = issue.status === DONE && completedAt !== null ? weekOf(completedAt) : undefined;
	    if (completed) {
	      completed.completed++;
	      days.push((completedAt - createdAt) / DAY);
	    }
	  }
	  return {
	    open: statuses.slice(0, DONE).reduce((sum, n) => sum + n, 0),
	    weekly,
	    byStatus: STATUSES.map((name, id) => ({
	      key: String(id),
	      name,
	      count: statuses[id]
	    })),
	    byPriority: [1, 2, 3, 4, 0].map(id => ({
	      key: String(id),
	      name: PRIORITIES[id],
	      count: priorities[id]
	    })),
	    byAssignee: [...assignees].sort(([a, m], [b, n]) => n - m || a - b).slice(0, 10).map(([id, count]) => ({
	      key: String(id),
	      name: people[id]?.name ?? "Unknown",
	      count
	    })),
	    cycleDays: Math.round(median(days) * 10) / 10
	  };
	})({
	  ...latest(10),
	  keySelector: (_, team) => team
	});
	const functions = {
	  status,
	  revision: state => tables(state).revision,
	  directory,
	  sidebar,
	  issueList: (state, view, first, count) => listWindow(issueGroups(state, view), view, first, count),
	  issueIds: (state, view) => listIds(issueGroups(state, view), view),
	  board: (state, view, perColumn) => boardColumns(issueGroups(state, view), view, perColumn),
	  issueRow: (state, id) => {
	    const issues = issuesOf(state);
	    const issue = issues[id];
	    return issue ? rowOf(issue, teamsOf(state), byParent(state)[id], find(issues, issue.blockedBy)) : null;
	  },
	  issueDetail,
	  timeline,
	  search,
	  projects,
	  project,
	  cycles,
	  cycle,
	  inbox,
	  insights
	};
	const selectors = Object.fromEntries(Object.entries(functions).map(([name, fn]) => [name, createWorkerSelector(name, fn)]));

	// The store, selectors, and thunks, set up the same way on either thread.
	const REPORT_MS = 250;
	const LOADING_VISIBLE_MS = 50;

	/** Adds up every run, and passes the totals on a few times a second. */
	function createReport(send) {
	  let timings = null;
	  return (kind, name, ms) => {
	    if (!timings) {
	      timings = {
	        reducerMs: 0,
	        selectorMs: 0,
	        selectorRuns: 0,
	        slowest: {
	          name,
	          ms
	        }
	      };
	      setTimeout(() => {
	        send(timings);
	        timings = null;
	      }, REPORT_MS);
	    }
	    if (kind === "reducer") {
	      timings.reducerMs += ms;
	    } else {
	      timings.selectorMs += ms;
	      timings.selectorRuns++;
	    }
	    if (ms > timings.slowest.ms) timings.slowest = {
	      name,
	      ms
	    };
	  };
	}
	function createStore(report) {
	  return configureStore({
	    reducer: {
	      workspace(state, action) {
	        const start = performance.now();
	        const next = workspace(state, action);
	        report("reducer", action.type, performance.now() - start);
	        return next;
	      }
	    },
	    // The checks walk the whole state after every action, and the devtools keep old states.
	    middleware: defaults => defaults({
	      immutableCheck: false,
	      serializableCheck: false
	    }),
	    devTools: false,
	    enhancers: [autoBatchEnhancer({
	      type: "tick"
	    })]
	  });
	}
	function instrumentedSelectors(report) {
	  return Object.fromEntries(Object.entries(selectors).map(([name, {
	    fn
	  }]) => [name, {
	    name,
	    fn(state, ...params) {
	      const start = performance.now();
	      const value = fn(state, ...params);
	      report("selector", name, performance.now() - start);
	      return value;
	    }
	  }]));
	}

	/** The most results any selector caches. */
	const CACHE_SIZE = 50;

	/**
	 * The selectors are created once and memoize the states they saw. Filling their caches
	 * with results from an empty state lets go of every issue of a replaced store.
	 */
	function releaseSelectors(empty) {
	  const {
	    issueList,
	    issueIds,
	    board,
	    search,
	    ...byId
	  } = selectors;
	  for (let id = -1; id >= -CACHE_SIZE; id--) {
	    const view = viewOf({
	      type: "team",
	      id
	    });
	    issueList.fn(empty, view, 0, 1);
	    issueIds.fn(empty, view);
	    board.fn(empty, view, 1);
	    search.fn(empty, String(id), 1);
	    // The rest take an id or nothing.
	    Object.values(byId).forEach(({
	      fn
	    }) => fn(empty, id));
	  }
	}

	/** What a selector is called in one worker, so no value from an earlier store is ever reused. */
	const nameIn = (store, name) => `${name}@${store}`;

	/** Actions and revision are what the previous store had seen. */
	const loadWorkspace = (size, actions = [], revision = 0) => async (dispatch, getState) => {
	  dispatch(loading({
	    size
	  }));
	  // Creating the seed blocks this thread, so the loading state has to paint first.
	  await new Promise(resolve => setTimeout(resolve, LOADING_VISIBLE_MS));
	  // The page has already moved on to another store, and emptied this one.
	  if (getState().workspace.size !== size) return;
	  // Batched, so nothing ever shows the workspace without the replayed changes.
	  dispatch({
	    ...loaded(createSeed(size)),
	    meta: {
	      [SHOULD_AUTOBATCH]: true
	    }
	  });
	  dispatch(replayed({
	    actions,
	    revision
	  }));
	};
	const thunks = {
	  loadWorkspace: createWorkerThunk("loadWorkspace", loadWorkspace)
	};

	exports.DONE = DONE;
	exports.ME = ME;
	exports.NOW = NOW;
	exports.PRIORITIES = PRIORITIES;
	exports.React = React;
	exports.SIZES = SIZES;
	exports.STATUSES = STATUSES;
	exports.commentAdded = commentAdded;
	exports.createReport = createReport;
	exports.createStore = createStore;
	exports.dequal = dequal;
	exports.favoriteToggled = favoriteToggled;
	exports.initializeWorkerStore = initializeWorkerStore;
	exports.instrumentedSelectors = instrumentedSelectors;
	exports.issueCreated = issueCreated;
	exports.issuesChanged = issuesChanged;
	exports.issuesDeleted = issuesDeleted;
	exports.loading = loading;
	exports.nameIn = nameIn;
	exports.notificationsRead = notificationsRead;
	exports.now = now;
	exports.projectCreated = projectCreated;
	exports.releaseSelectors = releaseSelectors;
	exports.synced = synced;
	exports.thunks = thunks;
	exports.undone = undone;
	exports.viewDeleted = viewDeleted;
	exports.viewOf = viewOf;
	exports.viewSaved = viewSaved;

}));
//# sourceMappingURL=store-df1e3dc0.js.map

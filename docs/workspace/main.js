/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['module', 'require', './store-df1e3dc0'], (function (module, require, store) { 'use strict';

  var reactDomExports = {};
  var reactDom = {
    get exports(){ return reactDomExports; },
    set exports(v){ reactDomExports = v; },
  };

  var reactDom_production_min = {};

  var schedulerExports = {};
  var scheduler = {
    get exports(){ return schedulerExports; },
    set exports(v){ schedulerExports = v; },
  };

  var scheduler_production_min = {};

  /**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */

  var hasRequiredScheduler_production_min;

  function requireScheduler_production_min () {
  	if (hasRequiredScheduler_production_min) return scheduler_production_min;
  	hasRequiredScheduler_production_min = 1;
  	(function (exports) {
  function f(a,b){var c=a.length;a.push(b);a:for(;0<c;){var d=c-1>>>1,e=a[d];if(0<g(e,b))a[d]=b,a[c]=e,c=d;else break a}}function h(a){return 0===a.length?null:a[0]}function k(a){if(0===a.length)return null;var b=a[0],c=a.pop();if(c!==b){a[0]=c;a:for(var d=0,e=a.length,w=e>>>1;d<w;){var m=2*(d+1)-1,C=a[m],n=m+1,x=a[n];if(0>g(C,c))n<e&&0>g(x,C)?(a[d]=x,a[n]=c,d=n):(a[d]=C,a[m]=c,d=m);else if(n<e&&0>g(x,c))a[d]=x,a[n]=c,d=n;else break a}}return b}
  		function g(a,b){var c=a.sortIndex-b.sortIndex;return 0!==c?c:a.id-b.id}if("object"===typeof performance&&"function"===typeof performance.now){var l=performance;exports.unstable_now=function(){return l.now()};}else {var p=Date,q=p.now();exports.unstable_now=function(){return p.now()-q};}var r=[],t=[],u=1,v=null,y=3,z=!1,A=!1,B=!1,D="function"===typeof setTimeout?setTimeout:null,E="function"===typeof clearTimeout?clearTimeout:null,F="undefined"!==typeof setImmediate?setImmediate:null;
  		"undefined"!==typeof navigator&&void 0!==navigator.scheduling&&void 0!==navigator.scheduling.isInputPending&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function G(a){for(var b=h(t);null!==b;){if(null===b.callback)k(t);else if(b.startTime<=a)k(t),b.sortIndex=b.expirationTime,f(r,b);else break;b=h(t);}}function H(a){B=!1;G(a);if(!A)if(null!==h(r))A=!0,I(J);else {var b=h(t);null!==b&&K(H,b.startTime-a);}}
  		function J(a,b){A=!1;B&&(B=!1,E(L),L=-1);z=!0;var c=y;try{G(b);for(v=h(r);null!==v&&(!(v.expirationTime>b)||a&&!M());){var d=v.callback;if("function"===typeof d){v.callback=null;y=v.priorityLevel;var e=d(v.expirationTime<=b);b=exports.unstable_now();"function"===typeof e?v.callback=e:v===h(r)&&k(r);G(b);}else k(r);v=h(r);}if(null!==v)var w=!0;else {var m=h(t);null!==m&&K(H,m.startTime-b);w=!1;}return w}finally{v=null,y=c,z=!1;}}var N=!1,O=null,L=-1,P=5,Q=-1;
  		function M(){return exports.unstable_now()-Q<P?!1:!0}function R(){if(null!==O){var a=exports.unstable_now();Q=a;var b=!0;try{b=O(!0,a);}finally{b?S():(N=!1,O=null);}}else N=!1;}var S;if("function"===typeof F)S=function(){F(R);};else if("undefined"!==typeof MessageChannel){var T=new MessageChannel,U=T.port2;T.port1.onmessage=R;S=function(){U.postMessage(null);};}else S=function(){D(R,0);};function I(a){O=a;N||(N=!0,S());}function K(a,b){L=D(function(){a(exports.unstable_now());},b);}
  		exports.unstable_IdlePriority=5;exports.unstable_ImmediatePriority=1;exports.unstable_LowPriority=4;exports.unstable_NormalPriority=3;exports.unstable_Profiling=null;exports.unstable_UserBlockingPriority=2;exports.unstable_cancelCallback=function(a){a.callback=null;};exports.unstable_continueExecution=function(){A||z||(A=!0,I(J));};
  		exports.unstable_forceFrameRate=function(a){0>a||125<a?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<a?Math.floor(1E3/a):5;};exports.unstable_getCurrentPriorityLevel=function(){return y};exports.unstable_getFirstCallbackNode=function(){return h(r)};exports.unstable_next=function(a){switch(y){case 1:case 2:case 3:var b=3;break;default:b=y;}var c=y;y=b;try{return a()}finally{y=c;}};exports.unstable_pauseExecution=function(){};
  		exports.unstable_requestPaint=function(){};exports.unstable_runWithPriority=function(a,b){switch(a){case 1:case 2:case 3:case 4:case 5:break;default:a=3;}var c=y;y=a;try{return b()}finally{y=c;}};
  		exports.unstable_scheduleCallback=function(a,b,c){var d=exports.unstable_now();"object"===typeof c&&null!==c?(c=c.delay,c="number"===typeof c&&0<c?d+c:d):c=d;switch(a){case 1:var e=-1;break;case 2:e=250;break;case 5:e=1073741823;break;case 4:e=1E4;break;default:e=5E3;}e=c+e;a={id:u++,callback:b,priorityLevel:a,startTime:c,expirationTime:e,sortIndex:-1};c>d?(a.sortIndex=c,f(t,a),null===h(r)&&a===h(t)&&(B?(E(L),L=-1):B=!0,K(H,c-d))):(a.sortIndex=e,f(r,a),A||z||(A=!0,I(J)));return a};
  		exports.unstable_shouldYield=M;exports.unstable_wrapCallback=function(a){var b=y;return function(){var c=y;y=b;try{return a.apply(this,arguments)}finally{y=c;}}};
  } (scheduler_production_min));
  	return scheduler_production_min;
  }

  var hasRequiredScheduler;

  function requireScheduler () {
  	if (hasRequiredScheduler) return schedulerExports;
  	hasRequiredScheduler = 1;
  	(function (module) {

  		{
  		  module.exports = requireScheduler_production_min();
  		}
  } (scheduler));
  	return schedulerExports;
  }

  /**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */

  var hasRequiredReactDom_production_min;

  function requireReactDom_production_min () {
  	if (hasRequiredReactDom_production_min) return reactDom_production_min;
  	hasRequiredReactDom_production_min = 1;
  var aa=store.reactExports,ca=requireScheduler();function p(a){for(var b="https://reactjs.org/docs/error-decoder.html?invariant="+a,c=1;c<arguments.length;c++)b+="&args[]="+encodeURIComponent(arguments[c]);return "Minified React error #"+a+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var da=new Set,ea={};function fa(a,b){ha(a,b);ha(a+"Capture",b);}
  	function ha(a,b){ea[a]=b;for(a=0;a<b.length;a++)da.add(b[a]);}
  	var ia=!("undefined"===typeof window||"undefined"===typeof window.document||"undefined"===typeof window.document.createElement),ja=Object.prototype.hasOwnProperty,ka=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,la=
  	{},ma={};function oa(a){if(ja.call(ma,a))return !0;if(ja.call(la,a))return !1;if(ka.test(a))return ma[a]=!0;la[a]=!0;return !1}function pa(a,b,c,d){if(null!==c&&0===c.type)return !1;switch(typeof b){case "function":case "symbol":return !0;case "boolean":if(d)return !1;if(null!==c)return !c.acceptsBooleans;a=a.toLowerCase().slice(0,5);return "data-"!==a&&"aria-"!==a;default:return !1}}
  	function qa(a,b,c,d){if(null===b||"undefined"===typeof b||pa(a,b,c,d))return !0;if(d)return !1;if(null!==c)switch(c.type){case 3:return !b;case 4:return !1===b;case 5:return isNaN(b);case 6:return isNaN(b)||1>b}return !1}function v(a,b,c,d,e,f,g){this.acceptsBooleans=2===b||3===b||4===b;this.attributeName=d;this.attributeNamespace=e;this.mustUseProperty=c;this.propertyName=a;this.type=b;this.sanitizeURL=f;this.removeEmptyString=g;}var z={};
  	"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a){z[a]=new v(a,0,!1,a,null,!1,!1);});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(a){var b=a[0];z[b]=new v(b,1,!1,a[1],null,!1,!1);});["contentEditable","draggable","spellCheck","value"].forEach(function(a){z[a]=new v(a,2,!1,a.toLowerCase(),null,!1,!1);});
  	["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(a){z[a]=new v(a,2,!1,a,null,!1,!1);});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a){z[a]=new v(a,3,!1,a.toLowerCase(),null,!1,!1);});
  	["checked","multiple","muted","selected"].forEach(function(a){z[a]=new v(a,3,!0,a,null,!1,!1);});["capture","download"].forEach(function(a){z[a]=new v(a,4,!1,a,null,!1,!1);});["cols","rows","size","span"].forEach(function(a){z[a]=new v(a,6,!1,a,null,!1,!1);});["rowSpan","start"].forEach(function(a){z[a]=new v(a,5,!1,a.toLowerCase(),null,!1,!1);});var ra=/[\-:]([a-z])/g;function sa(a){return a[1].toUpperCase()}
  	"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a){var b=a.replace(ra,
  	sa);z[b]=new v(b,1,!1,a,null,!1,!1);});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a){var b=a.replace(ra,sa);z[b]=new v(b,1,!1,a,"http://www.w3.org/1999/xlink",!1,!1);});["xml:base","xml:lang","xml:space"].forEach(function(a){var b=a.replace(ra,sa);z[b]=new v(b,1,!1,a,"http://www.w3.org/XML/1998/namespace",!1,!1);});["tabIndex","crossOrigin"].forEach(function(a){z[a]=new v(a,1,!1,a.toLowerCase(),null,!1,!1);});
  	z.xlinkHref=new v("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(a){z[a]=new v(a,1,!1,a.toLowerCase(),null,!0,!0);});
  	function ta(a,b,c,d){var e=z.hasOwnProperty(b)?z[b]:null;if(null!==e?0!==e.type:d||!(2<b.length)||"o"!==b[0]&&"O"!==b[0]||"n"!==b[1]&&"N"!==b[1])qa(b,c,e,d)&&(c=null),d||null===e?oa(b)&&(null===c?a.removeAttribute(b):a.setAttribute(b,""+c)):e.mustUseProperty?a[e.propertyName]=null===c?3===e.type?!1:"":c:(b=e.attributeName,d=e.attributeNamespace,null===c?a.removeAttribute(b):(e=e.type,c=3===e||4===e&&!0===c?"":""+c,d?a.setAttributeNS(d,b,c):a.setAttribute(b,c)));}
  	var ua=aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,va=Symbol.for("react.element"),wa=Symbol.for("react.portal"),ya=Symbol.for("react.fragment"),za=Symbol.for("react.strict_mode"),Aa=Symbol.for("react.profiler"),Ba=Symbol.for("react.provider"),Ca=Symbol.for("react.context"),Da=Symbol.for("react.forward_ref"),Ea=Symbol.for("react.suspense"),Fa=Symbol.for("react.suspense_list"),Ga=Symbol.for("react.memo"),Ha=Symbol.for("react.lazy");	var Ia=Symbol.for("react.offscreen");var Ja=Symbol.iterator;function Ka(a){if(null===a||"object"!==typeof a)return null;a=Ja&&a[Ja]||a["@@iterator"];return "function"===typeof a?a:null}var A=Object.assign,La;function Ma(a){if(void 0===La)try{throw Error();}catch(c){var b=c.stack.trim().match(/\n( *(at )?)/);La=b&&b[1]||"";}return "\n"+La+a}var Na=!1;
  	function Oa(a,b){if(!a||Na)return "";Na=!0;var c=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(b)if(b=function(){throw Error();},Object.defineProperty(b.prototype,"props",{set:function(){throw Error();}}),"object"===typeof Reflect&&Reflect.construct){try{Reflect.construct(b,[]);}catch(l){var d=l;}Reflect.construct(a,[],b);}else {try{b.call();}catch(l){d=l;}a.call(b.prototype);}else {try{throw Error();}catch(l){d=l;}a();}}catch(l){if(l&&d&&"string"===typeof l.stack){for(var e=l.stack.split("\n"),
  	f=d.stack.split("\n"),g=e.length-1,h=f.length-1;1<=g&&0<=h&&e[g]!==f[h];)h--;for(;1<=g&&0<=h;g--,h--)if(e[g]!==f[h]){if(1!==g||1!==h){do if(g--,h--,0>h||e[g]!==f[h]){var k="\n"+e[g].replace(" at new "," at ");a.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",a.displayName));return k}while(1<=g&&0<=h)}break}}}finally{Na=!1,Error.prepareStackTrace=c;}return (a=a?a.displayName||a.name:"")?Ma(a):""}
  	function Pa(a){switch(a.tag){case 5:return Ma(a.type);case 16:return Ma("Lazy");case 13:return Ma("Suspense");case 19:return Ma("SuspenseList");case 0:case 2:case 15:return a=Oa(a.type,!1),a;case 11:return a=Oa(a.type.render,!1),a;case 1:return a=Oa(a.type,!0),a;default:return ""}}
  	function Qa(a){if(null==a)return null;if("function"===typeof a)return a.displayName||a.name||null;if("string"===typeof a)return a;switch(a){case ya:return "Fragment";case wa:return "Portal";case Aa:return "Profiler";case za:return "StrictMode";case Ea:return "Suspense";case Fa:return "SuspenseList"}if("object"===typeof a)switch(a.$$typeof){case Ca:return (a.displayName||"Context")+".Consumer";case Ba:return (a._context.displayName||"Context")+".Provider";case Da:var b=a.render;a=a.displayName;a||(a=b.displayName||
  	b.name||"",a=""!==a?"ForwardRef("+a+")":"ForwardRef");return a;case Ga:return b=a.displayName||null,null!==b?b:Qa(a.type)||"Memo";case Ha:b=a._payload;a=a._init;try{return Qa(a(b))}catch(c){}}return null}
  	function Ra(a){var b=a.type;switch(a.tag){case 24:return "Cache";case 9:return (b.displayName||"Context")+".Consumer";case 10:return (b._context.displayName||"Context")+".Provider";case 18:return "DehydratedFragment";case 11:return a=b.render,a=a.displayName||a.name||"",b.displayName||(""!==a?"ForwardRef("+a+")":"ForwardRef");case 7:return "Fragment";case 5:return b;case 4:return "Portal";case 3:return "Root";case 6:return "Text";case 16:return Qa(b);case 8:return b===za?"StrictMode":"Mode";case 22:return "Offscreen";
  	case 12:return "Profiler";case 21:return "Scope";case 13:return "Suspense";case 19:return "SuspenseList";case 25:return "TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if("function"===typeof b)return b.displayName||b.name||null;if("string"===typeof b)return b}return null}function Sa(a){switch(typeof a){case "boolean":case "number":case "string":case "undefined":return a;case "object":return a;default:return ""}}
  	function Ta(a){var b=a.type;return (a=a.nodeName)&&"input"===a.toLowerCase()&&("checkbox"===b||"radio"===b)}
  	function Ua(a){var b=Ta(a)?"checked":"value",c=Object.getOwnPropertyDescriptor(a.constructor.prototype,b),d=""+a[b];if(!a.hasOwnProperty(b)&&"undefined"!==typeof c&&"function"===typeof c.get&&"function"===typeof c.set){var e=c.get,f=c.set;Object.defineProperty(a,b,{configurable:!0,get:function(){return e.call(this)},set:function(a){d=""+a;f.call(this,a);}});Object.defineProperty(a,b,{enumerable:c.enumerable});return {getValue:function(){return d},setValue:function(a){d=""+a;},stopTracking:function(){a._valueTracker=
  	null;delete a[b];}}}}function Va(a){a._valueTracker||(a._valueTracker=Ua(a));}function Wa(a){if(!a)return !1;var b=a._valueTracker;if(!b)return !0;var c=b.getValue();var d="";a&&(d=Ta(a)?a.checked?"true":"false":a.value);a=d;return a!==c?(b.setValue(a),!0):!1}function Xa(a){a=a||("undefined"!==typeof document?document:void 0);if("undefined"===typeof a)return null;try{return a.activeElement||a.body}catch(b){return a.body}}
  	function Ya(a,b){var c=b.checked;return A({},b,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:null!=c?c:a._wrapperState.initialChecked})}function Za(a,b){var c=null==b.defaultValue?"":b.defaultValue,d=null!=b.checked?b.checked:b.defaultChecked;c=Sa(null!=b.value?b.value:c);a._wrapperState={initialChecked:d,initialValue:c,controlled:"checkbox"===b.type||"radio"===b.type?null!=b.checked:null!=b.value};}function ab(a,b){b=b.checked;null!=b&&ta(a,"checked",b,!1);}
  	function bb(a,b){ab(a,b);var c=Sa(b.value),d=b.type;if(null!=c)if("number"===d){if(0===c&&""===a.value||a.value!=c)a.value=""+c;}else a.value!==""+c&&(a.value=""+c);else if("submit"===d||"reset"===d){a.removeAttribute("value");return}b.hasOwnProperty("value")?cb(a,b.type,c):b.hasOwnProperty("defaultValue")&&cb(a,b.type,Sa(b.defaultValue));null==b.checked&&null!=b.defaultChecked&&(a.defaultChecked=!!b.defaultChecked);}
  	function db(a,b,c){if(b.hasOwnProperty("value")||b.hasOwnProperty("defaultValue")){var d=b.type;if(!("submit"!==d&&"reset"!==d||void 0!==b.value&&null!==b.value))return;b=""+a._wrapperState.initialValue;c||b===a.value||(a.value=b);a.defaultValue=b;}c=a.name;""!==c&&(a.name="");a.defaultChecked=!!a._wrapperState.initialChecked;""!==c&&(a.name=c);}
  	function cb(a,b,c){if("number"!==b||Xa(a.ownerDocument)!==a)null==c?a.defaultValue=""+a._wrapperState.initialValue:a.defaultValue!==""+c&&(a.defaultValue=""+c);}var eb=Array.isArray;
  	function fb(a,b,c,d){a=a.options;if(b){b={};for(var e=0;e<c.length;e++)b["$"+c[e]]=!0;for(c=0;c<a.length;c++)e=b.hasOwnProperty("$"+a[c].value),a[c].selected!==e&&(a[c].selected=e),e&&d&&(a[c].defaultSelected=!0);}else {c=""+Sa(c);b=null;for(e=0;e<a.length;e++){if(a[e].value===c){a[e].selected=!0;d&&(a[e].defaultSelected=!0);return}null!==b||a[e].disabled||(b=a[e]);}null!==b&&(b.selected=!0);}}
  	function gb(a,b){if(null!=b.dangerouslySetInnerHTML)throw Error(p(91));return A({},b,{value:void 0,defaultValue:void 0,children:""+a._wrapperState.initialValue})}function hb(a,b){var c=b.value;if(null==c){c=b.children;b=b.defaultValue;if(null!=c){if(null!=b)throw Error(p(92));if(eb(c)){if(1<c.length)throw Error(p(93));c=c[0];}b=c;}null==b&&(b="");c=b;}a._wrapperState={initialValue:Sa(c)};}
  	function ib(a,b){var c=Sa(b.value),d=Sa(b.defaultValue);null!=c&&(c=""+c,c!==a.value&&(a.value=c),null==b.defaultValue&&a.defaultValue!==c&&(a.defaultValue=c));null!=d&&(a.defaultValue=""+d);}function jb(a){var b=a.textContent;b===a._wrapperState.initialValue&&""!==b&&null!==b&&(a.value=b);}function kb(a){switch(a){case "svg":return "http://www.w3.org/2000/svg";case "math":return "http://www.w3.org/1998/Math/MathML";default:return "http://www.w3.org/1999/xhtml"}}
  	function lb(a,b){return null==a||"http://www.w3.org/1999/xhtml"===a?kb(b):"http://www.w3.org/2000/svg"===a&&"foreignObject"===b?"http://www.w3.org/1999/xhtml":a}
  	var mb,nb=function(a){return "undefined"!==typeof MSApp&&MSApp.execUnsafeLocalFunction?function(b,c,d,e){MSApp.execUnsafeLocalFunction(function(){return a(b,c,d,e)});}:a}(function(a,b){if("http://www.w3.org/2000/svg"!==a.namespaceURI||"innerHTML"in a)a.innerHTML=b;else {mb=mb||document.createElement("div");mb.innerHTML="<svg>"+b.valueOf().toString()+"</svg>";for(b=mb.firstChild;a.firstChild;)a.removeChild(a.firstChild);for(;b.firstChild;)a.appendChild(b.firstChild);}});
  	function ob(a,b){if(b){var c=a.firstChild;if(c&&c===a.lastChild&&3===c.nodeType){c.nodeValue=b;return}}a.textContent=b;}
  	var pb={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,
  	zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},qb=["Webkit","ms","Moz","O"];Object.keys(pb).forEach(function(a){qb.forEach(function(b){b=b+a.charAt(0).toUpperCase()+a.substring(1);pb[b]=pb[a];});});function rb(a,b,c){return null==b||"boolean"===typeof b||""===b?"":c||"number"!==typeof b||0===b||pb.hasOwnProperty(a)&&pb[a]?(""+b).trim():b+"px"}
  	function sb(a,b){a=a.style;for(var c in b)if(b.hasOwnProperty(c)){var d=0===c.indexOf("--"),e=rb(c,b[c],d);"float"===c&&(c="cssFloat");d?a.setProperty(c,e):a[c]=e;}}var tb=A({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});
  	function ub(a,b){if(b){if(tb[a]&&(null!=b.children||null!=b.dangerouslySetInnerHTML))throw Error(p(137,a));if(null!=b.dangerouslySetInnerHTML){if(null!=b.children)throw Error(p(60));if("object"!==typeof b.dangerouslySetInnerHTML||!("__html"in b.dangerouslySetInnerHTML))throw Error(p(61));}if(null!=b.style&&"object"!==typeof b.style)throw Error(p(62));}}
  	function vb(a,b){if(-1===a.indexOf("-"))return "string"===typeof b.is;switch(a){case "annotation-xml":case "color-profile":case "font-face":case "font-face-src":case "font-face-uri":case "font-face-format":case "font-face-name":case "missing-glyph":return !1;default:return !0}}var wb=null;function xb(a){a=a.target||a.srcElement||window;a.correspondingUseElement&&(a=a.correspondingUseElement);return 3===a.nodeType?a.parentNode:a}var yb=null,zb=null,Ab=null;
  	function Bb(a){if(a=Cb(a)){if("function"!==typeof yb)throw Error(p(280));var b=a.stateNode;b&&(b=Db(b),yb(a.stateNode,a.type,b));}}function Eb(a){zb?Ab?Ab.push(a):Ab=[a]:zb=a;}function Fb(){if(zb){var a=zb,b=Ab;Ab=zb=null;Bb(a);if(b)for(a=0;a<b.length;a++)Bb(b[a]);}}function Gb(a,b){return a(b)}function Hb(){}var Ib=!1;function Jb(a,b,c){if(Ib)return a(b,c);Ib=!0;try{return Gb(a,b,c)}finally{if(Ib=!1,null!==zb||null!==Ab)Hb(),Fb();}}
  	function Kb(a,b){var c=a.stateNode;if(null===c)return null;var d=Db(c);if(null===d)return null;c=d[b];a:switch(b){case "onClick":case "onClickCapture":case "onDoubleClick":case "onDoubleClickCapture":case "onMouseDown":case "onMouseDownCapture":case "onMouseMove":case "onMouseMoveCapture":case "onMouseUp":case "onMouseUpCapture":case "onMouseEnter":(d=!d.disabled)||(a=a.type,d=!("button"===a||"input"===a||"select"===a||"textarea"===a));a=!d;break a;default:a=!1;}if(a)return null;if(c&&"function"!==
  	typeof c)throw Error(p(231,b,typeof c));return c}var Lb=!1;if(ia)try{var Mb={};Object.defineProperty(Mb,"passive",{get:function(){Lb=!0;}});window.addEventListener("test",Mb,Mb);window.removeEventListener("test",Mb,Mb);}catch(a){Lb=!1;}function Nb(a,b,c,d,e,f,g,h,k){var l=Array.prototype.slice.call(arguments,3);try{b.apply(c,l);}catch(m){this.onError(m);}}var Ob=!1,Pb=null,Qb=!1,Rb=null,Sb={onError:function(a){Ob=!0;Pb=a;}};function Tb(a,b,c,d,e,f,g,h,k){Ob=!1;Pb=null;Nb.apply(Sb,arguments);}
  	function Ub(a,b,c,d,e,f,g,h,k){Tb.apply(this,arguments);if(Ob){if(Ob){var l=Pb;Ob=!1;Pb=null;}else throw Error(p(198));Qb||(Qb=!0,Rb=l);}}function Vb(a){var b=a,c=a;if(a.alternate)for(;b.return;)b=b.return;else {a=b;do b=a,0!==(b.flags&4098)&&(c=b.return),a=b.return;while(a)}return 3===b.tag?c:null}function Wb(a){if(13===a.tag){var b=a.memoizedState;null===b&&(a=a.alternate,null!==a&&(b=a.memoizedState));if(null!==b)return b.dehydrated}return null}function Xb(a){if(Vb(a)!==a)throw Error(p(188));}
  	function Yb(a){var b=a.alternate;if(!b){b=Vb(a);if(null===b)throw Error(p(188));return b!==a?null:a}for(var c=a,d=b;;){var e=c.return;if(null===e)break;var f=e.alternate;if(null===f){d=e.return;if(null!==d){c=d;continue}break}if(e.child===f.child){for(f=e.child;f;){if(f===c)return Xb(e),a;if(f===d)return Xb(e),b;f=f.sibling;}throw Error(p(188));}if(c.return!==d.return)c=e,d=f;else {for(var g=!1,h=e.child;h;){if(h===c){g=!0;c=e;d=f;break}if(h===d){g=!0;d=e;c=f;break}h=h.sibling;}if(!g){for(h=f.child;h;){if(h===
  	c){g=!0;c=f;d=e;break}if(h===d){g=!0;d=f;c=e;break}h=h.sibling;}if(!g)throw Error(p(189));}}if(c.alternate!==d)throw Error(p(190));}if(3!==c.tag)throw Error(p(188));return c.stateNode.current===c?a:b}function Zb(a){a=Yb(a);return null!==a?$b(a):null}function $b(a){if(5===a.tag||6===a.tag)return a;for(a=a.child;null!==a;){var b=$b(a);if(null!==b)return b;a=a.sibling;}return null}
  	var ac=ca.unstable_scheduleCallback,bc=ca.unstable_cancelCallback,cc=ca.unstable_shouldYield,dc=ca.unstable_requestPaint,B=ca.unstable_now,ec=ca.unstable_getCurrentPriorityLevel,fc=ca.unstable_ImmediatePriority,gc=ca.unstable_UserBlockingPriority,hc=ca.unstable_NormalPriority,ic=ca.unstable_LowPriority,jc=ca.unstable_IdlePriority,kc=null,lc=null;function mc(a){if(lc&&"function"===typeof lc.onCommitFiberRoot)try{lc.onCommitFiberRoot(kc,a,void 0,128===(a.current.flags&128));}catch(b){}}
  	var oc=Math.clz32?Math.clz32:nc,pc=Math.log,qc=Math.LN2;function nc(a){a>>>=0;return 0===a?32:31-(pc(a)/qc|0)|0}var rc=64,sc=4194304;
  	function tc(a){switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return a&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;
  	default:return a}}function uc(a,b){var c=a.pendingLanes;if(0===c)return 0;var d=0,e=a.suspendedLanes,f=a.pingedLanes,g=c&268435455;if(0!==g){var h=g&~e;0!==h?d=tc(h):(f&=g,0!==f&&(d=tc(f)));}else g=c&~e,0!==g?d=tc(g):0!==f&&(d=tc(f));if(0===d)return 0;if(0!==b&&b!==d&&0===(b&e)&&(e=d&-d,f=b&-b,e>=f||16===e&&0!==(f&4194240)))return b;0!==(d&4)&&(d|=c&16);b=a.entangledLanes;if(0!==b)for(a=a.entanglements,b&=d;0<b;)c=31-oc(b),e=1<<c,d|=a[c],b&=~e;return d}
  	function vc(a,b){switch(a){case 1:case 2:case 4:return b+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return b+5E3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return -1;case 134217728:case 268435456:case 536870912:case 1073741824:return -1;default:return -1}}
  	function wc(a,b){for(var c=a.suspendedLanes,d=a.pingedLanes,e=a.expirationTimes,f=a.pendingLanes;0<f;){var g=31-oc(f),h=1<<g,k=e[g];if(-1===k){if(0===(h&c)||0!==(h&d))e[g]=vc(h,b);}else k<=b&&(a.expiredLanes|=h);f&=~h;}}function xc(a){a=a.pendingLanes&-1073741825;return 0!==a?a:a&1073741824?1073741824:0}function yc(){var a=rc;rc<<=1;0===(rc&4194240)&&(rc=64);return a}function zc(a){for(var b=[],c=0;31>c;c++)b.push(a);return b}
  	function Ac(a,b,c){a.pendingLanes|=b;536870912!==b&&(a.suspendedLanes=0,a.pingedLanes=0);a=a.eventTimes;b=31-oc(b);a[b]=c;}function Bc(a,b){var c=a.pendingLanes&~b;a.pendingLanes=b;a.suspendedLanes=0;a.pingedLanes=0;a.expiredLanes&=b;a.mutableReadLanes&=b;a.entangledLanes&=b;b=a.entanglements;var d=a.eventTimes;for(a=a.expirationTimes;0<c;){var e=31-oc(c),f=1<<e;b[e]=0;d[e]=-1;a[e]=-1;c&=~f;}}
  	function Cc(a,b){var c=a.entangledLanes|=b;for(a=a.entanglements;c;){var d=31-oc(c),e=1<<d;e&b|a[d]&b&&(a[d]|=b);c&=~e;}}var C=0;function Dc(a){a&=-a;return 1<a?4<a?0!==(a&268435455)?16:536870912:4:1}var Ec,Fc,Gc,Hc,Ic,Jc=!1,Kc=[],Lc=null,Mc=null,Nc=null,Oc=new Map,Pc=new Map,Qc=[],Rc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  	function Sc(a,b){switch(a){case "focusin":case "focusout":Lc=null;break;case "dragenter":case "dragleave":Mc=null;break;case "mouseover":case "mouseout":Nc=null;break;case "pointerover":case "pointerout":Oc.delete(b.pointerId);break;case "gotpointercapture":case "lostpointercapture":Pc.delete(b.pointerId);}}
  	function Tc(a,b,c,d,e,f){if(null===a||a.nativeEvent!==f)return a={blockedOn:b,domEventName:c,eventSystemFlags:d,nativeEvent:f,targetContainers:[e]},null!==b&&(b=Cb(b),null!==b&&Fc(b)),a;a.eventSystemFlags|=d;b=a.targetContainers;null!==e&&-1===b.indexOf(e)&&b.push(e);return a}
  	function Uc(a,b,c,d,e){switch(b){case "focusin":return Lc=Tc(Lc,a,b,c,d,e),!0;case "dragenter":return Mc=Tc(Mc,a,b,c,d,e),!0;case "mouseover":return Nc=Tc(Nc,a,b,c,d,e),!0;case "pointerover":var f=e.pointerId;Oc.set(f,Tc(Oc.get(f)||null,a,b,c,d,e));return !0;case "gotpointercapture":return f=e.pointerId,Pc.set(f,Tc(Pc.get(f)||null,a,b,c,d,e)),!0}return !1}
  	function Vc(a){var b=Wc(a.target);if(null!==b){var c=Vb(b);if(null!==c)if(b=c.tag,13===b){if(b=Wb(c),null!==b){a.blockedOn=b;Ic(a.priority,function(){Gc(c);});return}}else if(3===b&&c.stateNode.current.memoizedState.isDehydrated){a.blockedOn=3===c.tag?c.stateNode.containerInfo:null;return}}a.blockedOn=null;}
  	function Xc(a){if(null!==a.blockedOn)return !1;for(var b=a.targetContainers;0<b.length;){var c=Yc(a.domEventName,a.eventSystemFlags,b[0],a.nativeEvent);if(null===c){c=a.nativeEvent;var d=new c.constructor(c.type,c);wb=d;c.target.dispatchEvent(d);wb=null;}else return b=Cb(c),null!==b&&Fc(b),a.blockedOn=c,!1;b.shift();}return !0}function Zc(a,b,c){Xc(a)&&c.delete(b);}function $c(){Jc=!1;null!==Lc&&Xc(Lc)&&(Lc=null);null!==Mc&&Xc(Mc)&&(Mc=null);null!==Nc&&Xc(Nc)&&(Nc=null);Oc.forEach(Zc);Pc.forEach(Zc);}
  	function ad(a,b){a.blockedOn===b&&(a.blockedOn=null,Jc||(Jc=!0,ca.unstable_scheduleCallback(ca.unstable_NormalPriority,$c)));}
  	function bd(a){function b(b){return ad(b,a)}if(0<Kc.length){ad(Kc[0],a);for(var c=1;c<Kc.length;c++){var d=Kc[c];d.blockedOn===a&&(d.blockedOn=null);}}null!==Lc&&ad(Lc,a);null!==Mc&&ad(Mc,a);null!==Nc&&ad(Nc,a);Oc.forEach(b);Pc.forEach(b);for(c=0;c<Qc.length;c++)d=Qc[c],d.blockedOn===a&&(d.blockedOn=null);for(;0<Qc.length&&(c=Qc[0],null===c.blockedOn);)Vc(c),null===c.blockedOn&&Qc.shift();}var cd=ua.ReactCurrentBatchConfig,dd=!0;
  	function ed(a,b,c,d){var e=C,f=cd.transition;cd.transition=null;try{C=1,fd(a,b,c,d);}finally{C=e,cd.transition=f;}}function gd(a,b,c,d){var e=C,f=cd.transition;cd.transition=null;try{C=4,fd(a,b,c,d);}finally{C=e,cd.transition=f;}}
  	function fd(a,b,c,d){if(dd){var e=Yc(a,b,c,d);if(null===e)hd(a,b,d,id,c),Sc(a,d);else if(Uc(e,a,b,c,d))d.stopPropagation();else if(Sc(a,d),b&4&&-1<Rc.indexOf(a)){for(;null!==e;){var f=Cb(e);null!==f&&Ec(f);f=Yc(a,b,c,d);null===f&&hd(a,b,d,id,c);if(f===e)break;e=f;}null!==e&&d.stopPropagation();}else hd(a,b,d,null,c);}}var id=null;
  	function Yc(a,b,c,d){id=null;a=xb(d);a=Wc(a);if(null!==a)if(b=Vb(a),null===b)a=null;else if(c=b.tag,13===c){a=Wb(b);if(null!==a)return a;a=null;}else if(3===c){if(b.stateNode.current.memoizedState.isDehydrated)return 3===b.tag?b.stateNode.containerInfo:null;a=null;}else b!==a&&(a=null);id=a;return null}
  	function jd(a){switch(a){case "cancel":case "click":case "close":case "contextmenu":case "copy":case "cut":case "auxclick":case "dblclick":case "dragend":case "dragstart":case "drop":case "focusin":case "focusout":case "input":case "invalid":case "keydown":case "keypress":case "keyup":case "mousedown":case "mouseup":case "paste":case "pause":case "play":case "pointercancel":case "pointerdown":case "pointerup":case "ratechange":case "reset":case "resize":case "seeked":case "submit":case "touchcancel":case "touchend":case "touchstart":case "volumechange":case "change":case "selectionchange":case "textInput":case "compositionstart":case "compositionend":case "compositionupdate":case "beforeblur":case "afterblur":case "beforeinput":case "blur":case "fullscreenchange":case "focus":case "hashchange":case "popstate":case "select":case "selectstart":return 1;case "drag":case "dragenter":case "dragexit":case "dragleave":case "dragover":case "mousemove":case "mouseout":case "mouseover":case "pointermove":case "pointerout":case "pointerover":case "scroll":case "toggle":case "touchmove":case "wheel":case "mouseenter":case "mouseleave":case "pointerenter":case "pointerleave":return 4;
  	case "message":switch(ec()){case fc:return 1;case gc:return 4;case hc:case ic:return 16;case jc:return 536870912;default:return 16}default:return 16}}var kd=null,ld=null,md=null;function nd(){if(md)return md;var a,b=ld,c=b.length,d,e="value"in kd?kd.value:kd.textContent,f=e.length;for(a=0;a<c&&b[a]===e[a];a++);var g=c-a;for(d=1;d<=g&&b[c-d]===e[f-d];d++);return md=e.slice(a,1<d?1-d:void 0)}
  	function od(a){var b=a.keyCode;"charCode"in a?(a=a.charCode,0===a&&13===b&&(a=13)):a=b;10===a&&(a=13);return 32<=a||13===a?a:0}function pd(){return !0}function qd(){return !1}
  	function rd(a){function b(b,d,e,f,g){this._reactName=b;this._targetInst=e;this.type=d;this.nativeEvent=f;this.target=g;this.currentTarget=null;for(var c in a)a.hasOwnProperty(c)&&(b=a[c],this[c]=b?b(f):f[c]);this.isDefaultPrevented=(null!=f.defaultPrevented?f.defaultPrevented:!1===f.returnValue)?pd:qd;this.isPropagationStopped=qd;return this}A(b.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():"unknown"!==typeof a.returnValue&&
  	(a.returnValue=!1),this.isDefaultPrevented=pd);},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():"unknown"!==typeof a.cancelBubble&&(a.cancelBubble=!0),this.isPropagationStopped=pd);},persist:function(){},isPersistent:pd});return b}
  	var sd={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},td=rd(sd),ud=A({},sd,{view:0,detail:0}),vd=rd(ud),wd,xd,yd,Ad=A({},ud,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zd,button:0,buttons:0,relatedTarget:function(a){return void 0===a.relatedTarget?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){if("movementX"in
  	a)return a.movementX;a!==yd&&(yd&&"mousemove"===a.type?(wd=a.screenX-yd.screenX,xd=a.screenY-yd.screenY):xd=wd=0,yd=a);return wd},movementY:function(a){return "movementY"in a?a.movementY:xd}}),Bd=rd(Ad),Cd=A({},Ad,{dataTransfer:0}),Dd=rd(Cd),Ed=A({},ud,{relatedTarget:0}),Fd=rd(Ed),Gd=A({},sd,{animationName:0,elapsedTime:0,pseudoElement:0}),Hd=rd(Gd),Id=A({},sd,{clipboardData:function(a){return "clipboardData"in a?a.clipboardData:window.clipboardData}}),Jd=rd(Id),Kd=A({},sd,{data:0}),Ld=rd(Kd),Md={Esc:"Escape",
  	Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Nd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",
  	119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Od={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Pd(a){var b=this.nativeEvent;return b.getModifierState?b.getModifierState(a):(a=Od[a])?!!b[a]:!1}function zd(){return Pd}
  	var Qd=A({},ud,{key:function(a){if(a.key){var b=Md[a.key]||a.key;if("Unidentified"!==b)return b}return "keypress"===a.type?(a=od(a),13===a?"Enter":String.fromCharCode(a)):"keydown"===a.type||"keyup"===a.type?Nd[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zd,charCode:function(a){return "keypress"===a.type?od(a):0},keyCode:function(a){return "keydown"===a.type||"keyup"===a.type?a.keyCode:0},which:function(a){return "keypress"===
  	a.type?od(a):"keydown"===a.type||"keyup"===a.type?a.keyCode:0}}),Rd=rd(Qd),Sd=A({},Ad,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Td=rd(Sd),Ud=A({},ud,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zd}),Vd=rd(Ud),Wd=A({},sd,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xd=rd(Wd),Yd=A({},Ad,{deltaX:function(a){return "deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},
  	deltaY:function(a){return "deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),Zd=rd(Yd),$d=[9,13,27,32],ae=ia&&"CompositionEvent"in window,be=null;ia&&"documentMode"in document&&(be=document.documentMode);var ce=ia&&"TextEvent"in window&&!be,de=ia&&(!ae||be&&8<be&&11>=be),ee=String.fromCharCode(32),fe=!1;
  	function ge(a,b){switch(a){case "keyup":return -1!==$d.indexOf(b.keyCode);case "keydown":return 229!==b.keyCode;case "keypress":case "mousedown":case "focusout":return !0;default:return !1}}function he(a){a=a.detail;return "object"===typeof a&&"data"in a?a.data:null}var ie=!1;function je(a,b){switch(a){case "compositionend":return he(b);case "keypress":if(32!==b.which)return null;fe=!0;return ee;case "textInput":return a=b.data,a===ee&&fe?null:a;default:return null}}
  	function ke(a,b){if(ie)return "compositionend"===a||!ae&&ge(a,b)?(a=nd(),md=ld=kd=null,ie=!1,a):null;switch(a){case "paste":return null;case "keypress":if(!(b.ctrlKey||b.altKey||b.metaKey)||b.ctrlKey&&b.altKey){if(b.char&&1<b.char.length)return b.char;if(b.which)return String.fromCharCode(b.which)}return null;case "compositionend":return de&&"ko"!==b.locale?null:b.data;default:return null}}
  	var le={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function me(a){var b=a&&a.nodeName&&a.nodeName.toLowerCase();return "input"===b?!!le[a.type]:"textarea"===b?!0:!1}function ne(a,b,c,d){Eb(d);b=oe(b,"onChange");0<b.length&&(c=new td("onChange","change",null,c,d),a.push({event:c,listeners:b}));}var pe=null,qe=null;function re(a){se(a,0);}function te(a){var b=ue(a);if(Wa(b))return a}
  	function ve(a,b){if("change"===a)return b}var we=!1;if(ia){var xe;if(ia){var ye="oninput"in document;if(!ye){var ze=document.createElement("div");ze.setAttribute("oninput","return;");ye="function"===typeof ze.oninput;}xe=ye;}else xe=!1;we=xe&&(!document.documentMode||9<document.documentMode);}function Ae(){pe&&(pe.detachEvent("onpropertychange",Be),qe=pe=null);}function Be(a){if("value"===a.propertyName&&te(qe)){var b=[];ne(b,qe,a,xb(a));Jb(re,b);}}
  	function Ce(a,b,c){"focusin"===a?(Ae(),pe=b,qe=c,pe.attachEvent("onpropertychange",Be)):"focusout"===a&&Ae();}function De(a){if("selectionchange"===a||"keyup"===a||"keydown"===a)return te(qe)}function Ee(a,b){if("click"===a)return te(b)}function Fe(a,b){if("input"===a||"change"===a)return te(b)}function Ge(a,b){return a===b&&(0!==a||1/a===1/b)||a!==a&&b!==b}var He="function"===typeof Object.is?Object.is:Ge;
  	function Ie(a,b){if(He(a,b))return !0;if("object"!==typeof a||null===a||"object"!==typeof b||null===b)return !1;var c=Object.keys(a),d=Object.keys(b);if(c.length!==d.length)return !1;for(d=0;d<c.length;d++){var e=c[d];if(!ja.call(b,e)||!He(a[e],b[e]))return !1}return !0}function Je(a){for(;a&&a.firstChild;)a=a.firstChild;return a}
  	function Ke(a,b){var c=Je(a);a=0;for(var d;c;){if(3===c.nodeType){d=a+c.textContent.length;if(a<=b&&d>=b)return {node:c,offset:b-a};a=d;}a:{for(;c;){if(c.nextSibling){c=c.nextSibling;break a}c=c.parentNode;}c=void 0;}c=Je(c);}}function Le(a,b){return a&&b?a===b?!0:a&&3===a.nodeType?!1:b&&3===b.nodeType?Le(a,b.parentNode):"contains"in a?a.contains(b):a.compareDocumentPosition?!!(a.compareDocumentPosition(b)&16):!1:!1}
  	function Me(){for(var a=window,b=Xa();b instanceof a.HTMLIFrameElement;){try{var c="string"===typeof b.contentWindow.location.href;}catch(d){c=!1;}if(c)a=b.contentWindow;else break;b=Xa(a.document);}return b}function Ne(a){var b=a&&a.nodeName&&a.nodeName.toLowerCase();return b&&("input"===b&&("text"===a.type||"search"===a.type||"tel"===a.type||"url"===a.type||"password"===a.type)||"textarea"===b||"true"===a.contentEditable)}
  	function Oe(a){var b=Me(),c=a.focusedElem,d=a.selectionRange;if(b!==c&&c&&c.ownerDocument&&Le(c.ownerDocument.documentElement,c)){if(null!==d&&Ne(c))if(b=d.start,a=d.end,void 0===a&&(a=b),"selectionStart"in c)c.selectionStart=b,c.selectionEnd=Math.min(a,c.value.length);else if(a=(b=c.ownerDocument||document)&&b.defaultView||window,a.getSelection){a=a.getSelection();var e=c.textContent.length,f=Math.min(d.start,e);d=void 0===d.end?f:Math.min(d.end,e);!a.extend&&f>d&&(e=d,d=f,f=e);e=Ke(c,f);var g=Ke(c,
  	d);e&&g&&(1!==a.rangeCount||a.anchorNode!==e.node||a.anchorOffset!==e.offset||a.focusNode!==g.node||a.focusOffset!==g.offset)&&(b=b.createRange(),b.setStart(e.node,e.offset),a.removeAllRanges(),f>d?(a.addRange(b),a.extend(g.node,g.offset)):(b.setEnd(g.node,g.offset),a.addRange(b)));}b=[];for(a=c;a=a.parentNode;)1===a.nodeType&&b.push({element:a,left:a.scrollLeft,top:a.scrollTop});"function"===typeof c.focus&&c.focus();for(c=0;c<b.length;c++)a=b[c],a.element.scrollLeft=a.left,a.element.scrollTop=a.top;}}
  	var Pe=ia&&"documentMode"in document&&11>=document.documentMode,Qe=null,Re=null,Se=null,Te=!1;
  	function Ue(a,b,c){var d=c.window===c?c.document:9===c.nodeType?c:c.ownerDocument;Te||null==Qe||Qe!==Xa(d)||(d=Qe,"selectionStart"in d&&Ne(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),Se&&Ie(Se,d)||(Se=d,d=oe(Re,"onSelect"),0<d.length&&(b=new td("onSelect","select",null,b,c),a.push({event:b,listeners:d}),b.target=Qe)));}
  	function Ve(a,b){var c={};c[a.toLowerCase()]=b.toLowerCase();c["Webkit"+a]="webkit"+b;c["Moz"+a]="moz"+b;return c}var We={animationend:Ve("Animation","AnimationEnd"),animationiteration:Ve("Animation","AnimationIteration"),animationstart:Ve("Animation","AnimationStart"),transitionend:Ve("Transition","TransitionEnd")},Xe={},Ye={};
  	ia&&(Ye=document.createElement("div").style,"AnimationEvent"in window||(delete We.animationend.animation,delete We.animationiteration.animation,delete We.animationstart.animation),"TransitionEvent"in window||delete We.transitionend.transition);function Ze(a){if(Xe[a])return Xe[a];if(!We[a])return a;var b=We[a],c;for(c in b)if(b.hasOwnProperty(c)&&c in Ye)return Xe[a]=b[c];return a}var $e=Ze("animationend"),af=Ze("animationiteration"),bf=Ze("animationstart"),cf=Ze("transitionend"),df=new Map,ef="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  	function ff(a,b){df.set(a,b);fa(b,[a]);}for(var gf=0;gf<ef.length;gf++){var hf=ef[gf],jf=hf.toLowerCase(),kf=hf[0].toUpperCase()+hf.slice(1);ff(jf,"on"+kf);}ff($e,"onAnimationEnd");ff(af,"onAnimationIteration");ff(bf,"onAnimationStart");ff("dblclick","onDoubleClick");ff("focusin","onFocus");ff("focusout","onBlur");ff(cf,"onTransitionEnd");ha("onMouseEnter",["mouseout","mouseover"]);ha("onMouseLeave",["mouseout","mouseover"]);ha("onPointerEnter",["pointerout","pointerover"]);
  	ha("onPointerLeave",["pointerout","pointerover"]);fa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));fa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));fa("onBeforeInput",["compositionend","keypress","textInput","paste"]);fa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));fa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));
  	fa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var lf="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mf=new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
  	function nf(a,b,c){var d=a.type||"unknown-event";a.currentTarget=c;Ub(d,b,void 0,a);a.currentTarget=null;}
  	function se(a,b){b=0!==(b&4);for(var c=0;c<a.length;c++){var d=a[c],e=d.event;d=d.listeners;a:{var f=void 0;if(b)for(var g=d.length-1;0<=g;g--){var h=d[g],k=h.instance,l=h.currentTarget;h=h.listener;if(k!==f&&e.isPropagationStopped())break a;nf(e,h,l);f=k;}else for(g=0;g<d.length;g++){h=d[g];k=h.instance;l=h.currentTarget;h=h.listener;if(k!==f&&e.isPropagationStopped())break a;nf(e,h,l);f=k;}}}if(Qb)throw a=Rb,Qb=!1,Rb=null,a;}
  	function D(a,b){var c=b[of];void 0===c&&(c=b[of]=new Set);var d=a+"__bubble";c.has(d)||(pf(b,a,2,!1),c.add(d));}function qf(a,b,c){var d=0;b&&(d|=4);pf(c,a,d,b);}var rf="_reactListening"+Math.random().toString(36).slice(2);function sf(a){if(!a[rf]){a[rf]=!0;da.forEach(function(b){"selectionchange"!==b&&(mf.has(b)||qf(b,!1,a),qf(b,!0,a));});var b=9===a.nodeType?a:a.ownerDocument;null===b||b[rf]||(b[rf]=!0,qf("selectionchange",!1,b));}}
  	function pf(a,b,c,d){switch(jd(b)){case 1:var e=ed;break;case 4:e=gd;break;default:e=fd;}c=e.bind(null,b,c,a);e=void 0;!Lb||"touchstart"!==b&&"touchmove"!==b&&"wheel"!==b||(e=!0);d?void 0!==e?a.addEventListener(b,c,{capture:!0,passive:e}):a.addEventListener(b,c,!0):void 0!==e?a.addEventListener(b,c,{passive:e}):a.addEventListener(b,c,!1);}
  	function hd(a,b,c,d,e){var f=d;if(0===(b&1)&&0===(b&2)&&null!==d)a:for(;;){if(null===d)return;var g=d.tag;if(3===g||4===g){var h=d.stateNode.containerInfo;if(h===e||8===h.nodeType&&h.parentNode===e)break;if(4===g)for(g=d.return;null!==g;){var k=g.tag;if(3===k||4===k)if(k=g.stateNode.containerInfo,k===e||8===k.nodeType&&k.parentNode===e)return;g=g.return;}for(;null!==h;){g=Wc(h);if(null===g)return;k=g.tag;if(5===k||6===k){d=f=g;continue a}h=h.parentNode;}}d=d.return;}Jb(function(){var d=f,e=xb(c),g=[];
  	a:{var h=df.get(a);if(void 0!==h){var k=td,n=a;switch(a){case "keypress":if(0===od(c))break a;case "keydown":case "keyup":k=Rd;break;case "focusin":n="focus";k=Fd;break;case "focusout":n="blur";k=Fd;break;case "beforeblur":case "afterblur":k=Fd;break;case "click":if(2===c.button)break a;case "auxclick":case "dblclick":case "mousedown":case "mousemove":case "mouseup":case "mouseout":case "mouseover":case "contextmenu":k=Bd;break;case "drag":case "dragend":case "dragenter":case "dragexit":case "dragleave":case "dragover":case "dragstart":case "drop":k=
  	Dd;break;case "touchcancel":case "touchend":case "touchmove":case "touchstart":k=Vd;break;case $e:case af:case bf:k=Hd;break;case cf:k=Xd;break;case "scroll":k=vd;break;case "wheel":k=Zd;break;case "copy":case "cut":case "paste":k=Jd;break;case "gotpointercapture":case "lostpointercapture":case "pointercancel":case "pointerdown":case "pointermove":case "pointerout":case "pointerover":case "pointerup":k=Td;}var t=0!==(b&4),J=!t&&"scroll"===a,x=t?null!==h?h+"Capture":null:h;t=[];for(var w=d,u;null!==
  	w;){u=w;var F=u.stateNode;5===u.tag&&null!==F&&(u=F,null!==x&&(F=Kb(w,x),null!=F&&t.push(tf(w,F,u))));if(J)break;w=w.return;}0<t.length&&(h=new k(h,n,null,c,e),g.push({event:h,listeners:t}));}}if(0===(b&7)){a:{h="mouseover"===a||"pointerover"===a;k="mouseout"===a||"pointerout"===a;if(h&&c!==wb&&(n=c.relatedTarget||c.fromElement)&&(Wc(n)||n[uf]))break a;if(k||h){h=e.window===e?e:(h=e.ownerDocument)?h.defaultView||h.parentWindow:window;if(k){if(n=c.relatedTarget||c.toElement,k=d,n=n?Wc(n):null,null!==
  	n&&(J=Vb(n),n!==J||5!==n.tag&&6!==n.tag))n=null;}else k=null,n=d;if(k!==n){t=Bd;F="onMouseLeave";x="onMouseEnter";w="mouse";if("pointerout"===a||"pointerover"===a)t=Td,F="onPointerLeave",x="onPointerEnter",w="pointer";J=null==k?h:ue(k);u=null==n?h:ue(n);h=new t(F,w+"leave",k,c,e);h.target=J;h.relatedTarget=u;F=null;Wc(e)===d&&(t=new t(x,w+"enter",n,c,e),t.target=u,t.relatedTarget=J,F=t);J=F;if(k&&n)b:{t=k;x=n;w=0;for(u=t;u;u=vf(u))w++;u=0;for(F=x;F;F=vf(F))u++;for(;0<w-u;)t=vf(t),w--;for(;0<u-w;)x=
  	vf(x),u--;for(;w--;){if(t===x||null!==x&&t===x.alternate)break b;t=vf(t);x=vf(x);}t=null;}else t=null;null!==k&&wf(g,h,k,t,!1);null!==n&&null!==J&&wf(g,J,n,t,!0);}}}a:{h=d?ue(d):window;k=h.nodeName&&h.nodeName.toLowerCase();if("select"===k||"input"===k&&"file"===h.type)var na=ve;else if(me(h))if(we)na=Fe;else {na=De;var xa=Ce;}else (k=h.nodeName)&&"input"===k.toLowerCase()&&("checkbox"===h.type||"radio"===h.type)&&(na=Ee);if(na&&(na=na(a,d))){ne(g,na,c,e);break a}xa&&xa(a,h,d);"focusout"===a&&(xa=h._wrapperState)&&
  	xa.controlled&&"number"===h.type&&cb(h,"number",h.value);}xa=d?ue(d):window;switch(a){case "focusin":if(me(xa)||"true"===xa.contentEditable)Qe=xa,Re=d,Se=null;break;case "focusout":Se=Re=Qe=null;break;case "mousedown":Te=!0;break;case "contextmenu":case "mouseup":case "dragend":Te=!1;Ue(g,c,e);break;case "selectionchange":if(Pe)break;case "keydown":case "keyup":Ue(g,c,e);}var $a;if(ae)b:{switch(a){case "compositionstart":var ba="onCompositionStart";break b;case "compositionend":ba="onCompositionEnd";
  	break b;case "compositionupdate":ba="onCompositionUpdate";break b}ba=void 0;}else ie?ge(a,c)&&(ba="onCompositionEnd"):"keydown"===a&&229===c.keyCode&&(ba="onCompositionStart");ba&&(de&&"ko"!==c.locale&&(ie||"onCompositionStart"!==ba?"onCompositionEnd"===ba&&ie&&($a=nd()):(kd=e,ld="value"in kd?kd.value:kd.textContent,ie=!0)),xa=oe(d,ba),0<xa.length&&(ba=new Ld(ba,a,null,c,e),g.push({event:ba,listeners:xa}),$a?ba.data=$a:($a=he(c),null!==$a&&(ba.data=$a))));if($a=ce?je(a,c):ke(a,c))d=oe(d,"onBeforeInput"),
  	0<d.length&&(e=new Ld("onBeforeInput","beforeinput",null,c,e),g.push({event:e,listeners:d}),e.data=$a);}se(g,b);});}function tf(a,b,c){return {instance:a,listener:b,currentTarget:c}}function oe(a,b){for(var c=b+"Capture",d=[];null!==a;){var e=a,f=e.stateNode;5===e.tag&&null!==f&&(e=f,f=Kb(a,c),null!=f&&d.unshift(tf(a,f,e)),f=Kb(a,b),null!=f&&d.push(tf(a,f,e)));a=a.return;}return d}function vf(a){if(null===a)return null;do a=a.return;while(a&&5!==a.tag);return a?a:null}
  	function wf(a,b,c,d,e){for(var f=b._reactName,g=[];null!==c&&c!==d;){var h=c,k=h.alternate,l=h.stateNode;if(null!==k&&k===d)break;5===h.tag&&null!==l&&(h=l,e?(k=Kb(c,f),null!=k&&g.unshift(tf(c,k,h))):e||(k=Kb(c,f),null!=k&&g.push(tf(c,k,h))));c=c.return;}0!==g.length&&a.push({event:b,listeners:g});}var xf=/\r\n?/g,yf=/\u0000|\uFFFD/g;function zf(a){return ("string"===typeof a?a:""+a).replace(xf,"\n").replace(yf,"")}function Af(a,b,c){b=zf(b);if(zf(a)!==b&&c)throw Error(p(425));}function Bf(){}
  	var Cf=null,Df=null;function Ef(a,b){return "textarea"===a||"noscript"===a||"string"===typeof b.children||"number"===typeof b.children||"object"===typeof b.dangerouslySetInnerHTML&&null!==b.dangerouslySetInnerHTML&&null!=b.dangerouslySetInnerHTML.__html}
  	var Ff="function"===typeof setTimeout?setTimeout:void 0,Gf="function"===typeof clearTimeout?clearTimeout:void 0,Hf="function"===typeof Promise?Promise:void 0,Jf="function"===typeof queueMicrotask?queueMicrotask:"undefined"!==typeof Hf?function(a){return Hf.resolve(null).then(a).catch(If)}:Ff;function If(a){setTimeout(function(){throw a;});}
  	function Kf(a,b){var c=b,d=0;do{var e=c.nextSibling;a.removeChild(c);if(e&&8===e.nodeType)if(c=e.data,"/$"===c){if(0===d){a.removeChild(e);bd(b);return}d--;}else "$"!==c&&"$?"!==c&&"$!"!==c||d++;c=e;}while(c);bd(b);}function Lf(a){for(;null!=a;a=a.nextSibling){var b=a.nodeType;if(1===b||3===b)break;if(8===b){b=a.data;if("$"===b||"$!"===b||"$?"===b)break;if("/$"===b)return null}}return a}
  	function Mf(a){a=a.previousSibling;for(var b=0;a;){if(8===a.nodeType){var c=a.data;if("$"===c||"$!"===c||"$?"===c){if(0===b)return a;b--;}else "/$"===c&&b++;}a=a.previousSibling;}return null}var Nf=Math.random().toString(36).slice(2),Of="__reactFiber$"+Nf,Pf="__reactProps$"+Nf,uf="__reactContainer$"+Nf,of="__reactEvents$"+Nf,Qf="__reactListeners$"+Nf,Rf="__reactHandles$"+Nf;
  	function Wc(a){var b=a[Of];if(b)return b;for(var c=a.parentNode;c;){if(b=c[uf]||c[Of]){c=b.alternate;if(null!==b.child||null!==c&&null!==c.child)for(a=Mf(a);null!==a;){if(c=a[Of])return c;a=Mf(a);}return b}a=c;c=a.parentNode;}return null}function Cb(a){a=a[Of]||a[uf];return !a||5!==a.tag&&6!==a.tag&&13!==a.tag&&3!==a.tag?null:a}function ue(a){if(5===a.tag||6===a.tag)return a.stateNode;throw Error(p(33));}function Db(a){return a[Pf]||null}var Sf=[],Tf=-1;function Uf(a){return {current:a}}
  	function E(a){0>Tf||(a.current=Sf[Tf],Sf[Tf]=null,Tf--);}function G(a,b){Tf++;Sf[Tf]=a.current;a.current=b;}var Vf={},H=Uf(Vf),Wf=Uf(!1),Xf=Vf;function Yf(a,b){var c=a.type.contextTypes;if(!c)return Vf;var d=a.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===b)return d.__reactInternalMemoizedMaskedChildContext;var e={},f;for(f in c)e[f]=b[f];d&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=b,a.__reactInternalMemoizedMaskedChildContext=e);return e}
  	function Zf(a){a=a.childContextTypes;return null!==a&&void 0!==a}function $f(){E(Wf);E(H);}function ag(a,b,c){if(H.current!==Vf)throw Error(p(168));G(H,b);G(Wf,c);}function bg(a,b,c){var d=a.stateNode;b=b.childContextTypes;if("function"!==typeof d.getChildContext)return c;d=d.getChildContext();for(var e in d)if(!(e in b))throw Error(p(108,Ra(a)||"Unknown",e));return A({},c,d)}
  	function cg(a){a=(a=a.stateNode)&&a.__reactInternalMemoizedMergedChildContext||Vf;Xf=H.current;G(H,a);G(Wf,Wf.current);return !0}function dg(a,b,c){var d=a.stateNode;if(!d)throw Error(p(169));c?(a=bg(a,b,Xf),d.__reactInternalMemoizedMergedChildContext=a,E(Wf),E(H),G(H,a)):E(Wf);G(Wf,c);}var eg=null,fg=!1,gg=!1;function hg(a){null===eg?eg=[a]:eg.push(a);}function ig(a){fg=!0;hg(a);}
  	function jg(){if(!gg&&null!==eg){gg=!0;var a=0,b=C;try{var c=eg;for(C=1;a<c.length;a++){var d=c[a];do d=d(!0);while(null!==d)}eg=null;fg=!1;}catch(e){throw null!==eg&&(eg=eg.slice(a+1)),ac(fc,jg),e;}finally{C=b,gg=!1;}}return null}var kg=[],lg=0,mg=null,ng=0,og=[],pg=0,qg=null,rg=1,sg="";function tg(a,b){kg[lg++]=ng;kg[lg++]=mg;mg=a;ng=b;}
  	function ug(a,b,c){og[pg++]=rg;og[pg++]=sg;og[pg++]=qg;qg=a;var d=rg;a=sg;var e=32-oc(d)-1;d&=~(1<<e);c+=1;var f=32-oc(b)+e;if(30<f){var g=e-e%5;f=(d&(1<<g)-1).toString(32);d>>=g;e-=g;rg=1<<32-oc(b)+e|c<<e|d;sg=f+a;}else rg=1<<f|c<<e|d,sg=a;}function vg(a){null!==a.return&&(tg(a,1),ug(a,1,0));}function wg(a){for(;a===mg;)mg=kg[--lg],kg[lg]=null,ng=kg[--lg],kg[lg]=null;for(;a===qg;)qg=og[--pg],og[pg]=null,sg=og[--pg],og[pg]=null,rg=og[--pg],og[pg]=null;}var xg=null,yg=null,I=!1,zg=null;
  	function Ag(a,b){var c=Bg(5,null,null,0);c.elementType="DELETED";c.stateNode=b;c.return=a;b=a.deletions;null===b?(a.deletions=[c],a.flags|=16):b.push(c);}
  	function Cg(a,b){switch(a.tag){case 5:var c=a.type;b=1!==b.nodeType||c.toLowerCase()!==b.nodeName.toLowerCase()?null:b;return null!==b?(a.stateNode=b,xg=a,yg=Lf(b.firstChild),!0):!1;case 6:return b=""===a.pendingProps||3!==b.nodeType?null:b,null!==b?(a.stateNode=b,xg=a,yg=null,!0):!1;case 13:return b=8!==b.nodeType?null:b,null!==b?(c=null!==qg?{id:rg,overflow:sg}:null,a.memoizedState={dehydrated:b,treeContext:c,retryLane:1073741824},c=Bg(18,null,null,0),c.stateNode=b,c.return=a,a.child=c,xg=a,yg=
  	null,!0):!1;default:return !1}}function Dg(a){return 0!==(a.mode&1)&&0===(a.flags&128)}function Eg(a){if(I){var b=yg;if(b){var c=b;if(!Cg(a,b)){if(Dg(a))throw Error(p(418));b=Lf(c.nextSibling);var d=xg;b&&Cg(a,b)?Ag(d,c):(a.flags=a.flags&-4097|2,I=!1,xg=a);}}else {if(Dg(a))throw Error(p(418));a.flags=a.flags&-4097|2;I=!1;xg=a;}}}function Fg(a){for(a=a.return;null!==a&&5!==a.tag&&3!==a.tag&&13!==a.tag;)a=a.return;xg=a;}
  	function Gg(a){if(a!==xg)return !1;if(!I)return Fg(a),I=!0,!1;var b;(b=3!==a.tag)&&!(b=5!==a.tag)&&(b=a.type,b="head"!==b&&"body"!==b&&!Ef(a.type,a.memoizedProps));if(b&&(b=yg)){if(Dg(a))throw Hg(),Error(p(418));for(;b;)Ag(a,b),b=Lf(b.nextSibling);}Fg(a);if(13===a.tag){a=a.memoizedState;a=null!==a?a.dehydrated:null;if(!a)throw Error(p(317));a:{a=a.nextSibling;for(b=0;a;){if(8===a.nodeType){var c=a.data;if("/$"===c){if(0===b){yg=Lf(a.nextSibling);break a}b--;}else "$"!==c&&"$!"!==c&&"$?"!==c||b++;}a=a.nextSibling;}yg=
  	null;}}else yg=xg?Lf(a.stateNode.nextSibling):null;return !0}function Hg(){for(var a=yg;a;)a=Lf(a.nextSibling);}function Ig(){yg=xg=null;I=!1;}function Jg(a){null===zg?zg=[a]:zg.push(a);}var Kg=ua.ReactCurrentBatchConfig;function Lg(a,b){if(a&&a.defaultProps){b=A({},b);a=a.defaultProps;for(var c in a)void 0===b[c]&&(b[c]=a[c]);return b}return b}var Mg=Uf(null),Ng=null,Og=null,Pg=null;function Qg(){Pg=Og=Ng=null;}function Rg(a){var b=Mg.current;E(Mg);a._currentValue=b;}
  	function Sg(a,b,c){for(;null!==a;){var d=a.alternate;(a.childLanes&b)!==b?(a.childLanes|=b,null!==d&&(d.childLanes|=b)):null!==d&&(d.childLanes&b)!==b&&(d.childLanes|=b);if(a===c)break;a=a.return;}}function Tg(a,b){Ng=a;Pg=Og=null;a=a.dependencies;null!==a&&null!==a.firstContext&&(0!==(a.lanes&b)&&(Ug=!0),a.firstContext=null);}
  	function Vg(a){var b=a._currentValue;if(Pg!==a)if(a={context:a,memoizedValue:b,next:null},null===Og){if(null===Ng)throw Error(p(308));Og=a;Ng.dependencies={lanes:0,firstContext:a};}else Og=Og.next=a;return b}var Wg=null;function Xg(a){null===Wg?Wg=[a]:Wg.push(a);}function Yg(a,b,c,d){var e=b.interleaved;null===e?(c.next=c,Xg(b)):(c.next=e.next,e.next=c);b.interleaved=c;return Zg(a,d)}
  	function Zg(a,b){a.lanes|=b;var c=a.alternate;null!==c&&(c.lanes|=b);c=a;for(a=a.return;null!==a;)a.childLanes|=b,c=a.alternate,null!==c&&(c.childLanes|=b),c=a,a=a.return;return 3===c.tag?c.stateNode:null}var $g=!1;function ah(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null};}
  	function bh(a,b){a=a.updateQueue;b.updateQueue===a&&(b.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,effects:a.effects});}function ch(a,b){return {eventTime:a,lane:b,tag:0,payload:null,callback:null,next:null}}
  	function dh(a,b,c){var d=a.updateQueue;if(null===d)return null;d=d.shared;if(0!==(K&2)){var e=d.pending;null===e?b.next=b:(b.next=e.next,e.next=b);d.pending=b;return Zg(a,c)}e=d.interleaved;null===e?(b.next=b,Xg(d)):(b.next=e.next,e.next=b);d.interleaved=b;return Zg(a,c)}function eh(a,b,c){b=b.updateQueue;if(null!==b&&(b=b.shared,0!==(c&4194240))){var d=b.lanes;d&=a.pendingLanes;c|=d;b.lanes=c;Cc(a,c);}}
  	function fh(a,b){var c=a.updateQueue,d=a.alternate;if(null!==d&&(d=d.updateQueue,c===d)){var e=null,f=null;c=c.firstBaseUpdate;if(null!==c){do{var g={eventTime:c.eventTime,lane:c.lane,tag:c.tag,payload:c.payload,callback:c.callback,next:null};null===f?e=f=g:f=f.next=g;c=c.next;}while(null!==c);null===f?e=f=b:f=f.next=b;}else e=f=b;c={baseState:d.baseState,firstBaseUpdate:e,lastBaseUpdate:f,shared:d.shared,effects:d.effects};a.updateQueue=c;return}a=c.lastBaseUpdate;null===a?c.firstBaseUpdate=b:a.next=
  	b;c.lastBaseUpdate=b;}
  	function gh(a,b,c,d){var e=a.updateQueue;$g=!1;var f=e.firstBaseUpdate,g=e.lastBaseUpdate,h=e.shared.pending;if(null!==h){e.shared.pending=null;var k=h,l=k.next;k.next=null;null===g?f=l:g.next=l;g=k;var m=a.alternate;null!==m&&(m=m.updateQueue,h=m.lastBaseUpdate,h!==g&&(null===h?m.firstBaseUpdate=l:h.next=l,m.lastBaseUpdate=k));}if(null!==f){var q=e.baseState;g=0;m=l=k=null;h=f;do{var r=h.lane,y=h.eventTime;if((d&r)===r){null!==m&&(m=m.next={eventTime:y,lane:0,tag:h.tag,payload:h.payload,callback:h.callback,
  	next:null});a:{var n=a,t=h;r=b;y=c;switch(t.tag){case 1:n=t.payload;if("function"===typeof n){q=n.call(y,q,r);break a}q=n;break a;case 3:n.flags=n.flags&-65537|128;case 0:n=t.payload;r="function"===typeof n?n.call(y,q,r):n;if(null===r||void 0===r)break a;q=A({},q,r);break a;case 2:$g=!0;}}null!==h.callback&&0!==h.lane&&(a.flags|=64,r=e.effects,null===r?e.effects=[h]:r.push(h));}else y={eventTime:y,lane:r,tag:h.tag,payload:h.payload,callback:h.callback,next:null},null===m?(l=m=y,k=q):m=m.next=y,g|=r;
  	h=h.next;if(null===h)if(h=e.shared.pending,null===h)break;else r=h,h=r.next,r.next=null,e.lastBaseUpdate=r,e.shared.pending=null;}while(1);null===m&&(k=q);e.baseState=k;e.firstBaseUpdate=l;e.lastBaseUpdate=m;b=e.shared.interleaved;if(null!==b){e=b;do g|=e.lane,e=e.next;while(e!==b)}else null===f&&(e.shared.lanes=0);hh|=g;a.lanes=g;a.memoizedState=q;}}
  	function ih(a,b,c){a=b.effects;b.effects=null;if(null!==a)for(b=0;b<a.length;b++){var d=a[b],e=d.callback;if(null!==e){d.callback=null;d=c;if("function"!==typeof e)throw Error(p(191,e));e.call(d);}}}var jh=(new aa.Component).refs;function kh(a,b,c,d){b=a.memoizedState;c=c(d,b);c=null===c||void 0===c?b:A({},b,c);a.memoizedState=c;0===a.lanes&&(a.updateQueue.baseState=c);}
  	var nh={isMounted:function(a){return (a=a._reactInternals)?Vb(a)===a:!1},enqueueSetState:function(a,b,c){a=a._reactInternals;var d=L(),e=lh(a),f=ch(d,e);f.payload=b;void 0!==c&&null!==c&&(f.callback=c);b=dh(a,f,e);null!==b&&(mh(b,a,e,d),eh(b,a,e));},enqueueReplaceState:function(a,b,c){a=a._reactInternals;var d=L(),e=lh(a),f=ch(d,e);f.tag=1;f.payload=b;void 0!==c&&null!==c&&(f.callback=c);b=dh(a,f,e);null!==b&&(mh(b,a,e,d),eh(b,a,e));},enqueueForceUpdate:function(a,b){a=a._reactInternals;var c=L(),d=
  	lh(a),e=ch(c,d);e.tag=2;void 0!==b&&null!==b&&(e.callback=b);b=dh(a,e,d);null!==b&&(mh(b,a,d,c),eh(b,a,d));}};function oh(a,b,c,d,e,f,g){a=a.stateNode;return "function"===typeof a.shouldComponentUpdate?a.shouldComponentUpdate(d,f,g):b.prototype&&b.prototype.isPureReactComponent?!Ie(c,d)||!Ie(e,f):!0}
  	function ph(a,b,c){var d=!1,e=Vf;var f=b.contextType;"object"===typeof f&&null!==f?f=Vg(f):(e=Zf(b)?Xf:H.current,d=b.contextTypes,f=(d=null!==d&&void 0!==d)?Yf(a,e):Vf);b=new b(c,f);a.memoizedState=null!==b.state&&void 0!==b.state?b.state:null;b.updater=nh;a.stateNode=b;b._reactInternals=a;d&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=e,a.__reactInternalMemoizedMaskedChildContext=f);return b}
  	function qh(a,b,c,d){a=b.state;"function"===typeof b.componentWillReceiveProps&&b.componentWillReceiveProps(c,d);"function"===typeof b.UNSAFE_componentWillReceiveProps&&b.UNSAFE_componentWillReceiveProps(c,d);b.state!==a&&nh.enqueueReplaceState(b,b.state,null);}
  	function rh(a,b,c,d){var e=a.stateNode;e.props=c;e.state=a.memoizedState;e.refs=jh;ah(a);var f=b.contextType;"object"===typeof f&&null!==f?e.context=Vg(f):(f=Zf(b)?Xf:H.current,e.context=Yf(a,f));e.state=a.memoizedState;f=b.getDerivedStateFromProps;"function"===typeof f&&(kh(a,b,f,c),e.state=a.memoizedState);"function"===typeof b.getDerivedStateFromProps||"function"===typeof e.getSnapshotBeforeUpdate||"function"!==typeof e.UNSAFE_componentWillMount&&"function"!==typeof e.componentWillMount||(b=e.state,
  	"function"===typeof e.componentWillMount&&e.componentWillMount(),"function"===typeof e.UNSAFE_componentWillMount&&e.UNSAFE_componentWillMount(),b!==e.state&&nh.enqueueReplaceState(e,e.state,null),gh(a,c,e,d),e.state=a.memoizedState);"function"===typeof e.componentDidMount&&(a.flags|=4194308);}
  	function sh(a,b,c){a=c.ref;if(null!==a&&"function"!==typeof a&&"object"!==typeof a){if(c._owner){c=c._owner;if(c){if(1!==c.tag)throw Error(p(309));var d=c.stateNode;}if(!d)throw Error(p(147,a));var e=d,f=""+a;if(null!==b&&null!==b.ref&&"function"===typeof b.ref&&b.ref._stringRef===f)return b.ref;b=function(a){var b=e.refs;b===jh&&(b=e.refs={});null===a?delete b[f]:b[f]=a;};b._stringRef=f;return b}if("string"!==typeof a)throw Error(p(284));if(!c._owner)throw Error(p(290,a));}return a}
  	function th(a,b){a=Object.prototype.toString.call(b);throw Error(p(31,"[object Object]"===a?"object with keys {"+Object.keys(b).join(", ")+"}":a));}function uh(a){var b=a._init;return b(a._payload)}
  	function vh(a){function b(b,c){if(a){var d=b.deletions;null===d?(b.deletions=[c],b.flags|=16):d.push(c);}}function c(c,d){if(!a)return null;for(;null!==d;)b(c,d),d=d.sibling;return null}function d(a,b){for(a=new Map;null!==b;)null!==b.key?a.set(b.key,b):a.set(b.index,b),b=b.sibling;return a}function e(a,b){a=wh(a,b);a.index=0;a.sibling=null;return a}function f(b,c,d){b.index=d;if(!a)return b.flags|=1048576,c;d=b.alternate;if(null!==d)return d=d.index,d<c?(b.flags|=2,c):d;b.flags|=2;return c}function g(b){a&&
  	null===b.alternate&&(b.flags|=2);return b}function h(a,b,c,d){if(null===b||6!==b.tag)return b=xh(c,a.mode,d),b.return=a,b;b=e(b,c);b.return=a;return b}function k(a,b,c,d){var f=c.type;if(f===ya)return m(a,b,c.props.children,d,c.key);if(null!==b&&(b.elementType===f||"object"===typeof f&&null!==f&&f.$$typeof===Ha&&uh(f)===b.type))return d=e(b,c.props),d.ref=sh(a,b,c),d.return=a,d;d=yh(c.type,c.key,c.props,null,a.mode,d);d.ref=sh(a,b,c);d.return=a;return d}function l(a,b,c,d){if(null===b||4!==b.tag||
  	b.stateNode.containerInfo!==c.containerInfo||b.stateNode.implementation!==c.implementation)return b=zh(c,a.mode,d),b.return=a,b;b=e(b,c.children||[]);b.return=a;return b}function m(a,b,c,d,f){if(null===b||7!==b.tag)return b=Ah(c,a.mode,d,f),b.return=a,b;b=e(b,c);b.return=a;return b}function q(a,b,c){if("string"===typeof b&&""!==b||"number"===typeof b)return b=xh(""+b,a.mode,c),b.return=a,b;if("object"===typeof b&&null!==b){switch(b.$$typeof){case va:return c=yh(b.type,b.key,b.props,null,a.mode,c),
  	c.ref=sh(a,null,b),c.return=a,c;case wa:return b=zh(b,a.mode,c),b.return=a,b;case Ha:var d=b._init;return q(a,d(b._payload),c)}if(eb(b)||Ka(b))return b=Ah(b,a.mode,c,null),b.return=a,b;th(a,b);}return null}function r(a,b,c,d){var e=null!==b?b.key:null;if("string"===typeof c&&""!==c||"number"===typeof c)return null!==e?null:h(a,b,""+c,d);if("object"===typeof c&&null!==c){switch(c.$$typeof){case va:return c.key===e?k(a,b,c,d):null;case wa:return c.key===e?l(a,b,c,d):null;case Ha:return e=c._init,r(a,
  	b,e(c._payload),d)}if(eb(c)||Ka(c))return null!==e?null:m(a,b,c,d,null);th(a,c);}return null}function y(a,b,c,d,e){if("string"===typeof d&&""!==d||"number"===typeof d)return a=a.get(c)||null,h(b,a,""+d,e);if("object"===typeof d&&null!==d){switch(d.$$typeof){case va:return a=a.get(null===d.key?c:d.key)||null,k(b,a,d,e);case wa:return a=a.get(null===d.key?c:d.key)||null,l(b,a,d,e);case Ha:var f=d._init;return y(a,b,c,f(d._payload),e)}if(eb(d)||Ka(d))return a=a.get(c)||null,m(b,a,d,e,null);th(b,d);}return null}
  	function n(e,g,h,k){for(var l=null,m=null,u=g,w=g=0,x=null;null!==u&&w<h.length;w++){u.index>w?(x=u,u=null):x=u.sibling;var n=r(e,u,h[w],k);if(null===n){null===u&&(u=x);break}a&&u&&null===n.alternate&&b(e,u);g=f(n,g,w);null===m?l=n:m.sibling=n;m=n;u=x;}if(w===h.length)return c(e,u),I&&tg(e,w),l;if(null===u){for(;w<h.length;w++)u=q(e,h[w],k),null!==u&&(g=f(u,g,w),null===m?l=u:m.sibling=u,m=u);I&&tg(e,w);return l}for(u=d(e,u);w<h.length;w++)x=y(u,e,w,h[w],k),null!==x&&(a&&null!==x.alternate&&u.delete(null===
  	x.key?w:x.key),g=f(x,g,w),null===m?l=x:m.sibling=x,m=x);a&&u.forEach(function(a){return b(e,a)});I&&tg(e,w);return l}function t(e,g,h,k){var l=Ka(h);if("function"!==typeof l)throw Error(p(150));h=l.call(h);if(null==h)throw Error(p(151));for(var u=l=null,m=g,w=g=0,x=null,n=h.next();null!==m&&!n.done;w++,n=h.next()){m.index>w?(x=m,m=null):x=m.sibling;var t=r(e,m,n.value,k);if(null===t){null===m&&(m=x);break}a&&m&&null===t.alternate&&b(e,m);g=f(t,g,w);null===u?l=t:u.sibling=t;u=t;m=x;}if(n.done)return c(e,
  	m),I&&tg(e,w),l;if(null===m){for(;!n.done;w++,n=h.next())n=q(e,n.value,k),null!==n&&(g=f(n,g,w),null===u?l=n:u.sibling=n,u=n);I&&tg(e,w);return l}for(m=d(e,m);!n.done;w++,n=h.next())n=y(m,e,w,n.value,k),null!==n&&(a&&null!==n.alternate&&m.delete(null===n.key?w:n.key),g=f(n,g,w),null===u?l=n:u.sibling=n,u=n);a&&m.forEach(function(a){return b(e,a)});I&&tg(e,w);return l}function J(a,d,f,h){"object"===typeof f&&null!==f&&f.type===ya&&null===f.key&&(f=f.props.children);if("object"===typeof f&&null!==f){switch(f.$$typeof){case va:a:{for(var k=
  	f.key,l=d;null!==l;){if(l.key===k){k=f.type;if(k===ya){if(7===l.tag){c(a,l.sibling);d=e(l,f.props.children);d.return=a;a=d;break a}}else if(l.elementType===k||"object"===typeof k&&null!==k&&k.$$typeof===Ha&&uh(k)===l.type){c(a,l.sibling);d=e(l,f.props);d.ref=sh(a,l,f);d.return=a;a=d;break a}c(a,l);break}else b(a,l);l=l.sibling;}f.type===ya?(d=Ah(f.props.children,a.mode,h,f.key),d.return=a,a=d):(h=yh(f.type,f.key,f.props,null,a.mode,h),h.ref=sh(a,d,f),h.return=a,a=h);}return g(a);case wa:a:{for(l=f.key;null!==
  	d;){if(d.key===l)if(4===d.tag&&d.stateNode.containerInfo===f.containerInfo&&d.stateNode.implementation===f.implementation){c(a,d.sibling);d=e(d,f.children||[]);d.return=a;a=d;break a}else {c(a,d);break}else b(a,d);d=d.sibling;}d=zh(f,a.mode,h);d.return=a;a=d;}return g(a);case Ha:return l=f._init,J(a,d,l(f._payload),h)}if(eb(f))return n(a,d,f,h);if(Ka(f))return t(a,d,f,h);th(a,f);}return "string"===typeof f&&""!==f||"number"===typeof f?(f=""+f,null!==d&&6===d.tag?(c(a,d.sibling),d=e(d,f),d.return=a,a=d):
  	(c(a,d),d=xh(f,a.mode,h),d.return=a,a=d),g(a)):c(a,d)}return J}var Bh=vh(!0),Ch=vh(!1),Dh={},Eh=Uf(Dh),Fh=Uf(Dh),Gh=Uf(Dh);function Hh(a){if(a===Dh)throw Error(p(174));return a}function Ih(a,b){G(Gh,b);G(Fh,a);G(Eh,Dh);a=b.nodeType;switch(a){case 9:case 11:b=(b=b.documentElement)?b.namespaceURI:lb(null,"");break;default:a=8===a?b.parentNode:b,b=a.namespaceURI||null,a=a.tagName,b=lb(b,a);}E(Eh);G(Eh,b);}function Jh(){E(Eh);E(Fh);E(Gh);}
  	function Kh(a){Hh(Gh.current);var b=Hh(Eh.current);var c=lb(b,a.type);b!==c&&(G(Fh,a),G(Eh,c));}function Lh(a){Fh.current===a&&(E(Eh),E(Fh));}var M=Uf(0);
  	function Mh(a){for(var b=a;null!==b;){if(13===b.tag){var c=b.memoizedState;if(null!==c&&(c=c.dehydrated,null===c||"$?"===c.data||"$!"===c.data))return b}else if(19===b.tag&&void 0!==b.memoizedProps.revealOrder){if(0!==(b.flags&128))return b}else if(null!==b.child){b.child.return=b;b=b.child;continue}if(b===a)break;for(;null===b.sibling;){if(null===b.return||b.return===a)return null;b=b.return;}b.sibling.return=b.return;b=b.sibling;}return null}var Nh=[];
  	function Oh(){for(var a=0;a<Nh.length;a++)Nh[a]._workInProgressVersionPrimary=null;Nh.length=0;}var Ph=ua.ReactCurrentDispatcher,Qh=ua.ReactCurrentBatchConfig,Rh=0,N=null,O=null,P=null,Sh=!1,Th=!1,Uh=0,Vh=0;function Q(){throw Error(p(321));}function Wh(a,b){if(null===b)return !1;for(var c=0;c<b.length&&c<a.length;c++)if(!He(a[c],b[c]))return !1;return !0}
  	function Xh(a,b,c,d,e,f){Rh=f;N=b;b.memoizedState=null;b.updateQueue=null;b.lanes=0;Ph.current=null===a||null===a.memoizedState?Yh:Zh;a=c(d,e);if(Th){f=0;do{Th=!1;Uh=0;if(25<=f)throw Error(p(301));f+=1;P=O=null;b.updateQueue=null;Ph.current=$h;a=c(d,e);}while(Th)}Ph.current=ai;b=null!==O&&null!==O.next;Rh=0;P=O=N=null;Sh=!1;if(b)throw Error(p(300));return a}function bi(){var a=0!==Uh;Uh=0;return a}
  	function ci(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};null===P?N.memoizedState=P=a:P=P.next=a;return P}function di(){if(null===O){var a=N.alternate;a=null!==a?a.memoizedState:null;}else a=O.next;var b=null===P?N.memoizedState:P.next;if(null!==b)P=b,O=a;else {if(null===a)throw Error(p(310));O=a;a={memoizedState:O.memoizedState,baseState:O.baseState,baseQueue:O.baseQueue,queue:O.queue,next:null};null===P?N.memoizedState=P=a:P=P.next=a;}return P}
  	function ei(a,b){return "function"===typeof b?b(a):b}
  	function fi(a){var b=di(),c=b.queue;if(null===c)throw Error(p(311));c.lastRenderedReducer=a;var d=O,e=d.baseQueue,f=c.pending;if(null!==f){if(null!==e){var g=e.next;e.next=f.next;f.next=g;}d.baseQueue=e=f;c.pending=null;}if(null!==e){f=e.next;d=d.baseState;var h=g=null,k=null,l=f;do{var m=l.lane;if((Rh&m)===m)null!==k&&(k=k.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),d=l.hasEagerState?l.eagerState:a(d,l.action);else {var q={lane:m,action:l.action,hasEagerState:l.hasEagerState,
  	eagerState:l.eagerState,next:null};null===k?(h=k=q,g=d):k=k.next=q;N.lanes|=m;hh|=m;}l=l.next;}while(null!==l&&l!==f);null===k?g=d:k.next=h;He(d,b.memoizedState)||(Ug=!0);b.memoizedState=d;b.baseState=g;b.baseQueue=k;c.lastRenderedState=d;}a=c.interleaved;if(null!==a){e=a;do f=e.lane,N.lanes|=f,hh|=f,e=e.next;while(e!==a)}else null===e&&(c.lanes=0);return [b.memoizedState,c.dispatch]}
  	function gi(a){var b=di(),c=b.queue;if(null===c)throw Error(p(311));c.lastRenderedReducer=a;var d=c.dispatch,e=c.pending,f=b.memoizedState;if(null!==e){c.pending=null;var g=e=e.next;do f=a(f,g.action),g=g.next;while(g!==e);He(f,b.memoizedState)||(Ug=!0);b.memoizedState=f;null===b.baseQueue&&(b.baseState=f);c.lastRenderedState=f;}return [f,d]}function hi(){}
  	function ii(a,b){var c=N,d=di(),e=b(),f=!He(d.memoizedState,e);f&&(d.memoizedState=e,Ug=!0);d=d.queue;ji(ki.bind(null,c,d,a),[a]);if(d.getSnapshot!==b||f||null!==P&&P.memoizedState.tag&1){c.flags|=2048;li(9,mi.bind(null,c,d,e,b),void 0,null);if(null===R)throw Error(p(349));0!==(Rh&30)||ni(c,b,e);}return e}function ni(a,b,c){a.flags|=16384;a={getSnapshot:b,value:c};b=N.updateQueue;null===b?(b={lastEffect:null,stores:null},N.updateQueue=b,b.stores=[a]):(c=b.stores,null===c?b.stores=[a]:c.push(a));}
  	function mi(a,b,c,d){b.value=c;b.getSnapshot=d;oi(b)&&pi(a);}function ki(a,b,c){return c(function(){oi(b)&&pi(a);})}function oi(a){var b=a.getSnapshot;a=a.value;try{var c=b();return !He(a,c)}catch(d){return !0}}function pi(a){var b=Zg(a,1);null!==b&&mh(b,a,1,-1);}
  	function qi(a){var b=ci();"function"===typeof a&&(a=a());b.memoizedState=b.baseState=a;a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ei,lastRenderedState:a};b.queue=a;a=a.dispatch=ri.bind(null,N,a);return [b.memoizedState,a]}
  	function li(a,b,c,d){a={tag:a,create:b,destroy:c,deps:d,next:null};b=N.updateQueue;null===b?(b={lastEffect:null,stores:null},N.updateQueue=b,b.lastEffect=a.next=a):(c=b.lastEffect,null===c?b.lastEffect=a.next=a:(d=c.next,c.next=a,a.next=d,b.lastEffect=a));return a}function si(){return di().memoizedState}function ti(a,b,c,d){var e=ci();N.flags|=a;e.memoizedState=li(1|b,c,void 0,void 0===d?null:d);}
  	function ui(a,b,c,d){var e=di();d=void 0===d?null:d;var f=void 0;if(null!==O){var g=O.memoizedState;f=g.destroy;if(null!==d&&Wh(d,g.deps)){e.memoizedState=li(b,c,f,d);return}}N.flags|=a;e.memoizedState=li(1|b,c,f,d);}function vi(a,b){return ti(8390656,8,a,b)}function ji(a,b){return ui(2048,8,a,b)}function wi(a,b){return ui(4,2,a,b)}function xi(a,b){return ui(4,4,a,b)}
  	function yi(a,b){if("function"===typeof b)return a=a(),b(a),function(){b(null);};if(null!==b&&void 0!==b)return a=a(),b.current=a,function(){b.current=null;}}function zi(a,b,c){c=null!==c&&void 0!==c?c.concat([a]):null;return ui(4,4,yi.bind(null,b,a),c)}function Ai(){}function Bi(a,b){var c=di();b=void 0===b?null:b;var d=c.memoizedState;if(null!==d&&null!==b&&Wh(b,d[1]))return d[0];c.memoizedState=[a,b];return a}
  	function Ci(a,b){var c=di();b=void 0===b?null:b;var d=c.memoizedState;if(null!==d&&null!==b&&Wh(b,d[1]))return d[0];a=a();c.memoizedState=[a,b];return a}function Di(a,b,c){if(0===(Rh&21))return a.baseState&&(a.baseState=!1,Ug=!0),a.memoizedState=c;He(c,b)||(c=yc(),N.lanes|=c,hh|=c,a.baseState=!0);return b}function Ei(a,b){var c=C;C=0!==c&&4>c?c:4;a(!0);var d=Qh.transition;Qh.transition={};try{a(!1),b();}finally{C=c,Qh.transition=d;}}function Fi(){return di().memoizedState}
  	function Gi(a,b,c){var d=lh(a);c={lane:d,action:c,hasEagerState:!1,eagerState:null,next:null};if(Hi(a))Ii(b,c);else if(c=Yg(a,b,c,d),null!==c){var e=L();mh(c,a,d,e);Ji(c,b,d);}}
  	function ri(a,b,c){var d=lh(a),e={lane:d,action:c,hasEagerState:!1,eagerState:null,next:null};if(Hi(a))Ii(b,e);else {var f=a.alternate;if(0===a.lanes&&(null===f||0===f.lanes)&&(f=b.lastRenderedReducer,null!==f))try{var g=b.lastRenderedState,h=f(g,c);e.hasEagerState=!0;e.eagerState=h;if(He(h,g)){var k=b.interleaved;null===k?(e.next=e,Xg(b)):(e.next=k.next,k.next=e);b.interleaved=e;return}}catch(l){}finally{}c=Yg(a,b,e,d);null!==c&&(e=L(),mh(c,a,d,e),Ji(c,b,d));}}
  	function Hi(a){var b=a.alternate;return a===N||null!==b&&b===N}function Ii(a,b){Th=Sh=!0;var c=a.pending;null===c?b.next=b:(b.next=c.next,c.next=b);a.pending=b;}function Ji(a,b,c){if(0!==(c&4194240)){var d=b.lanes;d&=a.pendingLanes;c|=d;b.lanes=c;Cc(a,c);}}
  	var ai={readContext:Vg,useCallback:Q,useContext:Q,useEffect:Q,useImperativeHandle:Q,useInsertionEffect:Q,useLayoutEffect:Q,useMemo:Q,useReducer:Q,useRef:Q,useState:Q,useDebugValue:Q,useDeferredValue:Q,useTransition:Q,useMutableSource:Q,useSyncExternalStore:Q,useId:Q,unstable_isNewReconciler:!1},Yh={readContext:Vg,useCallback:function(a,b){ci().memoizedState=[a,void 0===b?null:b];return a},useContext:Vg,useEffect:vi,useImperativeHandle:function(a,b,c){c=null!==c&&void 0!==c?c.concat([a]):null;return ti(4194308,
  	4,yi.bind(null,b,a),c)},useLayoutEffect:function(a,b){return ti(4194308,4,a,b)},useInsertionEffect:function(a,b){return ti(4,2,a,b)},useMemo:function(a,b){var c=ci();b=void 0===b?null:b;a=a();c.memoizedState=[a,b];return a},useReducer:function(a,b,c){var d=ci();b=void 0!==c?c(b):b;d.memoizedState=d.baseState=b;a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:b};d.queue=a;a=a.dispatch=Gi.bind(null,N,a);return [d.memoizedState,a]},useRef:function(a){var b=
  	ci();a={current:a};return b.memoizedState=a},useState:qi,useDebugValue:Ai,useDeferredValue:function(a){return ci().memoizedState=a},useTransition:function(){var a=qi(!1),b=a[0];a=Ei.bind(null,a[1]);ci().memoizedState=a;return [b,a]},useMutableSource:function(){},useSyncExternalStore:function(a,b,c){var d=N,e=ci();if(I){if(void 0===c)throw Error(p(407));c=c();}else {c=b();if(null===R)throw Error(p(349));0!==(Rh&30)||ni(d,b,c);}e.memoizedState=c;var f={value:c,getSnapshot:b};e.queue=f;vi(ki.bind(null,d,
  	f,a),[a]);d.flags|=2048;li(9,mi.bind(null,d,f,c,b),void 0,null);return c},useId:function(){var a=ci(),b=R.identifierPrefix;if(I){var c=sg;var d=rg;c=(d&~(1<<32-oc(d)-1)).toString(32)+c;b=":"+b+"R"+c;c=Uh++;0<c&&(b+="H"+c.toString(32));b+=":";}else c=Vh++,b=":"+b+"r"+c.toString(32)+":";return a.memoizedState=b},unstable_isNewReconciler:!1},Zh={readContext:Vg,useCallback:Bi,useContext:Vg,useEffect:ji,useImperativeHandle:zi,useInsertionEffect:wi,useLayoutEffect:xi,useMemo:Ci,useReducer:fi,useRef:si,useState:function(){return fi(ei)},
  	useDebugValue:Ai,useDeferredValue:function(a){var b=di();return Di(b,O.memoizedState,a)},useTransition:function(){var a=fi(ei)[0],b=di().memoizedState;return [a,b]},useMutableSource:hi,useSyncExternalStore:ii,useId:Fi,unstable_isNewReconciler:!1},$h={readContext:Vg,useCallback:Bi,useContext:Vg,useEffect:ji,useImperativeHandle:zi,useInsertionEffect:wi,useLayoutEffect:xi,useMemo:Ci,useReducer:gi,useRef:si,useState:function(){return gi(ei)},useDebugValue:Ai,useDeferredValue:function(a){var b=di();return null===
  	O?b.memoizedState=a:Di(b,O.memoizedState,a)},useTransition:function(){var a=gi(ei)[0],b=di().memoizedState;return [a,b]},useMutableSource:hi,useSyncExternalStore:ii,useId:Fi,unstable_isNewReconciler:!1};function Ki(a,b){try{var c="",d=b;do c+=Pa(d),d=d.return;while(d);var e=c;}catch(f){e="\nError generating stack: "+f.message+"\n"+f.stack;}return {value:a,source:b,stack:e,digest:null}}function Li(a,b,c){return {value:a,source:null,stack:null!=c?c:null,digest:null!=b?b:null}}
  	function Mi(a,b){try{console.error(b.value);}catch(c){setTimeout(function(){throw c;});}}var Ni="function"===typeof WeakMap?WeakMap:Map;function Oi(a,b,c){c=ch(-1,c);c.tag=3;c.payload={element:null};var d=b.value;c.callback=function(){Pi||(Pi=!0,Qi=d);Mi(a,b);};return c}
  	function Ri(a,b,c){c=ch(-1,c);c.tag=3;var d=a.type.getDerivedStateFromError;if("function"===typeof d){var e=b.value;c.payload=function(){return d(e)};c.callback=function(){Mi(a,b);};}var f=a.stateNode;null!==f&&"function"===typeof f.componentDidCatch&&(c.callback=function(){Mi(a,b);"function"!==typeof d&&(null===Si?Si=new Set([this]):Si.add(this));var c=b.stack;this.componentDidCatch(b.value,{componentStack:null!==c?c:""});});return c}
  	function Ti(a,b,c){var d=a.pingCache;if(null===d){d=a.pingCache=new Ni;var e=new Set;d.set(b,e);}else e=d.get(b),void 0===e&&(e=new Set,d.set(b,e));e.has(c)||(e.add(c),a=Ui.bind(null,a,b,c),b.then(a,a));}function Vi(a){do{var b;if(b=13===a.tag)b=a.memoizedState,b=null!==b?null!==b.dehydrated?!0:!1:!0;if(b)return a;a=a.return;}while(null!==a);return null}
  	function Wi(a,b,c,d,e){if(0===(a.mode&1))return a===b?a.flags|=65536:(a.flags|=128,c.flags|=131072,c.flags&=-52805,1===c.tag&&(null===c.alternate?c.tag=17:(b=ch(-1,1),b.tag=2,dh(c,b,1))),c.lanes|=1),a;a.flags|=65536;a.lanes=e;return a}var Xi=ua.ReactCurrentOwner,Ug=!1;function Yi(a,b,c,d){b.child=null===a?Ch(b,null,c,d):Bh(b,a.child,c,d);}
  	function Zi(a,b,c,d,e){c=c.render;var f=b.ref;Tg(b,e);d=Xh(a,b,c,d,f,e);c=bi();if(null!==a&&!Ug)return b.updateQueue=a.updateQueue,b.flags&=-2053,a.lanes&=~e,$i(a,b,e);I&&c&&vg(b);b.flags|=1;Yi(a,b,d,e);return b.child}
  	function aj(a,b,c,d,e){if(null===a){var f=c.type;if("function"===typeof f&&!bj(f)&&void 0===f.defaultProps&&null===c.compare&&void 0===c.defaultProps)return b.tag=15,b.type=f,cj(a,b,f,d,e);a=yh(c.type,null,d,b,b.mode,e);a.ref=b.ref;a.return=b;return b.child=a}f=a.child;if(0===(a.lanes&e)){var g=f.memoizedProps;c=c.compare;c=null!==c?c:Ie;if(c(g,d)&&a.ref===b.ref)return $i(a,b,e)}b.flags|=1;a=wh(f,d);a.ref=b.ref;a.return=b;return b.child=a}
  	function cj(a,b,c,d,e){if(null!==a){var f=a.memoizedProps;if(Ie(f,d)&&a.ref===b.ref)if(Ug=!1,b.pendingProps=d=f,0!==(a.lanes&e))0!==(a.flags&131072)&&(Ug=!0);else return b.lanes=a.lanes,$i(a,b,e)}return dj(a,b,c,d,e)}
  	function ej(a,b,c){var d=b.pendingProps,e=d.children,f=null!==a?a.memoizedState:null;if("hidden"===d.mode)if(0===(b.mode&1))b.memoizedState={baseLanes:0,cachePool:null,transitions:null},G(fj,gj),gj|=c;else {if(0===(c&1073741824))return a=null!==f?f.baseLanes|c:c,b.lanes=b.childLanes=1073741824,b.memoizedState={baseLanes:a,cachePool:null,transitions:null},b.updateQueue=null,G(fj,gj),gj|=a,null;b.memoizedState={baseLanes:0,cachePool:null,transitions:null};d=null!==f?f.baseLanes:c;G(fj,gj);gj|=d;}else null!==
  	f?(d=f.baseLanes|c,b.memoizedState=null):d=c,G(fj,gj),gj|=d;Yi(a,b,e,c);return b.child}function hj(a,b){var c=b.ref;if(null===a&&null!==c||null!==a&&a.ref!==c)b.flags|=512,b.flags|=2097152;}function dj(a,b,c,d,e){var f=Zf(c)?Xf:H.current;f=Yf(b,f);Tg(b,e);c=Xh(a,b,c,d,f,e);d=bi();if(null!==a&&!Ug)return b.updateQueue=a.updateQueue,b.flags&=-2053,a.lanes&=~e,$i(a,b,e);I&&d&&vg(b);b.flags|=1;Yi(a,b,c,e);return b.child}
  	function ij(a,b,c,d,e){if(Zf(c)){var f=!0;cg(b);}else f=!1;Tg(b,e);if(null===b.stateNode)jj(a,b),ph(b,c,d),rh(b,c,d,e),d=!0;else if(null===a){var g=b.stateNode,h=b.memoizedProps;g.props=h;var k=g.context,l=c.contextType;"object"===typeof l&&null!==l?l=Vg(l):(l=Zf(c)?Xf:H.current,l=Yf(b,l));var m=c.getDerivedStateFromProps,q="function"===typeof m||"function"===typeof g.getSnapshotBeforeUpdate;q||"function"!==typeof g.UNSAFE_componentWillReceiveProps&&"function"!==typeof g.componentWillReceiveProps||
  	(h!==d||k!==l)&&qh(b,g,d,l);$g=!1;var r=b.memoizedState;g.state=r;gh(b,d,g,e);k=b.memoizedState;h!==d||r!==k||Wf.current||$g?("function"===typeof m&&(kh(b,c,m,d),k=b.memoizedState),(h=$g||oh(b,c,h,d,r,k,l))?(q||"function"!==typeof g.UNSAFE_componentWillMount&&"function"!==typeof g.componentWillMount||("function"===typeof g.componentWillMount&&g.componentWillMount(),"function"===typeof g.UNSAFE_componentWillMount&&g.UNSAFE_componentWillMount()),"function"===typeof g.componentDidMount&&(b.flags|=4194308)):
  	("function"===typeof g.componentDidMount&&(b.flags|=4194308),b.memoizedProps=d,b.memoizedState=k),g.props=d,g.state=k,g.context=l,d=h):("function"===typeof g.componentDidMount&&(b.flags|=4194308),d=!1);}else {g=b.stateNode;bh(a,b);h=b.memoizedProps;l=b.type===b.elementType?h:Lg(b.type,h);g.props=l;q=b.pendingProps;r=g.context;k=c.contextType;"object"===typeof k&&null!==k?k=Vg(k):(k=Zf(c)?Xf:H.current,k=Yf(b,k));var y=c.getDerivedStateFromProps;(m="function"===typeof y||"function"===typeof g.getSnapshotBeforeUpdate)||
  	"function"!==typeof g.UNSAFE_componentWillReceiveProps&&"function"!==typeof g.componentWillReceiveProps||(h!==q||r!==k)&&qh(b,g,d,k);$g=!1;r=b.memoizedState;g.state=r;gh(b,d,g,e);var n=b.memoizedState;h!==q||r!==n||Wf.current||$g?("function"===typeof y&&(kh(b,c,y,d),n=b.memoizedState),(l=$g||oh(b,c,l,d,r,n,k)||!1)?(m||"function"!==typeof g.UNSAFE_componentWillUpdate&&"function"!==typeof g.componentWillUpdate||("function"===typeof g.componentWillUpdate&&g.componentWillUpdate(d,n,k),"function"===typeof g.UNSAFE_componentWillUpdate&&
  	g.UNSAFE_componentWillUpdate(d,n,k)),"function"===typeof g.componentDidUpdate&&(b.flags|=4),"function"===typeof g.getSnapshotBeforeUpdate&&(b.flags|=1024)):("function"!==typeof g.componentDidUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=4),"function"!==typeof g.getSnapshotBeforeUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=1024),b.memoizedProps=d,b.memoizedState=n),g.props=d,g.state=n,g.context=k,d=l):("function"!==typeof g.componentDidUpdate||h===a.memoizedProps&&r===
  	a.memoizedState||(b.flags|=4),"function"!==typeof g.getSnapshotBeforeUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=1024),d=!1);}return kj(a,b,c,d,f,e)}
  	function kj(a,b,c,d,e,f){hj(a,b);var g=0!==(b.flags&128);if(!d&&!g)return e&&dg(b,c,!1),$i(a,b,f);d=b.stateNode;Xi.current=b;var h=g&&"function"!==typeof c.getDerivedStateFromError?null:d.render();b.flags|=1;null!==a&&g?(b.child=Bh(b,a.child,null,f),b.child=Bh(b,null,h,f)):Yi(a,b,h,f);b.memoizedState=d.state;e&&dg(b,c,!0);return b.child}function lj(a){var b=a.stateNode;b.pendingContext?ag(a,b.pendingContext,b.pendingContext!==b.context):b.context&&ag(a,b.context,!1);Ih(a,b.containerInfo);}
  	function mj(a,b,c,d,e){Ig();Jg(e);b.flags|=256;Yi(a,b,c,d);return b.child}var nj={dehydrated:null,treeContext:null,retryLane:0};function oj(a){return {baseLanes:a,cachePool:null,transitions:null}}
  	function pj(a,b,c){var d=b.pendingProps,e=M.current,f=!1,g=0!==(b.flags&128),h;(h=g)||(h=null!==a&&null===a.memoizedState?!1:0!==(e&2));if(h)f=!0,b.flags&=-129;else if(null===a||null!==a.memoizedState)e|=1;G(M,e&1);if(null===a){Eg(b);a=b.memoizedState;if(null!==a&&(a=a.dehydrated,null!==a))return 0===(b.mode&1)?b.lanes=1:"$!"===a.data?b.lanes=8:b.lanes=1073741824,null;g=d.children;a=d.fallback;return f?(d=b.mode,f=b.child,g={mode:"hidden",children:g},0===(d&1)&&null!==f?(f.childLanes=0,f.pendingProps=
  	g):f=qj(g,d,0,null),a=Ah(a,d,c,null),f.return=b,a.return=b,f.sibling=a,b.child=f,b.child.memoizedState=oj(c),b.memoizedState=nj,a):rj(b,g)}e=a.memoizedState;if(null!==e&&(h=e.dehydrated,null!==h))return sj(a,b,g,d,h,e,c);if(f){f=d.fallback;g=b.mode;e=a.child;h=e.sibling;var k={mode:"hidden",children:d.children};0===(g&1)&&b.child!==e?(d=b.child,d.childLanes=0,d.pendingProps=k,b.deletions=null):(d=wh(e,k),d.subtreeFlags=e.subtreeFlags&14680064);null!==h?f=wh(h,f):(f=Ah(f,g,c,null),f.flags|=2);f.return=
  	b;d.return=b;d.sibling=f;b.child=d;d=f;f=b.child;g=a.child.memoizedState;g=null===g?oj(c):{baseLanes:g.baseLanes|c,cachePool:null,transitions:g.transitions};f.memoizedState=g;f.childLanes=a.childLanes&~c;b.memoizedState=nj;return d}f=a.child;a=f.sibling;d=wh(f,{mode:"visible",children:d.children});0===(b.mode&1)&&(d.lanes=c);d.return=b;d.sibling=null;null!==a&&(c=b.deletions,null===c?(b.deletions=[a],b.flags|=16):c.push(a));b.child=d;b.memoizedState=null;return d}
  	function rj(a,b){b=qj({mode:"visible",children:b},a.mode,0,null);b.return=a;return a.child=b}function tj(a,b,c,d){null!==d&&Jg(d);Bh(b,a.child,null,c);a=rj(b,b.pendingProps.children);a.flags|=2;b.memoizedState=null;return a}
  	function sj(a,b,c,d,e,f,g){if(c){if(b.flags&256)return b.flags&=-257,d=Li(Error(p(422))),tj(a,b,g,d);if(null!==b.memoizedState)return b.child=a.child,b.flags|=128,null;f=d.fallback;e=b.mode;d=qj({mode:"visible",children:d.children},e,0,null);f=Ah(f,e,g,null);f.flags|=2;d.return=b;f.return=b;d.sibling=f;b.child=d;0!==(b.mode&1)&&Bh(b,a.child,null,g);b.child.memoizedState=oj(g);b.memoizedState=nj;return f}if(0===(b.mode&1))return tj(a,b,g,null);if("$!"===e.data){d=e.nextSibling&&e.nextSibling.dataset;
  	if(d)var h=d.dgst;d=h;f=Error(p(419));d=Li(f,d,void 0);return tj(a,b,g,d)}h=0!==(g&a.childLanes);if(Ug||h){d=R;if(null!==d){switch(g&-g){case 4:e=2;break;case 16:e=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:e=32;break;case 536870912:e=268435456;break;default:e=0;}e=0!==(e&(d.suspendedLanes|g))?0:e;
  	0!==e&&e!==f.retryLane&&(f.retryLane=e,Zg(a,e),mh(d,a,e,-1));}uj();d=Li(Error(p(421)));return tj(a,b,g,d)}if("$?"===e.data)return b.flags|=128,b.child=a.child,b=vj.bind(null,a),e._reactRetry=b,null;a=f.treeContext;yg=Lf(e.nextSibling);xg=b;I=!0;zg=null;null!==a&&(og[pg++]=rg,og[pg++]=sg,og[pg++]=qg,rg=a.id,sg=a.overflow,qg=b);b=rj(b,d.children);b.flags|=4096;return b}function wj(a,b,c){a.lanes|=b;var d=a.alternate;null!==d&&(d.lanes|=b);Sg(a.return,b,c);}
  	function xj(a,b,c,d,e){var f=a.memoizedState;null===f?a.memoizedState={isBackwards:b,rendering:null,renderingStartTime:0,last:d,tail:c,tailMode:e}:(f.isBackwards=b,f.rendering=null,f.renderingStartTime=0,f.last=d,f.tail=c,f.tailMode=e);}
  	function yj(a,b,c){var d=b.pendingProps,e=d.revealOrder,f=d.tail;Yi(a,b,d.children,c);d=M.current;if(0!==(d&2))d=d&1|2,b.flags|=128;else {if(null!==a&&0!==(a.flags&128))a:for(a=b.child;null!==a;){if(13===a.tag)null!==a.memoizedState&&wj(a,c,b);else if(19===a.tag)wj(a,c,b);else if(null!==a.child){a.child.return=a;a=a.child;continue}if(a===b)break a;for(;null===a.sibling;){if(null===a.return||a.return===b)break a;a=a.return;}a.sibling.return=a.return;a=a.sibling;}d&=1;}G(M,d);if(0===(b.mode&1))b.memoizedState=
  	null;else switch(e){case "forwards":c=b.child;for(e=null;null!==c;)a=c.alternate,null!==a&&null===Mh(a)&&(e=c),c=c.sibling;c=e;null===c?(e=b.child,b.child=null):(e=c.sibling,c.sibling=null);xj(b,!1,e,c,f);break;case "backwards":c=null;e=b.child;for(b.child=null;null!==e;){a=e.alternate;if(null!==a&&null===Mh(a)){b.child=e;break}a=e.sibling;e.sibling=c;c=e;e=a;}xj(b,!0,c,null,f);break;case "together":xj(b,!1,null,null,void 0);break;default:b.memoizedState=null;}return b.child}
  	function jj(a,b){0===(b.mode&1)&&null!==a&&(a.alternate=null,b.alternate=null,b.flags|=2);}function $i(a,b,c){null!==a&&(b.dependencies=a.dependencies);hh|=b.lanes;if(0===(c&b.childLanes))return null;if(null!==a&&b.child!==a.child)throw Error(p(153));if(null!==b.child){a=b.child;c=wh(a,a.pendingProps);b.child=c;for(c.return=b;null!==a.sibling;)a=a.sibling,c=c.sibling=wh(a,a.pendingProps),c.return=b;c.sibling=null;}return b.child}
  	function zj(a,b,c){switch(b.tag){case 3:lj(b);Ig();break;case 5:Kh(b);break;case 1:Zf(b.type)&&cg(b);break;case 4:Ih(b,b.stateNode.containerInfo);break;case 10:var d=b.type._context,e=b.memoizedProps.value;G(Mg,d._currentValue);d._currentValue=e;break;case 13:d=b.memoizedState;if(null!==d){if(null!==d.dehydrated)return G(M,M.current&1),b.flags|=128,null;if(0!==(c&b.child.childLanes))return pj(a,b,c);G(M,M.current&1);a=$i(a,b,c);return null!==a?a.sibling:null}G(M,M.current&1);break;case 19:d=0!==(c&
  	b.childLanes);if(0!==(a.flags&128)){if(d)return yj(a,b,c);b.flags|=128;}e=b.memoizedState;null!==e&&(e.rendering=null,e.tail=null,e.lastEffect=null);G(M,M.current);if(d)break;else return null;case 22:case 23:return b.lanes=0,ej(a,b,c)}return $i(a,b,c)}var Aj,Bj,Cj,Dj;
  	Aj=function(a,b){for(var c=b.child;null!==c;){if(5===c.tag||6===c.tag)a.appendChild(c.stateNode);else if(4!==c.tag&&null!==c.child){c.child.return=c;c=c.child;continue}if(c===b)break;for(;null===c.sibling;){if(null===c.return||c.return===b)return;c=c.return;}c.sibling.return=c.return;c=c.sibling;}};Bj=function(){};
  	Cj=function(a,b,c,d){var e=a.memoizedProps;if(e!==d){a=b.stateNode;Hh(Eh.current);var f=null;switch(c){case "input":e=Ya(a,e);d=Ya(a,d);f=[];break;case "select":e=A({},e,{value:void 0});d=A({},d,{value:void 0});f=[];break;case "textarea":e=gb(a,e);d=gb(a,d);f=[];break;default:"function"!==typeof e.onClick&&"function"===typeof d.onClick&&(a.onclick=Bf);}ub(c,d);var g;c=null;for(l in e)if(!d.hasOwnProperty(l)&&e.hasOwnProperty(l)&&null!=e[l])if("style"===l){var h=e[l];for(g in h)h.hasOwnProperty(g)&&
  	(c||(c={}),c[g]="");}else "dangerouslySetInnerHTML"!==l&&"children"!==l&&"suppressContentEditableWarning"!==l&&"suppressHydrationWarning"!==l&&"autoFocus"!==l&&(ea.hasOwnProperty(l)?f||(f=[]):(f=f||[]).push(l,null));for(l in d){var k=d[l];h=null!=e?e[l]:void 0;if(d.hasOwnProperty(l)&&k!==h&&(null!=k||null!=h))if("style"===l)if(h){for(g in h)!h.hasOwnProperty(g)||k&&k.hasOwnProperty(g)||(c||(c={}),c[g]="");for(g in k)k.hasOwnProperty(g)&&h[g]!==k[g]&&(c||(c={}),c[g]=k[g]);}else c||(f||(f=[]),f.push(l,
  	c)),c=k;else "dangerouslySetInnerHTML"===l?(k=k?k.__html:void 0,h=h?h.__html:void 0,null!=k&&h!==k&&(f=f||[]).push(l,k)):"children"===l?"string"!==typeof k&&"number"!==typeof k||(f=f||[]).push(l,""+k):"suppressContentEditableWarning"!==l&&"suppressHydrationWarning"!==l&&(ea.hasOwnProperty(l)?(null!=k&&"onScroll"===l&&D("scroll",a),f||h===k||(f=[])):(f=f||[]).push(l,k));}c&&(f=f||[]).push("style",c);var l=f;if(b.updateQueue=l)b.flags|=4;}};Dj=function(a,b,c,d){c!==d&&(b.flags|=4);};
  	function Ej(a,b){if(!I)switch(a.tailMode){case "hidden":b=a.tail;for(var c=null;null!==b;)null!==b.alternate&&(c=b),b=b.sibling;null===c?a.tail=null:c.sibling=null;break;case "collapsed":c=a.tail;for(var d=null;null!==c;)null!==c.alternate&&(d=c),c=c.sibling;null===d?b||null===a.tail?a.tail=null:a.tail.sibling=null:d.sibling=null;}}
  	function S(a){var b=null!==a.alternate&&a.alternate.child===a.child,c=0,d=0;if(b)for(var e=a.child;null!==e;)c|=e.lanes|e.childLanes,d|=e.subtreeFlags&14680064,d|=e.flags&14680064,e.return=a,e=e.sibling;else for(e=a.child;null!==e;)c|=e.lanes|e.childLanes,d|=e.subtreeFlags,d|=e.flags,e.return=a,e=e.sibling;a.subtreeFlags|=d;a.childLanes=c;return b}
  	function Fj(a,b,c){var d=b.pendingProps;wg(b);switch(b.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return S(b),null;case 1:return Zf(b.type)&&$f(),S(b),null;case 3:d=b.stateNode;Jh();E(Wf);E(H);Oh();d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null);if(null===a||null===a.child)Gg(b)?b.flags|=4:null===a||a.memoizedState.isDehydrated&&0===(b.flags&256)||(b.flags|=1024,null!==zg&&(Gj(zg),zg=null));Bj(a,b);S(b);return null;case 5:Lh(b);var e=Hh(Gh.current);
  	c=b.type;if(null!==a&&null!=b.stateNode)Cj(a,b,c,d,e),a.ref!==b.ref&&(b.flags|=512,b.flags|=2097152);else {if(!d){if(null===b.stateNode)throw Error(p(166));S(b);return null}a=Hh(Eh.current);if(Gg(b)){d=b.stateNode;c=b.type;var f=b.memoizedProps;d[Of]=b;d[Pf]=f;a=0!==(b.mode&1);switch(c){case "dialog":D("cancel",d);D("close",d);break;case "iframe":case "object":case "embed":D("load",d);break;case "video":case "audio":for(e=0;e<lf.length;e++)D(lf[e],d);break;case "source":D("error",d);break;case "img":case "image":case "link":D("error",
  	d);D("load",d);break;case "details":D("toggle",d);break;case "input":Za(d,f);D("invalid",d);break;case "select":d._wrapperState={wasMultiple:!!f.multiple};D("invalid",d);break;case "textarea":hb(d,f),D("invalid",d);}ub(c,f);e=null;for(var g in f)if(f.hasOwnProperty(g)){var h=f[g];"children"===g?"string"===typeof h?d.textContent!==h&&(!0!==f.suppressHydrationWarning&&Af(d.textContent,h,a),e=["children",h]):"number"===typeof h&&d.textContent!==""+h&&(!0!==f.suppressHydrationWarning&&Af(d.textContent,
  	h,a),e=["children",""+h]):ea.hasOwnProperty(g)&&null!=h&&"onScroll"===g&&D("scroll",d);}switch(c){case "input":Va(d);db(d,f,!0);break;case "textarea":Va(d);jb(d);break;case "select":case "option":break;default:"function"===typeof f.onClick&&(d.onclick=Bf);}d=e;b.updateQueue=d;null!==d&&(b.flags|=4);}else {g=9===e.nodeType?e:e.ownerDocument;"http://www.w3.org/1999/xhtml"===a&&(a=kb(c));"http://www.w3.org/1999/xhtml"===a?"script"===c?(a=g.createElement("div"),a.innerHTML="<script>\x3c/script>",a=a.removeChild(a.firstChild)):
  	"string"===typeof d.is?a=g.createElement(c,{is:d.is}):(a=g.createElement(c),"select"===c&&(g=a,d.multiple?g.multiple=!0:d.size&&(g.size=d.size))):a=g.createElementNS(a,c);a[Of]=b;a[Pf]=d;Aj(a,b,!1,!1);b.stateNode=a;a:{g=vb(c,d);switch(c){case "dialog":D("cancel",a);D("close",a);e=d;break;case "iframe":case "object":case "embed":D("load",a);e=d;break;case "video":case "audio":for(e=0;e<lf.length;e++)D(lf[e],a);e=d;break;case "source":D("error",a);e=d;break;case "img":case "image":case "link":D("error",
  	a);D("load",a);e=d;break;case "details":D("toggle",a);e=d;break;case "input":Za(a,d);e=Ya(a,d);D("invalid",a);break;case "option":e=d;break;case "select":a._wrapperState={wasMultiple:!!d.multiple};e=A({},d,{value:void 0});D("invalid",a);break;case "textarea":hb(a,d);e=gb(a,d);D("invalid",a);break;default:e=d;}ub(c,e);h=e;for(f in h)if(h.hasOwnProperty(f)){var k=h[f];"style"===f?sb(a,k):"dangerouslySetInnerHTML"===f?(k=k?k.__html:void 0,null!=k&&nb(a,k)):"children"===f?"string"===typeof k?("textarea"!==
  	c||""!==k)&&ob(a,k):"number"===typeof k&&ob(a,""+k):"suppressContentEditableWarning"!==f&&"suppressHydrationWarning"!==f&&"autoFocus"!==f&&(ea.hasOwnProperty(f)?null!=k&&"onScroll"===f&&D("scroll",a):null!=k&&ta(a,f,k,g));}switch(c){case "input":Va(a);db(a,d,!1);break;case "textarea":Va(a);jb(a);break;case "option":null!=d.value&&a.setAttribute("value",""+Sa(d.value));break;case "select":a.multiple=!!d.multiple;f=d.value;null!=f?fb(a,!!d.multiple,f,!1):null!=d.defaultValue&&fb(a,!!d.multiple,d.defaultValue,
  	!0);break;default:"function"===typeof e.onClick&&(a.onclick=Bf);}switch(c){case "button":case "input":case "select":case "textarea":d=!!d.autoFocus;break a;case "img":d=!0;break a;default:d=!1;}}d&&(b.flags|=4);}null!==b.ref&&(b.flags|=512,b.flags|=2097152);}S(b);return null;case 6:if(a&&null!=b.stateNode)Dj(a,b,a.memoizedProps,d);else {if("string"!==typeof d&&null===b.stateNode)throw Error(p(166));c=Hh(Gh.current);Hh(Eh.current);if(Gg(b)){d=b.stateNode;c=b.memoizedProps;d[Of]=b;if(f=d.nodeValue!==c)if(a=
  	xg,null!==a)switch(a.tag){case 3:Af(d.nodeValue,c,0!==(a.mode&1));break;case 5:!0!==a.memoizedProps.suppressHydrationWarning&&Af(d.nodeValue,c,0!==(a.mode&1));}f&&(b.flags|=4);}else d=(9===c.nodeType?c:c.ownerDocument).createTextNode(d),d[Of]=b,b.stateNode=d;}S(b);return null;case 13:E(M);d=b.memoizedState;if(null===a||null!==a.memoizedState&&null!==a.memoizedState.dehydrated){if(I&&null!==yg&&0!==(b.mode&1)&&0===(b.flags&128))Hg(),Ig(),b.flags|=98560,f=!1;else if(f=Gg(b),null!==d&&null!==d.dehydrated){if(null===
  	a){if(!f)throw Error(p(318));f=b.memoizedState;f=null!==f?f.dehydrated:null;if(!f)throw Error(p(317));f[Of]=b;}else Ig(),0===(b.flags&128)&&(b.memoizedState=null),b.flags|=4;S(b);f=!1;}else null!==zg&&(Gj(zg),zg=null),f=!0;if(!f)return b.flags&65536?b:null}if(0!==(b.flags&128))return b.lanes=c,b;d=null!==d;d!==(null!==a&&null!==a.memoizedState)&&d&&(b.child.flags|=8192,0!==(b.mode&1)&&(null===a||0!==(M.current&1)?0===T&&(T=3):uj()));null!==b.updateQueue&&(b.flags|=4);S(b);return null;case 4:return Jh(),
  	Bj(a,b),null===a&&sf(b.stateNode.containerInfo),S(b),null;case 10:return Rg(b.type._context),S(b),null;case 17:return Zf(b.type)&&$f(),S(b),null;case 19:E(M);f=b.memoizedState;if(null===f)return S(b),null;d=0!==(b.flags&128);g=f.rendering;if(null===g)if(d)Ej(f,!1);else {if(0!==T||null!==a&&0!==(a.flags&128))for(a=b.child;null!==a;){g=Mh(a);if(null!==g){b.flags|=128;Ej(f,!1);d=g.updateQueue;null!==d&&(b.updateQueue=d,b.flags|=4);b.subtreeFlags=0;d=c;for(c=b.child;null!==c;)f=c,a=d,f.flags&=14680066,
  	g=f.alternate,null===g?(f.childLanes=0,f.lanes=a,f.child=null,f.subtreeFlags=0,f.memoizedProps=null,f.memoizedState=null,f.updateQueue=null,f.dependencies=null,f.stateNode=null):(f.childLanes=g.childLanes,f.lanes=g.lanes,f.child=g.child,f.subtreeFlags=0,f.deletions=null,f.memoizedProps=g.memoizedProps,f.memoizedState=g.memoizedState,f.updateQueue=g.updateQueue,f.type=g.type,a=g.dependencies,f.dependencies=null===a?null:{lanes:a.lanes,firstContext:a.firstContext}),c=c.sibling;G(M,M.current&1|2);return b.child}a=
  	a.sibling;}null!==f.tail&&B()>Hj&&(b.flags|=128,d=!0,Ej(f,!1),b.lanes=4194304);}else {if(!d)if(a=Mh(g),null!==a){if(b.flags|=128,d=!0,c=a.updateQueue,null!==c&&(b.updateQueue=c,b.flags|=4),Ej(f,!0),null===f.tail&&"hidden"===f.tailMode&&!g.alternate&&!I)return S(b),null}else 2*B()-f.renderingStartTime>Hj&&1073741824!==c&&(b.flags|=128,d=!0,Ej(f,!1),b.lanes=4194304);f.isBackwards?(g.sibling=b.child,b.child=g):(c=f.last,null!==c?c.sibling=g:b.child=g,f.last=g);}if(null!==f.tail)return b=f.tail,f.rendering=
  	b,f.tail=b.sibling,f.renderingStartTime=B(),b.sibling=null,c=M.current,G(M,d?c&1|2:c&1),b;S(b);return null;case 22:case 23:return Ij(),d=null!==b.memoizedState,null!==a&&null!==a.memoizedState!==d&&(b.flags|=8192),d&&0!==(b.mode&1)?0!==(gj&1073741824)&&(S(b),b.subtreeFlags&6&&(b.flags|=8192)):S(b),null;case 24:return null;case 25:return null}throw Error(p(156,b.tag));}
  	function Jj(a,b){wg(b);switch(b.tag){case 1:return Zf(b.type)&&$f(),a=b.flags,a&65536?(b.flags=a&-65537|128,b):null;case 3:return Jh(),E(Wf),E(H),Oh(),a=b.flags,0!==(a&65536)&&0===(a&128)?(b.flags=a&-65537|128,b):null;case 5:return Lh(b),null;case 13:E(M);a=b.memoizedState;if(null!==a&&null!==a.dehydrated){if(null===b.alternate)throw Error(p(340));Ig();}a=b.flags;return a&65536?(b.flags=a&-65537|128,b):null;case 19:return E(M),null;case 4:return Jh(),null;case 10:return Rg(b.type._context),null;case 22:case 23:return Ij(),
  	null;case 24:return null;default:return null}}var Kj=!1,U=!1,Lj="function"===typeof WeakSet?WeakSet:Set,V=null;function Mj(a,b){var c=a.ref;if(null!==c)if("function"===typeof c)try{c(null);}catch(d){W(a,b,d);}else c.current=null;}function Nj(a,b,c){try{c();}catch(d){W(a,b,d);}}var Oj=!1;
  	function Pj(a,b){Cf=dd;a=Me();if(Ne(a)){if("selectionStart"in a)var c={start:a.selectionStart,end:a.selectionEnd};else a:{c=(c=a.ownerDocument)&&c.defaultView||window;var d=c.getSelection&&c.getSelection();if(d&&0!==d.rangeCount){c=d.anchorNode;var e=d.anchorOffset,f=d.focusNode;d=d.focusOffset;try{c.nodeType,f.nodeType;}catch(F){c=null;break a}var g=0,h=-1,k=-1,l=0,m=0,q=a,r=null;b:for(;;){for(var y;;){q!==c||0!==e&&3!==q.nodeType||(h=g+e);q!==f||0!==d&&3!==q.nodeType||(k=g+d);3===q.nodeType&&(g+=
  	q.nodeValue.length);if(null===(y=q.firstChild))break;r=q;q=y;}for(;;){if(q===a)break b;r===c&&++l===e&&(h=g);r===f&&++m===d&&(k=g);if(null!==(y=q.nextSibling))break;q=r;r=q.parentNode;}q=y;}c=-1===h||-1===k?null:{start:h,end:k};}else c=null;}c=c||{start:0,end:0};}else c=null;Df={focusedElem:a,selectionRange:c};dd=!1;for(V=b;null!==V;)if(b=V,a=b.child,0!==(b.subtreeFlags&1028)&&null!==a)a.return=b,V=a;else for(;null!==V;){b=V;try{var n=b.alternate;if(0!==(b.flags&1024))switch(b.tag){case 0:case 11:case 15:break;
  	case 1:if(null!==n){var t=n.memoizedProps,J=n.memoizedState,x=b.stateNode,w=x.getSnapshotBeforeUpdate(b.elementType===b.type?t:Lg(b.type,t),J);x.__reactInternalSnapshotBeforeUpdate=w;}break;case 3:var u=b.stateNode.containerInfo;1===u.nodeType?u.textContent="":9===u.nodeType&&u.documentElement&&u.removeChild(u.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(p(163));}}catch(F){W(b,b.return,F);}a=b.sibling;if(null!==a){a.return=b.return;V=a;break}V=b.return;}n=Oj;Oj=!1;return n}
  	function Qj(a,b,c){var d=b.updateQueue;d=null!==d?d.lastEffect:null;if(null!==d){var e=d=d.next;do{if((e.tag&a)===a){var f=e.destroy;e.destroy=void 0;void 0!==f&&Nj(b,c,f);}e=e.next;}while(e!==d)}}function Rj(a,b){b=b.updateQueue;b=null!==b?b.lastEffect:null;if(null!==b){var c=b=b.next;do{if((c.tag&a)===a){var d=c.create;c.destroy=d();}c=c.next;}while(c!==b)}}function Sj(a){var b=a.ref;if(null!==b){var c=a.stateNode;switch(a.tag){case 5:a=c;break;default:a=c;}"function"===typeof b?b(a):b.current=a;}}
  	function Tj(a){var b=a.alternate;null!==b&&(a.alternate=null,Tj(b));a.child=null;a.deletions=null;a.sibling=null;5===a.tag&&(b=a.stateNode,null!==b&&(delete b[Of],delete b[Pf],delete b[of],delete b[Qf],delete b[Rf]));a.stateNode=null;a.return=null;a.dependencies=null;a.memoizedProps=null;a.memoizedState=null;a.pendingProps=null;a.stateNode=null;a.updateQueue=null;}function Uj(a){return 5===a.tag||3===a.tag||4===a.tag}
  	function Vj(a){a:for(;;){for(;null===a.sibling;){if(null===a.return||Uj(a.return))return null;a=a.return;}a.sibling.return=a.return;for(a=a.sibling;5!==a.tag&&6!==a.tag&&18!==a.tag;){if(a.flags&2)continue a;if(null===a.child||4===a.tag)continue a;else a.child.return=a,a=a.child;}if(!(a.flags&2))return a.stateNode}}
  	function Wj(a,b,c){var d=a.tag;if(5===d||6===d)a=a.stateNode,b?8===c.nodeType?c.parentNode.insertBefore(a,b):c.insertBefore(a,b):(8===c.nodeType?(b=c.parentNode,b.insertBefore(a,c)):(b=c,b.appendChild(a)),c=c._reactRootContainer,null!==c&&void 0!==c||null!==b.onclick||(b.onclick=Bf));else if(4!==d&&(a=a.child,null!==a))for(Wj(a,b,c),a=a.sibling;null!==a;)Wj(a,b,c),a=a.sibling;}
  	function Xj(a,b,c){var d=a.tag;if(5===d||6===d)a=a.stateNode,b?c.insertBefore(a,b):c.appendChild(a);else if(4!==d&&(a=a.child,null!==a))for(Xj(a,b,c),a=a.sibling;null!==a;)Xj(a,b,c),a=a.sibling;}var X=null,Yj=!1;function Zj(a,b,c){for(c=c.child;null!==c;)ak(a,b,c),c=c.sibling;}
  	function ak(a,b,c){if(lc&&"function"===typeof lc.onCommitFiberUnmount)try{lc.onCommitFiberUnmount(kc,c);}catch(h){}switch(c.tag){case 5:U||Mj(c,b);case 6:var d=X,e=Yj;X=null;Zj(a,b,c);X=d;Yj=e;null!==X&&(Yj?(a=X,c=c.stateNode,8===a.nodeType?a.parentNode.removeChild(c):a.removeChild(c)):X.removeChild(c.stateNode));break;case 18:null!==X&&(Yj?(a=X,c=c.stateNode,8===a.nodeType?Kf(a.parentNode,c):1===a.nodeType&&Kf(a,c),bd(a)):Kf(X,c.stateNode));break;case 4:d=X;e=Yj;X=c.stateNode.containerInfo;Yj=!0;
  	Zj(a,b,c);X=d;Yj=e;break;case 0:case 11:case 14:case 15:if(!U&&(d=c.updateQueue,null!==d&&(d=d.lastEffect,null!==d))){e=d=d.next;do{var f=e,g=f.destroy;f=f.tag;void 0!==g&&(0!==(f&2)?Nj(c,b,g):0!==(f&4)&&Nj(c,b,g));e=e.next;}while(e!==d)}Zj(a,b,c);break;case 1:if(!U&&(Mj(c,b),d=c.stateNode,"function"===typeof d.componentWillUnmount))try{d.props=c.memoizedProps,d.state=c.memoizedState,d.componentWillUnmount();}catch(h){W(c,b,h);}Zj(a,b,c);break;case 21:Zj(a,b,c);break;case 22:c.mode&1?(U=(d=U)||null!==
  	c.memoizedState,Zj(a,b,c),U=d):Zj(a,b,c);break;default:Zj(a,b,c);}}function bk(a){var b=a.updateQueue;if(null!==b){a.updateQueue=null;var c=a.stateNode;null===c&&(c=a.stateNode=new Lj);b.forEach(function(b){var d=ck.bind(null,a,b);c.has(b)||(c.add(b),b.then(d,d));});}}
  	function dk(a,b){var c=b.deletions;if(null!==c)for(var d=0;d<c.length;d++){var e=c[d];try{var f=a,g=b,h=g;a:for(;null!==h;){switch(h.tag){case 5:X=h.stateNode;Yj=!1;break a;case 3:X=h.stateNode.containerInfo;Yj=!0;break a;case 4:X=h.stateNode.containerInfo;Yj=!0;break a}h=h.return;}if(null===X)throw Error(p(160));ak(f,g,e);X=null;Yj=!1;var k=e.alternate;null!==k&&(k.return=null);e.return=null;}catch(l){W(e,b,l);}}if(b.subtreeFlags&12854)for(b=b.child;null!==b;)ek(b,a),b=b.sibling;}
  	function ek(a,b){var c=a.alternate,d=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:dk(b,a);fk(a);if(d&4){try{Qj(3,a,a.return),Rj(3,a);}catch(t){W(a,a.return,t);}try{Qj(5,a,a.return);}catch(t){W(a,a.return,t);}}break;case 1:dk(b,a);fk(a);d&512&&null!==c&&Mj(c,c.return);break;case 5:dk(b,a);fk(a);d&512&&null!==c&&Mj(c,c.return);if(a.flags&32){var e=a.stateNode;try{ob(e,"");}catch(t){W(a,a.return,t);}}if(d&4&&(e=a.stateNode,null!=e)){var f=a.memoizedProps,g=null!==c?c.memoizedProps:f,h=a.type,k=a.updateQueue;
  	a.updateQueue=null;if(null!==k)try{"input"===h&&"radio"===f.type&&null!=f.name&&ab(e,f);vb(h,g);var l=vb(h,f);for(g=0;g<k.length;g+=2){var m=k[g],q=k[g+1];"style"===m?sb(e,q):"dangerouslySetInnerHTML"===m?nb(e,q):"children"===m?ob(e,q):ta(e,m,q,l);}switch(h){case "input":bb(e,f);break;case "textarea":ib(e,f);break;case "select":var r=e._wrapperState.wasMultiple;e._wrapperState.wasMultiple=!!f.multiple;var y=f.value;null!=y?fb(e,!!f.multiple,y,!1):r!==!!f.multiple&&(null!=f.defaultValue?fb(e,!!f.multiple,
  	f.defaultValue,!0):fb(e,!!f.multiple,f.multiple?[]:"",!1));}e[Pf]=f;}catch(t){W(a,a.return,t);}}break;case 6:dk(b,a);fk(a);if(d&4){if(null===a.stateNode)throw Error(p(162));e=a.stateNode;f=a.memoizedProps;try{e.nodeValue=f;}catch(t){W(a,a.return,t);}}break;case 3:dk(b,a);fk(a);if(d&4&&null!==c&&c.memoizedState.isDehydrated)try{bd(b.containerInfo);}catch(t){W(a,a.return,t);}break;case 4:dk(b,a);fk(a);break;case 13:dk(b,a);fk(a);e=a.child;e.flags&8192&&(f=null!==e.memoizedState,e.stateNode.isHidden=f,!f||
  	null!==e.alternate&&null!==e.alternate.memoizedState||(gk=B()));d&4&&bk(a);break;case 22:m=null!==c&&null!==c.memoizedState;a.mode&1?(U=(l=U)||m,dk(b,a),U=l):dk(b,a);fk(a);if(d&8192){l=null!==a.memoizedState;if((a.stateNode.isHidden=l)&&!m&&0!==(a.mode&1))for(V=a,m=a.child;null!==m;){for(q=V=m;null!==V;){r=V;y=r.child;switch(r.tag){case 0:case 11:case 14:case 15:Qj(4,r,r.return);break;case 1:Mj(r,r.return);var n=r.stateNode;if("function"===typeof n.componentWillUnmount){d=r;c=r.return;try{b=d,n.props=
  	b.memoizedProps,n.state=b.memoizedState,n.componentWillUnmount();}catch(t){W(d,c,t);}}break;case 5:Mj(r,r.return);break;case 22:if(null!==r.memoizedState){hk(q);continue}}null!==y?(y.return=r,V=y):hk(q);}m=m.sibling;}a:for(m=null,q=a;;){if(5===q.tag){if(null===m){m=q;try{e=q.stateNode,l?(f=e.style,"function"===typeof f.setProperty?f.setProperty("display","none","important"):f.display="none"):(h=q.stateNode,k=q.memoizedProps.style,g=void 0!==k&&null!==k&&k.hasOwnProperty("display")?k.display:null,h.style.display=
  	rb("display",g));}catch(t){W(a,a.return,t);}}}else if(6===q.tag){if(null===m)try{q.stateNode.nodeValue=l?"":q.memoizedProps;}catch(t){W(a,a.return,t);}}else if((22!==q.tag&&23!==q.tag||null===q.memoizedState||q===a)&&null!==q.child){q.child.return=q;q=q.child;continue}if(q===a)break a;for(;null===q.sibling;){if(null===q.return||q.return===a)break a;m===q&&(m=null);q=q.return;}m===q&&(m=null);q.sibling.return=q.return;q=q.sibling;}}break;case 19:dk(b,a);fk(a);d&4&&bk(a);break;case 21:break;default:dk(b,
  	a),fk(a);}}function fk(a){var b=a.flags;if(b&2){try{a:{for(var c=a.return;null!==c;){if(Uj(c)){var d=c;break a}c=c.return;}throw Error(p(160));}switch(d.tag){case 5:var e=d.stateNode;d.flags&32&&(ob(e,""),d.flags&=-33);var f=Vj(a);Xj(a,f,e);break;case 3:case 4:var g=d.stateNode.containerInfo,h=Vj(a);Wj(a,h,g);break;default:throw Error(p(161));}}catch(k){W(a,a.return,k);}a.flags&=-3;}b&4096&&(a.flags&=-4097);}function ik(a,b,c){V=a;jk(a);}
  	function jk(a,b,c){for(var d=0!==(a.mode&1);null!==V;){var e=V,f=e.child;if(22===e.tag&&d){var g=null!==e.memoizedState||Kj;if(!g){var h=e.alternate,k=null!==h&&null!==h.memoizedState||U;h=Kj;var l=U;Kj=g;if((U=k)&&!l)for(V=e;null!==V;)g=V,k=g.child,22===g.tag&&null!==g.memoizedState?kk(e):null!==k?(k.return=g,V=k):kk(e);for(;null!==f;)V=f,jk(f),f=f.sibling;V=e;Kj=h;U=l;}lk(a);}else 0!==(e.subtreeFlags&8772)&&null!==f?(f.return=e,V=f):lk(a);}}
  	function lk(a){for(;null!==V;){var b=V;if(0!==(b.flags&8772)){var c=b.alternate;try{if(0!==(b.flags&8772))switch(b.tag){case 0:case 11:case 15:U||Rj(5,b);break;case 1:var d=b.stateNode;if(b.flags&4&&!U)if(null===c)d.componentDidMount();else {var e=b.elementType===b.type?c.memoizedProps:Lg(b.type,c.memoizedProps);d.componentDidUpdate(e,c.memoizedState,d.__reactInternalSnapshotBeforeUpdate);}var f=b.updateQueue;null!==f&&ih(b,f,d);break;case 3:var g=b.updateQueue;if(null!==g){c=null;if(null!==b.child)switch(b.child.tag){case 5:c=
  	b.child.stateNode;break;case 1:c=b.child.stateNode;}ih(b,g,c);}break;case 5:var h=b.stateNode;if(null===c&&b.flags&4){c=h;var k=b.memoizedProps;switch(b.type){case "button":case "input":case "select":case "textarea":k.autoFocus&&c.focus();break;case "img":k.src&&(c.src=k.src);}}break;case 6:break;case 4:break;case 12:break;case 13:if(null===b.memoizedState){var l=b.alternate;if(null!==l){var m=l.memoizedState;if(null!==m){var q=m.dehydrated;null!==q&&bd(q);}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;
  	default:throw Error(p(163));}U||b.flags&512&&Sj(b);}catch(r){W(b,b.return,r);}}if(b===a){V=null;break}c=b.sibling;if(null!==c){c.return=b.return;V=c;break}V=b.return;}}function hk(a){for(;null!==V;){var b=V;if(b===a){V=null;break}var c=b.sibling;if(null!==c){c.return=b.return;V=c;break}V=b.return;}}
  	function kk(a){for(;null!==V;){var b=V;try{switch(b.tag){case 0:case 11:case 15:var c=b.return;try{Rj(4,b);}catch(k){W(b,c,k);}break;case 1:var d=b.stateNode;if("function"===typeof d.componentDidMount){var e=b.return;try{d.componentDidMount();}catch(k){W(b,e,k);}}var f=b.return;try{Sj(b);}catch(k){W(b,f,k);}break;case 5:var g=b.return;try{Sj(b);}catch(k){W(b,g,k);}}}catch(k){W(b,b.return,k);}if(b===a){V=null;break}var h=b.sibling;if(null!==h){h.return=b.return;V=h;break}V=b.return;}}
  	var mk=Math.ceil,nk=ua.ReactCurrentDispatcher,ok=ua.ReactCurrentOwner,pk=ua.ReactCurrentBatchConfig,K=0,R=null,Y=null,Z=0,gj=0,fj=Uf(0),T=0,qk=null,hh=0,rk=0,sk=0,tk=null,uk=null,gk=0,Hj=Infinity,vk=null,Pi=!1,Qi=null,Si=null,wk=!1,xk=null,yk=0,zk=0,Ak=null,Bk=-1,Ck=0;function L(){return 0!==(K&6)?B():-1!==Bk?Bk:Bk=B()}
  	function lh(a){if(0===(a.mode&1))return 1;if(0!==(K&2)&&0!==Z)return Z&-Z;if(null!==Kg.transition)return 0===Ck&&(Ck=yc()),Ck;a=C;if(0!==a)return a;a=window.event;a=void 0===a?16:jd(a.type);return a}function mh(a,b,c,d){if(50<zk)throw zk=0,Ak=null,Error(p(185));Ac(a,c,d);if(0===(K&2)||a!==R)a===R&&(0===(K&2)&&(rk|=c),4===T&&Dk(a,Z)),Ek(a,d),1===c&&0===K&&0===(b.mode&1)&&(Hj=B()+500,fg&&jg());}
  	function Ek(a,b){var c=a.callbackNode;wc(a,b);var d=uc(a,a===R?Z:0);if(0===d)null!==c&&bc(c),a.callbackNode=null,a.callbackPriority=0;else if(b=d&-d,a.callbackPriority!==b){null!=c&&bc(c);if(1===b)0===a.tag?ig(Fk.bind(null,a)):hg(Fk.bind(null,a)),Jf(function(){0===(K&6)&&jg();}),c=null;else {switch(Dc(d)){case 1:c=fc;break;case 4:c=gc;break;case 16:c=hc;break;case 536870912:c=jc;break;default:c=hc;}c=Gk(c,Hk.bind(null,a));}a.callbackPriority=b;a.callbackNode=c;}}
  	function Hk(a,b){Bk=-1;Ck=0;if(0!==(K&6))throw Error(p(327));var c=a.callbackNode;if(Ik()&&a.callbackNode!==c)return null;var d=uc(a,a===R?Z:0);if(0===d)return null;if(0!==(d&30)||0!==(d&a.expiredLanes)||b)b=Jk(a,d);else {b=d;var e=K;K|=2;var f=Kk();if(R!==a||Z!==b)vk=null,Hj=B()+500,Lk(a,b);do try{Mk();break}catch(h){Nk(a,h);}while(1);Qg();nk.current=f;K=e;null!==Y?b=0:(R=null,Z=0,b=T);}if(0!==b){2===b&&(e=xc(a),0!==e&&(d=e,b=Ok(a,e)));if(1===b)throw c=qk,Lk(a,0),Dk(a,d),Ek(a,B()),c;if(6===b)Dk(a,d);
  	else {e=a.current.alternate;if(0===(d&30)&&!Pk(e)&&(b=Jk(a,d),2===b&&(f=xc(a),0!==f&&(d=f,b=Ok(a,f))),1===b))throw c=qk,Lk(a,0),Dk(a,d),Ek(a,B()),c;a.finishedWork=e;a.finishedLanes=d;switch(b){case 0:case 1:throw Error(p(345));case 2:Qk(a,uk,vk);break;case 3:Dk(a,d);if((d&130023424)===d&&(b=gk+500-B(),10<b)){if(0!==uc(a,0))break;e=a.suspendedLanes;if((e&d)!==d){L();a.pingedLanes|=a.suspendedLanes&e;break}a.timeoutHandle=Ff(Qk.bind(null,a,uk,vk),b);break}Qk(a,uk,vk);break;case 4:Dk(a,d);if((d&4194240)===
  	d)break;b=a.eventTimes;for(e=-1;0<d;){var g=31-oc(d);f=1<<g;g=b[g];g>e&&(e=g);d&=~f;}d=e;d=B()-d;d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3E3>d?3E3:4320>d?4320:1960*mk(d/1960))-d;if(10<d){a.timeoutHandle=Ff(Qk.bind(null,a,uk,vk),d);break}Qk(a,uk,vk);break;case 5:Qk(a,uk,vk);break;default:throw Error(p(329));}}}Ek(a,B());return a.callbackNode===c?Hk.bind(null,a):null}
  	function Ok(a,b){var c=tk;a.current.memoizedState.isDehydrated&&(Lk(a,b).flags|=256);a=Jk(a,b);2!==a&&(b=uk,uk=c,null!==b&&Gj(b));return a}function Gj(a){null===uk?uk=a:uk.push.apply(uk,a);}
  	function Pk(a){for(var b=a;;){if(b.flags&16384){var c=b.updateQueue;if(null!==c&&(c=c.stores,null!==c))for(var d=0;d<c.length;d++){var e=c[d],f=e.getSnapshot;e=e.value;try{if(!He(f(),e))return !1}catch(g){return !1}}}c=b.child;if(b.subtreeFlags&16384&&null!==c)c.return=b,b=c;else {if(b===a)break;for(;null===b.sibling;){if(null===b.return||b.return===a)return !0;b=b.return;}b.sibling.return=b.return;b=b.sibling;}}return !0}
  	function Dk(a,b){b&=~sk;b&=~rk;a.suspendedLanes|=b;a.pingedLanes&=~b;for(a=a.expirationTimes;0<b;){var c=31-oc(b),d=1<<c;a[c]=-1;b&=~d;}}function Fk(a){if(0!==(K&6))throw Error(p(327));Ik();var b=uc(a,0);if(0===(b&1))return Ek(a,B()),null;var c=Jk(a,b);if(0!==a.tag&&2===c){var d=xc(a);0!==d&&(b=d,c=Ok(a,d));}if(1===c)throw c=qk,Lk(a,0),Dk(a,b),Ek(a,B()),c;if(6===c)throw Error(p(345));a.finishedWork=a.current.alternate;a.finishedLanes=b;Qk(a,uk,vk);Ek(a,B());return null}
  	function Rk(a,b){var c=K;K|=1;try{return a(b)}finally{K=c,0===K&&(Hj=B()+500,fg&&jg());}}function Sk(a){null!==xk&&0===xk.tag&&0===(K&6)&&Ik();var b=K;K|=1;var c=pk.transition,d=C;try{if(pk.transition=null,C=1,a)return a()}finally{C=d,pk.transition=c,K=b,0===(K&6)&&jg();}}function Ij(){gj=fj.current;E(fj);}
  	function Lk(a,b){a.finishedWork=null;a.finishedLanes=0;var c=a.timeoutHandle;-1!==c&&(a.timeoutHandle=-1,Gf(c));if(null!==Y)for(c=Y.return;null!==c;){var d=c;wg(d);switch(d.tag){case 1:d=d.type.childContextTypes;null!==d&&void 0!==d&&$f();break;case 3:Jh();E(Wf);E(H);Oh();break;case 5:Lh(d);break;case 4:Jh();break;case 13:E(M);break;case 19:E(M);break;case 10:Rg(d.type._context);break;case 22:case 23:Ij();}c=c.return;}R=a;Y=a=wh(a.current,null);Z=gj=b;T=0;qk=null;sk=rk=hh=0;uk=tk=null;if(null!==Wg){for(b=
  	0;b<Wg.length;b++)if(c=Wg[b],d=c.interleaved,null!==d){c.interleaved=null;var e=d.next,f=c.pending;if(null!==f){var g=f.next;f.next=e;d.next=g;}c.pending=d;}Wg=null;}return a}
  	function Nk(a,b){do{var c=Y;try{Qg();Ph.current=ai;if(Sh){for(var d=N.memoizedState;null!==d;){var e=d.queue;null!==e&&(e.pending=null);d=d.next;}Sh=!1;}Rh=0;P=O=N=null;Th=!1;Uh=0;ok.current=null;if(null===c||null===c.return){T=1;qk=b;Y=null;break}a:{var f=a,g=c.return,h=c,k=b;b=Z;h.flags|=32768;if(null!==k&&"object"===typeof k&&"function"===typeof k.then){var l=k,m=h,q=m.tag;if(0===(m.mode&1)&&(0===q||11===q||15===q)){var r=m.alternate;r?(m.updateQueue=r.updateQueue,m.memoizedState=r.memoizedState,
  	m.lanes=r.lanes):(m.updateQueue=null,m.memoizedState=null);}var y=Vi(g);if(null!==y){y.flags&=-257;Wi(y,g,h,f,b);y.mode&1&&Ti(f,l,b);b=y;k=l;var n=b.updateQueue;if(null===n){var t=new Set;t.add(k);b.updateQueue=t;}else n.add(k);break a}else {if(0===(b&1)){Ti(f,l,b);uj();break a}k=Error(p(426));}}else if(I&&h.mode&1){var J=Vi(g);if(null!==J){0===(J.flags&65536)&&(J.flags|=256);Wi(J,g,h,f,b);Jg(Ki(k,h));break a}}f=k=Ki(k,h);4!==T&&(T=2);null===tk?tk=[f]:tk.push(f);f=g;do{switch(f.tag){case 3:f.flags|=65536;
  	b&=-b;f.lanes|=b;var x=Oi(f,k,b);fh(f,x);break a;case 1:h=k;var w=f.type,u=f.stateNode;if(0===(f.flags&128)&&("function"===typeof w.getDerivedStateFromError||null!==u&&"function"===typeof u.componentDidCatch&&(null===Si||!Si.has(u)))){f.flags|=65536;b&=-b;f.lanes|=b;var F=Ri(f,h,b);fh(f,F);break a}}f=f.return;}while(null!==f)}Tk(c);}catch(na){b=na;Y===c&&null!==c&&(Y=c=c.return);continue}break}while(1)}function Kk(){var a=nk.current;nk.current=ai;return null===a?ai:a}
  	function uj(){if(0===T||3===T||2===T)T=4;null===R||0===(hh&268435455)&&0===(rk&268435455)||Dk(R,Z);}function Jk(a,b){var c=K;K|=2;var d=Kk();if(R!==a||Z!==b)vk=null,Lk(a,b);do try{Uk();break}catch(e){Nk(a,e);}while(1);Qg();K=c;nk.current=d;if(null!==Y)throw Error(p(261));R=null;Z=0;return T}function Uk(){for(;null!==Y;)Vk(Y);}function Mk(){for(;null!==Y&&!cc();)Vk(Y);}function Vk(a){var b=Wk(a.alternate,a,gj);a.memoizedProps=a.pendingProps;null===b?Tk(a):Y=b;ok.current=null;}
  	function Tk(a){var b=a;do{var c=b.alternate;a=b.return;if(0===(b.flags&32768)){if(c=Fj(c,b,gj),null!==c){Y=c;return}}else {c=Jj(c,b);if(null!==c){c.flags&=32767;Y=c;return}if(null!==a)a.flags|=32768,a.subtreeFlags=0,a.deletions=null;else {T=6;Y=null;return}}b=b.sibling;if(null!==b){Y=b;return}Y=b=a;}while(null!==b);0===T&&(T=5);}function Qk(a,b,c){var d=C,e=pk.transition;try{pk.transition=null,C=1,Xk(a,b,c,d);}finally{pk.transition=e,C=d;}return null}
  	function Xk(a,b,c,d){do Ik();while(null!==xk);if(0!==(K&6))throw Error(p(327));c=a.finishedWork;var e=a.finishedLanes;if(null===c)return null;a.finishedWork=null;a.finishedLanes=0;if(c===a.current)throw Error(p(177));a.callbackNode=null;a.callbackPriority=0;var f=c.lanes|c.childLanes;Bc(a,f);a===R&&(Y=R=null,Z=0);0===(c.subtreeFlags&2064)&&0===(c.flags&2064)||wk||(wk=!0,Gk(hc,function(){Ik();return null}));f=0!==(c.flags&15990);if(0!==(c.subtreeFlags&15990)||f){f=pk.transition;pk.transition=null;
  	var g=C;C=1;var h=K;K|=4;ok.current=null;Pj(a,c);ek(c,a);Oe(Df);dd=!!Cf;Df=Cf=null;a.current=c;ik(c);dc();K=h;C=g;pk.transition=f;}else a.current=c;wk&&(wk=!1,xk=a,yk=e);f=a.pendingLanes;0===f&&(Si=null);mc(c.stateNode);Ek(a,B());if(null!==b)for(d=a.onRecoverableError,c=0;c<b.length;c++)e=b[c],d(e.value,{componentStack:e.stack,digest:e.digest});if(Pi)throw Pi=!1,a=Qi,Qi=null,a;0!==(yk&1)&&0!==a.tag&&Ik();f=a.pendingLanes;0!==(f&1)?a===Ak?zk++:(zk=0,Ak=a):zk=0;jg();return null}
  	function Ik(){if(null!==xk){var a=Dc(yk),b=pk.transition,c=C;try{pk.transition=null;C=16>a?16:a;if(null===xk)var d=!1;else {a=xk;xk=null;yk=0;if(0!==(K&6))throw Error(p(331));var e=K;K|=4;for(V=a.current;null!==V;){var f=V,g=f.child;if(0!==(V.flags&16)){var h=f.deletions;if(null!==h){for(var k=0;k<h.length;k++){var l=h[k];for(V=l;null!==V;){var m=V;switch(m.tag){case 0:case 11:case 15:Qj(8,m,f);}var q=m.child;if(null!==q)q.return=m,V=q;else for(;null!==V;){m=V;var r=m.sibling,y=m.return;Tj(m);if(m===
  	l){V=null;break}if(null!==r){r.return=y;V=r;break}V=y;}}}var n=f.alternate;if(null!==n){var t=n.child;if(null!==t){n.child=null;do{var J=t.sibling;t.sibling=null;t=J;}while(null!==t)}}V=f;}}if(0!==(f.subtreeFlags&2064)&&null!==g)g.return=f,V=g;else b:for(;null!==V;){f=V;if(0!==(f.flags&2048))switch(f.tag){case 0:case 11:case 15:Qj(9,f,f.return);}var x=f.sibling;if(null!==x){x.return=f.return;V=x;break b}V=f.return;}}var w=a.current;for(V=w;null!==V;){g=V;var u=g.child;if(0!==(g.subtreeFlags&2064)&&null!==
  	u)u.return=g,V=u;else b:for(g=w;null!==V;){h=V;if(0!==(h.flags&2048))try{switch(h.tag){case 0:case 11:case 15:Rj(9,h);}}catch(na){W(h,h.return,na);}if(h===g){V=null;break b}var F=h.sibling;if(null!==F){F.return=h.return;V=F;break b}V=h.return;}}K=e;jg();if(lc&&"function"===typeof lc.onPostCommitFiberRoot)try{lc.onPostCommitFiberRoot(kc,a);}catch(na){}d=!0;}return d}finally{C=c,pk.transition=b;}}return !1}function Yk(a,b,c){b=Ki(c,b);b=Oi(a,b,1);a=dh(a,b,1);b=L();null!==a&&(Ac(a,1,b),Ek(a,b));}
  	function W(a,b,c){if(3===a.tag)Yk(a,a,c);else for(;null!==b;){if(3===b.tag){Yk(b,a,c);break}else if(1===b.tag){var d=b.stateNode;if("function"===typeof b.type.getDerivedStateFromError||"function"===typeof d.componentDidCatch&&(null===Si||!Si.has(d))){a=Ki(c,a);a=Ri(b,a,1);b=dh(b,a,1);a=L();null!==b&&(Ac(b,1,a),Ek(b,a));break}}b=b.return;}}
  	function Ui(a,b,c){var d=a.pingCache;null!==d&&d.delete(b);b=L();a.pingedLanes|=a.suspendedLanes&c;R===a&&(Z&c)===c&&(4===T||3===T&&(Z&130023424)===Z&&500>B()-gk?Lk(a,0):sk|=c);Ek(a,b);}function Zk(a,b){0===b&&(0===(a.mode&1)?b=1:(b=sc,sc<<=1,0===(sc&130023424)&&(sc=4194304)));var c=L();a=Zg(a,b);null!==a&&(Ac(a,b,c),Ek(a,c));}function vj(a){var b=a.memoizedState,c=0;null!==b&&(c=b.retryLane);Zk(a,c);}
  	function ck(a,b){var c=0;switch(a.tag){case 13:var d=a.stateNode;var e=a.memoizedState;null!==e&&(c=e.retryLane);break;case 19:d=a.stateNode;break;default:throw Error(p(314));}null!==d&&d.delete(b);Zk(a,c);}var Wk;
  	Wk=function(a,b,c){if(null!==a)if(a.memoizedProps!==b.pendingProps||Wf.current)Ug=!0;else {if(0===(a.lanes&c)&&0===(b.flags&128))return Ug=!1,zj(a,b,c);Ug=0!==(a.flags&131072)?!0:!1;}else Ug=!1,I&&0!==(b.flags&1048576)&&ug(b,ng,b.index);b.lanes=0;switch(b.tag){case 2:var d=b.type;jj(a,b);a=b.pendingProps;var e=Yf(b,H.current);Tg(b,c);e=Xh(null,b,d,a,e,c);var f=bi();b.flags|=1;"object"===typeof e&&null!==e&&"function"===typeof e.render&&void 0===e.$$typeof?(b.tag=1,b.memoizedState=null,b.updateQueue=
  	null,Zf(d)?(f=!0,cg(b)):f=!1,b.memoizedState=null!==e.state&&void 0!==e.state?e.state:null,ah(b),e.updater=nh,b.stateNode=e,e._reactInternals=b,rh(b,d,a,c),b=kj(null,b,d,!0,f,c)):(b.tag=0,I&&f&&vg(b),Yi(null,b,e,c),b=b.child);return b;case 16:d=b.elementType;a:{jj(a,b);a=b.pendingProps;e=d._init;d=e(d._payload);b.type=d;e=b.tag=$k(d);a=Lg(d,a);switch(e){case 0:b=dj(null,b,d,a,c);break a;case 1:b=ij(null,b,d,a,c);break a;case 11:b=Zi(null,b,d,a,c);break a;case 14:b=aj(null,b,d,Lg(d.type,a),c);break a}throw Error(p(306,
  	d,""));}return b;case 0:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Lg(d,e),dj(a,b,d,e,c);case 1:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Lg(d,e),ij(a,b,d,e,c);case 3:a:{lj(b);if(null===a)throw Error(p(387));d=b.pendingProps;f=b.memoizedState;e=f.element;bh(a,b);gh(b,d,null,c);var g=b.memoizedState;d=g.element;if(f.isDehydrated)if(f={element:d,isDehydrated:!1,cache:g.cache,pendingSuspenseBoundaries:g.pendingSuspenseBoundaries,transitions:g.transitions},b.updateQueue.baseState=
  	f,b.memoizedState=f,b.flags&256){e=Ki(Error(p(423)),b);b=mj(a,b,d,c,e);break a}else if(d!==e){e=Ki(Error(p(424)),b);b=mj(a,b,d,c,e);break a}else for(yg=Lf(b.stateNode.containerInfo.firstChild),xg=b,I=!0,zg=null,c=Ch(b,null,d,c),b.child=c;c;)c.flags=c.flags&-3|4096,c=c.sibling;else {Ig();if(d===e){b=$i(a,b,c);break a}Yi(a,b,d,c);}b=b.child;}return b;case 5:return Kh(b),null===a&&Eg(b),d=b.type,e=b.pendingProps,f=null!==a?a.memoizedProps:null,g=e.children,Ef(d,e)?g=null:null!==f&&Ef(d,f)&&(b.flags|=32),
  	hj(a,b),Yi(a,b,g,c),b.child;case 6:return null===a&&Eg(b),null;case 13:return pj(a,b,c);case 4:return Ih(b,b.stateNode.containerInfo),d=b.pendingProps,null===a?b.child=Bh(b,null,d,c):Yi(a,b,d,c),b.child;case 11:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Lg(d,e),Zi(a,b,d,e,c);case 7:return Yi(a,b,b.pendingProps,c),b.child;case 8:return Yi(a,b,b.pendingProps.children,c),b.child;case 12:return Yi(a,b,b.pendingProps.children,c),b.child;case 10:a:{d=b.type._context;e=b.pendingProps;f=b.memoizedProps;
  	g=e.value;G(Mg,d._currentValue);d._currentValue=g;if(null!==f)if(He(f.value,g)){if(f.children===e.children&&!Wf.current){b=$i(a,b,c);break a}}else for(f=b.child,null!==f&&(f.return=b);null!==f;){var h=f.dependencies;if(null!==h){g=f.child;for(var k=h.firstContext;null!==k;){if(k.context===d){if(1===f.tag){k=ch(-1,c&-c);k.tag=2;var l=f.updateQueue;if(null!==l){l=l.shared;var m=l.pending;null===m?k.next=k:(k.next=m.next,m.next=k);l.pending=k;}}f.lanes|=c;k=f.alternate;null!==k&&(k.lanes|=c);Sg(f.return,
  	c,b);h.lanes|=c;break}k=k.next;}}else if(10===f.tag)g=f.type===b.type?null:f.child;else if(18===f.tag){g=f.return;if(null===g)throw Error(p(341));g.lanes|=c;h=g.alternate;null!==h&&(h.lanes|=c);Sg(g,c,b);g=f.sibling;}else g=f.child;if(null!==g)g.return=f;else for(g=f;null!==g;){if(g===b){g=null;break}f=g.sibling;if(null!==f){f.return=g.return;g=f;break}g=g.return;}f=g;}Yi(a,b,e.children,c);b=b.child;}return b;case 9:return e=b.type,d=b.pendingProps.children,Tg(b,c),e=Vg(e),d=d(e),b.flags|=1,Yi(a,b,d,c),
  	b.child;case 14:return d=b.type,e=Lg(d,b.pendingProps),e=Lg(d.type,e),aj(a,b,d,e,c);case 15:return cj(a,b,b.type,b.pendingProps,c);case 17:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Lg(d,e),jj(a,b),b.tag=1,Zf(d)?(a=!0,cg(b)):a=!1,Tg(b,c),ph(b,d,e),rh(b,d,e,c),kj(null,b,d,!0,a,c);case 19:return yj(a,b,c);case 22:return ej(a,b,c)}throw Error(p(156,b.tag));};function Gk(a,b){return ac(a,b)}
  	function al(a,b,c,d){this.tag=a;this.key=c;this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null;this.index=0;this.ref=null;this.pendingProps=b;this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null;this.mode=d;this.subtreeFlags=this.flags=0;this.deletions=null;this.childLanes=this.lanes=0;this.alternate=null;}function Bg(a,b,c,d){return new al(a,b,c,d)}function bj(a){a=a.prototype;return !(!a||!a.isReactComponent)}
  	function $k(a){if("function"===typeof a)return bj(a)?1:0;if(void 0!==a&&null!==a){a=a.$$typeof;if(a===Da)return 11;if(a===Ga)return 14}return 2}
  	function wh(a,b){var c=a.alternate;null===c?(c=Bg(a.tag,b,a.key,a.mode),c.elementType=a.elementType,c.type=a.type,c.stateNode=a.stateNode,c.alternate=a,a.alternate=c):(c.pendingProps=b,c.type=a.type,c.flags=0,c.subtreeFlags=0,c.deletions=null);c.flags=a.flags&14680064;c.childLanes=a.childLanes;c.lanes=a.lanes;c.child=a.child;c.memoizedProps=a.memoizedProps;c.memoizedState=a.memoizedState;c.updateQueue=a.updateQueue;b=a.dependencies;c.dependencies=null===b?null:{lanes:b.lanes,firstContext:b.firstContext};
  	c.sibling=a.sibling;c.index=a.index;c.ref=a.ref;return c}
  	function yh(a,b,c,d,e,f){var g=2;d=a;if("function"===typeof a)bj(a)&&(g=1);else if("string"===typeof a)g=5;else a:switch(a){case ya:return Ah(c.children,e,f,b);case za:g=8;e|=8;break;case Aa:return a=Bg(12,c,b,e|2),a.elementType=Aa,a.lanes=f,a;case Ea:return a=Bg(13,c,b,e),a.elementType=Ea,a.lanes=f,a;case Fa:return a=Bg(19,c,b,e),a.elementType=Fa,a.lanes=f,a;case Ia:return qj(c,e,f,b);default:if("object"===typeof a&&null!==a)switch(a.$$typeof){case Ba:g=10;break a;case Ca:g=9;break a;case Da:g=11;
  	break a;case Ga:g=14;break a;case Ha:g=16;d=null;break a}throw Error(p(130,null==a?a:typeof a,""));}b=Bg(g,c,b,e);b.elementType=a;b.type=d;b.lanes=f;return b}function Ah(a,b,c,d){a=Bg(7,a,d,b);a.lanes=c;return a}function qj(a,b,c,d){a=Bg(22,a,d,b);a.elementType=Ia;a.lanes=c;a.stateNode={isHidden:!1};return a}function xh(a,b,c){a=Bg(6,a,null,b);a.lanes=c;return a}
  	function zh(a,b,c){b=Bg(4,null!==a.children?a.children:[],a.key,b);b.lanes=c;b.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation};return b}
  	function bl(a,b,c,d,e){this.tag=b;this.containerInfo=a;this.finishedWork=this.pingCache=this.current=this.pendingChildren=null;this.timeoutHandle=-1;this.callbackNode=this.pendingContext=this.context=null;this.callbackPriority=0;this.eventTimes=zc(0);this.expirationTimes=zc(-1);this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0;this.entanglements=zc(0);this.identifierPrefix=d;this.onRecoverableError=e;this.mutableSourceEagerHydrationData=
  	null;}function cl(a,b,c,d,e,f,g,h,k){a=new bl(a,b,c,h,k);1===b?(b=1,!0===f&&(b|=8)):b=0;f=Bg(3,null,null,b);a.current=f;f.stateNode=a;f.memoizedState={element:d,isDehydrated:c,cache:null,transitions:null,pendingSuspenseBoundaries:null};ah(f);return a}function dl(a,b,c){var d=3<arguments.length&&void 0!==arguments[3]?arguments[3]:null;return {$$typeof:wa,key:null==d?null:""+d,children:a,containerInfo:b,implementation:c}}
  	function el(a){if(!a)return Vf;a=a._reactInternals;a:{if(Vb(a)!==a||1!==a.tag)throw Error(p(170));var b=a;do{switch(b.tag){case 3:b=b.stateNode.context;break a;case 1:if(Zf(b.type)){b=b.stateNode.__reactInternalMemoizedMergedChildContext;break a}}b=b.return;}while(null!==b);throw Error(p(171));}if(1===a.tag){var c=a.type;if(Zf(c))return bg(a,c,b)}return b}
  	function fl(a,b,c,d,e,f,g,h,k){a=cl(c,d,!0,a,e,f,g,h,k);a.context=el(null);c=a.current;d=L();e=lh(c);f=ch(d,e);f.callback=void 0!==b&&null!==b?b:null;dh(c,f,e);a.current.lanes=e;Ac(a,e,d);Ek(a,d);return a}function gl(a,b,c,d){var e=b.current,f=L(),g=lh(e);c=el(c);null===b.context?b.context=c:b.pendingContext=c;b=ch(f,g);b.payload={element:a};d=void 0===d?null:d;null!==d&&(b.callback=d);a=dh(e,b,g);null!==a&&(mh(a,e,g,f),eh(a,e,g));return g}
  	function hl(a){a=a.current;if(!a.child)return null;switch(a.child.tag){case 5:return a.child.stateNode;default:return a.child.stateNode}}function il(a,b){a=a.memoizedState;if(null!==a&&null!==a.dehydrated){var c=a.retryLane;a.retryLane=0!==c&&c<b?c:b;}}function jl(a,b){il(a,b);(a=a.alternate)&&il(a,b);}function kl(){return null}var ll="function"===typeof reportError?reportError:function(a){console.error(a);};function ml(a){this._internalRoot=a;}
  	nl.prototype.render=ml.prototype.render=function(a){var b=this._internalRoot;if(null===b)throw Error(p(409));gl(a,b,null,null);};nl.prototype.unmount=ml.prototype.unmount=function(){var a=this._internalRoot;if(null!==a){this._internalRoot=null;var b=a.containerInfo;Sk(function(){gl(null,a,null,null);});b[uf]=null;}};function nl(a){this._internalRoot=a;}
  	nl.prototype.unstable_scheduleHydration=function(a){if(a){var b=Hc();a={blockedOn:null,target:a,priority:b};for(var c=0;c<Qc.length&&0!==b&&b<Qc[c].priority;c++);Qc.splice(c,0,a);0===c&&Vc(a);}};function ol(a){return !(!a||1!==a.nodeType&&9!==a.nodeType&&11!==a.nodeType)}function pl(a){return !(!a||1!==a.nodeType&&9!==a.nodeType&&11!==a.nodeType&&(8!==a.nodeType||" react-mount-point-unstable "!==a.nodeValue))}function ql(){}
  	function rl(a,b,c,d,e){if(e){if("function"===typeof d){var f=d;d=function(){var a=hl(g);f.call(a);};}var g=fl(b,d,a,0,null,!1,!1,"",ql);a._reactRootContainer=g;a[uf]=g.current;sf(8===a.nodeType?a.parentNode:a);Sk();return g}for(;e=a.lastChild;)a.removeChild(e);if("function"===typeof d){var h=d;d=function(){var a=hl(k);h.call(a);};}var k=cl(a,0,!1,null,null,!1,!1,"",ql);a._reactRootContainer=k;a[uf]=k.current;sf(8===a.nodeType?a.parentNode:a);Sk(function(){gl(b,k,c,d);});return k}
  	function sl(a,b,c,d,e){var f=c._reactRootContainer;if(f){var g=f;if("function"===typeof e){var h=e;e=function(){var a=hl(g);h.call(a);};}gl(b,g,a,e);}else g=rl(c,b,a,e,d);return hl(g)}Ec=function(a){switch(a.tag){case 3:var b=a.stateNode;if(b.current.memoizedState.isDehydrated){var c=tc(b.pendingLanes);0!==c&&(Cc(b,c|1),Ek(b,B()),0===(K&6)&&(Hj=B()+500,jg()));}break;case 13:Sk(function(){var b=Zg(a,1);if(null!==b){var c=L();mh(b,a,1,c);}}),jl(a,1);}};
  	Fc=function(a){if(13===a.tag){var b=Zg(a,134217728);if(null!==b){var c=L();mh(b,a,134217728,c);}jl(a,134217728);}};Gc=function(a){if(13===a.tag){var b=lh(a),c=Zg(a,b);if(null!==c){var d=L();mh(c,a,b,d);}jl(a,b);}};Hc=function(){return C};Ic=function(a,b){var c=C;try{return C=a,b()}finally{C=c;}};
  	yb=function(a,b,c){switch(b){case "input":bb(a,c);b=c.name;if("radio"===c.type&&null!=b){for(c=a;c.parentNode;)c=c.parentNode;c=c.querySelectorAll("input[name="+JSON.stringify(""+b)+'][type="radio"]');for(b=0;b<c.length;b++){var d=c[b];if(d!==a&&d.form===a.form){var e=Db(d);if(!e)throw Error(p(90));Wa(d);bb(d,e);}}}break;case "textarea":ib(a,c);break;case "select":b=c.value,null!=b&&fb(a,!!c.multiple,b,!1);}};Gb=Rk;Hb=Sk;
  	var tl={usingClientEntryPoint:!1,Events:[Cb,ue,Db,Eb,Fb,Rk]},ul={findFiberByHostInstance:Wc,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"};
  	var vl={bundleType:ul.bundleType,version:ul.version,rendererPackageName:ul.rendererPackageName,rendererConfig:ul.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ua.ReactCurrentDispatcher,findHostInstanceByFiber:function(a){a=Zb(a);return null===a?null:a.stateNode},findFiberByHostInstance:ul.findFiberByHostInstance||
  	kl,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if("undefined"!==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__){var wl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!wl.isDisabled&&wl.supportsFiber)try{kc=wl.inject(vl),lc=wl;}catch(a){}}reactDom_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=tl;
  	reactDom_production_min.createPortal=function(a,b){var c=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null;if(!ol(b))throw Error(p(200));return dl(a,b,null,c)};reactDom_production_min.createRoot=function(a,b){if(!ol(a))throw Error(p(299));var c=!1,d="",e=ll;null!==b&&void 0!==b&&(!0===b.unstable_strictMode&&(c=!0),void 0!==b.identifierPrefix&&(d=b.identifierPrefix),void 0!==b.onRecoverableError&&(e=b.onRecoverableError));b=cl(a,1,!1,null,null,c,!1,d,e);a[uf]=b.current;sf(8===a.nodeType?a.parentNode:a);return new ml(b)};
  	reactDom_production_min.findDOMNode=function(a){if(null==a)return null;if(1===a.nodeType)return a;var b=a._reactInternals;if(void 0===b){if("function"===typeof a.render)throw Error(p(188));a=Object.keys(a).join(",");throw Error(p(268,a));}a=Zb(b);a=null===a?null:a.stateNode;return a};reactDom_production_min.flushSync=function(a){return Sk(a)};reactDom_production_min.hydrate=function(a,b,c){if(!pl(b))throw Error(p(200));return sl(null,a,b,!0,c)};
  	reactDom_production_min.hydrateRoot=function(a,b,c){if(!ol(a))throw Error(p(405));var d=null!=c&&c.hydratedSources||null,e=!1,f="",g=ll;null!==c&&void 0!==c&&(!0===c.unstable_strictMode&&(e=!0),void 0!==c.identifierPrefix&&(f=c.identifierPrefix),void 0!==c.onRecoverableError&&(g=c.onRecoverableError));b=fl(b,null,a,1,null!=c?c:null,e,!1,f,g);a[uf]=b.current;sf(a);if(d)for(a=0;a<d.length;a++)c=d[a],e=c._getVersion,e=e(c._source),null==b.mutableSourceEagerHydrationData?b.mutableSourceEagerHydrationData=[c,e]:b.mutableSourceEagerHydrationData.push(c,
  	e);return new nl(b)};reactDom_production_min.render=function(a,b,c){if(!pl(b))throw Error(p(200));return sl(null,a,b,!1,c)};reactDom_production_min.unmountComponentAtNode=function(a){if(!pl(a))throw Error(p(40));return a._reactRootContainer?(Sk(function(){sl(null,null,a,!1,function(){a._reactRootContainer=null;a[uf]=null;});}),!0):!1};reactDom_production_min.unstable_batchedUpdates=Rk;
  	reactDom_production_min.unstable_renderSubtreeIntoContainer=function(a,b,c,d){if(!pl(c))throw Error(p(200));if(null==a||void 0===a._reactInternals)throw Error(p(38));return sl(a,b,c,!1,d)};reactDom_production_min.version="18.2.0-next-9e3b772b8-20220608";
  	return reactDom_production_min;
  }

  (function (module) {

  	function checkDCE() {
  	  /* global __REACT_DEVTOOLS_GLOBAL_HOOK__ */
  	  if (
  	    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === 'undefined' ||
  	    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== 'function'
  	  ) {
  	    return;
  	  }
  	  try {
  	    // Verify that the code above has been dead code eliminated (DCE'd).
  	    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
  	  } catch (err) {
  	    // DevTools shouldn't crash React, no matter what.
  	    // We should still report in case we break this code.
  	    console.error(err);
  	  }
  	}

  	{
  	  // DCE check should happen before ReactDOM bundle executes so that
  	  // DevTools can report bad minification during injection.
  	  checkDCE();
  	  module.exports = requireReactDom_production_min();
  	}
  } (reactDom));

  var createRoot;

  var m = reactDomExports;
  {
    createRoot = m.createRoot;
    m.hydrateRoot;
  }

  const style$a = document.createElement("style");
  style$a.textContent = ":root {\n  color-scheme: light;\n  --bg: #fbfbfc;\n  --panel: #ffffff;\n  --raised: #ffffff;\n  --hover: #f1f1f4;\n  --selected: #e8eaf9;\n  --border: #e3e3e8;\n  --text: #1c1d22;\n  --muted: #62646e;\n  --accent: #4f5bd5;\n  --on-accent: #ffffff;\n  --danger: #c93434;\n  --warning: #a86400;\n  --success: #1b7f4b;\n  --shadow: 0 8px 30px rgb(20 20 40 / 0.16), 0 1px 3px rgb(20 20 40 / 0.1);\n  --radius: 6px;\n  --font: Inter, system-ui, -apple-system, \"Segoe UI\", sans-serif;\n  --mono: ui-monospace, \"SF Mono\", Menlo, monospace;\n  --main-store: #c2571a;\n  --worker-store: #0f8573;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --bg: #0f1013;\n  --panel: #151619;\n  --raised: #1d1e23;\n  --hover: #202126;\n  --selected: #282b45;\n  --border: #292a31;\n  --text: #e8e8ec;\n  --muted: #9698a3;\n  --accent: #7682f0;\n  --on-accent: #0f1013;\n  --danger: #f07070;\n  --warning: #e0a040;\n  --success: #4cc38a;\n  --shadow: 0 8px 30px rgb(0 0 0 / 0.5), 0 0 0 1px #292a31;\n  --main-store: #f0884a;\n  --worker-store: #3fc4ad;\n}\n";
  document.head.append(style$a);

  var shimExports = {};
  var shim = {
    get exports(){ return shimExports; },
    set exports(v){ shimExports = v; },
  };

  var useSyncExternalStoreShim_production_min = {};

  /**
   * @license React
   * use-sync-external-store-shim.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */

  var hasRequiredUseSyncExternalStoreShim_production_min;

  function requireUseSyncExternalStoreShim_production_min () {
  	if (hasRequiredUseSyncExternalStoreShim_production_min) return useSyncExternalStoreShim_production_min;
  	hasRequiredUseSyncExternalStoreShim_production_min = 1;
  var e=store.reactExports;function h(a,b){return a===b&&(0!==a||1/a===1/b)||a!==a&&b!==b}var k="function"===typeof Object.is?Object.is:h,l=e.useState,m=e.useEffect,n=e.useLayoutEffect,p=e.useDebugValue;function q(a,b){var d=b(),f=l({inst:{value:d,getSnapshot:b}}),c=f[0].inst,g=f[1];n(function(){c.value=d;c.getSnapshot=b;r(c)&&g({inst:c});},[a,d,b]);m(function(){r(c)&&g({inst:c});return a(function(){r(c)&&g({inst:c});})},[a]);p(d);return d}
  	function r(a){var b=a.getSnapshot;a=a.value;try{var d=b();return !k(a,d)}catch(f){return !0}}function t(a,b){return b()}var u="undefined"===typeof window||"undefined"===typeof window.document||"undefined"===typeof window.document.createElement?t:q;useSyncExternalStoreShim_production_min.useSyncExternalStore=void 0!==e.useSyncExternalStore?e.useSyncExternalStore:u;
  	return useSyncExternalStoreShim_production_min;
  }

  (function (module) {

  	{
  	  module.exports = requireUseSyncExternalStoreShim_production_min();
  	}
  } (shim));

  var withSelectorExports = {};
  var withSelector = {
    get exports(){ return withSelectorExports; },
    set exports(v){ withSelectorExports = v; },
  };

  var withSelector_production_min = {};

  /**
   * @license React
   * use-sync-external-store-shim/with-selector.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */

  var hasRequiredWithSelector_production_min;

  function requireWithSelector_production_min () {
  	if (hasRequiredWithSelector_production_min) return withSelector_production_min;
  	hasRequiredWithSelector_production_min = 1;
  var h=store.reactExports,n=shimExports;function p(a,b){return a===b&&(0!==a||1/a===1/b)||a!==a&&b!==b}var q="function"===typeof Object.is?Object.is:p,r=n.useSyncExternalStore,t=h.useRef,u=h.useEffect,v=h.useMemo,w=h.useDebugValue;
  	withSelector_production_min.useSyncExternalStoreWithSelector=function(a,b,e,l,g){var c=t(null);if(null===c.current){var f={hasValue:!1,value:null};c.current=f;}else f=c.current;c=v(function(){function a(a){if(!c){c=!0;d=a;a=l(a);if(void 0!==g&&f.hasValue){var b=f.value;if(g(b,a))return k=b}return k=a}b=k;if(q(d,a))return b;var e=l(a);if(void 0!==g&&g(b,e))return b;d=a;return k=e}var c=!1,d,k,m=void 0===e?null:e;return [function(){return a(b())},null===m?void 0:function(){return a(m())}]},[b,e,l,g]);var d=r(a,c[0],c[1]);
  	u(function(){f.hasValue=!0;f.value=d;},[d]);w(d);return d};
  	return withSelector_production_min;
  }

  (function (module) {

  	{
  	  module.exports = requireWithSelector_production_min();
  	}
  } (withSelector));

  // Default to a dummy "batch" implementation that just runs the callback
  function defaultNoopBatch(callback) {
    callback();
  }

  let batch = defaultNoopBatch; // Allow injecting another batching function later

  const setBatch = newBatch => batch = newBatch; // Supply a getter just to skip dealing with ESM bindings

  const getBatch = () => batch;

  const ReactReduxContext = /*#__PURE__*/store.reactExports.createContext(null);

  /**
   * A hook to access the value of the `ReactReduxContext`. This is a low-level
   * hook that you should usually not need to call directly.
   *
   * @returns {any} the value of the `ReactReduxContext`
   *
   * @example
   *
   * import React from 'react'
   * import { useReduxContext } from 'react-redux'
   *
   * export const CounterComponent = () => {
   *   const { store } = useReduxContext()
   *   return <div>{store.getState()}</div>
   * }
   */
  function useReduxContext() {
    const contextValue = store.reactExports.useContext(ReactReduxContext);

    return contextValue;
  }

  const notInitialized = () => {
    throw new Error('uSES not initialized!');
  };

  let useSyncExternalStoreWithSelector = notInitialized;
  const initializeUseSelector = fn => {
    useSyncExternalStoreWithSelector = fn;
  };

  const refEquality = (a, b) => a === b;
  /**
   * Hook factory, which creates a `useSelector` hook bound to a given context.
   *
   * @param {React.Context} [context=ReactReduxContext] Context passed to your `<Provider>`.
   * @returns {Function} A `useSelector` hook bound to the specified context.
   */


  function createSelectorHook(context = ReactReduxContext) {
    const useReduxContext$1 = context === ReactReduxContext ? useReduxContext : () => store.reactExports.useContext(context);
    return function useSelector(selector, equalityFn = refEquality) {

      const {
        store: store$1,
        subscription,
        getServerState
      } = useReduxContext$1();
      const selectedState = useSyncExternalStoreWithSelector(subscription.addNestedSub, store$1.getState, getServerState || store$1.getState, selector, equalityFn);
      store.reactExports.useDebugValue(selectedState);
      return selectedState;
    };
  }
  /**
   * A hook to access the redux store's state. This hook takes a selector function
   * as an argument. The selector is called with the store state.
   *
   * This hook takes an optional equality comparison function as the second parameter
   * that allows you to customize the way the selected state is compared to determine
   * whether the component needs to be re-rendered.
   *
   * @param {Function} selector the selector function
   * @param {Function=} equalityFn the function that will be used to determine equality
   *
   * @returns {any} the selected state
   *
   * @example
   *
   * import React from 'react'
   * import { useSelector } from 'react-redux'
   *
   * export const CounterComponent = () => {
   *   const counter = useSelector(state => state.counter)
   *   return <div>{counter}</div>
   * }
   */

  const useSelector = /*#__PURE__*/createSelectorHook();

  var reactIsExports$1 = {};
  var reactIs$2 = {
    get exports(){ return reactIsExports$1; },
    set exports(v){ reactIsExports$1 = v; },
  };

  var reactIs_production_min$1 = {};

  /** @license React v16.13.1
   * react-is.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */

  var hasRequiredReactIs_production_min$1;

  function requireReactIs_production_min$1 () {
  	if (hasRequiredReactIs_production_min$1) return reactIs_production_min$1;
  	hasRequiredReactIs_production_min$1 = 1;
  var b="function"===typeof Symbol&&Symbol.for,c=b?Symbol.for("react.element"):60103,d=b?Symbol.for("react.portal"):60106,e=b?Symbol.for("react.fragment"):60107,f=b?Symbol.for("react.strict_mode"):60108,g=b?Symbol.for("react.profiler"):60114,h=b?Symbol.for("react.provider"):60109,k=b?Symbol.for("react.context"):60110,l=b?Symbol.for("react.async_mode"):60111,m=b?Symbol.for("react.concurrent_mode"):60111,n=b?Symbol.for("react.forward_ref"):60112,p=b?Symbol.for("react.suspense"):60113,q=b?
  	Symbol.for("react.suspense_list"):60120,r=b?Symbol.for("react.memo"):60115,t=b?Symbol.for("react.lazy"):60116,v=b?Symbol.for("react.block"):60121,w=b?Symbol.for("react.fundamental"):60117,x=b?Symbol.for("react.responder"):60118,y=b?Symbol.for("react.scope"):60119;
  	function z(a){if("object"===typeof a&&null!==a){var u=a.$$typeof;switch(u){case c:switch(a=a.type,a){case l:case m:case e:case g:case f:case p:return a;default:switch(a=a&&a.$$typeof,a){case k:case n:case t:case r:case h:return a;default:return u}}case d:return u}}}function A(a){return z(a)===m}reactIs_production_min$1.AsyncMode=l;reactIs_production_min$1.ConcurrentMode=m;reactIs_production_min$1.ContextConsumer=k;reactIs_production_min$1.ContextProvider=h;reactIs_production_min$1.Element=c;reactIs_production_min$1.ForwardRef=n;reactIs_production_min$1.Fragment=e;reactIs_production_min$1.Lazy=t;reactIs_production_min$1.Memo=r;reactIs_production_min$1.Portal=d;
  	reactIs_production_min$1.Profiler=g;reactIs_production_min$1.StrictMode=f;reactIs_production_min$1.Suspense=p;reactIs_production_min$1.isAsyncMode=function(a){return A(a)||z(a)===l};reactIs_production_min$1.isConcurrentMode=A;reactIs_production_min$1.isContextConsumer=function(a){return z(a)===k};reactIs_production_min$1.isContextProvider=function(a){return z(a)===h};reactIs_production_min$1.isElement=function(a){return "object"===typeof a&&null!==a&&a.$$typeof===c};reactIs_production_min$1.isForwardRef=function(a){return z(a)===n};reactIs_production_min$1.isFragment=function(a){return z(a)===e};reactIs_production_min$1.isLazy=function(a){return z(a)===t};
  	reactIs_production_min$1.isMemo=function(a){return z(a)===r};reactIs_production_min$1.isPortal=function(a){return z(a)===d};reactIs_production_min$1.isProfiler=function(a){return z(a)===g};reactIs_production_min$1.isStrictMode=function(a){return z(a)===f};reactIs_production_min$1.isSuspense=function(a){return z(a)===p};
  	reactIs_production_min$1.isValidElementType=function(a){return "string"===typeof a||"function"===typeof a||a===e||a===m||a===g||a===f||a===p||a===q||"object"===typeof a&&null!==a&&(a.$$typeof===t||a.$$typeof===r||a.$$typeof===h||a.$$typeof===k||a.$$typeof===n||a.$$typeof===w||a.$$typeof===x||a.$$typeof===y||a.$$typeof===v)};reactIs_production_min$1.typeOf=z;
  	return reactIs_production_min$1;
  }

  (function (module) {

  	{
  	  module.exports = requireReactIs_production_min$1();
  	}
  } (reactIs$2));

  var reactIs$1 = reactIsExports$1;
  var FORWARD_REF_STATICS = {
    '$$typeof': true,
    render: true,
    defaultProps: true,
    displayName: true,
    propTypes: true
  };
  var MEMO_STATICS = {
    '$$typeof': true,
    compare: true,
    defaultProps: true,
    displayName: true,
    propTypes: true,
    type: true
  };
  var TYPE_STATICS = {};
  TYPE_STATICS[reactIs$1.ForwardRef] = FORWARD_REF_STATICS;
  TYPE_STATICS[reactIs$1.Memo] = MEMO_STATICS;

  var reactIsExports = {};
  var reactIs = {
    get exports(){ return reactIsExports; },
    set exports(v){ reactIsExports = v; },
  };

  var reactIs_production_min = {};

  /**
   * @license React
   * react-is.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */

  var hasRequiredReactIs_production_min;

  function requireReactIs_production_min () {
  	if (hasRequiredReactIs_production_min) return reactIs_production_min;
  	hasRequiredReactIs_production_min = 1;
  var b=Symbol.for("react.element"),c=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),e=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),g=Symbol.for("react.provider"),h=Symbol.for("react.context"),k=Symbol.for("react.server_context"),l=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),n=Symbol.for("react.suspense_list"),p=Symbol.for("react.memo"),q=Symbol.for("react.lazy"),t=Symbol.for("react.offscreen"),u;u=Symbol.for("react.module.reference");
  	function v(a){if("object"===typeof a&&null!==a){var r=a.$$typeof;switch(r){case b:switch(a=a.type,a){case d:case f:case e:case m:case n:return a;default:switch(a=a&&a.$$typeof,a){case k:case h:case l:case q:case p:case g:return a;default:return r}}case c:return r}}}reactIs_production_min.ContextConsumer=h;reactIs_production_min.ContextProvider=g;reactIs_production_min.Element=b;reactIs_production_min.ForwardRef=l;reactIs_production_min.Fragment=d;reactIs_production_min.Lazy=q;reactIs_production_min.Memo=p;reactIs_production_min.Portal=c;reactIs_production_min.Profiler=f;reactIs_production_min.StrictMode=e;reactIs_production_min.Suspense=m;
  	reactIs_production_min.SuspenseList=n;reactIs_production_min.isAsyncMode=function(){return !1};reactIs_production_min.isConcurrentMode=function(){return !1};reactIs_production_min.isContextConsumer=function(a){return v(a)===h};reactIs_production_min.isContextProvider=function(a){return v(a)===g};reactIs_production_min.isElement=function(a){return "object"===typeof a&&null!==a&&a.$$typeof===b};reactIs_production_min.isForwardRef=function(a){return v(a)===l};reactIs_production_min.isFragment=function(a){return v(a)===d};reactIs_production_min.isLazy=function(a){return v(a)===q};reactIs_production_min.isMemo=function(a){return v(a)===p};
  	reactIs_production_min.isPortal=function(a){return v(a)===c};reactIs_production_min.isProfiler=function(a){return v(a)===f};reactIs_production_min.isStrictMode=function(a){return v(a)===e};reactIs_production_min.isSuspense=function(a){return v(a)===m};reactIs_production_min.isSuspenseList=function(a){return v(a)===n};
  	reactIs_production_min.isValidElementType=function(a){return "string"===typeof a||"function"===typeof a||a===d||a===f||a===e||a===m||a===n||a===t||"object"===typeof a&&null!==a&&(a.$$typeof===q||a.$$typeof===p||a.$$typeof===g||a.$$typeof===h||a.$$typeof===l||a.$$typeof===u||void 0!==a.getModuleId)?!0:!1};reactIs_production_min.typeOf=v;
  	return reactIs_production_min;
  }

  (function (module) {

  	{
  	  module.exports = requireReactIs_production_min();
  	}
  } (reactIs));

  // well as nesting subscriptions of descendant components, so that we can ensure the
  // ancestor components re-render before descendants

  function createListenerCollection() {
    const batch = getBatch();
    let first = null;
    let last = null;
    return {
      clear() {
        first = null;
        last = null;
      },

      notify() {
        batch(() => {
          let listener = first;

          while (listener) {
            listener.callback();
            listener = listener.next;
          }
        });
      },

      get() {
        let listeners = [];
        let listener = first;

        while (listener) {
          listeners.push(listener);
          listener = listener.next;
        }

        return listeners;
      },

      subscribe(callback) {
        let isSubscribed = true;
        let listener = last = {
          callback,
          next: null,
          prev: last
        };

        if (listener.prev) {
          listener.prev.next = listener;
        } else {
          first = listener;
        }

        return function unsubscribe() {
          if (!isSubscribed || first === null) return;
          isSubscribed = false;

          if (listener.next) {
            listener.next.prev = listener.prev;
          } else {
            last = listener.prev;
          }

          if (listener.prev) {
            listener.prev.next = listener.next;
          } else {
            first = listener.next;
          }
        };
      }

    };
  }

  const nullListeners = {
    notify() {},

    get: () => []
  };
  function createSubscription(store, parentSub) {
    let unsubscribe;
    let listeners = nullListeners;

    function addNestedSub(listener) {
      trySubscribe();
      return listeners.subscribe(listener);
    }

    function notifyNestedSubs() {
      listeners.notify();
    }

    function handleChangeWrapper() {
      if (subscription.onStateChange) {
        subscription.onStateChange();
      }
    }

    function isSubscribed() {
      return Boolean(unsubscribe);
    }

    function trySubscribe() {
      if (!unsubscribe) {
        unsubscribe = parentSub ? parentSub.addNestedSub(handleChangeWrapper) : store.subscribe(handleChangeWrapper);
        listeners = createListenerCollection();
      }
    }

    function tryUnsubscribe() {
      if (unsubscribe) {
        unsubscribe();
        unsubscribe = undefined;
        listeners.clear();
        listeners = nullListeners;
      }
    }

    const subscription = {
      addNestedSub,
      notifyNestedSubs,
      handleChangeWrapper,
      isSubscribed,
      trySubscribe,
      tryUnsubscribe,
      getListeners: () => listeners
    };
    return subscription;
  }

  // To get around it, we can conditionally useEffect on the server (no-op) and
  // useLayoutEffect in the browser. We need useLayoutEffect to ensure the store
  // subscription callback always has the selector from the latest render commit
  // available, otherwise a store update may happen between render and the effect,
  // which may cause missed updates; we also must ensure the store subscription
  // is created synchronously, otherwise a store update may occur before the
  // subscription is created and an inconsistent state may be observed
  // Matches logic in React's `shared/ExecutionEnvironment` file

  const canUseDOM = !!(typeof window !== 'undefined' && typeof window.document !== 'undefined' && typeof window.document.createElement !== 'undefined');
  const useIsomorphicLayoutEffect = canUseDOM ? store.reactExports.useLayoutEffect : store.reactExports.useEffect;

  function Provider({
    store: store$1,
    context,
    children,
    serverState
  }) {
    const contextValue = store.reactExports.useMemo(() => {
      const subscription = createSubscription(store$1);
      return {
        store: store$1,
        subscription,
        getServerState: serverState ? () => serverState : undefined
      };
    }, [store$1, serverState]);
    const previousState = store.reactExports.useMemo(() => store$1.getState(), [store$1]);
    useIsomorphicLayoutEffect(() => {
      const {
        subscription
      } = contextValue;
      subscription.onStateChange = subscription.notifyNestedSubs;
      subscription.trySubscribe();

      if (previousState !== store$1.getState()) {
        subscription.notifyNestedSubs();
      }

      return () => {
        subscription.tryUnsubscribe();
        subscription.onStateChange = undefined;
      };
    }, [contextValue, previousState]);
    const Context = context || ReactReduxContext; // @ts-ignore 'AnyAction' is assignable to the constraint of type 'A', but 'A' could be instantiated with a different subtype

    return /*#__PURE__*/store.React.createElement(Context.Provider, {
      value: contextValue
    }, children);
  }

  // The primary entry point assumes we're working with standard ReactDOM/RN, but
  initializeUseSelector(withSelectorExports.useSyncExternalStoreWithSelector);
  // with standard React renderers (ReactDOM, React Native)

  setBatch(reactDomExports.unstable_batchedUpdates);

  // How long an unused value stays up to date, so returning to a page is instant.
  // Entries expire on the second sweep after their last use.
  const SWEEP_MS = 5_000;
  let worker;
  let nextId$1 = 0;
  const buckets$1 = new Map();
  const subscribed = new Map();
  const add = new Map();
  let remove = [];
  let flushQueued = false;
  let unused = new Set();
  let expiring = new Set();
  let sweepQueued = false;
  function initializeWorkerStoreListener(w) {
    worker = w;
    w.addEventListener("message", ({
      data
    }) => {
      data.forEach(({
        id,
        value
      }) => subscribed.get(id)?.receive(value));
    });

    // Covers components that mounted before the worker was ready.
    subscribed.forEach(entry => add.set(entry.id, toMessage(entry)));
    remove = [];
    flush();
  }
  const toMessage = ({
    id,
    selector,
    params
  }) => ({
    id,
    selector,
    params
  });
  function flush() {
    flushQueued = false;
    if (!worker || !add.size && !remove.length) return;
    const message = {
      type: "subscriptions",
      add: [...add.values()],
      remove
    };
    add.clear();
    remove = [];
    try {
      worker.postMessage(message);
    } catch {
      // Params that cannot be cloned must not hold back the other subscriptions.
      const errors = [];
      worker.postMessage({
        ...message,
        add: []
      });
      for (const subscription of message.add) {
        try {
          worker.postMessage({
            ...message,
            add: [subscription],
            remove: []
          });
        } catch (error) {
          errors.push(error);
        }
      }
      throw errors[0];
    }
  }

  // React runs the effects of one commit together, so everything that mounts at
  // once subscribes, and gets its first value, in one message.
  function queueFlush() {
    if (flushQueued) return;
    flushQueued = true;
    queueMicrotask(flush);
  }
  function sweep() {
    sweepQueued = false;
    expiring.forEach(forget);
    expiring = unused;
    unused = new Set();
    if (expiring.size) queueSweep();
  }
  function queueSweep() {
    if (sweepQueued) return;
    sweepQueued = true;
    setTimeout(sweep, SWEEP_MS);
  }
  function forget(entry) {
    const key = keyOf$1(entry.selector, entry.params);
    const others = (buckets$1.get(key) ?? []).filter(other => other !== entry);
    if (others.length) buckets$1.set(key, others);else buckets$1.delete(key);

    // Nothing to undo if the worker was never told about it.
    if (subscribed.delete(entry.id) && !add.delete(entry.id)) {
      remove.push(entry.id);
      queueFlush();
    }
  }

  // Different params may share a key, `matches` tells them apart.
  // shortcut: object params of one selector share a bucket that is searched in
  // order, hash them if a selector is ever used with thousands of different ones.
  function keyOf$1(selector, params) {
    let key = selector;
    for (const param of params) {
      key += typeof param === "object" ? " {}" : ` ${String(param)}`;
    }
    return key;
  }
  const matches$1 = (entry, selector, params) => entry.selector === selector && store.dequal(entry.params, params);
  function entryFor(selector, params) {
    const key = keyOf$1(selector, params);
    const bucket = buckets$1.get(key) ?? [];
    const existing = bucket.find(entry => matches$1(entry, selector, params));
    if (existing) return existing;
    const entry = createEntry(selector, params);
    buckets$1.set(key, [...bucket, entry]);
    // React may never commit this render, so an entry starts out unused.
    unused.add(entry);
    queueSweep();
    return entry;
  }
  function createEntry(selector, params) {
    const listeners = new Set();
    let current;
    const entry = {
      id: ++nextId$1,
      selector,
      params,
      replaced: false,
      get: () => current,
      receive(received) {
        const value = current ? reuse(current.value, received) : received;
        if (current && Object.is(value, current.value)) return;
        current = {
          value
        };
        listeners.forEach(changed => changed());
      },
      subscribe(changed) {
        listeners.add(changed);
        unused.delete(entry);
        expiring.delete(entry);
        entry.replaced = false;
        if (!subscribed.has(entry.id)) {
          subscribed.set(entry.id, entry);
          add.set(entry.id, toMessage(entry));
          queueFlush();
        }
        return () => {
          listeners.delete(changed);
          if (listeners.size) return;
          if (entry.replaced) {
            forget(entry);
          } else {
            unused.add(entry);
            queueSweep();
          }
        };
      }
    };
    return entry;
  }

  /**
   * Every value from the worker is a fresh copy. This puts the previous objects
   * back wherever nothing changed, so memoized components do not render again.
   * Changes `next` in place.
   */
  function reuse(previous, next) {
    try {
      return reuseDeep(previous, next);
    } catch (error) {
      // A circular value overflows the stack. Nothing inside it was changed yet.
      if (error instanceof RangeError) return next;
      throw error;
    }
  }
  const isPlain = value => typeof value === "object" && value !== null && Object.getPrototypeOf(value) === Object.prototype;
  function reuseDeep(previous, next) {
    if (Object.is(previous, next)) return previous;
    const arrays = Array.isArray(previous) && Array.isArray(next);
    if (!arrays && !(isPlain(previous) && isPlain(next))) return next;
    const keys = Object.keys(next);
    let equal = keys.length === Object.keys(previous).length && (!arrays || previous.length === next.length);
    for (const key of keys) {
      if (!Object.prototype.hasOwnProperty.call(previous, key)) {
        equal = false;
        continue;
      }
      const value = reuseDeep(previous[key], next[key]);
      next[key] = value;
      if (!Object.is(value, previous[key])) equal = false;
    }
    return equal ? previous : next;
  }

  /** Sends an action, or a call to a worker thunk, to the store in the worker. */
  function dispatch$1(action) {
    // Subscriptions made before this action must reach the worker before it.
    flush();
    worker?.postMessage({
      type: "dispatch",
      action
    });
  }
  function useWorkerSelector(selector, {
    params = [],
    defaultValue
  } = {}) {
    const previous = store.reactExports.useRef();
    let entry = previous.current;
    if (!entry || !matches$1(entry, selector.name, params)) {
      if (entry) entry.replaced = true;
      entry = previous.current = entryFor(selector.name, params);
    }

    // The last value stays until the value for new params arrives.
    const last = store.reactExports.useRef({
      value: defaultValue
    });
    const current = store.reactExports.useSyncExternalStore(entry.subscribe, entry.get, entry.get);
    if (current) last.current = current;
    return last.current;
  }

  // Only types are imported, so the tests can run this in Node, which cannot load Redux Toolkit.

  const SYNCED = "workspace/synced";

  /**
   * Adds an action to the list a new store replays. Teammates' updates in a row are merged,
   * so a long session stays quick to replay.
   */
  function record(journal, action) {
    if (action.type !== SYNCED) {
      journal.push(action);
      return;
    }
    const {
      created,
      issues,
      comments
    } = action.payload;
    const last = journal[journal.length - 1];
    if (last?.type === SYNCED) {
      const {
        payload
      } = last;
      // An update applies what it created, then changes, then comments. Merging must keep
      // the order, since notification ids and who gets notified both depend on it.
      const inOrder = (!payload.comments.length || !created.length && !issues.length) && (!payload.issues.length || !created.length);
      if (inOrder) {
        payload.created.push(...created);
        payload.issues.push(...issues);
        payload.comments.push(...comments);
        return;
      }
    }
    // A copy, since the lists grow and this action belongs to the caller.
    const payload = {
      created: [...created],
      issues: [...issues],
      comments: [...comments]
    };
    journal.push({
      type: SYNCED,
      payload
    });
  }

  // The teammates: a stream of updates like the ones a server would push.
  const PEOPLE = 1_000;
  const TEAMS = 40;
  const RECENT = 2_000;
  const TITLES$2 = ["Checkout button stays disabled after a failed payment", "Search results jump while typing", "Add keyboard navigation to the date picker", "Export fails for workspaces with archived projects", "Login page flashes the old theme", "Retry webhooks that time out", "Show who changed a setting in the audit log", "Reduce memory use of the activity chart"];
  const COMMENTS = ["Picked this up, I should have something to review today.", "I can reproduce it on staging, but not locally.", "The fix is out, can someone confirm?", "Moving this along, the design is approved.", "Two more customers reported this today.", "Let's keep this small and do the rest in a follow-up."];
  // In review, in progress, todo, and done come up more often than backlog and canceled.
  const STATUS_ODDS = [0, 0, 1, 1, 1, 2, 2, 3, 4, 4, 4, 5];
  const below = n => Math.floor(Math.random() * n);
  const pick = from => from[below(from.length)];
  const chance = p => Math.random() < p;
  function randomChanges(actor) {
    const kind = Math.random();
    if (kind < 0.55) return {
      status: pick(STATUS_ODDS)
    };
    if (kind < 0.8) return {
      priority: 1 + below(4)
    };
    // People mostly take issues themselves.
    return {
      assignee: chance(0.85) ? actor : null
    };
  }
  function randomSync(size, newId) {
    const at = store.now();
    // Mostly the newest issues, which are the ones people have on screen.
    const recent = () => size - 1 - Math.floor(Math.min(size, RECENT) * Math.random() ** 2);
    // Never the signed-in person, who is number 0.
    const someone = () => 1 + below(PEOPLE - 1);
    const issues = Array.from({
      length: 1 + below(3)
    }, () => {
      const actor = someone();
      return {
        id: recent(),
        changes: randomChanges(actor),
        actor,
        at
      };
    });
    const comments = chance(0.3) ? [{
      id: newId(),
      issue: recent(),
      author: someone(),
      body: pick(COMMENTS),
      createdAt: at
    }] : [];
    const created = [];
    if (chance(0.04)) {
      // The first people each belong to the team with the same number.
      const team = below(TEAMS);
      const issue = {
        id: newId(),
        title: pick(TITLES$2),
        team,
        status: 2,
        priority: 1 + below(4),
        assignee: team
      };
      created.push({
        issue,
        actor: someone(),
        at
      });
    }
    return store.synced({
      issues,
      created,
      comments
    });
  }
  /** Returns a function that sets the rate per second and workspace size. A rate of 0 pauses. */
  function createSimulator({
    send,
    pending,
    skipped,
    newId
  }) {
    let timer;
    return (rate, size) => {
      clearTimeout(timer);
      if (rate <= 0) return;
      const period = 1_000 / rate;
      let due = performance.now() + period;
      let firstDue = null;
      const tick = () => {
        // A skipped update is as late as the next one sent, whichever thread was behind.
        firstDue ??= due;
        // Updates that came due while this thread was blocked never got a tick of their own.
        const missed = Math.floor((performance.now() - due) / period);
        if (missed > 0) {
          skipped(missed);
          due += missed * period;
        }
        due += period;
        // Set before sending, which may pause or change the rate.
        timer = setTimeout(tick, Math.max(0, due - performance.now()));
        // One at a time, so both modes have the same queue.
        if (pending() > 0) return skipped(1);
        send(randomSync(size, newId), firstDue);
        firstDue = null;
      };
      timer = setTimeout(tick, period);
    };
  }

  var _jsxFileName$w = "demo/workspace/runtime/index.tsx";
  let runtime = {
    mode: "worker",
    size: 300_000,
    switching: true,
    syncRate: 2
  };
  let connection;
  let lastConnection = 0;
  let lastId;
  let requestedAt = 0;
  /** Whether the current store has loaded. Until then it would lose any action it got. */
  let ready = false;

  /** Every page action the store has been sent, for the next store to replay. */
  let journal = [];
  /** The revision of a store that has seen them all. */
  let sent = 0;
  /** Page actions from while the store was loading. */
  let held = [];
  /** Sent, but not yet on screen. */
  const waiting = new Set();
  const runtimeListeners = new Set();
  const updateListeners = new Set();
  const stats = {
    reducerMs: 0,
    selectorMs: 0,
    selectorRuns: 0,
    dispatches: 0,
    get pending() {
      return waiting.size;
    },
    skippedSyncs: 0,
    slowest: null,
    loadMs: null
  };
  function addTimings({
    reducerMs,
    selectorMs,
    selectorRuns,
    slowest
  }) {
    stats.reducerMs += reducerMs;
    stats.selectorMs += selectorMs;
    stats.selectorRuns += selectorRuns;
    stats.slowest = slowest;
  }
  function update(changes) {
    runtime = {
      ...runtime,
      ...changes
    };
    runSimulator();
    runtimeListeners.forEach(changed => changed());
  }

  /** Ends the wait for a store that will never load, so the other one can be chosen. */
  function fail(id, error) {
    console.error(`The ${runtime.mode} store failed`, error);
    if (id === connection.id && !ready) update({
      switching: false
    });
  }
  function connectWorker(id) {
    const worker = new Worker(new URL("worker-f51e3830.js", module.uri));
    worker.addEventListener("error", event => fail(id, event.message || event));
    worker.addEventListener("messageerror", event => fail(id, event));
    const {
      port1,
      port2
    } = new MessageChannel();
    port1.onmessage = ({
      data
    }) => addTimings(data);
    worker.postMessage({
      type: "connect",
      store: id,
      port: port2
    }, [port2]);
    initializeWorkerStoreListener(worker);
    return {
      id,
      mode: "worker",
      local: null,
      send: dispatch$1,
      load: (...args) => dispatch$1(store.thunks.loadWorkspace(...args)),
      release() {
        port1.close();
        worker.terminate();
      }
    };
  }
  function connectMain(id) {
    // The last report of a replaced store would count as work of the new one.
    const report = store.createReport(timings => {
      if (id === connection.id) addTimings(timings);
    });
    const store$1 = store.createStore(report);
    return {
      id,
      mode: "main",
      local: {
        store: store$1,
        selectors: store.instrumentedSelectors(report)
      },
      send: store$1.dispatch,
      load: (...args) => void store$1.dispatch(store.thunks.loadWorkspace.fn(...args)).catch(error => fail(id, error)),
      release() {
        // React may keep the last tree, and with it this store, for a while. Emptying the
        // store frees the issues now, once the components that read it are gone.
        setTimeout(() => {
          store$1.dispatch(store.loading({
            size: 0
          }));
          store.releaseSelectors(store$1.getState());
        });
      }
    };
  }
  function connect(mode, size) {
    connection?.release();
    requestedAt = performance.now();
    ready = false;
    waiting.clear();
    stats.loadMs = null;
    const id = ++lastConnection;
    connection = mode === "worker" ? connectWorker(id) : connectMain(id);
    connection.load(size, journal, sent);
    update({
      mode,
      size,
      switching: true
    });
  }
  function loadedInto(from) {
    if (from !== connection || ready) return;
    ready = true;
    stats.loadMs = performance.now() - requestedAt;
    held.splice(0).forEach(action => send(action));
    update({
      switching: false
    });
  }
  function send(action, due = performance.now()) {
    record(journal, action);
    sent++;
    stats.dispatches++;
    // A hidden page never paints.
    if (!document.hidden) {
      waiting.add({
        revision: sent,
        at: due,
        type: action.type
      });
    }
    connection.send(action);
  }

  /** Reports the updates a render has just shown, once the browser has painted it. */
  function painted(revision) {
    const shown = [...waiting].filter(update => update.revision <= revision);
    if (!shown.length) return;
    const {
      mode
    } = connection;
    requestAnimationFrame(() => {
      // Animation frames run before the paint, and the next task runs after it.
      const {
        port1,
        port2
      } = new MessageChannel();
      port1.onmessage = () => {
        port1.close();
        const now = performance.now();
        for (const update of shown) {
          if (!waiting.delete(update)) continue;
          const {
            at,
            type
          } = update;
          updateListeners.forEach(listener => listener({
            ms: now - at,
            mode,
            type
          }));
        }
      };
      port2.postMessage(null);
    });
  }
  function dispatch(action, due) {
    if (ready) send(action, due);else held.push(action);
  }
  const newId = () => ++lastId;
  const SEEDED_PROJECTS = 1_200;
  /**
   * New ids directly follow the seeded ones. A gap turns the issues table into a hash table,
   * which is over a hundred times slower to copy. Projects share these ids.
   */
  const lastSeeded = size => Math.max(size, SEEDED_PROJECTS) - 1;
  const simulate = createSimulator({
    send: dispatch,
    pending: () => stats.pending,
    skipped: count => stats.skippedSyncs += count,
    newId
  });
  function runSimulator() {
    simulate(ready && !document.hidden ? runtime.syncRate : 0, runtime.size);
  }
  function start() {
    const params = new URLSearchParams(location.search);
    const mode = params.get("store") === "main" ? "main" : "worker";
    const requested = Math.floor(Number(params.get("size")));
    const size = requested > 0 ? requested : runtime.size;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) waiting.clear();
      runSimulator();
    });
    window.workspaceDemo = {
      setMode,
      setSize,
      setSyncRate,
      stats
    };
    lastId = lastSeeded(size);
    connect(mode, size);
  }
  function setMode(mode) {
    if (mode !== runtime.mode) connect(mode, runtime.size);
  }
  function setSize(size) {
    journal = [];
    held = [];
    sent = 0;
    lastId = lastSeeded(size);
    connect(runtime.mode, size);
  }
  function setSyncRate(perSecond) {
    update({
      syncRate: Math.min(60, Math.max(0, perSecond))
    });
  }
  function onUpdate(listener) {
    updateListeners.add(listener);
    return () => void updateListeners.delete(listener);
  }
  function subscribe$2(changed) {
    runtimeListeners.add(changed);
    return () => void runtimeListeners.delete(changed);
  }
  const useRuntime = () => store.reactExports.useSyncExternalStore(subscribe$2, () => runtime);
  const ConnectionContext = store.reactExports.createContext(null);
  function StoreProvider({
    children
  }) {
    const current = store.reactExports.useSyncExternalStore(subscribe$2, () => connection);
    const content = /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement(Watcher, {
      __source: {
        fileName: _jsxFileName$w,
        lineNumber: 299,
        columnNumber: 7
      }
    }), children);
    return /*#__PURE__*/store.React.createElement(ConnectionContext.Provider, {
      value: current,
      __source: {
        fileName: _jsxFileName$w,
        lineNumber: 304,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement(store.reactExports.Fragment, {
      key: current.id,
      __source: {
        fileName: _jsxFileName$w,
        lineNumber: 305,
        columnNumber: 7
      }
    }, current.local ? /*#__PURE__*/store.React.createElement(Provider, {
      store: current.local.store,
      __source: {
        fileName: _jsxFileName$w,
        lineNumber: 306,
        columnNumber: 26
      }
    }, content) : content));
  }

  /** Reads the store like any component does, so both modes are measured the same way. */
  function Watcher() {
    const current = store.reactExports.useContext(ConnectionContext);
    const phase = useSelect("status")?.phase;
    const revision = useSelect("revision");
    store.reactExports.useLayoutEffect(() => {
      if (phase === "ready") loadedInto(current);
    }, [current, phase]);
    store.reactExports.useLayoutEffect(() => {
      if (revision !== undefined) painted(revision);
    }, [revision]);
    return null;
  }
  function useSelect(name, ...params) {
    const current = store.reactExports.useContext(ConnectionContext);
    if (!current) throw new Error("useSelect needs a StoreProvider");
    const stable = store.reactExports.useRef(params);
    if (!store.dequal(stable.current, params)) stable.current = params;

    // Which hook runs never changes for a component, since a new store remounts them all.
    return (current.local ? useMainSelect : useWorkerSelect)(current, name, stable.current);
  }
  function useMainSelect({
    local
  }, name, params) {
    const {
      fn
    } = local.selectors[name];
    return useSelector(store.reactExports.useCallback(state => fn(state, ...params), [fn, params]));
  }
  function useWorkerSelect({
    id
  }, name, params) {
    const selector = {
      name: store.nameIn(id, name),
      fn: () => undefined
    };
    return useWorkerSelector(selector, {
      params
    }).value;
  }

  const style$9 = document.createElement("style");
  style$9.textContent = "body {\n  margin: 0;\n  background: var(--bg);\n  color: var(--text);\n  font: 13px/1.5 var(--font);\n  -webkit-font-smoothing: antialiased;\n}\n.app {\n  position: relative;\n  display: flex;\n  overflow: hidden;\n  height: 100vh;\n  height: 100dvh;\n}\n.app-hidden {\n  position: absolute;\n  overflow: hidden;\n  width: 1px;\n  height: 1px;\n  clip-path: inset(50%);\n  white-space: nowrap;\n}\n.app-skip {\n  position: absolute;\n  z-index: 60;\n  top: 8px;\n  left: 8px;\n  padding: 6px 12px;\n  border-radius: var(--radius);\n  background: var(--accent);\n  color: var(--on-accent);\n  font-weight: 500;\n}\n.app-skip:not(:focus) {\n  clip-path: inset(50%);\n}\n.app-sidebar {\n  flex: none;\n  height: 100%;\n}\n.app-overlay {\n  position: absolute;\n  z-index: 50;\n  inset: 0 auto 0 0;\n  max-width: 85vw;\n  box-shadow: var(--shadow);\n}\n.app-backdrop {\n  position: absolute;\n  z-index: 40;\n  inset: 0;\n  background: rgb(10 10 20 / 0.35);\n}\n.app-column {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  min-width: 0;\n}\n.app-bar {\n  display: flex;\n  flex: none;\n  gap: 2px;\n  padding: 4px 8px;\n  border-bottom: 1px solid var(--border);\n  background: var(--bg);\n}\n.app-main {\n  position: relative;\n  display: flex;\n  overflow: auto;\n  flex: 1;\n  flex-direction: column;\n  min-height: 0;\n  outline: none;\n  background: var(--panel);\n}\n\n.app-loading {\n  display: flex;\n  align-items: center;\n  flex: 1;\n  flex-direction: column;\n  justify-content: center;\n  min-width: 0;\n  padding: 24px;\n  text-align: center;\n}\n.app-loading p {\n  margin: 0;\n}\n.app-loading > p {\n  margin-top: 20px;\n  font-weight: 500;\n}\n.app-loading > .app-loading-note {\n  max-width: 44ch;\n  margin-top: 4px;\n  color: var(--muted);\n  font-weight: 400;\n}\n.app-spinner {\n  position: relative;\n  display: grid;\n  place-items: center;\n}\n.app-spinner > * {\n  grid-area: 1 / 1;\n}\n.app-spinner circle {\n  fill: none;\n  stroke: var(--border);\n  stroke-width: 4;\n  transform-origin: 36px 36px;\n}\n.app-spinner circle + circle {\n  stroke: var(--accent);\n  stroke-linecap: round;\n}\n.app-spinner span {\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n}\n";
  document.head.append(style$9);

  const style$8 = document.createElement("style");
  style$8.textContent = ".issue-hidden {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap;\n}\n.issue-note {\n  margin: 0;\n  padding: 8px 12px;\n  color: var(--muted);\n}\n\n/* Pickers */\n.issue-picker {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  max-width: 100%;\n  min-height: 24px;\n  padding: 2px 6px;\n  border: 0;\n  border-radius: var(--radius);\n  background: none;\n  color: var(--text);\n  font: inherit;\n  text-align: start;\n  cursor: pointer;\n}\n.issue-picker > svg {\n  flex: none;\n}\n.issue-picker:hover,\n.issue-picker[aria-expanded=\"true\"] {\n  background: var(--hover);\n}\n.issue-face {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.issue-picker-compact {\n  position: relative;\n  justify-content: center;\n  min-width: 24px;\n  padding: 2px;\n}\n.issue-picker-compact .issue-face {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  clip-path: inset(50%);\n}\n.issue-labels {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n.issue-dot {\n  flex: none;\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n}\n.issue-date {\n  display: flex;\n  gap: 6px;\n  padding: 8px;\n  border-top: 1px solid var(--border);\n}\n.issue-date input {\n  flex: 1;\n}\n\n/* Focus ring and fields shared by the folder */\n.issue-page :is(a, button, input, textarea):focus-visible,\n.issue-create :is(a, button, input, textarea):focus-visible,\n.issue-picker:focus-visible,\n.issue-date input:focus-visible,\n.issue-search input:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 1px;\n}\n.issue-page :is(input, textarea),\n.issue-create :is(input:not([type=\"checkbox\"]), textarea),\n.issue-search input,\n.issue-date input {\n  box-sizing: border-box;\n  padding: 6px 8px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background: var(--panel);\n  color: var(--text);\n  font: inherit;\n}\n.issue-page ::placeholder,\n.issue-create ::placeholder,\n.issue-search ::placeholder {\n  color: var(--muted);\n  opacity: 1;\n}\n\n/* Page */\n.issue-page {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n  container-type: inline-size;\n}\n.issue-bar {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 44px;\n  padding: 0 16px;\n  border-bottom: 1px solid var(--border);\n}\n.issue-bar nav {\n  display: flex;\n  flex: 1;\n  gap: 8px;\n  min-width: 0;\n  color: var(--muted);\n  white-space: nowrap;\n}\n.issue-bar nav a {\n  color: var(--muted);\n  text-decoration: none;\n}\n.issue-bar nav a:hover {\n  color: var(--text);\n}\n.issue-bar [aria-current] {\n  color: var(--text);\n}\n.issue-scroll {\n  display: grid;\n  flex: 1;\n  grid-template-columns: minmax(0, 1fr) 260px;\n  min-height: 0;\n  overflow: auto;\n}\n.issue-main {\n  box-sizing: border-box;\n  width: 100%;\n  max-width: 800px;\n  margin: 0 auto;\n  padding: 24px 32px 64px;\n}\n.issue-main h2 {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 24px;\n  margin: 28px 0 6px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.issue-title {\n  margin: 0 -8px;\n  font-size: 22px;\n  line-height: 1.3;\n}\n.issue-page .issue-title textarea {\n  display: block;\n  width: 100%;\n  overflow: hidden;\n  resize: none;\n  border-color: transparent;\n  background: none;\n  font-weight: 600;\n}\n.issue-page .issue-title textarea:hover {\n  border-color: var(--border);\n}\n.issue-quiet {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 24px;\n  margin-inline-start: auto;\n  padding: 2px 6px;\n  border: 0;\n  border-radius: var(--radius);\n  background: none;\n  color: var(--muted);\n  font: inherit;\n  font-weight: 400;\n  cursor: pointer;\n}\n.issue-quiet:hover {\n  background: var(--hover);\n  color: var(--text);\n}\n.issue-page .issue-description textarea {\n  display: block;\n  width: calc(100% + 16px);\n  margin: 0 -8px;\n  resize: none;\n  font-size: 14px;\n  line-height: 1.55;\n}\n.issue-description-text {\n  margin: 0 -8px;\n  padding: 7px 9px;\n  border-radius: var(--radius);\n  font-size: 14px;\n  cursor: text;\n}\n.issue-description-text:hover {\n  background: var(--hover);\n}\n.issue-empty {\n  margin: 0;\n  color: var(--muted);\n}\n.issue-markdown {\n  line-height: 1.55;\n  overflow-wrap: anywhere;\n}\n.issue-markdown p {\n  margin: 0;\n  white-space: pre-wrap;\n}\n.issue-markdown :is(ul, ol) {\n  margin: 0;\n  padding-inline-start: 22px;\n}\n.issue-markdown > * + * {\n  margin-top: 10px;\n}\n.issue-markdown a,\n.issue-inline-link {\n  color: var(--accent);\n}\n.issue-markdown code {\n  padding: 1px 4px;\n  border-radius: 4px;\n  background: var(--hover);\n  font-family: var(--mono);\n  font-size: 0.9em;\n}\n.issue-progress .ui-progress {\n  width: 80px;\n}\n.issue-progress {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--muted);\n  font-weight: 400;\n}\n.issue-refs {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.issue-refs li {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 32px;\n  padding: 0 4px;\n  border-radius: var(--radius);\n}\n.issue-refs li:hover {\n  background: var(--hover);\n}\n.issue-link {\n  display: flex;\n  flex: 1;\n  gap: 8px;\n  min-width: 0;\n  color: var(--text);\n  text-decoration: none;\n}\n.issue-key {\n  flex: none;\n  color: var(--muted);\n  font-variant-numeric: tabular-nums;\n}\n.issue-link-title {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.issue-add {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 6px;\n}\n.issue-add input {\n  flex: 1;\n  min-width: 0;\n}\n.issue-relation {\n  display: grid;\n  grid-template-columns: 90px minmax(0, 1fr) auto;\n  align-items: start;\n}\n.issue-relation h3 {\n  margin: 0;\n  color: var(--muted);\n  font-size: 13px;\n  font-weight: 400;\n  line-height: 32px;\n}\n.issue-relation > .issue-quiet {\n  margin: 4px 0;\n}\n.issue-relation > .issue-refs {\n  min-height: 32px;\n}\n.issue-timeline {\n  display: grid;\n  gap: 12px;\n  margin: 8px 0 16px;\n  padding: 0;\n  list-style: none;\n}\n.issue-timeline time {\n  color: var(--muted);\n}\n.issue-event {\n  display: flex;\n  gap: 8px;\n  padding-inline-start: 13px;\n  color: var(--muted);\n  overflow-wrap: anywhere;\n}\n.issue-event b {\n  color: var(--text);\n  font-weight: 500;\n}\n.issue-comment,\n.issue-composer {\n  padding: 10px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background: var(--panel);\n}\n.issue-comment-head {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 6px;\n}\n.issue-composer:focus-within {\n  border-color: var(--accent);\n}\n.issue-page .issue-composer textarea {\n  display: block;\n  width: 100%;\n  padding: 0;\n  resize: none;\n  border: 0;\n  outline: 0;\n}\n.issue-composer > div {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 8px;\n  margin-top: 6px;\n}\n.issue-properties {\n  align-self: start;\n  padding: 24px 16px;\n}\n.issue-property {\n  display: grid;\n  grid-template-columns: 76px minmax(0, 1fr);\n  align-items: start;\n  min-height: 32px;\n}\n.issue-property > span:first-child {\n  color: var(--muted);\n  line-height: 24px;\n}\n.issue-dates {\n  margin: 12px 0 0;\n  color: var(--muted);\n  line-height: 1.6;\n}\n@container (max-width: 760px) {\n  .issue-scroll {\n    display: flex;\n    flex-direction: column;\n  }\n  /* Puts the properties between the title and the description. */\n  .issue-main {\n    display: contents;\n  }\n  .issue-scroll {\n    padding: 16px;\n  }\n  .issue-scroll > *,\n  .issue-main > * {\n    flex: none;\n  }\n  .issue-title {\n    order: -2;\n  }\n  .issue-properties {\n    order: -1;\n    padding: 12px 0 0;\n  }\n}\n\n/* Dialogs and search */\n.issue-dialog-actions {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 8px;\n  margin-top: 16px;\n}\n.issue-check {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-inline-end: auto;\n  cursor: pointer;\n}\n.issue-create form {\n  display: grid;\n  gap: 8px;\n  }\n.issue-create textarea {\n  resize: vertical;\n}\n.issue-create .issue-create-title {\n  font-size: 16px;\n  font-weight: 600;\n}\n.issue-create-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.issue-create-row .issue-picker {\n  border: 1px solid var(--border);\n}\n.issue-search {\n  box-sizing: border-box;\n  width: min(358px, 90vw);\n  padding: 6px;\n}\n.issue-search input {\n  width: 100%;\n}\n.issue-search ul {\n  margin: 6px 0 0;\n  padding: 0;\n  list-style: none;\n}\n.issue-search li {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 32px;\n  padding: 0 8px;\n  border-radius: var(--radius);\n  cursor: pointer;\n}\n.issue-search li > svg {\n  flex: none;\n}\n.issue-search li[aria-selected=\"true\"] {\n  background: var(--selected);\n}\n";
  document.head.append(style$8);

  const style$7 = document.createElement("style");
  style$7.textContent = ".ui-button,\n.ui-icon-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  box-sizing: border-box;\n  height: 28px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background: var(--panel);\n  color: var(--text);\n  font: 500 13px/1 var(--font);\n  white-space: nowrap;\n  cursor: default;\n}\n.ui-button {\n  gap: 6px;\n  padding: 0 10px;\n}\n.ui-button.ui-small {\n  height: 24px;\n  padding: 0 8px;\n  font-size: 12px;\n}\n.ui-button-icon {\n  display: inline-flex;\n}\n.ui-button.ui-ghost,\n.ui-icon-button {\n  border-color: transparent;\n  background: transparent;\n  color: var(--muted);\n}\n.ui-icon-button {\n  width: 28px;\n  padding: 0;\n}\n.ui-button:hover,\n.ui-icon-button:hover,\n.ui-button[aria-expanded=\"true\"],\n.ui-icon-button[aria-expanded=\"true\"],\n.ui-icon-button[aria-pressed=\"true\"] {\n  background: var(--hover);\n  color: var(--text);\n}\n.ui-button.ui-primary {\n  border-color: transparent;\n  background: var(--accent);\n  color: var(--on-accent);\n}\n.ui-button.ui-primary:hover {\n  background: color-mix(in srgb, var(--accent) 88%, var(--text));\n}\n.ui-button.ui-danger {\n  color: var(--danger);\n}\n.ui-button.ui-danger:hover {\n  border-color: var(--danger);\n  background: color-mix(in srgb, var(--danger) 10%, var(--panel));\n}\n.ui-button:disabled,\n.ui-icon-button:disabled {\n  opacity: 0.45;\n  pointer-events: none;\n}\n.ui-button:focus-visible,\n.ui-icon-button:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 1px;\n}\n\n.ui-icon {\n  flex: none;\n  color: var(--muted);\n}\n.ui-avatar {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  border-radius: 50%;\n  color: var(--text);\n  font-weight: 600;\n  line-height: 1;\n  user-select: none;\n}\n\n.ui-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  box-sizing: border-box;\n  max-width: 160px;\n  height: 20px;\n  padding: 0 7px;\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  color: var(--muted);\n  font-size: 12px;\n  line-height: 1;\n}\n.ui-label-dot {\n  flex: none;\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n}\n.ui-label-name {\n  overflow: hidden;\n  line-height: 18px;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.ui-kbd {\n  display: inline-flex;\n  gap: 3px;\n}\n.ui-kbd kbd {\n  box-sizing: border-box;\n  min-width: 18px;\n  height: 18px;\n  padding: 0 4px;\n  border: 1px solid var(--border);\n  border-radius: 4px;\n  background: var(--bg);\n  color: var(--muted);\n  font: 500 11px/16px var(--font);\n  text-align: center;\n}\n\n.ui-progress {\n  display: flex;\n  overflow: hidden;\n  width: 100%;\n  height: 6px;\n  border-radius: 3px;\n  background: var(--border);\n}\n.ui-progress-done {\n  background: var(--success);\n}\n.ui-progress-started {\n  background: color-mix(in srgb, var(--warning) 65%, var(--border));\n}\n\n.ui-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 64px 24px;\n  color: var(--muted);\n  text-align: center;\n}\n.ui-empty h2 {\n  margin: 0;\n  color: var(--text);\n  font-size: 14px;\n  font-weight: 600;\n}\n.ui-empty p {\n  max-width: 44ch;\n  margin: 0;\n}\n\n.ui-dialog {\n  overflow: visible;\n  width: min(640px, calc(100vw - 32px));\n  max-width: none;\n  max-height: none;\n  margin: 12vh auto auto;\n  padding: 0;\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  outline: none;\n  background: var(--raised);\n  box-shadow: var(--shadow);\n  color: var(--text);\n  font: 13px/1.5 var(--font);\n}\n/* No transform here or on .ui-popover: it would move the fixed popovers inside. */\n.ui-dialog[open] {\n  animation: ui-appear 120ms ease-out;\n}\n.ui-dialog::backdrop {\n  background: rgb(10 10 20 / 0.35);\n}\n.ui-dialog-content {\n  display: flex;\n  flex-direction: column;\n  max-height: min(760px, 80vh);\n}\n.ui-dialog-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex: none;\n  padding: 10px 10px 10px 16px;\n}\n.ui-dialog-header h2 {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n}\n.ui-dialog-body {\n  overflow: auto;\n  min-height: 0;\n  padding: 0 16px 16px;\n}\n\n.ui-popover {\n  position: fixed;\n  z-index: 210;\n  top: 0;\n  left: 0;\n  display: flex;\n  flex-direction: column;\n  overflow: auto;\n  box-sizing: border-box;\n  min-width: 200px;\n  max-width: min(360px, calc(100vw - 16px));\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  outline: none;\n  background: var(--raised);\n  box-shadow: var(--shadow);\n  color: var(--text);\n  font: 13px/1.5 var(--font);\n  text-align: left;\n  white-space: normal;\n  animation: ui-appear 90ms ease-out;\n}\n\n.ui-options {\n  display: flex;\n  flex-direction: column;\n  min-width: 240px;\n  min-height: 0;\n}\n.ui-options-search {\n  flex: none;\n  box-sizing: border-box;\n  width: 100%;\n  height: 36px;\n  padding: 0 12px;\n  border: 0;\n  border-bottom: 1px solid var(--border);\n  border-radius: 8px 8px 0 0;\n  background: transparent;\n  color: var(--text);\n  font: 13px var(--font);\n}\n.ui-options-search::placeholder {\n  color: var(--muted);\n  opacity: 1;\n}\n.ui-options-search:focus {\n  border-bottom-color: var(--accent);\n  outline: none;\n  box-shadow: inset 0 -1px var(--accent);\n}\n.ui-options-list {\n  overflow: auto;\n  min-height: 0;\n  max-height: 300px;\n  margin: 4px;\n  overscroll-behavior: contain;\n}\n.ui-options-list > div {\n  box-sizing: border-box;\n}\n.ui-option {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  box-sizing: border-box;\n  height: 30px;\n  padding: 0 8px;\n  border-radius: 5px;\n  cursor: default;\n}\n.ui-option.ui-active {\n  background: var(--hover);\n}\n.ui-option > svg {\n  flex: none;\n  color: var(--accent);\n}\n.ui-option-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 18px;\n}\n.ui-option-label {\n  overflow: hidden;\n  flex: 1;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ui-option-hint {\n  flex: none;\n  color: var(--muted);\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n}\n.ui-option-box {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  box-sizing: border-box;\n  width: 14px;\n  height: 14px;\n  border: 1px solid var(--muted);\n  border-radius: 3px;\n}\n.ui-option-box.ui-checked {\n  border-color: var(--accent);\n  background: var(--accent);\n  color: var(--on-accent);\n}\n.ui-options-none:not(:empty) {\n  padding: 4px 12px 12px;\n  color: var(--muted);\n}\n\n.ui-toasts {\n  position: fixed;\n  z-index: 200;\n  bottom: 16px;\n  left: 50%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  transform: translateX(-50%);\n}\n.ui-toast {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  box-sizing: border-box;\n  max-width: min(480px, calc(100vw - 32px));\n  padding: 6px 6px 6px 14px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: var(--raised);\n  box-shadow: var(--shadow);\n  color: var(--text);\n  font: 13px/1.4 var(--font);\n  animation: ui-appear 120ms ease-out;\n}\n.ui-toast-message {\n  overflow: hidden;\n  min-width: 0;\n  text-overflow: ellipsis;\n}\n\n@keyframes ui-appear {\n  from {\n    opacity: 0;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .ui-dialog[open],\n  .ui-popover,\n  .ui-toast {\n    animation: none;\n  }\n}\n@media (forced-colors: active) {\n  .ui-option.ui-active {\n    outline: 2px solid Highlight;\n    outline-offset: -2px;\n  }\n}\n";
  document.head.append(style$7);

  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  const SEQUENCE_MS = 1_000;
  /** While typing, these belong to the text field. */
  const EDITING = /^mod\+(shift\+)?[acvxyz]$/;
  let entries = [];
  let list = null;
  const listeners$2 = new Set();
  let started$1 = null;
  function changeEntries(next) {
    if (!entries.length) window.addEventListener("keydown", onKeyDown);
    entries = next;
    if (!entries.length) window.removeEventListener("keydown", onKeyDown);
    list = null;
    listeners$2.forEach(listener => listener());
  }
  function nameOf$1(event) {
    const key = event.key === " " ? "space" : event.key.toLowerCase();
    const mod = isMac ? event.metaKey : event.ctrlKey;
    const other = isMac ? event.ctrlKey : event.metaKey;
    // Shift is part of what a symbol such as "?" is, so only letters and named keys say it.
    const shift = event.shiftKey && (key.length > 1 || key !== key.toUpperCase());
    return `${other ? "other+" : ""}${mod ? "mod+" : ""}${event.altKey && !/^[^a-z0-9]$/.test(key) ? "alt+" : ""}${shift ? "shift+" : ""}${key}`;
  }
  const isTyping = target => !!target?.closest("textarea, select, input:not([type=checkbox], [type=radio])") || target instanceof HTMLElement && target.isContentEditable;
  function onKeyDown(event) {
    if (event.defaultPrevented || event.isComposing) return;
    if (["Shift", "Control", "Alt", "Meta"].includes(event.key)) return;
    const target = event.target instanceof Element ? event.target : null;
    const name = nameOf$1(event);
    if (isTyping(target)) {
      if (!name.startsWith("mod+") || EDITING.test(name)) return;
    } else if (!name.startsWith("mod+") && document.querySelector("dialog[open], .ui-popover")) {
      return;
    }
    // These already mean "press" on a focused control.
    if (name === "space" && target?.closest("button, a[href], input, summary")) return;
    if (name === "enter" && target?.closest("button, a[href], summary")) return;
    const before = started$1 && event.timeStamp - started$1.at < SEQUENCE_MS ? started$1.key : null;
    started$1 = null;
    if (before && run$1(`${before} ${name}`, event) || run$1(name, event)) {
      event.preventDefault();
    } else if (entries.some(({
      key
    }) => key.startsWith(`${name} `))) {
      started$1 = {
        key: name,
        at: event.timeStamp
      };
    }
  }

  /** The newest one wins if several share a key. */
  const run$1 = (key, event) => [...entries].reverse().some(entry => entry.key === key && entry.run(event));
  function useShortcut(key, handler, {
    description,
    group,
    enabled = true
  }) {
    const latest = store.reactExports.useRef({
      handler,
      enabled
    });
    store.reactExports.useEffect(() => {
      latest.current = {
        handler,
        enabled
      };
    });
    store.reactExports.useEffect(() => {
      const entry = {
        key: key.toLowerCase(),
        description,
        group,
        run(event) {
          if (latest.current.enabled) latest.current.handler(event);
          return latest.current.enabled;
        }
      };
      changeEntries([...entries, entry]);
      return () => changeEntries(entries.filter(other => other !== entry));
    }, [key, description, group]);
  }
  function subscribe$1(listener) {
    listeners$2.add(listener);
    return () => void listeners$2.delete(listener);
  }
  const getList = () => list ??= [...new Map(entries.map(entry => [`${entry.group} ${entry.key}`, entry])).values()].map(({
    key,
    description,
    group
  }) => ({
    key,
    description,
    group
  }));

  /** Every shortcut on the current page, for the keyboard help. */
  const useShortcutList = () => store.reactExports.useSyncExternalStore(subscribe$1, getList);
  const NAMES$1 = {
    mod: isMac ? "⌘" : "Ctrl",
    shift: isMac ? "⇧" : "Shift",
    alt: isMac ? "⌥" : "Alt",
    enter: "↵",
    escape: "Esc",
    arrowup: "↑",
    arrowdown: "↓",
    arrowleft: "←",
    arrowright: "→",
    backspace: "⌫",
    delete: "Del",
    space: "Space"
  };

  /** What is printed on the keys: one text per step of a sequence. */
  const keyLabels = key => key.split(" ").map(step => step.split(/\+(?=.)/).map(part => NAMES$1[part.toLowerCase()] ?? (part.length === 1 ? part.toUpperCase() : part)).join(isMac ? "" : "+"));

  var _jsxFileName$v = "demo/workspace/ui/primitives-toast.tsx";
  const SHOWN_MS = 6_000;
  const MOST = 3;
  let toasts = [];
  let nextId = 0;
  const listeners$1 = new Set();
  function setToasts(next) {
    toasts = next;
    listeners$1.forEach(listener => listener());
  }
  function toast(message, action) {
    setToasts([...toasts, {
      id: ++nextId,
      message,
      action
    }].slice(-MOST));
  }
  const dismiss = id => setToasts(toasts.filter(other => other.id !== id));
  function subscribe(listener) {
    listeners$1.add(listener);
    return () => void listeners$1.delete(listener);
  }

  /** Render it once. It has to be on the page before the first message for screen readers to notice. */
  function ToastRegion() {
    const shown = store.reactExports.useSyncExternalStore(subscribe, () => toasts);
    const [paused, setPaused] = store.reactExports.useState(false);
    const region = store.reactExports.useRef(null);
    // A dismissed toast can take the pointer or focus with it, without a leave or blur event.
    store.reactExports.useEffect(() => {
      if (!region.current.matches(":hover, :focus-within")) setPaused(false);
    }, [shown]);
    return /*#__PURE__*/store.React.createElement("div", {
      ref: region,
      className: "ui-toasts",
      role: "status",
      "aria-atomic": "false",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
      __source: {
        fileName: _jsxFileName$v,
        lineNumber: 42,
        columnNumber: 5
      }
    }, shown.map(item => /*#__PURE__*/store.React.createElement(ToastItem, {
      key: item.id,
      item: item,
      paused: paused,
      __source: {
        fileName: _jsxFileName$v,
        lineNumber: 53,
        columnNumber: 9
      }
    })));
  }
  function ToastItem({
    item: {
      id,
      message,
      action
    },
    paused
  }) {
    store.reactExports.useEffect(() => {
      if (paused) return;
      const timer = setTimeout(dismiss, SHOWN_MS, id);
      return () => clearTimeout(timer);
    }, [id, paused]);
    return /*#__PURE__*/store.React.createElement("div", {
      className: "ui-toast",
      __source: {
        fileName: _jsxFileName$v,
        lineNumber: 67,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      className: "ui-toast-message",
      __source: {
        fileName: _jsxFileName$v,
        lineNumber: 68,
        columnNumber: 7
      }
    }, message), action && /*#__PURE__*/store.React.createElement("button", {
      type: "button",
      className: "ui-button ui-small",
      onClick: () => {
        dismiss(id);
        action.run();
      },
      __source: {
        fileName: _jsxFileName$v,
        lineNumber: 70,
        columnNumber: 9
      }
    }, action.label), /*#__PURE__*/store.React.createElement("button", {
      type: "button",
      className: "ui-icon-button",
      "aria-label": "Dismiss",
      title: "Dismiss",
      onClick: () => dismiss(id),
      __source: {
        fileName: _jsxFileName$v,
        lineNumber: 81,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(CloseIcon$1, {
      __source: {
        fileName: _jsxFileName$v,
        lineNumber: 82,
        columnNumber: 9
      }
    })));
  }
  const CloseIcon$1 = () => /*#__PURE__*/store.React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    "aria-hidden": "true",
    __source: {
      fileName: _jsxFileName$v,
      lineNumber: 89,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement("path", {
    d: "M2.5 2.5l7 7M9.5 2.5l-7 7",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    __source: {
      fileName: _jsxFileName$v,
      lineNumber: 90,
      columnNumber: 5
    }
  }));

  var _jsxFileName$u = "demo/workspace/ui/primitives-overlay.tsx";
  const FIELDS$1 = "input:not([type=hidden]), textarea, [contenteditable=true]";
  const FOCUSABLE = `${FIELDS$1}, button:not(:disabled), a[href], select, [tabindex="0"]`;
  const stop = event => event.stopPropagation();
  /** React events bubble to the React parent, such as a list row that opens when clicked. */
  const contained = {
    onClick: stop,
    onDoubleClick: stop,
    onContextMenu: stop,
    onMouseDown: stop,
    onPointerDown: stop,
    // Shortcuts with Cmd or Ctrl work everywhere, so those have to reach the window.
    onKeyDown: event => {
      if (!event.metaKey && !event.ctrlKey) event.stopPropagation();
    }
  };

  /** The latest value, for listeners that are only added once. */
  function useLatest(value) {
    const ref = store.reactExports.useRef(value);
    store.reactExports.useLayoutEffect(() => {
      ref.current = value;
    });
    return ref;
  }
  function Dialog({
    title,
    onClose,
    children,
    className = ""
  }) {
    const element = store.reactExports.useRef(null);
    const body = store.reactExports.useRef(null);
    const close = useLatest(onClose);
    store.reactExports.useLayoutEffect(() => {
      const dialog = element.current;
      const previous = document.activeElement;
      dialog.showModal();
      const target = body.current.querySelector(FIELDS$1) ?? body.current.querySelector(FOCUSABLE);
      (target ?? dialog).focus();
      const onCancel = event => {
        // Cancelling a file picker inside the dialog bubbles up to here.
        if (event.target !== dialog) return;
        event.preventDefault();
        close.current();
      };
      dialog.addEventListener("cancel", onCancel);
      return () => {
        dialog.removeEventListener("cancel", onCancel);
        dialog.close();
        if (previous instanceof HTMLElement) previous.focus({
          preventScroll: true
        });
      };
    }, []);

    // A form may hold a draft, so a stray click outside must not close it.
    const pressed = store.reactExports.useRef(false);
    const onBackdrop = event => event.target === element.current && !element.current.querySelector("form, .ui-popover");
    return /*#__PURE__*/store.React.createElement("dialog", Object.assign({}, contained, {
      ref: element,
      tabIndex: -1,
      "aria-label": title,
      className: `ui-dialog ${className}`,
      onPointerDown: event => {
        event.stopPropagation();
        pressed.current = onBackdrop(event);
      },
      onClick: event => {
        event.stopPropagation();
        if (pressed.current && onBackdrop(event)) onClose();
      },
      __source: {
        fileName: _jsxFileName$u,
        lineNumber: 71,
        columnNumber: 5
      }
    }), /*#__PURE__*/store.React.createElement("div", {
      className: "ui-dialog-content",
      __source: {
        fileName: _jsxFileName$u,
        lineNumber: 86,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("header", {
      className: "ui-dialog-header",
      __source: {
        fileName: _jsxFileName$u,
        lineNumber: 87,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("h2", {
      __source: {
        fileName: _jsxFileName$u,
        lineNumber: 88,
        columnNumber: 11
      }
    }, title), /*#__PURE__*/store.React.createElement("button", {
      type: "button",
      className: "ui-icon-button",
      "aria-label": "Close",
      title: "Close",
      onClick: onClose,
      __source: {
        fileName: _jsxFileName$u,
        lineNumber: 89,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(CloseIcon$1, {
      __source: {
        fileName: _jsxFileName$u,
        lineNumber: 90,
        columnNumber: 13
      }
    }))), /*#__PURE__*/store.React.createElement("div", {
      className: "ui-dialog-body",
      ref: body,
      __source: {
        fileName: _jsxFileName$u,
        lineNumber: 93,
        columnNumber: 9
      }
    }, children)));
  }
  function Popover({
    trigger,
    children,
    align = "start"
  }) {
    const [open, setOpen] = store.reactExports.useState(false);
    const button = store.reactExports.useRef(null);
    const close = () => {
      // Before the popover goes, so that a dialog opened next knows where to return focus to.
      button.current?.focus({
        preventScroll: true
      });
      setOpen(false);
    };
    return /*#__PURE__*/store.React.createElement(store.React.Fragment, null, trigger({
      ref: button,
      "aria-expanded": open,
      "aria-haspopup": "dialog",
      onClick(event) {
        event.stopPropagation();
        event.preventDefault();
        if (open) close();else setOpen(true);
      }
    }), open && button.current && reactDomExports.createPortal( /*#__PURE__*/store.React.createElement(Surface, {
      button: button.current,
      align: align,
      close: close,
      leave: () => setOpen(false),
      __source: {
        fileName: _jsxFileName$u,
        lineNumber: 140,
        columnNumber: 11
      }
    }, children(close)),
    // Everything outside an open dialog is inert, and a nested popover has to count as inside its parent.
    button.current.closest("dialog, .ui-popover") ?? document.body));
  }
  const GAP = 4;
  const EDGE = 8;
  function Surface({
    button,
    align,
    close,
    leave,
    children
  }) {
    const element = store.reactExports.useRef(null);
    const latestClose = useLatest(close);
    store.reactExports.useLayoutEffect(() => {
      const popover = element.current;
      let above = null;
      const place = () => {
        const anchor = button.getBoundingClientRect();
        const spaceAbove = anchor.top - GAP - EDGE;
        const spaceBelow = window.innerHeight - anchor.bottom - GAP - EDGE;
        // Decided once, or it would jump sides while its content is filtered.
        above ??= popover.offsetHeight > spaceBelow && spaceAbove > spaceBelow;
        const left = align === "start" ? anchor.left : anchor.right - popover.offsetWidth;
        const mostLeft = window.innerWidth - popover.offsetWidth - EDGE;
        popover.style.left = `${Math.max(EDGE, Math.min(left, mostLeft))}px`;
        popover.style.top = above ? "auto" : `${anchor.bottom + GAP}px`;
        popover.style.bottom = above ? `${window.innerHeight - anchor.top + GAP}px` : "auto";
        popover.style.maxHeight = `${Math.max(120, above ? spaceAbove : spaceBelow)}px`;
      };
      place();
      const onScroll = event => {
        if (!popover.contains(event.target)) place();
      };
      const resized = new ResizeObserver(place);
      resized.observe(popover);
      window.addEventListener("resize", place);
      document.addEventListener("scroll", onScroll, true);
      return () => {
        resized.disconnect();
        window.removeEventListener("resize", place);
        document.removeEventListener("scroll", onScroll, true);
      };
    }, [button, align]);
    store.reactExports.useEffect(() => {
      const popover = element.current;
      if (!popover.contains(document.activeElement)) {
        (popover.querySelector(FOCUSABLE) ?? popover).focus({
          preventScroll: true
        });
      }
      const onPointerDown = event => {
        const target = event.target;
        if (!popover.contains(target) && !button.contains(target)) latestClose.current();
      };
      const onKeyDown = event => {
        if (event.key !== "Escape" || event.isComposing || popover.querySelector(".ui-popover")) return;
        // Otherwise the dialog around it would close as well.
        event.preventDefault();
        event.stopPropagation();
        latestClose.current();
      };
      document.addEventListener("pointerdown", onPointerDown, true);
      document.addEventListener("keydown", onKeyDown, true);
      return () => {
        document.removeEventListener("pointerdown", onPointerDown, true);
        document.removeEventListener("keydown", onKeyDown, true);
      };
    }, [button]);
    return /*#__PURE__*/store.React.createElement("div", Object.assign({}, contained, {
      ref: element,
      role: "dialog",
      "aria-label": button.getAttribute("aria-label") ?? button.textContent ?? undefined,
      tabIndex: -1,
      className: "ui-popover",
      onBlur: event => {
        const next = event.relatedTarget;
        if (next && next !== button && !event.currentTarget.contains(next)) leave();
      },
      __source: {
        fileName: _jsxFileName$u,
        lineNumber: 226,
        columnNumber: 5
      }
    }), children);
  }

  var _jsxFileName$t = "demo/workspace/ui/primitives-options.tsx";
  /** These match the heights in primitives.css. */
  const ROW$2 = 30;
  const VISIBLE = 10;
  const ALL_UP_TO = 100;
  const OVERSCAN = 5;
  function OptionList({
    options,
    selected,
    onSelect,
    placeholder,
    multiple
  }) {
    const id = store.reactExports.useId();
    const list = store.reactExports.useRef(null);
    const [query, setQuery] = store.reactExports.useState("");
    const [active, setActive] = store.reactExports.useState(() => Math.max(0, options.findIndex(({
      value
    }) => selected.includes(value))));
    const [scrollTop, setScrollTop] = store.reactExports.useState(0);
    const shown = store.reactExports.useMemo(() => {
      const words = query.toLowerCase().split(/\s+/).filter(Boolean);
      if (!words.length) return options;
      return options.filter(({
        label
      }) => {
        const text = label.toLowerCase();
        return words.every(word => text.includes(word));
      });
    }, [options, query]);
    const current = Math.min(active, shown.length - 1);
    const windowed = shown.length > ALL_UP_TO;
    const first = windowed ? Math.max(0, Math.min(Math.floor(scrollTop / ROW$2), shown.length - VISIBLE) - OVERSCAN) : 0;
    const last = windowed ? first + VISIBLE + OVERSCAN * 2 : shown.length;
    const rendered = shown.slice(first, last);
    const reveal = index => {
      const {
        scrollTop: top,
        clientHeight
      } = list.current;
      if (index * ROW$2 < top) list.current.scrollTop = index * ROW$2;else if ((index + 1) * ROW$2 > top + clientHeight) list.current.scrollTop = (index + 1) * ROW$2 - clientHeight;
    };
    store.reactExports.useLayoutEffect(() => reveal(current), []);
    const onKeyDown = event => {
      if (event.nativeEvent.isComposing) return;
      const step = {
        ArrowDown: 1,
        ArrowUp: -1,
        PageDown: VISIBLE,
        PageUp: -VISIBLE
      }[event.key];
      if (step && shown.length) {
        event.preventDefault();
        const next = current + step;
        const wraps = Math.abs(step) === 1;
        const index = wraps ? (next + shown.length) % shown.length : Math.max(0, Math.min(next, shown.length - 1));
        setActive(index);
        reveal(index);
      } else if (event.key === "Enter") {
        event.preventDefault();
        const option = shown[current];
        if (option) onSelect(option.value);
      }
    };
    return /*#__PURE__*/store.React.createElement("div", {
      className: "ui-options",
      __source: {
        fileName: _jsxFileName$t,
        lineNumber: 76,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("input", {
      autoFocus: true,
      className: "ui-options-search",
      role: "combobox",
      "aria-label": placeholder,
      "aria-expanded": "true",
      "aria-autocomplete": "list",
      "aria-controls": id
      // The active option may be scrolled out of the rendered window.
      ,
      "aria-activedescendant": current >= first && current < last ? `${id}-${current}` : undefined,
      placeholder: placeholder,
      autoComplete: "off",
      spellCheck: false,
      value: query,
      onChange: event => {
        setQuery(event.target.value);
        setActive(0);
        list.current.scrollTop = 0;
      },
      onKeyDown: onKeyDown,
      __source: {
        fileName: _jsxFileName$t,
        lineNumber: 77,
        columnNumber: 7
      }
    }), /*#__PURE__*/store.React.createElement("div", {
      ref: list,
      id: id,
      role: "listbox",
      "aria-label": placeholder,
      "aria-multiselectable": multiple,
      className: "ui-options-list",
      onScroll: event => {
        if (windowed) setScrollTop(event.currentTarget.scrollTop);
      }
      // Keeps focus in the search box.
      ,
      onMouseDown: event => event.preventDefault(),
      __source: {
        fileName: _jsxFileName$t,
        lineNumber: 98,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("div", {
      role: "presentation",
      style: {
        height: shown.length * ROW$2,
        paddingTop: first * ROW$2
      },
      __source: {
        fileName: _jsxFileName$t,
        lineNumber: 111,
        columnNumber: 9
      }
    }, rendered.map((option, i) => {
      const index = first + i;
      const isSelected = selected.includes(option.value);
      return /*#__PURE__*/store.React.createElement("div", {
        key: String(option.value),
        id: `${id}-${index}`,
        role: "option",
        "aria-selected": isSelected,
        "aria-setsize": shown.length,
        "aria-posinset": index + 1,
        className: `ui-option${index === current ? " ui-active" : ""}`,
        onPointerMove: () => index !== current && setActive(index),
        onClick: () => onSelect(option.value),
        __source: {
          fileName: _jsxFileName$t,
          lineNumber: 116,
          columnNumber: 15
        }
      }, multiple && /*#__PURE__*/store.React.createElement("span", {
        className: `ui-option-box${isSelected ? " ui-checked" : ""}`,
        __source: {
          fileName: _jsxFileName$t,
          lineNumber: 128,
          columnNumber: 19
        }
      }, isSelected && /*#__PURE__*/store.React.createElement(Check, {
        __source: {
          fileName: _jsxFileName$t,
          lineNumber: 128,
          columnNumber: 102
        }
      })), option.icon && /*#__PURE__*/store.React.createElement("span", {
        className: "ui-option-icon",
        "aria-hidden": "true",
        __source: {
          fileName: _jsxFileName$t,
          lineNumber: 131,
          columnNumber: 19
        }
      }, option.icon), /*#__PURE__*/store.React.createElement("span", {
        className: "ui-option-label",
        __source: {
          fileName: _jsxFileName$t,
          lineNumber: 135,
          columnNumber: 17
        }
      }, option.label), option.hint && /*#__PURE__*/store.React.createElement("span", {
        className: "ui-option-hint",
        __source: {
          fileName: _jsxFileName$t,
          lineNumber: 136,
          columnNumber: 33
        }
      }, option.hint), !multiple && isSelected && /*#__PURE__*/store.React.createElement(Check, {
        __source: {
          fileName: _jsxFileName$t,
          lineNumber: 137,
          columnNumber: 45
        }
      }));
    }))), /*#__PURE__*/store.React.createElement("div", {
      role: "status",
      className: "ui-options-none",
      __source: {
        fileName: _jsxFileName$t,
        lineNumber: 143,
        columnNumber: 7
      }
    }, !shown.length && "No matches"));
  }
  const Check = () => /*#__PURE__*/store.React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    "aria-hidden": "true",
    __source: {
      fileName: _jsxFileName$t,
      lineNumber: 151,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement("path", {
    d: "M2.5 6.5l2.5 2.5 4.5-5.5",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    __source: {
      fileName: _jsxFileName$t,
      lineNumber: 152,
      columnNumber: 5
    }
  }));

  var _jsxFileName$s = "demo/workspace/ui/primitives.tsx";
  const classes = (...names) => names.filter(Boolean).join(" ");
  const Button = store.reactExports.forwardRef(({
    variant,
    size,
    icon,
    className,
    children,
    ...props
  }, ref) => /*#__PURE__*/store.React.createElement("button", Object.assign({
    ref: ref,
    type: "button",
    className: classes("ui-button", variant && `ui-${variant}`, size && `ui-${size}`, className)
  }, props, {
    __source: {
      fileName: _jsxFileName$s,
      lineNumber: 25,
      columnNumber: 5
    }
  }), icon && /*#__PURE__*/store.React.createElement("span", {
    className: "ui-button-icon",
    "aria-hidden": children ? true : undefined,
    __source: {
      fileName: _jsxFileName$s,
      lineNumber: 32,
      columnNumber: 9
    }
  }, icon), children));
  const IconButton = store.reactExports.forwardRef(({
    label,
    className,
    ...props
  }, ref) => /*#__PURE__*/store.React.createElement("button", Object.assign({
    ref: ref,
    type: "button",
    "aria-label": label,
    title: label,
    className: classes("ui-icon-button", className)
  }, props, {
    __source: {
      fileName: _jsxFileName$s,
      lineNumber: 48,
      columnNumber: 5
    }
  })));
  const initials = name => {
    const words = name.split(" ").filter(Boolean);
    return ((words[0]?.[0] ?? "") + (words.length > 1 ? words[words.length - 1][0] : "")).toUpperCase();
  };
  function Avatar({
    person,
    size = 18
  }) {
    if (!person) {
      return /*#__PURE__*/store.React.createElement("svg", {
        className: "ui-icon",
        width: size,
        height: size,
        viewBox: "0 0 18 18",
        role: "img",
        "aria-label": "Unassigned",
        __source: {
          fileName: _jsxFileName$s,
          lineNumber: 67,
          columnNumber: 7
        }
      }, /*#__PURE__*/store.React.createElement("circle", Object.assign({
        cx: "9",
        cy: "9",
        r: "8"
      }, ring, {
        strokeWidth: "1.25",
        strokeDasharray: "2.4 1.8",
        __source: {
          fileName: _jsxFileName$s,
          lineNumber: 68,
          columnNumber: 9
        }
      })), /*#__PURE__*/store.React.createElement("circle", {
        cx: "9",
        cy: "7.25",
        r: "2.25",
        fill: "currentColor",
        __source: {
          fileName: _jsxFileName$s,
          lineNumber: 69,
          columnNumber: 9
        }
      }), /*#__PURE__*/store.React.createElement("path", Object.assign({
        d: "M4.9 13.4a4.2 4.2 0 0 1 8.2 0"
      }, ring, {
        strokeWidth: "1.5",
        strokeLinecap: "round",
        __source: {
          fileName: _jsxFileName$s,
          lineNumber: 70,
          columnNumber: 9
        }
      })));
    }
    return /*#__PURE__*/store.React.createElement("span", {
      className: "ui-avatar",
      role: "img",
      "aria-label": person.name,
      title: person.name,
      style: {
        width: size,
        height: size,
        fontSize: Math.round(size * 0.45),
        background: `color-mix(in srgb, ${person.color} 30%, var(--panel))`
      },
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 75,
        columnNumber: 5
      }
    }, initials(person.name));
  }
  const ring = {
    fill: "none",
    stroke: "currentColor"
  };
  /** A circle drawn as a stroke as wide as its radius, so a dash fills it like a pie. */
  const Pie = ({
    part
  }) => /*#__PURE__*/store.React.createElement("circle", Object.assign({
    cx: "7",
    cy: "7",
    r: "1.75"
  }, ring, {
    strokeWidth: "3.5",
    pathLength: "100",
    strokeDasharray: `${part * 100} 100`,
    transform: "rotate(-90 7 7)",
    __source: {
      fileName: _jsxFileName$s,
      lineNumber: 95,
      columnNumber: 3
    }
  }));
  const Ring = ({
    dashed
  }) => /*#__PURE__*/store.React.createElement("circle", Object.assign({
    cx: "7",
    cy: "7",
    r: "6"
  }, ring, {
    strokeWidth: "1.5",
    strokeDasharray: dashed ? "1.7 1.44" : undefined,
    __source: {
      fileName: _jsxFileName$s,
      lineNumber: 107,
      columnNumber: 3
    }
  }));
  const Disc = ({
    mark
  }) => /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement("circle", {
    cx: "7",
    cy: "7",
    r: "6.75",
    fill: "currentColor",
    __source: {
      fileName: _jsxFileName$s,
      lineNumber: 111,
      columnNumber: 5
    }
  }), /*#__PURE__*/store.React.createElement("path", {
    d: mark,
    fill: "none",
    stroke: "var(--panel)",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    __source: {
      fileName: _jsxFileName$s,
      lineNumber: 112,
      columnNumber: 5
    }
  }));

  /** In the order of STATUSES. */
  const GLYPHS = [{
    color: "var(--accent)",
    glyph: /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement(Ring, {
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 118,
        columnNumber: 38
      }
    }), /*#__PURE__*/store.React.createElement(Pie, {
      part: 0.75,
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 118,
        columnNumber: 46
      }
    }))
  }, {
    color: "var(--warning)",
    glyph: /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement(Ring, {
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 119,
        columnNumber: 39
      }
    }), /*#__PURE__*/store.React.createElement(Pie, {
      part: 0.5,
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 119,
        columnNumber: 47
      }
    }))
  }, {
    color: "var(--muted)",
    glyph: /*#__PURE__*/store.React.createElement(Ring, {
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 120,
        columnNumber: 35
      }
    })
  }, {
    color: "var(--muted)",
    glyph: /*#__PURE__*/store.React.createElement(Ring, {
      dashed: true,
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 121,
        columnNumber: 35
      }
    })
  }, {
    color: "var(--success)",
    glyph: /*#__PURE__*/store.React.createElement(Disc, {
      mark: "M4.2 7.2l2 2 3.7-4.2",
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 122,
        columnNumber: 37
      }
    })
  }, {
    color: "var(--muted)",
    glyph: /*#__PURE__*/store.React.createElement(Disc, {
      mark: "M4.9 4.9l4.2 4.2M9.1 4.9L4.9 9.1",
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 123,
        columnNumber: 35
      }
    })
  }];
  function StatusIcon({
    status
  }) {
    const icon = GLYPHS[status];
    return /*#__PURE__*/store.React.createElement("svg", {
      className: "ui-icon",
      width: "14",
      height: "14",
      viewBox: "0 0 14 14",
      role: "img",
      "aria-label": store.STATUSES[status],
      style: {
        color: icon?.color
      },
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 129,
        columnNumber: 5
      }
    }, icon?.glyph);
  }
  function PriorityIcon({
    priority
  }) {
    const bars = 5 - priority;
    return /*#__PURE__*/store.React.createElement("svg", {
      className: "ui-icon",
      width: "14",
      height: "14",
      viewBox: "0 0 14 14",
      role: "img",
      "aria-label": store.PRIORITIES[priority],
      fill: "currentColor",
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 138,
        columnNumber: 5
      }
    }, priority === 0 && /*#__PURE__*/store.React.createElement("path", {
      d: "M1 6.25h3v1.5H1zM5.5 6.25h3v1.5h-3zM10 6.25h3v1.5h-3z",
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 139,
        columnNumber: 26
      }
    }), priority === 1 && /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement("rect", {
      x: "0.5",
      y: "0.5",
      width: "13",
      height: "13",
      rx: "3",
      fill: "var(--danger)",
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 142,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement("path", {
      d: "M6.1 3h1.8l-.25 5h-1.3zM6.1 9.3h1.8v1.8H6.1z",
      fill: "var(--panel)",
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 143,
        columnNumber: 11
      }
    })), priority > 1 && [1, 2, 3].map(bar => /*#__PURE__*/store.React.createElement("rect", {
      key: bar,
      x: bar * 4.25 - 3.25,
      y: 13 - bar * 3.75,
      width: "3",
      height: bar * 3.75,
      rx: "0.75",
      fill: bar <= bars ? "var(--text)" : "var(--muted)",
      opacity: bar <= bars ? 0.8 : 0.35,
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 148,
        columnNumber: 11
      }
    })));
  }
  const LabelChip = ({
    label
  }) => /*#__PURE__*/store.React.createElement("span", {
    className: "ui-label",
    __source: {
      fileName: _jsxFileName$s,
      lineNumber: 164,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement("span", {
    className: "ui-label-dot",
    style: {
      background: label.color
    },
    __source: {
      fileName: _jsxFileName$s,
      lineNumber: 165,
      columnNumber: 5
    }
  }), /*#__PURE__*/store.React.createElement("span", {
    className: "ui-label-name",
    __source: {
      fileName: _jsxFileName$s,
      lineNumber: 166,
      columnNumber: 5
    }
  }, label.name));

  /** Text is written as in `useShortcut`, so `mod+k` shows as ⌘K on a Mac. */
  const Kbd = ({
    children
  }) => /*#__PURE__*/store.React.createElement("span", {
    className: "ui-kbd",
    __source: {
      fileName: _jsxFileName$s,
      lineNumber: 172,
      columnNumber: 3
    }
  }, (typeof children === "string" ? keyLabels(children) : [children]).map((key, i) => /*#__PURE__*/store.React.createElement("kbd", {
    key: i,
    __source: {
      fileName: _jsxFileName$s,
      lineNumber: 174,
      columnNumber: 7
    }
  }, key)));
  function ProgressBar({
    progress,
    label
  }) {
    const {
      done,
      started,
      total
    } = progress;
    const width = part => ({
      width: `${total ? part / total * 100 : 0}%`
    });
    return /*#__PURE__*/store.React.createElement("div", {
      className: "ui-progress",
      role: "progressbar",
      "aria-label": label,
      "aria-valuemin": 0,
      "aria-valuemax": total,
      "aria-valuenow": done,
      "aria-valuetext": `${done} of ${total} done, ${started} started`,
      title: `${done} of ${total} done, ${started} started`,
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 183,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      className: "ui-progress-done",
      style: width(done),
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 193,
        columnNumber: 7
      }
    }), /*#__PURE__*/store.React.createElement("span", {
      className: "ui-progress-started",
      style: width(started),
      __source: {
        fileName: _jsxFileName$s,
        lineNumber: 194,
        columnNumber: 7
      }
    }));
  }
  const EmptyState = ({
    title,
    children
  }) => /*#__PURE__*/store.React.createElement("div", {
    className: "ui-empty",
    __source: {
      fileName: _jsxFileName$s,
      lineNumber: 200,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement("h2", {
    __source: {
      fileName: _jsxFileName$s,
      lineNumber: 201,
      columnNumber: 5
    }
  }, title), children);

  // Days in the data set start at midnight UTC.
  const thisYear = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    timeZone: "UTC"
  });
  const otherYear = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  });
  const yearOf = at => new Date(at).getUTCFullYear();
  const formatDate = at => (yearOf(at) === yearOf(store.now()) ? thisYear : otherYear).format(at);
  function timeAgo(at) {
    const minutes = Math.floor((store.now() - at) / 60_000);
    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (minutes < 60 * 24) return `${Math.floor(minutes / 60)}h ago`;
    if (minutes < 60 * 24 * 7) return `${Math.floor(minutes / 60 / 24)}d ago`;
    return formatDate(at);
  }
  const byId = items => Object.fromEntries(items.map(item => [item.id, item]));
  const NOTHING = {
    people: [],
    teams: [],
    projects: [],
    labels: []
  };
  const directories = new WeakMap();
  function useDirectory() {
    const lists = useSelect("directory") ?? NOTHING;
    let directory = directories.get(lists);
    if (!directory) {
      directory = {
        people: byId(lists.people),
        teams: byId(lists.teams),
        projects: byId(lists.projects),
        labels: byId(lists.labels),
        lists
      };
      directories.set(lists, directory);
    }
    return directory;
  }

  const SCOPES = ["all", "team", "assigned", "created", "project", "cycle"];
  const GROUPS$1 = ["status", "priority", "assignee", "project", "cycle", "label", "none"];
  const ORDERS$1 = ["priority", "updated", "created", "due", "points", "title"];
  const FILTERS = ["status", "priority", "assignee", "project", "label"];
  const DEFAULT = {
    page: "issues",
    view: store.viewOf({
      type: "assigned",
      id: store.ME
    })
  };

  /** Such as `#/issues/team/3?layout=board&q=login&assignee=none,12`. Defaults are left out. */
  function href(route) {
    switch (route.page) {
      case "inbox":
        return "#/inbox";
      case "issue":
      case "project":
      case "cycle":
        return `#/${route.page}/${route.id}`;
      case "projects":
      case "insights":
      case "cycles":
        return route.team === null ? `#/${route.page}` : `#/${route.page}/${route.team}`;
      case "issues":
        return viewHref$1(route.view);
    }
  }
  function viewHref$1(view) {
    const {
      scope
    } = view;
    const normal = store.viewOf(scope);
    const query = [];
    const add = (key, value) => query.push(`${key}=${value}`);
    if (view.layout !== normal.layout) add("layout", view.layout);
    if (view.query) add("q", encodeURIComponent(view.query));
    for (const key of FILTERS) {
      const values = view.filters[key];
      if (values?.length) add(key, values.map(value => value ?? "none").join(","));
    }
    if (view.groupBy !== normal.groupBy) add("group", view.groupBy);
    if (view.orderBy !== normal.orderBy) add("order", view.orderBy);
    if (view.collapsed.length) add("collapsed", view.collapsed.map(encodeURIComponent).join(","));
    const path = scope.type === "all" ? "#/issues/all" : `#/issues/${scope.type}/${scope.id}`;
    return query.length ? `${path}?${query.join("&")}` : path;
  }
  const toId = text => /^\d{1,15}$/.test(text ?? "") ? Number(text) : null;
  const oneOf = (values, text) => values.find(value => value === text);

  /** Anything it cannot read becomes the default, so an old or edited link still opens. */
  function parse(hash) {
    const at = hash.indexOf("?");
    const [page, first, second] = (at < 0 ? hash : hash.slice(0, at)).replace(/^#?\/?/, "").split("/");
    const id = toId(first);
    switch (page) {
      case "inbox":
        return {
          page
        };
      case "projects":
      case "insights":
        return {
          page,
          team: id
        };
      case "issue":
      case "project":
      case "cycle":
        return id === null ? DEFAULT : {
          page,
          id
        };
      case "cycles":
        return id === null ? DEFAULT : {
          page,
          team: id
        };
      case "issues":
        {
          const type = oneOf(SCOPES, first);
          const scopeId = toId(second);
          if (type === "all") return {
            page,
            view: parseView({
              type
            }, hash.slice(at + 1 || hash.length))
          };
          if (!type || scopeId === null) return DEFAULT;
          return {
            page,
            view: parseView({
              type,
              id: scopeId
            }, hash.slice(at + 1 || hash.length))
          };
        }
      default:
        return DEFAULT;
    }
  }
  function parseView(scope, search) {
    const params = new URLSearchParams(search);
    const normal = store.viewOf(scope);
    const list = key => params.get(key)?.split(",").filter(Boolean) ?? [];
    const ids = (key, below = Infinity) => list(key).map(toId).filter(id => id !== null && id < below);
    const idsOrNone = key => list(key).map(text => text === "none" ? null : toId(text) ?? undefined).filter(id => id !== undefined);
    const filters = {};
    const status = ids("status", store.STATUSES.length);
    const priority = ids("priority", store.PRIORITIES.length);
    const assignee = idsOrNone("assignee");
    const project = idsOrNone("project");
    const label = ids("label");
    if (status.length) filters.status = status;
    if (priority.length) filters.priority = priority;
    if (assignee.length) filters.assignee = assignee;
    if (project.length) filters.project = project;
    if (label.length) filters.label = label;
    return {
      scope,
      layout: params.get("layout") === "board" ? "board" : normal.layout,
      query: params.get("q") ?? "",
      filters,
      groupBy: oneOf(GROUPS$1, params.get("group")) ?? normal.groupBy,
      orderBy: oneOf(ORDERS$1, params.get("order")) ?? normal.orderBy,
      collapsed: list("collapsed")
    };
  }
  const routeListeners = new Set();
  const notifyRoute = () => routeListeners.forEach(listener => listener());
  function subscribeRoute(listener) {
    if (!routeListeners.size) window.addEventListener("hashchange", notifyRoute);
    routeListeners.add(listener);
    return () => {
      routeListeners.delete(listener);
      if (!routeListeners.size) window.removeEventListener("hashchange", notifyRoute);
    };
  }
  let current = null;
  function getRoute() {
    const {
      hash
    } = window.location;
    if (current?.hash !== hash) current = {
      hash,
      route: parse(hash)
    };
    return current.route;
  }

  /** The same object for as long as the hash does not change. */
  const useRoute = () => store.reactExports.useSyncExternalStore(subscribeRoute, getRoute);
  function navigate(route, {
    replace = false
  } = {}) {
    const hash = href(route);
    if (hash === window.location.hash) return;
    if (replace) window.history.replaceState(null, "", hash);else window.history.pushState(null, "", hash);
    // The browser only reports hash changes that it made itself.
    notifyRoute();
  }
  let request = null;
  const requestListeners = new Set();
  function setRequest(next) {
    request = next;
    requestListeners.forEach(listener => listener());
  }
  function subscribeRequest(listener) {
    requestListeners.add(listener);
    return () => void requestListeners.delete(listener);
  }
  function openCreateIssue(defaults = {}) {
    setRequest({
      defaults,
      close: () => setRequest(null)
    });
  }

  /** What `App` renders the `CreateIssue` dialog from. Null while it is closed. */
  const useCreateIssueRequest = () => store.reactExports.useSyncExternalStore(subscribeRequest, () => request);

  var _jsxFileName$r = "demo/workspace/issue/icons.tsx";
  const icon$1 = d => /*#__PURE__*/store.React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    __source: {
      fileName: _jsxFileName$r,
      lineNumber: 4,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement("path", {
    d: d,
    __source: {
      fileName: _jsxFileName$r,
      lineNumber: 5,
      columnNumber: 5
    }
  }));
  const STAR = "M8 1.8l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z";
  const starIcon = icon$1(STAR);
  const starredIcon = /*#__PURE__*/store.React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "var(--warning)",
    "aria-hidden": "true",
    __source: {
      fileName: _jsxFileName$r,
      lineNumber: 12,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement("path", {
    d: STAR,
    __source: {
      fileName: _jsxFileName$r,
      lineNumber: 13,
      columnNumber: 5
    }
  }));
  const linkIcon = icon$1("M6.5 9.5l3-3M7 4.5l1.3-1.3a3.2 3.2 0 0 1 4.5 4.5L11.5 9M9 11.5l-1.3 1.3a3.2 3.2 0 0 1-4.5-4.5L4.5 7");
  const copyIcon = icon$1("M6 6h7v7H6zM10 3H3v7");
  const trashIcon = icon$1("M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.5 8.5h6l.5-8.5");
  const editIcon = icon$1("M3 13l.7-2.8 7-7 2.1 2.1-7 7z");
  const closeIcon = icon$1("M4.5 4.5l7 7M11.5 4.5l-7 7");
  const plusIcon = icon$1("M8 3.5v9M3.5 8h9");
  const calendarIcon = icon$1("M3 4h10v9H3zM3 7h10M6 2.5V5M10 2.5V5");
  const cycleIcon = icon$1("M13 8a5 5 0 1 1-1.5-3.5M13 2.5V5h-2.5");
  const pointsIcon = icon$1("M8 3l5.5 10h-11z");

  var _jsxFileName$q = "demo/workspace/issue/pickers.tsx";
  const undoAction = {
    label: "Undo",
    run: () => dispatch(store.undone())
  };
  function change(ids, changes) {
    if (!ids.length) return;
    dispatch(store.issuesChanged({
      ids,
      changes,
      at: store.now(),
      actor: store.ME
    }));
    if (ids.length > 1) toast(`Updated ${ids.length} issues`, undoAction);
  }

  /** Only the button. What `menu` renders, and any store subscription in it, exists while it is open. */
  function Picker(props) {
    const {
      name,
      face,
      menu,
      compact,
      children
    } = props;
    return /*#__PURE__*/store.React.createElement(Popover, {
      trigger: trigger => /*#__PURE__*/store.React.createElement("button", Object.assign({
        type: "button"
      }, trigger, {
        title: name,
        className: compact ? "issue-picker issue-picker-compact" : "issue-picker",
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 51,
          columnNumber: 9
        }
      }), children ?? /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement("span", {
        className: "issue-hidden",
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 59,
          columnNumber: 15
        }
      }, name, ": "), face)),
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 49,
        columnNumber: 5
      }
    }, menu);
  }
  const Face = ({
    icon,
    children
  }) => /*#__PURE__*/store.React.createElement(store.React.Fragment, null, icon, /*#__PURE__*/store.React.createElement("span", {
    className: "issue-face",
    __source: {
      fileName: _jsxFileName$q,
      lineNumber: 74,
      columnNumber: 5
    }
  }, children));
  function Menu(props) {
    const {
      name,
      options,
      value,
      onSelect,
      close
    } = props;
    return /*#__PURE__*/store.React.createElement(OptionList, {
      options: options,
      selected: value === undefined ? [] : [value],
      placeholder: `${name}...`,
      onSelect: next => {
        close();
        if (next !== value) onSelect(next);
      },
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 87,
        columnNumber: 5
      }
    });
  }
  const statusOptions = store.STATUSES.map((label, value) => ({
    value,
    label,
    icon: /*#__PURE__*/store.React.createElement(StatusIcon, {
      status: value,
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 102,
        columnNumber: 9
      }
    })
  }));
  function StatusPicker({
    ids,
    value,
    compact,
    children,
    onChange
  }) {
    const set = onChange ?? (status => change(ids, {
      status
    }));
    return /*#__PURE__*/store.React.createElement(Picker, {
      name: "Status",
      compact: compact,
      face: value === undefined ? /*#__PURE__*/store.React.createElement(Face, {
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 113,
          columnNumber: 11
        }
      }, "Mixed") : /*#__PURE__*/store.React.createElement(Face, {
        icon: /*#__PURE__*/store.React.createElement(StatusIcon, {
          status: value,
          __source: {
            fileName: _jsxFileName$q,
            lineNumber: 115,
            columnNumber: 23
          }
        }),
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 115,
          columnNumber: 11
        }
      }, store.STATUSES[value]),
      menu: close => /*#__PURE__*/store.React.createElement(Menu, {
        name: "Status",
        options: statusOptions,
        value: value,
        onSelect: set,
        close: close,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 119,
          columnNumber: 9
        }
      }),
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 108,
        columnNumber: 5
      }
    }, children);
  }
  const priorityOptions = store.PRIORITIES.map((label, value) => ({
    value,
    label,
    icon: /*#__PURE__*/store.React.createElement(PriorityIcon, {
      priority: value,
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 130,
        columnNumber: 9
      }
    })
  }));
  function PriorityPicker({
    ids,
    value,
    compact,
    children,
    onChange
  }) {
    const set = onChange ?? (priority => change(ids, {
      priority
    }));
    return /*#__PURE__*/store.React.createElement(Picker, {
      name: "Priority",
      compact: compact,
      face: value === undefined ? /*#__PURE__*/store.React.createElement(Face, {
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 141,
          columnNumber: 11
        }
      }, "Mixed") : /*#__PURE__*/store.React.createElement(Face, {
        icon: /*#__PURE__*/store.React.createElement(PriorityIcon, {
          priority: value,
          __source: {
            fileName: _jsxFileName$q,
            lineNumber: 143,
            columnNumber: 23
          }
        }),
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 143,
          columnNumber: 11
        }
      }, store.PRIORITIES[value]),
      menu: close => /*#__PURE__*/store.React.createElement(Menu, {
        name: "Priority",
        options: priorityOptions,
        value: value,
        onSelect: set,
        close: close,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 147,
          columnNumber: 9
        }
      }),
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 136,
        columnNumber: 5
      }
    }, children);
  }
  function PersonFace({
    id
  }) {
    const {
      people
    } = useDirectory();
    if (id === undefined) return /*#__PURE__*/store.React.createElement(Face, {
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 157,
        columnNumber: 32
      }
    }, "Mixed");
    const person = id === null ? null : people[id] ?? null;
    return /*#__PURE__*/store.React.createElement(Face, {
      icon: /*#__PURE__*/store.React.createElement(Avatar, {
        person: person,
        size: 18,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 159,
          columnNumber: 22
        }
      }),
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 159,
        columnNumber: 10
      }
    }, person?.name ?? "Unassigned");
  }
  function PeopleMenu(props) {
    const {
      people,
      teams,
      lists
    } = useDirectory();
    const {
      none,
      ...menu
    } = props;
    const me = people[store.ME];
    const everyone = me ? [me, ...lists.people.filter(p => p.id !== store.ME)] : [];
    const options = everyone.map(person => ({
      value: person.id,
      label: person.name,
      icon: /*#__PURE__*/store.React.createElement(Avatar, {
        person: person,
        size: 18,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 177,
          columnNumber: 11
        }
      }),
      hint: person.id === store.ME ? "You" : teams[person.team]?.name
    }));
    return /*#__PURE__*/store.React.createElement(Menu, Object.assign({}, menu, {
      options: none ? [none, ...options] : options,
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 180,
        columnNumber: 10
      }
    }));
  }
  function AssigneePicker(props) {
    const {
      ids,
      value,
      compact,
      children,
      onChange
    } = props;
    return /*#__PURE__*/store.React.createElement(Picker, {
      name: "Assignee",
      compact: compact,
      face: /*#__PURE__*/store.React.createElement(PersonFace, {
        id: value,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 189,
          columnNumber: 13
        }
      }),
      menu: close => /*#__PURE__*/store.React.createElement(PeopleMenu, {
        name: "Assignee",
        none: {
          value: null,
          label: "Unassigned",
          icon: /*#__PURE__*/store.React.createElement(Avatar, {
            person: null,
            size: 18,
            __source: {
              fileName: _jsxFileName$q,
              lineNumber: 193,
              columnNumber: 59
            }
          })
        },
        value: value,
        onSelect: onChange ?? (assignee => change(ids, {
          assignee
        })),
        close: close,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 191,
          columnNumber: 9
        }
      }),
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 186,
        columnNumber: 5
      }
    }, children);
  }
  function LabelsFace({
    ids
  }) {
    const {
      labels
    } = useDirectory();
    if (!ids) return /*#__PURE__*/store.React.createElement(Face, {
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 207,
        columnNumber: 20
      }
    }, "Mixed");
    if (!ids.length) return /*#__PURE__*/store.React.createElement(Face, {
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 208,
        columnNumber: 27
      }
    }, "No labels");
    return /*#__PURE__*/store.React.createElement("span", {
      className: "issue-labels",
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 210,
        columnNumber: 5
      }
    }, ids.map(id => labels[id] && /*#__PURE__*/store.React.createElement(LabelChip, {
      key: id,
      label: labels[id],
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 211,
        columnNumber: 38
      }
    })));
  }
  function LabelsMenu({
    ids,
    value,
    onChange
  }) {
    const {
      lists
    } = useDirectory();
    // Owned here: a second click can come before a worker store has answered the first.
    const [chosen, setChosen] = store.reactExports.useState(value ?? []);
    const options = lists.labels.map(({
      id,
      name,
      color
    }) => ({
      value: id,
      label: name,
      icon: /*#__PURE__*/store.React.createElement(Dot, {
        color: color,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 223,
          columnNumber: 11
        }
      })
    }));
    return /*#__PURE__*/store.React.createElement(OptionList, {
      multiple: true,
      options: options,
      selected: chosen,
      placeholder: value ? "Labels..." : `Replace labels on ${ids.length} issues...`,
      onSelect: id => {
        const labels = chosen.includes(id) ? chosen.filter(l => l !== id) : [...chosen, id];
        setChosen(labels);
        if (onChange) onChange(labels);else change(ids, {
          labels
        });
      },
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 226,
        columnNumber: 5
      }
    });
  }
  function LabelsPicker(props) {
    return /*#__PURE__*/store.React.createElement(Picker, {
      name: "Labels",
      compact: props.compact,
      face: /*#__PURE__*/store.React.createElement(LabelsFace, {
        ids: props.value,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 246,
          columnNumber: 13
        }
      })
      // A pick replaces the whole set, so one issue needs its labels loaded first.
      ,
      menu: () => props.ids.length === 1 && !props.value ? /*#__PURE__*/store.React.createElement("p", {
        className: "issue-note",
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 249,
          columnNumber: 50
        }
      }, "Loading labels") : /*#__PURE__*/store.React.createElement(LabelsMenu, Object.assign({}, props, {
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 249,
          columnNumber: 97
        }
      })),
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 243,
        columnNumber: 5
      }
    }, props.children);
  }
  const Dot = ({
    color
  }) => /*#__PURE__*/store.React.createElement("span", {
    className: "issue-dot",
    style: {
      background: color
    },
    __source: {
      fileName: _jsxFileName$q,
      lineNumber: 258,
      columnNumber: 3
    }
  });
  function ProjectFace({
    id
  }) {
    const {
      projects
    } = useDirectory();
    if (id === undefined) return /*#__PURE__*/store.React.createElement(Face, {
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 263,
        columnNumber: 32
      }
    }, "Mixed");
    const project = id === null ? undefined : projects[id];
    return /*#__PURE__*/store.React.createElement(Face, {
      icon: /*#__PURE__*/store.React.createElement(Dot, {
        color: project?.color ?? "var(--border)",
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 266,
          columnNumber: 17
        }
      }),
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 266,
        columnNumber: 5
      }
    }, project?.name ?? "No project");
  }
  function ProjectMenu(props) {
    const {
      teams,
      lists
    } = useDirectory();
    const {
      team,
      value,
      ...menu
    } = props;
    const shown = project => team === undefined || project.team === team || project.id === value;
    return /*#__PURE__*/store.React.createElement(Menu, Object.assign({}, menu, {
      name: "Project",
      value: value,
      options: [{
        value: null,
        label: "No project",
        icon: /*#__PURE__*/store.React.createElement(Dot, {
          color: "var(--border)",
          __source: {
            fileName: _jsxFileName$q,
            lineNumber: 288,
            columnNumber: 51
          }
        })
      }, ...lists.projects.filter(shown).map(project => ({
        value: project.id,
        label: project.name,
        icon: /*#__PURE__*/store.React.createElement(Dot, {
          color: project.color,
          __source: {
            fileName: _jsxFileName$q,
            lineNumber: 292,
            columnNumber: 17
          }
        }),
        hint: teams[project.team]?.name
      }))],
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 283,
        columnNumber: 5
      }
    }));
  }

  /** With a `team`, offers only its projects. */
  function ProjectPicker(props) {
    const {
      ids,
      value,
      compact,
      children,
      onChange,
      team
    } = props;
    return /*#__PURE__*/store.React.createElement(Picker, {
      name: "Project",
      compact: compact,
      face: /*#__PURE__*/store.React.createElement(ProjectFace, {
        id: value,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 307,
          columnNumber: 13
        }
      }),
      menu: close => /*#__PURE__*/store.React.createElement(ProjectMenu, {
        value: value,
        team: team,
        onSelect: onChange ?? (project => change(ids, {
          project
        })),
        close: close,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 309,
          columnNumber: 9
        }
      }),
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 304,
        columnNumber: 5
      }
    }, children);
  }
  function CycleName({
    id,
    team
  }) {
    const cycle = useSelect("cycles", team)?.find(c => c.id === id);
    return /*#__PURE__*/store.React.createElement(store.React.Fragment, null, cycle?.name ?? "Cycle");
  }
  function CycleMenu(props) {
    const {
      team,
      ...menu
    } = props;
    const cycles = useSelect("cycles", team);
    // The list keeps its highlighted row, so it starts once there are rows.
    if (!cycles) return /*#__PURE__*/store.React.createElement("p", {
      className: "issue-note",
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 336,
        columnNumber: 23
      }
    }, "Loading cycles");
    const current = cycles.filter(c => c.state !== "past").sort((a, b) => a.start - b.start);
    const past = cycles.filter(c => c.state === "past").sort((a, b) => b.start - a.start);
    return /*#__PURE__*/store.React.createElement(Menu, Object.assign({}, menu, {
      name: "Cycle",
      options: [{
        value: null,
        label: "No cycle",
        icon: cycleIcon
      }, ...[...current, ...past].map(cycle => ({
        value: cycle.id,
        label: cycle.name,
        icon: cycleIcon,
        hint: cycle.state === "past" ? formatDate(cycle.start) : cycle.state
      }))],
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 340,
        columnNumber: 5
      }
    }));
  }
  function CyclePicker(props) {
    const {
      ids,
      value,
      compact,
      children,
      onChange,
      team
    } = props;
    return /*#__PURE__*/store.React.createElement(Picker, {
      name: "Cycle",
      compact: compact,
      face: /*#__PURE__*/store.React.createElement(Face, {
        icon: cycleIcon,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 363,
          columnNumber: 9
        }
      }, value === undefined ? "Mixed" : value === null ? "No cycle" : /*#__PURE__*/store.React.createElement(CycleName, {
        key: team,
        id: value,
        team: team,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 369,
          columnNumber: 13
        }
      })),
      menu: close => /*#__PURE__*/store.React.createElement(CycleMenu, {
        value: value,
        team: team,
        onSelect: onChange ?? (cycle => change(ids, {
          cycle
        })),
        close: close,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 374,
          columnNumber: 9
        }
      }),
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 359,
        columnNumber: 5
      }
    }, children);
  }
  const pointsLabel = points => points ? `${points} ${points === 1 ? "point" : "points"}` : "No estimate";
  const pointsOptions = [0, 1, 2, 3, 5, 8, 13].map(value => ({
    value,
    label: pointsLabel(value)
  }));
  function PointsPicker({
    ids,
    value,
    compact,
    children,
    onChange
  }) {
    const set = onChange ?? (points => change(ids, {
      points
    }));
    return /*#__PURE__*/store.React.createElement(Picker, {
      name: "Estimate",
      compact: compact,
      face: /*#__PURE__*/store.React.createElement(Face, {
        icon: pointsIcon,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 400,
          columnNumber: 13
        }
      }, value === undefined ? "Mixed" : pointsLabel(value)),
      menu: close => /*#__PURE__*/store.React.createElement(Menu, {
        name: "Estimate",
        options: pointsOptions,
        value: value,
        onSelect: set,
        close: close,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 402,
          columnNumber: 9
        }
      }),
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 397,
        columnNumber: 5
      }
    }, children);
  }
  const DAY$1 = 86_400_000;
  /** Dates are midnight UTC, as in the data set. */
  const inDays = days => (Math.floor(store.now() / DAY$1) + days) * DAY$1;

  /** A date typed in parts passes through years like 0002, so it waits for the button. */
  function DateForm({
    value,
    onSubmit
  }) {
    const [text, setText] = store.reactExports.useState(value === null ? "" : new Date(value).toISOString().slice(0, 10));
    const at = Date.parse(text);
    const valid = at >= Date.UTC(2000, 0) && at < Date.UTC(2100, 0);
    return /*#__PURE__*/store.React.createElement("div", {
      className: "issue-date",
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 420,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("input", {
      type: "date",
      "aria-label": "Date",
      value: text,
      min: "2000-01-01",
      max: "2099-12-31",
      onChange: e => setText(e.target.value),
      onKeyDown: e => {
        if (e.key !== "Enter" || !valid) return;
        e.preventDefault();
        onSubmit(at);
      },
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 421,
        columnNumber: 7
      }
    }), /*#__PURE__*/store.React.createElement(Button, {
      type: "button",
      size: "small",
      disabled: !valid,
      onClick: () => onSubmit(at),
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 434,
        columnNumber: 7
      }
    }, "Set"));
  }
  function DueDatePicker(props) {
    const {
      ids,
      value,
      compact,
      children,
      onChange,
      name = "Due date"
    } = props;
    const set = onChange ?? (dueDate => change(ids, {
      dueDate
    }));
    return /*#__PURE__*/store.React.createElement(Picker, {
      name: name,
      compact: compact,
      face: /*#__PURE__*/store.React.createElement(Face, {
        icon: calendarIcon,
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 456,
          columnNumber: 9
        }
      }, value === undefined ? "Mixed" : value === null ? `No ${name.toLowerCase()}` : formatDate(value)),
      menu: close => /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement(Menu, {
        name: name,
        value: value,
        onSelect: set,
        close: close,
        options: [{
          value: null,
          label: `No ${name.toLowerCase()}`
        }, ...[["Today", 0], ["Tomorrow", 1], ["In a week", 7], ["In two weeks", 14], ["In a month", 30]].map(([label, days]) => ({
          value: inDays(days),
          label,
          hint: formatDate(inDays(days))
        }))],
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 462,
          columnNumber: 11
        }
      }), /*#__PURE__*/store.React.createElement(DateForm, {
        value: value ?? null,
        onSubmit: at => {
          close();
          set(at);
        },
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 482,
          columnNumber: 11
        }
      })),
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 452,
        columnNumber: 5
      }
    }, children);
  }
  function TeamPicker(props) {
    const {
      value,
      none,
      onChange
    } = props;
    const {
      teams,
      lists
    } = useDirectory();
    const team = value === null ? undefined : teams[value];
    return /*#__PURE__*/store.React.createElement(Picker, {
      name: "Team",
      face: /*#__PURE__*/store.React.createElement(Face, {
        icon: /*#__PURE__*/store.React.createElement(Dot, {
          color: team?.color ?? "var(--border)",
          __source: {
            fileName: _jsxFileName$q,
            lineNumber: 510,
            columnNumber: 21
          }
        }),
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 510,
          columnNumber: 9
        }
      }, team?.name ?? none?.label ?? "Team"),
      menu: close => /*#__PURE__*/store.React.createElement(Menu, {
        name: "Team",
        value: value,
        onSelect: onChange,
        close: close,
        options: [...(none ? [none] : []), ...lists.teams.map(t => ({
          value: t.id,
          label: t.name,
          icon: /*#__PURE__*/store.React.createElement(Dot, {
            color: t.color,
            __source: {
              fileName: _jsxFileName$q,
              lineNumber: 523,
              columnNumber: 21
            }
          }),
          hint: t.key
        }))],
        __source: {
          fileName: _jsxFileName$q,
          lineNumber: 513,
          columnNumber: 9
        }
      }),
      __source: {
        fileName: _jsxFileName$q,
        lineNumber: 507,
        columnNumber: 5
      }
    });
  }

  const PAUSE = 800;

  /**
   * Text the component owns while it is edited. It is saved after a pause, on `flush`, and when the
   * component goes away. The stored text shows again once the store has caught up.
   */
  function useOwnedText(stored, save) {
    const [draft, setDraft] = store.reactExports.useState(null);
    const latest = store.reactExports.useRef(draft);
    const saver = store.reactExports.useRef(save);
    saver.current = save;
    const timer = store.reactExports.useRef(0);
    const update = store.reactExports.useCallback(next => {
      latest.current = next;
      setDraft(next);
    }, []);
    const flush = store.reactExports.useCallback(() => {
      clearTimeout(timer.current);
      const now = latest.current;
      if (!now || now.sent) return;
      update({
        text: now.text,
        sent: true
      });
      saver.current(now.text);
    }, [update]);
    const set = store.reactExports.useCallback(text => {
      update({
        text,
        sent: false
      });
      clearTimeout(timer.current);
      timer.current = window.setTimeout(flush, PAUSE);
    }, [update, flush]);
    store.reactExports.useEffect(() => flush, [flush]);
    store.reactExports.useEffect(() => {
      if (draft?.sent && draft.text === stored) update(null);
    }, [draft, stored, update]);
    return {
      text: draft?.text ?? stored,
      set,
      flush
    };
  }

  /** Keeps a textarea as tall as its text. */
  function useAutosize(ref, text) {
    store.reactExports.useLayoutEffect(() => {
      const area = ref.current;
      if (!area) return;
      area.style.height = "auto";
      area.style.height = `${area.scrollHeight}px`;
    }, [ref, text]);
  }
  const isSubmit = e => e.key === "Enter" && (e.metaKey || e.ctrlKey);

  var _jsxFileName$p = "demo/workspace/issue/CreateIssue.tsx";
  function CreateIssue(props) {
    const {
      people,
      teams,
      projects
    } = useDirectory();
    const [issue, setIssue] = store.reactExports.useState(props.defaults);
    const [more, setMore] = store.reactExports.useState(false);
    const titleInput = store.reactExports.useRef(null);
    const update = changes => setIssue(before => ({
      ...before,
      ...changes
    }));
    const projectTeam = issue.project == null ? undefined : projects[issue.project]?.team;
    // An old link can name a team that does not exist, and the store would drop the issue.
    const team = [issue.team, projectTeam, people[store.ME]?.team].find(id => id !== undefined && teams[id]) ?? 0;
    const title = issue.title?.trim();
    const submit = () => {
      if (!title) {
        titleInput.current?.focus();
        return;
      }
      const id = newId();
      dispatch(store.issueCreated({
        issue: {
          status: 2,
          ...issue,
          id,
          title,
          team
        },
        at: store.now(),
        actor: store.ME
      }));
      toast("Issue created", {
        label: "Open",
        run: () => navigate({
          page: "issue",
          id
        })
      });
      if (!more) return props.onClose();
      update({
        title: "",
        description: ""
      });
      titleInput.current?.focus();
    };
    const picker = {
      ids: []
    };
    return /*#__PURE__*/store.React.createElement(Dialog, {
      title: "New issue",
      onClose: props.onClose,
      className: "issue-create",
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 49,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("form", {
      onSubmit: e => {
        e.preventDefault();
        submit();
      },
      onKeyDown: e => {
        // An open picker has used the key itself.
        if (!isSubmit(e) || e.defaultPrevented) return;
        e.preventDefault();
        submit();
      },
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 50,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("div", {
      className: "issue-create-row",
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 62,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(TeamPicker, {
      value: team,
      onChange: next => update({
        team: next,
        project: null,
        cycle: null
      }),
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 63,
        columnNumber: 11
      }
    })), /*#__PURE__*/store.React.createElement("input", {
      ref: titleInput,
      autoFocus: true,
      className: "issue-create-title",
      "aria-label": "Title",
      "aria-required": "true",
      placeholder: "Issue title",
      value: issue.title ?? "",
      onChange: e => update({
        title: e.target.value
      }),
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 68,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("textarea", {
      rows: 5,
      "aria-label": "Description",
      placeholder: "Add a description...",
      value: issue.description ?? "",
      onChange: e => update({
        description: e.target.value
      }),
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 78,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("div", {
      className: "issue-create-row",
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 85,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(StatusPicker, Object.assign({}, picker, {
      value: issue.status ?? 2,
      onChange: status => update({
        status
      }),
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 86,
        columnNumber: 11
      }
    })), /*#__PURE__*/store.React.createElement(PriorityPicker, Object.assign({}, picker, {
      value: issue.priority ?? 0,
      onChange: priority => update({
        priority
      }),
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 87,
        columnNumber: 11
      }
    })), /*#__PURE__*/store.React.createElement(AssigneePicker, Object.assign({}, picker, {
      value: issue.assignee ?? null,
      onChange: assignee => update({
        assignee
      }),
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 92,
        columnNumber: 11
      }
    })), /*#__PURE__*/store.React.createElement(ProjectPicker, Object.assign({}, picker, {
      team: team,
      value: issue.project ?? null,
      onChange: project => update({
        project
      }),
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 97,
        columnNumber: 11
      }
    })), /*#__PURE__*/store.React.createElement(CyclePicker, Object.assign({}, picker, {
      team: team,
      value: issue.cycle ?? null,
      onChange: cycle => update({
        cycle
      }),
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 103,
        columnNumber: 11
      }
    })), /*#__PURE__*/store.React.createElement(LabelsPicker, Object.assign({}, picker, {
      value: issue.labels ?? [],
      onChange: labels => update({
        labels
      }),
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 109,
        columnNumber: 11
      }
    })), /*#__PURE__*/store.React.createElement(PointsPicker, Object.assign({}, picker, {
      value: issue.points ?? 0,
      onChange: points => update({
        points
      }),
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 114,
        columnNumber: 11
      }
    })), /*#__PURE__*/store.React.createElement(DueDatePicker, Object.assign({}, picker, {
      value: issue.dueDate ?? null,
      onChange: dueDate => update({
        dueDate
      }),
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 115,
        columnNumber: 11
      }
    }))), /*#__PURE__*/store.React.createElement("div", {
      className: "issue-dialog-actions",
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 121,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("label", {
      className: "issue-check",
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 122,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement("input", {
      type: "checkbox",
      checked: more,
      onChange: e => setMore(e.target.checked),
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 123,
        columnNumber: 13
      }
    }), "Create more"), /*#__PURE__*/store.React.createElement(Button, {
      type: "submit",
      variant: "primary",
      disabled: !title,
      __source: {
        fileName: _jsxFileName$p,
        lineNumber: 126,
        columnNumber: 11
      }
    }, "Create issue"))));
  }

  const wordsOf = query => query.toLowerCase().split(/\s+/).filter(Boolean);
  function matches(text, words) {
    const lower = text.toLowerCase();
    return words.every(word => lower.includes(word));
  }

  /** The first matches, with those whose name starts with the query before the others. */
  function best(from, query, textOf, limit) {
    const words = wordsOf(query);
    const starts = item => Number(item.name.toLowerCase().startsWith(query.toLowerCase()));
    return from.filter(item => matches(textOf(item), words)).sort((a, b) => starts(b) - starts(a)).slice(0, limit);
  }

  /** The text in pieces. Those at odd positions match a word. */
  function split(text, words) {
    if (!words.length) return [text];
    const longestFirst = [...words].sort((a, b) => b.length - a.length);
    const escaped = longestFirst.map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    return text.split(new RegExp(`(${escaped.join("|")})`, "gi"));
  }

  var _jsxFileName$o = "demo/workspace/issue/IssueSearch.tsx";

  /** Finds an issue in the store as you type, for the content of a popover. */
  function IssueSearch(props) {
    const [query, setQuery] = store.reactExports.useState("");
    const [active, setActive] = store.reactExports.useState(0);
    const list = store.reactExports.useId();
    const found = useSelect("search", query, 12);
    const words = wordsOf(query);
    // The results of the last query stay until the new ones arrive, and Enter must not pick one.
    const options = (found ?? []).filter(({
      id,
      key,
      title
    }) => !props.exclude.includes(id) && matches(`${key} ${title}`, words)).slice(0, 8);
    const current = Math.min(active, options.length - 1);
    const onKeyDown = e => {
      const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
      if (step && options.length) {
        e.preventDefault();
        setActive((current + step + options.length) % options.length);
      }
      if (e.key === "Enter" && options[current]) {
        e.preventDefault();
        props.onPick(options[current]);
      }
    };
    return /*#__PURE__*/store.React.createElement("div", {
      className: "issue-search",
      __source: {
        fileName: _jsxFileName$o,
        lineNumber: 33,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("input", {
      role: "combobox",
      "aria-label": "Search issues",
      "aria-expanded": options.length > 0,
      "aria-controls": list,
      "aria-activedescendant": options[current] && `${list}-${options[current].id}`,
      placeholder: "Search by title or identifier...",
      value: query,
      onChange: e => {
        setQuery(e.target.value);
        setActive(0);
      },
      onKeyDown: onKeyDown,
      __source: {
        fileName: _jsxFileName$o,
        lineNumber: 34,
        columnNumber: 7
      }
    }), /*#__PURE__*/store.React.createElement("ul", {
      id: list,
      role: "listbox",
      "aria-label": "Issues",
      __source: {
        fileName: _jsxFileName$o,
        lineNumber: 48,
        columnNumber: 7
      }
    }, options.map((issue, i) => /*#__PURE__*/store.React.createElement("li", {
      key: issue.id,
      id: `${list}-${issue.id}`,
      role: "option",
      "aria-selected": i === current,
      onPointerMove: () => setActive(i),
      onClick: () => props.onPick(issue),
      __source: {
        fileName: _jsxFileName$o,
        lineNumber: 50,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(StatusIcon, {
      status: issue.status,
      __source: {
        fileName: _jsxFileName$o,
        lineNumber: 58,
        columnNumber: 13
      }
    }), /*#__PURE__*/store.React.createElement("span", {
      className: "issue-key",
      __source: {
        fileName: _jsxFileName$o,
        lineNumber: 59,
        columnNumber: 13
      }
    }, issue.key), /*#__PURE__*/store.React.createElement("span", {
      className: "issue-link-title",
      __source: {
        fileName: _jsxFileName$o,
        lineNumber: 60,
        columnNumber: 13
      }
    }, issue.title)))), !options.length && /*#__PURE__*/store.React.createElement("p", {
      className: "issue-note",
      __source: {
        fileName: _jsxFileName$o,
        lineNumber: 65,
        columnNumber: 9
      }
    }, query.trim() ? "No matching issues" : "Type to search"));
  }

  var _jsxFileName$n = "demo/workspace/issue/markdown.tsx";

  // Only http and https become links, so a description cannot run a script.
  const INLINE = /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<>)]*[^\s<>).,;:!?])/g;
  function inline(text) {
    const parts = [];
    let end = 0;
    for (const match of text.matchAll(INLINE)) {
      const [all, bold, code, label, url, bare] = match;
      const key = match.index;
      parts.push(text.slice(end, key));
      end = key + all.length;
      if (bold) parts.push( /*#__PURE__*/store.React.createElement("strong", {
        key: key,
        __source: {
          fileName: _jsxFileName$n,
          lineNumber: 15,
          columnNumber: 26
        }
      }, inline(bold)));else if (code) parts.push( /*#__PURE__*/store.React.createElement("code", {
        key: key,
        __source: {
          fileName: _jsxFileName$n,
          lineNumber: 16,
          columnNumber: 31
        }
      }, code));else {
        parts.push( /*#__PURE__*/store.React.createElement("a", {
          key: key,
          href: url ?? bare,
          target: "_blank",
          rel: "noreferrer",
          __source: {
            fileName: _jsxFileName$n,
            lineNumber: 19,
            columnNumber: 9
          }
        }, label ?? bare));
      }
    }
    parts.push(text.slice(end));
    return parts;
  }
  const BULLET = /^\s*[-*]\s+/;
  const NUMBER = /^\s*\d+[.)]\s+/;
  function Markdown({
    text
  }) {
    const blocks = [];
    let open = false;
    for (const line of text.split(/\r?\n/)) {
      if (!line.trim()) {
        open = false;
        continue;
      }
      const type = BULLET.test(line) ? "ul" : NUMBER.test(line) ? "ol" : "p";
      const last = blocks[blocks.length - 1];
      const content = type === "p" ? line : line.replace(type === "ul" ? BULLET : NUMBER, "");
      if (open && last?.type === type) last.lines.push(content);else blocks.push({
        type,
        lines: [content]
      });
      open = true;
    }
    return /*#__PURE__*/store.React.createElement("div", {
      className: "issue-markdown",
      __source: {
        fileName: _jsxFileName$n,
        lineNumber: 48,
        columnNumber: 5
      }
    }, blocks.map(({
      type: Tag,
      lines
    }, i) => /*#__PURE__*/store.React.createElement(Tag, {
      key: i,
      __source: {
        fileName: _jsxFileName$n,
        lineNumber: 50,
        columnNumber: 9
      }
    }, Tag === "p" ? inline(lines.join("\n")) : lines.map((line, j) => /*#__PURE__*/store.React.createElement("li", {
      key: j,
      __source: {
        fileName: _jsxFileName$n,
        lineNumber: 53,
        columnNumber: 38
      }
    }, inline(line))))));
  }

  var _jsxFileName$m = "demo/workspace/issue/shared.tsx";
  async function copy(text, what) {
    try {
      await navigator.clipboard.writeText(text);
      toast(`Copied ${what}`);
    } catch {
      toast(`Could not copy ${what}`);
    }
  }
  const CopyLink = ({
    route
  }) => /*#__PURE__*/store.React.createElement(IconButton, {
    label: "Copy link",
    onClick: () => copy(new URL(href(route), location.href).href, "link"),
    __source: {
      fileName: _jsxFileName$m,
      lineNumber: 18,
      columnNumber: 3
    }
  }, linkIcon);
  function FavoriteButton({
    kind,
    id
  }) {
    const favorites = useSelect("sidebar")?.favorites;
    const on = favorites?.some(f => f.kind === kind && f.id === id) ?? false;
    return /*#__PURE__*/store.React.createElement(IconButton, {
      label: on ? "Remove from favorites" : "Add to favorites",
      onClick: () => dispatch(store.favoriteToggled({
        kind,
        id
      })),
      __source: {
        fileName: _jsxFileName$m,
        lineNumber: 30,
        columnNumber: 5
      }
    }, on ? starredIcon : starIcon);
  }
  const IssueLink = ({
    issue
  }) => /*#__PURE__*/store.React.createElement("a", {
    className: "issue-link",
    href: href({
      page: "issue",
      id: issue.id
    }),
    __source: {
      fileName: _jsxFileName$m,
      lineNumber: 40,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement("span", {
    className: "issue-key",
    __source: {
      fileName: _jsxFileName$m,
      lineNumber: 41,
      columnNumber: 5
    }
  }, issue.key), /*#__PURE__*/store.React.createElement("span", {
    className: "issue-link-title",
    __source: {
      fileName: _jsxFileName$m,
      lineNumber: 42,
      columnNumber: 5
    }
  }, issue.title));

  /** For an id without a reference, as in a relation that has since changed. */
  function IssueKey({
    id
  }) {
    const issue = useSelect("issueRow", id);
    return /*#__PURE__*/store.React.createElement("a", {
      className: "issue-inline-link",
      href: href({
        page: "issue",
        id
      }),
      title: issue?.title,
      __source: {
        fileName: _jsxFileName$m,
        lineNumber: 50,
        columnNumber: 5
      }
    }, issue?.key ?? "an issue");
  }
  const ProjectLink = ({
    id,
    name
  }) => /*#__PURE__*/store.React.createElement("a", {
    className: "issue-inline-link",
    href: href({
      page: "project",
      id
    }),
    __source: {
      fileName: _jsxFileName$m,
      lineNumber: 57,
      columnNumber: 3
    }
  }, name);

  var _jsxFileName$l = "demo/workspace/issue/Timeline.tsx";
  function sentence(activity, team, directory) {
    const {
      field,
      actor
    } = activity;
    const {
      people,
      projects,
      labels
    } = directory;
    const from = activity.from;
    const to = activity.to;
    const names = ids => ids.map(id => labels[id]?.name ?? "a label").join(", ");
    const project = id => /*#__PURE__*/store.React.createElement(ProjectLink, {
      id: id,
      name: projects[id]?.name ?? "a project",
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 18,
        columnNumber: 35
      }
    });
    const cycle = id => /*#__PURE__*/store.React.createElement(CycleName, {
      id: id,
      team: team,
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 19,
        columnNumber: 33
      }
    });
    switch (field) {
      case "created":
        return "created the issue";
      case "title":
        return /*#__PURE__*/store.React.createElement(store.React.Fragment, null, "renamed the issue to \u201C", String(activity.to), "\u201D");
      case "description":
        return "updated the description";
      case "status":
        return `changed the status from ${store.STATUSES[from]} to ${store.STATUSES[to]}`;
      case "priority":
        return to ? `set the priority to ${store.PRIORITIES[to]}` : "removed the priority";
      case "points":
        return to ? `set the estimate to ${to} ${to === 1 ? "point" : "points"}` : "removed the estimate";
      case "assignee":
        if (to === null) return `unassigned ${from === null ? "the issue" : people[from]?.name}`;
        return to === actor ? "took the issue" : `assigned the issue to ${people[to]?.name}`;
      case "project":
        if (to !== null) return /*#__PURE__*/store.React.createElement(store.React.Fragment, null, "moved the issue to ", project(to));
        return /*#__PURE__*/store.React.createElement(store.React.Fragment, null, "removed the issue from ", from === null ? "its project" : project(from));
      case "cycle":
        if (to !== null) return /*#__PURE__*/store.React.createElement(store.React.Fragment, null, "added the issue to ", cycle(to));
        return /*#__PURE__*/store.React.createElement(store.React.Fragment, null, "removed the issue from ", from === null ? "its cycle" : cycle(from));
      case "labels":
        {
          const before = activity.from ?? [];
          const after = activity.to ?? [];
          const added = after.filter(id => !before.includes(id));
          const removed = before.filter(id => !after.includes(id));
          const parts = [added.length > 0 && `added ${names(added)}`, removed.length > 0 && `removed ${names(removed)}`].filter(Boolean);
          return parts.join(" and ");
        }
      case "parent":
        if (to !== null) return /*#__PURE__*/store.React.createElement(store.React.Fragment, null, "made this a sub-issue of ", /*#__PURE__*/store.React.createElement(IssueKey, {
          id: to,
          __source: {
            fileName: _jsxFileName$l,
            lineNumber: 54,
            columnNumber: 58
          }
        }));
        return "removed the parent issue";
      case "blockedBy":
        if (to !== null) return /*#__PURE__*/store.React.createElement(store.React.Fragment, null, "marked this as blocked by ", /*#__PURE__*/store.React.createElement(IssueKey, {
          id: to,
          __source: {
            fileName: _jsxFileName$l,
            lineNumber: 57,
            columnNumber: 59
          }
        }));
        return /*#__PURE__*/store.React.createElement(store.React.Fragment, null, "removed the blocking issue ", from !== null && /*#__PURE__*/store.React.createElement(IssueKey, {
          id: from,
          __source: {
            fileName: _jsxFileName$l,
            lineNumber: 58,
            columnNumber: 61
          }
        }));
      case "dueDate":
        return to === null ? "removed the due date" : `set the due date to ${formatDate(to)}`;
    }
  }

  /** Saving after each pause makes several edits of one text. They read as one. */
  function merge(entries) {
    const merged = [];
    for (const entry of entries) {
      const last = merged[merged.length - 1];
      if (entry.kind === "activity" && last?.kind === "activity" && (entry.field === "title" || entry.field === "description") && entry.field === last.field && entry.actor === last.actor) {
        merged[merged.length - 1] = entry;
      } else merged.push(entry);
    }
    return merged;
  }
  const Time = ({
    at
  }) => /*#__PURE__*/store.React.createElement("time", {
    dateTime: new Date(at).toISOString(),
    title: new Date(at).toLocaleString(),
    __source: {
      fileName: _jsxFileName$l,
      lineNumber: 83,
      columnNumber: 3
    }
  }, timeAgo(at));
  const Comment = store.reactExports.memo(({
    author,
    body,
    at
  }) => {
    const person = useDirectory().people[author] ?? null;
    return /*#__PURE__*/store.React.createElement("li", {
      className: "issue-comment",
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 91,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("p", {
      className: "issue-comment-head",
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 92,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(Avatar, {
      person: person,
      size: 20,
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 93,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("b", {
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 94,
        columnNumber: 9
      }
    }, person?.name ?? "Someone"), " ", /*#__PURE__*/store.React.createElement(Time, {
      at: at,
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 94,
        columnNumber: 44
      }
    })), /*#__PURE__*/store.React.createElement(Markdown, {
      text: body,
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 96,
        columnNumber: 7
      }
    }));
  });
  function Timeline(props) {
    const {
      id,
      team,
      creator,
      createdAt
    } = props;
    const entries = useSelect("timeline", id);
    const directory = useDirectory();
    const event = (key, actor, at, text) => /*#__PURE__*/store.React.createElement("li", {
      key: key,
      className: "issue-event",
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 106,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement(Avatar, {
      person: directory.people[actor] ?? null,
      size: 16,
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 107,
        columnNumber: 7
      }
    }), /*#__PURE__*/store.React.createElement("span", {
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 108,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("b", {
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 109,
        columnNumber: 9
      }
    }, directory.people[actor]?.name ?? "Someone"), " ", text, " ", /*#__PURE__*/store.React.createElement(Time, {
      at: at,
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 109,
        columnNumber: 68
      }
    })));
    return /*#__PURE__*/store.React.createElement("section", {
      "aria-labelledby": "issue-activity",
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 114,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("h2", {
      id: "issue-activity",
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 115,
        columnNumber: 7
      }
    }, "Activity"), /*#__PURE__*/store.React.createElement("ol", {
      className: "issue-timeline",
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 116,
        columnNumber: 7
      }
    }, event("created", creator, createdAt, "created the issue"), merge(entries ?? []).map(entry => entry.kind === "comment" ? /*#__PURE__*/store.React.createElement(Comment, {
      key: `c${entry.id}`,
      author: entry.author,
      body: entry.body,
      at: entry.createdAt,
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 120,
        columnNumber: 13
      }
    }) : entry.field === "created" ? null : event(entry.id, entry.actor, entry.at, sentence(entry, team, directory)))), /*#__PURE__*/store.React.createElement(Composer, {
      id: id,
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 126,
        columnNumber: 7
      }
    }));
  }

  /** Unsent comments by issue, kept when the page goes away. */
  const drafts = new Map();
  function Composer({
    id
  }) {
    const [body, setBody] = store.reactExports.useState(drafts.get(id) ?? "");
    const area = store.reactExports.useRef(null);
    useAutosize(area, body);
    const write = text => {
      setBody(text);
      if (text) drafts.set(id, text);else drafts.delete(id);
    };
    const send = () => {
      if (!body.trim()) return;
      dispatch(store.commentAdded({
        id: newId(),
        issue: id,
        author: store.ME,
        body: body.trim(),
        createdAt: store.now()
      }));
      write("");
      area.current?.focus();
    };
    return /*#__PURE__*/store.React.createElement("form", {
      className: "issue-composer",
      onSubmit: e => {
        e.preventDefault();
        send();
      },
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 152,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("textarea", {
      ref: area,
      rows: 2,
      "aria-label": "Comment",
      placeholder: "Leave a comment...",
      value: body,
      onChange: e => write(e.target.value),
      onKeyDown: e => {
        if (!isSubmit(e)) return;
        e.preventDefault();
        send();
      },
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 159,
        columnNumber: 7
      }
    }), /*#__PURE__*/store.React.createElement("div", {
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 172,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(Kbd, {
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 173,
        columnNumber: 9
      }
    }, "mod+enter"), /*#__PURE__*/store.React.createElement(Button, {
      type: "submit",
      size: "small",
      variant: "primary",
      disabled: !body.trim(),
      __source: {
        fileName: _jsxFileName$l,
        lineNumber: 174,
        columnNumber: 9
      }
    }, "Comment")));
  }

  var _jsxFileName$k = "demo/workspace/issue/IssuePage.tsx";
  const IssuePage = ({
    id
  }) => /*#__PURE__*/store.React.createElement(Page$1, {
    key: id,
    id: id,
    __source: {
      fileName: _jsxFileName$k,
      lineNumber: 48,
      columnNumber: 54
    }
  });
  function Page$1({
    id
  }) {
    const issue = useSelect("issueDetail", id);
    const phase = useSelect("status")?.phase;
    if (issue) return /*#__PURE__*/store.React.createElement(Detail, {
      issue: issue,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 53,
        columnNumber: 21
      }
    });
    if (issue === undefined || phase !== "ready") return /*#__PURE__*/store.React.createElement("p", {
      className: "issue-note",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 54,
        columnNumber: 56
      }
    }, "Loading issue");
    return /*#__PURE__*/store.React.createElement(EmptyState, {
      title: "Issue not found",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 56,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("p", {
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 57,
        columnNumber: 7
      }
    }, "It may have been deleted, or the link is from a larger workspace."), /*#__PURE__*/store.React.createElement("a", {
      href: href({
        page: "issues",
        view: store.viewOf({
          type: "all"
        })
      }),
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 58,
        columnNumber: 7
      }
    }, "Show all issues"));
  }
  function goBack(team) {
    // Only entries of this site count, so Escape never leaves the demo.
    const history = window.navigation;
    if (history?.canGoBack) window.history.back();else navigate({
      page: "issues",
      view: store.viewOf({
        type: "team",
        id: team
      })
    });
  }
  function Detail({
    issue
  }) {
    const {
      id,
      key,
      team,
      parentRef
    } = issue;
    const {
      teams
    } = useDirectory();
    const [deleting, setDeleting] = store.reactExports.useState(false);
    const properties = store.reactExports.useRef(null);
    const open = name => () => properties.current?.querySelector(`[data-property="${name}"] button`)?.click();
    const group = "Issue";
    useShortcut("s", open("Status"), {
      description: "Change status",
      group
    });
    useShortcut("p", open("Priority"), {
      description: "Change priority",
      group
    });
    useShortcut("a", open("Assignee"), {
      description: "Assign",
      group
    });
    useShortcut("l", open("Labels"), {
      description: "Change labels",
      group
    });
    useShortcut("Escape", () => goBack(team), {
      description: "Go back",
      group,
      enabled: !deleting
    });
    const property = (name, picker) => /*#__PURE__*/store.React.createElement("div", {
      className: "issue-property",
      "data-property": name,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 90,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      "aria-hidden": "true",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 91,
        columnNumber: 7
      }
    }, name), picker);
    const ids = [id];
    return /*#__PURE__*/store.React.createElement("article", {
      className: "issue-page",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 98,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("header", {
      className: "issue-bar",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 99,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("nav", {
      "aria-label": "Breadcrumbs",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 100,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("a", {
      href: href({
        page: "issues",
        view: store.viewOf({
          type: "team",
          id: team
        })
      }),
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 101,
        columnNumber: 11
      }
    }, teams[team]?.name ?? "Team"), parentRef && /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement("span", {
      "aria-hidden": "true",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 106,
        columnNumber: 15
      }
    }, "/"), /*#__PURE__*/store.React.createElement("a", {
      href: href({
        page: "issue",
        id: parentRef.id
      }),
      title: parentRef.title,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 107,
        columnNumber: 15
      }
    }, parentRef.key)), /*#__PURE__*/store.React.createElement("span", {
      "aria-hidden": "true",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 112,
        columnNumber: 11
      }
    }, "/"), /*#__PURE__*/store.React.createElement("span", {
      "aria-current": "page",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 113,
        columnNumber: 11
      }
    }, key)), /*#__PURE__*/store.React.createElement(FavoriteButton, {
      kind: "issue",
      id: id,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 115,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement(CopyLink, {
      route: {
        page: "issue",
        id
      },
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 116,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement(IconButton, {
      label: "Copy identifier",
      onClick: () => copy(key, key),
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 117,
        columnNumber: 9
      }
    }, copyIcon), /*#__PURE__*/store.React.createElement(IconButton, {
      label: "Delete issue",
      onClick: () => setDeleting(true),
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 120,
        columnNumber: 9
      }
    }, trashIcon)), /*#__PURE__*/store.React.createElement("div", {
      className: "issue-scroll",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 125,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("div", {
      className: "issue-main",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 126,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(Title, {
      id: id,
      title: issue.title,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 127,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement(Description, {
      id: id,
      description: issue.description,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 128,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement(SubIssues, {
      issue: issue,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 129,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement(Relations, {
      issue: issue,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 130,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement(Timeline, {
      id: id,
      team: team,
      creator: issue.creator,
      createdAt: issue.createdAt,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 131,
        columnNumber: 11
      }
    })), /*#__PURE__*/store.React.createElement("aside", {
      className: "issue-properties",
      "aria-label": "Properties",
      ref: properties,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 134,
        columnNumber: 9
      }
    }, property("Status", /*#__PURE__*/store.React.createElement(StatusPicker, {
      ids: ids,
      value: issue.status,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 135,
        columnNumber: 31
      }
    })), property("Priority", /*#__PURE__*/store.React.createElement(PriorityPicker, {
      ids: ids,
      value: issue.priority,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 136,
        columnNumber: 33
      }
    })), property("Assignee", /*#__PURE__*/store.React.createElement(AssigneePicker, {
      ids: ids,
      value: issue.assignee,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 137,
        columnNumber: 33
      }
    })), property("Labels", /*#__PURE__*/store.React.createElement(LabelsPicker, {
      ids: ids,
      value: issue.labels,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 138,
        columnNumber: 31
      }
    })), property("Project", /*#__PURE__*/store.React.createElement(ProjectPicker, {
      ids: ids,
      value: issue.project,
      team: team,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 139,
        columnNumber: 32
      }
    })), property("Cycle", /*#__PURE__*/store.React.createElement(CyclePicker, {
      ids: ids,
      value: issue.cycle,
      team: team,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 140,
        columnNumber: 30
      }
    })), property("Estimate", /*#__PURE__*/store.React.createElement(PointsPicker, {
      ids: ids,
      value: issue.points,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 141,
        columnNumber: 33
      }
    })), property("Due date", /*#__PURE__*/store.React.createElement(DueDatePicker, {
      ids: ids,
      value: issue.dueDate,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 142,
        columnNumber: 33
      }
    })), /*#__PURE__*/store.React.createElement("p", {
      className: "issue-dates",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 143,
        columnNumber: 11
      }
    }, "Created ", formatDate(issue.createdAt), /*#__PURE__*/store.React.createElement("br", {
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 145,
        columnNumber: 13
      }
    }), "Updated ", timeAgo(issue.updatedAt), issue.completedAt !== null && /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement("br", {
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 149,
        columnNumber: 17
      }
    }), "Completed ", formatDate(issue.completedAt))))), deleting && /*#__PURE__*/store.React.createElement(Dialog, {
      title: `Delete ${key}?`,
      onClose: () => setDeleting(false),
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 158,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("p", {
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 159,
        columnNumber: 11
      }
    }, "\u201C", issue.title, "\u201D and its comments will no longer be shown."), /*#__PURE__*/store.React.createElement("div", {
      className: "issue-dialog-actions",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 160,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(Button, {
      type: "button",
      onClick: () => setDeleting(false),
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 161,
        columnNumber: 13
      }
    }, "Cancel"), /*#__PURE__*/store.React.createElement(Button, {
      type: "button",
      variant: "danger",
      onClick: () => {
        setDeleting(false);
        dispatch(store.issuesDeleted({
          ids
        }));
        toast(`Deleted ${key}`, undoAction);
        goBack(team);
      },
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 164,
        columnNumber: 13
      }
    }, "Delete issue"))));
  }
  function Title({
    id,
    title
  }) {
    const area = store.reactExports.useRef(null);
    const {
      text,
      set,
      flush
    } = useOwnedText(title, next => {
      if (next.trim()) change([id], {
        title: next.trim()
      });
    });
    useAutosize(area, text);
    return /*#__PURE__*/store.React.createElement("h1", {
      className: "issue-title",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 190,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("textarea", {
      ref: area,
      rows: 1,
      "aria-label": "Title",
      value: text,
      onChange: e => set(e.target.value.replace(/\n/g, " ")),
      onBlur: () => {
        const clean = text.trim() || title;
        if (clean !== text) set(clean);
        flush();
      },
      onKeyDown: e => {
        if (e.key !== "Enter" && e.key !== "Escape") return;
        e.preventDefault();
        e.stopPropagation();
        e.currentTarget.blur();
      },
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 191,
        columnNumber: 7
      }
    }));
  }
  function Description({
    id,
    description
  }) {
    const [editing, setEditing] = store.reactExports.useState(false);
    const area = store.reactExports.useRef(null);
    const editButton = store.reactExports.useRef(null);
    const {
      text,
      set,
      flush
    } = useOwnedText(description, next => change([id], {
      description: next
    }));
    useAutosize(area, editing ? text : "");
    store.reactExports.useEffect(() => {
      const input = area.current;
      if (!editing || !input) return;
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }, [editing]);
    return /*#__PURE__*/store.React.createElement("section", {
      className: "issue-description",
      "aria-labelledby": "issue-description",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 229,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("h2", {
      id: "issue-description",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 230,
        columnNumber: 7
      }
    }, "Description", /*#__PURE__*/store.React.createElement("button", {
      ref: editButton,
      type: "button",
      className: "issue-quiet",
      onClick: () => setEditing(!editing)
      // The press would blur the text first, and the click would then open it again.
      ,
      onMouseDown: e => editing && e.preventDefault(),
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 232,
        columnNumber: 9
      }
    }, editIcon, editing ? "Done" : "Edit", /*#__PURE__*/store.React.createElement("span", {
      className: "issue-hidden",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 242,
        columnNumber: 11
      }
    }, " description"))), editing ? /*#__PURE__*/store.React.createElement("textarea", {
      ref: area,
      rows: 4,
      "aria-label": "Description",
      placeholder: "Add a description. **Bold**, `code`, lists, and links work.",
      value: text,
      onChange: e => set(e.target.value),
      onBlur: e => {
        flush();
        // Still the active element when only the window lost focus.
        if (document.activeElement !== e.target) setEditing(false);
      },
      onKeyDown: e => {
        if (e.key !== "Escape") return;
        e.stopPropagation();
        editButton.current?.focus();
      },
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 246,
        columnNumber: 9
      }
    }) : /*#__PURE__*/store.React.createElement("div", {
      className: "issue-description-text",
      onClick: e => {
        const link = e.target.closest("a");
        if (!link && getSelection()?.isCollapsed !== false) setEditing(true);
      },
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 265,
        columnNumber: 9
      }
    }, text.trim() ? /*#__PURE__*/store.React.createElement(Markdown, {
      text: text,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 272,
        columnNumber: 26
      }
    }) : /*#__PURE__*/store.React.createElement("p", {
      className: "issue-empty",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 272,
        columnNumber: 53
      }
    }, "Add a description")));
  }
  function SubIssues({
    issue
  }) {
    const [adding, setAdding] = store.reactExports.useState(false);
    const [title, setTitle] = store.reactExports.useState("");
    const toggle = store.reactExports.useRef(null);
    const close = () => {
      toggle.current?.focus();
      setAdding(false);
    };
    const children = issue.children.filter(child => child.status <= store.DONE);
    const progress = {
      done: children.filter(child => child.status === store.DONE).length,
      started: children.filter(child => child.status < 2).length,
      total: children.length
    };
    const add = () => {
      if (!title.trim()) return;
      dispatch(store.issueCreated({
        issue: {
          id: newId(),
          title: title.trim(),
          team: issue.team,
          parent: issue.id,
          project: issue.project,
          status: 2
        },
        at: store.now(),
        actor: store.ME
      }));
      setTitle("");
    };
    return /*#__PURE__*/store.React.createElement("section", {
      "aria-labelledby": "issue-children",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 312,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("h2", {
      id: "issue-children",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 313,
        columnNumber: 7
      }
    }, "Sub-issues", progress.total > 0 && /*#__PURE__*/store.React.createElement("span", {
      className: "issue-progress",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 316,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(ProgressBar, {
      progress: progress,
      label: "Sub-issues done",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 317,
        columnNumber: 13
      }
    }), " ", progress.done, " of", " ", progress.total), /*#__PURE__*/store.React.createElement("button", {
      ref: toggle,
      type: "button",
      className: "issue-quiet",
      "aria-expanded": adding,
      onClick: () => setAdding(!adding),
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 321,
        columnNumber: 9
      }
    }, plusIcon, " Add", /*#__PURE__*/store.React.createElement("span", {
      className: "issue-hidden",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 328,
        columnNumber: 25
      }
    }, " sub-issue"))), /*#__PURE__*/store.React.createElement("ul", {
      className: "issue-refs",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 331,
        columnNumber: 7
      }
    }, issue.children.map(child => /*#__PURE__*/store.React.createElement("li", {
      key: child.id,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 333,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(StatusPicker, {
      ids: [child.id],
      value: child.status,
      compact: true,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 334,
        columnNumber: 13
      }
    }), /*#__PURE__*/store.React.createElement(IssueLink, {
      issue: child,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 335,
        columnNumber: 13
      }
    })))), adding && /*#__PURE__*/store.React.createElement("form", {
      className: "issue-add",
      onSubmit: e => {
        e.preventDefault();
        add();
      },
      onKeyDown: e => {
        if (e.key !== "Escape") return;
        e.stopPropagation();
        close();
      },
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 340,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("input", {
      autoFocus: true,
      "aria-label": "Sub-issue title",
      placeholder: "Sub-issue title",
      value: title,
      onChange: e => setTitle(e.target.value),
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 352,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement(Button, {
      type: "submit",
      size: "small",
      variant: "primary",
      disabled: !title.trim(),
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 359,
        columnNumber: 11
      }
    }, "Add"), /*#__PURE__*/store.React.createElement(Button, {
      type: "button",
      size: "small",
      variant: "ghost",
      onClick: close,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 362,
        columnNumber: 11
      }
    }, "Close")));
  }
  function Relations({
    issue
  }) {
    const {
      id,
      key,
      blockedByRef,
      blocks
    } = issue;
    const related = [id, ...blocks.map(b => b.id), ...(blockedByRef ? [blockedByRef.id] : [])];
    const row = (other, onRemove) => /*#__PURE__*/store.React.createElement("li", {
      key: other.id,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 375,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement(StatusIcon, {
      status: other.status,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 376,
        columnNumber: 7
      }
    }), /*#__PURE__*/store.React.createElement(IssueLink, {
      issue: other,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 377,
        columnNumber: 7
      }
    }), /*#__PURE__*/store.React.createElement(IconButton, {
      label: `Remove relation to ${other.key}`,
      onClick: onRemove,
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 378,
        columnNumber: 7
      }
    }, closeIcon));
    const add = (label, onPick) => /*#__PURE__*/store.React.createElement(Popover, {
      trigger: trigger => /*#__PURE__*/store.React.createElement("button", Object.assign({
        type: "button",
        className: "issue-quiet"
      }, trigger, {
        __source: {
          fileName: _jsxFileName$k,
          lineNumber: 386,
          columnNumber: 9
        }
      }), plusIcon, " ", label),
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 384,
        columnNumber: 5
      }
    }, close => /*#__PURE__*/store.React.createElement(IssueSearch, {
      exclude: related,
      onPick: other => {
        close();
        onPick(other);
      },
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 392,
        columnNumber: 9
      }
    }));
    return /*#__PURE__*/store.React.createElement("section", {
      "aria-labelledby": "issue-relations",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 403,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("h2", {
      id: "issue-relations",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 404,
        columnNumber: 7
      }
    }, "Relations"), /*#__PURE__*/store.React.createElement("div", {
      className: "issue-relation",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 405,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("h3", {
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 406,
        columnNumber: 9
      }
    }, "Blocked by"), /*#__PURE__*/store.React.createElement("ul", {
      className: "issue-refs",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 407,
        columnNumber: 9
      }
    }, blockedByRef && row(blockedByRef, () => change([id], {
      blockedBy: null
    }))), add(blockedByRef ? "Replace blocker" : "Add blocker", other => change([id], {
      blockedBy: other.id
    }))), /*#__PURE__*/store.React.createElement("div", {
      className: "issue-relation",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 415,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("h3", {
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 416,
        columnNumber: 9
      }
    }, "Blocks"), /*#__PURE__*/store.React.createElement("ul", {
      className: "issue-refs",
      __source: {
        fileName: _jsxFileName$k,
        lineNumber: 417,
        columnNumber: 9
      }
    }, blocks.map(other => row(other, () => change([other.id], {
      blockedBy: null
    })))), add("Add blocked issue", other => {
      change([other.id], {
        blockedBy: id
      });
      toast(`${other.key} is now blocked by ${key}`, undoAction);
    })));
  }

  const style$6 = document.createElement("style");
  style$6.textContent = ".list-view {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  color: var(--text);\n  background: var(--panel);\n  container: list-view / inline-size;\n}\n.list-header,\n.list-toolbar,\n.list-filters {\n  display: flex;\n  flex: none;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 16px;\n}\n.list-header {\n  min-height: 44px;\n  flex-wrap: wrap;\n  border-bottom: 1px solid var(--border);\n}\n.list-header h1 {\n  margin: 0;\n  overflow: hidden;\n  font-size: 14px;\n  font-weight: 600;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.list-header .list-muted {\n  white-space: nowrap;\n}\n.list-new {\n  margin-left: auto;\n}\n.list-toolbar,\n.list-filters {\n  flex-wrap: wrap;\n  border-bottom: 1px solid var(--border);\n}\n.list-space {\n  flex: 1;\n}\n.list-muted {\n  color: var(--muted);\n}\n.list-late {\n  color: var(--danger);\n}\n.list-hidden {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap;\n}\n.list-query {\n  width: 200px;\n  height: 26px;\n  padding: 0 8px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  color: inherit;\n  background: var(--bg);\n  font: inherit;\n}\n.list-layouts {\n  display: flex;\n}\n.list-chip {\n  display: inline-flex;\n  align-items: center;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n}\n.list-chip-edit {\n  max-width: 320px;\n  padding: 3px 8px;\n  overflow: hidden;\n  border: 0;\n  border-radius: var(--radius);\n  color: inherit;\n  background: none;\n  font: inherit;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\nbutton.list-chip-edit:hover {\n  background: var(--hover);\n}\n.list-query:focus-visible,\n.list-chip-edit:focus-visible,\n.list-group-toggle:focus-visible,\n.list-more:focus-visible,\n.list-title a:focus-visible,\n.list-card-title:focus-visible,\n.list-check input:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: -1px;\n}\n\n/* List */\n\n.list-scroller {\n  flex: 1;\n  min-height: 0;\n  overflow: auto;\n  overflow-anchor: none;\n  outline: none;\n}\n/* On the view, because the rows would cover it on the scroller. */\n.list-view:has(> .list-scroller:focus-visible:not([aria-activedescendant]))::after {\n  position: absolute;\n  z-index: 2;\n  inset: 0;\n  box-shadow: inset 0 0 0 2px var(--accent);\n  content: \"\";\n  pointer-events: none;\n}\n.list-rows {\n  position: relative;\n  /* Skeleton rows: a short bar for the key, and a long one for the title. */\n  background: linear-gradient(var(--panel) 11px, transparent 11px 21px, var(--panel) 21px) 0 0 / 100% 32px,\n    linear-gradient(\n      90deg,\n      transparent 72px,\n      var(--hover) 72px 124px,\n      transparent 124px 160px,\n      var(--hover) 160px 420px,\n      transparent 420px\n    );\n}\n.list-row,\n.list-group {\n  position: absolute;\n  right: 0;\n  left: 0;\n  display: flex;\n  box-sizing: border-box;\n  height: 32px;\n  align-items: center;\n  scroll-margin: 32px 0 64px;\n}\n.list-row {\n  gap: 8px;\n  padding: 0 16px 0 8px;\n  background: var(--panel);\n  cursor: default;\n  user-select: none;\n}\n.list-row:hover {\n  background: var(--hover);\n}\n.list-row[aria-selected=\"true\"] {\n  background: var(--selected);\n}\n.list-row[data-active=\"true\"],\n.list-group[data-active=\"true\"] {\n  box-shadow: inset 2px 0 0 var(--accent);\n}\n.list-scroller:focus-visible [data-active=\"true\"] {\n  box-shadow: inset 0 0 0 2px var(--accent);\n}\n.list-check {\n  display: flex;\n  width: 24px;\n  height: 100%;\n  flex: none;\n  align-items: center;\n  justify-content: center;\n}\n.list-check input {\n  margin: 0;\n  opacity: 0;\n  accent-color: var(--accent);\n}\n.list-row:hover .list-check input,\n.list-row[data-active=\"true\"] .list-check input,\n.list-check input:checked,\n.list-check input:focus-visible {\n  opacity: 1;\n}\n@media (hover: none) {\n  .list-check input {\n    opacity: 1;\n  }\n}\n.list-key {\n  flex: none;\n  color: var(--muted);\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.list-row .list-key {\n  width: 78px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.list-title {\n  display: flex;\n  min-width: 80px;\n  flex: 1;\n  align-items: center;\n  gap: 8px;\n}\n.list-title a {\n  overflow: hidden;\n  border-radius: 3px;\n  color: inherit;\n  text-decoration: none;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.list-mark {\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  gap: 3px;\n  font-size: 12px;\n}\n.list-mark:not(.list-late) {\n  color: var(--muted);\n}\n.list-labels {\n  max-width: 260px;\n  overflow: hidden;\n}\n/* Labels that do not fit wrap onto a line that is cut off, so none is cut in half. */\n.list-labels button {\n  max-width: 100%;\n  height: 24px;\n  flex-wrap: wrap;\n  align-content: flex-start;\n  justify-content: flex-end;\n  overflow: hidden;\n}\n.list-tag {\n  display: inline-flex;\n  height: 24px;\n  align-items: center;\n  color: var(--muted);\n}\n.list-row:not(:hover, :focus-within, [data-active=\"true\"]) .list-tag:not(.list-tag-narrow) {\n  opacity: 0;\n}\n.list-tag-narrow {\n  display: none;\n}\n.list-project {\n  width: 130px;\n  flex: none;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.list-due,\n.list-updated {\n  width: 78px;\n  flex: none;\n  font-size: 12px;\n  text-align: right;\n  white-space: nowrap;\n}\n@container list-view (min-width: 800px) {\n  .list-title {\n    min-width: 210px;\n  }\n}\n@container list-view (max-width: 900px) {\n  .list-project,\n  .list-due {\n    display: none;\n  }\n}\n@container list-view (max-width: 640px) {\n  .list-updated,\n  .list-labels .ui-label {\n    display: none;\n  }\n  .list-tag-narrow {\n    display: inline-flex;\n  }\n}\n/* On a phone the title needs the room more than the identifier. */\n@container list-view (max-width: 420px) {\n  .list-row .list-key {\n    display: none;\n  }\n}\n\n.list-group {\n  justify-content: space-between;\n  padding: 0 16px 0 8px;\n  border-bottom: 1px solid var(--border);\n  background: var(--bg);\n}\n.list-sticky {\n  position: sticky;\n  z-index: 1;\n  top: 0;\n  margin-bottom: -32px;\n}\n.list-group-toggle {\n  display: inline-flex;\n  height: 26px;\n  align-items: center;\n  gap: 8px;\n  padding: 0 8px 0 4px;\n  border: 0;\n  border-radius: var(--radius);\n  color: inherit;\n  background: none;\n  font: inherit;\n  font-weight: 600;\n}\n.list-group-toggle:hover {\n  background: var(--hover);\n}\n.list-group-toggle .list-muted {\n  font-weight: 400;\n}\n.list-caret {\n  display: inline-flex;\n  color: var(--muted);\n}\n.list-group-toggle[aria-expanded=\"true\"] .list-caret {\n  transform: rotate(90deg);\n}\n.list-group-icon {\n  display: inline-flex;\n}\n\n/* Board */\n\n.list-board {\n  flex: 1;\n  min-height: 0;\n  overflow: auto hidden;\n}\n.list-columns {\n  position: relative;\n  height: 100%;\n}\n.list-column {\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  display: flex;\n  width: 300px;\n  box-sizing: border-box;\n  flex-direction: column;\n  padding: 0 6px;\n}\n.list-column-header {\n  display: flex;\n  height: 40px;\n  flex: none;\n  align-items: center;\n  gap: 8px;\n  padding: 0 6px;\n}\n.list-column-header h2 {\n  margin: 0;\n  overflow: hidden;\n  font-size: 13px;\n  font-weight: 600;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.list-cards {\n  display: flex;\n  min-height: 0;\n  flex: 1;\n  flex-direction: column;\n  gap: 6px;\n  margin: 0;\n  padding: 2px 2px 64px;\n  overflow: hidden auto;\n  list-style: none;\n}\n.list-card {\n  display: flex;\n  flex: none;\n  flex-direction: column;\n  gap: 6px;\n  padding: 8px 10px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background: var(--raised);\n}\n.list-card[draggable=\"true\"] {\n  cursor: grab;\n}\n.list-card:hover {\n  border-color: var(--muted);\n}\n.list-card[data-active=\"true\"] {\n  border-color: var(--accent);\n}\n.list-card-selected {\n  background: var(--selected);\n}\n.list-card-empty {\n  height: 92px;\n  box-sizing: border-box;\n  background: var(--hover);\n}\n.list-card-top,\n.list-card-fields {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.list-card-top input {\n  margin: 0;\n  accent-color: var(--accent);\n}\n.list-card-fields {\n  flex-wrap: wrap;\n  font-size: 12px;\n}\n.list-card-fields > span,\n.list-card-fields .issue-picker {\n  max-width: 100%;\n  flex-wrap: wrap;\n}\n.list-card-title {\n  border-radius: 3px;\n  color: inherit;\n  line-height: 1.4;\n  overflow-wrap: anywhere;\n  text-decoration: none;\n}\n.list-card-project {\n  max-width: 120px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.list-more {\n  width: 100%;\n  height: 32px;\n  border: 0;\n  border-radius: var(--radius);\n  color: var(--muted);\n  background: none;\n  font: inherit;\n}\n.list-more:hover {\n  color: var(--text);\n  background: var(--hover);\n}\n/* Cards have a fixed order, so the whole column is the target and not a place in it. */\n.list-drop {\n  position: absolute;\n  z-index: 1;\n  inset: 40px 6px 6px;\n  padding-top: 12px;\n  border: 2px dashed var(--accent);\n  border-radius: var(--radius);\n  color: var(--accent);\n  background: color-mix(in srgb, var(--selected) 80%, transparent);\n  font-weight: 600;\n  pointer-events: none;\n  text-align: center;\n}\n\n/* Selection */\n\n.list-bulk {\n  position: absolute;\n  z-index: 2;\n  bottom: 16px;\n  left: 50%;\n  display: flex;\n  width: max-content;\n  max-width: calc(100% - 32px);\n  box-sizing: border-box;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px;\n  padding: 6px 8px;\n  border-radius: 10px;\n  background: var(--raised);\n  box-shadow: var(--shadow);\n  transform: translateX(-50%);\n}\n.app:has(.list-bulk) .ui-toasts {\n  bottom: 72px;\n}\n.list-bulk-count {\n  padding: 0 8px;\n  font-weight: 600;\n  white-space: nowrap;\n}\n.list-dialog-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n";
  document.head.append(style$6);

  var _jsxFileName$j = "demo/workspace/list/GroupIcon.tsx";

  /** The name of the group is always next to it. */
  function GroupIcon({
    groupBy,
    group
  }) {
    const {
      people,
      projects,
      labels
    } = useDirectory();
    const id = Number(group);
    const color = groupBy === "project" ? projects[id]?.color : labels[id]?.color;
    return /*#__PURE__*/store.React.createElement("span", {
      className: "list-group-icon",
      "aria-hidden": "true",
      __source: {
        fileName: _jsxFileName$j,
        lineNumber: 12,
        columnNumber: 5
      }
    }, groupBy === "status" && /*#__PURE__*/store.React.createElement(StatusIcon, {
      status: id,
      __source: {
        fileName: _jsxFileName$j,
        lineNumber: 13,
        columnNumber: 32
      }
    }), groupBy === "priority" && /*#__PURE__*/store.React.createElement(PriorityIcon, {
      priority: id,
      __source: {
        fileName: _jsxFileName$j,
        lineNumber: 14,
        columnNumber: 34
      }
    }), groupBy === "assignee" && /*#__PURE__*/store.React.createElement(Avatar, {
      person: people[id] ?? null,
      size: 18,
      __source: {
        fileName: _jsxFileName$j,
        lineNumber: 15,
        columnNumber: 34
      }
    }), (groupBy === "project" || groupBy === "label") && /*#__PURE__*/store.React.createElement(Dot, {
      color: color ?? "var(--border)",
      __source: {
        fileName: _jsxFileName$j,
        lineNumber: 16,
        columnNumber: 58
      }
    }));
  }

  var _jsxFileName$i = "demo/workspace/list/icons.tsx";
  const icon = paths => () => /*#__PURE__*/store.React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    __source: {
      fileName: _jsxFileName$i,
      lineNumber: 5,
      columnNumber: 5
    }
  }, paths);
  const CloseIcon = icon( /*#__PURE__*/store.React.createElement("path", {
    d: "M4 4l8 8M12 4l-8 8",
    __source: {
      fileName: _jsxFileName$i,
      lineNumber: 20,
      columnNumber: 31
    }
  }));
  const PlusIcon = icon( /*#__PURE__*/store.React.createElement("path", {
    d: "M8 3v10M3 8h10",
    __source: {
      fileName: _jsxFileName$i,
      lineNumber: 21,
      columnNumber: 30
    }
  }));
  const FilterIcon = icon( /*#__PURE__*/store.React.createElement("path", {
    d: "M2 4h12M4.5 8h7M7 12h2",
    __source: {
      fileName: _jsxFileName$i,
      lineNumber: 22,
      columnNumber: 32
    }
  }));
  const ListIcon = icon( /*#__PURE__*/store.React.createElement("path", {
    d: "M2 4h12M2 8h12M2 12h12",
    __source: {
      fileName: _jsxFileName$i,
      lineNumber: 23,
      columnNumber: 30
    }
  }));
  const BoardIcon = icon( /*#__PURE__*/store.React.createElement("path", {
    d: "M2.5 3h3v10h-3zM10.5 3h3v6h-3zM6.5 3h3v8h-3z",
    __source: {
      fileName: _jsxFileName$i,
      lineNumber: 24,
      columnNumber: 31
    }
  }));
  const CaretIcon = icon( /*#__PURE__*/store.React.createElement("path", {
    d: "M6 4l4 4-4 4",
    __source: {
      fileName: _jsxFileName$i,
      lineNumber: 25,
      columnNumber: 31
    }
  }));
  const BlockedIcon = icon( /*#__PURE__*/store.React.createElement("path", {
    d: "M8 2a6 6 0 100 12A6 6 0 008 2zM4 4l8 8",
    __source: {
      fileName: _jsxFileName$i,
      lineNumber: 26,
      columnNumber: 33
    }
  }));
  const TrashIcon = icon( /*#__PURE__*/store.React.createElement("path", {
    d: "M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.5 9h6l.5-9",
    __source: {
      fileName: _jsxFileName$i,
      lineNumber: 27,
      columnNumber: 31
    }
  }));
  const TagIcon = icon( /*#__PURE__*/store.React.createElement("path", {
    d: "M2.5 7.5v-5h5l6 6-5 5zM5.2 5.2h.01",
    __source: {
      fileName: _jsxFileName$i,
      lineNumber: 28,
      columnNumber: 29
    }
  }));
  const SubIssueIcon = icon( /*#__PURE__*/store.React.createElement("path", {
    d: "M4 2.5v7.5h5M9 7.5h4.5v5H9z",
    __source: {
      fileName: _jsxFileName$i,
      lineNumber: 29,
      columnNumber: 34
    }
  }));

  const ROW$1 = 32;
  const STEP = 20;
  /** The most issues that can be selected at once, as many as `issueIds` returns. */
  const MAX_SELECTED = 1_000;
  const GROUPS = {
    status: "Status",
    priority: "Priority",
    assignee: "Assignee",
    project: "Project",
    cycle: "Cycle",
    label: "Label",
    none: "No grouping"
  };

  /** Identifies what a view shows. Collapsing a group or changing the layout is not a new view. */
  const viewKey = ({
    scope,
    query,
    filters,
    groupBy,
    orderBy
  }) => JSON.stringify([scope, query, filters, groupBy, orderBy]);

  /** The first row to request. Rounded, so that scrolling requests a window every 20 rows. */
  const windowStart = scrollTop => Math.max(0, (Math.floor(scrollTop / ROW$1 / STEP) - 1) * STEP);

  /** Enough rows to fill the viewport until the next step, and at least 80. */
  const windowSize = height => Math.max(80, Math.ceil((height / ROW$1 + 1) / STEP + 2) * STEP);

  /** What an issue needs to be in this group. */
  function groupChanges(groupBy, key) {
    const id = key === "none" ? null : Number(key);
    switch (groupBy) {
      case "status":
      case "priority":
        return {
          [groupBy]: id ?? 0
        };
      case "assignee":
      case "project":
      case "cycle":
        return {
          [groupBy]: id
        };
      case "label":
        return {
          labels: id === null ? [] : [id]
        };
      case "none":
        return {};
    }
  }
  const only = values => values?.length === 1 ? values[0] : undefined;

  /** Defaults that make a new issue show up in this view, and in this group of it. */
  function createDefaults({
    scope,
    filters,
    groupBy
  }, projects, group) {
    const defaults = {};
    const status = only(filters.status);
    const priority = only(filters.priority);
    const assignee = only(filters.assignee);
    const project = only(filters.project);
    const label = only(filters.label);
    if (status !== undefined) defaults.status = status;
    if (priority !== undefined) defaults.priority = priority;
    if (assignee !== undefined) defaults.assignee = assignee;
    if (project !== undefined) defaults.project = project;
    if (label !== undefined) defaults.labels = [label];
    if (group !== undefined) Object.assign(defaults, groupChanges(groupBy, group));
    if (scope.type === "team") defaults.team = scope.id;
    if (scope.type === "assigned") defaults.assignee = scope.id;
    if (scope.type === "project") defaults.project = scope.id;
    if (scope.type === "cycle") defaults.cycle = scope.id;
    const team = defaults.project != null ? projects[defaults.project]?.team : undefined;
    if (team !== undefined) defaults.team ??= team;
    return defaults;
  }

  /** Adds or removes one value. A filter without values is removed. */
  function toggleFilter(filters, field, value) {
    const {
      [field]: current = [],
      ...rest
    } = filters;
    const values = current;
    const next = values.includes(value) ? values.filter(v => v !== value) : [...values, value];
    return next.length ? {
      ...filters,
      [field]: next
    } : rest;
  }

  var _jsxFileName$h = "demo/workspace/list/List.tsx";
  /** Where each view was left, for coming back from an issue. */
  const left = new Map();
  const keyOf = item => item.kind === "issue" ? `issue-${item.id}` : `group-${item.group.key}`;
  const domId = key => `list-${key}`;
  const issueIn = key => key.startsWith("issue-") ? Number(key.slice(6)) : null;
  const openIssue = id => navigate({
    page: "issue",
    id
  });
  const dueClass = (at, status) => at < store.NOW && status < store.DONE ? "list-late" : "list-muted";
  const Row$1 = store.reactExports.memo(function Row(props) {
    const {
      id,
      index,
      active,
      selected,
      directory,
      focus,
      toggle
    } = props;
    const issue = useSelect("issueRow", id);
    const key = `issue-${id}`;
    const ids = store.reactExports.useMemo(() => [id], [id]);
    if (!issue) return null;
    const project = issue.project === null ? undefined : directory.projects[issue.project];
    return /*#__PURE__*/store.React.createElement("div", {
      role: "row",
      id: domId(key),
      "aria-rowindex": index + 1,
      "aria-selected": selected,
      "data-active": active,
      className: "list-row",
      style: {
        top: index * ROW$1
      },
      onFocus: () => focus({
        index,
        key
      }),
      onClick: event => {
        if (event.target.closest("a, button, input, label")) return;
        focus({
          index,
          key
        });
        openIssue(id);
      },
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 57,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("label", {
      role: "gridcell",
      className: "list-check",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 72,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("input", {
      type: "checkbox",
      "aria-label": `Select ${issue.key}`,
      checked: selected
      // Change events do not say whether shift is down.
      ,
      onChange: event => toggle(id, index, event.nativeEvent.shiftKey),
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 73,
        columnNumber: 9
      }
    })), /*#__PURE__*/store.React.createElement("span", {
      role: "gridcell",
      "data-picker": "priority",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 81,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(PriorityPicker, {
      compact: true,
      ids: ids,
      value: issue.priority,
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 82,
        columnNumber: 9
      }
    })), /*#__PURE__*/store.React.createElement("span", {
      role: "gridcell",
      className: "list-key",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 84,
        columnNumber: 7
      }
    }, issue.key), /*#__PURE__*/store.React.createElement("span", {
      role: "gridcell",
      "data-picker": "status",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 87,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(StatusPicker, {
      compact: true,
      ids: ids,
      value: issue.status,
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 88,
        columnNumber: 9
      }
    })), /*#__PURE__*/store.React.createElement("span", {
      role: "gridcell",
      className: "list-title",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 90,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("a", {
      href: href({
        page: "issue",
        id
      }),
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 91,
        columnNumber: 9
      }
    }, issue.title), issue.subIssues && /*#__PURE__*/store.React.createElement("span", {
      className: "list-mark",
      title: "Sub-issues done",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 93,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(SubIssueIcon, {
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 94,
        columnNumber: 13
      }
    }), issue.subIssues.done, "/", issue.subIssues.total, /*#__PURE__*/store.React.createElement("span", {
      className: "list-hidden",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 96,
        columnNumber: 13
      }
    }, " sub-issues done")), issue.blocked && /*#__PURE__*/store.React.createElement("span", {
      className: "list-mark list-late",
      title: "Blocked",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 100,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(BlockedIcon, {
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 101,
        columnNumber: 13
      }
    }), /*#__PURE__*/store.React.createElement("span", {
      className: "list-hidden",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 102,
        columnNumber: 13
      }
    }, "Blocked"))), /*#__PURE__*/store.React.createElement("span", {
      role: "gridcell",
      className: "list-labels",
      "data-picker": "labels",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 106,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(LabelsPicker, {
      ids: ids,
      value: issue.labels,
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 107,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      className: "list-hidden",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 108,
        columnNumber: 11
      }
    }, "Labels: "), /*#__PURE__*/store.React.createElement("span", {
      className: issue.labels.length ? "list-tag list-tag-narrow" : "list-tag",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 109,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(TagIcon, {
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 110,
        columnNumber: 13
      }
    })), issue.labels.map(label => directory.labels[label] && /*#__PURE__*/store.React.createElement(LabelChip, {
      key: label,
      label: directory.labels[label],
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 114,
        columnNumber: 42
      }
    })))), /*#__PURE__*/store.React.createElement("span", {
      role: "gridcell",
      className: "list-project list-muted",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 118,
        columnNumber: 7
      }
    }, project?.name), /*#__PURE__*/store.React.createElement("span", {
      role: "gridcell",
      className: "list-due",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 121,
        columnNumber: 7
      }
    }, issue.dueDate !== null && /*#__PURE__*/store.React.createElement("span", {
      className: dueClass(issue.dueDate, issue.status),
      title: "Due date",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 123,
        columnNumber: 11
      }
    }, formatDate(issue.dueDate))), /*#__PURE__*/store.React.createElement("span", {
      role: "gridcell",
      "data-picker": "assignee",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 128,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(AssigneePicker, {
      compact: true,
      ids: ids,
      value: issue.assignee,
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 129,
        columnNumber: 9
      }
    })), /*#__PURE__*/store.React.createElement("span", {
      role: "gridcell",
      className: "list-updated list-muted",
      title: "Last updated",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 131,
        columnNumber: 7
      }
    }, timeAgo(issue.updatedAt)));
  });
  function GroupContent({
    group,
    groupBy,
    collapsed,
    onToggle,
    onCreate,
    tabIndex
  }) {
    return /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement("span", {
      role: "gridcell",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 151,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("button", {
      type: "button",
      className: "list-group-toggle",
      "aria-expanded": !collapsed,
      tabIndex: tabIndex,
      onClick: onToggle,
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 152,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      className: "list-caret",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 159,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(CaretIcon, {
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 160,
        columnNumber: 13
      }
    })), /*#__PURE__*/store.React.createElement(GroupIcon, {
      groupBy: groupBy,
      group: group.key,
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 162,
        columnNumber: 11
      }
    }), group.name, " ", /*#__PURE__*/store.React.createElement("span", {
      className: "list-muted",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 163,
        columnNumber: 24
      }
    }, group.count.toLocaleString()))), /*#__PURE__*/store.React.createElement("span", {
      role: "gridcell",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 166,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(IconButton, {
      label: `New issue in ${group.name}`,
      tabIndex: tabIndex,
      onClick: onCreate,
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 167,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(PlusIcon, {
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 168,
        columnNumber: 11
      }
    }))));
  }
  /** The group of the top row. Has its own state, so that scrolling does not render the list. */
  function StickyHeader(props) {
    const {
      headers,
      scroller,
      children
    } = props;
    const [index, setIndex] = store.reactExports.useState(-1);
    // Not a layout effect, which would run before the parent's ref is set.
    store.reactExports.useEffect(() => {
      const element = scroller.current;
      const update = () => {
        const next = headers.findIndex(({
          at
        }) => at * ROW$1 > element.scrollTop);
        setIndex((next < 0 ? headers.length : next) - 1);
      };
      update();
      element.addEventListener("scroll", update, {
        passive: true
      });
      return () => element.removeEventListener("scroll", update);
    }, [headers]);
    const header = headers[index];
    return header ? /*#__PURE__*/store.React.createElement("div", {
      className: "list-group list-sticky",
      "aria-hidden": "true",
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 201,
        columnNumber: 5
      }
    }, children(header)) : null;
  }

  /** Mounted to ask once for rows outside the window. */
  function Range(props) {
    const list = useSelect("issueList", props.view, props.first, props.count);
    store.reactExports.useEffect(() => {
      if (list) props.onLoaded(list.items);
    }, [list]);
    return null;
  }
  const withIssues = (base, items) => new Set([...base, ...items.flatMap(item => item.kind === "issue" ? [item.id] : [])]);
  function List({
    view,
    groups,
    selected,
    onSelect,
    onCreate,
    onChange
  }) {
    const key = viewKey(view);
    const scroller = store.reactExports.useRef(null);
    const directory = useDirectory();
    const ready = useSelect("status")?.phase === "ready";
    const [restored] = store.reactExports.useState(() => left.get(key));
    const [active, setActive] = store.reactExports.useState(restored?.active ?? null);
    const [start, setStart] = store.reactExports.useState(() => windowStart(restored?.top ?? 0));
    const [count, setCount] = store.reactExports.useState(() => windowSize(window.innerHeight));
    const list = useSelect("issueList", view, start, count);
    const items = list?.items ?? [];
    const itemAt = index => list ? items[index - list.first] : undefined;
    store.reactExports.useLayoutEffect(() => {
      const element = scroller.current;
      const observer = new ResizeObserver(() => setCount(windowSize(element.clientHeight)));
      observer.observe(element);
      if (document.activeElement === document.body) element.focus({
        preventScroll: true
      });
      return () => observer.disconnect();
    }, []);

    // The position can only be restored once the list is as tall as it was.
    const filled = !!list?.length;
    const waiting = store.reactExports.useRef(restored?.top);
    store.reactExports.useLayoutEffect(() => {
      if (!filled || !waiting.current) return;
      scroller.current.scrollTop = waiting.current;
      waiting.current = undefined;
    }, [filled]);
    const shownKey = store.reactExports.useRef(key);
    store.reactExports.useLayoutEffect(() => {
      if (shownKey.current === key) return;
      shownKey.current = key;
      waiting.current = undefined;
      scroller.current.scrollTop = 0;
      setStart(0);
      setActive(null);
    }, [key]);
    store.reactExports.useEffect(() => {
      left.set(key, {
        top: waiting.current ?? scroller.current.scrollTop,
        active
      });
    }, [key, active]);

    // Follows the focused issue when live updates move it, or stays in place if it is gone.
    store.reactExports.useLayoutEffect(() => {
      if (!active || !list) return;
      const found = active.key ? items.findIndex(item => keyOf(item) === active.key) : -1;
      const index = found < 0 ? Math.min(active.index, list.length - 1) : list.first + found;
      const item = itemAt(index);
      const next = item ? keyOf(item) : index === active.index ? active.key : "";
      if (index < 0) setActive(null);else if (index !== active.index || next !== active.key) setActive({
        index,
        key: next
      });
    }, [list, active]);

    // Selection

    /** Where a range starts, and what was selected without it. */
    const anchor = store.reactExports.useRef(null);
    store.reactExports.useEffect(() => {
      if (!selected.size) anchor.current = null;
    }, [selected]);
    const [range, setRange] = store.reactExports.useState(null);
    const selectTo = index => {
      const from = anchor.current ?? {
        index,
        key: "",
        base: selected
      };
      const found = from.key ? items.findIndex(item => keyOf(item) === from.key) : -1;
      const origin = found < 0 ? from.index : list.first + found;
      let first = Math.min(origin, index);
      let rows = Math.abs(origin - index) + 1;
      if (rows > MAX_SELECTED) {
        toast(`At most ${MAX_SELECTED.toLocaleString()} rows can be selected at once`);
        if (index < origin) first = origin - MAX_SELECTED + 1;
        rows = MAX_SELECTED;
      }
      if (itemAt(first) && itemAt(first + rows - 1)) {
        const at = first - list.first;
        setRange(null);
        onSelect(withIssues(from.base, items.slice(at, at + rows)));
      } else setRange({
        first,
        count: rows,
        base: from.base
      });
    };
    const toggle = (id, index, extend) => {
      if (extend && anchor.current) return selectTo(index);
      const next = new Set(selected);
      if (!next.delete(id)) next.add(id);
      anchor.current = {
        index,
        key: `issue-${id}`,
        base: next,
        moving: false
      };
      onSelect(next);
    };

    // The rows are memoized, so what they call has to stay the same.
    const latest = store.reactExports.useRef(toggle);
    latest.current = toggle;
    const actions = store.reactExports.useMemo(() => ({
      focus: setActive,
      toggle: (...args) => latest.current(...args)
    }), []);

    // Keyboard

    const move = (delta, extend = false) => {
      if (!list?.length) return;
      const element = scroller.current;
      const {
        scrollTop,
        clientHeight
      } = element;
      const index = active ? Math.max(0, Math.min(active.index + delta, list.length - 1)) : Math.min(Math.ceil(scrollTop / ROW$1), list.length - 1);
      if (extend) {
        if (!anchor.current?.moving) {
          const from = active ?? {
            index,
            key: ""
          };
          anchor.current = {
            ...from,
            base: selected,
            moving: true
          };
        }
        selectTo(index);
      } else if (anchor.current) anchor.current.moving = false;
      const item = itemAt(index);
      setActive({
        index,
        key: item ? keyOf(item) : ""
      });
      // The sticky header covers the first row, and the bulk bar the last two.
      const covered = selected.size || extend ? ROW$1 * 2 : 0;
      if (index * ROW$1 < scrollTop + ROW$1) element.scrollTop = (index - 1) * ROW$1;else if ((index + 1) * ROW$1 > scrollTop + clientHeight - covered) {
        element.scrollTop = (index + 1) * ROW$1 - clientHeight + covered;
      }
      element.focus({
        preventScroll: true
      });
    };
    const headers = store.reactExports.useMemo(() => {
      const result = [];
      if (view.groupBy === "none") return result;
      let at = 0;
      for (const group of groups ?? []) {
        if (!group.count) continue;
        result.push({
          at,
          group
        });
        at += 1 + (view.collapsed.includes(group.key) ? 0 : group.count);
      }
      return result;
    }, [groups, view.groupBy, view.collapsed]);
    const toggleGroup = group => {
      const {
        collapsed
      } = view;
      const top = headers.find(header => header.group.key === group)?.at;
      onChange({
        ...view,
        collapsed: collapsed.includes(group) ? collapsed.filter(other => other !== group) : [...collapsed, group]
      });
      // Its header was only on screen as the sticky one, so go where it really is.
      const element = scroller.current;
      if (top !== undefined && top * ROW$1 < element.scrollTop) element.scrollTop = top * ROW$1;
    };
    const activeIssue = active ? issueIn(active.key) : null;
    const group = "List";
    useShortcut("j", () => move(1), {
      description: "Next row",
      group
    });
    useShortcut("arrowdown", () => move(1), {
      description: "Next row",
      group
    });
    useShortcut("k", () => move(-1), {
      description: "Previous row",
      group
    });
    useShortcut("arrowup", () => move(-1), {
      description: "Previous row",
      group
    });
    useShortcut("shift+j", () => move(1, true), {
      description: "Extend selection down",
      group
    });
    useShortcut("shift+arrowdown", () => move(1, true), {
      description: "Extend selection down",
      group
    });
    useShortcut("shift+k", () => move(-1, true), {
      description: "Extend selection up",
      group
    });
    useShortcut("shift+arrowup", () => move(-1, true), {
      description: "Extend selection up",
      group
    });
    useShortcut("x", () => toggle(activeIssue, active.index, false), {
      description: "Select issue",
      group,
      enabled: activeIssue !== null
    });
    useShortcut("shift+x", () => toggle(activeIssue, active.index, true), {
      description: "Select from the last selected issue",
      group,
      enabled: activeIssue !== null
    });
    useShortcut("enter", () => {
      if (activeIssue !== null) openIssue(activeIssue);else toggleGroup(active.key.slice("group-".length));
    }, {
      description: "Open issue, or collapse group",
      group,
      enabled: !!active?.key
    });
    const row = (id, index) => /*#__PURE__*/store.React.createElement(Row$1, Object.assign({
      key: id,
      id: id,
      index: index,
      active: activeIssue === id,
      selected: selected.has(id),
      directory: directory
    }, actions, {
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 415,
        columnNumber: 5
      }
    }));
    const groupProps = header => ({
      group: header,
      groupBy: view.groupBy,
      collapsed: view.collapsed.includes(header.key),
      onToggle: () => toggleGroup(header.key),
      onCreate: () => onCreate(header.key)
    });
    const rendered = active && items.some(item => keyOf(item) === active.key);
    if (ready && list?.total === 0) {
      return /*#__PURE__*/store.React.createElement("div", {
        ref: scroller,
        className: "list-scroller",
        tabIndex: -1,
        __source: {
          fileName: _jsxFileName$h,
          lineNumber: 436,
          columnNumber: 7
        }
      }, /*#__PURE__*/store.React.createElement(EmptyState, {
        title: "No issues here",
        __source: {
          fileName: _jsxFileName$h,
          lineNumber: 437,
          columnNumber: 9
        }
      }, /*#__PURE__*/store.React.createElement("p", {
        __source: {
          fileName: _jsxFileName$h,
          lineNumber: 438,
          columnNumber: 11
        }
      }, "Change the filters, or create an issue.")));
    }
    return /*#__PURE__*/store.React.createElement("div", {
      ref: scroller,
      className: "list-scroller",
      role: "grid",
      "aria-label": "Issues",
      "aria-rowcount": list?.length,
      "aria-multiselectable": "true",
      "aria-busy": !list || list.first !== start,
      "aria-activedescendant": active?.key ? domId(active.key) : undefined,
      tabIndex: 0,
      onScroll: event => {
        const top = event.currentTarget.scrollTop;
        setStart(windowStart(top));
        left.set(key, {
          top,
          active
        });
      },
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 444,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement(StickyHeader, {
      headers: headers,
      scroller: scroller,
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 460,
        columnNumber: 7
      }
    }, ({
      group: header
    }) => /*#__PURE__*/store.React.createElement(GroupContent, Object.assign({}, groupProps(header), {
      tabIndex: -1,
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 461,
        columnNumber: 33
      }
    }))), /*#__PURE__*/store.React.createElement("div", {
      role: "presentation",
      className: "list-rows",
      style: {
        height: list?.length ? list.length * ROW$1 : "100%"
      },
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 464,
        columnNumber: 7
      }
    }, items.map((item, i) => {
      const index = list.first + i;
      if (item.kind === "issue") return row(item.id, index);
      const position = {
        index,
        key: keyOf(item)
      };
      return /*#__PURE__*/store.React.createElement("div", {
        key: position.key,
        role: "row",
        id: domId(position.key),
        "aria-rowindex": index + 1,
        "data-active": active?.key === position.key,
        className: "list-group",
        style: {
          top: index * ROW$1
        },
        onFocus: () => setActive(position),
        __source: {
          fileName: _jsxFileName$h,
          lineNumber: 474,
          columnNumber: 13
        }
      }, /*#__PURE__*/store.React.createElement(GroupContent, Object.assign({}, groupProps(item.group), {
        __source: {
          fileName: _jsxFileName$h,
          lineNumber: 484,
          columnNumber: 15
        }
      })));
    }), active && activeIssue !== null && !rendered && row(activeIssue, active.index)), range && /*#__PURE__*/store.React.createElement(Range, {
      key: `${range.first} ${range.count}`,
      view: view,
      first: range.first,
      count: range.count,
      onLoaded: loaded => {
        setRange(null);
        onSelect(withIssues(range.base, loaded));
      },
      __source: {
        fileName: _jsxFileName$h,
        lineNumber: 492,
        columnNumber: 9
      }
    }));
  }

  var _jsxFileName$g = "demo/workspace/list/Board.tsx";

  /** With the gap, as in list.css. */
  const COLUMN = 300;
  const CARDS = 50;
  /** An issue has one of each of these, so moving it to another column has one meaning. */
  const MOVABLE = ["status", "priority", "assignee", "project"];
  const Card = store.reactExports.memo(function Card(props) {
    const {
      id,
      column,
      active,
      selected,
      movable,
      directory,
      focus,
      toggle,
      drag,
      dragEnd
    } = props;
    const issue = useSelect("issueRow", id);
    const ids = store.reactExports.useMemo(() => [id], [id]);
    if (!issue) return /*#__PURE__*/store.React.createElement("li", {
      className: "list-card list-card-empty",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 50,
        columnNumber: 22
      }
    });
    const project = issue.project === null ? undefined : directory.projects[issue.project];
    return /*#__PURE__*/store.React.createElement("li", {
      className: selected ? "list-card list-card-selected" : "list-card",
      "data-issue": id,
      "data-active": active,
      draggable: movable,
      onDragStart: event => {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", `${issue.key} ${issue.title}`);
        drag(id, column);
      },
      onDragEnd: dragEnd,
      onFocus: () => focus(id),
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 53,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("div", {
      className: "list-card-top",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 66,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("input", {
      type: "checkbox",
      "aria-label": `Select ${issue.key}`,
      checked: selected,
      onChange: () => toggle(id),
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 67,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("span", {
      className: "list-key",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 73,
        columnNumber: 9
      }
    }, issue.key), issue.blocked && /*#__PURE__*/store.React.createElement("span", {
      className: "list-mark list-late",
      title: "Blocked",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 75,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(BlockedIcon, {
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 76,
        columnNumber: 13
      }
    }), /*#__PURE__*/store.React.createElement("span", {
      className: "list-hidden",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 77,
        columnNumber: 13
      }
    }, "Blocked")), /*#__PURE__*/store.React.createElement("span", {
      className: "list-space",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 80,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("span", {
      "data-picker": "assignee",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 81,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(AssigneePicker, {
      compact: true,
      ids: ids,
      value: issue.assignee,
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 82,
        columnNumber: 11
      }
    }))), /*#__PURE__*/store.React.createElement("a", {
      className: "list-card-title",
      draggable: false,
      href: href({
        page: "issue",
        id
      }),
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 85,
        columnNumber: 7
      }
    }, issue.title), /*#__PURE__*/store.React.createElement("div", {
      className: "list-card-fields",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 88,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      "data-picker": "status",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 89,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(StatusPicker, {
      compact: true,
      ids: ids,
      value: issue.status,
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 90,
        columnNumber: 11
      }
    })), /*#__PURE__*/store.React.createElement("span", {
      "data-picker": "priority",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 92,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(PriorityPicker, {
      compact: true,
      ids: ids,
      value: issue.priority,
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 93,
        columnNumber: 11
      }
    })), /*#__PURE__*/store.React.createElement(ProjectPicker, {
      ids: ids,
      value: issue.project,
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 95,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      className: "list-hidden",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 96,
        columnNumber: 11
      }
    }, "Project: "), /*#__PURE__*/store.React.createElement(Dot, {
      color: project?.color ?? "var(--border)",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 97,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement("span", {
      className: project ? "list-card-project" : "list-card-project list-muted",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 98,
        columnNumber: 11
      }
    }, project?.name ?? "No project")), /*#__PURE__*/store.React.createElement("span", {
      "data-picker": "labels",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 100,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(LabelsPicker, {
      ids: ids,
      value: issue.labels,
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 101,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      className: "list-hidden",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 102,
        columnNumber: 13
      }
    }, "Labels: "), !issue.labels.length && /*#__PURE__*/store.React.createElement(TagIcon, {
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 103,
        columnNumber: 38
      }
    }), issue.labels.map(label => directory.labels[label] && /*#__PURE__*/store.React.createElement(LabelChip, {
      key: label,
      label: directory.labels[label],
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 106,
        columnNumber: 44
      }
    })))), issue.subIssues && /*#__PURE__*/store.React.createElement("span", {
      className: "list-mark",
      title: "Sub-issues done",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 111,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(SubIssueIcon, {
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 112,
        columnNumber: 13
      }
    }), issue.subIssues.done, "/", issue.subIssues.total, /*#__PURE__*/store.React.createElement("span", {
      className: "list-hidden",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 114,
        columnNumber: 13
      }
    }, " sub-issues done")), issue.dueDate !== null && /*#__PURE__*/store.React.createElement("span", {
      className: dueClass(issue.dueDate, issue.status),
      title: "Due date",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 118,
        columnNumber: 11
      }
    }, formatDate(issue.dueDate))));
  });
  function Board({
    view,
    selected,
    onSelect,
    onCreate
  }) {
    const {
      groupBy
    } = view;
    const key = viewKey(view);
    const directory = useDirectory();
    const ready = useSelect("status")?.phase === "ready";
    const scroller = store.reactExports.useRef(null);

    // The selector has one limit for all columns, so each column cuts off its own part.
    const [limits, setLimits] = store.reactExports.useState({});
    const limitOf = column => limits[column] ?? CARDS;
    const perColumn = Math.max(CARDS, ...Object.values(limits));
    const columns = useSelect("board", view, perColumn);

    // There can be a thousand assignees, so only the columns on screen exist.
    const [first, setFirst] = store.reactExports.useState(0);
    const [visible, setVisible] = store.reactExports.useState(() => Math.ceil(window.innerWidth / COLUMN) + 2);
    store.reactExports.useLayoutEffect(() => {
      const element = scroller.current;
      const observer = new ResizeObserver(() => setVisible(Math.ceil(element.clientWidth / COLUMN) + 2));
      observer.observe(element);
      return () => observer.disconnect();
    }, []);
    const [active, setActive] = store.reactExports.useState(null);
    const shownKey = store.reactExports.useRef(key);
    store.reactExports.useEffect(() => {
      if (shownKey.current === key) return;
      shownKey.current = key;
      setLimits({});
      setActive(null);
      scroller.current.scrollTo(0, 0);
    }, [key]);
    const movable = MOVABLE.includes(groupBy);
    const [dragged, setDragged] = store.reactExports.useState(null);
    const [target, setTarget] = store.reactExports.useState(null);
    const toggle = id => {
      const next = new Set(selected);
      if (!next.delete(id)) next.add(id);
      onSelect(next);
    };
    const drag = (id, from) => setDragged({
      ids: selected.has(id) ? [...selected] : [id],
      from
    });
    const dragEnd = () => {
      setDragged(null);
      setTarget(null);
    };
    // The cards are memoized, so what they call has to stay the same.
    const latest = store.reactExports.useRef({
      toggle,
      drag
    });
    latest.current = {
      toggle,
      drag
    };
    const actions = store.reactExports.useMemo(() => ({
      focus: setActive,
      toggle: id => latest.current.toggle(id),
      drag: (id, from) => latest.current.drag(id, from),
      dragEnd
    }), []);
    const focusCard = card => card?.querySelector(".list-card-title, .list-more")?.focus();
    const currentCard = () => scroller.current.querySelector('[data-active="true"]');
    const moveDown = delta => {
      const card = currentCard();
      if (!card) focusCard(scroller.current.querySelector(".list-card"));else focusCard(delta > 0 ? card.nextElementSibling : card.previousElementSibling);
    };
    const moveAcross = delta => {
      const card = currentCard();
      if (!card) return moveDown(1);
      const row = Array.from(card.parentElement.children).indexOf(card);
      let column = card.closest(".list-column");
      while (column = delta > 0 ? column.nextElementSibling : column.previousElementSibling) {
        const cards = column.querySelectorAll(".list-card");
        if (cards.length) return focusCard(cards[Math.min(row, cards.length - 1)]);
      }
    };
    const group = "Board";
    useShortcut("j", () => moveDown(1), {
      description: "Next card",
      group
    });
    useShortcut("arrowdown", () => moveDown(1), {
      description: "Next card",
      group
    });
    useShortcut("k", () => moveDown(-1), {
      description: "Previous card",
      group
    });
    useShortcut("arrowup", () => moveDown(-1), {
      description: "Previous card",
      group
    });
    useShortcut("arrowright", () => moveAcross(1), {
      description: "Next column",
      group
    });
    useShortcut("arrowleft", () => moveAcross(-1), {
      description: "Previous column",
      group
    });
    useShortcut("x", () => toggle(active), {
      description: "Select issue",
      group,
      enabled: active !== null
    });
    const empty = ready && columns && !columns.some(({
      count
    }) => count);
    return /*#__PURE__*/store.React.createElement("div", {
      ref: scroller,
      className: "list-board",
      role: "region",
      "aria-label": `Board by ${GROUPS[groupBy].toLowerCase()}`,
      "aria-busy": !columns,
      onScroll: event =>
      // Columns scroll as well, but only this element scrolls sideways.
      event.target === event.currentTarget && setFirst(Math.max(0, Math.floor(event.currentTarget.scrollLeft / COLUMN) - 1)),
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 223,
        columnNumber: 5
      }
    }, empty && /*#__PURE__*/store.React.createElement(EmptyState, {
      title: "No issues here",
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 236,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("p", {
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 237,
        columnNumber: 11
      }
    }, "Change the filters, or create an issue.")), !empty && /*#__PURE__*/store.React.createElement("div", {
      className: "list-columns",
      style: {
        width: (columns?.length ?? 0) * COLUMN
      },
      __source: {
        fileName: _jsxFileName$g,
        lineNumber: 241,
        columnNumber: 9
      }
    }, columns?.map((column, index) => {
      // The browser ends a drag when the element it started from goes away.
      const kept = dragged?.from === column.key;
      if ((index < first || index > first + visible) && !kept) return null;
      const ids = column.ids.slice(0, limitOf(column.key));
      const accepts = dragged && (dragged.ids.length > 1 || !kept);
      return /*#__PURE__*/store.React.createElement("section", {
        key: column.key,
        className: "list-column",
        "aria-label": column.name,
        style: {
          left: index * COLUMN
        },
        onDragOver: event => {
          if (!accepts) return;
          event.preventDefault();
          event.dataTransfer.dropEffect = "move";
          if (target !== column.key) setTarget(column.key);
        },
        onDragLeave: event => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setTarget(null);
          }
        },
        onDrop: event => {
          if (!accepts) return;
          event.preventDefault();
          change(dragged.ids, groupChanges(groupBy, column.key));
          dragEnd();
        },
        __source: {
          fileName: _jsxFileName$g,
          lineNumber: 249,
          columnNumber: 15
        }
      }, /*#__PURE__*/store.React.createElement("header", {
        className: "list-column-header",
        __source: {
          fileName: _jsxFileName$g,
          lineNumber: 272,
          columnNumber: 17
        }
      }, /*#__PURE__*/store.React.createElement(GroupIcon, {
        groupBy: groupBy,
        group: column.key,
        __source: {
          fileName: _jsxFileName$g,
          lineNumber: 273,
          columnNumber: 19
        }
      }), /*#__PURE__*/store.React.createElement("h2", {
        __source: {
          fileName: _jsxFileName$g,
          lineNumber: 274,
          columnNumber: 19
        }
      }, column.name), /*#__PURE__*/store.React.createElement("span", {
        className: "list-muted",
        __source: {
          fileName: _jsxFileName$g,
          lineNumber: 275,
          columnNumber: 19
        }
      }, column.count.toLocaleString()), /*#__PURE__*/store.React.createElement("span", {
        className: "list-space",
        __source: {
          fileName: _jsxFileName$g,
          lineNumber: 276,
          columnNumber: 19
        }
      }), /*#__PURE__*/store.React.createElement(IconButton, {
        label: `New issue in ${column.name}`,
        onClick: () => onCreate(column.key),
        __source: {
          fileName: _jsxFileName$g,
          lineNumber: 277,
          columnNumber: 19
        }
      }, /*#__PURE__*/store.React.createElement(PlusIcon, {
        __source: {
          fileName: _jsxFileName$g,
          lineNumber: 278,
          columnNumber: 21
        }
      }))), accepts && target === column.key && /*#__PURE__*/store.React.createElement("div", {
        className: "list-drop",
        __source: {
          fileName: _jsxFileName$g,
          lineNumber: 282,
          columnNumber: 19
        }
      }, "Move to ", column.name), /*#__PURE__*/store.React.createElement("ul", {
        className: "list-cards",
        __source: {
          fileName: _jsxFileName$g,
          lineNumber: 284,
          columnNumber: 17
        }
      }, ids.map(id => /*#__PURE__*/store.React.createElement(Card, Object.assign({
        key: id,
        id: id,
        column: column.key,
        active: active === id,
        selected: selected.has(id),
        movable: movable,
        directory: directory
      }, actions, {
        __source: {
          fileName: _jsxFileName$g,
          lineNumber: 286,
          columnNumber: 21
        }
      }))), column.count > ids.length && /*#__PURE__*/store.React.createElement("li", {
        __source: {
          fileName: _jsxFileName$g,
          lineNumber: 298,
          columnNumber: 21
        }
      }, /*#__PURE__*/store.React.createElement("button", {
        type: "button",
        className: "list-more",
        onClick: () => setLimits({
          ...limits,
          [column.key]: limitOf(column.key) + CARDS
        }),
        __source: {
          fileName: _jsxFileName$g,
          lineNumber: 299,
          columnNumber: 23
        }
      }, "Show more (", (column.count - ids.length).toLocaleString(), " left)"))));
    })));
  }

  var _jsxFileName$f = "demo/workspace/list/Filters.tsx";
  const FIELDS = {
    status: "Status",
    priority: "Priority",
    assignee: "Assignee",
    project: "Project",
    label: "Label"
  };
  const fields = Object.keys(FIELDS);
  function optionsOf(field, {
    lists
  }, team) {
    switch (field) {
      case "status":
        return store.STATUSES.map((label, value) => ({
          value,
          label,
          icon: /*#__PURE__*/store.React.createElement(StatusIcon, {
            status: value,
            __source: {
              fileName: _jsxFileName$f,
              lineNumber: 35,
              columnNumber: 68
            }
          })
        }));
      case "priority":
        return store.PRIORITIES.map((label, value) => ({
          value,
          label,
          icon: /*#__PURE__*/store.React.createElement(PriorityIcon, {
            priority: value,
            __source: {
              fileName: _jsxFileName$f,
              lineNumber: 40,
              columnNumber: 15
            }
          })
        }));
      case "assignee":
        return [{
          value: null,
          label: "No assignee",
          icon: /*#__PURE__*/store.React.createElement(Avatar, {
            person: null,
            __source: {
              fileName: _jsxFileName$f,
              lineNumber: 44,
              columnNumber: 52
            }
          })
        }, ...lists.people.map(person => ({
          value: person.id,
          label: person.name,
          icon: /*#__PURE__*/store.React.createElement(Avatar, {
            person: person,
            __source: {
              fileName: _jsxFileName$f,
              lineNumber: 48,
              columnNumber: 17
            }
          })
        }))];
      case "project":
        return [{
          value: null,
          label: "No project"
        }, ...lists.projects.filter(project => team === null || project.team === team).map(({
          id,
          name,
          color
        }) => ({
          value: id,
          label: name,
          icon: /*#__PURE__*/store.React.createElement(Dot, {
            color: color,
            __source: {
              fileName: _jsxFileName$f,
              lineNumber: 56,
              columnNumber: 74
            }
          })
        }))];
      case "label":
        return lists.labels.map(({
          id,
          name,
          color
        }) => ({
          value: id,
          label: name,
          icon: /*#__PURE__*/store.React.createElement(Dot, {
            color: color,
            __source: {
              fileName: _jsxFileName$f,
              lineNumber: 62,
              columnNumber: 15
            }
          })
        }));
    }
  }
  function nameOf(field, value, {
    people,
    projects,
    labels
  }) {
    if (field === "status") return store.STATUSES[value];
    if (field === "priority") return store.PRIORITIES[value];
    if (value === null) return field === "assignee" ? "No assignee" : "No project";
    return {
      assignee: people,
      project: projects,
      label: labels
    }[field][value]?.name;
  }
  function Values({
    field,
    view,
    onChange
  }) {
    const directory = useDirectory();
    const team = view.scope.type === "team" ? view.scope.id : null;
    return /*#__PURE__*/store.React.createElement(OptionList, {
      multiple: true,
      placeholder: `Filter by ${FIELDS[field].toLowerCase()}`,
      options: optionsOf(field, directory, team),
      selected: view.filters[field] ?? [],
      onSelect: value => onChange({
        ...view,
        filters: toggleFilter(view.filters, field, value)
      }),
      __source: {
        fileName: _jsxFileName$f,
        lineNumber: 83,
        columnNumber: 5
      }
    });
  }

  /** Asks for the field first, then for its values. */
  function AddFilter(props) {
    const [field, setField] = store.reactExports.useState(null);
    return field ? /*#__PURE__*/store.React.createElement(Values, Object.assign({
      key: field,
      field: field
    }, props, {
      __source: {
        fileName: _jsxFileName$f,
        lineNumber: 99,
        columnNumber: 5
      }
    })) : /*#__PURE__*/store.React.createElement(OptionList, {
      placeholder: "Filter by",
      options: fields.map(value => ({
        value,
        label: FIELDS[value]
      })),
      selected: fields.filter(value => props.view.filters[value]?.length),
      onSelect: setField,
      __source: {
        fileName: _jsxFileName$f,
        lineNumber: 101,
        columnNumber: 5
      }
    });
  }
  function FilterMenu(props) {
    return /*#__PURE__*/store.React.createElement(Popover, {
      trigger: trigger => /*#__PURE__*/store.React.createElement(Button, Object.assign({}, trigger, {
        variant: "ghost",
        size: "small",
        icon: /*#__PURE__*/store.React.createElement(FilterIcon, {
          __source: {
            fileName: _jsxFileName$f,
            lineNumber: 114,
            columnNumber: 65
          }
        }),
        __source: {
          fileName: _jsxFileName$f,
          lineNumber: 114,
          columnNumber: 9
        }
      }), "Filter"),
      __source: {
        fileName: _jsxFileName$f,
        lineNumber: 112,
        columnNumber: 5
      }
    }, () => /*#__PURE__*/store.React.createElement(AddFilter, Object.assign({}, props, {
      __source: {
        fileName: _jsxFileName$f,
        lineNumber: 119,
        columnNumber: 14
      }
    })));
  }
  function FilterChips({
    view,
    onChange
  }) {
    const directory = useDirectory();
    const active = fields.filter(field => view.filters[field]?.length);
    if (!active.length && !view.query) return null;
    return /*#__PURE__*/store.React.createElement("div", {
      className: "list-filters",
      role: "group",
      "aria-label": "Filters",
      __source: {
        fileName: _jsxFileName$f,
        lineNumber: 129,
        columnNumber: 5
      }
    }, active.map(field => {
      const values = view.filters[field];
      const names = values.map(value => nameOf(field, value, directory) ?? "Unknown");
      const {
        [field]: _removed,
        ...rest
      } = view.filters;
      return /*#__PURE__*/store.React.createElement("span", {
        key: field,
        className: "list-chip",
        __source: {
          fileName: _jsxFileName$f,
          lineNumber: 135,
          columnNumber: 11
        }
      }, /*#__PURE__*/store.React.createElement(Popover, {
        trigger: trigger => /*#__PURE__*/store.React.createElement("button", Object.assign({}, trigger, {
          type: "button",
          className: "list-chip-edit",
          __source: {
            fileName: _jsxFileName$f,
            lineNumber: 138,
            columnNumber: 17
          }
        }), /*#__PURE__*/store.React.createElement("span", {
          className: "list-muted",
          __source: {
            fileName: _jsxFileName$f,
            lineNumber: 139,
            columnNumber: 19
          }
        }, FIELDS[field], " is"), " ", names.length > 2 ? `any of ${names.length}` : names.join(" or ")),
        __source: {
          fileName: _jsxFileName$f,
          lineNumber: 136,
          columnNumber: 13
        }
      }, () => /*#__PURE__*/store.React.createElement(Values, {
        field: field,
        view: view,
        onChange: onChange,
        __source: {
          fileName: _jsxFileName$f,
          lineNumber: 144,
          columnNumber: 22
        }
      })), /*#__PURE__*/store.React.createElement(IconButton, {
        label: `Remove ${FIELDS[field].toLowerCase()} filter`,
        onClick: () => onChange({
          ...view,
          filters: rest
        }),
        __source: {
          fileName: _jsxFileName$f,
          lineNumber: 146,
          columnNumber: 13
        }
      }, /*#__PURE__*/store.React.createElement(CloseIcon, {
        __source: {
          fileName: _jsxFileName$f,
          lineNumber: 150,
          columnNumber: 15
        }
      })));
    }), view.query && /*#__PURE__*/store.React.createElement("span", {
      className: "list-chip",
      __source: {
        fileName: _jsxFileName$f,
        lineNumber: 156,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      className: "list-chip-edit",
      __source: {
        fileName: _jsxFileName$f,
        lineNumber: 157,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      className: "list-muted",
      __source: {
        fileName: _jsxFileName$f,
        lineNumber: 158,
        columnNumber: 13
      }
    }, "Text is"), " ", view.query), /*#__PURE__*/store.React.createElement(IconButton, {
      label: "Remove text filter",
      onClick: () => onChange({
        ...view,
        query: ""
      }),
      __source: {
        fileName: _jsxFileName$f,
        lineNumber: 160,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(CloseIcon, {
      __source: {
        fileName: _jsxFileName$f,
        lineNumber: 161,
        columnNumber: 13
      }
    }))), /*#__PURE__*/store.React.createElement(Button, {
      variant: "ghost",
      size: "small",
      onClick: () => onChange({
        ...view,
        query: "",
        filters: {}
      }),
      __source: {
        fileName: _jsxFileName$f,
        lineNumber: 165,
        columnNumber: 7
      }
    }, "Clear all"));
  }
  function TextFilter({
    view,
    onChange
  }) {
    const [text, setText] = store.reactExports.useState(view.query);
    // The view follows every keystroke at once, so this only changes text that was set elsewhere.
    store.reactExports.useEffect(() => setText(view.query), [view.query]);
    return /*#__PURE__*/store.React.createElement("input", {
      type: "search",
      className: "list-query",
      "aria-label": "Filter by text",
      placeholder: "Filter by text",
      value: text,
      onChange: e => {
        setText(e.target.value);
        onChange({
          ...view,
          query: e.target.value
        });
      },
      __source: {
        fileName: _jsxFileName$f,
        lineNumber: 181,
        columnNumber: 5
      }
    });
  }

  var _jsxFileName$e = "demo/workspace/list/IssuesView.tsx";
  const ORDERS = {
    priority: "Priority",
    updated: "Last updated",
    created: "Created",
    due: "Due date",
    points: "Estimate",
    title: "Title"
  };
  const NONE = new Set();
  function Choice(props) {
    const {
      name,
      value,
      options,
      onChange
    } = props;
    return /*#__PURE__*/store.React.createElement(Popover, {
      align: "end",
      trigger: trigger => /*#__PURE__*/store.React.createElement(Button, Object.assign({}, trigger, {
        variant: "ghost",
        size: "small",
        __source: {
          fileName: _jsxFileName$e,
          lineNumber: 56,
          columnNumber: 9
        }
      }), /*#__PURE__*/store.React.createElement("span", {
        className: "list-muted",
        __source: {
          fileName: _jsxFileName$e,
          lineNumber: 57,
          columnNumber: 11
        }
      }, name, ":"), " ", options[value]),
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 53,
        columnNumber: 5
      }
    }, close => /*#__PURE__*/store.React.createElement(OptionList, {
      placeholder: name,
      options: Object.keys(options).map(key => ({
        value: key,
        label: options[key]
      })),
      selected: [value],
      onSelect: next => {
        close();
        onChange(next);
      },
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 62,
        columnNumber: 9
      }
    }));
  }
  const plural = count => `${count.toLocaleString()} ${count === 1 ? "issue" : "issues"}`;
  function BulkBar({
    ids,
    onClear,
    onDelete
  }) {
    // Several issues rarely agree, so only a single one shows its values.
    const first = useSelect("issueRow", ids[0]);
    const row = ids.length === 1 && first?.id === ids[0] ? first : null;
    return /*#__PURE__*/store.React.createElement("div", {
      className: "list-bulk",
      role: "toolbar",
      "aria-label": "Selected issues",
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 83,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      className: "list-bulk-count",
      role: "status",
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 84,
        columnNumber: 7
      }
    }, ids.length.toLocaleString(), " selected"), /*#__PURE__*/store.React.createElement("span", {
      "data-picker": "status",
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 87,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(StatusPicker, {
      ids: ids,
      value: row?.status,
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 88,
        columnNumber: 9
      }
    }, "Status")), /*#__PURE__*/store.React.createElement("span", {
      "data-picker": "priority",
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 92,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(PriorityPicker, {
      ids: ids,
      value: row?.priority,
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 93,
        columnNumber: 9
      }
    }, "Priority")), /*#__PURE__*/store.React.createElement("span", {
      "data-picker": "assignee",
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 97,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(AssigneePicker, {
      ids: ids,
      value: row?.assignee,
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 98,
        columnNumber: 9
      }
    }, "Assignee")), /*#__PURE__*/store.React.createElement("span", {
      "data-picker": "labels",
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 102,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(LabelsPicker, {
      ids: ids,
      value: row?.labels,
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 103,
        columnNumber: 9
      }
    }, "Labels")), /*#__PURE__*/store.React.createElement(ProjectPicker, {
      ids: ids,
      value: row?.project,
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 107,
        columnNumber: 7
      }
    }, "Project"), /*#__PURE__*/store.React.createElement(Button, {
      variant: "danger",
      size: "small",
      icon: /*#__PURE__*/store.React.createElement(TrashIcon, {
        __source: {
          fileName: _jsxFileName$e,
          lineNumber: 110,
          columnNumber: 51
        }
      }),
      onClick: onDelete,
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 110,
        columnNumber: 7
      }
    }, "Delete"), /*#__PURE__*/store.React.createElement(IconButton, {
      label: "Clear selection",
      onClick: onClear,
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 113,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(CloseIcon, {
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 114,
        columnNumber: 9
      }
    })));
  }
  function DeleteDialog({
    ids,
    onClose,
    onDeleted
  }) {
    return /*#__PURE__*/store.React.createElement(Dialog, {
      title: `Delete ${plural(ids.length)}?`,
      onClose: onClose,
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 122,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("p", {
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 123,
        columnNumber: 7
      }
    }, "Comments and links to other issues go with ", ids.length === 1 ? "it" : "them", "."), /*#__PURE__*/store.React.createElement("div", {
      className: "list-dialog-actions",
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 124,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(Button, {
      onClick: onClose,
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 125,
        columnNumber: 9
      }
    }, "Cancel"), /*#__PURE__*/store.React.createElement(Button, {
      variant: "danger",
      onClick: () => {
        dispatch(store.issuesDeleted({
          ids
        }));
        toast(`Deleted ${plural(ids.length)}`, undoAction);
        onDeleted();
      },
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 126,
        columnNumber: 9
      }
    }, "Delete")));
  }

  /** Mounted to ask for every id once, since a list only knows its own window. */
  function AllIds({
    view,
    onLoaded
  }) {
    const ids = useSelect("issueIds", view);
    store.reactExports.useEffect(() => {
      if (ids) onLoaded(ids);
    }, [ids]);
    return null;
  }

  /** Mounted to ask for the team of a new issue's cycle. */
  function CycleTeam({
    id,
    onLoaded
  }) {
    const cycle = useSelect("cycle", id);
    store.reactExports.useEffect(() => {
      if (cycle !== undefined) onLoaded(cycle?.team);
    }, [cycle]);
    return null;
  }
  function IssuesView({
    view,
    onChange,
    title,
    header
  }) {
    const root = store.reactExports.useRef(null);
    const {
      projects
    } = useDirectory();
    // No issues, only the groups and their sizes.
    const groups = useSelect("board", view, 0);
    const total = groups?.reduce((sum, {
      count
    }) => sum + count, 0);
    const [selected, setSelected] = store.reactExports.useState(NONE);
    const [selectingAll, setSelectingAll] = store.reactExports.useState(false);
    const [deleting, setDeleting] = store.reactExports.useState(false);
    const [creating, setCreating] = store.reactExports.useState(null);
    const clear = store.reactExports.useCallback(() => setSelected(NONE), []);
    const key = viewKey(view);
    store.reactExports.useEffect(() => {
      clear();
      setSelectingAll(false);
    }, [key]);
    const create = group => {
      const defaults = createDefaults(view, projects, group);
      if (defaults.cycle != null && defaults.team === undefined) setCreating(defaults);else openCreateIssue(defaults);
    };
    const openPicker = name => {
      const target = root.current.querySelector(selected.size ? ".list-bulk" : '[data-active="true"]');
      if (!selected.size) target?.scrollIntoView({
        block: "nearest"
      });
      target?.querySelector(`[data-picker="${name}"] button`)?.click();
    };
    const group = "Issues";
    useShortcut("s", () => openPicker("status"), {
      description: "Change status",
      group
    });
    useShortcut("p", () => openPicker("priority"), {
      description: "Change priority",
      group
    });
    useShortcut("a", () => openPicker("assignee"), {
      description: "Assign",
      group
    });
    useShortcut("l", () => openPicker("labels"), {
      description: "Change labels",
      group
    });
    useShortcut("mod+a", () => setSelectingAll(true), {
      description: "Select all",
      group
    });
    useShortcut("escape", clear, {
      description: "Clear selection",
      group,
      enabled: selected.size > 0
    });
    const ids = [...selected];
    const layout = {
      view,
      selected,
      onSelect: setSelected,
      onCreate: create
    };
    return /*#__PURE__*/store.React.createElement("section", {
      ref: root,
      className: "list-view",
      "aria-label": title,
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 214,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("header", {
      className: "list-header",
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 215,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("h1", {
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 216,
        columnNumber: 9
      }
    }, title), total !== undefined && /*#__PURE__*/store.React.createElement("span", {
      className: "list-muted",
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 217,
        columnNumber: 33
      }
    }, plural(total)), header, /*#__PURE__*/store.React.createElement(Button, {
      className: "list-new",
      size: "small",
      icon: /*#__PURE__*/store.React.createElement(PlusIcon, {
        __source: {
          fileName: _jsxFileName$e,
          lineNumber: 219,
          columnNumber: 57
        }
      }),
      onClick: () => create(),
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 219,
        columnNumber: 9
      }
    }, "New issue")), /*#__PURE__*/store.React.createElement("div", {
      className: "list-toolbar",
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 223,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(FilterMenu, {
      view: view,
      onChange: onChange,
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 224,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement(TextFilter, {
      view: view,
      onChange: onChange,
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 225,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("span", {
      className: "list-space",
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 226,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement(Choice, {
      name: "Group",
      value: view.groupBy,
      options: GROUPS,
      onChange: groupBy => onChange({
        ...view,
        groupBy,
        collapsed: []
      }),
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 227,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement(Choice, {
      name: "Order",
      value: view.orderBy,
      options: ORDERS,
      onChange: orderBy => onChange({
        ...view,
        orderBy
      }),
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 233,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("span", {
      className: "list-layouts",
      role: "group",
      "aria-label": "Layout",
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 239,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(IconButton, {
      label: "List",
      "aria-pressed": view.layout === "list",
      onClick: () => onChange({
        ...view,
        layout: "list"
      }),
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 240,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(ListIcon, {
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 245,
        columnNumber: 13
      }
    })), /*#__PURE__*/store.React.createElement(IconButton, {
      label: "Board",
      "aria-pressed": view.layout === "board",
      onClick: () => onChange({
        ...view,
        layout: "board"
      }),
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 247,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(BoardIcon, {
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 252,
        columnNumber: 13
      }
    })))), /*#__PURE__*/store.React.createElement(FilterChips, {
      view: view,
      onChange: onChange,
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 256,
        columnNumber: 7
      }
    }), view.layout === "board" ? /*#__PURE__*/store.React.createElement(Board, Object.assign({
      key: view.groupBy
    }, layout, {
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 260,
        columnNumber: 9
      }
    })) : /*#__PURE__*/store.React.createElement(List, Object.assign({
      key: view.groupBy
    }, layout, {
      groups: groups,
      onChange: onChange,
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 262,
        columnNumber: 9
      }
    })), ids.length > 0 && /*#__PURE__*/store.React.createElement(BulkBar, {
      ids: ids,
      onClear: clear,
      onDelete: () => setDeleting(true),
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 265,
        columnNumber: 26
      }
    }), deleting && /*#__PURE__*/store.React.createElement(DeleteDialog, {
      ids: ids,
      onClose: () => setDeleting(false),
      onDeleted: () => {
        setDeleting(false);
        clear();
      },
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 267,
        columnNumber: 9
      }
    }), selectingAll && /*#__PURE__*/store.React.createElement(AllIds, {
      view: view,
      onLoaded: all => {
        setSelectingAll(false);
        setSelected(new Set(all));
        if (all.length === MAX_SELECTED) toast(`Selected the first ${plural(MAX_SELECTED)}`);
      },
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 277,
        columnNumber: 9
      }
    }), creating && /*#__PURE__*/store.React.createElement(CycleTeam, {
      id: creating.cycle,
      onLoaded: team => {
        setCreating(null);
        openCreateIssue({
          ...creating,
          team
        });
      },
      __source: {
        fileName: _jsxFileName$e,
        lineNumber: 287,
        columnNumber: 9
      }
    }));
  }

  const style$5 = document.createElement("style");
  style$5.textContent = ".pages-page {\n  height: 100%;\n  min-height: 0;\n  overflow: auto;\n}\n.pages-embedded {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n}\n.pages-embedded > .pages-summary {\n  flex: none;\n  max-height: 50%;\n  overflow: auto;\n}\n.pages-issues {\n  display: grid;\n  flex: 1;\n  grid-template: minmax(0, 1fr) / minmax(0, 1fr);\n  min-height: 0;\n}\n.pages-page :is(a, input, summary):focus-visible,\n.pages-summary :is(a, summary):focus-visible,\n.pages-plot:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: -2px;\n  border-radius: var(--radius);\n}\n.pages-head {\n  position: sticky;\n  z-index: 1;\n  top: 0;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  box-sizing: border-box;\n  min-height: 44px;\n  padding: 8px 16px;\n  border-bottom: 1px solid var(--border);\n  background: var(--bg);\n}\n.pages-head h1 {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 600;\n}\n.pages-head input {\n  box-sizing: border-box;\n  width: 180px;\n  height: 26px;\n  padding: 0 8px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background: var(--panel);\n  color: var(--text);\n  font: inherit;\n}\n.pages-head input::placeholder {\n  color: var(--muted);\n  opacity: 1;\n}\n.pages-head [aria-pressed=\"true\"] {\n  background: var(--selected);\n}\n.pages-space {\n  margin-inline-start: auto;\n}\n.pages-muted {\n  color: var(--muted);\n}\n.pages-note {\n  margin: 0;\n  padding: 12px 16px;\n  color: var(--muted);\n}\n.pages-number {\n  font-variant-numeric: tabular-nums;\n}\n.pages-person {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  white-space: nowrap;\n}\n.pages-progress {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  width: 150px;\n  color: var(--muted);\n  font-variant-numeric: tabular-nums;\n}\n.pages-progress > :first-child {\n  flex: 1;\n}\n.pages-progress > :last-child {\n  width: 34px;\n  text-align: end;\n}\n\n/* Inbox */\n.pages-inbox,\n.pages-cycles {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.pages-inbox li {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding-inline-end: 16px;\n  border-bottom: 1px solid var(--border);\n}\n.pages-inbox li:hover,\n.pages-cycles a:hover,\n.pages-table tbody tr:hover {\n  background: var(--hover);\n}\n.pages-inbox li > :first-child {\n  display: flex;\n  flex: 1;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n  padding: 9px 0 9px 24px;\n  color: var(--text);\n  text-decoration: none;\n}\n.pages-inbox-text {\n  display: grid;\n  gap: 2px;\n  min-width: 0;\n}\n.pages-inbox-title {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--muted);\n}\n.pages-unread .pages-inbox-title {\n  color: var(--text);\n  font-weight: 600;\n}\n.pages-unread::before {\n  position: absolute;\n  left: 10px;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--accent);\n  content: \"\";\n}\n\n/* Projects */\n.pages-table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.pages-table :is(th, td) {\n  height: 36px;\n  padding: 0 16px 0 0;\n  border-bottom: 1px solid var(--border);\n  font-weight: 400;\n  text-align: start;\n  white-space: nowrap;\n}\n.pages-table :is(th, td):first-child {\n  padding-inline-start: 16px;\n}\n.pages-table thead th {\n  height: 30px;\n  color: var(--muted);\n}\n.pages-table tbody a {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--text);\n  font-weight: 500;\n  text-decoration: none;\n}\n.pages-table tbody a:hover {\n  text-decoration: underline;\n}\n.pages-late {\n  color: var(--danger);\n}\n.pages-colors {\n  display: flex;\n  gap: 8px;\n  margin: 0;\n  padding: 0;\n  border: 0;\n}\n.pages-colors legend {\n  margin-bottom: 6px;\n  color: var(--muted);\n}\n.pages-colors input {\n  appearance: none;\n  width: 24px;\n  height: 24px;\n  margin: 0;\n  border: 3px solid var(--raised);\n  border-radius: 50%;\n  cursor: pointer;\n}\n.pages-colors input:checked {\n  box-shadow: 0 0 0 2px var(--text);\n}\n.pages-summary {\n  box-sizing: border-box;\n  display: grid;\n  gap: 10px;\n  padding: 12px 16px;\n  border-bottom: 1px solid var(--border);\n}\n.pages-summary > p {\n  max-width: 75ch;\n  margin: 0;\n  line-height: 1.5;\n}\n.pages-summary-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px 16px;\n}\n.pages-summary-row a {\n  color: var(--accent);\n}\n.pages-badge {\n  padding: 1px 8px;\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  color: var(--muted);\n}\n\n/* Cycles */\n.pages-group {\n  margin: 0;\n  padding: 16px 16px 6px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.pages-cycles a {\n  display: grid;\n  grid-template-columns: 90px minmax(0, 1fr) auto auto;\n  align-items: center;\n  gap: 16px;\n  min-height: 36px;\n  padding: 0 16px;\n  border-bottom: 1px solid var(--border);\n  color: var(--text);\n  text-decoration: none;\n}\n.pages-cycles b {\n  font-weight: 500;\n}\n\n/* Charts. The two colors are checked for color blindness and against both panels. */\n.pages-chart {\n  --pages-0: #257de0;\n  --pages-1: #f47230;\n  min-width: 0;\n  margin: 0;\n}\n:root[data-theme=\"dark\"] .pages-chart {\n  --pages-0: #338ced;\n  --pages-1: #e76624;\n}\n.pages-insights {\n  display: grid;\n  gap: 16px;\n  max-width: 1200px;\n  padding: 16px;\n}\n.pages-columns {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(340px, 100%), 1fr));\n  align-items: start;\n  gap: 16px;\n}\n.pages-insights .pages-chart,\n.pages-stat {\n  padding: 14px 16px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: var(--panel);\n}\n.pages-stats {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 16px;\n  margin: 0;\n}\n.pages-stat dt {\n  color: var(--muted);\n}\n.pages-stat dd {\n  margin: 4px 0 0;\n  font-size: 22px;\n  font-weight: 600;\n}\n.pages-chart figcaption {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 4px 16px;\n  margin-bottom: 8px;\n}\n.pages-chart h2 {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n}\n.pages-legend {\n  display: flex;\n  gap: 14px;\n  color: var(--muted);\n}\n.pages-line-key {\n  display: inline-block;\n  width: 14px;\n  height: 2px;\n  border-radius: 1px;\n  background: currentColor;\n  vertical-align: middle;\n}\n.pages-plot {\n  position: relative;\n  min-width: 0;\n}\n.pages-plot svg {\n  display: block;\n  /* Measured from the box around it, so it must not hold that box open when it shrinks. */\n  position: relative;\n  max-width: 100%;\n  overflow: visible;\n}\n.pages-plot text {\n  fill: var(--muted);\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n}\n.pages-grid {\n  stroke: var(--border);\n}\n.pages-crosshair {\n  stroke: var(--muted);\n}\n.pages-series-0 {\n  color: var(--pages-0);\n}\n.pages-series-1 {\n  color: var(--pages-1);\n}\n.pages-plot polyline {\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 2;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n.pages-plot circle {\n  fill: currentColor;\n  stroke: var(--panel);\n  stroke-width: 2;\n  paint-order: stroke;\n}\n.pages-tooltip {\n  position: absolute;\n  top: 4px;\n  display: grid;\n  gap: 2px;\n  padding: 6px 10px;\n  border-radius: var(--radius);\n  background: var(--raised);\n  box-shadow: var(--shadow);\n  color: var(--muted);\n  font-size: 12px;\n  white-space: nowrap;\n  pointer-events: none;\n}\n.pages-tooltip b {\n  color: var(--text);\n}\n.pages-hit {\n  fill: transparent;\n}\n.pages-bar path {\n  fill: var(--pages-0);\n}\n.pages-bar .pages-value {\n  fill: var(--text);\n}\n.pages-bar .pages-share {\n  fill: var(--muted);\n}\n.pages-bar:is(:hover, :focus) .pages-hit {\n  fill: var(--hover);\n}\n.pages-bar:focus {\n  outline: none;\n}\n.pages-bar:focus-visible .pages-hit {\n  stroke: var(--accent);\n  stroke-width: 2;\n}\n.pages-data {\n  margin-top: 8px;\n}\n.pages-data summary {\n  width: fit-content;\n  color: var(--muted);\n  cursor: pointer;\n}\n.pages-data table {\n  display: block;\n  max-height: 240px;\n  margin-top: 6px;\n  overflow: auto;\n  border-collapse: collapse;\n}\n.pages-data :is(th, td) {\n  padding: 3px 20px 3px 0;\n  font-weight: 400;\n  text-align: start;\n}\n.pages-data thead th {\n  color: var(--muted);\n}\n.pages-data td {\n  text-align: end;\n  font-variant-numeric: tabular-nums;\n}\n@media (max-width: 700px) {\n  .pages-cycles a {\n    grid-template-columns: 80px minmax(0, 1fr) auto;\n  }\n  .pages-cycles .pages-number {\n    display: none;\n  }\n}\n@media (forced-colors: active) {\n  .pages-bar path {\n    fill: CanvasText;\n  }\n}\n";
  document.head.append(style$5);

  var _jsxFileName$d = "demo/workspace/pages/shared.tsx";
  const PageHead = ({
    title,
    children
  }) => /*#__PURE__*/store.React.createElement("header", {
    className: "pages-head",
    __source: {
      fileName: _jsxFileName$d,
      lineNumber: 8,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement("h1", {
    __source: {
      fileName: _jsxFileName$d,
      lineNumber: 9,
      columnNumber: 5
    }
  }, title), children);

  /** A summary above its issues. */
  const Embedded = props => /*#__PURE__*/store.React.createElement("div", {
    className: "pages-embedded",
    __source: {
      fileName: _jsxFileName$d,
      lineNumber: 21,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement(PageHead, {
    title: props.title,
    __source: {
      fileName: _jsxFileName$d,
      lineNumber: 22,
      columnNumber: 5
    }
  }, props.actions), /*#__PURE__*/store.React.createElement("div", {
    className: "pages-summary",
    __source: {
      fileName: _jsxFileName$d,
      lineNumber: 23,
      columnNumber: 5
    }
  }, props.summary), /*#__PURE__*/store.React.createElement("div", {
    className: "pages-issues",
    __source: {
      fileName: _jsxFileName$d,
      lineNumber: 24,
      columnNumber: 5
    }
  }, props.children));
  const TeamFilter = props => /*#__PURE__*/store.React.createElement(TeamPicker, {
    value: props.team,
    none: {
      value: null,
      label: "All teams"
    },
    onChange: props.onChange,
    __source: {
      fileName: _jsxFileName$d,
      lineNumber: 29,
      columnNumber: 3
    }
  });
  const percent = ({
    done,
    total
  }) => total ? Math.round(done / total * 100) : 0;
  const ProgressCell = ({
    progress,
    label
  }) => /*#__PURE__*/store.React.createElement("span", {
    className: "pages-progress",
    __source: {
      fileName: _jsxFileName$d,
      lineNumber: 39,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement(ProgressBar, {
    progress: progress,
    label: label,
    __source: {
      fileName: _jsxFileName$d,
      lineNumber: 40,
      columnNumber: 5
    }
  }), /*#__PURE__*/store.React.createElement("span", {
    __source: {
      fileName: _jsxFileName$d,
      lineNumber: 41,
      columnNumber: 5
    }
  }, percent(progress), "%"));

  /** Kept when the page goes away, as when an issue in the list is opened. */
  const views = new Map();
  function useView(scope) {
    const key = `${scope.type} ${scope.id}`;
    const [view, setView] = store.reactExports.useState(() => views.get(key) ?? store.viewOf(scope));
    return [view, next => {
      views.set(key, next);
      setView(next);
    }];
  }

  var _jsxFileName$c = "demo/workspace/pages/Inbox.tsx";
  const TEXT = {
    assigned: () => "assigned this to you",
    comment: () => "commented",
    status: ({
      ref
    }) => `changed the status${ref ? `, now ${store.STATUSES[ref.status]}` : ""}`
  };
  function InboxPage() {
    const items = useSelect("inbox");
    const {
      people
    } = useDirectory();
    const [unreadOnly, setUnreadOnly] = store.reactExports.useState(false);
    if (!items) return /*#__PURE__*/store.React.createElement("p", {
      className: "pages-note",
      __source: {
        fileName: _jsxFileName$c,
        lineNumber: 20,
        columnNumber: 22
      }
    }, "Loading inbox");
    const unread = items.filter(item => !item.read);
    const shown = unreadOnly ? unread : items;
    const mark = (ids, read) => dispatch(store.notificationsRead({
      ids,
      read
    }));
    return /*#__PURE__*/store.React.createElement("div", {
      className: "pages-page",
      __source: {
        fileName: _jsxFileName$c,
        lineNumber: 26,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement(PageHead, {
      title: "Inbox",
      __source: {
        fileName: _jsxFileName$c,
        lineNumber: 27,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      className: "pages-muted",
      __source: {
        fileName: _jsxFileName$c,
        lineNumber: 28,
        columnNumber: 9
      }
    }, unread.length, " unread"), /*#__PURE__*/store.React.createElement("span", {
      className: "pages-space",
      __source: {
        fileName: _jsxFileName$c,
        lineNumber: 29,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement(Button, {
      size: "small",
      "aria-pressed": unreadOnly,
      onClick: () => setUnreadOnly(!unreadOnly),
      __source: {
        fileName: _jsxFileName$c,
        lineNumber: 30,
        columnNumber: 9
      }
    }, "Unread only"), /*#__PURE__*/store.React.createElement(Button, {
      size: "small",
      disabled: !unread.length,
      onClick: () => mark("all", true),
      __source: {
        fileName: _jsxFileName$c,
        lineNumber: 33,
        columnNumber: 9
      }
    }, "Mark all as read")), !shown.length && /*#__PURE__*/store.React.createElement(EmptyState, {
      title: unreadOnly && items.length ? "No unread notifications" : "Inbox is empty",
      __source: {
        fileName: _jsxFileName$c,
        lineNumber: 38,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("p", {
      __source: {
        fileName: _jsxFileName$c,
        lineNumber: 39,
        columnNumber: 11
      }
    }, "Assignments, comments, and status changes on your issues appear here.")), /*#__PURE__*/store.React.createElement("ul", {
      className: "pages-inbox",
      __source: {
        fileName: _jsxFileName$c,
        lineNumber: 42,
        columnNumber: 7
      }
    }, shown.map(item => {
      const person = people[item.actor] ?? null;
      const content = /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement(Avatar, {
        person: person,
        size: 24,
        __source: {
          fileName: _jsxFileName$c,
          lineNumber: 47,
          columnNumber: 15
        }
      }), /*#__PURE__*/store.React.createElement("span", {
        className: "pages-inbox-text",
        __source: {
          fileName: _jsxFileName$c,
          lineNumber: 48,
          columnNumber: 15
        }
      }, /*#__PURE__*/store.React.createElement("span", {
        className: "pages-inbox-title",
        __source: {
          fileName: _jsxFileName$c,
          lineNumber: 49,
          columnNumber: 17
        }
      }, item.ref && /*#__PURE__*/store.React.createElement(StatusIcon, {
        status: item.ref.status,
        __source: {
          fileName: _jsxFileName$c,
          lineNumber: 50,
          columnNumber: 32
        }
      }), item.ref ? `${item.ref.key} ${item.ref.title}` : "Deleted issue"), /*#__PURE__*/store.React.createElement("span", {
        className: "pages-muted",
        __source: {
          fileName: _jsxFileName$c,
          lineNumber: 53,
          columnNumber: 17
        }
      }, person?.name ?? "Someone", " ", TEXT[item.kind](item), " \xB7 ", timeAgo(item.at))));
      return /*#__PURE__*/store.React.createElement("li", {
        key: item.id,
        className: item.read ? undefined : "pages-unread",
        __source: {
          fileName: _jsxFileName$c,
          lineNumber: 60,
          columnNumber: 13
        }
      }, item.ref ? /*#__PURE__*/store.React.createElement("a", {
        id: `note-${item.id}`,
        href: href({
          page: "issue",
          id: item.ref.id
        }),
        onClick: () => !item.read && mark([item.id], true),
        __source: {
          fileName: _jsxFileName$c,
          lineNumber: 62,
          columnNumber: 17
        }
      }, !item.read && /*#__PURE__*/store.React.createElement("span", {
        className: "issue-hidden",
        __source: {
          fileName: _jsxFileName$c,
          lineNumber: 67,
          columnNumber: 34
        }
      }, "Unread: "), content) : /*#__PURE__*/store.React.createElement("div", {
        id: `note-${item.id}`,
        __source: {
          fileName: _jsxFileName$c,
          lineNumber: 71,
          columnNumber: 17
        }
      }, content), /*#__PURE__*/store.React.createElement(Button, {
        size: "small",
        variant: "ghost",
        "aria-describedby": `note-${item.id}`,
        onClick: () => mark([item.id], !item.read),
        __source: {
          fileName: _jsxFileName$c,
          lineNumber: 73,
          columnNumber: 15
        }
      }, item.read ? "Mark as unread" : "Mark as read"));
    })));
  }

  var _jsxFileName$b = "demo/workspace/pages/Projects.tsx";
  const PAGE = 100;
  const ProjectsPage = ({
    team
  }) => /*#__PURE__*/store.React.createElement(Projects, {
    key: team,
    team: team,
    __source: {
      fileName: _jsxFileName$b,
      lineNumber: 20,
      columnNumber: 68
    }
  });
  function Projects({
    team
  }) {
    const projects = useSelect("projects", team);
    const [query, setQuery] = store.reactExports.useState("");
    const [limit, setLimit] = store.reactExports.useState(PAGE);
    const [creating, setCreating] = store.reactExports.useState(false);
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const found = (projects ?? []).filter(({
      name
    }) => words.every(word => name.toLowerCase().includes(word)));
    return /*#__PURE__*/store.React.createElement("div", {
      className: "pages-page",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 33,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement(PageHead, {
      title: "Projects",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 34,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(TeamFilter, {
      team: team,
      onChange: next => navigate({
        page: "projects",
        team: next
      }),
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 35,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("input", {
      type: "search",
      "aria-label": "Filter projects",
      placeholder: "Filter projects...",
      value: query,
      onChange: e => {
        setQuery(e.target.value);
        setLimit(PAGE);
      },
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 36,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("span", {
      className: "pages-space",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 46,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement(Button, {
      size: "small",
      variant: "primary",
      onClick: () => setCreating(true),
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 47,
        columnNumber: 9
      }
    }, "New project")), !projects ? /*#__PURE__*/store.React.createElement("p", {
      className: "pages-note",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 52,
        columnNumber: 9
      }
    }, "Loading projects") : !found.length ? /*#__PURE__*/store.React.createElement(EmptyState, {
      title: query ? "No matching projects" : "No projects yet",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 54,
        columnNumber: 9
      }
    }) : /*#__PURE__*/store.React.createElement("table", {
      className: "pages-table",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 56,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("thead", {
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 57,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement("tr", {
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 58,
        columnNumber: 13
      }
    }, /*#__PURE__*/store.React.createElement("th", {
      scope: "col",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 59,
        columnNumber: 15
      }
    }, "Name"), /*#__PURE__*/store.React.createElement("th", {
      scope: "col",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 60,
        columnNumber: 15
      }
    }, "Team"), /*#__PURE__*/store.React.createElement("th", {
      scope: "col",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 61,
        columnNumber: 15
      }
    }, "Lead"), /*#__PURE__*/store.React.createElement("th", {
      scope: "col",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 62,
        columnNumber: 15
      }
    }, "Progress"), /*#__PURE__*/store.React.createElement("th", {
      scope: "col",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 63,
        columnNumber: 15
      }
    }, "Issues"), /*#__PURE__*/store.React.createElement("th", {
      scope: "col",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 64,
        columnNumber: 15
      }
    }, "Target date"))), /*#__PURE__*/store.React.createElement("tbody", {
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 67,
        columnNumber: 11
      }
    }, found.slice(0, limit).map(({
      progress,
      ...project
    }) => /*#__PURE__*/store.React.createElement(Row, Object.assign({
      key: project.id,
      id: project.id,
      name: project.name,
      color: project.color,
      team: project.team,
      lead: project.lead,
      targetDate: project.targetDate
    }, progress, {
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 69,
        columnNumber: 15
      }
    }))))), found.length > limit && /*#__PURE__*/store.React.createElement("p", {
      className: "pages-note",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 84,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(Button, {
      size: "small",
      onClick: () => setLimit(limit + PAGE),
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 85,
        columnNumber: 11
      }
    }, "Show more"), " ", limit, " of ", found.length, " shown"), creating && /*#__PURE__*/store.React.createElement(CreateProject, {
      team: team,
      onClose: () => setCreating(false),
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 91,
        columnNumber: 20
      }
    }));
  }

  /** With plain values, so a change to one project renders one row. */
  const Row = store.reactExports.memo(props => {
    const {
      id,
      name,
      color,
      team,
      lead,
      targetDate,
      done,
      started,
      total
    } = props;
    const {
      people,
      teams
    } = useDirectory();
    const late = targetDate !== null && targetDate < store.now() && done < total;
    return /*#__PURE__*/store.React.createElement("tr", {
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 113,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("th", {
      scope: "row",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 114,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("a", {
      href: href({
        page: "project",
        id
      }),
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 115,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(Dot, {
      color: color,
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 116,
        columnNumber: 13
      }
    }), " ", name)), /*#__PURE__*/store.React.createElement("td", {
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 119,
        columnNumber: 9
      }
    }, teams[team]?.name), /*#__PURE__*/store.React.createElement("td", {
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 120,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      className: "pages-person",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 121,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(Avatar, {
      person: people[lead] ?? null,
      size: 18,
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 122,
        columnNumber: 13
      }
    }), " ", people[lead]?.name)), /*#__PURE__*/store.React.createElement("td", {
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 125,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(ProgressCell, {
      progress: {
        done,
        started,
        total
      },
      label: `${name} progress`,
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 126,
        columnNumber: 11
      }
    })), /*#__PURE__*/store.React.createElement("td", {
      className: "pages-number",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 128,
        columnNumber: 9
      }
    }, total), /*#__PURE__*/store.React.createElement("td", {
      className: late ? "pages-late" : undefined,
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 129,
        columnNumber: 9
      }
    }, targetDate === null ? "None" : formatDate(targetDate), late && /*#__PURE__*/store.React.createElement("span", {
      className: "issue-hidden",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 131,
        columnNumber: 20
      }
    }, " (overdue)")));
  });
  const COLORS$1 = ["#c93a3a", "#b8511b", "#96650f", "#3f7f22", "#0f7d78", "#1b75a8", "#6d5bd8", "#bd3b94"];
  function CreateProject(props) {
    const {
      people
    } = useDirectory();
    const [name, setName] = store.reactExports.useState("");
    const [description, setDescription] = store.reactExports.useState("");
    const [team, setTeam] = store.reactExports.useState(props.team ?? people[store.ME]?.team ?? 0);
    const [lead, setLead] = store.reactExports.useState(store.ME);
    const [targetDate, setTargetDate] = store.reactExports.useState(null);
    const [color, setColor] = store.reactExports.useState(COLORS$1[0]);
    const submit = e => {
      e.preventDefault();
      if (!name.trim()) return;
      const id = newId();
      dispatch(store.projectCreated({
        id,
        name: name.trim(),
        description: description.trim(),
        team,
        lead,
        targetDate,
        color
      }));
      props.onClose();
      navigate({
        page: "project",
        id
      });
    };
    return /*#__PURE__*/store.React.createElement(Dialog, {
      title: "New project",
      onClose: props.onClose,
      className: "issue-create",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 168,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("form", {
      onSubmit: submit,
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 169,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("input", {
      className: "issue-create-title",
      "aria-label": "Name",
      "aria-required": "true",
      placeholder: "Project name",
      value: name,
      onChange: e => setName(e.target.value),
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 170,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("textarea", {
      rows: 3,
      "aria-label": "Description",
      placeholder: "What is this project for?",
      value: description,
      onChange: e => setDescription(e.target.value),
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 178,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("div", {
      className: "issue-create-row",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 185,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(TeamPicker, {
      value: team,
      onChange: setTeam,
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 186,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement(Picker, {
      name: "Lead",
      face: /*#__PURE__*/store.React.createElement(PersonFace, {
        id: lead,
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 189,
          columnNumber: 19
        }
      }),
      menu: close => /*#__PURE__*/store.React.createElement(PeopleMenu, {
        name: "Lead",
        value: lead,
        onSelect: setLead,
        close: close,
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 191,
          columnNumber: 15
        }
      }),
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 187,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement(DueDatePicker, {
      ids: [],
      name: "Target date",
      value: targetDate,
      onChange: setTargetDate,
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 194,
        columnNumber: 11
      }
    })), /*#__PURE__*/store.React.createElement("fieldset", {
      className: "pages-colors",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 196,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("legend", {
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 197,
        columnNumber: 11
      }
    }, "Color"), COLORS$1.map((option, i) => /*#__PURE__*/store.React.createElement("input", {
      key: option,
      type: "radio",
      name: "project-color",
      "aria-label": `Color ${i + 1}`,
      checked: color === option,
      onChange: () => setColor(option),
      style: {
        background: option
      },
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 199,
        columnNumber: 13
      }
    }))), /*#__PURE__*/store.React.createElement("div", {
      className: "issue-dialog-actions",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 210,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(Button, {
      onClick: props.onClose,
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 211,
        columnNumber: 11
      }
    }, "Cancel"), /*#__PURE__*/store.React.createElement(Button, {
      type: "submit",
      variant: "primary",
      disabled: !name.trim(),
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 212,
        columnNumber: 11
      }
    }, "Create project"))));
  }
  const ProjectPage = ({
    id
  }) => /*#__PURE__*/store.React.createElement(Project, {
    key: id,
    id: id,
    __source: {
      fileName: _jsxFileName$b,
      lineNumber: 221,
      columnNumber: 56
    }
  });
  function Project({
    id
  }) {
    const project = useSelect("project", id);
    const phase = useSelect("status")?.phase;
    const {
      people,
      teams
    } = useDirectory();
    const [view, setView] = useView({
      type: "project",
      id
    });
    if (project === undefined || !project && phase !== "ready") {
      return /*#__PURE__*/store.React.createElement("p", {
        className: "pages-note",
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 229,
          columnNumber: 12
        }
      }, "Loading project");
    }
    if (!project) {
      return /*#__PURE__*/store.React.createElement(EmptyState, {
        title: "Project not found",
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 233,
          columnNumber: 7
        }
      }, /*#__PURE__*/store.React.createElement("a", {
        href: href({
          page: "projects",
          team: null
        }),
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 234,
          columnNumber: 9
        }
      }, "Show all projects"));
    }
    const {
      name,
      description,
      progress,
      team,
      lead,
      targetDate,
      color
    } = project;
    return /*#__PURE__*/store.React.createElement(Embedded, {
      title: name,
      actions: /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement(FavoriteButton, {
        kind: "project",
        id: id,
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 244,
          columnNumber: 11
        }
      }), /*#__PURE__*/store.React.createElement(CopyLink, {
        route: {
          page: "project",
          id
        },
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 245,
          columnNumber: 11
        }
      })),
      summary: /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement("div", {
        className: "pages-summary-row",
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 250,
          columnNumber: 11
        }
      }, /*#__PURE__*/store.React.createElement("a", {
        href: href({
          page: "projects",
          team
        }),
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 251,
          columnNumber: 13
        }
      }, "All projects"), /*#__PURE__*/store.React.createElement("span", {
        className: "pages-person",
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 252,
          columnNumber: 13
        }
      }, /*#__PURE__*/store.React.createElement(Dot, {
        color: color,
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 253,
          columnNumber: 15
        }
      }), /*#__PURE__*/store.React.createElement("a", {
        href: href({
          page: "issues",
          view: store.viewOf({
            type: "team",
            id: team
          })
        }),
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 254,
          columnNumber: 15
        }
      }, teams[team]?.name)), /*#__PURE__*/store.React.createElement("span", {
        className: "pages-person",
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 258,
          columnNumber: 13
        }
      }, /*#__PURE__*/store.React.createElement(Avatar, {
        person: people[lead] ?? null,
        size: 18,
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 259,
          columnNumber: 15
        }
      }), " ", people[lead]?.name), targetDate !== null && /*#__PURE__*/store.React.createElement("span", {
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 261,
          columnNumber: 37
        }
      }, "Target ", formatDate(targetDate))), description && /*#__PURE__*/store.React.createElement("p", {
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 263,
          columnNumber: 27
        }
      }, description), /*#__PURE__*/store.React.createElement("div", {
        className: "pages-summary-row",
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 264,
          columnNumber: 11
        }
      }, /*#__PURE__*/store.React.createElement(ProgressCell, {
        progress: progress,
        label: `${name} progress`,
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 265,
          columnNumber: 13
        }
      }), /*#__PURE__*/store.React.createElement("span", {
        className: "pages-muted",
        __source: {
          fileName: _jsxFileName$b,
          lineNumber: 266,
          columnNumber: 13
        }
      }, progress.done, " of ", progress.total, " issues done, ", progress.started, " started"))),
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 240,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement(IssuesView, {
      view: view,
      onChange: setView,
      title: "Issues",
      __source: {
        fileName: _jsxFileName$b,
        lineNumber: 273,
        columnNumber: 7
      }
    }));
  }

  var _jsxFileName$a = "demo/workspace/pages/charts.tsx";
  const number$1 = new Intl.NumberFormat();
  function useWidth() {
    const ref = store.reactExports.useRef(null);
    const [width, setWidth] = store.reactExports.useState(600);
    store.reactExports.useLayoutEffect(() => {
      const observer = new ResizeObserver(([entry]) => setWidth(Math.max(240, entry.contentRect.width)));
      observer.observe(ref.current);
      return () => observer.disconnect();
    }, []);
    return [ref, width];
  }

  /** Round steps of 1, 2, or 5 up to the first one at or above `max`. */
  function ticksFor(max) {
    const rough = Math.max(1, max / 4);
    const power = 10 ** Math.floor(Math.log10(rough));
    const step = [1, 2, 5, 10].map(n => n * power).find(n => n >= rough);
    return Array.from({
      length: Math.ceil(Math.max(1, max) / step) + 1
    }, (_, i) => i * step);
  }
  const Table = props => /*#__PURE__*/store.React.createElement("details", {
    className: "pages-data",
    __source: {
      fileName: _jsxFileName$a,
      lineNumber: 25,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement("summary", {
    __source: {
      fileName: _jsxFileName$a,
      lineNumber: 26,
      columnNumber: 5
    }
  }, "Show as table"), /*#__PURE__*/store.React.createElement("table", {
    __source: {
      fileName: _jsxFileName$a,
      lineNumber: 27,
      columnNumber: 5
    }
  }, /*#__PURE__*/store.React.createElement("thead", {
    __source: {
      fileName: _jsxFileName$a,
      lineNumber: 28,
      columnNumber: 7
    }
  }, /*#__PURE__*/store.React.createElement("tr", {
    __source: {
      fileName: _jsxFileName$a,
      lineNumber: 29,
      columnNumber: 9
    }
  }, props.head.map(name => /*#__PURE__*/store.React.createElement("th", {
    key: name,
    scope: "col",
    __source: {
      fileName: _jsxFileName$a,
      lineNumber: 31,
      columnNumber: 13
    }
  }, name)))), /*#__PURE__*/store.React.createElement("tbody", {
    __source: {
      fileName: _jsxFileName$a,
      lineNumber: 37,
      columnNumber: 7
    }
  }, props.rows.map(([name, ...cells], i) => /*#__PURE__*/store.React.createElement("tr", {
    key: i,
    __source: {
      fileName: _jsxFileName$a,
      lineNumber: 39,
      columnNumber: 11
    }
  }, /*#__PURE__*/store.React.createElement("th", {
    scope: "row",
    __source: {
      fileName: _jsxFileName$a,
      lineNumber: 40,
      columnNumber: 13
    }
  }, name), cells.map((cell, j) => /*#__PURE__*/store.React.createElement("td", {
    key: j,
    __source: {
      fileName: _jsxFileName$a,
      lineNumber: 42,
      columnNumber: 15
    }
  }, typeof cell === "number" ? number$1.format(cell) : cell)))))));
  const HEIGHT$1 = 200;
  const TOP = 12;
  const BOTTOM = 24;
  const LEFT = 44;
  const RIGHT = 48;
  function LineChart(props) {
    const {
      title,
      labels,
      series
    } = props;
    const [ref, width] = useWidth();
    const [active, setActive] = store.reactExports.useState(null);
    const known = Math.max(...series.map(s => s.values.length));
    const ticks = ticksFor(Math.max(0, ...series.flatMap(s => s.values)));
    const top = ticks[ticks.length - 1];
    const x = i => LEFT + i / Math.max(1, labels.length - 1) * (width - LEFT - RIGHT);
    const y = value => HEIGHT$1 - BOTTOM - value / top * (HEIGHT$1 - TOP - BOTTOM);
    const every = Math.ceil(labels.length / Math.max(1, Math.floor((width - LEFT - RIGHT) / 70)));
    const at = active === null || !known ? null : Math.min(active, known - 1);
    const ends = series.map(s => y(s.values[s.values.length - 1] ?? 0));
    const roomForEnds = Math.abs(ends[0] - ends[1]) >= 14;
    const onPointerMove = e => {
      const left = e.clientX - e.currentTarget.getBoundingClientRect().left;
      const step = (width - LEFT - RIGHT) / Math.max(1, labels.length - 1);
      setActive(Math.max(0, Math.min(known - 1, Math.round((left - LEFT) / step))));
    };
    const onKeyDown = e => {
      const from = at ?? known - 1;
      const next = {
        ArrowLeft: from - 1,
        ArrowRight: from + 1,
        Home: 0,
        End: known - 1
      }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      setActive(Math.max(0, Math.min(known - 1, next)));
    };
    return /*#__PURE__*/store.React.createElement("figure", {
      className: "pages-chart",
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 92,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("figcaption", {
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 93,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("h2", {
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 94,
        columnNumber: 9
      }
    }, title), /*#__PURE__*/store.React.createElement("span", {
      className: "pages-legend",
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 95,
        columnNumber: 9
      }
    }, series.map((s, i) => /*#__PURE__*/store.React.createElement("span", {
      key: s.name,
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 97,
        columnNumber: 13
      }
    }, /*#__PURE__*/store.React.createElement("i", {
      className: `pages-line-key pages-series-${i}`,
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 98,
        columnNumber: 15
      }
    }), " ", s.name)))), /*#__PURE__*/store.React.createElement("div", {
      ref: ref,
      className: "pages-plot",
      role: "group",
      tabIndex: 0,
      "aria-label": `${title}, line chart. Use the arrow keys to read values, or the table below.`,
      onFocus: () => setActive(now => now ?? known - 1),
      onBlur: () => setActive(null),
      onKeyDown: onKeyDown,
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 103,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("svg", {
      width: width,
      height: HEIGHT$1,
      "aria-hidden": "true",
      onPointerMove: onPointerMove,
      onPointerLeave: () => setActive(null),
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 113,
        columnNumber: 9
      }
    }, ticks.map(tick => /*#__PURE__*/store.React.createElement("g", {
      key: tick,
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 121,
        columnNumber: 13
      }
    }, /*#__PURE__*/store.React.createElement("line", {
      className: "pages-grid",
      x1: LEFT,
      x2: width - RIGHT,
      y1: y(tick),
      y2: y(tick),
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 122,
        columnNumber: 15
      }
    }), /*#__PURE__*/store.React.createElement("text", {
      x: LEFT - 8,
      y: y(tick) + 4,
      textAnchor: "end",
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 123,
        columnNumber: 15
      }
    }, number$1.format(tick)))), labels.map((label, i) => i % every ? null : /*#__PURE__*/store.React.createElement("text", {
      key: i,
      x: x(i),
      y: HEIGHT$1 - 6,
      textAnchor: "middle",
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 130,
        columnNumber: 15
      }
    }, label)), at !== null && /*#__PURE__*/store.React.createElement("line", {
      className: "pages-crosshair",
      x1: x(at),
      x2: x(at),
      y1: TOP,
      y2: HEIGHT$1 - BOTTOM,
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 136,
        columnNumber: 13
      }
    }), series.map(({
      name,
      values
    }, i) => {
      const last = values.length - 1;
      const dot = at ?? last;
      if (last < 0) return null;
      return /*#__PURE__*/store.React.createElement("g", {
        key: name,
        className: `pages-series-${i}`,
        __source: {
          fileName: _jsxFileName$a,
          lineNumber: 143,
          columnNumber: 15
        }
      }, /*#__PURE__*/store.React.createElement("polyline", {
        points: values.map((value, j) => `${x(j)},${y(value)}`).join(" "),
        __source: {
          fileName: _jsxFileName$a,
          lineNumber: 144,
          columnNumber: 17
        }
      }), values[dot] !== undefined && /*#__PURE__*/store.React.createElement("circle", {
        cx: x(dot),
        cy: y(values[dot]),
        r: "4",
        __source: {
          fileName: _jsxFileName$a,
          lineNumber: 145,
          columnNumber: 47
        }
      }), roomForEnds && /*#__PURE__*/store.React.createElement("text", {
        x: x(last) + 9,
        y: ends[i] + 4,
        __source: {
          fileName: _jsxFileName$a,
          lineNumber: 147,
          columnNumber: 19
        }
      }, number$1.format(values[last])));
    })), at !== null && /*#__PURE__*/store.React.createElement("div", {
      className: "pages-tooltip",
      role: "status",
      style: x(at) < width / 2 ? {
        left: x(at) + 12
      } : {
        right: width - x(at) + 12
      },
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 156,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 161,
        columnNumber: 13
      }
    }, labels[at]), series.map((s, i) => /*#__PURE__*/store.React.createElement("span", {
      key: s.name,
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 163,
        columnNumber: 15
      }
    }, /*#__PURE__*/store.React.createElement("i", {
      className: `pages-line-key pages-series-${i}`,
      "aria-hidden": "true",
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 164,
        columnNumber: 17
      }
    }), " ", /*#__PURE__*/store.React.createElement("b", {
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 165,
        columnNumber: 17
      }
    }, number$1.format(s.values[at] ?? 0)), " ", s.name.toLowerCase())))), /*#__PURE__*/store.React.createElement(Table, {
      head: ["Date", ...series.map(s => s.name)],
      rows: labels.slice(0, known).map((label, i) => [label, ...series.map(s => s.values[i] ?? 0)]),
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 171,
        columnNumber: 7
      }
    }));
  }
  const ROW = 28;
  const BAR = 14;
  const NAMES = 132;
  function BarChart(props) {
    const {
      title,
      rows,
      empty
    } = props;
    const [ref, width] = useWidth();
    const [active, setActive] = store.reactExports.useState(null);
    const max = Math.max(1, ...rows.map(row => row.count));
    const total = props.total ?? rows.reduce((sum, row) => sum + row.count, 0);
    const room = width - NAMES - 60;
    const share = count => `${total ? Math.round(count / total * 100) : 0}%`;
    return /*#__PURE__*/store.React.createElement("figure", {
      className: "pages-chart",
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 199,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("figcaption", {
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 200,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("h2", {
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 201,
        columnNumber: 9
      }
    }, title)), /*#__PURE__*/store.React.createElement("div", {
      ref: ref,
      className: "pages-plot",
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 203,
        columnNumber: 7
      }
    }, !rows.length && /*#__PURE__*/store.React.createElement("p", {
      className: "pages-note",
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 204,
        columnNumber: 26
      }
    }, empty), /*#__PURE__*/store.React.createElement("svg", {
      width: width,
      height: rows.length * ROW + 4,
      role: "list",
      "aria-label": `${title}, bar chart`,
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 205,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("line", {
      className: "pages-grid",
      x1: NAMES,
      x2: NAMES,
      y1: 0,
      y2: rows.length * ROW,
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 206,
        columnNumber: 11
      }
    }), rows.map(({
      key,
      name,
      count
    }, i) => {
      const length = count / max * room;
      const end = Math.min(4, length);
      return /*#__PURE__*/store.React.createElement("g", {
        key: key,
        role: "listitem",
        tabIndex: 0,
        "aria-label": `${name}: ${number$1.format(count)}, ${share(count)}`,
        className: "pages-bar",
        transform: `translate(0 ${i * ROW})`,
        onPointerEnter: () => setActive(key),
        onPointerLeave: () => setActive(null),
        onFocus: () => setActive(key),
        onBlur: () => setActive(null),
        __source: {
          fileName: _jsxFileName$a,
          lineNumber: 211,
          columnNumber: 15
        }
      }, /*#__PURE__*/store.React.createElement("rect", {
        className: "pages-hit",
        width: width,
        height: ROW,
        rx: "4",
        __source: {
          fileName: _jsxFileName$a,
          lineNumber: 223,
          columnNumber: 17
        }
      }), /*#__PURE__*/store.React.createElement("text", {
        x: NAMES - 10,
        y: ROW / 2 + 4,
        textAnchor: "end",
        __source: {
          fileName: _jsxFileName$a,
          lineNumber: 224,
          columnNumber: 17
        }
      }, name.length > 18 ? `${name.slice(0, 17)}…` : name), /*#__PURE__*/store.React.createElement("path", {
        d: `M${NAMES} ${(ROW - BAR) / 2}h${length - end}q${end} 0 ${end} ${end}v${BAR - 2 * end}q0 ${end} ${-end} ${end}h${end - length}z`,
        __source: {
          fileName: _jsxFileName$a,
          lineNumber: 227,
          columnNumber: 17
        }
      }), /*#__PURE__*/store.React.createElement("text", {
        className: "pages-value",
        x: NAMES + length + 8,
        y: ROW / 2 + 4,
        __source: {
          fileName: _jsxFileName$a,
          lineNumber: 230,
          columnNumber: 17
        }
      }, number$1.format(count), active === key && /*#__PURE__*/store.React.createElement("tspan", {
        className: "pages-share",
        __source: {
          fileName: _jsxFileName$a,
          lineNumber: 232,
          columnNumber: 38
        }
      }, " ", share(count))));
    }))), rows.length > 0 && /*#__PURE__*/store.React.createElement(Table, {
      head: ["Name", "Issues", "Share"],
      rows: rows.map(row => [row.name, row.count, share(row.count)]),
      __source: {
        fileName: _jsxFileName$a,
        lineNumber: 240,
        columnNumber: 9
      }
    }));
  }
  const Stat$1 = ({
    label,
    children
  }) => /*#__PURE__*/store.React.createElement("div", {
    className: "pages-stat",
    __source: {
      fileName: _jsxFileName$a,
      lineNumber: 250,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement("dt", {
    __source: {
      fileName: _jsxFileName$a,
      lineNumber: 251,
      columnNumber: 5
    }
  }, label), /*#__PURE__*/store.React.createElement("dd", {
    __source: {
      fileName: _jsxFileName$a,
      lineNumber: 252,
      columnNumber: 5
    }
  }, children));

  var _jsxFileName$9 = "demo/workspace/pages/Cycles.tsx";
  const DAY = 86_400_000;
  const STATES = ["current", "upcoming", "past"];
  const TITLES$1 = {
    current: "Current",
    upcoming: "Upcoming",
    past: "Past"
  };

  /** The end is the moment the next cycle starts, so the last day is the one before. */
  const dates = ({
    start,
    end
  }) => `${formatDate(start)} to ${formatDate(end - DAY)}`;
  const points = ({
    progress
  }) => `${progress.done} of ${progress.total} points`;
  const CyclesPage = ({
    team
  }) => /*#__PURE__*/store.React.createElement(Cycles, {
    key: team,
    team: team,
    __source: {
      fileName: _jsxFileName$9,
      lineNumber: 20,
      columnNumber: 59
    }
  });
  function Cycles({
    team
  }) {
    const cycles = useSelect("cycles", team);
    const inState = state => {
      const found = (cycles ?? []).filter(cycle => cycle.state === state);
      return state === "past" ? found.reverse() : found;
    };
    return /*#__PURE__*/store.React.createElement("div", {
      className: "pages-page",
      __source: {
        fileName: _jsxFileName$9,
        lineNumber: 29,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement(PageHead, {
      title: "Cycles",
      __source: {
        fileName: _jsxFileName$9,
        lineNumber: 30,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(TeamPicker, {
      value: team,
      onChange: next => navigate({
        page: "cycles",
        team: next
      }),
      __source: {
        fileName: _jsxFileName$9,
        lineNumber: 31,
        columnNumber: 9
      }
    })), !cycles && /*#__PURE__*/store.React.createElement("p", {
      className: "pages-note",
      __source: {
        fileName: _jsxFileName$9,
        lineNumber: 33,
        columnNumber: 19
      }
    }, "Loading cycles"), cycles && !cycles.length && /*#__PURE__*/store.React.createElement(EmptyState, {
      title: "This team has no cycles",
      __source: {
        fileName: _jsxFileName$9,
        lineNumber: 34,
        columnNumber: 36
      }
    }), STATES.map(state => {
      const found = inState(state);
      if (!found.length) return null;
      return /*#__PURE__*/store.React.createElement("section", {
        key: state,
        "aria-labelledby": `pages-${state}`,
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 39,
          columnNumber: 11
        }
      }, /*#__PURE__*/store.React.createElement("h2", {
        className: "pages-group",
        id: `pages-${state}`,
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 40,
          columnNumber: 13
        }
      }, TITLES$1[state], " ", /*#__PURE__*/store.React.createElement("span", {
        className: "pages-muted",
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 41,
          columnNumber: 31
        }
      }, found.length)), /*#__PURE__*/store.React.createElement("ul", {
        className: "pages-cycles",
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 43,
          columnNumber: 13
        }
      }, found.map(cycle => /*#__PURE__*/store.React.createElement("li", {
        key: cycle.id,
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 45,
          columnNumber: 17
        }
      }, /*#__PURE__*/store.React.createElement("a", {
        href: href({
          page: "cycle",
          id: cycle.id
        }),
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 46,
          columnNumber: 19
        }
      }, /*#__PURE__*/store.React.createElement("b", {
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 47,
          columnNumber: 21
        }
      }, cycle.name), /*#__PURE__*/store.React.createElement("span", {
        className: "pages-muted",
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 48,
          columnNumber: 21
        }
      }, dates(cycle)), /*#__PURE__*/store.React.createElement("span", {
        className: "pages-muted pages-number",
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 49,
          columnNumber: 21
        }
      }, points(cycle)), /*#__PURE__*/store.React.createElement(ProgressCell, {
        progress: cycle.progress,
        label: `${cycle.name} progress`,
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 50,
          columnNumber: 21
        }
      }))))));
    }));
  }
  const CyclePage = ({
    id
  }) => /*#__PURE__*/store.React.createElement(Cycle, {
    key: id,
    id: id,
    __source: {
      fileName: _jsxFileName$9,
      lineNumber: 62,
      columnNumber: 54
    }
  });
  function Cycle({
    id
  }) {
    const cycle = useSelect("cycle", id);
    const phase = useSelect("status")?.phase;
    const {
      teams
    } = useDirectory();
    const [view, setView] = useView({
      type: "cycle",
      id
    });
    if (cycle === undefined || !cycle && phase !== "ready") {
      return /*#__PURE__*/store.React.createElement("p", {
        className: "pages-note",
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 70,
          columnNumber: 12
        }
      }, "Loading cycle");
    }
    if (!cycle) {
      return /*#__PURE__*/store.React.createElement(EmptyState, {
        title: "Cycle not found",
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 74,
          columnNumber: 7
        }
      }, /*#__PURE__*/store.React.createElement("a", {
        href: href({
          page: "inbox"
        }),
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 75,
          columnNumber: 9
        }
      }, "Go to the inbox"));
    }
    const {
      name,
      start,
      end,
      team,
      burnup,
      progress,
      state
    } = cycle;
    const days = Array.from({
      length: Math.round((end - start) / DAY)
    }, (_, i) => formatDate(start + i * DAY));
    return /*#__PURE__*/store.React.createElement(Embedded, {
      title: `${teams[team]?.name ?? ""} ${name}`,
      actions: /*#__PURE__*/store.React.createElement(CopyLink, {
        route: {
          page: "cycle",
          id
        },
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 86,
          columnNumber: 16
        }
      }),
      summary: /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement("div", {
        className: "pages-summary-row",
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 89,
          columnNumber: 11
        }
      }, /*#__PURE__*/store.React.createElement("a", {
        href: href({
          page: "cycles",
          team
        }),
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 90,
          columnNumber: 13
        }
      }, "All cycles"), /*#__PURE__*/store.React.createElement("span", {
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 91,
          columnNumber: 13
        }
      }, dates(cycle)), /*#__PURE__*/store.React.createElement("span", {
        className: "pages-badge",
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 92,
          columnNumber: 13
        }
      }, TITLES$1[state]), /*#__PURE__*/store.React.createElement(ProgressCell, {
        progress: progress,
        label: `${name} progress`,
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 93,
          columnNumber: 13
        }
      }), /*#__PURE__*/store.React.createElement("span", {
        className: "pages-muted",
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 94,
          columnNumber: 13
        }
      }, points(cycle), " done, ", progress.started, " started")), burnup.length > 0 ? /*#__PURE__*/store.React.createElement(LineChart, {
        title: "Points by day",
        labels: days,
        series: [{
          name: "Scope",
          values: burnup.map(day => day.scope)
        }, {
          name: "Done",
          values: burnup.map(day => day.done)
        }],
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 99,
          columnNumber: 13
        }
      }) : /*#__PURE__*/store.React.createElement("p", {
        className: "pages-muted",
        __source: {
          fileName: _jsxFileName$9,
          lineNumber: 108,
          columnNumber: 13
        }
      }, "The chart starts with the cycle, on ", formatDate(start), ".")),
      __source: {
        fileName: _jsxFileName$9,
        lineNumber: 84,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement(IssuesView, {
      view: view,
      onChange: setView,
      title: "Issues",
      __source: {
        fileName: _jsxFileName$9,
        lineNumber: 113,
        columnNumber: 7
      }
    }));
  }

  var _jsxFileName$8 = "demo/workspace/pages/Insights.tsx";
  const InsightsPage = ({
    team
  }) => /*#__PURE__*/store.React.createElement(Insights, {
    key: team,
    team: team,
    __source: {
      fileName: _jsxFileName$8,
      lineNumber: 8,
      columnNumber: 68
    }
  });
  function Insights({
    team
  }) {
    const insights = useSelect("insights", team);
    const sum = field => (insights?.weekly ?? []).reduce((total, week) => total + week[field], 0).toLocaleString();
    return /*#__PURE__*/store.React.createElement("div", {
      className: "pages-page",
      __source: {
        fileName: _jsxFileName$8,
        lineNumber: 15,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement(PageHead, {
      title: "Insights",
      __source: {
        fileName: _jsxFileName$8,
        lineNumber: 16,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(TeamFilter, {
      team: team,
      onChange: next => navigate({
        page: "insights",
        team: next
      }),
      __source: {
        fileName: _jsxFileName$8,
        lineNumber: 17,
        columnNumber: 9
      }
    })), !insights ? /*#__PURE__*/store.React.createElement("p", {
      className: "pages-note",
      __source: {
        fileName: _jsxFileName$8,
        lineNumber: 20,
        columnNumber: 9
      }
    }, "Loading insights") : /*#__PURE__*/store.React.createElement("div", {
      className: "pages-insights",
      __source: {
        fileName: _jsxFileName$8,
        lineNumber: 22,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("dl", {
      className: "pages-stats",
      __source: {
        fileName: _jsxFileName$8,
        lineNumber: 23,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(Stat$1, {
      label: "Open issues",
      __source: {
        fileName: _jsxFileName$8,
        lineNumber: 24,
        columnNumber: 13
      }
    }, insights.open.toLocaleString()), /*#__PURE__*/store.React.createElement(Stat$1, {
      label: "Created in 12 weeks",
      __source: {
        fileName: _jsxFileName$8,
        lineNumber: 25,
        columnNumber: 13
      }
    }, sum("created")), /*#__PURE__*/store.React.createElement(Stat$1, {
      label: "Completed in 12 weeks",
      __source: {
        fileName: _jsxFileName$8,
        lineNumber: 26,
        columnNumber: 13
      }
    }, sum("completed")), /*#__PURE__*/store.React.createElement(Stat$1, {
      label: "Median cycle time",
      __source: {
        fileName: _jsxFileName$8,
        lineNumber: 27,
        columnNumber: 13
      }
    }, insights.cycleDays.toLocaleString(undefined, {
      maximumFractionDigits: 1
    }), " ", insights.cycleDays === 1 ? "day" : "days")), /*#__PURE__*/store.React.createElement(LineChart, {
      title: "Issues created and completed per week",
      labels: insights.weekly.map(week => formatDate(week.at)),
      series: [{
        name: "Created",
        values: insights.weekly.map(week => week.created)
      }, {
        name: "Completed",
        values: insights.weekly.map(week => week.completed)
      }],
      __source: {
        fileName: _jsxFileName$8,
        lineNumber: 32,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement("div", {
      className: "pages-columns",
      __source: {
        fileName: _jsxFileName$8,
        lineNumber: 40,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(BarChart, {
      title: "All issues by status",
      rows: insights.byStatus,
      empty: "No issues",
      __source: {
        fileName: _jsxFileName$8,
        lineNumber: 41,
        columnNumber: 13
      }
    }), /*#__PURE__*/store.React.createElement(BarChart, {
      title: "All issues by priority",
      rows: insights.byPriority,
      empty: "No issues",
      __source: {
        fileName: _jsxFileName$8,
        lineNumber: 42,
        columnNumber: 13
      }
    }), /*#__PURE__*/store.React.createElement(BarChart, {
      title: "Most open issues by assignee",
      rows: insights.byAssignee,
      total: insights.open,
      empty: "No open issues are assigned",
      __source: {
        fileName: _jsxFileName$8,
        lineNumber: 43,
        columnNumber: 13
      }
    }))));
  }

  // The math behind the pane. Pure, so it runs in the tests.

  const BUCKET_MS = 100;
  const WINDOW_MS = 30_000;
  /** Spreads a frame over the buckets it was on screen for, and forgets those older than the window. */
  function addFrame(buckets, end, ms, mode, dropped) {
    const last = Math.floor(end / BUCKET_MS);
    const oldest = last - WINDOW_MS / BUCKET_MS;
    for (let index = Math.max(oldest, Math.floor((end - ms) / BUCKET_MS)); index <= last; index++) {
      const overlap = Math.min(end, (index + 1) * BUCKET_MS) - Math.max(end - ms, index * BUCKET_MS);
      if (overlap <= 0) continue;
      let bucket = buckets[buckets.length - 1];
      if (bucket?.index !== index) {
        bucket = {
          index,
          worst: 0,
          frames: 0,
          covered: 0,
          dropped: 0,
          mode
        };
        buckets.push(bucket);
      }
      bucket.worst = Math.max(bucket.worst, ms);
      bucket.frames += overlap / ms;
      bucket.covered += overlap;
      bucket.mode = mode;
      if (index === last) bucket.dropped += dropped;
    }
    while (buckets[0] && buckets[0].index < oldest) buckets.shift();
  }

  /** Frames per second over the last `count` buckets, or null when nothing was measured in them. */
  function fpsOf(buckets, count, now) {
    const from = Math.floor(now / BUCKET_MS) - count;
    let frames = 0;
    let covered = 0;
    for (let i = buckets.length - 1; i >= 0 && buckets[i].index >= from; i--) {
      frames += buckets[i].frames;
      covered += buckets[i].covered;
    }
    return covered ? frames * 1000 / covered : null;
  }

  /** Nearest rank, with `p` from 0 to 1. */
  function percentile(values, p) {
    const sorted = Float64Array.from(values).sort();
    return sorted[Math.max(0, Math.ceil(p * sorted.length) - 1)] ?? null;
  }

  /** The display's refresh rate in Hz, from recent frame times and the rate found before. */
  function refreshRate(frames, previous) {
    if (frames.length < 30) return previous;
    const base = percentile(frames, 0.25);
    // Dropped frames take at least two refreshes, so they stay out of the average.
    const single = frames.filter(ms => ms < base * 1.5);
    const hz = Math.round(1000 * single.length / single.reduce((sum, ms) => sum + ms, 0));
    if (previous === null || hz > previous * 1.05) return hz;
    // Uneven slow frames mean a busy page. Even ones mean the window moved to a slower display.
    const steady = percentile(frames, 0.95) < base * 1.2;
    return hz < previous * 0.95 && steady ? hz : previous;
  }
  const droppedFrames = (ms, hz) => hz === null ? 0 : Math.max(0, Math.round(ms * hz / 1000) - 1);

  /** How much of the time between `from` and `to` the tasks took, from 0 to 1. */
  function busyShare(tasks, from, to) {
    let busy = 0;
    for (const {
      start,
      ms
    } of tasks) {
      busy += Math.max(0, Math.min(to, start + ms) - Math.max(from, start));
    }
    return to > from ? Math.min(1, busy / (to - from)) : 0;
  }

  /** A round step that splits `max` into at most `count` parts. */
  function tickStep(max, count) {
    const rough = max / count;
    const power = 10 ** Math.floor(Math.log10(rough));
    return power * [1, 2, 5, 10].find(n => n * power >= rough * 0.999);
  }

  // Measures the page into module state, so it costs no renders and survives the remount that comes
  const TICK_MS = 250;
  const RATE_MS = 5_000;
  // shortcut: p95 covers the last 2,000 updates of each mode, keep a histogram if a run needs more.
  const MAX_UPDATES = 2_000;
  const noTotals = () => ({
    ms: 0,
    frames: 0,
    worst: 0,
    blocked: 0,
    updates: [],
    updateCount: 0
  });
  const perMode = create => ({
    main: create(),
    worker: create()
  });
  const totals = {
    session: perMode(noTotals),
    test: perMode(noTotals)
  };
  let loads = {};
  let seenLoad = null;
  /** The longest event of each interaction, by interaction id. */
  let interactions = perMode(() => new Map());
  const buckets = [];
  const switches = [];
  let refreshHz = null;
  /** What the page is doing. Not `ready` while a store loads or is replaced. */
  const page = {
    mode: "worker",
    size: 0,
    ready: false
  };
  let recentFrames = [];
  let longTasks = [];
  let updates = [];
  let samples = [];

  /** Work that started earlier than this belongs to loading, switching, or a hidden tab. */
  let countFrom = 0;
  let testFrom = null;
  const supported = typeof PerformanceObserver === "undefined" ? [] : PerformanceObserver.supportedEntryTypes ?? [];
  const hasLongTasks = supported.includes("longtask");
  const hasInteractions = supported.includes("event") && "interactionId" in PerformanceEventTiming.prototype;
  function countInto(start) {
    if (!page.ready || document.hidden || start < countFrom) return [];
    const session = totals.session[page.mode];
    return testFrom !== null && start >= testFrom ? [session, totals.test[page.mode]] : [session];
  }
  let lastFrame = null;
  function onFrame(at) {
    requestAnimationFrame(onFrame);
    const start = lastFrame;
    lastFrame = document.hidden ? null : at;
    if (start === null || lastFrame === null || at <= start) return;
    const ms = at - start;
    recentFrames.push(ms);
    if (recentFrames.length >= 120 || refreshHz === null && recentFrames.length >= 30) {
      refreshHz = refreshRate(recentFrames, refreshHz);
      recentFrames = [];
    }
    addFrame(buckets, at, ms, page.mode, droppedFrames(ms, refreshHz));
    for (const total of countInto(start)) {
      total.ms += ms;
      total.frames++;
      total.worst = Math.max(total.worst, ms);
    }
  }
  const listeners = new Set();
  const notify = () => listeners.forEach(listener => listener());

  /** Renders the component about four times a second. */
  function useTick() {
    const [, tick] = store.reactExports.useReducer(n => n + 1, 0);
    store.reactExports.useEffect(() => {
      listeners.add(tick);
      return () => void listeners.delete(tick);
    }, []);
  }
  function onTick() {
    if (document.hidden) return;
    const at = performance.now();
    const {
      reducerMs,
      selectorMs,
      slowest,
      loadMs
    } = stats;
    const before = samples[samples.length - 1];
    const worked = before?.reducerMs !== reducerMs || before.selectorMs !== selectorMs;
    samples.push({
      at,
      reducerMs,
      selectorMs,
      slowest: worked ? slowest : null
    });
    samples = samples.filter(sample => sample.at >= at - RATE_MS);
    updates = updates.filter(update => update.at >= at - WINDOW_MS);
    longTasks = longTasks.filter(task => task.start + task.ms >= at - WINDOW_MS);
    while (switches[0] && switches[0].at < at - WINDOW_MS) switches.shift();
    if (page.ready && loadMs !== null && loadMs !== seenLoad) {
      seenLoad = loadMs;
      loads[page.mode] = loadMs;
    }
    notify();
  }
  let started = false;
  function startCollector() {
    if (started) return;
    started = true;
    requestAnimationFrame(onFrame);
    setInterval(onTick, TICK_MS);
    document.addEventListener("visibilitychange", () => {
      lastFrame = null;
      recentFrames = [];
      countFrom = performance.now();
    });
    onUpdate(({
      ms,
      mode
    }) => {
      const at = performance.now();
      if (mode !== page.mode || document.hidden) return;
      updates.push({
        at,
        ms
      });
      for (const total of countInto(at - ms)) {
        total.updates[total.updateCount++ % MAX_UPDATES] = ms;
      }
    });
    if (hasLongTasks) {
      new PerformanceObserver(list => {
        for (const {
          startTime,
          duration
        } of list.getEntries()) {
          longTasks.push({
            start: startTime,
            ms: duration
          });
          for (const total of countInto(startTime)) total.blocked += duration - 50;
        }
      }).observe({
        type: "longtask"
      });
    }
    if (hasInteractions) {
      new PerformanceObserver(list => {
        const times = interactions[page.mode];
        if (!page.ready) return;
        for (const entry of list.getEntries()) {
          const id = entry.interactionId;
          if (id && entry.startTime >= countFrom) times.set(id, Math.max(times.get(id) ?? 0, entry.duration));
        }
      }).observe({
        type: "event",
        durationThreshold: 16
      });
    }
  }
  function setPage(mode, size, ready) {
    if (page.size && size !== page.size) reset();
    if (page.size && mode !== page.mode) {
      switches.push({
        at: performance.now(),
        mode
      });
      // The two stores ran on different threads, so their work must not be mixed.
      samples = [];
      updates = [];
    }
    if (ready && !page.ready) countFrom = performance.now();
    Object.assign(page, {
      mode,
      size,
      ready
    });
  }
  function reset() {
    totals.session = perMode(noTotals);
    totals.test = perMode(noTotals);
    interactions = perMode(() => new Map());
    // The store that is running keeps its load time, unless it is being replaced.
    const current = loads[page.mode];
    loads = page.ready && current !== undefined ? {
      [page.mode]: current
    } : {};
    notify();
  }
  function beginTest(mode) {
    totals.test[mode] = noTotals();
    testFrom = performance.now();
  }
  const endTest = () => void (testFrom = null);
  const clearTests = () => void (totals.test = perMode(noTotals));
  const testedMs = mode => totals.test[mode].ms;
  const currentFps = () => fpsOf(buckets, 10, performance.now());
  const droppedInWindow = () => buckets.reduce((sum, bucket) => sum + bucket.dropped, 0);

  /** Undefined means that the browser cannot measure it, and null that there is nothing yet. */

  function compare(source, mode) {
    const {
      ms,
      frames,
      worst,
      blocked,
      updates,
      updateCount
    } = totals[source][mode];
    return {
      fps: ms ? frames * 1000 / ms : null,
      worst: ms ? worst : null,
      blockedPerMinute: !hasLongTasks ? undefined : ms ? blocked * 60_000 / ms : null,
      updateP95: percentile(updates, 0.95),
      updatesPerSecond: ms ? updateCount * 1000 / ms : null,
      loadMs: loads[mode] ?? null,
      measuredMs: ms
    };
  }
  function readStats() {
    const at = performance.now();
    const first = samples[0];
    const last = samples[samples.length - 1];
    const seconds = first && last ? (last.at - first.at) / 1000 : 0;
    // A new store may start its totals over.
    const perSecond = key => seconds ? Math.max(0, last[key] - first[key]) / seconds : null;
    const reducerRate = perSecond("reducerMs");
    const selectorRate = perSecond("selectorMs");
    // Most store runs are too short to be long tasks, but on this thread they keep it busy too.
    const inStore = page.mode === "main" ? ((reducerRate ?? 0) + (selectorRate ?? 0)) / 1000 : 0;
    const slowest = samples.reduce((worst, sample) => sample.slowest && sample.slowest.ms > (worst?.ms ?? 0) ? sample.slowest : worst, null);
    const latencies = updates.map(update => update.ms);
    const taps = [...interactions[page.mode].values()];
    const memory = performance.memory;
    return {
      busy: hasLongTasks ? Math.min(1, Math.max(inStore, busyShare(longTasks, at - RATE_MS, at))) : undefined,
      longTasks: hasLongTasks ? longTasks.length : undefined,
      longestTask: hasLongTasks ? Math.max(0, ...longTasks.map(task => task.ms)) : undefined,
      blocked: hasLongTasks ? longTasks.reduce((sum, task) => sum + task.ms - 50, 0) : undefined,
      interactionP75: hasInteractions ? percentile(taps, 0.75) : undefined,
      interactionWorst: hasInteractions ? percentile(taps, 1) : undefined,
      updateP50: percentile(latencies, 0.5),
      updateP95: percentile(latencies, 0.95),
      reducerRate,
      selectorRate,
      slowest,
      pending: stats.pending,
      skipped: stats.skippedSyncs,
      heap: memory?.usedJSHeapSize,
      nodes: document.getElementsByTagName("*").length,
      loadMs: stats.loadMs
    };
  }

  const MODE_NAMES = {
    main: "Main thread",
    worker: "Worker"
  };
  const number = (value, digits = 0) => value.toLocaleString("en-US", {
    maximumFractionDigits: digits
  });
  const formatMs = ms => `${number(ms, ms < 100 ? 1 : 0)} ms`;
  const formatCount = count => number(count);
  const formatPercent = share => `${number(share * 100)}%`;
  const formatMb = bytes => `${number(bytes / 2 ** 20)} MB`;
  const formatSeconds = ms => ms < 60_000 ? `${number(ms / 1000)} s` : `${number(ms / 60_000, 1)} min`;

  /** Undefined means that the browser cannot measure it, and null that there is nothing yet. */
  function show(value, format) {
    if (value === undefined) return "Not supported";
    return value === null ? "–" : format(value);
  }

  var _jsxFileName$7 = "demo/workspace/perf/Chart.tsx";
  const HEIGHT = 154;
  const PLOT = {
    left: 34,
    right: 8,
    top: 24,
    bottom: 20
  };
  const COLORS = ["--panel", "--border", "--text", "--muted", "--main-store", "--worker-store"];
  const timeOf = bucket => (bucket.index + 0.5) * BUCKET_MS;
  const valueOf = (bucket, series) => series === "frame" ? bucket.worst : bucket.frames * 1000 / bucket.covered;
  function describe(bucket) {
    const dropped = bucket.dropped ? `, ${bucket.dropped} dropped` : "";
    return `${MODE_NAMES[bucket.mode]}${dropped}`;
  }
  const valueText = (bucket, series) => series === "frame" ? `${formatMs(bucket.worst)} frame` : `${Math.round(valueOf(bucket, "fps"))} FPS`;

  /** Worst frame time, or FPS, of each 100 ms over the last 30 seconds. */
  function Chart({
    series
  }) {
    const canvasRef = store.reactExports.useRef(null);
    const readoutRef = store.reactExports.useRef(null);
    /** The pointer stays in place while the data moves, and the keyboard stays on one bucket. */
    const hover = store.reactExports.useRef(null);
    const redraw = store.reactExports.useRef(() => {});
    const [spoken, setSpoken] = store.reactExports.useState("");
    store.reactExports.useEffect(() => {
      const canvas = canvasRef.current;
      const readout = readoutRef.current;
      const context = canvas.getContext("2d");
      let width = 0;
      let colors = {};
      let font = "";

      // Reading styles can force a layout, so only do it when the theme changes.
      const readTheme = () => {
        const style = getComputedStyle(canvas);
        colors = Object.fromEntries(COLORS.map(name => [name, style.getPropertyValue(name).trim()]));
        font = `11px ${style.fontFamily}`;
      };
      const draw = () => {
        if (!width || document.hidden) return;
        const ratio = window.devicePixelRatio || 1;
        const pixels = [Math.round(width * ratio), Math.round(HEIGHT * ratio)];
        if (canvas.width !== pixels[0] || canvas.height !== pixels[1]) {
          [canvas.width, canvas.height] = pixels;
        }
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        context.clearRect(0, 0, width, HEIGHT);
        context.font = font;
        context.textBaseline = "middle";
        const now = performance.now();
        const right = width - PLOT.right;
        const bottom = HEIGHT - PLOT.bottom;
        const shown = buckets.filter(bucket => timeOf(bucket) >= now - WINDOW_MS);
        const budget = refreshHz && 1000 / refreshHz;
        let top;
        let ticks;
        if (series === "fps") {
          const highest = refreshHz ?? Math.max(30, ...shown.map(b => valueOf(b, "fps")));
          top = highest * 1.1;
          ticks = [0, Math.round(highest / 2), Math.round(highest)];
        } else {
          const highest = Math.max(20, (budget ?? 0) * 2, ...shown.map(b => b.worst));
          const step = tickStep(highest, 3);
          top = Math.ceil(highest / step) * step;
          ticks = [];
          for (let tick = 0; tick <= top; tick += step) ticks.push(tick);
        }
        const x = at => right - (now - at) / WINDOW_MS * (right - PLOT.left);
        const y = value => bottom - Math.min(value, top) / top * (bottom - PLOT.top);
        const line = (x1, y1, x2, y2) => {
          context.beginPath();
          context.moveTo(x1, y1);
          context.lineTo(x2, y2);
          context.stroke();
        };
        context.lineWidth = 1;
        context.strokeStyle = colors["--border"];
        context.fillStyle = colors["--muted"];
        context.textAlign = "right";
        for (const tick of ticks) {
          const at = Math.round(y(tick)) + 0.5;
          line(PLOT.left, at, right, at);
          context.fillText(tick.toLocaleString("en-US"), PLOT.left - 6, at);
        }
        for (const [seconds, align] of [[30, "left"], [20, "center"], [10, "center"], [0, "right"]]) {
          context.textAlign = align;
          context.fillText(seconds ? `-${seconds} s` : "now", x(now - seconds * 1000), HEIGHT - 8);
        }
        const reference = series === "frame" ? budget : refreshHz;
        if (reference) {
          context.strokeStyle = colors["--muted"];
          context.lineWidth = 1.5;
          context.setLineDash([6, 4]);
          line(PLOT.left, y(reference), right, y(reference));
          context.setLineDash([]);
        }
        context.lineWidth = 1;
        switches.forEach(({
          at,
          mode
        }, i) => {
          const left = x(at);
          if (left < PLOT.left) return;
          context.strokeStyle = context.fillStyle = colors[`--${mode}-store`];
          line(left, 6, left, bottom);
          const name = mode === "main" ? "Main" : "Worker";
          const next = switches[i + 1] ? x(switches[i + 1].at) : right;
          if (left + 12 + context.measureText(name).width > next) return;
          context.beginPath();
          context.arc(left, 7, 4, 0, 2 * Math.PI);
          context.fill();
          context.fillStyle = colors["--text"];
          context.textAlign = "left";
          context.fillText(name, left + 8, 8);
        });
        context.lineWidth = 2;
        context.lineJoin = context.lineCap = "round";
        shown.forEach((bucket, i) => {
          const before = shown[i - 1];
          const joined = before && before.index === bucket.index - 1;
          const [left, height] = [x(timeOf(bucket)), y(valueOf(bucket, series))];
          if (!joined || before.mode !== bucket.mode) {
            if (i) context.stroke();
            context.beginPath();
            context.strokeStyle = colors[`--${bucket.mode}-store`];
            if (joined) context.moveTo(x(timeOf(before)), y(valueOf(before, series)));else context.moveTo(left, height);
          }
          context.lineTo(left, height);
        });
        if (shown.length) context.stroke();
        if (reference) {
          // Drawn last, on a plate, so the line cannot make it unreadable.
          const label = series === "frame" ? `Budget ${formatMs(reference)}` : `Display ${reference} Hz`;
          const size = context.measureText(label).width;
          context.globalAlpha = 0.85;
          context.fillStyle = colors["--panel"];
          context.fillRect(PLOT.left + 2, y(reference) - 16, size + 6, 13);
          context.globalAlpha = 1;
          context.fillStyle = colors["--muted"];
          context.textAlign = "left";
          context.fillText(label, PLOT.left + 5, y(reference) - 9);
        }
        const at = hover.current;
        let picked;
        if (at && "index" in at) picked = shown.find(bucket => bucket.index === at.index);else if (at) {
          const distance = bucket => Math.abs(x(timeOf(bucket)) - at.x);
          for (const bucket of shown) {
            if (distance(bucket) < 6 && (!picked || distance(bucket) < distance(picked))) {
              picked = bucket;
            }
          }
        }
        readout.hidden = !picked;
        if (!picked) return;
        const [left, height] = [x(timeOf(picked)), y(valueOf(picked, series))];
        context.lineWidth = 1;
        context.strokeStyle = colors["--muted"];
        line(left, PLOT.top, left, bottom);
        context.beginPath();
        context.arc(left, height, 5, 0, 2 * Math.PI);
        context.fillStyle = colors[`--${picked.mode}-store`];
        context.fill();
        context.lineWidth = 2;
        context.strokeStyle = colors["--panel"];
        context.stroke();
        readout.dataset.mode = picked.mode;
        readout.children[0].textContent = valueText(picked, series);
        readout.children[1].textContent = `${describe(picked)}, ${((now - timeOf(picked)) / 1000).toFixed(1)} s ago`;
        if (left < width / 2) {
          readout.style.left = `${left + 10}px`;
          readout.style.right = "auto";
        } else {
          readout.style.left = "auto";
          readout.style.right = `${width - left + 10}px`;
        }
      };
      redraw.current = draw;
      readTheme();
      const resized = new ResizeObserver(([entry]) => {
        width = entry.contentRect.width;
        draw();
      });
      resized.observe(canvas);
      const themed = new MutationObserver(() => {
        readTheme();
        draw();
      });
      themed.observe(document.documentElement, {
        attributeFilter: ["data-theme"]
      });
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const timer = setInterval(draw, calm ? 1000 : 100);
      return () => {
        clearInterval(timer);
        resized.disconnect();
        themed.disconnect();
      };
    }, [series]);
    const point = event => {
      hover.current = {
        x: event.clientX - event.currentTarget.getBoundingClientRect().left
      };
      redraw.current();
    };
    const clear = () => {
      hover.current = null;
      redraw.current();
    };
    const step = event => {
      if (event.key === "Escape" && hover.current) {
        event.stopPropagation();
        return clear();
      }
      const by = {
        ArrowLeft: -1,
        ArrowRight: 1
      }[event.key];
      if (!by || !buckets.length) return;
      event.preventDefault();
      const at = hover.current;
      const from = at && "index" in at ? buckets.findIndex(b => b.index === at.index) : -1;
      const next = from < 0 ? buckets.length - 1 : from + by * (event.shiftKey ? 10 : 1);
      const bucket = buckets[Math.max(0, Math.min(buckets.length - 1, next))];
      hover.current = {
        index: bucket.index
      };
      setSpoken(`${valueText(bucket, series)}, ${describe(bucket)}`);
      redraw.current();
    };
    return /*#__PURE__*/store.React.createElement("div", {
      className: "perf-chart",
      __source: {
        fileName: _jsxFileName$7,
        lineNumber: 247,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("canvas", {
      id: "perf-chart",
      ref: canvasRef,
      style: {
        height: HEIGHT
      },
      tabIndex: 0,
      role: "img",
      "aria-label": `Line chart of ${series === "frame" ? "the worst frame time in milliseconds" : "frames per second"} over the last 30 seconds. Left and right arrow keys read the values.`,
      onPointerMove: point,
      onPointerDown: point,
      onPointerLeave: clear,
      onBlur: clear,
      onKeyDown: step,
      __source: {
        fileName: _jsxFileName$7,
        lineNumber: 248,
        columnNumber: 7
      }
    }), /*#__PURE__*/store.React.createElement("div", {
      ref: readoutRef,
      className: "perf-readout",
      hidden: true,
      "aria-hidden": "true",
      __source: {
        fileName: _jsxFileName$7,
        lineNumber: 263,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("strong", {
      __source: {
        fileName: _jsxFileName$7,
        lineNumber: 264,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("span", {
      __source: {
        fileName: _jsxFileName$7,
        lineNumber: 265,
        columnNumber: 9
      }
    })), /*#__PURE__*/store.React.createElement("span", {
      className: "perf-hidden",
      "aria-live": "polite",
      __source: {
        fileName: _jsxFileName$7,
        lineNumber: 267,
        columnNumber: 7
      }
    }, spoken));
  }

  const TEST_MS = 10_000;
  const TEST_RATE = 60;
  const STEP_MS = 250;

  // Different searches, groups, and orders, so that no cached result can answer them.
  const VIEWS = [store.viewOf({
    type: "all"
  }, {
    query: "checkout"
  }), store.viewOf({
    type: "all"
  }, {
    groupBy: "assignee",
    orderBy: "updated"
  }), store.viewOf({
    type: "all"
  }, {
    query: "fix login",
    groupBy: "project"
  }), store.viewOf({
    type: "assigned",
    id: store.ME
  }, {
    groupBy: "priority",
    orderBy: "created"
  }), store.viewOf({
    type: "all"
  }, {
    filters: {
      priority: [1, 2]
    },
    groupBy: "label",
    orderBy: "title"
  }), store.viewOf({
    type: "all"
  }, {
    query: "android",
    groupBy: "none",
    orderBy: "points"
  })];
  let run = null;
  class Cancelled extends Error {}
  async function until(ok) {
    while (!ok()) {
      if (run.cancelled) throw new Cancelled();
      await new Promise(resolve => setTimeout(resolve, 50));
    }
  }

  /** Runs the same load in each mode, then puts back the mode and the live update rate. */
  async function startTest(modes, syncRate) {
    if (run) return;
    const current = run = {
      modes,
      mode: modes[0],
      phase: "loading",
      cancelled: false
    };
    let restore = page.mode;
    if (modes.length > 1) clearTests();
    notify();
    try {
      for (const mode of modes) {
        Object.assign(current, {
          mode,
          phase: "loading"
        });
        notify();
        await until(() => page.ready);
        if (page.mode !== mode) setMode(mode);
        await until(() => page.ready && page.mode === mode);
        // Leave the first render of the new store out of the test.
        const from = performance.now() + 500;
        await until(() => performance.now() >= from);
        setSyncRate(TEST_RATE);
        current.phase = "running";
        beginTest(mode);
        notify();
        await until(() => testedMs(mode) >= TEST_MS || page.mode !== mode);
        endTest();
        setSyncRate(syncRate);
        if (page.mode !== mode) {
          // Someone switched the store elsewhere in the app. That choice wins.
          restore = page.mode;
          break;
        }
      }
    } catch (error) {
      if (!(error instanceof Cancelled)) throw error;
    } finally {
      endTest();
      setSyncRate(syncRate);
      run = null;
      setMode(restore);
      notify();
    }
  }
  function cancelTest() {
    if (run) run.cancelled = true;
    notify();
  }
  const testProgress = () => run?.phase === "running" ? Math.min(1, testedMs(run.mode) / TEST_MS) : 0;

  /** Reads the store the way a busy screen does, but shows nothing. */
  function StressReader() {
    const [step, setStep] = store.reactExports.useState(0);
    store.reactExports.useEffect(() => {
      const timer = setInterval(() => setStep(n => n + 1), STEP_MS);
      return () => clearInterval(timer);
    }, []);
    const view = VIEWS[step % VIEWS.length];
    useSelect("issueList", view, 0, 50);
    useSelect("search", view.query || "search", 20);
    return /*#__PURE__*/store.React.createElement(store.React.Fragment, null);
  }

  const style$4 = document.createElement("style");
  style$4.textContent = ".perf-pane {\n  box-sizing: border-box;\n  position: relative;\n  flex: none;\n  width: 340px;\n  max-width: 100vw;\n  height: 100%;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  border-left: 1px solid var(--border);\n  background: var(--panel);\n  color: var(--text);\n  font: 13px/1.4 var(--font);\n  contain: layout paint style;\n}\n.perf-pane[data-collapsed=\"true\"] {\n  width: 36px;\n  overflow: hidden;\n}\n.perf-pane *,\n.perf-pane *::before {\n  box-sizing: border-box;\n}\n.perf-pane [data-mode=\"main\"] {\n  --mode: var(--main-store);\n}\n.perf-pane [data-mode=\"worker\"] {\n  --mode: var(--worker-store);\n}\n.perf-pane :focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 1px;\n}\n.perf-pane h2,\n.perf-pane h3 {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n}\n.perf-pane section {\n  padding: 12px 14px;\n  border-bottom: 1px solid var(--border);\n}\n.perf-pane section > header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 8px;\n}\n.perf-pane button {\n  font: inherit;\n  color: inherit;\n  cursor: pointer;\n}\n.perf-pane button:disabled,\n.perf-pane [aria-disabled=\"true\"]:is(button, select) {\n  opacity: 0.5;\n  cursor: default;\n}\n.perf-note {\n  margin: 0;\n  color: var(--muted);\n  font-size: 11px;\n}\n.perf-hidden {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n}\n\n.perf-title {\n  position: sticky;\n  top: 0;\n  z-index: 2;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  height: 40px;\n  padding: 0 8px 0 14px;\n  background: var(--panel);\n  border-bottom: 1px solid var(--border);\n}\n.perf-title button {\n  display: grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  border: 0;\n  border-radius: var(--radius);\n  background: none;\n}\n.perf-title button:hover {\n  background: var(--hover);\n}\n\n.perf-segments {\n  display: flex;\n  gap: 2px;\n  padding: 2px;\n  border-radius: var(--radius);\n  background: var(--hover);\n}\n.perf-segments label {\n  position: relative;\n  flex: 1;\n  cursor: pointer;\n}\n.perf-segments input {\n  position: absolute;\n  inset: 0;\n  margin: 0;\n  opacity: 0;\n  cursor: inherit;\n}\n.perf-segments span {\n  display: block;\n  padding: 2px 8px;\n  border-radius: 4px;\n  color: var(--muted);\n  font-size: 12px;\n  text-align: center;\n  white-space: nowrap;\n}\n.perf-segments input:checked + span {\n  background: var(--raised);\n  color: var(--text);\n  box-shadow: 0 0 0 1px var(--border);\n}\n.perf-segments input:focus-visible + span {\n  outline: 2px solid var(--accent);\n  outline-offset: 1px;\n}\n.perf-segments[aria-disabled=\"true\"] label {\n  cursor: default;\n}\n.perf-segments[aria-disabled=\"true\"] input:not(:checked) + span {\n  opacity: 0.5;\n}\n.perf-mode {\n  margin-bottom: 8px;\n}\n.perf-mode span {\n  padding: 6px 8px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.perf-mode small {\n  display: block;\n  color: var(--muted);\n  font: 11px var(--mono);\n}\n.perf-mode input:checked + span {\n  box-shadow: inset 0 0 0 2px var(--mode);\n}\n\n.perf-fps {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.perf-fps > strong {\n  min-width: 76px;\n  font-size: 44px;\n  font-weight: 600;\n  line-height: 1;\n  font-variant-numeric: tabular-nums;\n}\n.perf-fps > div {\n  flex: 1;\n  color: var(--muted);\n  font-size: 12px;\n}\n.perf-meter {\n  height: 8px;\n  margin: 5px 0;\n  overflow: hidden;\n  border-radius: 4px;\n  background: color-mix(in srgb, var(--mode) 20%, var(--panel));\n}\n.perf-meter > div {\n  height: 100%;\n  background: var(--mode);\n  transform-origin: left;\n}\n\n.perf-chart {\n  position: relative;\n}\n.perf-chart canvas {\n  display: block;\n  width: 100%;\n  touch-action: pan-y;\n}\n.perf-readout {\n  position: absolute;\n  top: 20px;\n  max-width: 60%;\n  padding: 5px 8px;\n  border-left: 3px solid var(--mode);\n  border-radius: 4px;\n  background: var(--raised);\n  box-shadow: var(--shadow);\n  font-size: 11px;\n  pointer-events: none;\n}\n.perf-readout strong,\n.perf-readout span {\n  display: block;\n}\n.perf-readout strong {\n  font-size: 13px;\n}\n.perf-readout span {\n  color: var(--muted);\n}\n.perf-legend {\n  display: flex;\n  gap: 14px;\n  margin: 6px 0 0 34px;\n  color: var(--muted);\n  font-size: 11px;\n}\n.perf-legend span::before {\n  content: \"\";\n  display: inline-block;\n  width: 14px;\n  height: 2px;\n  margin-right: 5px;\n  vertical-align: middle;\n  background: var(--mode);\n}\n\n.perf-field {\n  display: grid;\n  grid-template-columns: 90px 1fr auto;\n  align-items: center;\n  gap: 8px;\n  margin-top: 8px;\n}\n.perf-field input {\n  width: 100%;\n  accent-color: var(--accent);\n}\n.perf-field output {\n  min-width: 32px;\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.perf-field select {\n  grid-column: 2 / -1;\n  height: 28px;\n  padding: 0 6px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background: var(--raised);\n  color: inherit;\n  font: inherit;\n}\n.perf-field + .perf-note {\n  margin: 4px 0 0 98px;\n}\n.perf-buttons {\n  display: flex;\n  gap: 8px;\n  margin: 10px 0 8px;\n}\n.perf-buttons button,\n.perf-reset button {\n  height: 28px;\n  padding: 0 10px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background: var(--raised);\n}\n.perf-buttons button {\n  flex: 1;\n}\n.perf-buttons button:hover:not([aria-disabled=\"true\"], :disabled),\n.perf-reset button:hover:not([aria-disabled=\"true\"], :disabled) {\n  background: var(--hover);\n}\n.perf-buttons .perf-primary,\n.perf-buttons .perf-primary:hover:not([aria-disabled=\"true\"], :disabled) {\n  border-color: transparent;\n  background: var(--accent);\n  color: var(--on-accent);\n}\n.perf-pane progress {\n  width: 100%;\n  height: 6px;\n  margin-top: 6px;\n  accent-color: var(--accent);\n}\n\n.perf-pane table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n}\n.perf-pane th,\n.perf-pane td {\n  padding: 4px 0;\n  border-bottom: 1px solid var(--border);\n  text-align: right;\n  font-weight: 400;\n}\n.perf-pane tbody th {\n  color: var(--muted);\n  text-align: left;\n}\n.perf-pane thead th {\n  font-weight: 600;\n}\n.perf-pane thead th::before,\n.perf-key::before {\n  content: \"\";\n  display: inline-block;\n  width: 8px;\n  height: 8px;\n  margin-right: 5px;\n  border-radius: 50%;\n  background: var(--mode);\n}\n.perf-reset {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-top: 8px;\n}\n.perf-reset p {\n  flex: 1;\n}\n\n.perf-pane dl {\n  margin: 4px 0 0;\n}\n.perf-pane dl > div {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  column-gap: 8px;\n  padding: 6px 0;\n}\n.perf-pane dd {\n  margin: 0;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.perf-pane dd.perf-note {\n  width: 100%;\n  font-weight: 400;\n}\n\n.perf-pill {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 10px auto;\n  padding: 10px 4px;\n  border: 1px solid var(--border);\n  border-radius: 14px;\n  background: var(--raised);\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n  writing-mode: vertical-rl;\n}\n.perf-pill:hover {\n  background: var(--hover);\n}\n.perf-pill::before {\n  content: \"\";\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: var(--mode);\n}\n.perf-pill strong {\n  min-height: 52px;\n}\n";
  document.head.append(style$4);

  var _jsxFileName$6 = "demo/workspace/perf/PerfPane.tsx";
  const MODES = ["main", "worker"];
  const COLLAPSED_KEY = "workspace-perf-collapsed";

  // Kept outside React because a new store remounts the app, and the pane with it.
  let collapsedNow = null;
  let seriesNow = "frame";
  let sourceNow = "session";
  let focused = null;
  let scrolled = 0;
  function readCollapsed() {
    if (collapsedNow !== null) return collapsedNow;
    try {
      const saved = localStorage.getItem(COLLAPSED_KEY);
      if (saved) return saved === "true";
    } catch {
      // Storage can be blocked. The pane works without it.
    }
    return window.innerWidth < 1000;
  }

  /** Tells the collector what the page is doing, and runs the stress test's reads. */
  function Background() {
    useTick();
    const {
      mode,
      size,
      switching
    } = useRuntime();
    const phase = useSelect("status")?.phase;
    store.reactExports.useLayoutEffect(() => {
      setPage(mode, size, !switching && phase === "ready");
    }, [mode, size, switching, phase]);
    store.reactExports.useLayoutEffect(() => () => setPage(page.mode, page.size, false), []);
    return run?.phase === "running" ? /*#__PURE__*/store.React.createElement(StressReader, {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 63,
        columnNumber: 37
      }
    }) : null;
  }
  function Segments(props) {
    const {
      name,
      label,
      options,
      value,
      onChange,
      disabled = false
    } = props;
    return /*#__PURE__*/store.React.createElement("div", {
      className: `perf-segments perf-${name}`,
      role: "radiogroup",
      "aria-label": label,
      "aria-disabled": disabled,
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 76,
        columnNumber: 5
      }
    }, options.map(option => /*#__PURE__*/store.React.createElement("label", {
      key: option.value,
      "data-mode": option.value,
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 83,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("input", {
      type: "radio",
      id: `perf-${name}-${option.value}`,
      name: `perf-${name}`,
      checked: option.value === value,
      "aria-disabled": disabled,
      onChange: () => !disabled && onChange(option.value),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 85,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement("span", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 93,
        columnNumber: 11
      }
    }, option.label, option.detail && /*#__PURE__*/store.React.createElement("small", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 95,
        columnNumber: 31
      }
    }, option.detail)))));
  }
  function ModeToggle() {
    useTick();
    const {
      mode,
      switching
    } = useRuntime();
    return /*#__PURE__*/store.React.createElement("section", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 107,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement(Segments, {
      name: "mode",
      label: "Where the Redux store runs",
      options: [{
        value: "main",
        label: "Main thread",
        detail: "react-redux"
      }, {
        value: "worker",
        label: "Worker",
        detail: "react-redux-omt"
      }],
      value: mode,
      onChange: setMode,
      disabled: switching || run !== null,
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 108,
        columnNumber: 7
      }
    }), /*#__PURE__*/store.React.createElement("p", {
      className: "perf-note",
      role: "status",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 119,
        columnNumber: 7
      }
    }, switching ? `Loading the store: ${MODE_NAMES[mode].toLowerCase()}...` : `The Redux store runs ${mode === "main" ? "on the main thread" : "in a web worker"}.`));
  }
  function Fps() {
    useTick();
    const {
      mode
    } = useRuntime();
    const fps = currentFps();
    const share = fps !== null && refreshHz ? Math.min(1, fps / refreshHz) : 0;
    return /*#__PURE__*/store.React.createElement("section", {
      className: "perf-fps",
      "data-mode": mode,
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 134,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("strong", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 135,
        columnNumber: 7
      }
    }, fps === null ? "–" : Math.round(fps)), /*#__PURE__*/store.React.createElement("div", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 136,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 137,
        columnNumber: 9
      }
    }, "FPS", refreshHz ? ` of ${refreshHz}, the display's rate` : ""), /*#__PURE__*/store.React.createElement("div", {
      className: "perf-meter",
      role: "meter",
      "aria-label": "Frames per second",
      "aria-valuemin": 0,
      "aria-valuemax": refreshHz ?? undefined,
      "aria-valuenow": Math.round(fps ?? 0),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 138,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("div", {
      style: {
        transform: `scaleX(${share})`
      },
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 146,
        columnNumber: 11
      }
    })), /*#__PURE__*/store.React.createElement("span", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 148,
        columnNumber: 9
      }
    }, formatCount(droppedInWindow()), " frames dropped in 30 s")));
  }
  function ChartSection() {
    const [series, setSeries] = store.reactExports.useState(seriesNow);
    return /*#__PURE__*/store.React.createElement("section", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 157,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("header", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 158,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("h3", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 159,
        columnNumber: 9
      }
    }, series === "frame" ? "Worst frame time, ms" : "Frames per second"), /*#__PURE__*/store.React.createElement(Segments, {
      name: "series",
      label: "Chart shows",
      options: [{
        value: "frame",
        label: "Frame time"
      }, {
        value: "fps",
        label: "FPS"
      }],
      value: series,
      onChange: value => setSeries(seriesNow = value),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 160,
        columnNumber: 9
      }
    })), /*#__PURE__*/store.React.createElement(Chart, {
      series: series,
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 171,
        columnNumber: 7
      }
    }), /*#__PURE__*/store.React.createElement("p", {
      className: "perf-legend",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 172,
        columnNumber: 7
      }
    }, MODES.map(mode => /*#__PURE__*/store.React.createElement("span", {
      key: mode,
      "data-mode": mode,
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 174,
        columnNumber: 11
      }
    }, MODE_NAMES[mode]))));
  }
  function Load() {
    useTick();
    const {
      size,
      switching,
      syncRate
    } = useRuntime();
    const busy = switching || run !== null;
    const test = modes => {
      sourceNow = "test";
      void startTest(modes, syncRate);
    };
    return /*#__PURE__*/store.React.createElement("section", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 192,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("h3", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 193,
        columnNumber: 7
      }
    }, "Load"), /*#__PURE__*/store.React.createElement("label", {
      className: "perf-field",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 194,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 195,
        columnNumber: 9
      }
    }, "Live updates"), /*#__PURE__*/store.React.createElement("input", {
      id: "perf-rate",
      type: "range",
      min: 0,
      max: 60,
      value: syncRate,
      disabled: run !== null,
      "aria-valuetext": `${syncRate} per second`,
      onChange: event => setSyncRate(Number(event.target.value)),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 196,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("output", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 206,
        columnNumber: 9
      }
    }, syncRate, "/s")), /*#__PURE__*/store.React.createElement("label", {
      className: "perf-field",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 208,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 209,
        columnNumber: 9
      }
    }, "Workspace"), /*#__PURE__*/store.React.createElement("select", {
      id: "perf-size",
      value: size,
      "aria-disabled": busy,
      onChange: event => !busy && setSize(Number(event.target.value)),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 210,
        columnNumber: 9
      }
    }, [...new Set([...store.SIZES, size])].sort((a, b) => a - b).map(option => /*#__PURE__*/store.React.createElement("option", {
      key: option,
      value: option,
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 219,
        columnNumber: 15
      }
    }, formatCount(option), " issues")))), /*#__PURE__*/store.React.createElement("p", {
      className: "perf-note",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 225,
        columnNumber: 7
      }
    }, "A new size loads new data. It clears your edits and the results."), /*#__PURE__*/store.React.createElement("div", {
      className: "perf-buttons",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 226,
        columnNumber: 7
      }
    }, run ? /*#__PURE__*/store.React.createElement("button", {
      id: "perf-test",
      type: "button",
      onClick: cancelTest,
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 228,
        columnNumber: 11
      }
    }, "Cancel test") : /*#__PURE__*/store.React.createElement("button", {
      id: "perf-test",
      type: "button",
      "aria-disabled": busy || !page.ready,
      onClick: () => !busy && page.ready && test([page.mode]),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 236,
        columnNumber: 11
      }
    }, "Run stress test"), /*#__PURE__*/store.React.createElement("button", {
      id: "perf-compare",
      type: "button",
      className: "perf-primary",
      "aria-disabled": busy || !page.ready,
      onClick: () => !busy && page.ready && test(MODES),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 245,
        columnNumber: 9
      }
    }, "Compare both")), /*#__PURE__*/store.React.createElement("p", {
      className: "perf-note",
      role: "status",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 255,
        columnNumber: 7
      }
    }, !run ? "Each test takes about 10 s: 60 live updates a second and a new search or sort four times a second." : `${run.phase === "loading" ? "Preparing" : "Testing"}: ${MODE_NAMES[run.mode].toLowerCase()}${run.modes.length > 1 ? `, ${run.modes.indexOf(run.mode) + 1} of ${run.modes.length}` : ""}`), run && /*#__PURE__*/store.React.createElement("progress", {
      value: testProgress(),
      "aria-label": "Stress test",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 264,
        columnNumber: 15
      }
    }));
  }
  const ROWS = [{
    label: "Average FPS",
    value: row => show(row.fps, fps => fps.toFixed(1))
  }, {
    label: "Worst frame",
    value: row => show(row.worst, formatMs)
  }, {
    label: "Blocked per minute",
    value: row => show(row.blockedPerMinute, formatMs)
  }, {
    label: "Update latency p95",
    value: row => show(row.updateP95, formatMs)
  }, {
    label: "Updates shown per second",
    value: row => show(row.updatesPerSecond, n => n.toFixed(1))
  }, {
    label: "Load time",
    value: row => show(row.loadMs, formatMs)
  }, {
    label: "Time measured",
    value: row => formatSeconds(row.measuredMs)
  }];
  function Comparison() {
    useTick();
    const results = MODES.map(mode => compare(sourceNow, mode));
    return /*#__PURE__*/store.React.createElement("section", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 283,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("header", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 284,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("h3", {
      id: "perf-comparison",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 285,
        columnNumber: 9
      }
    }, "Comparison"), /*#__PURE__*/store.React.createElement(Segments, {
      name: "source",
      label: "Results from",
      options: [{
        value: "session",
        label: "Session"
      }, {
        value: "test",
        label: "Stress test"
      }],
      value: sourceNow,
      onChange: value => {
        sourceNow = value;
        notify();
      },
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 286,
        columnNumber: 9
      }
    })), /*#__PURE__*/store.React.createElement("table", {
      "aria-labelledby": "perf-comparison",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 300,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("thead", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 301,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("tr", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 302,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement("td", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 303,
        columnNumber: 13
      }
    }), MODES.map(mode => /*#__PURE__*/store.React.createElement("th", {
      key: mode,
      scope: "col",
      "data-mode": mode,
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 305,
        columnNumber: 15
      }
    }, MODE_NAMES[mode])))), /*#__PURE__*/store.React.createElement("tbody", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 311,
        columnNumber: 9
      }
    }, ROWS.map(({
      label,
      value
    }) => /*#__PURE__*/store.React.createElement("tr", {
      key: label,
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 313,
        columnNumber: 13
      }
    }, /*#__PURE__*/store.React.createElement("th", {
      scope: "row",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 314,
        columnNumber: 15
      }
    }, label), results.map((row, i) => /*#__PURE__*/store.React.createElement("td", {
      key: MODES[i],
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 316,
        columnNumber: 17
      }
    }, value(row))))))), /*#__PURE__*/store.React.createElement("div", {
      className: "perf-reset",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 322,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("p", {
      className: "perf-note",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 323,
        columnNumber: 9
      }
    }, sourceNow === "test" ? "The last stress test in each mode." : "Everything since the page opened or the last reset.", " ", "Leaves out loading, switching, and hidden time."), /*#__PURE__*/store.React.createElement("button", {
      id: "perf-reset",
      type: "button",
      disabled: run !== null,
      onClick: reset,
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 329,
        columnNumber: 9
      }
    }, "Reset")));
  }
  function Stat({
    label,
    value,
    children
  }) {
    return /*#__PURE__*/store.React.createElement("div", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 339,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("dt", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 340,
        columnNumber: 7
      }
    }, label), /*#__PURE__*/store.React.createElement("dd", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 341,
        columnNumber: 7
      }
    }, value), /*#__PURE__*/store.React.createElement("dd", {
      className: "perf-note",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 342,
        columnNumber: 7
      }
    }, children));
  }
  function Stats() {
    useTick();
    const {
      mode
    } = useRuntime();
    const s = readStats();
    const work = s.reducerRate === null || s.selectorRate === null ? null : s.reducerRate + s.selectorRate;
    return /*#__PURE__*/store.React.createElement("section", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 354,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("h3", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 355,
        columnNumber: 7
      }
    }, "Live statistics"), /*#__PURE__*/store.React.createElement("dl", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 356,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(Stat, {
      label: "Main thread busy, at least",
      value: show(s.busy, formatPercent),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 357,
        columnNumber: 9
      }
    }, "Share of the last 5 s in tasks over 50 ms, or in the store when it runs here. Browsers do not report shorter tasks."), /*#__PURE__*/store.React.createElement(Stat, {
      label: "Blocked time, 30 s",
      value: show(s.blocked, formatMs),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 361,
        columnNumber: 9
      }
    }, "The part of each long task past 50 ms, when the page cannot answer you."), /*#__PURE__*/store.React.createElement(Stat, {
      label: "Long tasks, 30 s",
      value: s.longTasks ? `${s.longTasks}, longest ${formatMs(s.longestTask)}` : show(s.longTasks, formatCount),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 364,
        columnNumber: 9
      }
    }, "Main thread work that ran for 50 ms or more without a pause."), /*#__PURE__*/store.React.createElement(Stat, {
      label: "Interaction latency",
      value: s.interactionP75 ? `p75 ${formatMs(s.interactionP75)}, worst ${formatMs(s.interactionWorst)}` : show(s.interactionP75, formatMs),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 372,
        columnNumber: 9
      }
    }, "From a click or key to the next paint, in this mode. Leaves out those under 16 ms."), /*#__PURE__*/store.React.createElement(Stat, {
      label: "Update latency, 30 s",
      value: s.updateP50 === null ? show(null, formatMs) : `p50 ${formatMs(s.updateP50)}, p95 ${formatMs(s.updateP95)}`,
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 382,
        columnNumber: 9
      }
    }, "From an update being due to the paint that shows it. Skipped updates count until the next one shows."), /*#__PURE__*/store.React.createElement(Stat, {
      label: "Store work per second",
      value: /*#__PURE__*/store.React.createElement("span", {
        className: "perf-key",
        "data-mode": mode,
        __source: {
          fileName: _jsxFileName$6,
          lineNumber: 395,
          columnNumber: 13
        }
      }, show(work, formatMs), " ", mode === "main" ? "on the main thread" : "in the worker"),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 392,
        columnNumber: 9
      }
    }, "Reducers ", show(s.reducerRate, formatMs), ", selectors ", show(s.selectorRate, formatMs), ".", mode === "main" ? " It takes time from rendering." : " It leaves the page free."), /*#__PURE__*/store.React.createElement(Stat, {
      label: "Slowest store run, 5 s",
      value: s.slowest ? `${s.slowest.name}, ${formatMs(s.slowest.ms)}` : "–",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 403,
        columnNumber: 9
      }
    }, "The longest single reducer or selector run."), /*#__PURE__*/store.React.createElement(Stat, {
      label: "Updates waiting",
      value: formatCount(s.pending),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 409,
        columnNumber: 9
      }
    }, "Sent to the store, but not on screen yet."), /*#__PURE__*/store.React.createElement(Stat, {
      label: "Live updates skipped",
      value: formatCount(s.skipped),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 412,
        columnNumber: 9
      }
    }, "Teammates' updates dropped because the store was behind, in either mode, since the page opened."), /*#__PURE__*/store.React.createElement(Stat, {
      label: "Main thread memory",
      value: show(s.heap, formatMb),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 416,
        columnNumber: 9
      }
    }, "JavaScript heap of the page only. A worker's memory is not in it."), /*#__PURE__*/store.React.createElement(Stat, {
      label: "DOM nodes",
      value: formatCount(s.nodes),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 419,
        columnNumber: 9
      }
    }, "Elements on the page. The two modes render the same ones."), /*#__PURE__*/store.React.createElement(Stat, {
      label: "Last load",
      value: show(s.loadMs, formatMs),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 422,
        columnNumber: 9
      }
    }, "From asking for the workspace until it was ready.")));
  }
  function Pill({
    onOpen
  }) {
    useTick();
    const {
      mode,
      switching
    } = useRuntime();
    const fps = currentFps();
    const text = switching ? "Loading" : `${fps === null ? "–" : Math.round(fps)} FPS`;
    return /*#__PURE__*/store.React.createElement("button", {
      id: "perf-open",
      type: "button",
      className: "perf-pill",
      "data-mode": mode,
      "aria-expanded": false,
      "aria-label": `Open the performance pane. ${MODE_NAMES[mode]}, ${text}`,
      onClick: onOpen,
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 436,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 445,
        columnNumber: 7
      }
    }, MODE_NAMES[mode]), /*#__PURE__*/store.React.createElement("strong", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 446,
        columnNumber: 7
      }
    }, text));
  }
  function PerfPane() {
    const [collapsed, setCollapsed] = store.reactExports.useState(readCollapsed);
    const ref = store.reactExports.useRef(null);
    store.reactExports.useEffect(startCollector, []);

    // A new store remounts the app, so put the scroll position and the focus back.
    store.reactExports.useLayoutEffect(() => {
      ref.current.scrollTop = scrolled;
      if (focused && document.activeElement === document.body) {
        document.getElementById(focused)?.focus({
          preventScroll: true
        });
      }
    }, []);
    const collapse = value => {
      collapsedNow = value;
      setCollapsed(value);
      focused = value ? "perf-open" : "perf-close";
      try {
        localStorage.setItem(COLLAPSED_KEY, String(value));
      } catch {
        // Storage can be blocked. The pane works without it.
      }
    };
    const toggled = store.reactExports.useRef(collapsed);
    store.reactExports.useEffect(() => {
      if (toggled.current === collapsed) return;
      toggled.current = collapsed;
      document.getElementById(collapsed ? "perf-open" : "perf-close")?.focus();
    }, [collapsed]);
    return /*#__PURE__*/store.React.createElement("aside", {
      ref: ref,
      className: "perf-pane",
      "data-collapsed": collapsed,
      "aria-label": "Performance",
      onScroll: event => void (scrolled = event.currentTarget.scrollTop),
      onFocus: event => void (focused = event.target.id || null),
      onBlur: () => void (focused = null),
      onKeyDown: event => {
        // The app's list shortcuts use these keys, but here they belong to the controls.
        if (/^(Arrow|Home|End|Page|Enter| )/.test(event.key)) event.stopPropagation();
      },
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 482,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement(Background, {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 495,
        columnNumber: 7
      }
    }), collapsed ? /*#__PURE__*/store.React.createElement(Pill, {
      onOpen: () => collapse(false),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 497,
        columnNumber: 9
      }
    }) : /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement("div", {
      className: "perf-title",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 500,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement("h2", {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 501,
        columnNumber: 13
      }
    }, "Performance"), /*#__PURE__*/store.React.createElement("button", {
      id: "perf-close",
      type: "button",
      "aria-label": "Collapse the performance pane",
      "aria-expanded": true,
      onClick: () => collapse(true),
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 502,
        columnNumber: 13
      }
    }, /*#__PURE__*/store.React.createElement("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 16 16",
      "aria-hidden": "true",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 509,
        columnNumber: 15
      }
    }, /*#__PURE__*/store.React.createElement("path", {
      d: "M6 3.5 10.5 8 6 12.5",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 510,
        columnNumber: 17
      }
    })))), /*#__PURE__*/store.React.createElement(ModeToggle, {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 514,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement(Fps, {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 515,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement(ChartSection, {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 516,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement(Load, {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 517,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement(Comparison, {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 518,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement(Stats, {
      __source: {
        fileName: _jsxFileName$6,
        lineNumber: 519,
        columnNumber: 11
      }
    })));
  }

  const style$3 = document.createElement("style");
  style$3.textContent = "/* The search box says what the dialog is, and the dialog keeps its accessible name. */\n.palette .ui-dialog-header {\n  display: none;\n}\n.palette .ui-dialog-body {\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  padding: 0;\n}\n.palette-field {\n  display: flex;\n  align-items: center;\n  flex: none;\n  gap: 10px;\n  height: 46px;\n  padding: 0 14px;\n  border-bottom: 1px solid var(--border);\n  color: var(--muted);\n}\n.palette-field:focus-within {\n  border-bottom-color: var(--accent);\n  box-shadow: inset 0 -1px var(--accent);\n}\n.palette-field input {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  padding: 0;\n  border: 0;\n  outline: none;\n  background: transparent;\n  color: var(--text);\n  font: 15px var(--font);\n}\n.palette-field input::placeholder {\n  color: var(--muted);\n  opacity: 1;\n}\n.palette-list {\n  overflow: auto;\n  min-height: 0;\n  max-height: 420px;\n  padding: 0 6px;\n  overscroll-behavior: contain;\n}\n.palette-list:not(:empty) {\n  padding-bottom: 6px;\n}\n.palette-group {\n  padding: 10px 8px 4px;\n  color: var(--muted);\n  font-size: 11px;\n  font-weight: 600;\n}\n.palette-item {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  height: 32px;\n  padding: 0 8px;\n  border-radius: var(--radius);\n  cursor: default;\n  scroll-margin: 32px 0 6px;\n}\n.palette-item[aria-selected=\"true\"] {\n  background: var(--selected);\n}\n.palette-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 18px;\n  color: var(--muted);\n}\n.palette-dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 3px;\n}\n.palette-label {\n  overflow: hidden;\n  flex: 1;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.palette-hint {\n  flex: none;\n  color: var(--muted);\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n}\n.palette mark {\n  background: transparent;\n  color: var(--accent);\n  font-weight: 600;\n}\n.palette-none:not(:empty) {\n  padding: 24px;\n  color: var(--muted);\n  text-align: center;\n}\n@media (forced-colors: active) {\n  .palette-item[aria-selected=\"true\"] {\n    outline: 2px solid Highlight;\n    outline-offset: -2px;\n  }\n}\n";
  document.head.append(style$3);

  const style$2 = document.createElement("style");
  style$2.textContent = ".sidebar {\n  display: flex;\n  flex-direction: column;\n  flex: none;\n  box-sizing: border-box;\n  width: 244px;\n  height: 100%;\n  border-right: 1px solid var(--border);\n  background: var(--bg);\n}\n.sidebar svg {\n  flex: none;\n}\n.sidebar-header,\n.sidebar-actions,\n.sidebar-footer {\n  display: flex;\n  align-items: center;\n  flex: none;\n  gap: 8px;\n  padding: 10px 10px 6px 12px;\n}\n.sidebar-workspace {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  min-width: 0;\n  line-height: 1.3;\n}\n.sidebar-workspace strong {\n  font-weight: 600;\n}\n.sidebar-workspace span {\n  color: var(--muted);\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n}\n.sidebar-actions {\n  gap: 6px;\n  padding: 4px 10px 8px;\n}\n.sidebar-search {\n  display: flex;\n  align-items: center;\n  flex: 1;\n  gap: 8px;\n  min-width: 0;\n  height: 28px;\n  padding: 0 5px 0 8px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background: var(--panel);\n  color: var(--muted);\n  font: 13px/1 var(--font);\n  text-align: left;\n}\n.sidebar .sidebar-new {\n  border-color: var(--border);\n  background: var(--panel);\n  color: var(--text);\n}\n.sidebar-search:hover,\n.sidebar .sidebar-new:hover {\n  background: var(--hover);\n}\n\n.sidebar-nav {\n  overflow: hidden auto;\n  flex: 1;\n  min-height: 0;\n  padding: 2px 8px 16px;\n  overscroll-behavior: contain;\n}\n.sidebar-nav ul {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.sidebar-nav h2 {\n  margin: 16px 0 4px;\n  padding: 0 8px;\n  color: var(--muted);\n  font-size: 11px;\n  font-weight: 600;\n}\n.sidebar-row {\n  position: relative;\n  display: flex;\n  align-items: center;\n}\n.sidebar-link {\n  display: flex;\n  align-items: center;\n  flex: 1;\n  gap: 8px;\n  box-sizing: border-box;\n  min-width: 0;\n  height: 28px;\n  padding: 0 8px;\n  border-radius: var(--radius);\n  color: var(--text);\n  text-decoration: none;\n  cursor: default;\n}\n.sidebar-link > svg {\n  color: var(--muted);\n}\n.sidebar-link:hover {\n  background: var(--hover);\n}\n.sidebar-link[aria-current] {\n  background: var(--selected);\n  font-weight: 500;\n}\n.sidebar-link[aria-current] > svg {\n  color: var(--accent);\n}\n.sidebar-name {\n  overflow: hidden;\n  flex: 1;\n  line-height: 1.5;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.sidebar-count {\n  flex: none;\n  color: var(--muted);\n  font-size: 11px;\n  font-weight: 400;\n  font-variant-numeric: tabular-nums;\n}\n.sidebar-dot {\n  flex: none;\n  width: 9px;\n  height: 9px;\n  border-radius: 3px;\n}\n.sidebar-toggle {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 20px;\n  height: 28px;\n  padding: 0;\n  border: 0;\n  border-radius: 4px;\n  background: transparent;\n  color: var(--muted);\n}\n.sidebar-toggle:hover {\n  color: var(--text);\n}\n.sidebar-toggle svg {\n  width: 12px;\n  height: 12px;\n  transition: transform 100ms ease-out;\n}\n.sidebar-toggle[aria-expanded=\"true\"] svg {\n  transform: rotate(90deg);\n}\n.sidebar-team .sidebar-link {\n  padding-left: 4px;\n}\n.sidebar-nav .sidebar-pages {\n  margin-bottom: 4px;\n  padding-left: 20px;\n}\n\n.sidebar .sidebar-action {\n  position: absolute;\n  right: 2px;\n  width: 24px;\n  height: 24px;\n  opacity: 0;\n}\n.sidebar-row:hover .sidebar-action,\n.sidebar-row:focus-within .sidebar-action {\n  opacity: 1;\n}\n.sidebar-row:has(.sidebar-action):is(:hover, :focus-within) .sidebar-link {\n  padding-right: 30px;\n}\n@media (hover: none) {\n  .sidebar .sidebar-action {\n    opacity: 1;\n  }\n  .sidebar-row:has(.sidebar-action) .sidebar-link {\n    padding-right: 30px;\n  }\n}\n\n.sidebar-footer {\n  justify-content: space-between;\n  padding: 8px 10px;\n  border-top: 1px solid var(--border);\n}\n.sidebar-help {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  height: 28px;\n  padding: 0 8px;\n  border: 0;\n  border-radius: var(--radius);\n  background: transparent;\n  color: var(--muted);\n  font: 12px/1 var(--font);\n}\n.sidebar-help:hover {\n  background: var(--hover);\n  color: var(--text);\n}\n.sidebar :is(a, button):focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: -2px;\n}\n@media (prefers-reduced-motion: reduce) {\n  .sidebar-toggle svg {\n    transition: none;\n  }\n}\n@media (forced-colors: active) {\n  .sidebar-link[aria-current] {\n    outline: 1px solid Highlight;\n    outline-offset: -1px;\n  }\n}\n";
  document.head.append(style$2);

  var _jsxFileName$5 = "demo/workspace/ui/Sidebar.tsx";
  const PATHS = {
    inbox: "M2 9l2-6h8l2 6v4H2zM2 9h3.5l1 2h3l1-2H14",
    person: "M8 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM3 13.5a5 5 0 0 1 10 0",
    pencil: "M3 13l.7-3 6.8-6.8 2.3 2.3L6 12.3z",
    issues: "M2.5 4h11M2.5 8h11M2.5 12h11",
    board: "M3 3h3.5v10H3zM9.5 3H13v6H9.5z",
    cycle: "M13 8a5 5 0 1 1-1.5-3.5M13 2.5v3h-3",
    projects: "M8 2l6 3-6 3-6-3zM2 8l6 3 6-3M2 11l6 3 6-3",
    insights: "M3 13V8M8 13V3M13 13V6",
    view: "M2.5 3.5h11l-4 5v4l-3 1v-5z",
    search: "M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM10.5 10.5L14 14",
    plus: "M8 3v10M3 8h10",
    chevron: "M6 4l4 4-4 4",
    panel: "M2 3h12v10H2zM6 3v10",
    theme: "M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 2v12M8 5h5M8 8h6M8 11h5",
    trash: "M3 4.5h10M6.5 4.5v-2h3v2M4.5 4.5l.5 9h6l.5-9",
    undo: "M6 3L3 6l3 3M3 6h7a3.5 3.5 0 0 1 0 7H6",
    store: "M3 3.5h10v3.5H3zM3 9h10v3.5H3z",
    keyboard: "M1.5 4h13v8h-13zM4 6.5h.1M6.7 6.5h.1M9.3 6.5h.1M12 6.5h.1M5 9.5h6",
    star: "M8 2l1.8 3.8 4.2.5-3.1 2.9.8 4.1L8 11.3l-3.7 2 .8-4.1L2 6.3l4.2-.5z"
  };
  const NavIcon = ({
    name,
    filled
  }) => /*#__PURE__*/store.React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    "aria-hidden": "true",
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 34,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement("path", {
    d: PATHS[name],
    fill: filled ? "currentColor" : "none",
    stroke: "currentColor",
    strokeWidth: "1.4",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 35,
      columnNumber: 5
    }
  }));

  /** index.html sets the first theme, before the first paint. */
  function toggleTheme() {
    const {
      dataset
    } = document.documentElement;
    dataset.theme = dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("workspace-theme", dataset.theme);
    } catch {
      // Without storage the theme lasts until the page closes.
    }
  }
  const viewHref = view => href({
    page: "issues",
    view: {
      ...view,
      collapsed: []
    }
  });

  /** The saved view that shows the same issues in the same way. */
  const findSaved = (view, savedViews = []) => savedViews.find(saved => viewHref(saved.view) === viewHref(view));

  /** Names the link in the sidebar that the page belongs to. */
  function linkOf(route, savedViews) {
    switch (route.page) {
      case "issues":
        {
          const saved = findSaved(route.view, savedViews);
          if (saved) return `view:${saved.id}`;
          const {
            scope,
            layout
          } = route.view;
          if (scope.type === "all") return "all";
          if (scope.type === "team") return `team:${scope.id}:${layout}`;
          if (scope.type === "project") return `project:${scope.id}`;
          return scope.id === store.ME ? scope.type : "";
        }
      case "issue":
      case "project":
      case "cycle":
        return `${route.page}:${route.id}`;
      case "cycles":
        return `team:${route.team}:cycles`;
      case "projects":
        return route.team === null ? "projects" : `team:${route.team}:projects`;
      default:
        return route.page;
    }
  }
  const viewRoute = (...params) => ({
    page: "issues",
    view: store.viewOf(...params)
  });
  const ASSIGNED = viewRoute({
    type: "assigned",
    id: store.ME
  });
  const CREATED = viewRoute({
    type: "created",
    id: store.ME
  });
  const ALL = viewRoute({
    type: "all"
  });
  const teamPages = id => [{
    key: "list",
    icon: "issues",
    label: "Issues",
    to: viewRoute({
      type: "team",
      id
    })
  }, {
    key: "board",
    icon: "board",
    label: "Board",
    to: viewRoute({
      type: "team",
      id
    }, {
      layout: "board"
    })
  }, {
    key: "cycles",
    icon: "cycle",
    label: "Cycles",
    to: {
      page: "cycles",
      team: id
    }
  }, {
    key: "projects",
    icon: "projects",
    label: "Projects",
    to: {
      page: "projects",
      team: id
    }
  }];

  /** Where a favorite or saved view leads, and the link it counts as. */
  function favoriteTarget({
    kind,
    id
  }, savedViews) {
    if (kind === "team") {
      return {
        to: viewRoute({
          type: "team",
          id: Number(id)
        }),
        link: `team:${id}:list`
      };
    }
    if (kind === "view") {
      const saved = savedViews.find(view => view.id === id);
      return saved ? {
        to: {
          page: "issues",
          view: saved.view
        },
        link: `view:${id}`
      } : null;
    }
    return {
      to: {
        page: kind,
        id: Number(id)
      },
      link: `${kind}:${id}`
    };
  }
  const FAVORITE_ICONS = {
    team: "issues",
    project: "projects",
    view: "view",
    issue: "pencil"
  };
  function deleteView(view, favorite) {
    dispatch(store.viewDeleted(view.id));
    toast(`Deleted view "${view.name}"`, {
      label: "Undo",
      run() {
        dispatch(store.viewSaved(view));
        if (favorite) dispatch(store.favoriteToggled({
          kind: "view",
          id: view.id
        }));
      }
    });
  }
  const NavLink = ({
    to,
    current,
    icon,
    children,
    count,
    unit,
    action
  }) => /*#__PURE__*/store.React.createElement("li", {
    className: "sidebar-row",
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 136,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement("a", {
    className: "sidebar-link",
    href: href(to),
    "aria-current": current ? "page" : undefined,
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 137,
      columnNumber: 5
    }
  }, icon, /*#__PURE__*/store.React.createElement("span", {
    className: "sidebar-name",
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 139,
      columnNumber: 7
    }
  }, children), !!count && /*#__PURE__*/store.React.createElement(Count, {
    unit: unit,
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 140,
      columnNumber: 19
    }
  }, count)), action);
  const Count = ({
    children,
    unit
  }) => /*#__PURE__*/store.React.createElement("span", {
    className: "sidebar-count",
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 147,
      columnNumber: 3
    }
  }, children.toLocaleString(), /*#__PURE__*/store.React.createElement("span", {
    className: "app-hidden",
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 149,
      columnNumber: 5
    }
  }, " ", unit));

  // Outside the component, because a new store remounts the sidebar.
  let expandedTeams = new Set([0]);
  const TeamItem = store.reactExports.memo(({
    team,
    open,
    expanded,
    page,
    onToggle
  }) => /*#__PURE__*/store.React.createElement("li", {
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 166,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement("div", {
    className: "sidebar-row sidebar-team",
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 167,
      columnNumber: 5
    }
  }, /*#__PURE__*/store.React.createElement("button", {
    type: "button",
    className: "sidebar-toggle",
    "aria-expanded": expanded,
    "aria-label": `${team.name} pages`,
    onClick: () => onToggle(team.id),
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 168,
      columnNumber: 7
    }
  }, /*#__PURE__*/store.React.createElement(NavIcon, {
    name: "chevron",
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 175,
      columnNumber: 9
    }
  })), /*#__PURE__*/store.React.createElement("a", {
    className: "sidebar-link",
    href: href(viewRoute({
      type: "team",
      id: team.id
    })),
    "aria-current": page && !expanded ? "page" : undefined,
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 177,
      columnNumber: 7
    }
  }, /*#__PURE__*/store.React.createElement("span", {
    className: "sidebar-dot",
    style: {
      background: team.color
    },
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 182,
      columnNumber: 9
    }
  }), /*#__PURE__*/store.React.createElement("span", {
    className: "sidebar-name",
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 183,
      columnNumber: 9
    }
  }, team.name), /*#__PURE__*/store.React.createElement(Count, {
    unit: "open",
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 184,
      columnNumber: 9
    }
  }, open))), expanded && /*#__PURE__*/store.React.createElement("ul", {
    className: "sidebar-pages",
    "aria-label": team.name,
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 188,
      columnNumber: 7
    }
  }, teamPages(team.id).map(({
    key,
    icon,
    label,
    to
  }) => /*#__PURE__*/store.React.createElement(NavLink, {
    key: key,
    to: to,
    current: page === key,
    icon: /*#__PURE__*/store.React.createElement(NavIcon, {
      name: icon,
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 190,
        columnNumber: 67
      }
    }),
    __source: {
      fileName: _jsxFileName$5,
      lineNumber: 190,
      columnNumber: 11
    }
  }, label)))));
  function Sidebar({
    onSearch,
    onNewIssue,
    onHelp,
    onHide
  }) {
    const data = useSelect("sidebar");
    const {
      people,
      lists
    } = useDirectory();
    const {
      size
    } = useRuntime();
    const savedViews = data?.savedViews ?? [];
    const favorites = data?.favorites ?? [];
    const link = linkOf(useRoute(), savedViews);
    const [expanded, setExpanded] = store.reactExports.useState(expandedTeams);
    const [toggle] = store.reactExports.useState(() => id => {
      const next = new Set(expandedTeams);
      if (!next.delete(id)) next.add(id);
      setExpanded(expandedTeams = next);
    });
    return /*#__PURE__*/store.React.createElement("div", {
      className: "sidebar",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 222,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("header", {
      className: "sidebar-header",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 223,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(Avatar, {
      person: people[store.ME] ?? null,
      size: 24,
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 224,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("div", {
      className: "sidebar-workspace",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 225,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("strong", {
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 226,
        columnNumber: 11
      }
    }, "Workspace"), /*#__PURE__*/store.React.createElement("span", {
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 227,
        columnNumber: 11
      }
    }, size.toLocaleString(), " issues")), /*#__PURE__*/store.React.createElement(IconButton, {
      label: "Hide sidebar",
      className: "app-sidebar-toggle",
      onClick: onHide,
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 229,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(NavIcon, {
      name: "panel",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 230,
        columnNumber: 11
      }
    }))), /*#__PURE__*/store.React.createElement("div", {
      className: "sidebar-actions",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 233,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("button", {
      type: "button",
      className: "sidebar-search",
      onClick: onSearch,
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 234,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(NavIcon, {
      name: "search",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 235,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement("span", {
      className: "sidebar-name",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 236,
        columnNumber: 11
      }
    }, "Search"), /*#__PURE__*/store.React.createElement(Kbd, {
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 237,
        columnNumber: 11
      }
    }, "mod+k")), /*#__PURE__*/store.React.createElement(IconButton, {
      label: "New issue",
      className: "sidebar-new",
      onClick: onNewIssue,
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 239,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(NavIcon, {
      name: "plus",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 240,
        columnNumber: 11
      }
    }))), /*#__PURE__*/store.React.createElement("nav", {
      className: "sidebar-nav",
      "aria-label": "Workspace",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 244,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("ul", {
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 245,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(NavLink, {
      to: {
        page: "inbox"
      },
      current: link === "inbox",
      icon: /*#__PURE__*/store.React.createElement(NavIcon, {
        name: "inbox",
        __source: {
          fileName: _jsxFileName$5,
          lineNumber: 246,
          columnNumber: 76
        }
      }),
      count: data?.unread,
      unit: "unread",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 246,
        columnNumber: 11
      }
    }, "Inbox"), /*#__PURE__*/store.React.createElement(NavLink, {
      to: ASSIGNED,
      current: link === "assigned",
      icon: /*#__PURE__*/store.React.createElement(NavIcon, {
        name: "person",
        __source: {
          fileName: _jsxFileName$5,
          lineNumber: 249,
          columnNumber: 70
        }
      }),
      count: data?.assigned,
      unit: "open",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 249,
        columnNumber: 11
      }
    }, "My issues"), /*#__PURE__*/store.React.createElement(NavLink, {
      to: CREATED,
      current: link === "created",
      icon: /*#__PURE__*/store.React.createElement(NavIcon, {
        name: "pencil",
        __source: {
          fileName: _jsxFileName$5,
          lineNumber: 252,
          columnNumber: 68
        }
      }),
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 252,
        columnNumber: 11
      }
    }, "Created by me"), /*#__PURE__*/store.React.createElement(NavLink, {
      to: ALL,
      current: link === "all",
      icon: /*#__PURE__*/store.React.createElement(NavIcon, {
        name: "issues",
        __source: {
          fileName: _jsxFileName$5,
          lineNumber: 255,
          columnNumber: 60
        }
      }),
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 255,
        columnNumber: 11
      }
    }, "All issues"), /*#__PURE__*/store.React.createElement(NavLink, {
      to: {
        page: "projects",
        team: null
      },
      current: link === "projects",
      icon: /*#__PURE__*/store.React.createElement(NavIcon, {
        name: "projects",
        __source: {
          fileName: _jsxFileName$5,
          lineNumber: 258,
          columnNumber: 94
        }
      }),
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 258,
        columnNumber: 11
      }
    }, "Projects"), /*#__PURE__*/store.React.createElement(NavLink, {
      to: {
        page: "insights",
        team: null
      },
      current: link === "insights",
      icon: /*#__PURE__*/store.React.createElement(NavIcon, {
        name: "insights",
        __source: {
          fileName: _jsxFileName$5,
          lineNumber: 261,
          columnNumber: 94
        }
      }),
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 261,
        columnNumber: 11
      }
    }, "Insights")), favorites.length > 0 && /*#__PURE__*/store.React.createElement("section", {
      "aria-labelledby": "sidebar-favorites",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 267,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement("h2", {
      id: "sidebar-favorites",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 268,
        columnNumber: 13
      }
    }, "Favorites"), /*#__PURE__*/store.React.createElement("ul", {
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 269,
        columnNumber: 13
      }
    }, favorites.map(({
      name,
      ...favorite
    }) => {
      const target = favoriteTarget(favorite, savedViews);
      return target && /*#__PURE__*/store.React.createElement(NavLink, {
        key: `${favorite.kind}:${favorite.id}`,
        to: target.to,
        current: link === target.link,
        icon: /*#__PURE__*/store.React.createElement(NavIcon, {
          name: FAVORITE_ICONS[favorite.kind],
          __source: {
            fileName: _jsxFileName$5,
            lineNumber: 278,
            columnNumber: 29
          }
        }),
        action: /*#__PURE__*/store.React.createElement(IconButton, {
          label: `Remove ${name} from favorites`,
          className: "sidebar-action",
          onClick: () => dispatch(store.favoriteToggled(favorite)),
          __source: {
            fileName: _jsxFileName$5,
            lineNumber: 280,
            columnNumber: 25
          }
        }, /*#__PURE__*/store.React.createElement(NavIcon, {
          name: "star",
          filled: true,
          __source: {
            fileName: _jsxFileName$5,
            lineNumber: 285,
            columnNumber: 27
          }
        })),
        __source: {
          fileName: _jsxFileName$5,
          lineNumber: 274,
          columnNumber: 21
        }
      }, name);
    }))), savedViews.length > 0 && /*#__PURE__*/store.React.createElement("section", {
      "aria-labelledby": "sidebar-views",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 299,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement("h2", {
      id: "sidebar-views",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 300,
        columnNumber: 13
      }
    }, "Saved views"), /*#__PURE__*/store.React.createElement("ul", {
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 301,
        columnNumber: 13
      }
    }, savedViews.map(saved => /*#__PURE__*/store.React.createElement(NavLink, {
      key: saved.id,
      to: {
        page: "issues",
        view: saved.view
      },
      current: link === `view:${saved.id}`,
      icon: /*#__PURE__*/store.React.createElement(NavIcon, {
        name: "view",
        __source: {
          fileName: _jsxFileName$5,
          lineNumber: 307,
          columnNumber: 25
        }
      }),
      action: /*#__PURE__*/store.React.createElement(IconButton, {
        label: `Delete view ${saved.name}`,
        className: "sidebar-action",
        onClick: () => deleteView(saved, favorites.some(({
          kind,
          id
        }) => kind === "view" && id === saved.id)),
        __source: {
          fileName: _jsxFileName$5,
          lineNumber: 309,
          columnNumber: 21
        }
      }, /*#__PURE__*/store.React.createElement(NavIcon, {
        name: "trash",
        __source: {
          fileName: _jsxFileName$5,
          lineNumber: 316,
          columnNumber: 23
        }
      })),
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 303,
        columnNumber: 17
      }
    }, saved.name)))), /*#__PURE__*/store.React.createElement("section", {
      "aria-labelledby": "sidebar-teams",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 327,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("h2", {
      id: "sidebar-teams",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 328,
        columnNumber: 11
      }
    }, "Teams"), /*#__PURE__*/store.React.createElement("ul", {
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 329,
        columnNumber: 11
      }
    }, lists.teams.map(team => /*#__PURE__*/store.React.createElement(TeamItem, {
      key: team.id,
      team: team,
      open: data?.open[team.id] ?? 0,
      expanded: expanded.has(team.id),
      page: link.startsWith(`team:${team.id}:`) ? link.split(":")[2] : undefined,
      onToggle: toggle,
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 331,
        columnNumber: 15
      }
    }))))), /*#__PURE__*/store.React.createElement("footer", {
      className: "sidebar-footer",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 344,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("button", {
      type: "button",
      className: "sidebar-help",
      onClick: onHelp,
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 345,
        columnNumber: 9
      }
    }, "Keyboard shortcuts ", /*#__PURE__*/store.React.createElement(Kbd, {
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 346,
        columnNumber: 30
      }
    }, "?")), /*#__PURE__*/store.React.createElement(IconButton, {
      label: "Toggle light or dark theme",
      onClick: toggleTheme,
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 348,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(NavIcon, {
      name: "theme",
      __source: {
        fileName: _jsxFileName$5,
        lineNumber: 349,
        columnNumber: 11
      }
    }))));
  }

  var _jsxFileName$4 = "demo/workspace/ui/CommandPalette.tsx";

  /** `label` is what the sidebar selector says undo would revert. */
  function undoLast(label) {
    // The label can be behind while changes are on their way to the store.
    if (!label && !stats.pending) return toast("Nothing to undo");
    dispatch(store.undone());
    toast(label ? `Undid: ${label}` : "Undid the last change");
  }
  const Highlight = ({
    text,
    words
  }) => /*#__PURE__*/store.React.createElement(store.React.Fragment, null, split(text, words).map((part, i) => i % 2 ? /*#__PURE__*/store.React.createElement("mark", {
    key: i,
    __source: {
      fileName: _jsxFileName$4,
      lineNumber: 32,
      columnNumber: 51
    }
  }, part) : part));
  function CommandPalette({
    onClose,
    onHelp,
    onNewIssue,
    onToggleSidebar
  }) {
    const id = store.reactExports.useId();
    const list = store.reactExports.useRef(null);
    const [input, setInput] = store.reactExports.useState("");
    const [active, setActive] = store.reactExports.useState(0);
    const query = input.trim();
    const words = wordsOf(query);
    const route = useRoute();
    const issueId = route.page === "issue" ? route.id : -1;
    const issue = useSelect("issueRow", issueId);
    const found = useSelect("search", query, 12);
    const sidebar = useSelect("sidebar");
    const {
      lists
    } = useDirectory();
    const {
      mode
    } = useRuntime();
    const commands = store.reactExports.useMemo(() => {
      const items = [];
      if (issue && issue.id === issueId) {
        const group = issue.key;
        store.STATUSES.forEach((name, status) => {
          if (status === issue.status) return;
          items.push({
            id: `status-${status}`,
            group,
            label: `Set status to ${name}`,
            icon: /*#__PURE__*/store.React.createElement(StatusIcon, {
              status: status,
              __source: {
                fileName: _jsxFileName$4,
                lineNumber: 68,
                columnNumber: 17
              }
            }),
            run: () => change([issueId], {
              status
            })
          });
        });
        if (issue.assignee !== store.ME) {
          items.push({
            id: "assign-me",
            group,
            label: "Assign to me",
            icon: /*#__PURE__*/store.React.createElement(Avatar, {
              person: lists.people[store.ME] ?? null,
              size: 16,
              __source: {
                fileName: _jsxFileName$4,
                lineNumber: 77,
                columnNumber: 17
              }
            }),
            run: () => change([issueId], {
              assignee: store.ME
            })
          });
        }
        if (issue.assignee !== null) {
          items.push({
            id: "unassign",
            group,
            label: "Remove assignee",
            icon: /*#__PURE__*/store.React.createElement(Avatar, {
              person: null,
              size: 16,
              __source: {
                fileName: _jsxFileName$4,
                lineNumber: 86,
                columnNumber: 17
              }
            }),
            run: () => change([issueId], {
              assignee: null
            })
          });
        }
      }
      const other = mode === "main" ? "worker" : "main";
      const action = item => items.push({
        group: "Actions",
        ...item
      });
      action({
        id: "new",
        label: "New issue",
        icon: /*#__PURE__*/store.React.createElement(NavIcon, {
          name: "plus",
          __source: {
            fileName: _jsxFileName$4,
            lineNumber: 94,
            columnNumber: 51
          }
        }),
        shortcut: "c",
        run: onNewIssue
      });
      action({
        id: "store",
        label: other === "worker" ? "Switch to the worker store" : "Switch to the main thread store",
        icon: /*#__PURE__*/store.React.createElement(NavIcon, {
          name: "store",
          __source: {
            fileName: _jsxFileName$4,
            lineNumber: 98,
            columnNumber: 13
          }
        }),
        run: () => setMode(other)
      });
      if (sidebar?.undo) {
        action({
          id: "undo",
          label: `Undo: ${sidebar.undo}`,
          icon: /*#__PURE__*/store.React.createElement(NavIcon, {
            name: "undo",
            __source: {
              fileName: _jsxFileName$4,
              lineNumber: 105,
              columnNumber: 15
            }
          }),
          shortcut: "mod+z",
          run: () => undoLast(sidebar.undo)
        });
      }
      action({
        id: "theme",
        label: "Toggle light or dark theme",
        icon: /*#__PURE__*/store.React.createElement(NavIcon, {
          name: "theme",
          __source: {
            fileName: _jsxFileName$4,
            lineNumber: 110,
            columnNumber: 70
          }
        }),
        run: toggleTheme
      });
      action({
        id: "sidebar",
        label: "Toggle sidebar",
        icon: /*#__PURE__*/store.React.createElement(NavIcon, {
          name: "panel",
          __source: {
            fileName: _jsxFileName$4,
            lineNumber: 111,
            columnNumber: 60
          }
        }),
        shortcut: "[",
        run: onToggleSidebar
      });
      action({
        id: "help",
        label: "Keyboard shortcuts",
        icon: /*#__PURE__*/store.React.createElement(NavIcon, {
          name: "keyboard",
          __source: {
            fileName: _jsxFileName$4,
            lineNumber: 112,
            columnNumber: 61
          }
        }),
        shortcut: "?",
        run: onHelp
      });
      const go = (label, icon, to, shortcut, key = label) => items.push({
        id: `go-${key}`,
        group: "Go to",
        label,
        icon,
        shortcut,
        run: () => navigate(to)
      });
      go("Inbox", /*#__PURE__*/store.React.createElement(NavIcon, {
        name: "inbox",
        __source: {
          fileName: _jsxFileName$4,
          lineNumber: 116,
          columnNumber: 17
        }
      }), {
        page: "inbox"
      }, "g i");
      go("My issues", /*#__PURE__*/store.React.createElement(NavIcon, {
        name: "person",
        __source: {
          fileName: _jsxFileName$4,
          lineNumber: 117,
          columnNumber: 21
        }
      }), {
        page: "issues",
        view: store.viewOf({
          type: "assigned",
          id: store.ME
        })
      }, "g m");
      go("Created by me", /*#__PURE__*/store.React.createElement(NavIcon, {
        name: "pencil",
        __source: {
          fileName: _jsxFileName$4,
          lineNumber: 118,
          columnNumber: 25
        }
      }), {
        page: "issues",
        view: store.viewOf({
          type: "created",
          id: store.ME
        })
      });
      go("All issues", /*#__PURE__*/store.React.createElement(NavIcon, {
        name: "issues",
        __source: {
          fileName: _jsxFileName$4,
          lineNumber: 119,
          columnNumber: 22
        }
      }), {
        page: "issues",
        view: store.viewOf({
          type: "all"
        })
      }, "g a");
      go("Projects", /*#__PURE__*/store.React.createElement(NavIcon, {
        name: "projects",
        __source: {
          fileName: _jsxFileName$4,
          lineNumber: 120,
          columnNumber: 20
        }
      }), {
        page: "projects",
        team: null
      }, "g p");
      go("Insights", /*#__PURE__*/store.React.createElement(NavIcon, {
        name: "insights",
        __source: {
          fileName: _jsxFileName$4,
          lineNumber: 121,
          columnNumber: 20
        }
      }), {
        page: "insights",
        team: null
      });
      for (const {
        id,
        name,
        view
      } of sidebar?.savedViews ?? []) {
        go(name, /*#__PURE__*/store.React.createElement(NavIcon, {
          name: "view",
          __source: {
            fileName: _jsxFileName$4,
            lineNumber: 123,
            columnNumber: 16
          }
        }), {
          page: "issues",
          view
        }, undefined, id);
      }
      return items;
    }, [issue, issueId, lists, mode, sidebar, onHelp, onNewIssue, onToggleSidebar]);
    const items = commands.filter(({
      label
    }) => matches(label, words));
    if (query) {
      if (issue && issue.id === issueId) {
        const assign = best(lists.people, query, ({
          name
        }) => `Assign to ${name}`, 6).filter(person => person.id !== issue.assignee);
        // Next to the other commands for this issue.
        const at = items.filter(({
          group
        }) => group === issue.key).length;
        items.splice(at, 0, ...assign.map(person => ({
          id: `assign-${person.id}`,
          group: issue.key,
          label: `Assign to ${person.name}`,
          icon: /*#__PURE__*/store.React.createElement(Avatar, {
            person: person,
            size: 16,
            __source: {
              fileName: _jsxFileName$4,
              lineNumber: 143,
              columnNumber: 17
            }
          }),
          run: () => change([issueId], {
            assignee: person.id
          })
        })));
      }
      for (const team of best(lists.teams, query, ({
        key,
        name
      }) => `${key} ${name}`, 6)) {
        items.push({
          id: `team-${team.id}`,
          group: "Teams",
          label: team.name,
          hint: team.key,
          icon: /*#__PURE__*/store.React.createElement("span", {
            className: "palette-dot",
            style: {
              background: team.color
            },
            __source: {
              fileName: _jsxFileName$4,
              lineNumber: 154,
              columnNumber: 15
            }
          }),
          run: () => navigate({
            page: "issues",
            view: store.viewOf({
              type: "team",
              id: team.id
            })
          })
        });
      }
      for (const project of best(lists.projects, query, ({
        name
      }) => name, 6)) {
        items.push({
          id: `project-${project.id}`,
          group: "Projects",
          label: project.name,
          hint: lists.teams.find(({
            id
          }) => id === project.team)?.name,
          icon: /*#__PURE__*/store.React.createElement("span", {
            className: "palette-dot",
            style: {
              background: project.color
            },
            __source: {
              fileName: _jsxFileName$4,
              lineNumber: 164,
              columnNumber: 15
            }
          }),
          run: () => navigate({
            page: "project",
            id: project.id
          })
        });
      }
      for (const ref of found ?? []) {
        // The results of the last query stay until the new ones arrive, and Enter must not open one.
        if (!matches(`${ref.key} ${ref.title}`, words)) continue;
        items.push({
          id: `issue-${ref.id}`,
          group: "Issues",
          label: ref.title,
          hint: ref.key,
          icon: /*#__PURE__*/store.React.createElement(StatusIcon, {
            status: ref.status,
            __source: {
              fileName: _jsxFileName$4,
              lineNumber: 176,
              columnNumber: 15
            }
          }),
          run: () => navigate({
            page: "issue",
            id: ref.id
          })
        });
      }
    }
    const current = Math.min(active, items.length - 1);
    store.reactExports.useEffect(() => {
      list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({
        block: "nearest"
      });
    }, [current]);
    const choose = item => {
      // First, so that focus is back on the page before the command opens a dialog.
      onClose();
      item.run();
    };
    const onKeyDown = event => {
      if (event.nativeEvent.isComposing) return;
      const step = {
        ArrowDown: 1,
        ArrowUp: -1
      }[event.key];
      if (step && items.length) {
        event.preventDefault();
        setActive((current + step + items.length) % items.length);
      } else if (event.key === "Enter") {
        event.preventDefault();
        const item = items[current];
        if (item) choose(item);
      }
    };
    const groups = [...new Set(items.map(({
      group
    }) => group))];
    return /*#__PURE__*/store.React.createElement(Dialog, {
      title: "Search and commands",
      onClose: onClose,
      className: "palette",
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 208,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("div", {
      className: "palette-field",
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 209,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement(NavIcon, {
      name: "search",
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 210,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("input", {
      role: "combobox",
      "aria-label": "Search issues and commands",
      "aria-expanded": "true",
      "aria-autocomplete": "list",
      "aria-controls": id,
      "aria-activedescendant": items[current] && `${id}-${items[current].id}`,
      placeholder: "Search issues, teams, projects, and commands",
      autoComplete: "off",
      spellCheck: false,
      value: input,
      onChange: event => {
        setInput(event.target.value);
        setActive(0);
      },
      onKeyDown: onKeyDown,
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 211,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement(Kbd, {
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 228,
        columnNumber: 9
      }
    }, "escape")), /*#__PURE__*/store.React.createElement("div", {
      ref: list,
      id: id,
      role: "listbox",
      "aria-label": "Results",
      className: "palette-list"
      // Keeps focus in the search box.
      ,
      onMouseDown: event => event.preventDefault(),
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 230,
        columnNumber: 7
      }
    }, groups.map(group => /*#__PURE__*/store.React.createElement("div", {
      key: group,
      role: "group",
      "aria-label": group,
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 240,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement("div", {
      className: "palette-group",
      "aria-hidden": "true",
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 241,
        columnNumber: 13
      }
    }, group), items.map((item, index) => item.group !== group ? null : /*#__PURE__*/store.React.createElement("div", {
      key: item.id,
      id: `${id}-${item.id}`,
      role: "option",
      "aria-selected": index === current,
      className: "palette-item",
      onPointerMove: () => index !== current && setActive(index),
      onClick: () => choose(item),
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 246,
        columnNumber: 17
      }
    }, /*#__PURE__*/store.React.createElement("span", {
      className: "palette-icon",
      "aria-hidden": "true",
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 255,
        columnNumber: 19
      }
    }, item.icon), /*#__PURE__*/store.React.createElement("span", {
      className: "palette-label",
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 258,
        columnNumber: 19
      }
    }, /*#__PURE__*/store.React.createElement(Highlight, {
      text: item.label,
      words: words,
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 259,
        columnNumber: 21
      }
    })), item.hint && /*#__PURE__*/store.React.createElement("span", {
      className: "palette-hint",
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 262,
        columnNumber: 21
      }
    }, /*#__PURE__*/store.React.createElement(Highlight, {
      text: item.hint,
      words: words,
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 263,
        columnNumber: 23
      }
    })), item.shortcut && /*#__PURE__*/store.React.createElement(Kbd, {
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 266,
        columnNumber: 37
      }
    }, item.shortcut)))))), /*#__PURE__*/store.React.createElement("div", {
      role: "status",
      className: "palette-none",
      __source: {
        fileName: _jsxFileName$4,
        lineNumber: 273,
        columnNumber: 7
      }
    }, !items.length && "No matches"));
  }

  const style$1 = document.createElement("style");
  style$1.textContent = ".help-groups {\n  columns: 2 240px;\n  column-gap: 32px;\n}\n.help-groups section {\n  margin-bottom: 20px;\n  break-inside: avoid;\n}\n.help-groups h3 {\n  margin: 0 0 4px;\n  color: var(--muted);\n  font-size: 12px;\n  font-weight: 600;\n}\n.help-groups dl {\n  margin: 0;\n}\n.help-groups dl > div {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  min-height: 28px;\n}\n.help-groups dd {\n  margin: 0;\n}\n";
  document.head.append(style$1);

  var _jsxFileName$3 = "demo/workspace/ui/KeyboardHelp.tsx";
  /** The app's own groups come first, then those of the page. */
  const FIRST = ["General", "Go to"];
  function KeyboardHelp({
    onClose
  }) {
    const groups = new Map(FIRST.map(group => [group, []]));
    for (const shortcut of useShortcutList()) {
      groups.set(shortcut.group, [...(groups.get(shortcut.group) ?? []), shortcut]);
    }
    return /*#__PURE__*/store.React.createElement(Dialog, {
      title: "Keyboard shortcuts",
      onClose: onClose,
      className: "help",
      __source: {
        fileName: _jsxFileName$3,
        lineNumber: 16,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("div", {
      className: "help-groups",
      __source: {
        fileName: _jsxFileName$3,
        lineNumber: 17,
        columnNumber: 7
      }
    }, [...groups].map(([group, shortcuts]) => /*#__PURE__*/store.React.createElement("section", {
      key: group,
      __source: {
        fileName: _jsxFileName$3,
        lineNumber: 19,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement("h3", {
      __source: {
        fileName: _jsxFileName$3,
        lineNumber: 20,
        columnNumber: 13
      }
    }, group), /*#__PURE__*/store.React.createElement("dl", {
      __source: {
        fileName: _jsxFileName$3,
        lineNumber: 21,
        columnNumber: 13
      }
    }, shortcuts.map(({
      key,
      description
    }) => /*#__PURE__*/store.React.createElement("div", {
      key: key,
      __source: {
        fileName: _jsxFileName$3,
        lineNumber: 23,
        columnNumber: 17
      }
    }, /*#__PURE__*/store.React.createElement("dt", {
      __source: {
        fileName: _jsxFileName$3,
        lineNumber: 24,
        columnNumber: 19
      }
    }, description), /*#__PURE__*/store.React.createElement("dd", {
      __source: {
        fileName: _jsxFileName$3,
        lineNumber: 25,
        columnNumber: 19
      }
    }, /*#__PURE__*/store.React.createElement(Kbd, {
      __source: {
        fileName: _jsxFileName$3,
        lineNumber: 26,
        columnNumber: 21
      }
    }, key)))))))));
  }

  const style = document.createElement("style");
  style.textContent = ".ui-dialog.save-view {\n  width: min(400px, calc(100vw - 32px));\n}\n.save-view label {\n  display: grid;\n  gap: 4px;\n  color: var(--muted);\n  font-size: 12px;\n}\n.save-view input {\n  box-sizing: border-box;\n  width: 100%;\n  height: 32px;\n  padding: 0 10px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background: var(--panel);\n  color: var(--text);\n  font: 13px var(--font);\n}\n.save-view input:focus-visible {\n  border-color: var(--accent);\n  outline: 1px solid var(--accent);\n}\n.save-view p {\n  margin: 8px 0 16px;\n  color: var(--muted);\n}\n.save-view footer {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n";
  document.head.append(style);

  var _jsxFileName$2 = "demo/workspace/ui/SaveView.tsx";
  function SaveViewButton({
    view
  }) {
    const [open, setOpen] = store.reactExports.useState(false);
    return /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement(Button, {
      size: "small",
      variant: "ghost",
      onClick: () => setOpen(true),
      __source: {
        fileName: _jsxFileName$2,
        lineNumber: 12,
        columnNumber: 7
      }
    }, "Save view"), open && /*#__PURE__*/store.React.createElement(SaveViewDialog, {
      view: view,
      onClose: () => setOpen(false),
      __source: {
        fileName: _jsxFileName$2,
        lineNumber: 15,
        columnNumber: 16
      }
    }));
  }
  function SaveViewDialog({
    view,
    onClose
  }) {
    const [name, setName] = store.reactExports.useState("");
    const trimmed = name.trim();
    return /*#__PURE__*/store.React.createElement(Dialog, {
      title: "Save view",
      onClose: onClose,
      className: "save-view",
      __source: {
        fileName: _jsxFileName$2,
        lineNumber: 24,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("form", {
      onSubmit: event => {
        event.preventDefault();
        if (!trimmed) return;
        dispatch(store.viewSaved({
          id: `view-${newId()}`,
          name: trimmed,
          view
        }));
        toast(`Saved view "${trimmed}"`);
        onClose();
      },
      __source: {
        fileName: _jsxFileName$2,
        lineNumber: 25,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("label", {
      __source: {
        fileName: _jsxFileName$2,
        lineNumber: 34,
        columnNumber: 9
      }
    }, "Name", /*#__PURE__*/store.React.createElement("input", {
      value: name,
      onChange: event => setName(event.target.value),
      maxLength: 60,
      required: true,
      autoComplete: "off",
      __source: {
        fileName: _jsxFileName$2,
        lineNumber: 36,
        columnNumber: 11
      }
    })), /*#__PURE__*/store.React.createElement("p", {
      __source: {
        fileName: _jsxFileName$2,
        lineNumber: 38,
        columnNumber: 9
      }
    }, "Keeps the filters, search, grouping, order, and layout. It appears in the sidebar."), /*#__PURE__*/store.React.createElement("footer", {
      __source: {
        fileName: _jsxFileName$2,
        lineNumber: 39,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(Button, {
      onClick: onClose,
      __source: {
        fileName: _jsxFileName$2,
        lineNumber: 40,
        columnNumber: 11
      }
    }, "Cancel"), /*#__PURE__*/store.React.createElement(Button, {
      type: "submit",
      variant: "primary",
      disabled: !trimmed,
      __source: {
        fileName: _jsxFileName$2,
        lineNumber: 41,
        columnNumber: 11
      }
    }, "Save view"))));
  }

  var _jsxFileName$1 = "demo/workspace/ui/App.tsx";

  /** Rendered inside a StoreProvider, so a new store remounts all of it. */
  function App() {
    return /*#__PURE__*/store.React.createElement("div", {
      className: "app",
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 26,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement(Workspace, {
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 27,
        columnNumber: 7
      }
    }), /*#__PURE__*/store.React.createElement(PerfPane, {
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 28,
        columnNumber: 7
      }
    }), /*#__PURE__*/store.React.createElement(ToastRegion, {
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 29,
        columnNumber: 7
      }
    }));
  }
  function Workspace() {
    const ready = useSelect("status")?.phase === "ready";
    return ready ? /*#__PURE__*/store.React.createElement(Shell, {
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 36,
        columnNumber: 18
      }
    }) : /*#__PURE__*/store.React.createElement(Loading, {
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 36,
        columnNumber: 30
      }
    });
  }
  const STORE_NAMES = {
    main: "main thread",
    worker: "worker"
  };
  function Loading() {
    const {
      mode,
      size,
      switching
    } = useRuntime();
    const other = mode === "main" ? "worker" : "main";
    return /*#__PURE__*/store.React.createElement("main", {
      className: "app-loading",
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 45,
        columnNumber: 5
      }
    }, switching ? /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement(Spinner, {
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 48,
        columnNumber: 11
      }
    }), /*#__PURE__*/store.React.createElement("p", {
      role: "status",
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 49,
        columnNumber: 11
      }
    }, "Loading ", size.toLocaleString(), " issues into the ", STORE_NAMES[mode], " store"), /*#__PURE__*/store.React.createElement("p", {
      className: "app-loading-note",
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 52,
        columnNumber: 11
      }
    }, "The main thread draws every frame of this animation. When it stops, the page is blocked.")) : /*#__PURE__*/store.React.createElement(EmptyState, {
      title: `The ${STORE_NAMES[mode]} store could not load`,
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 57,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement("p", {
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 58,
        columnNumber: 11
      }
    }, "The browser console has the details."), /*#__PURE__*/store.React.createElement(Button, {
      onClick: () => setMode(other),
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 59,
        columnNumber: 11
      }
    }, "Use the ", STORE_NAMES[other], " store")));
  }

  /** Not a CSS animation, because those can keep running while the main thread is blocked. */
  function Spinner() {
    const arc = store.reactExports.useRef(null);
    const time = store.reactExports.useRef(null);
    store.reactExports.useEffect(() => {
      const still = matchMedia("(prefers-reduced-motion: reduce)");
      const started = performance.now();
      let frame = requestAnimationFrame(function draw() {
        const elapsed = performance.now() - started;
        if (!still.matches) arc.current.style.transform = `rotate(${elapsed * 0.36}deg)`;
        time.current.textContent = `${(elapsed / 1_000).toFixed(1)}s`;
        frame = requestAnimationFrame(draw);
      });
      return () => cancelAnimationFrame(frame);
    }, []);
    return /*#__PURE__*/store.React.createElement("div", {
      className: "app-spinner",
      "aria-hidden": "true",
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 82,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement("svg", {
      width: "72",
      height: "72",
      viewBox: "0 0 72 72",
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 83,
        columnNumber: 7
      }
    }, /*#__PURE__*/store.React.createElement("circle", {
      cx: "36",
      cy: "36",
      r: "32",
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 84,
        columnNumber: 9
      }
    }), /*#__PURE__*/store.React.createElement("circle", {
      ref: arc,
      cx: "36",
      cy: "36",
      r: "32",
      pathLength: "100",
      strokeDasharray: "28 72",
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 85,
        columnNumber: 9
      }
    })), /*#__PURE__*/store.React.createElement("span", {
      ref: time,
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 87,
        columnNumber: 7
      }
    }, "0.0s"));
  }
  const wideQuery = matchMedia("(min-width: 900px)");
  function subscribeWide(changed) {
    wideQuery.addEventListener("change", changed);
    return () => wideQuery.removeEventListener("change", changed);
  }

  // Outside the component, because a new store remounts the shell.
  let sidebarHidden = false;

  /** On a wide screen the sidebar is a column. On a narrow one it lies over the page until it is used. */
  function useSidebar() {
    const wide = store.reactExports.useSyncExternalStore(subscribeWide, () => wideQuery.matches);
    const [hidden, setHidden] = store.reactExports.useState(sidebarHidden);
    const [overlay, setOverlay] = store.reactExports.useState(false);
    const toggle = store.reactExports.useCallback(() => {
      if (wideQuery.matches) setHidden(sidebarHidden = !sidebarHidden);else setOverlay(open => !open);
    }, []);
    const open = wide ? !hidden : overlay;
    const before = store.reactExports.useRef(open);
    store.reactExports.useEffect(() => {
      if (before.current === open) return;
      before.current = open;
      // The button that was used now lies under the sidebar, or is gone.
      if (open && !wide || document.activeElement === document.body) {
        document.querySelector(".app-sidebar-toggle")?.focus();
      }
    }, [open, wide]);
    return {
      wide,
      open,
      toggle,
      closeOverlay: store.reactExports.useCallback(() => setOverlay(false), [])
    };
  }
  const focusPage = () => document.getElementById("main")?.focus({
    preventScroll: true
  });
  const Shell = store.reactExports.memo(() => {
    const route = useRoute();
    const [dialog, setDialog] = store.reactExports.useState(null);
    const request = useCreateIssueRequest();
    const {
      wide,
      open,
      toggle,
      closeOverlay
    } = useSidebar();
    const undo = useSelect("sidebar")?.undo;
    const defaults = useIssueDefaults(route);
    const overlay = open && !wide;
    store.reactExports.useEffect(() => {
      if (!overlay) return;
      closeOverlay();
      focusPage();
      // Only a new page closes it.
    }, [route]);
    const closeDialog = store.reactExports.useCallback(() => setDialog(null), []);
    const showHelp = store.reactExports.useCallback(() => setDialog("help"), []);
    const showPalette = store.reactExports.useCallback(() => setDialog("palette"), []);
    const newIssue = store.reactExports.useRef(() => {});
    newIssue.current = () => openCreateIssue(defaults);
    const createIssue = store.reactExports.useCallback(() => newIssue.current(), []);
    const general = {
      group: "General"
    };
    // Shortcuts with mod also run while a dialog is open.
    const inDialog = () => !!document.querySelector("dialog[open]");
    useShortcut("mod+k", () => dialog === "palette" ? closeDialog() : inDialog() || showPalette(), {
      ...general,
      description: "Search and commands"
    });
    useShortcut("/", showPalette, {
      ...general,
      description: "Search"
    });
    useShortcut("c", createIssue, {
      ...general,
      description: "New issue"
    });
    useShortcut("mod+z", () => inDialog() || undoLast(undo), {
      ...general,
      description: "Undo"
    });
    useShortcut("[", toggle, {
      ...general,
      description: "Show or hide the sidebar"
    });
    useShortcut("?", showHelp, {
      ...general,
      description: "Keyboard shortcuts"
    });
    const go = {
      group: "Go to"
    };
    useShortcut("g i", () => navigate({
      page: "inbox"
    }), {
      ...go,
      description: "Inbox"
    });
    useShortcut("g m", () => navigate({
      page: "issues",
      view: store.viewOf({
        type: "assigned",
        id: store.ME
      })
    }), {
      ...go,
      description: "My issues"
    });
    useShortcut("g a", () => navigate({
      page: "issues",
      view: store.viewOf({
        type: "all"
      })
    }), {
      ...go,
      description: "All issues"
    });
    useShortcut("g p", () => navigate({
      page: "projects",
      team: null
    }), {
      ...go,
      description: "Projects"
    });
    return /*#__PURE__*/store.React.createElement(store.React.Fragment, null, /*#__PURE__*/store.React.createElement("a", {
      className: "app-skip",
      href: "#main",
      onClick: event => {
        // The hash holds the route.
        event.preventDefault();
        focusPage();
      },
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 178,
        columnNumber: 7
      }
    }, "Skip to the page"), open && /*#__PURE__*/store.React.createElement("div", {
      className: overlay ? "app-sidebar app-overlay" : "app-sidebar",
      onKeyDown: event => {
        if (!overlay || event.key !== "Escape") return;
        // The page has its own use for it.
        event.stopPropagation();
        toggle();
      },
      onBlur: event => {
        const next = event.relatedTarget;
        if (overlay && next && !event.currentTarget.contains(next)) closeOverlay();
      },
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 190,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(Sidebar, {
      onSearch: showPalette,
      onNewIssue: createIssue,
      onHelp: showHelp,
      onHide: toggle,
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 203,
        columnNumber: 11
      }
    })), overlay && /*#__PURE__*/store.React.createElement("div", {
      className: "app-backdrop",
      onClick: toggle,
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 206,
        columnNumber: 19
      }
    }), /*#__PURE__*/store.React.createElement("div", {
      className: "app-column",
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 207,
        columnNumber: 7
      }
    }, (!open || overlay) && /*#__PURE__*/store.React.createElement("div", {
      className: "app-bar",
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 209,
        columnNumber: 11
      }
    }, /*#__PURE__*/store.React.createElement(IconButton, {
      label: "Show sidebar",
      className: "app-sidebar-toggle",
      onClick: toggle,
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 210,
        columnNumber: 13
      }
    }, /*#__PURE__*/store.React.createElement(NavIcon, {
      name: "panel",
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 211,
        columnNumber: 15
      }
    })), /*#__PURE__*/store.React.createElement(IconButton, {
      label: "Search",
      onClick: showPalette,
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 213,
        columnNumber: 13
      }
    }, /*#__PURE__*/store.React.createElement(NavIcon, {
      name: "search",
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 214,
        columnNumber: 15
      }
    })), /*#__PURE__*/store.React.createElement(IconButton, {
      label: "New issue",
      onClick: createIssue,
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 216,
        columnNumber: 13
      }
    }, /*#__PURE__*/store.React.createElement(NavIcon, {
      name: "plus",
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 217,
        columnNumber: 15
      }
    }))), /*#__PURE__*/store.React.createElement("main", {
      id: "main",
      className: "app-main",
      tabIndex: -1,
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 221,
        columnNumber: 9
      }
    }, /*#__PURE__*/store.React.createElement(Page, {
      route: route,
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 222,
        columnNumber: 11
      }
    }))), dialog === "palette" && /*#__PURE__*/store.React.createElement(CommandPalette, {
      onClose: closeDialog,
      onHelp: showHelp,
      onNewIssue: createIssue,
      onToggleSidebar: toggle,
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 226,
        columnNumber: 9
      }
    }), dialog === "help" && /*#__PURE__*/store.React.createElement(KeyboardHelp, {
      onClose: closeDialog,
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 228,
        columnNumber: 29
      }
    }), request && /*#__PURE__*/store.React.createElement(CreateIssue, {
      defaults: request.defaults,
      onClose: request.close,
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 229,
        columnNumber: 19
      }
    }));
  });

  /** A new issue belongs to what is on screen. */
  function useIssueDefaults(route) {
    const {
      projects
    } = useDirectory();
    const defaults = route.page === "issues" ? createDefaults(route.view, projects) : route.page === "project" ? {
      project: route.id,
      team: projects[route.id]?.team
    } : route.page === "cycle" ? {
      cycle: route.id
    } : "team" in route && route.team !== null ? {
      team: route.team
    } : {};
    const cycle = useSelect("cycle", defaults.cycle ?? -1);
    return cycle && cycle.id === defaults.cycle ? {
      ...defaults,
      team: cycle.team
    } : defaults;
  }
  const TITLES = {
    inbox: "Inbox",
    projects: "Projects",
    insights: "Insights",
    cycles: "Cycles",
    project: "Project",
    cycle: "Cycle",
    issue: "Issue"
  };
  function Page({
    route
  }) {
    const {
      page
    } = route;
    store.reactExports.useEffect(() => {
      // Lists set their own.
      if (page !== "issues") document.title = `${TITLES[page]} · Workspace`;
    }, [page]);
    return /*#__PURE__*/store.React.createElement(ErrorBoundary, {
      route: route,
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 269,
        columnNumber: 5
      }
    }, /*#__PURE__*/store.React.createElement(Content, {
      key: "id" in route ? `${page} ${route.id}` : page,
      route: route,
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 271,
        columnNumber: 7
      }
    }));
  }
  function Content({
    route
  }) {
    switch (route.page) {
      case "issues":
        return /*#__PURE__*/store.React.createElement(Issues, {
          view: route.view,
          __source: {
            fileName: _jsxFileName$1,
            lineNumber: 279,
            columnNumber: 14
          }
        });
      case "issue":
        return /*#__PURE__*/store.React.createElement(IssuePage, {
          id: route.id,
          __source: {
            fileName: _jsxFileName$1,
            lineNumber: 281,
            columnNumber: 14
          }
        });
      case "inbox":
        return /*#__PURE__*/store.React.createElement(InboxPage, {
          __source: {
            fileName: _jsxFileName$1,
            lineNumber: 283,
            columnNumber: 14
          }
        });
      case "projects":
        return /*#__PURE__*/store.React.createElement(ProjectsPage, {
          team: route.team,
          __source: {
            fileName: _jsxFileName$1,
            lineNumber: 285,
            columnNumber: 14
          }
        });
      case "project":
        return /*#__PURE__*/store.React.createElement(ProjectPage, {
          id: route.id,
          __source: {
            fileName: _jsxFileName$1,
            lineNumber: 287,
            columnNumber: 14
          }
        });
      case "cycles":
        return /*#__PURE__*/store.React.createElement(CyclesPage, {
          team: route.team,
          __source: {
            fileName: _jsxFileName$1,
            lineNumber: 289,
            columnNumber: 14
          }
        });
      case "cycle":
        return /*#__PURE__*/store.React.createElement(CyclePage, {
          id: route.id,
          __source: {
            fileName: _jsxFileName$1,
            lineNumber: 291,
            columnNumber: 14
          }
        });
      case "insights":
        return /*#__PURE__*/store.React.createElement(InsightsPage, {
          team: route.team,
          __source: {
            fileName: _jsxFileName$1,
            lineNumber: 293,
            columnNumber: 14
          }
        });
    }
  }
  function Issues({
    view
  }) {
    const title = useTitle(view);
    const favorite = favoriteOf(view, useSelect("sidebar")?.savedViews);
    store.reactExports.useEffect(() => {
      document.title = `${title} · Workspace`;
    }, [title]);
    return /*#__PURE__*/store.React.createElement(IssuesView, {
      view: view,
      title: title,
      onChange: next => navigate({
        page: "issues",
        view: next
      }, {
        replace: next.query !== view.query
      }),
      header: /*#__PURE__*/store.React.createElement(store.React.Fragment, null, favorite && /*#__PURE__*/store.React.createElement(FavoriteButton, Object.assign({}, favorite, {
        __source: {
          fileName: _jsxFileName$1,
          lineNumber: 310,
          columnNumber: 24
        }
      })), /*#__PURE__*/store.React.createElement(SaveViewButton, {
        view: view,
        __source: {
          fileName: _jsxFileName$1,
          lineNumber: 311,
          columnNumber: 11
        }
      })),
      __source: {
        fileName: _jsxFileName$1,
        lineNumber: 304,
        columnNumber: 5
      }
    });
  }
  function useTitle({
    scope
  }) {
    const {
      people,
      teams,
      projects
    } = useDirectory();
    const cycle = useSelect("cycle", scope.type === "cycle" ? scope.id : -1);
    switch (scope.type) {
      case "all":
        return "All issues";
      case "team":
        return teams[scope.id]?.name ?? "Team";
      case "project":
        return projects[scope.id]?.name ?? "Project";
      case "cycle":
        return cycle?.id === scope.id ? `${teams[cycle.team]?.name ?? "Team"}, ${cycle.name}` : "Cycle";
      case "assigned":
        return scope.id === store.ME ? "My issues" : `Assigned to ${people[scope.id]?.name ?? "someone"}`;
      case "created":
        return `Created by ${scope.id === store.ME ? "me" : people[scope.id]?.name ?? "someone"}`;
    }
  }

  /** The saved view on screen, or else its team or project. Other lists are in the sidebar already. */
  function favoriteOf(view, savedViews) {
    const saved = findSaved(view, savedViews);
    if (saved) return {
      kind: "view",
      id: saved.id
    };
    const {
      scope
    } = view;
    return scope.type === "team" || scope.type === "project" ? {
      kind: scope.type,
      id: scope.id
    } : null;
  }
  class ErrorBoundary extends store.reactExports.Component {
    state = {
      error: null
    };
    static getDerivedStateFromError = error => ({
      error: error instanceof Error ? error : new Error(String(error))
    });
    componentDidUpdate(before) {
      if (this.state.error && before.route !== this.props.route) this.setState({
        error: null
      });
    }
    render() {
      const {
        error
      } = this.state;
      if (!error) return this.props.children;
      return /*#__PURE__*/store.React.createElement("div", {
        role: "alert",
        __source: {
          fileName: _jsxFileName$1,
          lineNumber: 357,
          columnNumber: 7
        }
      }, /*#__PURE__*/store.React.createElement(EmptyState, {
        title: "This page stopped working",
        __source: {
          fileName: _jsxFileName$1,
          lineNumber: 358,
          columnNumber: 9
        }
      }, /*#__PURE__*/store.React.createElement("p", {
        __source: {
          fileName: _jsxFileName$1,
          lineNumber: 359,
          columnNumber: 11
        }
      }, error.message), /*#__PURE__*/store.React.createElement(Button, {
        onClick: () => this.setState({
          error: null
        }),
        __source: {
          fileName: _jsxFileName$1,
          lineNumber: 360,
          columnNumber: 11
        }
      }, "Try again")));
    }
  }

  var _jsxFileName = "demo/workspace/main.tsx";
  start();
  createRoot(document.getElementById("root")).render( /*#__PURE__*/store.React.createElement(StoreProvider, {
    __source: {
      fileName: _jsxFileName,
      lineNumber: 9,
      columnNumber: 3
    }
  }, /*#__PURE__*/store.React.createElement(App, {
    __source: {
      fileName: _jsxFileName,
      lineNumber: 10,
      columnNumber: 5
    }
  })));

}));
//# sourceMappingURL=main.js.map

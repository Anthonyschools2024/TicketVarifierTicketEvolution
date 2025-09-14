(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function n(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=n(l);fetch(l.href,u)}})();function Tm(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Ou={exports:{}},es={},Au={exports:{}},Z={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var op;function Ly(){if(op)return Z;op=1;var i=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.provider"),d=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),w=Symbol.for("react.lazy"),y=Symbol.iterator;function E(C){return C===null||typeof C!="object"?null:(C=y&&C[y]||C["@@iterator"],typeof C=="function"?C:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,z={};function H(C,P,X){this.props=C,this.context=P,this.refs=z,this.updater=X||R}H.prototype.isReactComponent={},H.prototype.setState=function(C,P){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,P,"setState")},H.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function de(){}de.prototype=H.prototype;function _e(C,P,X){this.props=C,this.context=P,this.refs=z,this.updater=X||R}var pe=_e.prototype=new de;pe.constructor=_e,L(pe,H.prototype),pe.isPureReactComponent=!0;var se=Array.isArray,Fe=Object.prototype.hasOwnProperty,De={current:null},Le={key:!0,ref:!0,__self:!0,__source:!0};function Je(C,P,X){var re,le={},ae=null,ye=null;if(P!=null)for(re in P.ref!==void 0&&(ye=P.ref),P.key!==void 0&&(ae=""+P.key),P)Fe.call(P,re)&&!Le.hasOwnProperty(re)&&(le[re]=P[re]);var he=arguments.length-2;if(he===1)le.children=X;else if(1<he){for(var Te=Array(he),Et=0;Et<he;Et++)Te[Et]=arguments[Et+2];le.children=Te}if(C&&C.defaultProps)for(re in he=C.defaultProps,he)le[re]===void 0&&(le[re]=he[re]);return{$$typeof:i,type:C,key:ae,ref:ye,props:le,_owner:De.current}}function ct(C,P){return{$$typeof:i,type:C.type,key:P,ref:C.ref,props:C.props,_owner:C._owner}}function st(C){return typeof C=="object"&&C!==null&&C.$$typeof===i}function J(C){var P={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(X){return P[X]})}var me=/\/+/g;function Re(C,P){return typeof C=="object"&&C!==null&&C.key!=null?J(""+C.key):P.toString(36)}function Qe(C,P,X,re,le){var ae=typeof C;(ae==="undefined"||ae==="boolean")&&(C=null);var ye=!1;if(C===null)ye=!0;else switch(ae){case"string":case"number":ye=!0;break;case"object":switch(C.$$typeof){case i:case e:ye=!0}}if(ye)return ye=C,le=le(ye),C=re===""?"."+Re(ye,0):re,se(le)?(X="",C!=null&&(X=C.replace(me,"$&/")+"/"),Qe(le,P,X,"",function(Et){return Et})):le!=null&&(st(le)&&(le=ct(le,X+(!le.key||ye&&ye.key===le.key?"":(""+le.key).replace(me,"$&/")+"/")+C)),P.push(le)),1;if(ye=0,re=re===""?".":re+":",se(C))for(var he=0;he<C.length;he++){ae=C[he];var Te=re+Re(ae,he);ye+=Qe(ae,P,X,Te,le)}else if(Te=E(C),typeof Te=="function")for(C=Te.call(C),he=0;!(ae=C.next()).done;)ae=ae.value,Te=re+Re(ae,he++),ye+=Qe(ae,P,X,Te,le);else if(ae==="object")throw P=String(C),Error("Objects are not valid as a React child (found: "+(P==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":P)+"). If you meant to render a collection of children, use an array instead.");return ye}function $t(C,P,X){if(C==null)return C;var re=[],le=0;return Qe(C,re,"","",function(ae){return P.call(X,ae,le++)}),re}function dt(C){if(C._status===-1){var P=C._result;P=P(),P.then(function(X){(C._status===0||C._status===-1)&&(C._status=1,C._result=X)},function(X){(C._status===0||C._status===-1)&&(C._status=2,C._result=X)}),C._status===-1&&(C._status=0,C._result=P)}if(C._status===1)return C._result.default;throw C._result}var xe={current:null},M={transition:null},G={ReactCurrentDispatcher:xe,ReactCurrentBatchConfig:M,ReactCurrentOwner:De};function U(){throw Error("act(...) is not supported in production builds of React.")}return Z.Children={map:$t,forEach:function(C,P,X){$t(C,function(){P.apply(this,arguments)},X)},count:function(C){var P=0;return $t(C,function(){P++}),P},toArray:function(C){return $t(C,function(P){return P})||[]},only:function(C){if(!st(C))throw Error("React.Children.only expected to receive a single React element child.");return C}},Z.Component=H,Z.Fragment=n,Z.Profiler=l,Z.PureComponent=_e,Z.StrictMode=s,Z.Suspense=m,Z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=G,Z.act=U,Z.cloneElement=function(C,P,X){if(C==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+C+".");var re=L({},C.props),le=C.key,ae=C.ref,ye=C._owner;if(P!=null){if(P.ref!==void 0&&(ae=P.ref,ye=De.current),P.key!==void 0&&(le=""+P.key),C.type&&C.type.defaultProps)var he=C.type.defaultProps;for(Te in P)Fe.call(P,Te)&&!Le.hasOwnProperty(Te)&&(re[Te]=P[Te]===void 0&&he!==void 0?he[Te]:P[Te])}var Te=arguments.length-2;if(Te===1)re.children=X;else if(1<Te){he=Array(Te);for(var Et=0;Et<Te;Et++)he[Et]=arguments[Et+2];re.children=he}return{$$typeof:i,type:C.type,key:le,ref:ae,props:re,_owner:ye}},Z.createContext=function(C){return C={$$typeof:d,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},C.Provider={$$typeof:u,_context:C},C.Consumer=C},Z.createElement=Je,Z.createFactory=function(C){var P=Je.bind(null,C);return P.type=C,P},Z.createRef=function(){return{current:null}},Z.forwardRef=function(C){return{$$typeof:f,render:C}},Z.isValidElement=st,Z.lazy=function(C){return{$$typeof:w,_payload:{_status:-1,_result:C},_init:dt}},Z.memo=function(C,P){return{$$typeof:g,type:C,compare:P===void 0?null:P}},Z.startTransition=function(C){var P=M.transition;M.transition={};try{C()}finally{M.transition=P}},Z.unstable_act=U,Z.useCallback=function(C,P){return xe.current.useCallback(C,P)},Z.useContext=function(C){return xe.current.useContext(C)},Z.useDebugValue=function(){},Z.useDeferredValue=function(C){return xe.current.useDeferredValue(C)},Z.useEffect=function(C,P){return xe.current.useEffect(C,P)},Z.useId=function(){return xe.current.useId()},Z.useImperativeHandle=function(C,P,X){return xe.current.useImperativeHandle(C,P,X)},Z.useInsertionEffect=function(C,P){return xe.current.useInsertionEffect(C,P)},Z.useLayoutEffect=function(C,P){return xe.current.useLayoutEffect(C,P)},Z.useMemo=function(C,P){return xe.current.useMemo(C,P)},Z.useReducer=function(C,P,X){return xe.current.useReducer(C,P,X)},Z.useRef=function(C){return xe.current.useRef(C)},Z.useState=function(C){return xe.current.useState(C)},Z.useSyncExternalStore=function(C,P,X){return xe.current.useSyncExternalStore(C,P,X)},Z.useTransition=function(){return xe.current.useTransition()},Z.version="18.3.1",Z}var lp;function yc(){return lp||(lp=1,Au.exports=Ly()),Au.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ap;function My(){if(ap)return es;ap=1;var i=yc(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,l=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,u={key:!0,ref:!0,__self:!0,__source:!0};function d(f,m,g){var w,y={},E=null,R=null;g!==void 0&&(E=""+g),m.key!==void 0&&(E=""+m.key),m.ref!==void 0&&(R=m.ref);for(w in m)s.call(m,w)&&!u.hasOwnProperty(w)&&(y[w]=m[w]);if(f&&f.defaultProps)for(w in m=f.defaultProps,m)y[w]===void 0&&(y[w]=m[w]);return{$$typeof:e,type:f,key:E,ref:R,props:y,_owner:l.current}}return es.Fragment=n,es.jsx=d,es.jsxs=d,es}var up;function by(){return up||(up=1,Ou.exports=My()),Ou.exports}var q=by(),rt=yc();const Fy=Tm(rt);var $o={},Du={exports:{}},_t={},Lu={exports:{}},Mu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cp;function Uy(){return cp||(cp=1,(function(i){function e(M,G){var U=M.length;M.push(G);e:for(;0<U;){var C=U-1>>>1,P=M[C];if(0<l(P,G))M[C]=G,M[U]=P,U=C;else break e}}function n(M){return M.length===0?null:M[0]}function s(M){if(M.length===0)return null;var G=M[0],U=M.pop();if(U!==G){M[0]=U;e:for(var C=0,P=M.length,X=P>>>1;C<X;){var re=2*(C+1)-1,le=M[re],ae=re+1,ye=M[ae];if(0>l(le,U))ae<P&&0>l(ye,le)?(M[C]=ye,M[ae]=U,C=ae):(M[C]=le,M[re]=U,C=re);else if(ae<P&&0>l(ye,U))M[C]=ye,M[ae]=U,C=ae;else break e}}return G}function l(M,G){var U=M.sortIndex-G.sortIndex;return U!==0?U:M.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var u=performance;i.unstable_now=function(){return u.now()}}else{var d=Date,f=d.now();i.unstable_now=function(){return d.now()-f}}var m=[],g=[],w=1,y=null,E=3,R=!1,L=!1,z=!1,H=typeof setTimeout=="function"?setTimeout:null,de=typeof clearTimeout=="function"?clearTimeout:null,_e=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function pe(M){for(var G=n(g);G!==null;){if(G.callback===null)s(g);else if(G.startTime<=M)s(g),G.sortIndex=G.expirationTime,e(m,G);else break;G=n(g)}}function se(M){if(z=!1,pe(M),!L)if(n(m)!==null)L=!0,dt(Fe);else{var G=n(g);G!==null&&xe(se,G.startTime-M)}}function Fe(M,G){L=!1,z&&(z=!1,de(Je),Je=-1),R=!0;var U=E;try{for(pe(G),y=n(m);y!==null&&(!(y.expirationTime>G)||M&&!J());){var C=y.callback;if(typeof C=="function"){y.callback=null,E=y.priorityLevel;var P=C(y.expirationTime<=G);G=i.unstable_now(),typeof P=="function"?y.callback=P:y===n(m)&&s(m),pe(G)}else s(m);y=n(m)}if(y!==null)var X=!0;else{var re=n(g);re!==null&&xe(se,re.startTime-G),X=!1}return X}finally{y=null,E=U,R=!1}}var De=!1,Le=null,Je=-1,ct=5,st=-1;function J(){return!(i.unstable_now()-st<ct)}function me(){if(Le!==null){var M=i.unstable_now();st=M;var G=!0;try{G=Le(!0,M)}finally{G?Re():(De=!1,Le=null)}}else De=!1}var Re;if(typeof _e=="function")Re=function(){_e(me)};else if(typeof MessageChannel<"u"){var Qe=new MessageChannel,$t=Qe.port2;Qe.port1.onmessage=me,Re=function(){$t.postMessage(null)}}else Re=function(){H(me,0)};function dt(M){Le=M,De||(De=!0,Re())}function xe(M,G){Je=H(function(){M(i.unstable_now())},G)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(M){M.callback=null},i.unstable_continueExecution=function(){L||R||(L=!0,dt(Fe))},i.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ct=0<M?Math.floor(1e3/M):5},i.unstable_getCurrentPriorityLevel=function(){return E},i.unstable_getFirstCallbackNode=function(){return n(m)},i.unstable_next=function(M){switch(E){case 1:case 2:case 3:var G=3;break;default:G=E}var U=E;E=G;try{return M()}finally{E=U}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(M,G){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var U=E;E=M;try{return G()}finally{E=U}},i.unstable_scheduleCallback=function(M,G,U){var C=i.unstable_now();switch(typeof U=="object"&&U!==null?(U=U.delay,U=typeof U=="number"&&0<U?C+U:C):U=C,M){case 1:var P=-1;break;case 2:P=250;break;case 5:P=1073741823;break;case 4:P=1e4;break;default:P=5e3}return P=U+P,M={id:w++,callback:G,priorityLevel:M,startTime:U,expirationTime:P,sortIndex:-1},U>C?(M.sortIndex=U,e(g,M),n(m)===null&&M===n(g)&&(z?(de(Je),Je=-1):z=!0,xe(se,U-C))):(M.sortIndex=P,e(m,M),L||R||(L=!0,dt(Fe))),M},i.unstable_shouldYield=J,i.unstable_wrapCallback=function(M){var G=E;return function(){var U=E;E=G;try{return M.apply(this,arguments)}finally{E=U}}}})(Mu)),Mu}var dp;function zy(){return dp||(dp=1,Lu.exports=Uy()),Lu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hp;function jy(){if(hp)return _t;hp=1;var i=yc(),e=zy();function n(t){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)r+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,l={};function u(t,r){d(t,r),d(t+"Capture",r)}function d(t,r){for(l[t]=r,t=0;t<r.length;t++)s.add(r[t])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),m=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,w={},y={};function E(t){return m.call(y,t)?!0:m.call(w,t)?!1:g.test(t)?y[t]=!0:(w[t]=!0,!1)}function R(t,r,o,a){if(o!==null&&o.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return a?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function L(t,r,o,a){if(r===null||typeof r>"u"||R(t,r,o,a))return!0;if(a)return!1;if(o!==null)switch(o.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function z(t,r,o,a,c,h,p){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=o,this.propertyName=t,this.type=r,this.sanitizeURL=h,this.removeEmptyString=p}var H={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){H[t]=new z(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var r=t[0];H[r]=new z(r,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){H[t]=new z(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){H[t]=new z(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){H[t]=new z(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){H[t]=new z(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){H[t]=new z(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){H[t]=new z(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){H[t]=new z(t,5,!1,t.toLowerCase(),null,!1,!1)});var de=/[\-:]([a-z])/g;function _e(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var r=t.replace(de,_e);H[r]=new z(r,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var r=t.replace(de,_e);H[r]=new z(r,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var r=t.replace(de,_e);H[r]=new z(r,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){H[t]=new z(t,1,!1,t.toLowerCase(),null,!1,!1)}),H.xlinkHref=new z("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){H[t]=new z(t,1,!1,t.toLowerCase(),null,!0,!0)});function pe(t,r,o,a){var c=H.hasOwnProperty(r)?H[r]:null;(c!==null?c.type!==0:a||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(L(r,o,c,a)&&(o=null),a||c===null?E(r)&&(o===null?t.removeAttribute(r):t.setAttribute(r,""+o)):c.mustUseProperty?t[c.propertyName]=o===null?c.type===3?!1:"":o:(r=c.attributeName,a=c.attributeNamespace,o===null?t.removeAttribute(r):(c=c.type,o=c===3||c===4&&o===!0?"":""+o,a?t.setAttributeNS(a,r,o):t.setAttribute(r,o))))}var se=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Fe=Symbol.for("react.element"),De=Symbol.for("react.portal"),Le=Symbol.for("react.fragment"),Je=Symbol.for("react.strict_mode"),ct=Symbol.for("react.profiler"),st=Symbol.for("react.provider"),J=Symbol.for("react.context"),me=Symbol.for("react.forward_ref"),Re=Symbol.for("react.suspense"),Qe=Symbol.for("react.suspense_list"),$t=Symbol.for("react.memo"),dt=Symbol.for("react.lazy"),xe=Symbol.for("react.offscreen"),M=Symbol.iterator;function G(t){return t===null||typeof t!="object"?null:(t=M&&t[M]||t["@@iterator"],typeof t=="function"?t:null)}var U=Object.assign,C;function P(t){if(C===void 0)try{throw Error()}catch(o){var r=o.stack.trim().match(/\n( *(at )?)/);C=r&&r[1]||""}return`
`+C+t}var X=!1;function re(t,r){if(!t||X)return"";X=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(k){var a=k}Reflect.construct(t,[],r)}else{try{r.call()}catch(k){a=k}t.call(r.prototype)}else{try{throw Error()}catch(k){a=k}t()}}catch(k){if(k&&a&&typeof k.stack=="string"){for(var c=k.stack.split(`
`),h=a.stack.split(`
`),p=c.length-1,_=h.length-1;1<=p&&0<=_&&c[p]!==h[_];)_--;for(;1<=p&&0<=_;p--,_--)if(c[p]!==h[_]){if(p!==1||_!==1)do if(p--,_--,0>_||c[p]!==h[_]){var v=`
`+c[p].replace(" at new "," at ");return t.displayName&&v.includes("<anonymous>")&&(v=v.replace("<anonymous>",t.displayName)),v}while(1<=p&&0<=_);break}}}finally{X=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?P(t):""}function le(t){switch(t.tag){case 5:return P(t.type);case 16:return P("Lazy");case 13:return P("Suspense");case 19:return P("SuspenseList");case 0:case 2:case 15:return t=re(t.type,!1),t;case 11:return t=re(t.type.render,!1),t;case 1:return t=re(t.type,!0),t;default:return""}}function ae(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Le:return"Fragment";case De:return"Portal";case ct:return"Profiler";case Je:return"StrictMode";case Re:return"Suspense";case Qe:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case J:return(t.displayName||"Context")+".Consumer";case st:return(t._context.displayName||"Context")+".Provider";case me:var r=t.render;return t=t.displayName,t||(t=r.displayName||r.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case $t:return r=t.displayName||null,r!==null?r:ae(t.type)||"Memo";case dt:r=t._payload,t=t._init;try{return ae(t(r))}catch{}}return null}function ye(t){var r=t.type;switch(t.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=r.render,t=t.displayName||t.name||"",r.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ae(r);case 8:return r===Je?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function he(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Te(t){var r=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function Et(t){var r=Te(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,r),a=""+t[r];if(!t.hasOwnProperty(r)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,h=o.set;return Object.defineProperty(t,r,{configurable:!0,get:function(){return c.call(this)},set:function(p){a=""+p,h.call(this,p)}}),Object.defineProperty(t,r,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(p){a=""+p},stopTracking:function(){t._valueTracker=null,delete t[r]}}}}function Ds(t){t._valueTracker||(t._valueTracker=Et(t))}function dd(t){if(!t)return!1;var r=t._valueTracker;if(!r)return!0;var o=r.getValue(),a="";return t&&(a=Te(t)?t.checked?"true":"false":t.value),t=a,t!==o?(r.setValue(t),!0):!1}function Ls(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ul(t,r){var o=r.checked;return U({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function hd(t,r){var o=r.defaultValue==null?"":r.defaultValue,a=r.checked!=null?r.checked:r.defaultChecked;o=he(r.value!=null?r.value:o),t._wrapperState={initialChecked:a,initialValue:o,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function fd(t,r){r=r.checked,r!=null&&pe(t,"checked",r,!1)}function zl(t,r){fd(t,r);var o=he(r.value),a=r.type;if(o!=null)a==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}r.hasOwnProperty("value")?jl(t,r.type,o):r.hasOwnProperty("defaultValue")&&jl(t,r.type,he(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(t.defaultChecked=!!r.defaultChecked)}function pd(t,r,o){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var a=r.type;if(!(a!=="submit"&&a!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+t._wrapperState.initialValue,o||r===t.value||(t.value=r),t.defaultValue=r}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function jl(t,r,o){(r!=="number"||Ls(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var mi=Array.isArray;function Ir(t,r,o,a){if(t=t.options,r){r={};for(var c=0;c<o.length;c++)r["$"+o[c]]=!0;for(o=0;o<t.length;o++)c=r.hasOwnProperty("$"+t[o].value),t[o].selected!==c&&(t[o].selected=c),c&&a&&(t[o].defaultSelected=!0)}else{for(o=""+he(o),r=null,c=0;c<t.length;c++){if(t[c].value===o){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}r!==null||t[c].disabled||(r=t[c])}r!==null&&(r.selected=!0)}}function Wl(t,r){if(r.dangerouslySetInnerHTML!=null)throw Error(n(91));return U({},r,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function md(t,r){var o=r.value;if(o==null){if(o=r.children,r=r.defaultValue,o!=null){if(r!=null)throw Error(n(92));if(mi(o)){if(1<o.length)throw Error(n(93));o=o[0]}r=o}r==null&&(r=""),o=r}t._wrapperState={initialValue:he(o)}}function gd(t,r){var o=he(r.value),a=he(r.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),r.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),a!=null&&(t.defaultValue=""+a)}function _d(t){var r=t.textContent;r===t._wrapperState.initialValue&&r!==""&&r!==null&&(t.value=r)}function vd(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Vl(t,r){return t==null||t==="http://www.w3.org/1999/xhtml"?vd(r):t==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ms,yd=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,o,a,c){MSApp.execUnsafeLocalFunction(function(){return t(r,o,a,c)})}:t})(function(t,r){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=r;else{for(Ms=Ms||document.createElement("div"),Ms.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=Ms.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;r.firstChild;)t.appendChild(r.firstChild)}});function gi(t,r){if(r){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=r;return}}t.textContent=r}var _i={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},U_=["Webkit","ms","Moz","O"];Object.keys(_i).forEach(function(t){U_.forEach(function(r){r=r+t.charAt(0).toUpperCase()+t.substring(1),_i[r]=_i[t]})});function wd(t,r,o){return r==null||typeof r=="boolean"||r===""?"":o||typeof r!="number"||r===0||_i.hasOwnProperty(t)&&_i[t]?(""+r).trim():r+"px"}function Ed(t,r){t=t.style;for(var o in r)if(r.hasOwnProperty(o)){var a=o.indexOf("--")===0,c=wd(o,r[o],a);o==="float"&&(o="cssFloat"),a?t.setProperty(o,c):t[o]=c}}var z_=U({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Hl(t,r){if(r){if(z_[t]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(n(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(n(61))}if(r.style!=null&&typeof r.style!="object")throw Error(n(62))}}function $l(t,r){if(t.indexOf("-")===-1)return typeof r.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Bl=null;function Gl(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Kl=null,Tr=null,kr=null;function Sd(t){if(t=zi(t)){if(typeof Kl!="function")throw Error(n(280));var r=t.stateNode;r&&(r=io(r),Kl(t.stateNode,t.type,r))}}function Cd(t){Tr?kr?kr.push(t):kr=[t]:Tr=t}function Id(){if(Tr){var t=Tr,r=kr;if(kr=Tr=null,Sd(t),r)for(t=0;t<r.length;t++)Sd(r[t])}}function Td(t,r){return t(r)}function kd(){}var ql=!1;function Rd(t,r,o){if(ql)return t(r,o);ql=!0;try{return Td(t,r,o)}finally{ql=!1,(Tr!==null||kr!==null)&&(kd(),Id())}}function vi(t,r){var o=t.stateNode;if(o===null)return null;var a=io(o);if(a===null)return null;o=a[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(n(231,r,typeof o));return o}var Ql=!1;if(f)try{var yi={};Object.defineProperty(yi,"passive",{get:function(){Ql=!0}}),window.addEventListener("test",yi,yi),window.removeEventListener("test",yi,yi)}catch{Ql=!1}function j_(t,r,o,a,c,h,p,_,v){var k=Array.prototype.slice.call(arguments,3);try{r.apply(o,k)}catch(x){this.onError(x)}}var wi=!1,bs=null,Fs=!1,Yl=null,W_={onError:function(t){wi=!0,bs=t}};function V_(t,r,o,a,c,h,p,_,v){wi=!1,bs=null,j_.apply(W_,arguments)}function H_(t,r,o,a,c,h,p,_,v){if(V_.apply(this,arguments),wi){if(wi){var k=bs;wi=!1,bs=null}else throw Error(n(198));Fs||(Fs=!0,Yl=k)}}function tr(t){var r=t,o=t;if(t.alternate)for(;r.return;)r=r.return;else{t=r;do r=t,(r.flags&4098)!==0&&(o=r.return),t=r.return;while(t)}return r.tag===3?o:null}function Nd(t){if(t.tag===13){var r=t.memoizedState;if(r===null&&(t=t.alternate,t!==null&&(r=t.memoizedState)),r!==null)return r.dehydrated}return null}function Pd(t){if(tr(t)!==t)throw Error(n(188))}function $_(t){var r=t.alternate;if(!r){if(r=tr(t),r===null)throw Error(n(188));return r!==t?null:t}for(var o=t,a=r;;){var c=o.return;if(c===null)break;var h=c.alternate;if(h===null){if(a=c.return,a!==null){o=a;continue}break}if(c.child===h.child){for(h=c.child;h;){if(h===o)return Pd(c),t;if(h===a)return Pd(c),r;h=h.sibling}throw Error(n(188))}if(o.return!==a.return)o=c,a=h;else{for(var p=!1,_=c.child;_;){if(_===o){p=!0,o=c,a=h;break}if(_===a){p=!0,a=c,o=h;break}_=_.sibling}if(!p){for(_=h.child;_;){if(_===o){p=!0,o=h,a=c;break}if(_===a){p=!0,a=h,o=c;break}_=_.sibling}if(!p)throw Error(n(189))}}if(o.alternate!==a)throw Error(n(190))}if(o.tag!==3)throw Error(n(188));return o.stateNode.current===o?t:r}function xd(t){return t=$_(t),t!==null?Od(t):null}function Od(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var r=Od(t);if(r!==null)return r;t=t.sibling}return null}var Ad=e.unstable_scheduleCallback,Dd=e.unstable_cancelCallback,B_=e.unstable_shouldYield,G_=e.unstable_requestPaint,Me=e.unstable_now,K_=e.unstable_getCurrentPriorityLevel,Xl=e.unstable_ImmediatePriority,Ld=e.unstable_UserBlockingPriority,Us=e.unstable_NormalPriority,q_=e.unstable_LowPriority,Md=e.unstable_IdlePriority,zs=null,Bt=null;function Q_(t){if(Bt&&typeof Bt.onCommitFiberRoot=="function")try{Bt.onCommitFiberRoot(zs,t,void 0,(t.current.flags&128)===128)}catch{}}var Dt=Math.clz32?Math.clz32:J_,Y_=Math.log,X_=Math.LN2;function J_(t){return t>>>=0,t===0?32:31-(Y_(t)/X_|0)|0}var js=64,Ws=4194304;function Ei(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Vs(t,r){var o=t.pendingLanes;if(o===0)return 0;var a=0,c=t.suspendedLanes,h=t.pingedLanes,p=o&268435455;if(p!==0){var _=p&~c;_!==0?a=Ei(_):(h&=p,h!==0&&(a=Ei(h)))}else p=o&~c,p!==0?a=Ei(p):h!==0&&(a=Ei(h));if(a===0)return 0;if(r!==0&&r!==a&&(r&c)===0&&(c=a&-a,h=r&-r,c>=h||c===16&&(h&4194240)!==0))return r;if((a&4)!==0&&(a|=o&16),r=t.entangledLanes,r!==0)for(t=t.entanglements,r&=a;0<r;)o=31-Dt(r),c=1<<o,a|=t[o],r&=~c;return a}function Z_(t,r){switch(t){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ev(t,r){for(var o=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,h=t.pendingLanes;0<h;){var p=31-Dt(h),_=1<<p,v=c[p];v===-1?((_&o)===0||(_&a)!==0)&&(c[p]=Z_(_,r)):v<=r&&(t.expiredLanes|=_),h&=~_}}function Jl(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function bd(){var t=js;return js<<=1,(js&4194240)===0&&(js=64),t}function Zl(t){for(var r=[],o=0;31>o;o++)r.push(t);return r}function Si(t,r,o){t.pendingLanes|=r,r!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,r=31-Dt(r),t[r]=o}function tv(t,r){var o=t.pendingLanes&~r;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=r,t.mutableReadLanes&=r,t.entangledLanes&=r,r=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<o;){var c=31-Dt(o),h=1<<c;r[c]=0,a[c]=-1,t[c]=-1,o&=~h}}function ea(t,r){var o=t.entangledLanes|=r;for(t=t.entanglements;o;){var a=31-Dt(o),c=1<<a;c&r|t[a]&r&&(t[a]|=r),o&=~c}}var fe=0;function Fd(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Ud,ta,zd,jd,Wd,na=!1,Hs=[],wn=null,En=null,Sn=null,Ci=new Map,Ii=new Map,Cn=[],nv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Vd(t,r){switch(t){case"focusin":case"focusout":wn=null;break;case"dragenter":case"dragleave":En=null;break;case"mouseover":case"mouseout":Sn=null;break;case"pointerover":case"pointerout":Ci.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ii.delete(r.pointerId)}}function Ti(t,r,o,a,c,h){return t===null||t.nativeEvent!==h?(t={blockedOn:r,domEventName:o,eventSystemFlags:a,nativeEvent:h,targetContainers:[c]},r!==null&&(r=zi(r),r!==null&&ta(r)),t):(t.eventSystemFlags|=a,r=t.targetContainers,c!==null&&r.indexOf(c)===-1&&r.push(c),t)}function rv(t,r,o,a,c){switch(r){case"focusin":return wn=Ti(wn,t,r,o,a,c),!0;case"dragenter":return En=Ti(En,t,r,o,a,c),!0;case"mouseover":return Sn=Ti(Sn,t,r,o,a,c),!0;case"pointerover":var h=c.pointerId;return Ci.set(h,Ti(Ci.get(h)||null,t,r,o,a,c)),!0;case"gotpointercapture":return h=c.pointerId,Ii.set(h,Ti(Ii.get(h)||null,t,r,o,a,c)),!0}return!1}function Hd(t){var r=nr(t.target);if(r!==null){var o=tr(r);if(o!==null){if(r=o.tag,r===13){if(r=Nd(o),r!==null){t.blockedOn=r,Wd(t.priority,function(){zd(o)});return}}else if(r===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function $s(t){if(t.blockedOn!==null)return!1;for(var r=t.targetContainers;0<r.length;){var o=ia(t.domEventName,t.eventSystemFlags,r[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var a=new o.constructor(o.type,o);Bl=a,o.target.dispatchEvent(a),Bl=null}else return r=zi(o),r!==null&&ta(r),t.blockedOn=o,!1;r.shift()}return!0}function $d(t,r,o){$s(t)&&o.delete(r)}function iv(){na=!1,wn!==null&&$s(wn)&&(wn=null),En!==null&&$s(En)&&(En=null),Sn!==null&&$s(Sn)&&(Sn=null),Ci.forEach($d),Ii.forEach($d)}function ki(t,r){t.blockedOn===r&&(t.blockedOn=null,na||(na=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,iv)))}function Ri(t){function r(c){return ki(c,t)}if(0<Hs.length){ki(Hs[0],t);for(var o=1;o<Hs.length;o++){var a=Hs[o];a.blockedOn===t&&(a.blockedOn=null)}}for(wn!==null&&ki(wn,t),En!==null&&ki(En,t),Sn!==null&&ki(Sn,t),Ci.forEach(r),Ii.forEach(r),o=0;o<Cn.length;o++)a=Cn[o],a.blockedOn===t&&(a.blockedOn=null);for(;0<Cn.length&&(o=Cn[0],o.blockedOn===null);)Hd(o),o.blockedOn===null&&Cn.shift()}var Rr=se.ReactCurrentBatchConfig,Bs=!0;function sv(t,r,o,a){var c=fe,h=Rr.transition;Rr.transition=null;try{fe=1,ra(t,r,o,a)}finally{fe=c,Rr.transition=h}}function ov(t,r,o,a){var c=fe,h=Rr.transition;Rr.transition=null;try{fe=4,ra(t,r,o,a)}finally{fe=c,Rr.transition=h}}function ra(t,r,o,a){if(Bs){var c=ia(t,r,o,a);if(c===null)Ea(t,r,a,Gs,o),Vd(t,a);else if(rv(c,t,r,o,a))a.stopPropagation();else if(Vd(t,a),r&4&&-1<nv.indexOf(t)){for(;c!==null;){var h=zi(c);if(h!==null&&Ud(h),h=ia(t,r,o,a),h===null&&Ea(t,r,a,Gs,o),h===c)break;c=h}c!==null&&a.stopPropagation()}else Ea(t,r,a,null,o)}}var Gs=null;function ia(t,r,o,a){if(Gs=null,t=Gl(a),t=nr(t),t!==null)if(r=tr(t),r===null)t=null;else if(o=r.tag,o===13){if(t=Nd(r),t!==null)return t;t=null}else if(o===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;t=null}else r!==t&&(t=null);return Gs=t,null}function Bd(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(K_()){case Xl:return 1;case Ld:return 4;case Us:case q_:return 16;case Md:return 536870912;default:return 16}default:return 16}}var In=null,sa=null,Ks=null;function Gd(){if(Ks)return Ks;var t,r=sa,o=r.length,a,c="value"in In?In.value:In.textContent,h=c.length;for(t=0;t<o&&r[t]===c[t];t++);var p=o-t;for(a=1;a<=p&&r[o-a]===c[h-a];a++);return Ks=c.slice(t,1<a?1-a:void 0)}function qs(t){var r=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&r===13&&(t=13)):t=r,t===10&&(t=13),32<=t||t===13?t:0}function Qs(){return!0}function Kd(){return!1}function St(t){function r(o,a,c,h,p){this._reactName=o,this._targetInst=c,this.type=a,this.nativeEvent=h,this.target=p,this.currentTarget=null;for(var _ in t)t.hasOwnProperty(_)&&(o=t[_],this[_]=o?o(h):h[_]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Qs:Kd,this.isPropagationStopped=Kd,this}return U(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Qs)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Qs)},persist:function(){},isPersistent:Qs}),r}var Nr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},oa=St(Nr),Ni=U({},Nr,{view:0,detail:0}),lv=St(Ni),la,aa,Pi,Ys=U({},Ni,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ca,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Pi&&(Pi&&t.type==="mousemove"?(la=t.screenX-Pi.screenX,aa=t.screenY-Pi.screenY):aa=la=0,Pi=t),la)},movementY:function(t){return"movementY"in t?t.movementY:aa}}),qd=St(Ys),av=U({},Ys,{dataTransfer:0}),uv=St(av),cv=U({},Ni,{relatedTarget:0}),ua=St(cv),dv=U({},Nr,{animationName:0,elapsedTime:0,pseudoElement:0}),hv=St(dv),fv=U({},Nr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),pv=St(fv),mv=U({},Nr,{data:0}),Qd=St(mv),gv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_v={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yv(t){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(t):(t=vv[t])?!!r[t]:!1}function ca(){return yv}var wv=U({},Ni,{key:function(t){if(t.key){var r=gv[t.key]||t.key;if(r!=="Unidentified")return r}return t.type==="keypress"?(t=qs(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?_v[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ca,charCode:function(t){return t.type==="keypress"?qs(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?qs(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ev=St(wv),Sv=U({},Ys,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yd=St(Sv),Cv=U({},Ni,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ca}),Iv=St(Cv),Tv=U({},Nr,{propertyName:0,elapsedTime:0,pseudoElement:0}),kv=St(Tv),Rv=U({},Ys,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Nv=St(Rv),Pv=[9,13,27,32],da=f&&"CompositionEvent"in window,xi=null;f&&"documentMode"in document&&(xi=document.documentMode);var xv=f&&"TextEvent"in window&&!xi,Xd=f&&(!da||xi&&8<xi&&11>=xi),Jd=" ",Zd=!1;function eh(t,r){switch(t){case"keyup":return Pv.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function th(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Pr=!1;function Ov(t,r){switch(t){case"compositionend":return th(r);case"keypress":return r.which!==32?null:(Zd=!0,Jd);case"textInput":return t=r.data,t===Jd&&Zd?null:t;default:return null}}function Av(t,r){if(Pr)return t==="compositionend"||!da&&eh(t,r)?(t=Gd(),Ks=sa=In=null,Pr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return Xd&&r.locale!=="ko"?null:r.data;default:return null}}var Dv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nh(t){var r=t&&t.nodeName&&t.nodeName.toLowerCase();return r==="input"?!!Dv[t.type]:r==="textarea"}function rh(t,r,o,a){Cd(a),r=to(r,"onChange"),0<r.length&&(o=new oa("onChange","change",null,o,a),t.push({event:o,listeners:r}))}var Oi=null,Ai=null;function Lv(t){Eh(t,0)}function Xs(t){var r=Lr(t);if(dd(r))return t}function Mv(t,r){if(t==="change")return r}var ih=!1;if(f){var ha;if(f){var fa="oninput"in document;if(!fa){var sh=document.createElement("div");sh.setAttribute("oninput","return;"),fa=typeof sh.oninput=="function"}ha=fa}else ha=!1;ih=ha&&(!document.documentMode||9<document.documentMode)}function oh(){Oi&&(Oi.detachEvent("onpropertychange",lh),Ai=Oi=null)}function lh(t){if(t.propertyName==="value"&&Xs(Ai)){var r=[];rh(r,Ai,t,Gl(t)),Rd(Lv,r)}}function bv(t,r,o){t==="focusin"?(oh(),Oi=r,Ai=o,Oi.attachEvent("onpropertychange",lh)):t==="focusout"&&oh()}function Fv(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Xs(Ai)}function Uv(t,r){if(t==="click")return Xs(r)}function zv(t,r){if(t==="input"||t==="change")return Xs(r)}function jv(t,r){return t===r&&(t!==0||1/t===1/r)||t!==t&&r!==r}var Lt=typeof Object.is=="function"?Object.is:jv;function Di(t,r){if(Lt(t,r))return!0;if(typeof t!="object"||t===null||typeof r!="object"||r===null)return!1;var o=Object.keys(t),a=Object.keys(r);if(o.length!==a.length)return!1;for(a=0;a<o.length;a++){var c=o[a];if(!m.call(r,c)||!Lt(t[c],r[c]))return!1}return!0}function ah(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function uh(t,r){var o=ah(t);t=0;for(var a;o;){if(o.nodeType===3){if(a=t+o.textContent.length,t<=r&&a>=r)return{node:o,offset:r-t};t=a}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=ah(o)}}function ch(t,r){return t&&r?t===r?!0:t&&t.nodeType===3?!1:r&&r.nodeType===3?ch(t,r.parentNode):"contains"in t?t.contains(r):t.compareDocumentPosition?!!(t.compareDocumentPosition(r)&16):!1:!1}function dh(){for(var t=window,r=Ls();r instanceof t.HTMLIFrameElement;){try{var o=typeof r.contentWindow.location.href=="string"}catch{o=!1}if(o)t=r.contentWindow;else break;r=Ls(t.document)}return r}function pa(t){var r=t&&t.nodeName&&t.nodeName.toLowerCase();return r&&(r==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||r==="textarea"||t.contentEditable==="true")}function Wv(t){var r=dh(),o=t.focusedElem,a=t.selectionRange;if(r!==o&&o&&o.ownerDocument&&ch(o.ownerDocument.documentElement,o)){if(a!==null&&pa(o)){if(r=a.start,t=a.end,t===void 0&&(t=r),"selectionStart"in o)o.selectionStart=r,o.selectionEnd=Math.min(t,o.value.length);else if(t=(r=o.ownerDocument||document)&&r.defaultView||window,t.getSelection){t=t.getSelection();var c=o.textContent.length,h=Math.min(a.start,c);a=a.end===void 0?h:Math.min(a.end,c),!t.extend&&h>a&&(c=a,a=h,h=c),c=uh(o,h);var p=uh(o,a);c&&p&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==p.node||t.focusOffset!==p.offset)&&(r=r.createRange(),r.setStart(c.node,c.offset),t.removeAllRanges(),h>a?(t.addRange(r),t.extend(p.node,p.offset)):(r.setEnd(p.node,p.offset),t.addRange(r)))}}for(r=[],t=o;t=t.parentNode;)t.nodeType===1&&r.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<r.length;o++)t=r[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Vv=f&&"documentMode"in document&&11>=document.documentMode,xr=null,ma=null,Li=null,ga=!1;function hh(t,r,o){var a=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;ga||xr==null||xr!==Ls(a)||(a=xr,"selectionStart"in a&&pa(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Li&&Di(Li,a)||(Li=a,a=to(ma,"onSelect"),0<a.length&&(r=new oa("onSelect","select",null,r,o),t.push({event:r,listeners:a}),r.target=xr)))}function Js(t,r){var o={};return o[t.toLowerCase()]=r.toLowerCase(),o["Webkit"+t]="webkit"+r,o["Moz"+t]="moz"+r,o}var Or={animationend:Js("Animation","AnimationEnd"),animationiteration:Js("Animation","AnimationIteration"),animationstart:Js("Animation","AnimationStart"),transitionend:Js("Transition","TransitionEnd")},_a={},fh={};f&&(fh=document.createElement("div").style,"AnimationEvent"in window||(delete Or.animationend.animation,delete Or.animationiteration.animation,delete Or.animationstart.animation),"TransitionEvent"in window||delete Or.transitionend.transition);function Zs(t){if(_a[t])return _a[t];if(!Or[t])return t;var r=Or[t],o;for(o in r)if(r.hasOwnProperty(o)&&o in fh)return _a[t]=r[o];return t}var ph=Zs("animationend"),mh=Zs("animationiteration"),gh=Zs("animationstart"),_h=Zs("transitionend"),vh=new Map,yh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Tn(t,r){vh.set(t,r),u(r,[t])}for(var va=0;va<yh.length;va++){var ya=yh[va],Hv=ya.toLowerCase(),$v=ya[0].toUpperCase()+ya.slice(1);Tn(Hv,"on"+$v)}Tn(ph,"onAnimationEnd"),Tn(mh,"onAnimationIteration"),Tn(gh,"onAnimationStart"),Tn("dblclick","onDoubleClick"),Tn("focusin","onFocus"),Tn("focusout","onBlur"),Tn(_h,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),u("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),u("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),u("onBeforeInput",["compositionend","keypress","textInput","paste"]),u("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Bv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Mi));function wh(t,r,o){var a=t.type||"unknown-event";t.currentTarget=o,H_(a,r,void 0,t),t.currentTarget=null}function Eh(t,r){r=(r&4)!==0;for(var o=0;o<t.length;o++){var a=t[o],c=a.event;a=a.listeners;e:{var h=void 0;if(r)for(var p=a.length-1;0<=p;p--){var _=a[p],v=_.instance,k=_.currentTarget;if(_=_.listener,v!==h&&c.isPropagationStopped())break e;wh(c,_,k),h=v}else for(p=0;p<a.length;p++){if(_=a[p],v=_.instance,k=_.currentTarget,_=_.listener,v!==h&&c.isPropagationStopped())break e;wh(c,_,k),h=v}}}if(Fs)throw t=Yl,Fs=!1,Yl=null,t}function Se(t,r){var o=r[Ra];o===void 0&&(o=r[Ra]=new Set);var a=t+"__bubble";o.has(a)||(Sh(r,t,2,!1),o.add(a))}function wa(t,r,o){var a=0;r&&(a|=4),Sh(o,t,a,r)}var eo="_reactListening"+Math.random().toString(36).slice(2);function bi(t){if(!t[eo]){t[eo]=!0,s.forEach(function(o){o!=="selectionchange"&&(Bv.has(o)||wa(o,!1,t),wa(o,!0,t))});var r=t.nodeType===9?t:t.ownerDocument;r===null||r[eo]||(r[eo]=!0,wa("selectionchange",!1,r))}}function Sh(t,r,o,a){switch(Bd(r)){case 1:var c=sv;break;case 4:c=ov;break;default:c=ra}o=c.bind(null,r,o,t),c=void 0,!Ql||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(r,o,{capture:!0,passive:c}):t.addEventListener(r,o,!0):c!==void 0?t.addEventListener(r,o,{passive:c}):t.addEventListener(r,o,!1)}function Ea(t,r,o,a,c){var h=a;if((r&1)===0&&(r&2)===0&&a!==null)e:for(;;){if(a===null)return;var p=a.tag;if(p===3||p===4){var _=a.stateNode.containerInfo;if(_===c||_.nodeType===8&&_.parentNode===c)break;if(p===4)for(p=a.return;p!==null;){var v=p.tag;if((v===3||v===4)&&(v=p.stateNode.containerInfo,v===c||v.nodeType===8&&v.parentNode===c))return;p=p.return}for(;_!==null;){if(p=nr(_),p===null)return;if(v=p.tag,v===5||v===6){a=h=p;continue e}_=_.parentNode}}a=a.return}Rd(function(){var k=h,x=Gl(o),O=[];e:{var N=vh.get(t);if(N!==void 0){var b=oa,j=t;switch(t){case"keypress":if(qs(o)===0)break e;case"keydown":case"keyup":b=Ev;break;case"focusin":j="focus",b=ua;break;case"focusout":j="blur",b=ua;break;case"beforeblur":case"afterblur":b=ua;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":b=qd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":b=uv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":b=Iv;break;case ph:case mh:case gh:b=hv;break;case _h:b=kv;break;case"scroll":b=lv;break;case"wheel":b=Nv;break;case"copy":case"cut":case"paste":b=pv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":b=Yd}var W=(r&4)!==0,be=!W&&t==="scroll",I=W?N!==null?N+"Capture":null:N;W=[];for(var S=k,T;S!==null;){T=S;var A=T.stateNode;if(T.tag===5&&A!==null&&(T=A,I!==null&&(A=vi(S,I),A!=null&&W.push(Fi(S,A,T)))),be)break;S=S.return}0<W.length&&(N=new b(N,j,null,o,x),O.push({event:N,listeners:W}))}}if((r&7)===0){e:{if(N=t==="mouseover"||t==="pointerover",b=t==="mouseout"||t==="pointerout",N&&o!==Bl&&(j=o.relatedTarget||o.fromElement)&&(nr(j)||j[Zt]))break e;if((b||N)&&(N=x.window===x?x:(N=x.ownerDocument)?N.defaultView||N.parentWindow:window,b?(j=o.relatedTarget||o.toElement,b=k,j=j?nr(j):null,j!==null&&(be=tr(j),j!==be||j.tag!==5&&j.tag!==6)&&(j=null)):(b=null,j=k),b!==j)){if(W=qd,A="onMouseLeave",I="onMouseEnter",S="mouse",(t==="pointerout"||t==="pointerover")&&(W=Yd,A="onPointerLeave",I="onPointerEnter",S="pointer"),be=b==null?N:Lr(b),T=j==null?N:Lr(j),N=new W(A,S+"leave",b,o,x),N.target=be,N.relatedTarget=T,A=null,nr(x)===k&&(W=new W(I,S+"enter",j,o,x),W.target=T,W.relatedTarget=be,A=W),be=A,b&&j)t:{for(W=b,I=j,S=0,T=W;T;T=Ar(T))S++;for(T=0,A=I;A;A=Ar(A))T++;for(;0<S-T;)W=Ar(W),S--;for(;0<T-S;)I=Ar(I),T--;for(;S--;){if(W===I||I!==null&&W===I.alternate)break t;W=Ar(W),I=Ar(I)}W=null}else W=null;b!==null&&Ch(O,N,b,W,!1),j!==null&&be!==null&&Ch(O,be,j,W,!0)}}e:{if(N=k?Lr(k):window,b=N.nodeName&&N.nodeName.toLowerCase(),b==="select"||b==="input"&&N.type==="file")var V=Mv;else if(nh(N))if(ih)V=zv;else{V=Fv;var $=bv}else(b=N.nodeName)&&b.toLowerCase()==="input"&&(N.type==="checkbox"||N.type==="radio")&&(V=Uv);if(V&&(V=V(t,k))){rh(O,V,o,x);break e}$&&$(t,N,k),t==="focusout"&&($=N._wrapperState)&&$.controlled&&N.type==="number"&&jl(N,"number",N.value)}switch($=k?Lr(k):window,t){case"focusin":(nh($)||$.contentEditable==="true")&&(xr=$,ma=k,Li=null);break;case"focusout":Li=ma=xr=null;break;case"mousedown":ga=!0;break;case"contextmenu":case"mouseup":case"dragend":ga=!1,hh(O,o,x);break;case"selectionchange":if(Vv)break;case"keydown":case"keyup":hh(O,o,x)}var B;if(da)e:{switch(t){case"compositionstart":var Q="onCompositionStart";break e;case"compositionend":Q="onCompositionEnd";break e;case"compositionupdate":Q="onCompositionUpdate";break e}Q=void 0}else Pr?eh(t,o)&&(Q="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(Q="onCompositionStart");Q&&(Xd&&o.locale!=="ko"&&(Pr||Q!=="onCompositionStart"?Q==="onCompositionEnd"&&Pr&&(B=Gd()):(In=x,sa="value"in In?In.value:In.textContent,Pr=!0)),$=to(k,Q),0<$.length&&(Q=new Qd(Q,t,null,o,x),O.push({event:Q,listeners:$}),B?Q.data=B:(B=th(o),B!==null&&(Q.data=B)))),(B=xv?Ov(t,o):Av(t,o))&&(k=to(k,"onBeforeInput"),0<k.length&&(x=new Qd("onBeforeInput","beforeinput",null,o,x),O.push({event:x,listeners:k}),x.data=B))}Eh(O,r)})}function Fi(t,r,o){return{instance:t,listener:r,currentTarget:o}}function to(t,r){for(var o=r+"Capture",a=[];t!==null;){var c=t,h=c.stateNode;c.tag===5&&h!==null&&(c=h,h=vi(t,o),h!=null&&a.unshift(Fi(t,h,c)),h=vi(t,r),h!=null&&a.push(Fi(t,h,c))),t=t.return}return a}function Ar(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Ch(t,r,o,a,c){for(var h=r._reactName,p=[];o!==null&&o!==a;){var _=o,v=_.alternate,k=_.stateNode;if(v!==null&&v===a)break;_.tag===5&&k!==null&&(_=k,c?(v=vi(o,h),v!=null&&p.unshift(Fi(o,v,_))):c||(v=vi(o,h),v!=null&&p.push(Fi(o,v,_)))),o=o.return}p.length!==0&&t.push({event:r,listeners:p})}var Gv=/\r\n?/g,Kv=/\u0000|\uFFFD/g;function Ih(t){return(typeof t=="string"?t:""+t).replace(Gv,`
`).replace(Kv,"")}function no(t,r,o){if(r=Ih(r),Ih(t)!==r&&o)throw Error(n(425))}function ro(){}var Sa=null,Ca=null;function Ia(t,r){return t==="textarea"||t==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var Ta=typeof setTimeout=="function"?setTimeout:void 0,qv=typeof clearTimeout=="function"?clearTimeout:void 0,Th=typeof Promise=="function"?Promise:void 0,Qv=typeof queueMicrotask=="function"?queueMicrotask:typeof Th<"u"?function(t){return Th.resolve(null).then(t).catch(Yv)}:Ta;function Yv(t){setTimeout(function(){throw t})}function ka(t,r){var o=r,a=0;do{var c=o.nextSibling;if(t.removeChild(o),c&&c.nodeType===8)if(o=c.data,o==="/$"){if(a===0){t.removeChild(c),Ri(r);return}a--}else o!=="$"&&o!=="$?"&&o!=="$!"||a++;o=c}while(o);Ri(r)}function kn(t){for(;t!=null;t=t.nextSibling){var r=t.nodeType;if(r===1||r===3)break;if(r===8){if(r=t.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return t}function kh(t){t=t.previousSibling;for(var r=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(r===0)return t;r--}else o==="/$"&&r++}t=t.previousSibling}return null}var Dr=Math.random().toString(36).slice(2),Gt="__reactFiber$"+Dr,Ui="__reactProps$"+Dr,Zt="__reactContainer$"+Dr,Ra="__reactEvents$"+Dr,Xv="__reactListeners$"+Dr,Jv="__reactHandles$"+Dr;function nr(t){var r=t[Gt];if(r)return r;for(var o=t.parentNode;o;){if(r=o[Zt]||o[Gt]){if(o=r.alternate,r.child!==null||o!==null&&o.child!==null)for(t=kh(t);t!==null;){if(o=t[Gt])return o;t=kh(t)}return r}t=o,o=t.parentNode}return null}function zi(t){return t=t[Gt]||t[Zt],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Lr(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function io(t){return t[Ui]||null}var Na=[],Mr=-1;function Rn(t){return{current:t}}function Ce(t){0>Mr||(t.current=Na[Mr],Na[Mr]=null,Mr--)}function we(t,r){Mr++,Na[Mr]=t.current,t.current=r}var Nn={},Ze=Rn(Nn),ht=Rn(!1),rr=Nn;function br(t,r){var o=t.type.contextTypes;if(!o)return Nn;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===r)return a.__reactInternalMemoizedMaskedChildContext;var c={},h;for(h in o)c[h]=r[h];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=c),c}function ft(t){return t=t.childContextTypes,t!=null}function so(){Ce(ht),Ce(Ze)}function Rh(t,r,o){if(Ze.current!==Nn)throw Error(n(168));we(Ze,r),we(ht,o)}function Nh(t,r,o){var a=t.stateNode;if(r=r.childContextTypes,typeof a.getChildContext!="function")return o;a=a.getChildContext();for(var c in a)if(!(c in r))throw Error(n(108,ye(t)||"Unknown",c));return U({},o,a)}function oo(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Nn,rr=Ze.current,we(Ze,t),we(ht,ht.current),!0}function Ph(t,r,o){var a=t.stateNode;if(!a)throw Error(n(169));o?(t=Nh(t,r,rr),a.__reactInternalMemoizedMergedChildContext=t,Ce(ht),Ce(Ze),we(Ze,t)):Ce(ht),we(ht,o)}var en=null,lo=!1,Pa=!1;function xh(t){en===null?en=[t]:en.push(t)}function Zv(t){lo=!0,xh(t)}function Pn(){if(!Pa&&en!==null){Pa=!0;var t=0,r=fe;try{var o=en;for(fe=1;t<o.length;t++){var a=o[t];do a=a(!0);while(a!==null)}en=null,lo=!1}catch(c){throw en!==null&&(en=en.slice(t+1)),Ad(Xl,Pn),c}finally{fe=r,Pa=!1}}return null}var Fr=[],Ur=0,ao=null,uo=0,Rt=[],Nt=0,ir=null,tn=1,nn="";function sr(t,r){Fr[Ur++]=uo,Fr[Ur++]=ao,ao=t,uo=r}function Oh(t,r,o){Rt[Nt++]=tn,Rt[Nt++]=nn,Rt[Nt++]=ir,ir=t;var a=tn;t=nn;var c=32-Dt(a)-1;a&=~(1<<c),o+=1;var h=32-Dt(r)+c;if(30<h){var p=c-c%5;h=(a&(1<<p)-1).toString(32),a>>=p,c-=p,tn=1<<32-Dt(r)+c|o<<c|a,nn=h+t}else tn=1<<h|o<<c|a,nn=t}function xa(t){t.return!==null&&(sr(t,1),Oh(t,1,0))}function Oa(t){for(;t===ao;)ao=Fr[--Ur],Fr[Ur]=null,uo=Fr[--Ur],Fr[Ur]=null;for(;t===ir;)ir=Rt[--Nt],Rt[Nt]=null,nn=Rt[--Nt],Rt[Nt]=null,tn=Rt[--Nt],Rt[Nt]=null}var Ct=null,It=null,ke=!1,Mt=null;function Ah(t,r){var o=At(5,null,null,0);o.elementType="DELETED",o.stateNode=r,o.return=t,r=t.deletions,r===null?(t.deletions=[o],t.flags|=16):r.push(o)}function Dh(t,r){switch(t.tag){case 5:var o=t.type;return r=r.nodeType!==1||o.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(t.stateNode=r,Ct=t,It=kn(r.firstChild),!0):!1;case 6:return r=t.pendingProps===""||r.nodeType!==3?null:r,r!==null?(t.stateNode=r,Ct=t,It=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(o=ir!==null?{id:tn,overflow:nn}:null,t.memoizedState={dehydrated:r,treeContext:o,retryLane:1073741824},o=At(18,null,null,0),o.stateNode=r,o.return=t,t.child=o,Ct=t,It=null,!0):!1;default:return!1}}function Aa(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Da(t){if(ke){var r=It;if(r){var o=r;if(!Dh(t,r)){if(Aa(t))throw Error(n(418));r=kn(o.nextSibling);var a=Ct;r&&Dh(t,r)?Ah(a,o):(t.flags=t.flags&-4097|2,ke=!1,Ct=t)}}else{if(Aa(t))throw Error(n(418));t.flags=t.flags&-4097|2,ke=!1,Ct=t}}}function Lh(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Ct=t}function co(t){if(t!==Ct)return!1;if(!ke)return Lh(t),ke=!0,!1;var r;if((r=t.tag!==3)&&!(r=t.tag!==5)&&(r=t.type,r=r!=="head"&&r!=="body"&&!Ia(t.type,t.memoizedProps)),r&&(r=It)){if(Aa(t))throw Mh(),Error(n(418));for(;r;)Ah(t,r),r=kn(r.nextSibling)}if(Lh(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,r=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(r===0){It=kn(t.nextSibling);break e}r--}else o!=="$"&&o!=="$!"&&o!=="$?"||r++}t=t.nextSibling}It=null}}else It=Ct?kn(t.stateNode.nextSibling):null;return!0}function Mh(){for(var t=It;t;)t=kn(t.nextSibling)}function zr(){It=Ct=null,ke=!1}function La(t){Mt===null?Mt=[t]:Mt.push(t)}var ey=se.ReactCurrentBatchConfig;function ji(t,r,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(n(309));var a=o.stateNode}if(!a)throw Error(n(147,t));var c=a,h=""+t;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===h?r.ref:(r=function(p){var _=c.refs;p===null?delete _[h]:_[h]=p},r._stringRef=h,r)}if(typeof t!="string")throw Error(n(284));if(!o._owner)throw Error(n(290,t))}return t}function ho(t,r){throw t=Object.prototype.toString.call(r),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":t))}function bh(t){var r=t._init;return r(t._payload)}function Fh(t){function r(I,S){if(t){var T=I.deletions;T===null?(I.deletions=[S],I.flags|=16):T.push(S)}}function o(I,S){if(!t)return null;for(;S!==null;)r(I,S),S=S.sibling;return null}function a(I,S){for(I=new Map;S!==null;)S.key!==null?I.set(S.key,S):I.set(S.index,S),S=S.sibling;return I}function c(I,S){return I=Fn(I,S),I.index=0,I.sibling=null,I}function h(I,S,T){return I.index=T,t?(T=I.alternate,T!==null?(T=T.index,T<S?(I.flags|=2,S):T):(I.flags|=2,S)):(I.flags|=1048576,S)}function p(I){return t&&I.alternate===null&&(I.flags|=2),I}function _(I,S,T,A){return S===null||S.tag!==6?(S=Tu(T,I.mode,A),S.return=I,S):(S=c(S,T),S.return=I,S)}function v(I,S,T,A){var V=T.type;return V===Le?x(I,S,T.props.children,A,T.key):S!==null&&(S.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===dt&&bh(V)===S.type)?(A=c(S,T.props),A.ref=ji(I,S,T),A.return=I,A):(A=bo(T.type,T.key,T.props,null,I.mode,A),A.ref=ji(I,S,T),A.return=I,A)}function k(I,S,T,A){return S===null||S.tag!==4||S.stateNode.containerInfo!==T.containerInfo||S.stateNode.implementation!==T.implementation?(S=ku(T,I.mode,A),S.return=I,S):(S=c(S,T.children||[]),S.return=I,S)}function x(I,S,T,A,V){return S===null||S.tag!==7?(S=fr(T,I.mode,A,V),S.return=I,S):(S=c(S,T),S.return=I,S)}function O(I,S,T){if(typeof S=="string"&&S!==""||typeof S=="number")return S=Tu(""+S,I.mode,T),S.return=I,S;if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Fe:return T=bo(S.type,S.key,S.props,null,I.mode,T),T.ref=ji(I,null,S),T.return=I,T;case De:return S=ku(S,I.mode,T),S.return=I,S;case dt:var A=S._init;return O(I,A(S._payload),T)}if(mi(S)||G(S))return S=fr(S,I.mode,T,null),S.return=I,S;ho(I,S)}return null}function N(I,S,T,A){var V=S!==null?S.key:null;if(typeof T=="string"&&T!==""||typeof T=="number")return V!==null?null:_(I,S,""+T,A);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case Fe:return T.key===V?v(I,S,T,A):null;case De:return T.key===V?k(I,S,T,A):null;case dt:return V=T._init,N(I,S,V(T._payload),A)}if(mi(T)||G(T))return V!==null?null:x(I,S,T,A,null);ho(I,T)}return null}function b(I,S,T,A,V){if(typeof A=="string"&&A!==""||typeof A=="number")return I=I.get(T)||null,_(S,I,""+A,V);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case Fe:return I=I.get(A.key===null?T:A.key)||null,v(S,I,A,V);case De:return I=I.get(A.key===null?T:A.key)||null,k(S,I,A,V);case dt:var $=A._init;return b(I,S,T,$(A._payload),V)}if(mi(A)||G(A))return I=I.get(T)||null,x(S,I,A,V,null);ho(S,A)}return null}function j(I,S,T,A){for(var V=null,$=null,B=S,Q=S=0,Be=null;B!==null&&Q<T.length;Q++){B.index>Q?(Be=B,B=null):Be=B.sibling;var ue=N(I,B,T[Q],A);if(ue===null){B===null&&(B=Be);break}t&&B&&ue.alternate===null&&r(I,B),S=h(ue,S,Q),$===null?V=ue:$.sibling=ue,$=ue,B=Be}if(Q===T.length)return o(I,B),ke&&sr(I,Q),V;if(B===null){for(;Q<T.length;Q++)B=O(I,T[Q],A),B!==null&&(S=h(B,S,Q),$===null?V=B:$.sibling=B,$=B);return ke&&sr(I,Q),V}for(B=a(I,B);Q<T.length;Q++)Be=b(B,I,Q,T[Q],A),Be!==null&&(t&&Be.alternate!==null&&B.delete(Be.key===null?Q:Be.key),S=h(Be,S,Q),$===null?V=Be:$.sibling=Be,$=Be);return t&&B.forEach(function(Un){return r(I,Un)}),ke&&sr(I,Q),V}function W(I,S,T,A){var V=G(T);if(typeof V!="function")throw Error(n(150));if(T=V.call(T),T==null)throw Error(n(151));for(var $=V=null,B=S,Q=S=0,Be=null,ue=T.next();B!==null&&!ue.done;Q++,ue=T.next()){B.index>Q?(Be=B,B=null):Be=B.sibling;var Un=N(I,B,ue.value,A);if(Un===null){B===null&&(B=Be);break}t&&B&&Un.alternate===null&&r(I,B),S=h(Un,S,Q),$===null?V=Un:$.sibling=Un,$=Un,B=Be}if(ue.done)return o(I,B),ke&&sr(I,Q),V;if(B===null){for(;!ue.done;Q++,ue=T.next())ue=O(I,ue.value,A),ue!==null&&(S=h(ue,S,Q),$===null?V=ue:$.sibling=ue,$=ue);return ke&&sr(I,Q),V}for(B=a(I,B);!ue.done;Q++,ue=T.next())ue=b(B,I,Q,ue.value,A),ue!==null&&(t&&ue.alternate!==null&&B.delete(ue.key===null?Q:ue.key),S=h(ue,S,Q),$===null?V=ue:$.sibling=ue,$=ue);return t&&B.forEach(function(Dy){return r(I,Dy)}),ke&&sr(I,Q),V}function be(I,S,T,A){if(typeof T=="object"&&T!==null&&T.type===Le&&T.key===null&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case Fe:e:{for(var V=T.key,$=S;$!==null;){if($.key===V){if(V=T.type,V===Le){if($.tag===7){o(I,$.sibling),S=c($,T.props.children),S.return=I,I=S;break e}}else if($.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===dt&&bh(V)===$.type){o(I,$.sibling),S=c($,T.props),S.ref=ji(I,$,T),S.return=I,I=S;break e}o(I,$);break}else r(I,$);$=$.sibling}T.type===Le?(S=fr(T.props.children,I.mode,A,T.key),S.return=I,I=S):(A=bo(T.type,T.key,T.props,null,I.mode,A),A.ref=ji(I,S,T),A.return=I,I=A)}return p(I);case De:e:{for($=T.key;S!==null;){if(S.key===$)if(S.tag===4&&S.stateNode.containerInfo===T.containerInfo&&S.stateNode.implementation===T.implementation){o(I,S.sibling),S=c(S,T.children||[]),S.return=I,I=S;break e}else{o(I,S);break}else r(I,S);S=S.sibling}S=ku(T,I.mode,A),S.return=I,I=S}return p(I);case dt:return $=T._init,be(I,S,$(T._payload),A)}if(mi(T))return j(I,S,T,A);if(G(T))return W(I,S,T,A);ho(I,T)}return typeof T=="string"&&T!==""||typeof T=="number"?(T=""+T,S!==null&&S.tag===6?(o(I,S.sibling),S=c(S,T),S.return=I,I=S):(o(I,S),S=Tu(T,I.mode,A),S.return=I,I=S),p(I)):o(I,S)}return be}var jr=Fh(!0),Uh=Fh(!1),fo=Rn(null),po=null,Wr=null,Ma=null;function ba(){Ma=Wr=po=null}function Fa(t){var r=fo.current;Ce(fo),t._currentValue=r}function Ua(t,r,o){for(;t!==null;){var a=t.alternate;if((t.childLanes&r)!==r?(t.childLanes|=r,a!==null&&(a.childLanes|=r)):a!==null&&(a.childLanes&r)!==r&&(a.childLanes|=r),t===o)break;t=t.return}}function Vr(t,r){po=t,Ma=Wr=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&r)!==0&&(pt=!0),t.firstContext=null)}function Pt(t){var r=t._currentValue;if(Ma!==t)if(t={context:t,memoizedValue:r,next:null},Wr===null){if(po===null)throw Error(n(308));Wr=t,po.dependencies={lanes:0,firstContext:t}}else Wr=Wr.next=t;return r}var or=null;function za(t){or===null?or=[t]:or.push(t)}function zh(t,r,o,a){var c=r.interleaved;return c===null?(o.next=o,za(r)):(o.next=c.next,c.next=o),r.interleaved=o,rn(t,a)}function rn(t,r){t.lanes|=r;var o=t.alternate;for(o!==null&&(o.lanes|=r),o=t,t=t.return;t!==null;)t.childLanes|=r,o=t.alternate,o!==null&&(o.childLanes|=r),o=t,t=t.return;return o.tag===3?o.stateNode:null}var xn=!1;function ja(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function jh(t,r){t=t.updateQueue,r.updateQueue===t&&(r.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function sn(t,r){return{eventTime:t,lane:r,tag:0,payload:null,callback:null,next:null}}function On(t,r,o){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(oe&2)!==0){var c=a.pending;return c===null?r.next=r:(r.next=c.next,c.next=r),a.pending=r,rn(t,o)}return c=a.interleaved,c===null?(r.next=r,za(a)):(r.next=c.next,c.next=r),a.interleaved=r,rn(t,o)}function mo(t,r,o){if(r=r.updateQueue,r!==null&&(r=r.shared,(o&4194240)!==0)){var a=r.lanes;a&=t.pendingLanes,o|=a,r.lanes=o,ea(t,o)}}function Wh(t,r){var o=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,o===a)){var c=null,h=null;if(o=o.firstBaseUpdate,o!==null){do{var p={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};h===null?c=h=p:h=h.next=p,o=o.next}while(o!==null);h===null?c=h=r:h=h.next=r}else c=h=r;o={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:h,shared:a.shared,effects:a.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=r:t.next=r,o.lastBaseUpdate=r}function go(t,r,o,a){var c=t.updateQueue;xn=!1;var h=c.firstBaseUpdate,p=c.lastBaseUpdate,_=c.shared.pending;if(_!==null){c.shared.pending=null;var v=_,k=v.next;v.next=null,p===null?h=k:p.next=k,p=v;var x=t.alternate;x!==null&&(x=x.updateQueue,_=x.lastBaseUpdate,_!==p&&(_===null?x.firstBaseUpdate=k:_.next=k,x.lastBaseUpdate=v))}if(h!==null){var O=c.baseState;p=0,x=k=v=null,_=h;do{var N=_.lane,b=_.eventTime;if((a&N)===N){x!==null&&(x=x.next={eventTime:b,lane:0,tag:_.tag,payload:_.payload,callback:_.callback,next:null});e:{var j=t,W=_;switch(N=r,b=o,W.tag){case 1:if(j=W.payload,typeof j=="function"){O=j.call(b,O,N);break e}O=j;break e;case 3:j.flags=j.flags&-65537|128;case 0:if(j=W.payload,N=typeof j=="function"?j.call(b,O,N):j,N==null)break e;O=U({},O,N);break e;case 2:xn=!0}}_.callback!==null&&_.lane!==0&&(t.flags|=64,N=c.effects,N===null?c.effects=[_]:N.push(_))}else b={eventTime:b,lane:N,tag:_.tag,payload:_.payload,callback:_.callback,next:null},x===null?(k=x=b,v=O):x=x.next=b,p|=N;if(_=_.next,_===null){if(_=c.shared.pending,_===null)break;N=_,_=N.next,N.next=null,c.lastBaseUpdate=N,c.shared.pending=null}}while(!0);if(x===null&&(v=O),c.baseState=v,c.firstBaseUpdate=k,c.lastBaseUpdate=x,r=c.shared.interleaved,r!==null){c=r;do p|=c.lane,c=c.next;while(c!==r)}else h===null&&(c.shared.lanes=0);ur|=p,t.lanes=p,t.memoizedState=O}}function Vh(t,r,o){if(t=r.effects,r.effects=null,t!==null)for(r=0;r<t.length;r++){var a=t[r],c=a.callback;if(c!==null){if(a.callback=null,a=o,typeof c!="function")throw Error(n(191,c));c.call(a)}}}var Wi={},Kt=Rn(Wi),Vi=Rn(Wi),Hi=Rn(Wi);function lr(t){if(t===Wi)throw Error(n(174));return t}function Wa(t,r){switch(we(Hi,r),we(Vi,t),we(Kt,Wi),t=r.nodeType,t){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:Vl(null,"");break;default:t=t===8?r.parentNode:r,r=t.namespaceURI||null,t=t.tagName,r=Vl(r,t)}Ce(Kt),we(Kt,r)}function Hr(){Ce(Kt),Ce(Vi),Ce(Hi)}function Hh(t){lr(Hi.current);var r=lr(Kt.current),o=Vl(r,t.type);r!==o&&(we(Vi,t),we(Kt,o))}function Va(t){Vi.current===t&&(Ce(Kt),Ce(Vi))}var Ne=Rn(0);function _o(t){for(var r=t;r!==null;){if(r.tag===13){var o=r.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Ha=[];function $a(){for(var t=0;t<Ha.length;t++)Ha[t]._workInProgressVersionPrimary=null;Ha.length=0}var vo=se.ReactCurrentDispatcher,Ba=se.ReactCurrentBatchConfig,ar=0,Pe=null,ze=null,He=null,yo=!1,$i=!1,Bi=0,ty=0;function et(){throw Error(n(321))}function Ga(t,r){if(r===null)return!1;for(var o=0;o<r.length&&o<t.length;o++)if(!Lt(t[o],r[o]))return!1;return!0}function Ka(t,r,o,a,c,h){if(ar=h,Pe=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,vo.current=t===null||t.memoizedState===null?sy:oy,t=o(a,c),$i){h=0;do{if($i=!1,Bi=0,25<=h)throw Error(n(301));h+=1,He=ze=null,r.updateQueue=null,vo.current=ly,t=o(a,c)}while($i)}if(vo.current=So,r=ze!==null&&ze.next!==null,ar=0,He=ze=Pe=null,yo=!1,r)throw Error(n(300));return t}function qa(){var t=Bi!==0;return Bi=0,t}function qt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return He===null?Pe.memoizedState=He=t:He=He.next=t,He}function xt(){if(ze===null){var t=Pe.alternate;t=t!==null?t.memoizedState:null}else t=ze.next;var r=He===null?Pe.memoizedState:He.next;if(r!==null)He=r,ze=t;else{if(t===null)throw Error(n(310));ze=t,t={memoizedState:ze.memoizedState,baseState:ze.baseState,baseQueue:ze.baseQueue,queue:ze.queue,next:null},He===null?Pe.memoizedState=He=t:He=He.next=t}return He}function Gi(t,r){return typeof r=="function"?r(t):r}function Qa(t){var r=xt(),o=r.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var a=ze,c=a.baseQueue,h=o.pending;if(h!==null){if(c!==null){var p=c.next;c.next=h.next,h.next=p}a.baseQueue=c=h,o.pending=null}if(c!==null){h=c.next,a=a.baseState;var _=p=null,v=null,k=h;do{var x=k.lane;if((ar&x)===x)v!==null&&(v=v.next={lane:0,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null}),a=k.hasEagerState?k.eagerState:t(a,k.action);else{var O={lane:x,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null};v===null?(_=v=O,p=a):v=v.next=O,Pe.lanes|=x,ur|=x}k=k.next}while(k!==null&&k!==h);v===null?p=a:v.next=_,Lt(a,r.memoizedState)||(pt=!0),r.memoizedState=a,r.baseState=p,r.baseQueue=v,o.lastRenderedState=a}if(t=o.interleaved,t!==null){c=t;do h=c.lane,Pe.lanes|=h,ur|=h,c=c.next;while(c!==t)}else c===null&&(o.lanes=0);return[r.memoizedState,o.dispatch]}function Ya(t){var r=xt(),o=r.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var a=o.dispatch,c=o.pending,h=r.memoizedState;if(c!==null){o.pending=null;var p=c=c.next;do h=t(h,p.action),p=p.next;while(p!==c);Lt(h,r.memoizedState)||(pt=!0),r.memoizedState=h,r.baseQueue===null&&(r.baseState=h),o.lastRenderedState=h}return[h,a]}function $h(){}function Bh(t,r){var o=Pe,a=xt(),c=r(),h=!Lt(a.memoizedState,c);if(h&&(a.memoizedState=c,pt=!0),a=a.queue,Xa(qh.bind(null,o,a,t),[t]),a.getSnapshot!==r||h||He!==null&&He.memoizedState.tag&1){if(o.flags|=2048,Ki(9,Kh.bind(null,o,a,c,r),void 0,null),$e===null)throw Error(n(349));(ar&30)!==0||Gh(o,r,c)}return c}function Gh(t,r,o){t.flags|=16384,t={getSnapshot:r,value:o},r=Pe.updateQueue,r===null?(r={lastEffect:null,stores:null},Pe.updateQueue=r,r.stores=[t]):(o=r.stores,o===null?r.stores=[t]:o.push(t))}function Kh(t,r,o,a){r.value=o,r.getSnapshot=a,Qh(r)&&Yh(t)}function qh(t,r,o){return o(function(){Qh(r)&&Yh(t)})}function Qh(t){var r=t.getSnapshot;t=t.value;try{var o=r();return!Lt(t,o)}catch{return!0}}function Yh(t){var r=rn(t,1);r!==null&&zt(r,t,1,-1)}function Xh(t){var r=qt();return typeof t=="function"&&(t=t()),r.memoizedState=r.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Gi,lastRenderedState:t},r.queue=t,t=t.dispatch=iy.bind(null,Pe,t),[r.memoizedState,t]}function Ki(t,r,o,a){return t={tag:t,create:r,destroy:o,deps:a,next:null},r=Pe.updateQueue,r===null?(r={lastEffect:null,stores:null},Pe.updateQueue=r,r.lastEffect=t.next=t):(o=r.lastEffect,o===null?r.lastEffect=t.next=t:(a=o.next,o.next=t,t.next=a,r.lastEffect=t)),t}function Jh(){return xt().memoizedState}function wo(t,r,o,a){var c=qt();Pe.flags|=t,c.memoizedState=Ki(1|r,o,void 0,a===void 0?null:a)}function Eo(t,r,o,a){var c=xt();a=a===void 0?null:a;var h=void 0;if(ze!==null){var p=ze.memoizedState;if(h=p.destroy,a!==null&&Ga(a,p.deps)){c.memoizedState=Ki(r,o,h,a);return}}Pe.flags|=t,c.memoizedState=Ki(1|r,o,h,a)}function Zh(t,r){return wo(8390656,8,t,r)}function Xa(t,r){return Eo(2048,8,t,r)}function ef(t,r){return Eo(4,2,t,r)}function tf(t,r){return Eo(4,4,t,r)}function nf(t,r){if(typeof r=="function")return t=t(),r(t),function(){r(null)};if(r!=null)return t=t(),r.current=t,function(){r.current=null}}function rf(t,r,o){return o=o!=null?o.concat([t]):null,Eo(4,4,nf.bind(null,r,t),o)}function Ja(){}function sf(t,r){var o=xt();r=r===void 0?null:r;var a=o.memoizedState;return a!==null&&r!==null&&Ga(r,a[1])?a[0]:(o.memoizedState=[t,r],t)}function of(t,r){var o=xt();r=r===void 0?null:r;var a=o.memoizedState;return a!==null&&r!==null&&Ga(r,a[1])?a[0]:(t=t(),o.memoizedState=[t,r],t)}function lf(t,r,o){return(ar&21)===0?(t.baseState&&(t.baseState=!1,pt=!0),t.memoizedState=o):(Lt(o,r)||(o=bd(),Pe.lanes|=o,ur|=o,t.baseState=!0),r)}function ny(t,r){var o=fe;fe=o!==0&&4>o?o:4,t(!0);var a=Ba.transition;Ba.transition={};try{t(!1),r()}finally{fe=o,Ba.transition=a}}function af(){return xt().memoizedState}function ry(t,r,o){var a=Mn(t);if(o={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null},uf(t))cf(r,o);else if(o=zh(t,r,o,a),o!==null){var c=lt();zt(o,t,a,c),df(o,r,a)}}function iy(t,r,o){var a=Mn(t),c={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null};if(uf(t))cf(r,c);else{var h=t.alternate;if(t.lanes===0&&(h===null||h.lanes===0)&&(h=r.lastRenderedReducer,h!==null))try{var p=r.lastRenderedState,_=h(p,o);if(c.hasEagerState=!0,c.eagerState=_,Lt(_,p)){var v=r.interleaved;v===null?(c.next=c,za(r)):(c.next=v.next,v.next=c),r.interleaved=c;return}}catch{}finally{}o=zh(t,r,c,a),o!==null&&(c=lt(),zt(o,t,a,c),df(o,r,a))}}function uf(t){var r=t.alternate;return t===Pe||r!==null&&r===Pe}function cf(t,r){$i=yo=!0;var o=t.pending;o===null?r.next=r:(r.next=o.next,o.next=r),t.pending=r}function df(t,r,o){if((o&4194240)!==0){var a=r.lanes;a&=t.pendingLanes,o|=a,r.lanes=o,ea(t,o)}}var So={readContext:Pt,useCallback:et,useContext:et,useEffect:et,useImperativeHandle:et,useInsertionEffect:et,useLayoutEffect:et,useMemo:et,useReducer:et,useRef:et,useState:et,useDebugValue:et,useDeferredValue:et,useTransition:et,useMutableSource:et,useSyncExternalStore:et,useId:et,unstable_isNewReconciler:!1},sy={readContext:Pt,useCallback:function(t,r){return qt().memoizedState=[t,r===void 0?null:r],t},useContext:Pt,useEffect:Zh,useImperativeHandle:function(t,r,o){return o=o!=null?o.concat([t]):null,wo(4194308,4,nf.bind(null,r,t),o)},useLayoutEffect:function(t,r){return wo(4194308,4,t,r)},useInsertionEffect:function(t,r){return wo(4,2,t,r)},useMemo:function(t,r){var o=qt();return r=r===void 0?null:r,t=t(),o.memoizedState=[t,r],t},useReducer:function(t,r,o){var a=qt();return r=o!==void 0?o(r):r,a.memoizedState=a.baseState=r,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:r},a.queue=t,t=t.dispatch=ry.bind(null,Pe,t),[a.memoizedState,t]},useRef:function(t){var r=qt();return t={current:t},r.memoizedState=t},useState:Xh,useDebugValue:Ja,useDeferredValue:function(t){return qt().memoizedState=t},useTransition:function(){var t=Xh(!1),r=t[0];return t=ny.bind(null,t[1]),qt().memoizedState=t,[r,t]},useMutableSource:function(){},useSyncExternalStore:function(t,r,o){var a=Pe,c=qt();if(ke){if(o===void 0)throw Error(n(407));o=o()}else{if(o=r(),$e===null)throw Error(n(349));(ar&30)!==0||Gh(a,r,o)}c.memoizedState=o;var h={value:o,getSnapshot:r};return c.queue=h,Zh(qh.bind(null,a,h,t),[t]),a.flags|=2048,Ki(9,Kh.bind(null,a,h,o,r),void 0,null),o},useId:function(){var t=qt(),r=$e.identifierPrefix;if(ke){var o=nn,a=tn;o=(a&~(1<<32-Dt(a)-1)).toString(32)+o,r=":"+r+"R"+o,o=Bi++,0<o&&(r+="H"+o.toString(32)),r+=":"}else o=ty++,r=":"+r+"r"+o.toString(32)+":";return t.memoizedState=r},unstable_isNewReconciler:!1},oy={readContext:Pt,useCallback:sf,useContext:Pt,useEffect:Xa,useImperativeHandle:rf,useInsertionEffect:ef,useLayoutEffect:tf,useMemo:of,useReducer:Qa,useRef:Jh,useState:function(){return Qa(Gi)},useDebugValue:Ja,useDeferredValue:function(t){var r=xt();return lf(r,ze.memoizedState,t)},useTransition:function(){var t=Qa(Gi)[0],r=xt().memoizedState;return[t,r]},useMutableSource:$h,useSyncExternalStore:Bh,useId:af,unstable_isNewReconciler:!1},ly={readContext:Pt,useCallback:sf,useContext:Pt,useEffect:Xa,useImperativeHandle:rf,useInsertionEffect:ef,useLayoutEffect:tf,useMemo:of,useReducer:Ya,useRef:Jh,useState:function(){return Ya(Gi)},useDebugValue:Ja,useDeferredValue:function(t){var r=xt();return ze===null?r.memoizedState=t:lf(r,ze.memoizedState,t)},useTransition:function(){var t=Ya(Gi)[0],r=xt().memoizedState;return[t,r]},useMutableSource:$h,useSyncExternalStore:Bh,useId:af,unstable_isNewReconciler:!1};function bt(t,r){if(t&&t.defaultProps){r=U({},r),t=t.defaultProps;for(var o in t)r[o]===void 0&&(r[o]=t[o]);return r}return r}function Za(t,r,o,a){r=t.memoizedState,o=o(a,r),o=o==null?r:U({},r,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Co={isMounted:function(t){return(t=t._reactInternals)?tr(t)===t:!1},enqueueSetState:function(t,r,o){t=t._reactInternals;var a=lt(),c=Mn(t),h=sn(a,c);h.payload=r,o!=null&&(h.callback=o),r=On(t,h,c),r!==null&&(zt(r,t,c,a),mo(r,t,c))},enqueueReplaceState:function(t,r,o){t=t._reactInternals;var a=lt(),c=Mn(t),h=sn(a,c);h.tag=1,h.payload=r,o!=null&&(h.callback=o),r=On(t,h,c),r!==null&&(zt(r,t,c,a),mo(r,t,c))},enqueueForceUpdate:function(t,r){t=t._reactInternals;var o=lt(),a=Mn(t),c=sn(o,a);c.tag=2,r!=null&&(c.callback=r),r=On(t,c,a),r!==null&&(zt(r,t,a,o),mo(r,t,a))}};function hf(t,r,o,a,c,h,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,h,p):r.prototype&&r.prototype.isPureReactComponent?!Di(o,a)||!Di(c,h):!0}function ff(t,r,o){var a=!1,c=Nn,h=r.contextType;return typeof h=="object"&&h!==null?h=Pt(h):(c=ft(r)?rr:Ze.current,a=r.contextTypes,h=(a=a!=null)?br(t,c):Nn),r=new r(o,h),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Co,t.stateNode=r,r._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=h),r}function pf(t,r,o,a){t=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(o,a),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(o,a),r.state!==t&&Co.enqueueReplaceState(r,r.state,null)}function eu(t,r,o,a){var c=t.stateNode;c.props=o,c.state=t.memoizedState,c.refs={},ja(t);var h=r.contextType;typeof h=="object"&&h!==null?c.context=Pt(h):(h=ft(r)?rr:Ze.current,c.context=br(t,h)),c.state=t.memoizedState,h=r.getDerivedStateFromProps,typeof h=="function"&&(Za(t,r,h,o),c.state=t.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(r=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),r!==c.state&&Co.enqueueReplaceState(c,c.state,null),go(t,o,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function $r(t,r){try{var o="",a=r;do o+=le(a),a=a.return;while(a);var c=o}catch(h){c=`
Error generating stack: `+h.message+`
`+h.stack}return{value:t,source:r,stack:c,digest:null}}function tu(t,r,o){return{value:t,source:null,stack:o??null,digest:r??null}}function nu(t,r){try{console.error(r.value)}catch(o){setTimeout(function(){throw o})}}var ay=typeof WeakMap=="function"?WeakMap:Map;function mf(t,r,o){o=sn(-1,o),o.tag=3,o.payload={element:null};var a=r.value;return o.callback=function(){xo||(xo=!0,_u=a),nu(t,r)},o}function gf(t,r,o){o=sn(-1,o),o.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=r.value;o.payload=function(){return a(c)},o.callback=function(){nu(t,r)}}var h=t.stateNode;return h!==null&&typeof h.componentDidCatch=="function"&&(o.callback=function(){nu(t,r),typeof a!="function"&&(Dn===null?Dn=new Set([this]):Dn.add(this));var p=r.stack;this.componentDidCatch(r.value,{componentStack:p!==null?p:""})}),o}function _f(t,r,o){var a=t.pingCache;if(a===null){a=t.pingCache=new ay;var c=new Set;a.set(r,c)}else c=a.get(r),c===void 0&&(c=new Set,a.set(r,c));c.has(o)||(c.add(o),t=Sy.bind(null,t,r,o),r.then(t,t))}function vf(t){do{var r;if((r=t.tag===13)&&(r=t.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return t;t=t.return}while(t!==null);return null}function yf(t,r,o,a,c){return(t.mode&1)===0?(t===r?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(r=sn(-1,1),r.tag=2,On(o,r,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var uy=se.ReactCurrentOwner,pt=!1;function ot(t,r,o,a){r.child=t===null?Uh(r,null,o,a):jr(r,t.child,o,a)}function wf(t,r,o,a,c){o=o.render;var h=r.ref;return Vr(r,c),a=Ka(t,r,o,a,h,c),o=qa(),t!==null&&!pt?(r.updateQueue=t.updateQueue,r.flags&=-2053,t.lanes&=~c,on(t,r,c)):(ke&&o&&xa(r),r.flags|=1,ot(t,r,a,c),r.child)}function Ef(t,r,o,a,c){if(t===null){var h=o.type;return typeof h=="function"&&!Iu(h)&&h.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(r.tag=15,r.type=h,Sf(t,r,h,a,c)):(t=bo(o.type,null,a,r,r.mode,c),t.ref=r.ref,t.return=r,r.child=t)}if(h=t.child,(t.lanes&c)===0){var p=h.memoizedProps;if(o=o.compare,o=o!==null?o:Di,o(p,a)&&t.ref===r.ref)return on(t,r,c)}return r.flags|=1,t=Fn(h,a),t.ref=r.ref,t.return=r,r.child=t}function Sf(t,r,o,a,c){if(t!==null){var h=t.memoizedProps;if(Di(h,a)&&t.ref===r.ref)if(pt=!1,r.pendingProps=a=h,(t.lanes&c)!==0)(t.flags&131072)!==0&&(pt=!0);else return r.lanes=t.lanes,on(t,r,c)}return ru(t,r,o,a,c)}function Cf(t,r,o){var a=r.pendingProps,c=a.children,h=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},we(Gr,Tt),Tt|=o;else{if((o&1073741824)===0)return t=h!==null?h.baseLanes|o:o,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:t,cachePool:null,transitions:null},r.updateQueue=null,we(Gr,Tt),Tt|=t,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=h!==null?h.baseLanes:o,we(Gr,Tt),Tt|=a}else h!==null?(a=h.baseLanes|o,r.memoizedState=null):a=o,we(Gr,Tt),Tt|=a;return ot(t,r,c,o),r.child}function If(t,r){var o=r.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(r.flags|=512,r.flags|=2097152)}function ru(t,r,o,a,c){var h=ft(o)?rr:Ze.current;return h=br(r,h),Vr(r,c),o=Ka(t,r,o,a,h,c),a=qa(),t!==null&&!pt?(r.updateQueue=t.updateQueue,r.flags&=-2053,t.lanes&=~c,on(t,r,c)):(ke&&a&&xa(r),r.flags|=1,ot(t,r,o,c),r.child)}function Tf(t,r,o,a,c){if(ft(o)){var h=!0;oo(r)}else h=!1;if(Vr(r,c),r.stateNode===null)To(t,r),ff(r,o,a),eu(r,o,a,c),a=!0;else if(t===null){var p=r.stateNode,_=r.memoizedProps;p.props=_;var v=p.context,k=o.contextType;typeof k=="object"&&k!==null?k=Pt(k):(k=ft(o)?rr:Ze.current,k=br(r,k));var x=o.getDerivedStateFromProps,O=typeof x=="function"||typeof p.getSnapshotBeforeUpdate=="function";O||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(_!==a||v!==k)&&pf(r,p,a,k),xn=!1;var N=r.memoizedState;p.state=N,go(r,a,p,c),v=r.memoizedState,_!==a||N!==v||ht.current||xn?(typeof x=="function"&&(Za(r,o,x,a),v=r.memoizedState),(_=xn||hf(r,o,_,a,N,v,k))?(O||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount()),typeof p.componentDidMount=="function"&&(r.flags|=4194308)):(typeof p.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=a,r.memoizedState=v),p.props=a,p.state=v,p.context=k,a=_):(typeof p.componentDidMount=="function"&&(r.flags|=4194308),a=!1)}else{p=r.stateNode,jh(t,r),_=r.memoizedProps,k=r.type===r.elementType?_:bt(r.type,_),p.props=k,O=r.pendingProps,N=p.context,v=o.contextType,typeof v=="object"&&v!==null?v=Pt(v):(v=ft(o)?rr:Ze.current,v=br(r,v));var b=o.getDerivedStateFromProps;(x=typeof b=="function"||typeof p.getSnapshotBeforeUpdate=="function")||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(_!==O||N!==v)&&pf(r,p,a,v),xn=!1,N=r.memoizedState,p.state=N,go(r,a,p,c);var j=r.memoizedState;_!==O||N!==j||ht.current||xn?(typeof b=="function"&&(Za(r,o,b,a),j=r.memoizedState),(k=xn||hf(r,o,k,a,N,j,v)||!1)?(x||typeof p.UNSAFE_componentWillUpdate!="function"&&typeof p.componentWillUpdate!="function"||(typeof p.componentWillUpdate=="function"&&p.componentWillUpdate(a,j,v),typeof p.UNSAFE_componentWillUpdate=="function"&&p.UNSAFE_componentWillUpdate(a,j,v)),typeof p.componentDidUpdate=="function"&&(r.flags|=4),typeof p.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof p.componentDidUpdate!="function"||_===t.memoizedProps&&N===t.memoizedState||(r.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&N===t.memoizedState||(r.flags|=1024),r.memoizedProps=a,r.memoizedState=j),p.props=a,p.state=j,p.context=v,a=k):(typeof p.componentDidUpdate!="function"||_===t.memoizedProps&&N===t.memoizedState||(r.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&N===t.memoizedState||(r.flags|=1024),a=!1)}return iu(t,r,o,a,h,c)}function iu(t,r,o,a,c,h){If(t,r);var p=(r.flags&128)!==0;if(!a&&!p)return c&&Ph(r,o,!1),on(t,r,h);a=r.stateNode,uy.current=r;var _=p&&typeof o.getDerivedStateFromError!="function"?null:a.render();return r.flags|=1,t!==null&&p?(r.child=jr(r,t.child,null,h),r.child=jr(r,null,_,h)):ot(t,r,_,h),r.memoizedState=a.state,c&&Ph(r,o,!0),r.child}function kf(t){var r=t.stateNode;r.pendingContext?Rh(t,r.pendingContext,r.pendingContext!==r.context):r.context&&Rh(t,r.context,!1),Wa(t,r.containerInfo)}function Rf(t,r,o,a,c){return zr(),La(c),r.flags|=256,ot(t,r,o,a),r.child}var su={dehydrated:null,treeContext:null,retryLane:0};function ou(t){return{baseLanes:t,cachePool:null,transitions:null}}function Nf(t,r,o){var a=r.pendingProps,c=Ne.current,h=!1,p=(r.flags&128)!==0,_;if((_=p)||(_=t!==null&&t.memoizedState===null?!1:(c&2)!==0),_?(h=!0,r.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),we(Ne,c&1),t===null)return Da(r),t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((r.mode&1)===0?r.lanes=1:t.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(p=a.children,t=a.fallback,h?(a=r.mode,h=r.child,p={mode:"hidden",children:p},(a&1)===0&&h!==null?(h.childLanes=0,h.pendingProps=p):h=Fo(p,a,0,null),t=fr(t,a,o,null),h.return=r,t.return=r,h.sibling=t,r.child=h,r.child.memoizedState=ou(o),r.memoizedState=su,t):lu(r,p));if(c=t.memoizedState,c!==null&&(_=c.dehydrated,_!==null))return cy(t,r,p,a,_,c,o);if(h){h=a.fallback,p=r.mode,c=t.child,_=c.sibling;var v={mode:"hidden",children:a.children};return(p&1)===0&&r.child!==c?(a=r.child,a.childLanes=0,a.pendingProps=v,r.deletions=null):(a=Fn(c,v),a.subtreeFlags=c.subtreeFlags&14680064),_!==null?h=Fn(_,h):(h=fr(h,p,o,null),h.flags|=2),h.return=r,a.return=r,a.sibling=h,r.child=a,a=h,h=r.child,p=t.child.memoizedState,p=p===null?ou(o):{baseLanes:p.baseLanes|o,cachePool:null,transitions:p.transitions},h.memoizedState=p,h.childLanes=t.childLanes&~o,r.memoizedState=su,a}return h=t.child,t=h.sibling,a=Fn(h,{mode:"visible",children:a.children}),(r.mode&1)===0&&(a.lanes=o),a.return=r,a.sibling=null,t!==null&&(o=r.deletions,o===null?(r.deletions=[t],r.flags|=16):o.push(t)),r.child=a,r.memoizedState=null,a}function lu(t,r){return r=Fo({mode:"visible",children:r},t.mode,0,null),r.return=t,t.child=r}function Io(t,r,o,a){return a!==null&&La(a),jr(r,t.child,null,o),t=lu(r,r.pendingProps.children),t.flags|=2,r.memoizedState=null,t}function cy(t,r,o,a,c,h,p){if(o)return r.flags&256?(r.flags&=-257,a=tu(Error(n(422))),Io(t,r,p,a)):r.memoizedState!==null?(r.child=t.child,r.flags|=128,null):(h=a.fallback,c=r.mode,a=Fo({mode:"visible",children:a.children},c,0,null),h=fr(h,c,p,null),h.flags|=2,a.return=r,h.return=r,a.sibling=h,r.child=a,(r.mode&1)!==0&&jr(r,t.child,null,p),r.child.memoizedState=ou(p),r.memoizedState=su,h);if((r.mode&1)===0)return Io(t,r,p,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var _=a.dgst;return a=_,h=Error(n(419)),a=tu(h,a,void 0),Io(t,r,p,a)}if(_=(p&t.childLanes)!==0,pt||_){if(a=$e,a!==null){switch(p&-p){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|p))!==0?0:c,c!==0&&c!==h.retryLane&&(h.retryLane=c,rn(t,c),zt(a,t,c,-1))}return Cu(),a=tu(Error(n(421))),Io(t,r,p,a)}return c.data==="$?"?(r.flags|=128,r.child=t.child,r=Cy.bind(null,t),c._reactRetry=r,null):(t=h.treeContext,It=kn(c.nextSibling),Ct=r,ke=!0,Mt=null,t!==null&&(Rt[Nt++]=tn,Rt[Nt++]=nn,Rt[Nt++]=ir,tn=t.id,nn=t.overflow,ir=r),r=lu(r,a.children),r.flags|=4096,r)}function Pf(t,r,o){t.lanes|=r;var a=t.alternate;a!==null&&(a.lanes|=r),Ua(t.return,r,o)}function au(t,r,o,a,c){var h=t.memoizedState;h===null?t.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:a,tail:o,tailMode:c}:(h.isBackwards=r,h.rendering=null,h.renderingStartTime=0,h.last=a,h.tail=o,h.tailMode=c)}function xf(t,r,o){var a=r.pendingProps,c=a.revealOrder,h=a.tail;if(ot(t,r,a.children,o),a=Ne.current,(a&2)!==0)a=a&1|2,r.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=r.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Pf(t,o,r);else if(t.tag===19)Pf(t,o,r);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===r)break e;for(;t.sibling===null;){if(t.return===null||t.return===r)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(we(Ne,a),(r.mode&1)===0)r.memoizedState=null;else switch(c){case"forwards":for(o=r.child,c=null;o!==null;)t=o.alternate,t!==null&&_o(t)===null&&(c=o),o=o.sibling;o=c,o===null?(c=r.child,r.child=null):(c=o.sibling,o.sibling=null),au(r,!1,c,o,h);break;case"backwards":for(o=null,c=r.child,r.child=null;c!==null;){if(t=c.alternate,t!==null&&_o(t)===null){r.child=c;break}t=c.sibling,c.sibling=o,o=c,c=t}au(r,!0,o,null,h);break;case"together":au(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function To(t,r){(r.mode&1)===0&&t!==null&&(t.alternate=null,r.alternate=null,r.flags|=2)}function on(t,r,o){if(t!==null&&(r.dependencies=t.dependencies),ur|=r.lanes,(o&r.childLanes)===0)return null;if(t!==null&&r.child!==t.child)throw Error(n(153));if(r.child!==null){for(t=r.child,o=Fn(t,t.pendingProps),r.child=o,o.return=r;t.sibling!==null;)t=t.sibling,o=o.sibling=Fn(t,t.pendingProps),o.return=r;o.sibling=null}return r.child}function dy(t,r,o){switch(r.tag){case 3:kf(r),zr();break;case 5:Hh(r);break;case 1:ft(r.type)&&oo(r);break;case 4:Wa(r,r.stateNode.containerInfo);break;case 10:var a=r.type._context,c=r.memoizedProps.value;we(fo,a._currentValue),a._currentValue=c;break;case 13:if(a=r.memoizedState,a!==null)return a.dehydrated!==null?(we(Ne,Ne.current&1),r.flags|=128,null):(o&r.child.childLanes)!==0?Nf(t,r,o):(we(Ne,Ne.current&1),t=on(t,r,o),t!==null?t.sibling:null);we(Ne,Ne.current&1);break;case 19:if(a=(o&r.childLanes)!==0,(t.flags&128)!==0){if(a)return xf(t,r,o);r.flags|=128}if(c=r.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),we(Ne,Ne.current),a)break;return null;case 22:case 23:return r.lanes=0,Cf(t,r,o)}return on(t,r,o)}var Of,uu,Af,Df;Of=function(t,r){for(var o=r.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===r)break;for(;o.sibling===null;){if(o.return===null||o.return===r)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},uu=function(){},Af=function(t,r,o,a){var c=t.memoizedProps;if(c!==a){t=r.stateNode,lr(Kt.current);var h=null;switch(o){case"input":c=Ul(t,c),a=Ul(t,a),h=[];break;case"select":c=U({},c,{value:void 0}),a=U({},a,{value:void 0}),h=[];break;case"textarea":c=Wl(t,c),a=Wl(t,a),h=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=ro)}Hl(o,a);var p;o=null;for(k in c)if(!a.hasOwnProperty(k)&&c.hasOwnProperty(k)&&c[k]!=null)if(k==="style"){var _=c[k];for(p in _)_.hasOwnProperty(p)&&(o||(o={}),o[p]="")}else k!=="dangerouslySetInnerHTML"&&k!=="children"&&k!=="suppressContentEditableWarning"&&k!=="suppressHydrationWarning"&&k!=="autoFocus"&&(l.hasOwnProperty(k)?h||(h=[]):(h=h||[]).push(k,null));for(k in a){var v=a[k];if(_=c!=null?c[k]:void 0,a.hasOwnProperty(k)&&v!==_&&(v!=null||_!=null))if(k==="style")if(_){for(p in _)!_.hasOwnProperty(p)||v&&v.hasOwnProperty(p)||(o||(o={}),o[p]="");for(p in v)v.hasOwnProperty(p)&&_[p]!==v[p]&&(o||(o={}),o[p]=v[p])}else o||(h||(h=[]),h.push(k,o)),o=v;else k==="dangerouslySetInnerHTML"?(v=v?v.__html:void 0,_=_?_.__html:void 0,v!=null&&_!==v&&(h=h||[]).push(k,v)):k==="children"?typeof v!="string"&&typeof v!="number"||(h=h||[]).push(k,""+v):k!=="suppressContentEditableWarning"&&k!=="suppressHydrationWarning"&&(l.hasOwnProperty(k)?(v!=null&&k==="onScroll"&&Se("scroll",t),h||_===v||(h=[])):(h=h||[]).push(k,v))}o&&(h=h||[]).push("style",o);var k=h;(r.updateQueue=k)&&(r.flags|=4)}},Df=function(t,r,o,a){o!==a&&(r.flags|=4)};function qi(t,r){if(!ke)switch(t.tailMode){case"hidden":r=t.tail;for(var o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var a=null;o!==null;)o.alternate!==null&&(a=o),o=o.sibling;a===null?r||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function tt(t){var r=t.alternate!==null&&t.alternate.child===t.child,o=0,a=0;if(r)for(var c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=o,r}function hy(t,r,o){var a=r.pendingProps;switch(Oa(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return tt(r),null;case 1:return ft(r.type)&&so(),tt(r),null;case 3:return a=r.stateNode,Hr(),Ce(ht),Ce(Ze),$a(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(co(r)?r.flags|=4:t===null||t.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,Mt!==null&&(wu(Mt),Mt=null))),uu(t,r),tt(r),null;case 5:Va(r);var c=lr(Hi.current);if(o=r.type,t!==null&&r.stateNode!=null)Af(t,r,o,a,c),t.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!a){if(r.stateNode===null)throw Error(n(166));return tt(r),null}if(t=lr(Kt.current),co(r)){a=r.stateNode,o=r.type;var h=r.memoizedProps;switch(a[Gt]=r,a[Ui]=h,t=(r.mode&1)!==0,o){case"dialog":Se("cancel",a),Se("close",a);break;case"iframe":case"object":case"embed":Se("load",a);break;case"video":case"audio":for(c=0;c<Mi.length;c++)Se(Mi[c],a);break;case"source":Se("error",a);break;case"img":case"image":case"link":Se("error",a),Se("load",a);break;case"details":Se("toggle",a);break;case"input":hd(a,h),Se("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!h.multiple},Se("invalid",a);break;case"textarea":md(a,h),Se("invalid",a)}Hl(o,h),c=null;for(var p in h)if(h.hasOwnProperty(p)){var _=h[p];p==="children"?typeof _=="string"?a.textContent!==_&&(h.suppressHydrationWarning!==!0&&no(a.textContent,_,t),c=["children",_]):typeof _=="number"&&a.textContent!==""+_&&(h.suppressHydrationWarning!==!0&&no(a.textContent,_,t),c=["children",""+_]):l.hasOwnProperty(p)&&_!=null&&p==="onScroll"&&Se("scroll",a)}switch(o){case"input":Ds(a),pd(a,h,!0);break;case"textarea":Ds(a),_d(a);break;case"select":case"option":break;default:typeof h.onClick=="function"&&(a.onclick=ro)}a=c,r.updateQueue=a,a!==null&&(r.flags|=4)}else{p=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=vd(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=p.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=p.createElement(o,{is:a.is}):(t=p.createElement(o),o==="select"&&(p=t,a.multiple?p.multiple=!0:a.size&&(p.size=a.size))):t=p.createElementNS(t,o),t[Gt]=r,t[Ui]=a,Of(t,r,!1,!1),r.stateNode=t;e:{switch(p=$l(o,a),o){case"dialog":Se("cancel",t),Se("close",t),c=a;break;case"iframe":case"object":case"embed":Se("load",t),c=a;break;case"video":case"audio":for(c=0;c<Mi.length;c++)Se(Mi[c],t);c=a;break;case"source":Se("error",t),c=a;break;case"img":case"image":case"link":Se("error",t),Se("load",t),c=a;break;case"details":Se("toggle",t),c=a;break;case"input":hd(t,a),c=Ul(t,a),Se("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=U({},a,{value:void 0}),Se("invalid",t);break;case"textarea":md(t,a),c=Wl(t,a),Se("invalid",t);break;default:c=a}Hl(o,c),_=c;for(h in _)if(_.hasOwnProperty(h)){var v=_[h];h==="style"?Ed(t,v):h==="dangerouslySetInnerHTML"?(v=v?v.__html:void 0,v!=null&&yd(t,v)):h==="children"?typeof v=="string"?(o!=="textarea"||v!=="")&&gi(t,v):typeof v=="number"&&gi(t,""+v):h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&h!=="autoFocus"&&(l.hasOwnProperty(h)?v!=null&&h==="onScroll"&&Se("scroll",t):v!=null&&pe(t,h,v,p))}switch(o){case"input":Ds(t),pd(t,a,!1);break;case"textarea":Ds(t),_d(t);break;case"option":a.value!=null&&t.setAttribute("value",""+he(a.value));break;case"select":t.multiple=!!a.multiple,h=a.value,h!=null?Ir(t,!!a.multiple,h,!1):a.defaultValue!=null&&Ir(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=ro)}switch(o){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return tt(r),null;case 6:if(t&&r.stateNode!=null)Df(t,r,t.memoizedProps,a);else{if(typeof a!="string"&&r.stateNode===null)throw Error(n(166));if(o=lr(Hi.current),lr(Kt.current),co(r)){if(a=r.stateNode,o=r.memoizedProps,a[Gt]=r,(h=a.nodeValue!==o)&&(t=Ct,t!==null))switch(t.tag){case 3:no(a.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&no(a.nodeValue,o,(t.mode&1)!==0)}h&&(r.flags|=4)}else a=(o.nodeType===9?o:o.ownerDocument).createTextNode(a),a[Gt]=r,r.stateNode=a}return tt(r),null;case 13:if(Ce(Ne),a=r.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ke&&It!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Mh(),zr(),r.flags|=98560,h=!1;else if(h=co(r),a!==null&&a.dehydrated!==null){if(t===null){if(!h)throw Error(n(318));if(h=r.memoizedState,h=h!==null?h.dehydrated:null,!h)throw Error(n(317));h[Gt]=r}else zr(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;tt(r),h=!1}else Mt!==null&&(wu(Mt),Mt=null),h=!0;if(!h)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=o,r):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(r.child.flags|=8192,(r.mode&1)!==0&&(t===null||(Ne.current&1)!==0?je===0&&(je=3):Cu())),r.updateQueue!==null&&(r.flags|=4),tt(r),null);case 4:return Hr(),uu(t,r),t===null&&bi(r.stateNode.containerInfo),tt(r),null;case 10:return Fa(r.type._context),tt(r),null;case 17:return ft(r.type)&&so(),tt(r),null;case 19:if(Ce(Ne),h=r.memoizedState,h===null)return tt(r),null;if(a=(r.flags&128)!==0,p=h.rendering,p===null)if(a)qi(h,!1);else{if(je!==0||t!==null&&(t.flags&128)!==0)for(t=r.child;t!==null;){if(p=_o(t),p!==null){for(r.flags|=128,qi(h,!1),a=p.updateQueue,a!==null&&(r.updateQueue=a,r.flags|=4),r.subtreeFlags=0,a=o,o=r.child;o!==null;)h=o,t=a,h.flags&=14680066,p=h.alternate,p===null?(h.childLanes=0,h.lanes=t,h.child=null,h.subtreeFlags=0,h.memoizedProps=null,h.memoizedState=null,h.updateQueue=null,h.dependencies=null,h.stateNode=null):(h.childLanes=p.childLanes,h.lanes=p.lanes,h.child=p.child,h.subtreeFlags=0,h.deletions=null,h.memoizedProps=p.memoizedProps,h.memoizedState=p.memoizedState,h.updateQueue=p.updateQueue,h.type=p.type,t=p.dependencies,h.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return we(Ne,Ne.current&1|2),r.child}t=t.sibling}h.tail!==null&&Me()>Kr&&(r.flags|=128,a=!0,qi(h,!1),r.lanes=4194304)}else{if(!a)if(t=_o(p),t!==null){if(r.flags|=128,a=!0,o=t.updateQueue,o!==null&&(r.updateQueue=o,r.flags|=4),qi(h,!0),h.tail===null&&h.tailMode==="hidden"&&!p.alternate&&!ke)return tt(r),null}else 2*Me()-h.renderingStartTime>Kr&&o!==1073741824&&(r.flags|=128,a=!0,qi(h,!1),r.lanes=4194304);h.isBackwards?(p.sibling=r.child,r.child=p):(o=h.last,o!==null?o.sibling=p:r.child=p,h.last=p)}return h.tail!==null?(r=h.tail,h.rendering=r,h.tail=r.sibling,h.renderingStartTime=Me(),r.sibling=null,o=Ne.current,we(Ne,a?o&1|2:o&1),r):(tt(r),null);case 22:case 23:return Su(),a=r.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(r.flags|=8192),a&&(r.mode&1)!==0?(Tt&1073741824)!==0&&(tt(r),r.subtreeFlags&6&&(r.flags|=8192)):tt(r),null;case 24:return null;case 25:return null}throw Error(n(156,r.tag))}function fy(t,r){switch(Oa(r),r.tag){case 1:return ft(r.type)&&so(),t=r.flags,t&65536?(r.flags=t&-65537|128,r):null;case 3:return Hr(),Ce(ht),Ce(Ze),$a(),t=r.flags,(t&65536)!==0&&(t&128)===0?(r.flags=t&-65537|128,r):null;case 5:return Va(r),null;case 13:if(Ce(Ne),t=r.memoizedState,t!==null&&t.dehydrated!==null){if(r.alternate===null)throw Error(n(340));zr()}return t=r.flags,t&65536?(r.flags=t&-65537|128,r):null;case 19:return Ce(Ne),null;case 4:return Hr(),null;case 10:return Fa(r.type._context),null;case 22:case 23:return Su(),null;case 24:return null;default:return null}}var ko=!1,nt=!1,py=typeof WeakSet=="function"?WeakSet:Set,F=null;function Br(t,r){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(a){Oe(t,r,a)}else o.current=null}function cu(t,r,o){try{o()}catch(a){Oe(t,r,a)}}var Lf=!1;function my(t,r){if(Sa=Bs,t=dh(),pa(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var a=o.getSelection&&o.getSelection();if(a&&a.rangeCount!==0){o=a.anchorNode;var c=a.anchorOffset,h=a.focusNode;a=a.focusOffset;try{o.nodeType,h.nodeType}catch{o=null;break e}var p=0,_=-1,v=-1,k=0,x=0,O=t,N=null;t:for(;;){for(var b;O!==o||c!==0&&O.nodeType!==3||(_=p+c),O!==h||a!==0&&O.nodeType!==3||(v=p+a),O.nodeType===3&&(p+=O.nodeValue.length),(b=O.firstChild)!==null;)N=O,O=b;for(;;){if(O===t)break t;if(N===o&&++k===c&&(_=p),N===h&&++x===a&&(v=p),(b=O.nextSibling)!==null)break;O=N,N=O.parentNode}O=b}o=_===-1||v===-1?null:{start:_,end:v}}else o=null}o=o||{start:0,end:0}}else o=null;for(Ca={focusedElem:t,selectionRange:o},Bs=!1,F=r;F!==null;)if(r=F,t=r.child,(r.subtreeFlags&1028)!==0&&t!==null)t.return=r,F=t;else for(;F!==null;){r=F;try{var j=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(j!==null){var W=j.memoizedProps,be=j.memoizedState,I=r.stateNode,S=I.getSnapshotBeforeUpdate(r.elementType===r.type?W:bt(r.type,W),be);I.__reactInternalSnapshotBeforeUpdate=S}break;case 3:var T=r.stateNode.containerInfo;T.nodeType===1?T.textContent="":T.nodeType===9&&T.documentElement&&T.removeChild(T.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(A){Oe(r,r.return,A)}if(t=r.sibling,t!==null){t.return=r.return,F=t;break}F=r.return}return j=Lf,Lf=!1,j}function Qi(t,r,o){var a=r.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var h=c.destroy;c.destroy=void 0,h!==void 0&&cu(r,o,h)}c=c.next}while(c!==a)}}function Ro(t,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&t)===t){var a=o.create;o.destroy=a()}o=o.next}while(o!==r)}}function du(t){var r=t.ref;if(r!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof r=="function"?r(t):r.current=t}}function Mf(t){var r=t.alternate;r!==null&&(t.alternate=null,Mf(r)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(r=t.stateNode,r!==null&&(delete r[Gt],delete r[Ui],delete r[Ra],delete r[Xv],delete r[Jv])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function bf(t){return t.tag===5||t.tag===3||t.tag===4}function Ff(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||bf(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function hu(t,r,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,r?o.nodeType===8?o.parentNode.insertBefore(t,r):o.insertBefore(t,r):(o.nodeType===8?(r=o.parentNode,r.insertBefore(t,o)):(r=o,r.appendChild(t)),o=o._reactRootContainer,o!=null||r.onclick!==null||(r.onclick=ro));else if(a!==4&&(t=t.child,t!==null))for(hu(t,r,o),t=t.sibling;t!==null;)hu(t,r,o),t=t.sibling}function fu(t,r,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,r?o.insertBefore(t,r):o.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(fu(t,r,o),t=t.sibling;t!==null;)fu(t,r,o),t=t.sibling}var Ye=null,Ft=!1;function An(t,r,o){for(o=o.child;o!==null;)Uf(t,r,o),o=o.sibling}function Uf(t,r,o){if(Bt&&typeof Bt.onCommitFiberUnmount=="function")try{Bt.onCommitFiberUnmount(zs,o)}catch{}switch(o.tag){case 5:nt||Br(o,r);case 6:var a=Ye,c=Ft;Ye=null,An(t,r,o),Ye=a,Ft=c,Ye!==null&&(Ft?(t=Ye,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):Ye.removeChild(o.stateNode));break;case 18:Ye!==null&&(Ft?(t=Ye,o=o.stateNode,t.nodeType===8?ka(t.parentNode,o):t.nodeType===1&&ka(t,o),Ri(t)):ka(Ye,o.stateNode));break;case 4:a=Ye,c=Ft,Ye=o.stateNode.containerInfo,Ft=!0,An(t,r,o),Ye=a,Ft=c;break;case 0:case 11:case 14:case 15:if(!nt&&(a=o.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var h=c,p=h.destroy;h=h.tag,p!==void 0&&((h&2)!==0||(h&4)!==0)&&cu(o,r,p),c=c.next}while(c!==a)}An(t,r,o);break;case 1:if(!nt&&(Br(o,r),a=o.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=o.memoizedProps,a.state=o.memoizedState,a.componentWillUnmount()}catch(_){Oe(o,r,_)}An(t,r,o);break;case 21:An(t,r,o);break;case 22:o.mode&1?(nt=(a=nt)||o.memoizedState!==null,An(t,r,o),nt=a):An(t,r,o);break;default:An(t,r,o)}}function zf(t){var r=t.updateQueue;if(r!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new py),r.forEach(function(a){var c=Iy.bind(null,t,a);o.has(a)||(o.add(a),a.then(c,c))})}}function Ut(t,r){var o=r.deletions;if(o!==null)for(var a=0;a<o.length;a++){var c=o[a];try{var h=t,p=r,_=p;e:for(;_!==null;){switch(_.tag){case 5:Ye=_.stateNode,Ft=!1;break e;case 3:Ye=_.stateNode.containerInfo,Ft=!0;break e;case 4:Ye=_.stateNode.containerInfo,Ft=!0;break e}_=_.return}if(Ye===null)throw Error(n(160));Uf(h,p,c),Ye=null,Ft=!1;var v=c.alternate;v!==null&&(v.return=null),c.return=null}catch(k){Oe(c,r,k)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)jf(r,t),r=r.sibling}function jf(t,r){var o=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Ut(r,t),Qt(t),a&4){try{Qi(3,t,t.return),Ro(3,t)}catch(W){Oe(t,t.return,W)}try{Qi(5,t,t.return)}catch(W){Oe(t,t.return,W)}}break;case 1:Ut(r,t),Qt(t),a&512&&o!==null&&Br(o,o.return);break;case 5:if(Ut(r,t),Qt(t),a&512&&o!==null&&Br(o,o.return),t.flags&32){var c=t.stateNode;try{gi(c,"")}catch(W){Oe(t,t.return,W)}}if(a&4&&(c=t.stateNode,c!=null)){var h=t.memoizedProps,p=o!==null?o.memoizedProps:h,_=t.type,v=t.updateQueue;if(t.updateQueue=null,v!==null)try{_==="input"&&h.type==="radio"&&h.name!=null&&fd(c,h),$l(_,p);var k=$l(_,h);for(p=0;p<v.length;p+=2){var x=v[p],O=v[p+1];x==="style"?Ed(c,O):x==="dangerouslySetInnerHTML"?yd(c,O):x==="children"?gi(c,O):pe(c,x,O,k)}switch(_){case"input":zl(c,h);break;case"textarea":gd(c,h);break;case"select":var N=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!h.multiple;var b=h.value;b!=null?Ir(c,!!h.multiple,b,!1):N!==!!h.multiple&&(h.defaultValue!=null?Ir(c,!!h.multiple,h.defaultValue,!0):Ir(c,!!h.multiple,h.multiple?[]:"",!1))}c[Ui]=h}catch(W){Oe(t,t.return,W)}}break;case 6:if(Ut(r,t),Qt(t),a&4){if(t.stateNode===null)throw Error(n(162));c=t.stateNode,h=t.memoizedProps;try{c.nodeValue=h}catch(W){Oe(t,t.return,W)}}break;case 3:if(Ut(r,t),Qt(t),a&4&&o!==null&&o.memoizedState.isDehydrated)try{Ri(r.containerInfo)}catch(W){Oe(t,t.return,W)}break;case 4:Ut(r,t),Qt(t);break;case 13:Ut(r,t),Qt(t),c=t.child,c.flags&8192&&(h=c.memoizedState!==null,c.stateNode.isHidden=h,!h||c.alternate!==null&&c.alternate.memoizedState!==null||(gu=Me())),a&4&&zf(t);break;case 22:if(x=o!==null&&o.memoizedState!==null,t.mode&1?(nt=(k=nt)||x,Ut(r,t),nt=k):Ut(r,t),Qt(t),a&8192){if(k=t.memoizedState!==null,(t.stateNode.isHidden=k)&&!x&&(t.mode&1)!==0)for(F=t,x=t.child;x!==null;){for(O=F=x;F!==null;){switch(N=F,b=N.child,N.tag){case 0:case 11:case 14:case 15:Qi(4,N,N.return);break;case 1:Br(N,N.return);var j=N.stateNode;if(typeof j.componentWillUnmount=="function"){a=N,o=N.return;try{r=a,j.props=r.memoizedProps,j.state=r.memoizedState,j.componentWillUnmount()}catch(W){Oe(a,o,W)}}break;case 5:Br(N,N.return);break;case 22:if(N.memoizedState!==null){Hf(O);continue}}b!==null?(b.return=N,F=b):Hf(O)}x=x.sibling}e:for(x=null,O=t;;){if(O.tag===5){if(x===null){x=O;try{c=O.stateNode,k?(h=c.style,typeof h.setProperty=="function"?h.setProperty("display","none","important"):h.display="none"):(_=O.stateNode,v=O.memoizedProps.style,p=v!=null&&v.hasOwnProperty("display")?v.display:null,_.style.display=wd("display",p))}catch(W){Oe(t,t.return,W)}}}else if(O.tag===6){if(x===null)try{O.stateNode.nodeValue=k?"":O.memoizedProps}catch(W){Oe(t,t.return,W)}}else if((O.tag!==22&&O.tag!==23||O.memoizedState===null||O===t)&&O.child!==null){O.child.return=O,O=O.child;continue}if(O===t)break e;for(;O.sibling===null;){if(O.return===null||O.return===t)break e;x===O&&(x=null),O=O.return}x===O&&(x=null),O.sibling.return=O.return,O=O.sibling}}break;case 19:Ut(r,t),Qt(t),a&4&&zf(t);break;case 21:break;default:Ut(r,t),Qt(t)}}function Qt(t){var r=t.flags;if(r&2){try{e:{for(var o=t.return;o!==null;){if(bf(o)){var a=o;break e}o=o.return}throw Error(n(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(gi(c,""),a.flags&=-33);var h=Ff(t);fu(t,h,c);break;case 3:case 4:var p=a.stateNode.containerInfo,_=Ff(t);hu(t,_,p);break;default:throw Error(n(161))}}catch(v){Oe(t,t.return,v)}t.flags&=-3}r&4096&&(t.flags&=-4097)}function gy(t,r,o){F=t,Wf(t)}function Wf(t,r,o){for(var a=(t.mode&1)!==0;F!==null;){var c=F,h=c.child;if(c.tag===22&&a){var p=c.memoizedState!==null||ko;if(!p){var _=c.alternate,v=_!==null&&_.memoizedState!==null||nt;_=ko;var k=nt;if(ko=p,(nt=v)&&!k)for(F=c;F!==null;)p=F,v=p.child,p.tag===22&&p.memoizedState!==null?$f(c):v!==null?(v.return=p,F=v):$f(c);for(;h!==null;)F=h,Wf(h),h=h.sibling;F=c,ko=_,nt=k}Vf(t)}else(c.subtreeFlags&8772)!==0&&h!==null?(h.return=c,F=h):Vf(t)}}function Vf(t){for(;F!==null;){var r=F;if((r.flags&8772)!==0){var o=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:nt||Ro(5,r);break;case 1:var a=r.stateNode;if(r.flags&4&&!nt)if(o===null)a.componentDidMount();else{var c=r.elementType===r.type?o.memoizedProps:bt(r.type,o.memoizedProps);a.componentDidUpdate(c,o.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var h=r.updateQueue;h!==null&&Vh(r,h,a);break;case 3:var p=r.updateQueue;if(p!==null){if(o=null,r.child!==null)switch(r.child.tag){case 5:o=r.child.stateNode;break;case 1:o=r.child.stateNode}Vh(r,p,o)}break;case 5:var _=r.stateNode;if(o===null&&r.flags&4){o=_;var v=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":v.autoFocus&&o.focus();break;case"img":v.src&&(o.src=v.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var k=r.alternate;if(k!==null){var x=k.memoizedState;if(x!==null){var O=x.dehydrated;O!==null&&Ri(O)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}nt||r.flags&512&&du(r)}catch(N){Oe(r,r.return,N)}}if(r===t){F=null;break}if(o=r.sibling,o!==null){o.return=r.return,F=o;break}F=r.return}}function Hf(t){for(;F!==null;){var r=F;if(r===t){F=null;break}var o=r.sibling;if(o!==null){o.return=r.return,F=o;break}F=r.return}}function $f(t){for(;F!==null;){var r=F;try{switch(r.tag){case 0:case 11:case 15:var o=r.return;try{Ro(4,r)}catch(v){Oe(r,o,v)}break;case 1:var a=r.stateNode;if(typeof a.componentDidMount=="function"){var c=r.return;try{a.componentDidMount()}catch(v){Oe(r,c,v)}}var h=r.return;try{du(r)}catch(v){Oe(r,h,v)}break;case 5:var p=r.return;try{du(r)}catch(v){Oe(r,p,v)}}}catch(v){Oe(r,r.return,v)}if(r===t){F=null;break}var _=r.sibling;if(_!==null){_.return=r.return,F=_;break}F=r.return}}var _y=Math.ceil,No=se.ReactCurrentDispatcher,pu=se.ReactCurrentOwner,Ot=se.ReactCurrentBatchConfig,oe=0,$e=null,Ue=null,Xe=0,Tt=0,Gr=Rn(0),je=0,Yi=null,ur=0,Po=0,mu=0,Xi=null,mt=null,gu=0,Kr=1/0,ln=null,xo=!1,_u=null,Dn=null,Oo=!1,Ln=null,Ao=0,Ji=0,vu=null,Do=-1,Lo=0;function lt(){return(oe&6)!==0?Me():Do!==-1?Do:Do=Me()}function Mn(t){return(t.mode&1)===0?1:(oe&2)!==0&&Xe!==0?Xe&-Xe:ey.transition!==null?(Lo===0&&(Lo=bd()),Lo):(t=fe,t!==0||(t=window.event,t=t===void 0?16:Bd(t.type)),t)}function zt(t,r,o,a){if(50<Ji)throw Ji=0,vu=null,Error(n(185));Si(t,o,a),((oe&2)===0||t!==$e)&&(t===$e&&((oe&2)===0&&(Po|=o),je===4&&bn(t,Xe)),gt(t,a),o===1&&oe===0&&(r.mode&1)===0&&(Kr=Me()+500,lo&&Pn()))}function gt(t,r){var o=t.callbackNode;ev(t,r);var a=Vs(t,t===$e?Xe:0);if(a===0)o!==null&&Dd(o),t.callbackNode=null,t.callbackPriority=0;else if(r=a&-a,t.callbackPriority!==r){if(o!=null&&Dd(o),r===1)t.tag===0?Zv(Gf.bind(null,t)):xh(Gf.bind(null,t)),Qv(function(){(oe&6)===0&&Pn()}),o=null;else{switch(Fd(a)){case 1:o=Xl;break;case 4:o=Ld;break;case 16:o=Us;break;case 536870912:o=Md;break;default:o=Us}o=ep(o,Bf.bind(null,t))}t.callbackPriority=r,t.callbackNode=o}}function Bf(t,r){if(Do=-1,Lo=0,(oe&6)!==0)throw Error(n(327));var o=t.callbackNode;if(qr()&&t.callbackNode!==o)return null;var a=Vs(t,t===$e?Xe:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||r)r=Mo(t,a);else{r=a;var c=oe;oe|=2;var h=qf();($e!==t||Xe!==r)&&(ln=null,Kr=Me()+500,dr(t,r));do try{wy();break}catch(_){Kf(t,_)}while(!0);ba(),No.current=h,oe=c,Ue!==null?r=0:($e=null,Xe=0,r=je)}if(r!==0){if(r===2&&(c=Jl(t),c!==0&&(a=c,r=yu(t,c))),r===1)throw o=Yi,dr(t,0),bn(t,a),gt(t,Me()),o;if(r===6)bn(t,a);else{if(c=t.current.alternate,(a&30)===0&&!vy(c)&&(r=Mo(t,a),r===2&&(h=Jl(t),h!==0&&(a=h,r=yu(t,h))),r===1))throw o=Yi,dr(t,0),bn(t,a),gt(t,Me()),o;switch(t.finishedWork=c,t.finishedLanes=a,r){case 0:case 1:throw Error(n(345));case 2:hr(t,mt,ln);break;case 3:if(bn(t,a),(a&130023424)===a&&(r=gu+500-Me(),10<r)){if(Vs(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){lt(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=Ta(hr.bind(null,t,mt,ln),r);break}hr(t,mt,ln);break;case 4:if(bn(t,a),(a&4194240)===a)break;for(r=t.eventTimes,c=-1;0<a;){var p=31-Dt(a);h=1<<p,p=r[p],p>c&&(c=p),a&=~h}if(a=c,a=Me()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*_y(a/1960))-a,10<a){t.timeoutHandle=Ta(hr.bind(null,t,mt,ln),a);break}hr(t,mt,ln);break;case 5:hr(t,mt,ln);break;default:throw Error(n(329))}}}return gt(t,Me()),t.callbackNode===o?Bf.bind(null,t):null}function yu(t,r){var o=Xi;return t.current.memoizedState.isDehydrated&&(dr(t,r).flags|=256),t=Mo(t,r),t!==2&&(r=mt,mt=o,r!==null&&wu(r)),t}function wu(t){mt===null?mt=t:mt.push.apply(mt,t)}function vy(t){for(var r=t;;){if(r.flags&16384){var o=r.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var a=0;a<o.length;a++){var c=o[a],h=c.getSnapshot;c=c.value;try{if(!Lt(h(),c))return!1}catch{return!1}}}if(o=r.child,r.subtreeFlags&16384&&o!==null)o.return=r,r=o;else{if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function bn(t,r){for(r&=~mu,r&=~Po,t.suspendedLanes|=r,t.pingedLanes&=~r,t=t.expirationTimes;0<r;){var o=31-Dt(r),a=1<<o;t[o]=-1,r&=~a}}function Gf(t){if((oe&6)!==0)throw Error(n(327));qr();var r=Vs(t,0);if((r&1)===0)return gt(t,Me()),null;var o=Mo(t,r);if(t.tag!==0&&o===2){var a=Jl(t);a!==0&&(r=a,o=yu(t,a))}if(o===1)throw o=Yi,dr(t,0),bn(t,r),gt(t,Me()),o;if(o===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=r,hr(t,mt,ln),gt(t,Me()),null}function Eu(t,r){var o=oe;oe|=1;try{return t(r)}finally{oe=o,oe===0&&(Kr=Me()+500,lo&&Pn())}}function cr(t){Ln!==null&&Ln.tag===0&&(oe&6)===0&&qr();var r=oe;oe|=1;var o=Ot.transition,a=fe;try{if(Ot.transition=null,fe=1,t)return t()}finally{fe=a,Ot.transition=o,oe=r,(oe&6)===0&&Pn()}}function Su(){Tt=Gr.current,Ce(Gr)}function dr(t,r){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,qv(o)),Ue!==null)for(o=Ue.return;o!==null;){var a=o;switch(Oa(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&so();break;case 3:Hr(),Ce(ht),Ce(Ze),$a();break;case 5:Va(a);break;case 4:Hr();break;case 13:Ce(Ne);break;case 19:Ce(Ne);break;case 10:Fa(a.type._context);break;case 22:case 23:Su()}o=o.return}if($e=t,Ue=t=Fn(t.current,null),Xe=Tt=r,je=0,Yi=null,mu=Po=ur=0,mt=Xi=null,or!==null){for(r=0;r<or.length;r++)if(o=or[r],a=o.interleaved,a!==null){o.interleaved=null;var c=a.next,h=o.pending;if(h!==null){var p=h.next;h.next=c,a.next=p}o.pending=a}or=null}return t}function Kf(t,r){do{var o=Ue;try{if(ba(),vo.current=So,yo){for(var a=Pe.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}yo=!1}if(ar=0,He=ze=Pe=null,$i=!1,Bi=0,pu.current=null,o===null||o.return===null){je=1,Yi=r,Ue=null;break}e:{var h=t,p=o.return,_=o,v=r;if(r=Xe,_.flags|=32768,v!==null&&typeof v=="object"&&typeof v.then=="function"){var k=v,x=_,O=x.tag;if((x.mode&1)===0&&(O===0||O===11||O===15)){var N=x.alternate;N?(x.updateQueue=N.updateQueue,x.memoizedState=N.memoizedState,x.lanes=N.lanes):(x.updateQueue=null,x.memoizedState=null)}var b=vf(p);if(b!==null){b.flags&=-257,yf(b,p,_,h,r),b.mode&1&&_f(h,k,r),r=b,v=k;var j=r.updateQueue;if(j===null){var W=new Set;W.add(v),r.updateQueue=W}else j.add(v);break e}else{if((r&1)===0){_f(h,k,r),Cu();break e}v=Error(n(426))}}else if(ke&&_.mode&1){var be=vf(p);if(be!==null){(be.flags&65536)===0&&(be.flags|=256),yf(be,p,_,h,r),La($r(v,_));break e}}h=v=$r(v,_),je!==4&&(je=2),Xi===null?Xi=[h]:Xi.push(h),h=p;do{switch(h.tag){case 3:h.flags|=65536,r&=-r,h.lanes|=r;var I=mf(h,v,r);Wh(h,I);break e;case 1:_=v;var S=h.type,T=h.stateNode;if((h.flags&128)===0&&(typeof S.getDerivedStateFromError=="function"||T!==null&&typeof T.componentDidCatch=="function"&&(Dn===null||!Dn.has(T)))){h.flags|=65536,r&=-r,h.lanes|=r;var A=gf(h,_,r);Wh(h,A);break e}}h=h.return}while(h!==null)}Yf(o)}catch(V){r=V,Ue===o&&o!==null&&(Ue=o=o.return);continue}break}while(!0)}function qf(){var t=No.current;return No.current=So,t===null?So:t}function Cu(){(je===0||je===3||je===2)&&(je=4),$e===null||(ur&268435455)===0&&(Po&268435455)===0||bn($e,Xe)}function Mo(t,r){var o=oe;oe|=2;var a=qf();($e!==t||Xe!==r)&&(ln=null,dr(t,r));do try{yy();break}catch(c){Kf(t,c)}while(!0);if(ba(),oe=o,No.current=a,Ue!==null)throw Error(n(261));return $e=null,Xe=0,je}function yy(){for(;Ue!==null;)Qf(Ue)}function wy(){for(;Ue!==null&&!B_();)Qf(Ue)}function Qf(t){var r=Zf(t.alternate,t,Tt);t.memoizedProps=t.pendingProps,r===null?Yf(t):Ue=r,pu.current=null}function Yf(t){var r=t;do{var o=r.alternate;if(t=r.return,(r.flags&32768)===0){if(o=hy(o,r,Tt),o!==null){Ue=o;return}}else{if(o=fy(o,r),o!==null){o.flags&=32767,Ue=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{je=6,Ue=null;return}}if(r=r.sibling,r!==null){Ue=r;return}Ue=r=t}while(r!==null);je===0&&(je=5)}function hr(t,r,o){var a=fe,c=Ot.transition;try{Ot.transition=null,fe=1,Ey(t,r,o,a)}finally{Ot.transition=c,fe=a}return null}function Ey(t,r,o,a){do qr();while(Ln!==null);if((oe&6)!==0)throw Error(n(327));o=t.finishedWork;var c=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var h=o.lanes|o.childLanes;if(tv(t,h),t===$e&&(Ue=$e=null,Xe=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Oo||(Oo=!0,ep(Us,function(){return qr(),null})),h=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||h){h=Ot.transition,Ot.transition=null;var p=fe;fe=1;var _=oe;oe|=4,pu.current=null,my(t,o),jf(o,t),Wv(Ca),Bs=!!Sa,Ca=Sa=null,t.current=o,gy(o),G_(),oe=_,fe=p,Ot.transition=h}else t.current=o;if(Oo&&(Oo=!1,Ln=t,Ao=c),h=t.pendingLanes,h===0&&(Dn=null),Q_(o.stateNode),gt(t,Me()),r!==null)for(a=t.onRecoverableError,o=0;o<r.length;o++)c=r[o],a(c.value,{componentStack:c.stack,digest:c.digest});if(xo)throw xo=!1,t=_u,_u=null,t;return(Ao&1)!==0&&t.tag!==0&&qr(),h=t.pendingLanes,(h&1)!==0?t===vu?Ji++:(Ji=0,vu=t):Ji=0,Pn(),null}function qr(){if(Ln!==null){var t=Fd(Ao),r=Ot.transition,o=fe;try{if(Ot.transition=null,fe=16>t?16:t,Ln===null)var a=!1;else{if(t=Ln,Ln=null,Ao=0,(oe&6)!==0)throw Error(n(331));var c=oe;for(oe|=4,F=t.current;F!==null;){var h=F,p=h.child;if((F.flags&16)!==0){var _=h.deletions;if(_!==null){for(var v=0;v<_.length;v++){var k=_[v];for(F=k;F!==null;){var x=F;switch(x.tag){case 0:case 11:case 15:Qi(8,x,h)}var O=x.child;if(O!==null)O.return=x,F=O;else for(;F!==null;){x=F;var N=x.sibling,b=x.return;if(Mf(x),x===k){F=null;break}if(N!==null){N.return=b,F=N;break}F=b}}}var j=h.alternate;if(j!==null){var W=j.child;if(W!==null){j.child=null;do{var be=W.sibling;W.sibling=null,W=be}while(W!==null)}}F=h}}if((h.subtreeFlags&2064)!==0&&p!==null)p.return=h,F=p;else e:for(;F!==null;){if(h=F,(h.flags&2048)!==0)switch(h.tag){case 0:case 11:case 15:Qi(9,h,h.return)}var I=h.sibling;if(I!==null){I.return=h.return,F=I;break e}F=h.return}}var S=t.current;for(F=S;F!==null;){p=F;var T=p.child;if((p.subtreeFlags&2064)!==0&&T!==null)T.return=p,F=T;else e:for(p=S;F!==null;){if(_=F,(_.flags&2048)!==0)try{switch(_.tag){case 0:case 11:case 15:Ro(9,_)}}catch(V){Oe(_,_.return,V)}if(_===p){F=null;break e}var A=_.sibling;if(A!==null){A.return=_.return,F=A;break e}F=_.return}}if(oe=c,Pn(),Bt&&typeof Bt.onPostCommitFiberRoot=="function")try{Bt.onPostCommitFiberRoot(zs,t)}catch{}a=!0}return a}finally{fe=o,Ot.transition=r}}return!1}function Xf(t,r,o){r=$r(o,r),r=mf(t,r,1),t=On(t,r,1),r=lt(),t!==null&&(Si(t,1,r),gt(t,r))}function Oe(t,r,o){if(t.tag===3)Xf(t,t,o);else for(;r!==null;){if(r.tag===3){Xf(r,t,o);break}else if(r.tag===1){var a=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Dn===null||!Dn.has(a))){t=$r(o,t),t=gf(r,t,1),r=On(r,t,1),t=lt(),r!==null&&(Si(r,1,t),gt(r,t));break}}r=r.return}}function Sy(t,r,o){var a=t.pingCache;a!==null&&a.delete(r),r=lt(),t.pingedLanes|=t.suspendedLanes&o,$e===t&&(Xe&o)===o&&(je===4||je===3&&(Xe&130023424)===Xe&&500>Me()-gu?dr(t,0):mu|=o),gt(t,r)}function Jf(t,r){r===0&&((t.mode&1)===0?r=1:(r=Ws,Ws<<=1,(Ws&130023424)===0&&(Ws=4194304)));var o=lt();t=rn(t,r),t!==null&&(Si(t,r,o),gt(t,o))}function Cy(t){var r=t.memoizedState,o=0;r!==null&&(o=r.retryLane),Jf(t,o)}function Iy(t,r){var o=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(o=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(n(314))}a!==null&&a.delete(r),Jf(t,o)}var Zf;Zf=function(t,r,o){if(t!==null)if(t.memoizedProps!==r.pendingProps||ht.current)pt=!0;else{if((t.lanes&o)===0&&(r.flags&128)===0)return pt=!1,dy(t,r,o);pt=(t.flags&131072)!==0}else pt=!1,ke&&(r.flags&1048576)!==0&&Oh(r,uo,r.index);switch(r.lanes=0,r.tag){case 2:var a=r.type;To(t,r),t=r.pendingProps;var c=br(r,Ze.current);Vr(r,o),c=Ka(null,r,a,t,c,o);var h=qa();return r.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,ft(a)?(h=!0,oo(r)):h=!1,r.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,ja(r),c.updater=Co,r.stateNode=c,c._reactInternals=r,eu(r,a,t,o),r=iu(null,r,a,!0,h,o)):(r.tag=0,ke&&h&&xa(r),ot(null,r,c,o),r=r.child),r;case 16:a=r.elementType;e:{switch(To(t,r),t=r.pendingProps,c=a._init,a=c(a._payload),r.type=a,c=r.tag=ky(a),t=bt(a,t),c){case 0:r=ru(null,r,a,t,o);break e;case 1:r=Tf(null,r,a,t,o);break e;case 11:r=wf(null,r,a,t,o);break e;case 14:r=Ef(null,r,a,bt(a.type,t),o);break e}throw Error(n(306,a,""))}return r;case 0:return a=r.type,c=r.pendingProps,c=r.elementType===a?c:bt(a,c),ru(t,r,a,c,o);case 1:return a=r.type,c=r.pendingProps,c=r.elementType===a?c:bt(a,c),Tf(t,r,a,c,o);case 3:e:{if(kf(r),t===null)throw Error(n(387));a=r.pendingProps,h=r.memoizedState,c=h.element,jh(t,r),go(r,a,null,o);var p=r.memoizedState;if(a=p.element,h.isDehydrated)if(h={element:a,isDehydrated:!1,cache:p.cache,pendingSuspenseBoundaries:p.pendingSuspenseBoundaries,transitions:p.transitions},r.updateQueue.baseState=h,r.memoizedState=h,r.flags&256){c=$r(Error(n(423)),r),r=Rf(t,r,a,o,c);break e}else if(a!==c){c=$r(Error(n(424)),r),r=Rf(t,r,a,o,c);break e}else for(It=kn(r.stateNode.containerInfo.firstChild),Ct=r,ke=!0,Mt=null,o=Uh(r,null,a,o),r.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(zr(),a===c){r=on(t,r,o);break e}ot(t,r,a,o)}r=r.child}return r;case 5:return Hh(r),t===null&&Da(r),a=r.type,c=r.pendingProps,h=t!==null?t.memoizedProps:null,p=c.children,Ia(a,c)?p=null:h!==null&&Ia(a,h)&&(r.flags|=32),If(t,r),ot(t,r,p,o),r.child;case 6:return t===null&&Da(r),null;case 13:return Nf(t,r,o);case 4:return Wa(r,r.stateNode.containerInfo),a=r.pendingProps,t===null?r.child=jr(r,null,a,o):ot(t,r,a,o),r.child;case 11:return a=r.type,c=r.pendingProps,c=r.elementType===a?c:bt(a,c),wf(t,r,a,c,o);case 7:return ot(t,r,r.pendingProps,o),r.child;case 8:return ot(t,r,r.pendingProps.children,o),r.child;case 12:return ot(t,r,r.pendingProps.children,o),r.child;case 10:e:{if(a=r.type._context,c=r.pendingProps,h=r.memoizedProps,p=c.value,we(fo,a._currentValue),a._currentValue=p,h!==null)if(Lt(h.value,p)){if(h.children===c.children&&!ht.current){r=on(t,r,o);break e}}else for(h=r.child,h!==null&&(h.return=r);h!==null;){var _=h.dependencies;if(_!==null){p=h.child;for(var v=_.firstContext;v!==null;){if(v.context===a){if(h.tag===1){v=sn(-1,o&-o),v.tag=2;var k=h.updateQueue;if(k!==null){k=k.shared;var x=k.pending;x===null?v.next=v:(v.next=x.next,x.next=v),k.pending=v}}h.lanes|=o,v=h.alternate,v!==null&&(v.lanes|=o),Ua(h.return,o,r),_.lanes|=o;break}v=v.next}}else if(h.tag===10)p=h.type===r.type?null:h.child;else if(h.tag===18){if(p=h.return,p===null)throw Error(n(341));p.lanes|=o,_=p.alternate,_!==null&&(_.lanes|=o),Ua(p,o,r),p=h.sibling}else p=h.child;if(p!==null)p.return=h;else for(p=h;p!==null;){if(p===r){p=null;break}if(h=p.sibling,h!==null){h.return=p.return,p=h;break}p=p.return}h=p}ot(t,r,c.children,o),r=r.child}return r;case 9:return c=r.type,a=r.pendingProps.children,Vr(r,o),c=Pt(c),a=a(c),r.flags|=1,ot(t,r,a,o),r.child;case 14:return a=r.type,c=bt(a,r.pendingProps),c=bt(a.type,c),Ef(t,r,a,c,o);case 15:return Sf(t,r,r.type,r.pendingProps,o);case 17:return a=r.type,c=r.pendingProps,c=r.elementType===a?c:bt(a,c),To(t,r),r.tag=1,ft(a)?(t=!0,oo(r)):t=!1,Vr(r,o),ff(r,a,c),eu(r,a,c,o),iu(null,r,a,!0,t,o);case 19:return xf(t,r,o);case 22:return Cf(t,r,o)}throw Error(n(156,r.tag))};function ep(t,r){return Ad(t,r)}function Ty(t,r,o,a){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function At(t,r,o,a){return new Ty(t,r,o,a)}function Iu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ky(t){if(typeof t=="function")return Iu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===me)return 11;if(t===$t)return 14}return 2}function Fn(t,r){var o=t.alternate;return o===null?(o=At(t.tag,r,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=r,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,r=t.dependencies,o.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function bo(t,r,o,a,c,h){var p=2;if(a=t,typeof t=="function")Iu(t)&&(p=1);else if(typeof t=="string")p=5;else e:switch(t){case Le:return fr(o.children,c,h,r);case Je:p=8,c|=8;break;case ct:return t=At(12,o,r,c|2),t.elementType=ct,t.lanes=h,t;case Re:return t=At(13,o,r,c),t.elementType=Re,t.lanes=h,t;case Qe:return t=At(19,o,r,c),t.elementType=Qe,t.lanes=h,t;case xe:return Fo(o,c,h,r);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case st:p=10;break e;case J:p=9;break e;case me:p=11;break e;case $t:p=14;break e;case dt:p=16,a=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return r=At(p,o,r,c),r.elementType=t,r.type=a,r.lanes=h,r}function fr(t,r,o,a){return t=At(7,t,a,r),t.lanes=o,t}function Fo(t,r,o,a){return t=At(22,t,a,r),t.elementType=xe,t.lanes=o,t.stateNode={isHidden:!1},t}function Tu(t,r,o){return t=At(6,t,null,r),t.lanes=o,t}function ku(t,r,o){return r=At(4,t.children!==null?t.children:[],t.key,r),r.lanes=o,r.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},r}function Ry(t,r,o,a,c){this.tag=r,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Zl(0),this.expirationTimes=Zl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zl(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function Ru(t,r,o,a,c,h,p,_,v){return t=new Ry(t,r,o,_,v),r===1?(r=1,h===!0&&(r|=8)):r=0,h=At(3,null,null,r),t.current=h,h.stateNode=t,h.memoizedState={element:a,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},ja(h),t}function Ny(t,r,o){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:De,key:a==null?null:""+a,children:t,containerInfo:r,implementation:o}}function tp(t){if(!t)return Nn;t=t._reactInternals;e:{if(tr(t)!==t||t.tag!==1)throw Error(n(170));var r=t;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(ft(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(n(171))}if(t.tag===1){var o=t.type;if(ft(o))return Nh(t,o,r)}return r}function np(t,r,o,a,c,h,p,_,v){return t=Ru(o,a,!0,t,c,h,p,_,v),t.context=tp(null),o=t.current,a=lt(),c=Mn(o),h=sn(a,c),h.callback=r??null,On(o,h,c),t.current.lanes=c,Si(t,c,a),gt(t,a),t}function Uo(t,r,o,a){var c=r.current,h=lt(),p=Mn(c);return o=tp(o),r.context===null?r.context=o:r.pendingContext=o,r=sn(h,p),r.payload={element:t},a=a===void 0?null:a,a!==null&&(r.callback=a),t=On(c,r,p),t!==null&&(zt(t,c,p,h),mo(t,c,p)),p}function zo(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function rp(t,r){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<r?o:r}}function Nu(t,r){rp(t,r),(t=t.alternate)&&rp(t,r)}function Py(){return null}var ip=typeof reportError=="function"?reportError:function(t){console.error(t)};function Pu(t){this._internalRoot=t}jo.prototype.render=Pu.prototype.render=function(t){var r=this._internalRoot;if(r===null)throw Error(n(409));Uo(t,r,null,null)},jo.prototype.unmount=Pu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var r=t.containerInfo;cr(function(){Uo(null,t,null,null)}),r[Zt]=null}};function jo(t){this._internalRoot=t}jo.prototype.unstable_scheduleHydration=function(t){if(t){var r=jd();t={blockedOn:null,target:t,priority:r};for(var o=0;o<Cn.length&&r!==0&&r<Cn[o].priority;o++);Cn.splice(o,0,t),o===0&&Hd(t)}};function xu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Wo(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function sp(){}function xy(t,r,o,a,c){if(c){if(typeof a=="function"){var h=a;a=function(){var k=zo(p);h.call(k)}}var p=np(r,a,t,0,null,!1,!1,"",sp);return t._reactRootContainer=p,t[Zt]=p.current,bi(t.nodeType===8?t.parentNode:t),cr(),p}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var _=a;a=function(){var k=zo(v);_.call(k)}}var v=Ru(t,0,!1,null,null,!1,!1,"",sp);return t._reactRootContainer=v,t[Zt]=v.current,bi(t.nodeType===8?t.parentNode:t),cr(function(){Uo(r,v,o,a)}),v}function Vo(t,r,o,a,c){var h=o._reactRootContainer;if(h){var p=h;if(typeof c=="function"){var _=c;c=function(){var v=zo(p);_.call(v)}}Uo(r,p,t,c)}else p=xy(o,r,t,c,a);return zo(p)}Ud=function(t){switch(t.tag){case 3:var r=t.stateNode;if(r.current.memoizedState.isDehydrated){var o=Ei(r.pendingLanes);o!==0&&(ea(r,o|1),gt(r,Me()),(oe&6)===0&&(Kr=Me()+500,Pn()))}break;case 13:cr(function(){var a=rn(t,1);if(a!==null){var c=lt();zt(a,t,1,c)}}),Nu(t,1)}},ta=function(t){if(t.tag===13){var r=rn(t,134217728);if(r!==null){var o=lt();zt(r,t,134217728,o)}Nu(t,134217728)}},zd=function(t){if(t.tag===13){var r=Mn(t),o=rn(t,r);if(o!==null){var a=lt();zt(o,t,r,a)}Nu(t,r)}},jd=function(){return fe},Wd=function(t,r){var o=fe;try{return fe=t,r()}finally{fe=o}},Kl=function(t,r,o){switch(r){case"input":if(zl(t,o),r=o.name,o.type==="radio"&&r!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<o.length;r++){var a=o[r];if(a!==t&&a.form===t.form){var c=io(a);if(!c)throw Error(n(90));dd(a),zl(a,c)}}}break;case"textarea":gd(t,o);break;case"select":r=o.value,r!=null&&Ir(t,!!o.multiple,r,!1)}},Td=Eu,kd=cr;var Oy={usingClientEntryPoint:!1,Events:[zi,Lr,io,Cd,Id,Eu]},Zi={findFiberByHostInstance:nr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ay={bundleType:Zi.bundleType,version:Zi.version,rendererPackageName:Zi.rendererPackageName,rendererConfig:Zi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:se.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=xd(t),t===null?null:t.stateNode},findFiberByHostInstance:Zi.findFiberByHostInstance||Py,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ho=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ho.isDisabled&&Ho.supportsFiber)try{zs=Ho.inject(Ay),Bt=Ho}catch{}}return _t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Oy,_t.createPortal=function(t,r){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!xu(r))throw Error(n(200));return Ny(t,r,null,o)},_t.createRoot=function(t,r){if(!xu(t))throw Error(n(299));var o=!1,a="",c=ip;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(a=r.identifierPrefix),r.onRecoverableError!==void 0&&(c=r.onRecoverableError)),r=Ru(t,1,!1,null,null,o,!1,a,c),t[Zt]=r.current,bi(t.nodeType===8?t.parentNode:t),new Pu(r)},_t.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var r=t._reactInternals;if(r===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=xd(r),t=t===null?null:t.stateNode,t},_t.flushSync=function(t){return cr(t)},_t.hydrate=function(t,r,o){if(!Wo(r))throw Error(n(200));return Vo(null,t,r,!0,o)},_t.hydrateRoot=function(t,r,o){if(!xu(t))throw Error(n(405));var a=o!=null&&o.hydratedSources||null,c=!1,h="",p=ip;if(o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(h=o.identifierPrefix),o.onRecoverableError!==void 0&&(p=o.onRecoverableError)),r=np(r,null,t,1,o??null,c,!1,h,p),t[Zt]=r.current,bi(t),a)for(t=0;t<a.length;t++)o=a[t],c=o._getVersion,c=c(o._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[o,c]:r.mutableSourceEagerHydrationData.push(o,c);return new jo(r)},_t.render=function(t,r,o){if(!Wo(r))throw Error(n(200));return Vo(null,t,r,!1,o)},_t.unmountComponentAtNode=function(t){if(!Wo(t))throw Error(n(40));return t._reactRootContainer?(cr(function(){Vo(null,null,t,!1,function(){t._reactRootContainer=null,t[Zt]=null})}),!0):!1},_t.unstable_batchedUpdates=Eu,_t.unstable_renderSubtreeIntoContainer=function(t,r,o,a){if(!Wo(o))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return Vo(t,r,o,!1,a)},_t.version="18.3.1-next-f1338f8080-20240426",_t}var fp;function Wy(){if(fp)return Du.exports;fp=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(e){console.error(e)}}return i(),Du.exports=jy(),Du.exports}var pp;function Vy(){if(pp)return $o;pp=1;var i=Wy();return $o.createRoot=i.createRoot,$o.hydrateRoot=i.hydrateRoot,$o}var Hy=Vy();const $y=Tm(Hy);var mp={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const km={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const D=function(i,e){if(!i)throw ai(e)},ai=function(i){return new Error("Firebase Database ("+km.SDK_VERSION+") INTERNAL ASSERT FAILED: "+i)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rm=function(i){const e=[];let n=0;for(let s=0;s<i.length;s++){let l=i.charCodeAt(s);l<128?e[n++]=l:l<2048?(e[n++]=l>>6|192,e[n++]=l&63|128):(l&64512)===55296&&s+1<i.length&&(i.charCodeAt(s+1)&64512)===56320?(l=65536+((l&1023)<<10)+(i.charCodeAt(++s)&1023),e[n++]=l>>18|240,e[n++]=l>>12&63|128,e[n++]=l>>6&63|128,e[n++]=l&63|128):(e[n++]=l>>12|224,e[n++]=l>>6&63|128,e[n++]=l&63|128)}return e},By=function(i){const e=[];let n=0,s=0;for(;n<i.length;){const l=i[n++];if(l<128)e[s++]=String.fromCharCode(l);else if(l>191&&l<224){const u=i[n++];e[s++]=String.fromCharCode((l&31)<<6|u&63)}else if(l>239&&l<365){const u=i[n++],d=i[n++],f=i[n++],m=((l&7)<<18|(u&63)<<12|(d&63)<<6|f&63)-65536;e[s++]=String.fromCharCode(55296+(m>>10)),e[s++]=String.fromCharCode(56320+(m&1023))}else{const u=i[n++],d=i[n++];e[s++]=String.fromCharCode((l&15)<<12|(u&63)<<6|d&63)}}return e.join("")},wc={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(i,e){if(!Array.isArray(i))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let l=0;l<i.length;l+=3){const u=i[l],d=l+1<i.length,f=d?i[l+1]:0,m=l+2<i.length,g=m?i[l+2]:0,w=u>>2,y=(u&3)<<4|f>>4;let E=(f&15)<<2|g>>6,R=g&63;m||(R=64,d||(E=64)),s.push(n[w],n[y],n[E],n[R])}return s.join("")},encodeString(i,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(i):this.encodeByteArray(Rm(i),e)},decodeString(i,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(i):By(this.decodeStringToByteArray(i,e))},decodeStringToByteArray(i,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let l=0;l<i.length;){const u=n[i.charAt(l++)],f=l<i.length?n[i.charAt(l)]:0;++l;const g=l<i.length?n[i.charAt(l)]:64;++l;const y=l<i.length?n[i.charAt(l)]:64;if(++l,u==null||f==null||g==null||y==null)throw new Gy;const E=u<<2|f>>4;if(s.push(E),g!==64){const R=f<<4&240|g>>2;if(s.push(R),y!==64){const L=g<<6&192|y;s.push(L)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let i=0;i<this.ENCODED_VALS.length;i++)this.byteToCharMap_[i]=this.ENCODED_VALS.charAt(i),this.charToByteMap_[this.byteToCharMap_[i]]=i,this.byteToCharMapWebSafe_[i]=this.ENCODED_VALS_WEBSAFE.charAt(i),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[i]]=i,i>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(i)]=i,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(i)]=i)}}};class Gy extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Nm=function(i){const e=Rm(i);return wc.encodeByteArray(e,!0)},Zo=function(i){return Nm(i).replace(/\./g,"")},el=function(i){try{return wc.decodeString(i,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ky(i){return Pm(void 0,i)}function Pm(i,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const n=e;return new Date(n.getTime());case Object:i===void 0&&(i={});break;case Array:i=[];break;default:return e}for(const n in e)!e.hasOwnProperty(n)||!qy(n)||(i[n]=Pm(i[n],e[n]));return i}function qy(i){return i!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qy(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yy=()=>Qy().__FIREBASE_DEFAULTS__,Xy=()=>{if(typeof process>"u"||typeof mp>"u")return;const i=mp.__FIREBASE_DEFAULTS__;if(i)return JSON.parse(i)},Jy=()=>{if(typeof document>"u")return;let i;try{i=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=i&&el(i[1]);return e&&JSON.parse(e)},Ec=()=>{try{return Yy()||Xy()||Jy()}catch(i){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${i}`);return}},xm=i=>{var e,n;return(n=(e=Ec())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[i]},Zy=i=>{const e=xm(i);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},Om=()=>{var i;return(i=Ec())===null||i===void 0?void 0:i.config},Am=i=>{var e;return(e=Ec())===null||e===void 0?void 0:e[`_${i}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sl{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function e0(i,e){if(i.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",l=i.iat||0,u=i.sub||i.user_id;if(!u)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const d=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:l,exp:l+3600,auth_time:l,sub:u,user_id:u,firebase:{sign_in_provider:"custom",identities:{}}},i);return[Zo(JSON.stringify(n)),Zo(JSON.stringify(d)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ut(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Sc(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ut())}function t0(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function n0(){const i=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof i=="object"&&i.id!==void 0}function Dm(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function r0(){const i=ut();return i.indexOf("MSIE ")>=0||i.indexOf("Trident/")>=0}function i0(){return km.NODE_ADMIN===!0}function s0(){try{return typeof indexedDB=="object"}catch{return!1}}function o0(){return new Promise((i,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",l=self.indexedDB.open(s);l.onsuccess=()=>{l.result.close(),n||self.indexedDB.deleteDatabase(s),i(!0)},l.onupgradeneeded=()=>{n=!1},l.onerror=()=>{var u;e(((u=l.error)===null||u===void 0?void 0:u.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const l0="FirebaseError";class er extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=l0,Object.setPrototypeOf(this,er.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Cs.prototype.create)}}class Cs{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},l=`${this.service}/${e}`,u=this.errors[e],d=u?a0(u,s):"Error",f=`${this.serviceName}: ${d} (${l}).`;return new er(l,f,s)}}function a0(i,e){return i.replace(u0,(n,s)=>{const l=e[s];return l!=null?String(l):`<${s}?>`})}const u0=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ds(i){return JSON.parse(i)}function We(i){return JSON.stringify(i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lm=function(i){let e={},n={},s={},l="";try{const u=i.split(".");e=ds(el(u[0])||""),n=ds(el(u[1])||""),l=u[2],s=n.d||{},delete n.d}catch{}return{header:e,claims:n,data:s,signature:l}},c0=function(i){const e=Lm(i),n=e.claims;return!!n&&typeof n=="object"&&n.hasOwnProperty("iat")},d0=function(i){const e=Lm(i).claims;return typeof e=="object"&&e.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vn(i,e){return Object.prototype.hasOwnProperty.call(i,e)}function ri(i,e){if(Object.prototype.hasOwnProperty.call(i,e))return i[e]}function Ju(i){for(const e in i)if(Object.prototype.hasOwnProperty.call(i,e))return!1;return!0}function tl(i,e,n){const s={};for(const l in i)Object.prototype.hasOwnProperty.call(i,l)&&(s[l]=e.call(n,i[l],l,i));return s}function nl(i,e){if(i===e)return!0;const n=Object.keys(i),s=Object.keys(e);for(const l of n){if(!s.includes(l))return!1;const u=i[l],d=e[l];if(gp(u)&&gp(d)){if(!nl(u,d))return!1}else if(u!==d)return!1}for(const l of s)if(!n.includes(l))return!1;return!0}function gp(i){return i!==null&&typeof i=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ui(i){const e=[];for(const[n,s]of Object.entries(i))Array.isArray(s)?s.forEach(l=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(l))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class h0{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,n){n||(n=0);const s=this.W_;if(typeof e=="string")for(let y=0;y<16;y++)s[y]=e.charCodeAt(n)<<24|e.charCodeAt(n+1)<<16|e.charCodeAt(n+2)<<8|e.charCodeAt(n+3),n+=4;else for(let y=0;y<16;y++)s[y]=e[n]<<24|e[n+1]<<16|e[n+2]<<8|e[n+3],n+=4;for(let y=16;y<80;y++){const E=s[y-3]^s[y-8]^s[y-14]^s[y-16];s[y]=(E<<1|E>>>31)&4294967295}let l=this.chain_[0],u=this.chain_[1],d=this.chain_[2],f=this.chain_[3],m=this.chain_[4],g,w;for(let y=0;y<80;y++){y<40?y<20?(g=f^u&(d^f),w=1518500249):(g=u^d^f,w=1859775393):y<60?(g=u&d|f&(u|d),w=2400959708):(g=u^d^f,w=3395469782);const E=(l<<5|l>>>27)+g+m+w+s[y]&4294967295;m=f,f=d,d=(u<<30|u>>>2)&4294967295,u=l,l=E}this.chain_[0]=this.chain_[0]+l&4294967295,this.chain_[1]=this.chain_[1]+u&4294967295,this.chain_[2]=this.chain_[2]+d&4294967295,this.chain_[3]=this.chain_[3]+f&4294967295,this.chain_[4]=this.chain_[4]+m&4294967295}update(e,n){if(e==null)return;n===void 0&&(n=e.length);const s=n-this.blockSize;let l=0;const u=this.buf_;let d=this.inbuf_;for(;l<n;){if(d===0)for(;l<=s;)this.compress_(e,l),l+=this.blockSize;if(typeof e=="string"){for(;l<n;)if(u[d]=e.charCodeAt(l),++d,++l,d===this.blockSize){this.compress_(u),d=0;break}}else for(;l<n;)if(u[d]=e[l],++d,++l,d===this.blockSize){this.compress_(u),d=0;break}}this.inbuf_=d,this.total_+=n}digest(){const e=[];let n=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let l=this.blockSize-1;l>=56;l--)this.buf_[l]=n&255,n/=256;this.compress_(this.buf_);let s=0;for(let l=0;l<5;l++)for(let u=24;u>=0;u-=8)e[s]=this.chain_[l]>>u&255,++s;return e}}function f0(i,e){const n=new p0(i,e);return n.subscribe.bind(n)}class p0{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let l;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");m0(e,["next","error","complete"])?l=e:l={next:e,error:n,complete:s},l.next===void 0&&(l.next=bu),l.error===void 0&&(l.error=bu),l.complete===void 0&&(l.complete=bu);const u=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?l.error(this.finalError):l.complete()}catch{}}),this.observers.push(l),u}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function m0(i,e){if(typeof i!="object"||i===null)return!1;for(const n of e)if(n in i&&typeof i[n]=="function")return!0;return!1}function bu(){}function Cc(i,e){return`${i} failed: ${e} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const g0=function(i){const e=[];let n=0;for(let s=0;s<i.length;s++){let l=i.charCodeAt(s);if(l>=55296&&l<=56319){const u=l-55296;s++,D(s<i.length,"Surrogate pair missing trail surrogate.");const d=i.charCodeAt(s)-56320;l=65536+(u<<10)+d}l<128?e[n++]=l:l<2048?(e[n++]=l>>6|192,e[n++]=l&63|128):l<65536?(e[n++]=l>>12|224,e[n++]=l>>6&63|128,e[n++]=l&63|128):(e[n++]=l>>18|240,e[n++]=l>>12&63|128,e[n++]=l>>6&63|128,e[n++]=l&63|128)}return e},Cl=function(i){let e=0;for(let n=0;n<i.length;n++){const s=i.charCodeAt(n);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,n++):e+=3}return e};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kt(i){return i&&i._delegate?i._delegate:i}class vr{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pr="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _0{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new Sl;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const l=this.getOrInitializeService({instanceIdentifier:n});l&&s.resolve(l)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const s=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),l=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(u){if(l)return null;throw u}else{if(l)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(y0(e))try{this.getOrInitializeService({instanceIdentifier:pr})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(n);try{const u=this.getOrInitializeService({instanceIdentifier:l});s.resolve(u)}catch{}}}}clearInstance(e=pr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=pr){return this.instances.has(e)}getOptions(e=pr){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const l=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[u,d]of this.instancesDeferred.entries()){const f=this.normalizeInstanceIdentifier(u);s===f&&d.resolve(l)}return l}onInit(e,n){var s;const l=this.normalizeInstanceIdentifier(n),u=(s=this.onInitCallbacks.get(l))!==null&&s!==void 0?s:new Set;u.add(e),this.onInitCallbacks.set(l,u);const d=this.instances.get(l);return d&&e(d,l),()=>{u.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const l of s)try{l(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:v0(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=pr){return this.component?this.component.multipleInstances?e:pr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function v0(i){return i===pr?void 0:i}function y0(i){return i.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class w0{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new _0(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ge;(function(i){i[i.DEBUG=0]="DEBUG",i[i.VERBOSE=1]="VERBOSE",i[i.INFO=2]="INFO",i[i.WARN=3]="WARN",i[i.ERROR=4]="ERROR",i[i.SILENT=5]="SILENT"})(ge||(ge={}));const E0={debug:ge.DEBUG,verbose:ge.VERBOSE,info:ge.INFO,warn:ge.WARN,error:ge.ERROR,silent:ge.SILENT},S0=ge.INFO,C0={[ge.DEBUG]:"log",[ge.VERBOSE]:"log",[ge.INFO]:"info",[ge.WARN]:"warn",[ge.ERROR]:"error"},I0=(i,e,...n)=>{if(e<i.logLevel)return;const s=new Date().toISOString(),l=C0[e];if(l)console[l](`[${s}]  ${i.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Ic{constructor(e){this.name=e,this._logLevel=S0,this._logHandler=I0,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ge))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?E0[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ge.DEBUG,...e),this._logHandler(this,ge.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ge.VERBOSE,...e),this._logHandler(this,ge.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ge.INFO,...e),this._logHandler(this,ge.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ge.WARN,...e),this._logHandler(this,ge.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ge.ERROR,...e),this._logHandler(this,ge.ERROR,...e)}}const T0=(i,e)=>e.some(n=>i instanceof n);let _p,vp;function k0(){return _p||(_p=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function R0(){return vp||(vp=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Mm=new WeakMap,Zu=new WeakMap,bm=new WeakMap,Fu=new WeakMap,Tc=new WeakMap;function N0(i){const e=new Promise((n,s)=>{const l=()=>{i.removeEventListener("success",u),i.removeEventListener("error",d)},u=()=>{n($n(i.result)),l()},d=()=>{s(i.error),l()};i.addEventListener("success",u),i.addEventListener("error",d)});return e.then(n=>{n instanceof IDBCursor&&Mm.set(n,i)}).catch(()=>{}),Tc.set(e,i),e}function P0(i){if(Zu.has(i))return;const e=new Promise((n,s)=>{const l=()=>{i.removeEventListener("complete",u),i.removeEventListener("error",d),i.removeEventListener("abort",d)},u=()=>{n(),l()},d=()=>{s(i.error||new DOMException("AbortError","AbortError")),l()};i.addEventListener("complete",u),i.addEventListener("error",d),i.addEventListener("abort",d)});Zu.set(i,e)}let ec={get(i,e,n){if(i instanceof IDBTransaction){if(e==="done")return Zu.get(i);if(e==="objectStoreNames")return i.objectStoreNames||bm.get(i);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return $n(i[e])},set(i,e,n){return i[e]=n,!0},has(i,e){return i instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in i}};function x0(i){ec=i(ec)}function O0(i){return i===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=i.call(Uu(this),e,...n);return bm.set(s,e.sort?e.sort():[e]),$n(s)}:R0().includes(i)?function(...e){return i.apply(Uu(this),e),$n(Mm.get(this))}:function(...e){return $n(i.apply(Uu(this),e))}}function A0(i){return typeof i=="function"?O0(i):(i instanceof IDBTransaction&&P0(i),T0(i,k0())?new Proxy(i,ec):i)}function $n(i){if(i instanceof IDBRequest)return N0(i);if(Fu.has(i))return Fu.get(i);const e=A0(i);return e!==i&&(Fu.set(i,e),Tc.set(e,i)),e}const Uu=i=>Tc.get(i);function D0(i,e,{blocked:n,upgrade:s,blocking:l,terminated:u}={}){const d=indexedDB.open(i,e),f=$n(d);return s&&d.addEventListener("upgradeneeded",m=>{s($n(d.result),m.oldVersion,m.newVersion,$n(d.transaction),m)}),n&&d.addEventListener("blocked",m=>n(m.oldVersion,m.newVersion,m)),f.then(m=>{u&&m.addEventListener("close",()=>u()),l&&m.addEventListener("versionchange",g=>l(g.oldVersion,g.newVersion,g))}).catch(()=>{}),f}const L0=["get","getKey","getAll","getAllKeys","count"],M0=["put","add","delete","clear"],zu=new Map;function yp(i,e){if(!(i instanceof IDBDatabase&&!(e in i)&&typeof e=="string"))return;if(zu.get(e))return zu.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,l=M0.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(l||L0.includes(n)))return;const u=async function(d,...f){const m=this.transaction(d,l?"readwrite":"readonly");let g=m.store;return s&&(g=g.index(f.shift())),(await Promise.all([g[n](...f),l&&m.done]))[0]};return zu.set(e,u),u}x0(i=>({...i,get:(e,n,s)=>yp(e,n)||i.get(e,n,s),has:(e,n)=>!!yp(e,n)||i.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class b0{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(F0(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function F0(i){const e=i.getComponent();return(e==null?void 0:e.type)==="VERSION"}const tc="@firebase/app",wp="0.10.13";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pn=new Ic("@firebase/app"),U0="@firebase/app-compat",z0="@firebase/analytics-compat",j0="@firebase/analytics",W0="@firebase/app-check-compat",V0="@firebase/app-check",H0="@firebase/auth",$0="@firebase/auth-compat",B0="@firebase/database",G0="@firebase/data-connect",K0="@firebase/database-compat",q0="@firebase/functions",Q0="@firebase/functions-compat",Y0="@firebase/installations",X0="@firebase/installations-compat",J0="@firebase/messaging",Z0="@firebase/messaging-compat",ew="@firebase/performance",tw="@firebase/performance-compat",nw="@firebase/remote-config",rw="@firebase/remote-config-compat",iw="@firebase/storage",sw="@firebase/storage-compat",ow="@firebase/firestore",lw="@firebase/vertexai-preview",aw="@firebase/firestore-compat",uw="firebase",cw="10.14.1";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nc="[DEFAULT]",dw={[tc]:"fire-core",[U0]:"fire-core-compat",[j0]:"fire-analytics",[z0]:"fire-analytics-compat",[V0]:"fire-app-check",[W0]:"fire-app-check-compat",[H0]:"fire-auth",[$0]:"fire-auth-compat",[B0]:"fire-rtdb",[G0]:"fire-data-connect",[K0]:"fire-rtdb-compat",[q0]:"fire-fn",[Q0]:"fire-fn-compat",[Y0]:"fire-iid",[X0]:"fire-iid-compat",[J0]:"fire-fcm",[Z0]:"fire-fcm-compat",[ew]:"fire-perf",[tw]:"fire-perf-compat",[nw]:"fire-rc",[rw]:"fire-rc-compat",[iw]:"fire-gcs",[sw]:"fire-gcs-compat",[ow]:"fire-fst",[aw]:"fire-fst-compat",[lw]:"fire-vertex","fire-js":"fire-js",[uw]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rl=new Map,hw=new Map,rc=new Map;function Ep(i,e){try{i.container.addComponent(e)}catch(n){pn.debug(`Component ${e.name} failed to register with FirebaseApp ${i.name}`,n)}}function ii(i){const e=i.name;if(rc.has(e))return pn.debug(`There were multiple attempts to register component ${e}.`),!1;rc.set(e,i);for(const n of rl.values())Ep(n,i);for(const n of hw.values())Ep(n,i);return!0}function kc(i,e){const n=i.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),i.container.getProvider(e)}function an(i){return i.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fw={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Bn=new Cs("app","Firebase",fw);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pw{constructor(e,n,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new vr("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Bn.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ci=cw;function Fm(i,e={}){let n=i;typeof e!="object"&&(e={name:e});const s=Object.assign({name:nc,automaticDataCollectionEnabled:!1},e),l=s.name;if(typeof l!="string"||!l)throw Bn.create("bad-app-name",{appName:String(l)});if(n||(n=Om()),!n)throw Bn.create("no-options");const u=rl.get(l);if(u){if(nl(n,u.options)&&nl(s,u.config))return u;throw Bn.create("duplicate-app",{appName:l})}const d=new w0(l);for(const m of rc.values())d.addComponent(m);const f=new pw(n,s,d);return rl.set(l,f),f}function Um(i=nc){const e=rl.get(i);if(!e&&i===nc&&Om())return Fm();if(!e)throw Bn.create("no-app",{appName:i});return e}function Gn(i,e,n){var s;let l=(s=dw[i])!==null&&s!==void 0?s:i;n&&(l+=`-${n}`);const u=l.match(/\s|\//),d=e.match(/\s|\//);if(u||d){const f=[`Unable to register library "${l}" with version "${e}":`];u&&f.push(`library name "${l}" contains illegal characters (whitespace or "/")`),u&&d&&f.push("and"),d&&f.push(`version name "${e}" contains illegal characters (whitespace or "/")`),pn.warn(f.join(" "));return}ii(new vr(`${l}-version`,()=>({library:l,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mw="firebase-heartbeat-database",gw=1,hs="firebase-heartbeat-store";let ju=null;function zm(){return ju||(ju=D0(mw,gw,{upgrade:(i,e)=>{switch(e){case 0:try{i.createObjectStore(hs)}catch(n){console.warn(n)}}}}).catch(i=>{throw Bn.create("idb-open",{originalErrorMessage:i.message})})),ju}async function _w(i){try{const n=(await zm()).transaction(hs),s=await n.objectStore(hs).get(jm(i));return await n.done,s}catch(e){if(e instanceof er)pn.warn(e.message);else{const n=Bn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});pn.warn(n.message)}}}async function Sp(i,e){try{const s=(await zm()).transaction(hs,"readwrite");await s.objectStore(hs).put(e,jm(i)),await s.done}catch(n){if(n instanceof er)pn.warn(n.message);else{const s=Bn.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});pn.warn(s.message)}}}function jm(i){return`${i.name}!${i.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vw=1024,yw=720*60*60*1e3;class ww{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new Sw(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const l=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),u=Cp();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===u||this._heartbeatsCache.heartbeats.some(d=>d.date===u)?void 0:(this._heartbeatsCache.heartbeats.push({date:u,agent:l}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(d=>{const f=new Date(d.date).valueOf();return Date.now()-f<=yw}),this._storage.overwrite(this._heartbeatsCache))}catch(s){pn.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Cp(),{heartbeatsToSend:s,unsentEntries:l}=Ew(this._heartbeatsCache.heartbeats),u=Zo(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,l.length>0?(this._heartbeatsCache.heartbeats=l,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),u}catch(n){return pn.warn(n),""}}}function Cp(){return new Date().toISOString().substring(0,10)}function Ew(i,e=vw){const n=[];let s=i.slice();for(const l of i){const u=n.find(d=>d.agent===l.agent);if(u){if(u.dates.push(l.date),Ip(n)>e){u.dates.pop();break}}else if(n.push({agent:l.agent,dates:[l.date]}),Ip(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class Sw{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return s0()?o0().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await _w(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const l=await this.read();return Sp(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:l.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const l=await this.read();return Sp(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:l.lastSentHeartbeatDate,heartbeats:[...l.heartbeats,...e.heartbeats]})}else return}}function Ip(i){return Zo(JSON.stringify({version:2,heartbeats:i})).length}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cw(i){ii(new vr("platform-logger",e=>new b0(e),"PRIVATE")),ii(new vr("heartbeat",e=>new ww(e),"PRIVATE")),Gn(tc,wp,i),Gn(tc,wp,"esm2017"),Gn("fire-js","")}Cw("");var Iw="firebase",Tw="10.14.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Gn(Iw,Tw,"app");var Tp={};const kp="@firebase/database",Rp="1.0.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Wm="";function kw(i){Wm=i}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rw{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,n){n==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),We(n))}get(e){const n=this.domStorage_.getItem(this.prefixedName_(e));return n==null?null:ds(n)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nw{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,n){n==null?delete this.cache_[e]:this.cache_[e]=n}get(e){return vn(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vm=function(i){try{if(typeof window<"u"&&typeof window[i]<"u"){const e=window[i];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new Rw(e)}}catch{}return new Nw},gr=Vm("localStorage"),Pw=Vm("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jr=new Ic("@firebase/database"),xw=(function(){let i=1;return function(){return i++}})(),Hm=function(i){const e=g0(i),n=new h0;n.update(e);const s=n.digest();return wc.encodeByteArray(s)},Is=function(...i){let e="";for(let n=0;n<i.length;n++){const s=i[n];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=Is.apply(null,s):typeof s=="object"?e+=We(s):e+=s,e+=" "}return e};let ss=null,Np=!0;const Ow=function(i,e){D(!0,"Can't turn on custom loggers persistently."),Jr.logLevel=ge.VERBOSE,ss=Jr.log.bind(Jr)},it=function(...i){if(Np===!0&&(Np=!1,ss===null&&Pw.get("logging_enabled")===!0&&Ow()),ss){const e=Is.apply(null,i);ss(e)}},Ts=function(i){return function(...e){it(i,...e)}},ic=function(...i){const e="FIREBASE INTERNAL ERROR: "+Is(...i);Jr.error(e)},mn=function(...i){const e=`FIREBASE FATAL ERROR: ${Is(...i)}`;throw Jr.error(e),new Error(e)},yt=function(...i){const e="FIREBASE WARNING: "+Is(...i);Jr.warn(e)},Aw=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&yt("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},$m=function(i){return typeof i=="number"&&(i!==i||i===Number.POSITIVE_INFINITY||i===Number.NEGATIVE_INFINITY)},Dw=function(i){if(document.readyState==="complete")i();else{let e=!1;const n=function(){if(!document.body){setTimeout(n,Math.floor(10));return}e||(e=!0,i())};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&n()}),window.attachEvent("onload",n))}},si="[MIN_NAME]",yr="[MAX_NAME]",di=function(i,e){if(i===e)return 0;if(i===si||e===yr)return-1;if(e===si||i===yr)return 1;{const n=Pp(i),s=Pp(e);return n!==null?s!==null?n-s===0?i.length-e.length:n-s:-1:s!==null?1:i<e?-1:1}},Lw=function(i,e){return i===e?0:i<e?-1:1},ts=function(i,e){if(e&&i in e)return e[i];throw new Error("Missing required key ("+i+") in object: "+We(e))},Rc=function(i){if(typeof i!="object"||i===null)return We(i);const e=[];for(const s in i)e.push(s);e.sort();let n="{";for(let s=0;s<e.length;s++)s!==0&&(n+=","),n+=We(e[s]),n+=":",n+=Rc(i[e[s]]);return n+="}",n},Bm=function(i,e){const n=i.length;if(n<=e)return[i];const s=[];for(let l=0;l<n;l+=e)l+e>n?s.push(i.substring(l,n)):s.push(i.substring(l,l+e));return s};function wt(i,e){for(const n in i)i.hasOwnProperty(n)&&e(n,i[n])}const Gm=function(i){D(!$m(i),"Invalid JSON number");const e=11,n=52,s=(1<<e-1)-1;let l,u,d,f,m;i===0?(u=0,d=0,l=1/i===-1/0?1:0):(l=i<0,i=Math.abs(i),i>=Math.pow(2,1-s)?(f=Math.min(Math.floor(Math.log(i)/Math.LN2),s),u=f+s,d=Math.round(i*Math.pow(2,n-f)-Math.pow(2,n))):(u=0,d=Math.round(i/Math.pow(2,1-s-n))));const g=[];for(m=n;m;m-=1)g.push(d%2?1:0),d=Math.floor(d/2);for(m=e;m;m-=1)g.push(u%2?1:0),u=Math.floor(u/2);g.push(l?1:0),g.reverse();const w=g.join("");let y="";for(m=0;m<64;m+=8){let E=parseInt(w.substr(m,8),2).toString(16);E.length===1&&(E="0"+E),y=y+E}return y.toLowerCase()},Mw=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},bw=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"};function Fw(i,e){let n="Unknown Error";i==="too_big"?n="The data requested exceeds the maximum size that can be accessed with a single request.":i==="permission_denied"?n="Client doesn't have permission to access the desired data.":i==="unavailable"&&(n="The service is unavailable");const s=new Error(i+" at "+e._path.toString()+": "+n);return s.code=i.toUpperCase(),s}const Uw=new RegExp("^-?(0*)\\d{1,10}$"),zw=-2147483648,jw=2147483647,Pp=function(i){if(Uw.test(i)){const e=Number(i);if(e>=zw&&e<=jw)return e}return null},hi=function(i){try{i()}catch(e){setTimeout(()=>{const n=e.stack||"";throw yt("Exception was thrown by user callback.",n),e},Math.floor(0))}},Ww=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},os=function(i,e){const n=setTimeout(i,e);return typeof n=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n=="object"&&n.unref&&n.unref(),n};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vw{constructor(e,n){this.appName_=e,this.appCheckProvider=n,this.appCheck=n==null?void 0:n.getImmediate({optional:!0}),this.appCheck||n==null||n.get().then(s=>this.appCheck=s)}getToken(e){return this.appCheck?this.appCheck.getToken(e):new Promise((n,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){var n;(n=this.appCheckProvider)===null||n===void 0||n.get().then(s=>s.addTokenListener(e))}notifyForInvalidToken(){yt(`Provided AppCheck credentials for the app named "${this.appName_}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hw{constructor(e,n,s){this.appName_=e,this.firebaseOptions_=n,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(l=>this.auth_=l)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(n=>n&&n.code==="auth/token-not-initialized"?(it("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(n)):new Promise((n,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(n=>n.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(n=>n.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',yt(e)}}class qo{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}qo.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nc="5",Km="v",qm="s",Qm="r",Ym="f",Xm=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,Jm="ls",Zm="p",sc="ac",eg="websocket",tg="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ng{constructor(e,n,s,l,u=!1,d="",f=!1,m=!1){this.secure=n,this.namespace=s,this.webSocketOnly=l,this.nodeAdmin=u,this.persistenceKey=d,this.includeNamespaceInQueryParams=f,this.isUsingEmulator=m,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=gr.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&gr.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",n=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${n}`}}function $w(i){return i.host!==i.internalHost||i.isCustomHost()||i.includeNamespaceInQueryParams}function rg(i,e,n){D(typeof e=="string","typeof type must == string"),D(typeof n=="object","typeof params must == object");let s;if(e===eg)s=(i.secure?"wss://":"ws://")+i.internalHost+"/.ws?";else if(e===tg)s=(i.secure?"https://":"http://")+i.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);$w(i)&&(n.ns=i.namespace);const l=[];return wt(n,(u,d)=>{l.push(u+"="+d)}),s+l.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bw{constructor(){this.counters_={}}incrementCounter(e,n=1){vn(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=n}get(){return Ky(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wu={},Vu={};function Pc(i){const e=i.toString();return Wu[e]||(Wu[e]=new Bw),Wu[e]}function Gw(i,e){const n=i.toString();return Vu[n]||(Vu[n]=e()),Vu[n]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kw{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,n){this.closeAfterResponse=e,this.onClose=n,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,n){for(this.pendingResponses[e]=n;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let l=0;l<s.length;++l)s[l]&&hi(()=>{this.onMessage_(s[l])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xp="start",qw="close",Qw="pLPCommand",Yw="pRTLPCB",ig="id",sg="pw",og="ser",Xw="cb",Jw="seg",Zw="ts",eE="d",tE="dframe",lg=1870,ag=30,nE=lg-ag,rE=25e3,iE=3e4;class Yr{constructor(e,n,s,l,u,d,f){this.connId=e,this.repoInfo=n,this.applicationId=s,this.appCheckToken=l,this.authToken=u,this.transportSessionId=d,this.lastSessionId=f,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=Ts(e),this.stats_=Pc(n),this.urlFn=m=>(this.appCheckToken&&(m[sc]=this.appCheckToken),rg(n,tg,m))}open(e,n){this.curSegmentNum=0,this.onDisconnect_=n,this.myPacketOrderer=new Kw(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(iE)),Dw(()=>{if(this.isClosed_)return;this.scriptTagHolder=new xc((...u)=>{const[d,f,m,g,w]=u;if(this.incrementIncomingBytes_(u),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,d===xp)this.id=f,this.password=m;else if(d===qw)f?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(f,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+d)},(...u)=>{const[d,f]=u;this.incrementIncomingBytes_(u),this.myPacketOrderer.handleResponse(d,f)},()=>{this.onClosed_()},this.urlFn);const s={};s[xp]="t",s[og]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[Xw]=this.scriptTagHolder.uniqueCallbackIdentifier),s[Km]=Nc,this.transportSessionId&&(s[qm]=this.transportSessionId),this.lastSessionId&&(s[Jm]=this.lastSessionId),this.applicationId&&(s[Zm]=this.applicationId),this.appCheckToken&&(s[sc]=this.appCheckToken),typeof location<"u"&&location.hostname&&Xm.test(location.hostname)&&(s[Qm]=Ym);const l=this.urlFn(s);this.log_("Connecting via long-poll to "+l),this.scriptTagHolder.addTag(l,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){Yr.forceAllow_=!0}static forceDisallow(){Yr.forceDisallow_=!0}static isAvailable(){return Yr.forceAllow_?!0:!Yr.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!Mw()&&!bw()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const n=We(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=Nm(n),l=Bm(s,nE);for(let u=0;u<l.length;u++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,l.length,l[u]),this.curSegmentNum++}addDisconnectPingFrame(e,n){this.myDisconnFrame=document.createElement("iframe");const s={};s[tE]="t",s[ig]=e,s[sg]=n,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const n=We(e).length;this.bytesReceived+=n,this.stats_.incrementCounter("bytes_received",n)}}class xc{constructor(e,n,s,l){this.onDisconnect=s,this.urlFn=l,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=xw(),window[Qw+this.uniqueCallbackIdentifier]=e,window[Yw+this.uniqueCallbackIdentifier]=n,this.myIFrame=xc.createIFrame_();let u="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(u='<script>document.domain="'+document.domain+'";<\/script>');const d="<html><body>"+u+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(d),this.myIFrame.doc.close()}catch(f){it("frame writing exception"),f.stack&&it(f.stack),it(f)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||it("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,n){for(this.myID=e,this.myPW=n,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[ig]=this.myID,e[sg]=this.myPW,e[og]=this.currentSerial;let n=this.urlFn(e),s="",l=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+ag+s.length<=lg;){const d=this.pendingSegs.shift();s=s+"&"+Jw+l+"="+d.seg+"&"+Zw+l+"="+d.ts+"&"+eE+l+"="+d.d,l++}return n=n+s,this.addLongPollTag_(n,this.currentSerial),!0}else return!1}enqueueSegment(e,n,s){this.pendingSegs.push({seg:e,ts:n,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,n){this.outstandingRequests.add(n);const s=()=>{this.outstandingRequests.delete(n),this.newRequest_()},l=setTimeout(s,Math.floor(rE)),u=()=>{clearTimeout(l),s()};this.addTag(e,u)}addTag(e,n){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const l=s.readyState;(!l||l==="loaded"||l==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),n())},s.onerror=()=>{it("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sE=16384,oE=45e3;let il=null;typeof MozWebSocket<"u"?il=MozWebSocket:typeof WebSocket<"u"&&(il=WebSocket);class jt{constructor(e,n,s,l,u,d,f){this.connId=e,this.applicationId=s,this.appCheckToken=l,this.authToken=u,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=Ts(this.connId),this.stats_=Pc(n),this.connURL=jt.connectionURL_(n,d,f,l,s),this.nodeAdmin=n.nodeAdmin}static connectionURL_(e,n,s,l,u){const d={};return d[Km]=Nc,typeof location<"u"&&location.hostname&&Xm.test(location.hostname)&&(d[Qm]=Ym),n&&(d[qm]=n),s&&(d[Jm]=s),l&&(d[sc]=l),u&&(d[Zm]=u),rg(e,eg,d)}open(e,n){this.onDisconnect=n,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,gr.set("previous_websocket_failure",!0);try{let s;i0(),this.mySock=new il(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const l=s.message||s.data;l&&this.log_(l),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const l=s.message||s.data;l&&this.log_(l),this.onClosed_()}}start(){}static forceDisallow(){jt.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const n=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(n);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&il!==null&&!jt.forceDisallow_}static previouslyFailed(){return gr.isInMemoryStorage||gr.get("previous_websocket_failure")===!0}markConnectionHealthy(){gr.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const n=this.frames.join("");this.frames=null;const s=ds(n);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(D(this.frames===null,"We already have a frame buffer"),e.length<=6){const n=Number(e);if(!isNaN(n))return this.handleNewFrameCount_(n),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const n=e.data;if(this.bytesReceived+=n.length,this.stats_.incrementCounter("bytes_received",n.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(n);else{const s=this.extractFrameCount_(n);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const n=We(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=Bm(n,sE);s.length>1&&this.sendString_(String(s.length));for(let l=0;l<s.length;l++)this.sendString_(s[l])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(oE))}sendString_(e){try{this.mySock.send(e)}catch(n){this.log_("Exception thrown from WebSocket.send():",n.message||n.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}jt.responsesRequiredToBeHealthy=2;jt.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fs{constructor(e){this.initTransports_(e)}static get ALL_TRANSPORTS(){return[Yr,jt]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}initTransports_(e){const n=jt&&jt.isAvailable();let s=n&&!jt.previouslyFailed();if(e.webSocketOnly&&(n||yt("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[jt];else{const l=this.transports_=[];for(const u of fs.ALL_TRANSPORTS)u&&u.isAvailable()&&l.push(u);fs.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}fs.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lE=6e4,aE=5e3,uE=10*1024,cE=100*1024,Hu="t",Op="d",dE="s",Ap="r",hE="e",Dp="o",Lp="a",Mp="n",bp="p",fE="h";class pE{constructor(e,n,s,l,u,d,f,m,g,w){this.id=e,this.repoInfo_=n,this.applicationId_=s,this.appCheckToken_=l,this.authToken_=u,this.onMessage_=d,this.onReady_=f,this.onDisconnect_=m,this.onKill_=g,this.lastSessionId=w,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=Ts("c:"+this.id+":"),this.transportManager_=new fs(n),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(n,s)},Math.floor(0));const l=e.healthyTimeout||0;l>0&&(this.healthyTimeout_=os(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>cE?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>uE?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(l)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return n=>{e===this.conn_?this.onConnectionLost_(n):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return n=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(n):e===this.secondaryConn_?this.onSecondaryMessageReceived_(n):this.log_("message on old connection"))}}sendRequest(e){const n={t:"d",d:e};this.sendData_(n)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Hu in e){const n=e[Hu];n===Lp?this.upgradeIfSecondaryHealthy_():n===Ap?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):n===Dp&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const n=ts("t",e),s=ts("d",e);if(n==="c")this.onSecondaryControl_(s);else if(n==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+n)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:bp,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:Lp,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:Mp,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const n=ts("t",e),s=ts("d",e);n==="c"?this.onControl_(s):n==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const n=ts(Hu,e);if(Op in e){const s=e[Op];if(n===fE){const l=Object.assign({},s);this.repoInfo_.isUsingEmulator&&(l.h=this.repoInfo_.host),this.onHandshake_(l)}else if(n===Mp){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let l=0;l<this.pendingDataMessages.length;++l)this.onDataMessage_(this.pendingDataMessages[l]);this.pendingDataMessages=[],this.tryCleanupConnection()}else n===dE?this.onConnectionShutdown_(s):n===Ap?this.onReset_(s):n===hE?ic("Server Error: "+s):n===Dp?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):ic("Unknown control packet command: "+n)}}onHandshake_(e){const n=e.ts,s=e.v,l=e.h;this.sessionId=e.s,this.repoInfo_.host=l,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,n),Nc!==s&&yt("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(n,s),os(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(lE))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,n){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(n,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):os(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(aE))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:bp,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(gr.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ug{put(e,n,s,l){}merge(e,n,s,l){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,n,s){}onDisconnectMerge(e,n,s){}onDisconnectCancel(e,n){}reportStats(e){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cg{constructor(e){this.allowedEvents_=e,this.listeners_={},D(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...n){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let l=0;l<s.length;l++)s[l].callback.apply(s[l].context,n)}}on(e,n,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:n,context:s});const l=this.getInitialEvent(e);l&&n.apply(s,l)}off(e,n,s){this.validateEventType_(e);const l=this.listeners_[e]||[];for(let u=0;u<l.length;u++)if(l[u].callback===n&&(!s||s===l[u].context)){l.splice(u,1);return}}validateEventType_(e){D(this.allowedEvents_.find(n=>n===e),"Unknown event: "+e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sl extends cg{constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!Sc()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}static getInstance(){return new sl}getInitialEvent(e){return D(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fp=32,Up=768;class ve{constructor(e,n){if(n===void 0){this.pieces_=e.split("/");let s=0;for(let l=0;l<this.pieces_.length;l++)this.pieces_[l].length>0&&(this.pieces_[s]=this.pieces_[l],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=n}toString(){let e="";for(let n=this.pieceNum_;n<this.pieces_.length;n++)this.pieces_[n]!==""&&(e+="/"+this.pieces_[n]);return e||"/"}}function ce(){return new ve("")}function te(i){return i.pieceNum_>=i.pieces_.length?null:i.pieces_[i.pieceNum_]}function Yn(i){return i.pieces_.length-i.pieceNum_}function Ee(i){let e=i.pieceNum_;return e<i.pieces_.length&&e++,new ve(i.pieces_,e)}function dg(i){return i.pieceNum_<i.pieces_.length?i.pieces_[i.pieces_.length-1]:null}function mE(i){let e="";for(let n=i.pieceNum_;n<i.pieces_.length;n++)i.pieces_[n]!==""&&(e+="/"+encodeURIComponent(String(i.pieces_[n])));return e||"/"}function hg(i,e=0){return i.pieces_.slice(i.pieceNum_+e)}function fg(i){if(i.pieceNum_>=i.pieces_.length)return null;const e=[];for(let n=i.pieceNum_;n<i.pieces_.length-1;n++)e.push(i.pieces_[n]);return new ve(e,0)}function Ve(i,e){const n=[];for(let s=i.pieceNum_;s<i.pieces_.length;s++)n.push(i.pieces_[s]);if(e instanceof ve)for(let s=e.pieceNum_;s<e.pieces_.length;s++)n.push(e.pieces_[s]);else{const s=e.split("/");for(let l=0;l<s.length;l++)s[l].length>0&&n.push(s[l])}return new ve(n,0)}function ie(i){return i.pieceNum_>=i.pieces_.length}function at(i,e){const n=te(i),s=te(e);if(n===null)return e;if(n===s)return at(Ee(i),Ee(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+i+")")}function Oc(i,e){if(Yn(i)!==Yn(e))return!1;for(let n=i.pieceNum_,s=e.pieceNum_;n<=i.pieces_.length;n++,s++)if(i.pieces_[n]!==e.pieces_[s])return!1;return!0}function Wt(i,e){let n=i.pieceNum_,s=e.pieceNum_;if(Yn(i)>Yn(e))return!1;for(;n<i.pieces_.length;){if(i.pieces_[n]!==e.pieces_[s])return!1;++n,++s}return!0}class gE{constructor(e,n){this.errorPrefix_=n,this.parts_=hg(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=Cl(this.parts_[s]);pg(this)}}function _E(i,e){i.parts_.length>0&&(i.byteLength_+=1),i.parts_.push(e),i.byteLength_+=Cl(e),pg(i)}function vE(i){const e=i.parts_.pop();i.byteLength_-=Cl(e),i.parts_.length>0&&(i.byteLength_-=1)}function pg(i){if(i.byteLength_>Up)throw new Error(i.errorPrefix_+"has a key path longer than "+Up+" bytes ("+i.byteLength_+").");if(i.parts_.length>Fp)throw new Error(i.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+Fp+") or object contains a cycle "+mr(i))}function mr(i){return i.parts_.length===0?"":"in property '"+i.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ac extends cg{constructor(){super(["visible"]);let e,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}static getInstance(){return new Ac}getInitialEvent(e){return D(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ns=1e3,yE=300*1e3,zp=30*1e3,wE=1.3,EE=3e4,SE="server_kill",jp=3;class fn extends ug{constructor(e,n,s,l,u,d,f,m){if(super(),this.repoInfo_=e,this.applicationId_=n,this.onDataUpdate_=s,this.onConnectStatus_=l,this.onServerInfoUpdate_=u,this.authTokenProvider_=d,this.appCheckTokenProvider_=f,this.authOverride_=m,this.id=fn.nextPersistentConnectionId_++,this.log_=Ts("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=ns,this.maxReconnectDelay_=yE,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,m)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");Ac.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&sl.getInstance().on("online",this.onOnline_,this)}sendRequest(e,n,s){const l=++this.requestNumber_,u={r:l,a:e,b:n};this.log_(We(u)),D(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(u),s&&(this.requestCBHash_[l]=s)}get(e){this.initConnection_();const n=new Sl,l={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:d=>{const f=d.d;d.s==="ok"?n.resolve(f):n.reject(f)}};this.outstandingGets_.push(l),this.outstandingGetCount_++;const u=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(u),n.promise}listen(e,n,s,l){this.initConnection_();const u=e._queryIdentifier,d=e._path.toString();this.log_("Listen called for "+d+" "+u),this.listens.has(d)||this.listens.set(d,new Map),D(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),D(!this.listens.get(d).has(u),"listen() called twice for same path/queryId.");const f={onComplete:l,hashFn:n,query:e,tag:s};this.listens.get(d).set(u,f),this.connected_&&this.sendListen_(f)}sendGet_(e){const n=this.outstandingGets_[e];this.sendRequest("g",n.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),n.onComplete&&n.onComplete(s)})}sendListen_(e){const n=e.query,s=n._path.toString(),l=n._queryIdentifier;this.log_("Listen on "+s+" for "+l);const u={p:s},d="q";e.tag&&(u.q=n._queryObject,u.t=e.tag),u.h=e.hashFn(),this.sendRequest(d,u,f=>{const m=f.d,g=f.s;fn.warnOnListenWarnings_(m,n),(this.listens.get(s)&&this.listens.get(s).get(l))===e&&(this.log_("listen response",f),g!=="ok"&&this.removeListen_(s,l),e.onComplete&&e.onComplete(g,m))})}static warnOnListenWarnings_(e,n){if(e&&typeof e=="object"&&vn(e,"w")){const s=ri(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const l='".indexOn": "'+n._queryParams.getIndex().toString()+'"',u=n._path.toString();yt(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${l} at ${u} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||d0(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=zp)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,n=c0(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(n,s,l=>{const u=l.s,d=l.d||"error";this.authToken_===e&&(u==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(u,d))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const n=e.s,s=e.d||"error";n==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(n,s)})}unlisten(e,n){const s=e._path.toString(),l=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+l),D(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,l)&&this.connected_&&this.sendUnlisten_(s,l,e._queryObject,n)}sendUnlisten_(e,n,s,l){this.log_("Unlisten on "+e+" for "+n);const u={p:e},d="n";l&&(u.q=s,u.t=l),this.sendRequest(d,u)}onDisconnectPut(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:n,onComplete:s})}onDisconnectMerge(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:n,onComplete:s})}onDisconnectCancel(e,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:n})}sendOnDisconnect_(e,n,s,l){const u={p:n,d:s};this.log_("onDisconnect "+e,u),this.sendRequest(e,u,d=>{l&&setTimeout(()=>{l(d.s,d.d)},Math.floor(0))})}put(e,n,s,l){this.putInternal("p",e,n,s,l)}merge(e,n,s,l){this.putInternal("m",e,n,s,l)}putInternal(e,n,s,l,u){this.initConnection_();const d={p:n,d:s};u!==void 0&&(d.h=u),this.outstandingPuts_.push({action:e,request:d,onComplete:l}),this.outstandingPutCount_++;const f=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(f):this.log_("Buffering put: "+n)}sendPut_(e){const n=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,l=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(n,s,u=>{this.log_(n+" response",u),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),l&&l(u.s,u.d)})}reportStats(e){if(this.connected_){const n={c:e};this.log_("reportStats",n),this.sendRequest("s",n,s=>{if(s.s!=="ok"){const u=s.d;this.log_("reportStats","Error sending stats: "+u)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+We(e));const n=e.r,s=this.requestCBHash_[n];s&&(delete this.requestCBHash_[n],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,n){this.log_("handleServerMessage",e,n),e==="d"?this.onDataUpdate_(n.p,n.d,!1,n.t):e==="m"?this.onDataUpdate_(n.p,n.d,!0,n.t):e==="c"?this.onListenRevoked_(n.p,n.q):e==="ac"?this.onAuthRevoked_(n.s,n.d):e==="apc"?this.onAppCheckRevoked_(n.s,n.d):e==="sd"?this.onSecurityDebugPacket_(n):ic("Unrecognized action received from server: "+We(e)+`
Are you using the latest client?`)}onReady_(e,n){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=n,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){D(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=ns,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=ns,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>EE&&(this.reconnectDelay_=ns),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=new Date().getTime()-this.lastConnectionAttemptTime_;let n=Math.max(0,this.reconnectDelay_-e);n=Math.random()*n,this.log_("Trying to reconnect in "+n+"ms"),this.scheduleConnect_(n),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*wE)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),l=this.id+":"+fn.nextConnectionId_++,u=this.lastSessionId;let d=!1,f=null;const m=function(){f?f.close():(d=!0,s())},g=function(y){D(f,"sendRequest call when we're not connected not allowed."),f.sendRequest(y)};this.realtime_={close:m,sendRequest:g};const w=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[y,E]=await Promise.all([this.authTokenProvider_.getToken(w),this.appCheckTokenProvider_.getToken(w)]);d?it("getToken() completed but was canceled"):(it("getToken() completed. Creating connection."),this.authToken_=y&&y.accessToken,this.appCheckToken_=E&&E.token,f=new pE(l,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,n,s,R=>{yt(R+" ("+this.repoInfo_.toString()+")"),this.interrupt(SE)},u))}catch(y){this.log_("Failed to get token: "+y),d||(this.repoInfo_.nodeAdmin&&yt(y),m())}}}interrupt(e){it("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){it("Resuming connection for reason: "+e),delete this.interruptReasons_[e],Ju(this.interruptReasons_)&&(this.reconnectDelay_=ns,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const n=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:n})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const n=this.outstandingPuts_[e];n&&"h"in n.request&&n.queued&&(n.onComplete&&n.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,n){let s;n?s=n.map(u=>Rc(u)).join("$"):s="default";const l=this.removeListen_(e,s);l&&l.onComplete&&l.onComplete("permission_denied")}removeListen_(e,n){const s=new ve(e).toString();let l;if(this.listens.has(s)){const u=this.listens.get(s);l=u.get(n),u.delete(n),u.size===0&&this.listens.delete(s)}else l=void 0;return l}onAuthRevoked_(e,n){it("Auth token revoked: "+e+"/"+n),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=jp&&(this.reconnectDelay_=zp,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,n){it("App check token revoked: "+e+"/"+n),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=jp&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const n of e.values())this.sendListen_(n);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let n="js";e["sdk."+n+"."+Wm.replace(/\./g,"-")]=1,Sc()?e["framework.cordova"]=1:Dm()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=sl.getInstance().currentlyOnline();return Ju(this.interruptReasons_)&&e}}fn.nextPersistentConnectionId_=0;fn.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ne{constructor(e,n){this.name=e,this.node=n}static Wrap(e,n){return new ne(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Il{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,n){const s=new ne(si,e),l=new ne(si,n);return this.compare(s,l)!==0}minPost(){return ne.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Bo;class mg extends Il{static get __EMPTY_NODE(){return Bo}static set __EMPTY_NODE(e){Bo=e}compare(e,n){return di(e.name,n.name)}isDefinedOn(e){throw ai("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,n){return!1}minPost(){return ne.MIN}maxPost(){return new ne(yr,Bo)}makePost(e,n){return D(typeof e=="string","KeyIndex indexValue must always be a string."),new ne(e,Bo)}toString(){return".key"}}const Zr=new mg;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Go{constructor(e,n,s,l,u=null){this.isReverse_=l,this.resultGenerator_=u,this.nodeStack_=[];let d=1;for(;!e.isEmpty();)if(e=e,d=n?s(e.key,n):1,l&&(d*=-1),d<0)this.isReverse_?e=e.left:e=e.right;else if(d===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),n;if(this.resultGenerator_?n=this.resultGenerator_(e.key,e.value):n={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return n}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class Ke{constructor(e,n,s,l,u){this.key=e,this.value=n,this.color=s??Ke.RED,this.left=l??vt.EMPTY_NODE,this.right=u??vt.EMPTY_NODE}copy(e,n,s,l,u){return new Ke(e??this.key,n??this.value,s??this.color,l??this.left,u??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let l=this;const u=s(e,l.key);return u<0?l=l.copy(null,null,null,l.left.insert(e,n,s),null):u===0?l=l.copy(null,n,null,null,null):l=l.copy(null,null,null,null,l.right.insert(e,n,s)),l.fixUp_()}removeMin_(){if(this.left.isEmpty())return vt.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,n){let s,l;if(s=this,n(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),n(e,s.key)===0){if(s.right.isEmpty())return vt.EMPTY_NODE;l=s.right.min_(),s=s.copy(l.key,l.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,Ke.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,Ke.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}Ke.RED=!0;Ke.BLACK=!1;class CE{copy(e,n,s,l,u){return this}insert(e,n,s){return new Ke(e,n,null)}remove(e,n){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class vt{constructor(e,n=vt.EMPTY_NODE){this.comparator_=e,this.root_=n}insert(e,n){return new vt(this.comparator_,this.root_.insert(e,n,this.comparator_).copy(null,null,Ke.BLACK,null,null))}remove(e){return new vt(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,Ke.BLACK,null,null))}get(e){let n,s=this.root_;for(;!s.isEmpty();){if(n=this.comparator_(e,s.key),n===0)return s.value;n<0?s=s.left:n>0&&(s=s.right)}return null}getPredecessorKey(e){let n,s=this.root_,l=null;for(;!s.isEmpty();)if(n=this.comparator_(e,s.key),n===0){if(s.left.isEmpty())return l?l.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else n<0?s=s.left:n>0&&(l=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new Go(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,n){return new Go(this.root_,e,this.comparator_,!1,n)}getReverseIteratorFrom(e,n){return new Go(this.root_,e,this.comparator_,!0,n)}getReverseIterator(e){return new Go(this.root_,null,this.comparator_,!0,e)}}vt.EMPTY_NODE=new CE;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function IE(i,e){return di(i.name,e.name)}function Dc(i,e){return di(i,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let oc;function TE(i){oc=i}const gg=function(i){return typeof i=="number"?"number:"+Gm(i):"string:"+i},_g=function(i){if(i.isLeafNode()){const e=i.val();D(typeof e=="string"||typeof e=="number"||typeof e=="object"&&vn(e,".sv"),"Priority must be a string or number.")}else D(i===oc||i.isEmpty(),"priority of unexpected type.");D(i===oc||i.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Wp;class Ge{constructor(e,n=Ge.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=n,this.lazyHash_=null,D(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),_g(this.priorityNode_)}static set __childrenNodeConstructor(e){Wp=e}static get __childrenNodeConstructor(){return Wp}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new Ge(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:Ge.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return ie(e)?this:te(e)===".priority"?this.priorityNode_:Ge.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,n){return null}updateImmediateChild(e,n){return e===".priority"?this.updatePriority(n):n.isEmpty()&&e!==".priority"?this:Ge.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,n).updatePriority(this.priorityNode_)}updateChild(e,n){const s=te(e);return s===null?n:n.isEmpty()&&s!==".priority"?this:(D(s!==".priority"||Yn(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,Ge.__childrenNodeConstructor.EMPTY_NODE.updateChild(Ee(e),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,n){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+gg(this.priorityNode_.val())+":");const n=typeof this.value_;e+=n+":",n==="number"?e+=Gm(this.value_):e+=this.value_,this.lazyHash_=Hm(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===Ge.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof Ge.__childrenNodeConstructor?-1:(D(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const n=typeof e.value_,s=typeof this.value_,l=Ge.VALUE_TYPE_ORDER.indexOf(n),u=Ge.VALUE_TYPE_ORDER.indexOf(s);return D(l>=0,"Unknown leaf type: "+n),D(u>=0,"Unknown leaf type: "+s),l===u?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:u-l}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const n=e;return this.value_===n.value_&&this.priorityNode_.equals(n.priorityNode_)}else return!1}}Ge.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let vg,yg;function kE(i){vg=i}function RE(i){yg=i}class NE extends Il{compare(e,n){const s=e.node.getPriority(),l=n.node.getPriority(),u=s.compareTo(l);return u===0?di(e.name,n.name):u}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,n){return!e.getPriority().equals(n.getPriority())}minPost(){return ne.MIN}maxPost(){return new ne(yr,new Ge("[PRIORITY-POST]",yg))}makePost(e,n){const s=vg(e);return new ne(n,new Ge("[PRIORITY-POST]",s))}toString(){return".priority"}}const Ae=new NE;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const PE=Math.log(2);class xE{constructor(e){const n=u=>parseInt(Math.log(u)/PE,10),s=u=>parseInt(Array(u+1).join("1"),2);this.count=n(e+1),this.current_=this.count-1;const l=s(this.count);this.bits_=e+1&l}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const ol=function(i,e,n,s){i.sort(e);const l=function(m,g){const w=g-m;let y,E;if(w===0)return null;if(w===1)return y=i[m],E=n?n(y):y,new Ke(E,y.node,Ke.BLACK,null,null);{const R=parseInt(w/2,10)+m,L=l(m,R),z=l(R+1,g);return y=i[R],E=n?n(y):y,new Ke(E,y.node,Ke.BLACK,L,z)}},u=function(m){let g=null,w=null,y=i.length;const E=function(L,z){const H=y-L,de=y;y-=L;const _e=l(H+1,de),pe=i[H],se=n?n(pe):pe;R(new Ke(se,pe.node,z,null,_e))},R=function(L){g?(g.left=L,g=L):(w=L,g=L)};for(let L=0;L<m.count;++L){const z=m.nextBitIsOne(),H=Math.pow(2,m.count-(L+1));z?E(H,Ke.BLACK):(E(H,Ke.BLACK),E(H,Ke.RED))}return w},d=new xE(i.length),f=u(d);return new vt(s||e,f)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let $u;const Qr={};class un{constructor(e,n){this.indexes_=e,this.indexSet_=n}static get Default(){return D(Qr&&Ae,"ChildrenNode.ts has not been loaded"),$u=$u||new un({".priority":Qr},{".priority":Ae}),$u}get(e){const n=ri(this.indexes_,e);if(!n)throw new Error("No index defined for "+e);return n instanceof vt?n:null}hasIndex(e){return vn(this.indexSet_,e.toString())}addIndex(e,n){D(e!==Zr,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let l=!1;const u=n.getIterator(ne.Wrap);let d=u.getNext();for(;d;)l=l||e.isDefinedOn(d.node),s.push(d),d=u.getNext();let f;l?f=ol(s,e.getCompare()):f=Qr;const m=e.toString(),g=Object.assign({},this.indexSet_);g[m]=e;const w=Object.assign({},this.indexes_);return w[m]=f,new un(w,g)}addToIndexes(e,n){const s=tl(this.indexes_,(l,u)=>{const d=ri(this.indexSet_,u);if(D(d,"Missing index implementation for "+u),l===Qr)if(d.isDefinedOn(e.node)){const f=[],m=n.getIterator(ne.Wrap);let g=m.getNext();for(;g;)g.name!==e.name&&f.push(g),g=m.getNext();return f.push(e),ol(f,d.getCompare())}else return Qr;else{const f=n.get(e.name);let m=l;return f&&(m=m.remove(new ne(e.name,f))),m.insert(e,e.node)}});return new un(s,this.indexSet_)}removeFromIndexes(e,n){const s=tl(this.indexes_,l=>{if(l===Qr)return l;{const u=n.get(e.name);return u?l.remove(new ne(e.name,u)):l}});return new un(s,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let rs;class K{constructor(e,n,s){this.children_=e,this.priorityNode_=n,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&_g(this.priorityNode_),this.children_.isEmpty()&&D(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}static get EMPTY_NODE(){return rs||(rs=new K(new vt(Dc),null,un.Default))}isLeafNode(){return!1}getPriority(){return this.priorityNode_||rs}updatePriority(e){return this.children_.isEmpty()?this:new K(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const n=this.children_.get(e);return n===null?rs:n}}getChild(e){const n=te(e);return n===null?this:this.getImmediateChild(n).getChild(Ee(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,n){if(D(n,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(n);{const s=new ne(e,n);let l,u;n.isEmpty()?(l=this.children_.remove(e),u=this.indexMap_.removeFromIndexes(s,this.children_)):(l=this.children_.insert(e,n),u=this.indexMap_.addToIndexes(s,this.children_));const d=l.isEmpty()?rs:this.priorityNode_;return new K(l,d,u)}}updateChild(e,n){const s=te(e);if(s===null)return n;{D(te(e)!==".priority"||Yn(e)===1,".priority must be the last token in a path");const l=this.getImmediateChild(s).updateChild(Ee(e),n);return this.updateImmediateChild(s,l)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const n={};let s=0,l=0,u=!0;if(this.forEachChild(Ae,(d,f)=>{n[d]=f.val(e),s++,u&&K.INTEGER_REGEXP_.test(d)?l=Math.max(l,Number(d)):u=!1}),!e&&u&&l<2*s){const d=[];for(const f in n)d[f]=n[f];return d}else return e&&!this.getPriority().isEmpty()&&(n[".priority"]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+gg(this.getPriority().val())+":"),this.forEachChild(Ae,(n,s)=>{const l=s.hash();l!==""&&(e+=":"+n+":"+l)}),this.lazyHash_=e===""?"":Hm(e)}return this.lazyHash_}getPredecessorChildName(e,n,s){const l=this.resolveIndex_(s);if(l){const u=l.getPredecessorKey(new ne(e,n));return u?u.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const n=this.getFirstChildName(e);return n?new ne(n,this.children_.get(n)):null}getLastChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const n=this.getLastChildName(e);return n?new ne(n,this.children_.get(n)):null}forEachChild(e,n){const s=this.resolveIndex_(e);return s?s.inorderTraversal(l=>n(l.name,l.node)):this.children_.inorderTraversal(n)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getIteratorFrom(e,l=>l);{const l=this.children_.getIteratorFrom(e.name,ne.Wrap);let u=l.peek();for(;u!=null&&n.compare(u,e)<0;)l.getNext(),u=l.peek();return l}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getReverseIteratorFrom(e,l=>l);{const l=this.children_.getReverseIteratorFrom(e.name,ne.Wrap);let u=l.peek();for(;u!=null&&n.compare(u,e)>0;)l.getNext(),u=l.peek();return l}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===ks?-1:0}withIndex(e){if(e===Zr||this.indexMap_.hasIndex(e))return this;{const n=this.indexMap_.addIndex(e,this.children_);return new K(this.children_,this.priorityNode_,n)}}isIndexed(e){return e===Zr||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const n=e;if(this.getPriority().equals(n.getPriority()))if(this.children_.count()===n.children_.count()){const s=this.getIterator(Ae),l=n.getIterator(Ae);let u=s.getNext(),d=l.getNext();for(;u&&d;){if(u.name!==d.name||!u.node.equals(d.node))return!1;u=s.getNext(),d=l.getNext()}return u===null&&d===null}else return!1;else return!1}}resolveIndex_(e){return e===Zr?null:this.indexMap_.get(e.toString())}}K.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class OE extends K{constructor(){super(new vt(Dc),K.EMPTY_NODE,un.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return K.EMPTY_NODE}isEmpty(){return!1}}const ks=new OE;Object.defineProperties(ne,{MIN:{value:new ne(si,K.EMPTY_NODE)},MAX:{value:new ne(yr,ks)}});mg.__EMPTY_NODE=K.EMPTY_NODE;Ge.__childrenNodeConstructor=K;TE(ks);RE(ks);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const AE=!0;function qe(i,e=null){if(i===null)return K.EMPTY_NODE;if(typeof i=="object"&&".priority"in i&&(e=i[".priority"]),D(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof i=="object"&&".value"in i&&i[".value"]!==null&&(i=i[".value"]),typeof i!="object"||".sv"in i){const n=i;return new Ge(n,qe(e))}if(!(i instanceof Array)&&AE){const n=[];let s=!1;if(wt(i,(d,f)=>{if(d.substring(0,1)!=="."){const m=qe(f);m.isEmpty()||(s=s||!m.getPriority().isEmpty(),n.push(new ne(d,m)))}}),n.length===0)return K.EMPTY_NODE;const u=ol(n,IE,d=>d.name,Dc);if(s){const d=ol(n,Ae.getCompare());return new K(u,qe(e),new un({".priority":d},{".priority":Ae}))}else return new K(u,qe(e),un.Default)}else{let n=K.EMPTY_NODE;return wt(i,(s,l)=>{if(vn(i,s)&&s.substring(0,1)!=="."){const u=qe(l);(u.isLeafNode()||!u.isEmpty())&&(n=n.updateImmediateChild(s,u))}}),n.updatePriority(qe(e))}}kE(qe);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class DE extends Il{constructor(e){super(),this.indexPath_=e,D(!ie(e)&&te(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,n){const s=this.extractChild(e.node),l=this.extractChild(n.node),u=s.compareTo(l);return u===0?di(e.name,n.name):u}makePost(e,n){const s=qe(e),l=K.EMPTY_NODE.updateChild(this.indexPath_,s);return new ne(n,l)}maxPost(){const e=K.EMPTY_NODE.updateChild(this.indexPath_,ks);return new ne(yr,e)}toString(){return hg(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class LE extends Il{compare(e,n){const s=e.node.compareTo(n.node);return s===0?di(e.name,n.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,n){return!e.equals(n)}minPost(){return ne.MIN}maxPost(){return ne.MAX}makePost(e,n){const s=qe(e);return new ne(n,s)}toString(){return".value"}}const ME=new LE;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wg(i){return{type:"value",snapshotNode:i}}function oi(i,e){return{type:"child_added",snapshotNode:e,childName:i}}function ps(i,e){return{type:"child_removed",snapshotNode:e,childName:i}}function ms(i,e,n){return{type:"child_changed",snapshotNode:e,childName:i,oldSnap:n}}function bE(i,e){return{type:"child_moved",snapshotNode:e,childName:i}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lc{constructor(e){this.index_=e}updateChild(e,n,s,l,u,d){D(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const f=e.getImmediateChild(n);return f.getChild(l).equals(s.getChild(l))&&f.isEmpty()===s.isEmpty()||(d!=null&&(s.isEmpty()?e.hasChild(n)?d.trackChildChange(ps(n,f)):D(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):f.isEmpty()?d.trackChildChange(oi(n,s)):d.trackChildChange(ms(n,s,f))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(n,s).withIndex(this.index_)}updateFullNode(e,n,s){return s!=null&&(e.isLeafNode()||e.forEachChild(Ae,(l,u)=>{n.hasChild(l)||s.trackChildChange(ps(l,u))}),n.isLeafNode()||n.forEachChild(Ae,(l,u)=>{if(e.hasChild(l)){const d=e.getImmediateChild(l);d.equals(u)||s.trackChildChange(ms(l,u,d))}else s.trackChildChange(oi(l,u))})),n.withIndex(this.index_)}updatePriority(e,n){return e.isEmpty()?K.EMPTY_NODE:e.updatePriority(n)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gs{constructor(e){this.indexedFilter_=new Lc(e.getIndex()),this.index_=e.getIndex(),this.startPost_=gs.getStartPost_(e),this.endPost_=gs.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const n=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return n&&s}updateChild(e,n,s,l,u,d){return this.matches(new ne(n,s))||(s=K.EMPTY_NODE),this.indexedFilter_.updateChild(e,n,s,l,u,d)}updateFullNode(e,n,s){n.isLeafNode()&&(n=K.EMPTY_NODE);let l=n.withIndex(this.index_);l=l.updatePriority(K.EMPTY_NODE);const u=this;return n.forEachChild(Ae,(d,f)=>{u.matches(new ne(d,f))||(l=l.updateImmediateChild(d,K.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,l,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const n=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),n)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const n=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),n)}else return e.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class FE{constructor(e){this.withinDirectionalStart=n=>this.reverse_?this.withinEndPost(n):this.withinStartPost(n),this.withinDirectionalEnd=n=>this.reverse_?this.withinStartPost(n):this.withinEndPost(n),this.withinStartPost=n=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),n);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=n=>{const s=this.index_.compare(n,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new gs(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,n,s,l,u,d){return this.rangedFilter_.matches(new ne(n,s))||(s=K.EMPTY_NODE),e.getImmediateChild(n).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,n,s,l,u,d):this.fullLimitUpdateChild_(e,n,s,u,d)}updateFullNode(e,n,s){let l;if(n.isLeafNode()||n.isEmpty())l=K.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<n.numChildren()&&n.isIndexed(this.index_)){l=K.EMPTY_NODE.withIndex(this.index_);let u;this.reverse_?u=n.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):u=n.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let d=0;for(;u.hasNext()&&d<this.limit_;){const f=u.getNext();if(this.withinDirectionalStart(f))if(this.withinDirectionalEnd(f))l=l.updateImmediateChild(f.name,f.node),d++;else break;else continue}}else{l=n.withIndex(this.index_),l=l.updatePriority(K.EMPTY_NODE);let u;this.reverse_?u=l.getReverseIterator(this.index_):u=l.getIterator(this.index_);let d=0;for(;u.hasNext();){const f=u.getNext();d<this.limit_&&this.withinDirectionalStart(f)&&this.withinDirectionalEnd(f)?d++:l=l.updateImmediateChild(f.name,K.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,l,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,n,s,l,u){let d;if(this.reverse_){const y=this.index_.getCompare();d=(E,R)=>y(R,E)}else d=this.index_.getCompare();const f=e;D(f.numChildren()===this.limit_,"");const m=new ne(n,s),g=this.reverse_?f.getFirstChild(this.index_):f.getLastChild(this.index_),w=this.rangedFilter_.matches(m);if(f.hasChild(n)){const y=f.getImmediateChild(n);let E=l.getChildAfterChild(this.index_,g,this.reverse_);for(;E!=null&&(E.name===n||f.hasChild(E.name));)E=l.getChildAfterChild(this.index_,E,this.reverse_);const R=E==null?1:d(E,m);if(w&&!s.isEmpty()&&R>=0)return u!=null&&u.trackChildChange(ms(n,s,y)),f.updateImmediateChild(n,s);{u!=null&&u.trackChildChange(ps(n,y));const z=f.updateImmediateChild(n,K.EMPTY_NODE);return E!=null&&this.rangedFilter_.matches(E)?(u!=null&&u.trackChildChange(oi(E.name,E.node)),z.updateImmediateChild(E.name,E.node)):z}}else return s.isEmpty()?e:w&&d(g,m)>=0?(u!=null&&(u.trackChildChange(ps(g.name,g.node)),u.trackChildChange(oi(n,s))),f.updateImmediateChild(n,s).updateImmediateChild(g.name,K.EMPTY_NODE)):e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mc{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=Ae}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return D(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return D(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:si}hasEnd(){return this.endSet_}getIndexEndValue(){return D(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return D(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:yr}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return D(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===Ae}copy(){const e=new Mc;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function UE(i){return i.loadsAllData()?new Lc(i.getIndex()):i.hasLimit()?new FE(i):new gs(i)}function Vp(i){const e={};if(i.isDefault())return e;let n;if(i.index_===Ae?n="$priority":i.index_===ME?n="$value":i.index_===Zr?n="$key":(D(i.index_ instanceof DE,"Unrecognized index type!"),n=i.index_.toString()),e.orderBy=We(n),i.startSet_){const s=i.startAfterSet_?"startAfter":"startAt";e[s]=We(i.indexStartValue_),i.startNameSet_&&(e[s]+=","+We(i.indexStartName_))}if(i.endSet_){const s=i.endBeforeSet_?"endBefore":"endAt";e[s]=We(i.indexEndValue_),i.endNameSet_&&(e[s]+=","+We(i.indexEndName_))}return i.limitSet_&&(i.isViewFromLeft()?e.limitToFirst=i.limit_:e.limitToLast=i.limit_),e}function Hp(i){const e={};if(i.startSet_&&(e.sp=i.indexStartValue_,i.startNameSet_&&(e.sn=i.indexStartName_),e.sin=!i.startAfterSet_),i.endSet_&&(e.ep=i.indexEndValue_,i.endNameSet_&&(e.en=i.indexEndName_),e.ein=!i.endBeforeSet_),i.limitSet_){e.l=i.limit_;let n=i.viewFrom_;n===""&&(i.isViewFromLeft()?n="l":n="r"),e.vf=n}return i.index_!==Ae&&(e.i=i.index_.toString()),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ll extends ug{constructor(e,n,s,l){super(),this.repoInfo_=e,this.onDataUpdate_=n,this.authTokenProvider_=s,this.appCheckTokenProvider_=l,this.log_=Ts("p:rest:"),this.listens_={}}reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,n){return n!==void 0?"tag$"+n:(D(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}listen(e,n,s,l){const u=e._path.toString();this.log_("Listen called for "+u+" "+e._queryIdentifier);const d=ll.getListenId_(e,s),f={};this.listens_[d]=f;const m=Vp(e._queryParams);this.restRequest_(u+".json",m,(g,w)=>{let y=w;if(g===404&&(y=null,g=null),g===null&&this.onDataUpdate_(u,y,!1,s),ri(this.listens_,d)===f){let E;g?g===401?E="permission_denied":E="rest_error:"+g:E="ok",l(E,null)}})}unlisten(e,n){const s=ll.getListenId_(e,n);delete this.listens_[s]}get(e){const n=Vp(e._queryParams),s=e._path.toString(),l=new Sl;return this.restRequest_(s+".json",n,(u,d)=>{let f=d;u===404&&(f=null,u=null),u===null?(this.onDataUpdate_(s,f,!1,null),l.resolve(f)):l.reject(new Error(f))}),l.promise}refreshAuthToken(e){}restRequest_(e,n={},s){return n.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([l,u])=>{l&&l.accessToken&&(n.auth=l.accessToken),u&&u.token&&(n.ac=u.token);const d=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+ui(n);this.log_("Sending REST request for "+d);const f=new XMLHttpRequest;f.onreadystatechange=()=>{if(s&&f.readyState===4){this.log_("REST Response for "+d+" received. status:",f.status,"response:",f.responseText);let m=null;if(f.status>=200&&f.status<300){try{m=ds(f.responseText)}catch{yt("Failed to parse JSON response for "+d+": "+f.responseText)}s(null,m)}else f.status!==401&&f.status!==404&&yt("Got unsuccessful REST response for "+d+" Status: "+f.status),s(f.status);s=null}},f.open("GET",d,!0),f.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zE{constructor(){this.rootNode_=K.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,n){this.rootNode_=this.rootNode_.updateChild(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function al(){return{value:null,children:new Map}}function Eg(i,e,n){if(ie(e))i.value=n,i.children.clear();else if(i.value!==null)i.value=i.value.updateChild(e,n);else{const s=te(e);i.children.has(s)||i.children.set(s,al());const l=i.children.get(s);e=Ee(e),Eg(l,e,n)}}function lc(i,e,n){i.value!==null?n(e,i.value):jE(i,(s,l)=>{const u=new ve(e.toString()+"/"+s);lc(l,u,n)})}function jE(i,e){i.children.forEach((n,s)=>{e(s,n)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class WE{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),n=Object.assign({},e);return this.last_&&wt(this.last_,(s,l)=>{n[s]=n[s]-l}),this.last_=e,n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $p=10*1e3,VE=30*1e3,HE=300*1e3;class $E{constructor(e,n){this.server_=n,this.statsToReport_={},this.statsListener_=new WE(e);const s=$p+(VE-$p)*Math.random();os(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),n={};let s=!1;wt(e,(l,u)=>{u>0&&vn(this.statsToReport_,l)&&(n[l]=u,s=!0)}),s&&this.server_.reportStats(n),os(this.reportStats_.bind(this),Math.floor(Math.random()*2*HE))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vt;(function(i){i[i.OVERWRITE=0]="OVERWRITE",i[i.MERGE=1]="MERGE",i[i.ACK_USER_WRITE=2]="ACK_USER_WRITE",i[i.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(Vt||(Vt={}));function Sg(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function bc(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function Fc(i){return{fromUser:!1,fromServer:!0,queryId:i,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ul{constructor(e,n,s){this.path=e,this.affectedTree=n,this.revert=s,this.type=Vt.ACK_USER_WRITE,this.source=Sg()}operationForChild(e){if(ie(this.path)){if(this.affectedTree.value!=null)return D(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const n=this.affectedTree.subtree(new ve(e));return new ul(ce(),n,this.revert)}}else return D(te(this.path)===e,"operationForChild called for unrelated child."),new ul(Ee(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _s{constructor(e,n){this.source=e,this.path=n,this.type=Vt.LISTEN_COMPLETE}operationForChild(e){return ie(this.path)?new _s(this.source,ce()):new _s(this.source,Ee(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wr{constructor(e,n,s){this.source=e,this.path=n,this.snap=s,this.type=Vt.OVERWRITE}operationForChild(e){return ie(this.path)?new wr(this.source,ce(),this.snap.getImmediateChild(e)):new wr(this.source,Ee(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vs{constructor(e,n,s){this.source=e,this.path=n,this.children=s,this.type=Vt.MERGE}operationForChild(e){if(ie(this.path)){const n=this.children.subtree(new ve(e));return n.isEmpty()?null:n.value?new wr(this.source,ce(),n.value):new vs(this.source,ce(),n)}else return D(te(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new vs(this.source,Ee(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xn{constructor(e,n,s){this.node_=e,this.fullyInitialized_=n,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(ie(e))return this.isFullyInitialized()&&!this.filtered_;const n=te(e);return this.isCompleteForChild(n)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BE{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function GE(i,e,n,s){const l=[],u=[];return e.forEach(d=>{d.type==="child_changed"&&i.index_.indexedValueChanged(d.oldSnap,d.snapshotNode)&&u.push(bE(d.childName,d.snapshotNode))}),is(i,l,"child_removed",e,s,n),is(i,l,"child_added",e,s,n),is(i,l,"child_moved",u,s,n),is(i,l,"child_changed",e,s,n),is(i,l,"value",e,s,n),l}function is(i,e,n,s,l,u){const d=s.filter(f=>f.type===n);d.sort((f,m)=>qE(i,f,m)),d.forEach(f=>{const m=KE(i,f,u);l.forEach(g=>{g.respondsTo(f.type)&&e.push(g.createEvent(m,i.query_))})})}function KE(i,e,n){return e.type==="value"||e.type==="child_removed"||(e.prevName=n.getPredecessorChildName(e.childName,e.snapshotNode,i.index_)),e}function qE(i,e,n){if(e.childName==null||n.childName==null)throw ai("Should only compare child_ events.");const s=new ne(e.childName,e.snapshotNode),l=new ne(n.childName,n.snapshotNode);return i.index_.compare(s,l)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tl(i,e){return{eventCache:i,serverCache:e}}function ls(i,e,n,s){return Tl(new Xn(e,n,s),i.serverCache)}function Cg(i,e,n,s){return Tl(i.eventCache,new Xn(e,n,s))}function cl(i){return i.eventCache.isFullyInitialized()?i.eventCache.getNode():null}function Er(i){return i.serverCache.isFullyInitialized()?i.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Bu;const QE=()=>(Bu||(Bu=new vt(Lw)),Bu);class Ie{constructor(e,n=QE()){this.value=e,this.children=n}static fromObject(e){let n=new Ie(null);return wt(e,(s,l)=>{n=n.set(new ve(s),l)}),n}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,n){if(this.value!=null&&n(this.value))return{path:ce(),value:this.value};if(ie(e))return null;{const s=te(e),l=this.children.get(s);if(l!==null){const u=l.findRootMostMatchingPathAndValue(Ee(e),n);return u!=null?{path:Ve(new ve(s),u.path),value:u.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(ie(e))return this;{const n=te(e),s=this.children.get(n);return s!==null?s.subtree(Ee(e)):new Ie(null)}}set(e,n){if(ie(e))return new Ie(n,this.children);{const s=te(e),u=(this.children.get(s)||new Ie(null)).set(Ee(e),n),d=this.children.insert(s,u);return new Ie(this.value,d)}}remove(e){if(ie(e))return this.children.isEmpty()?new Ie(null):new Ie(null,this.children);{const n=te(e),s=this.children.get(n);if(s){const l=s.remove(Ee(e));let u;return l.isEmpty()?u=this.children.remove(n):u=this.children.insert(n,l),this.value===null&&u.isEmpty()?new Ie(null):new Ie(this.value,u)}else return this}}get(e){if(ie(e))return this.value;{const n=te(e),s=this.children.get(n);return s?s.get(Ee(e)):null}}setTree(e,n){if(ie(e))return n;{const s=te(e),u=(this.children.get(s)||new Ie(null)).setTree(Ee(e),n);let d;return u.isEmpty()?d=this.children.remove(s):d=this.children.insert(s,u),new Ie(this.value,d)}}fold(e){return this.fold_(ce(),e)}fold_(e,n){const s={};return this.children.inorderTraversal((l,u)=>{s[l]=u.fold_(Ve(e,l),n)}),n(e,this.value,s)}findOnPath(e,n){return this.findOnPath_(e,ce(),n)}findOnPath_(e,n,s){const l=this.value?s(n,this.value):!1;if(l)return l;if(ie(e))return null;{const u=te(e),d=this.children.get(u);return d?d.findOnPath_(Ee(e),Ve(n,u),s):null}}foreachOnPath(e,n){return this.foreachOnPath_(e,ce(),n)}foreachOnPath_(e,n,s){if(ie(e))return this;{this.value&&s(n,this.value);const l=te(e),u=this.children.get(l);return u?u.foreachOnPath_(Ee(e),Ve(n,l),s):new Ie(null)}}foreach(e){this.foreach_(ce(),e)}foreach_(e,n){this.children.inorderTraversal((s,l)=>{l.foreach_(Ve(e,s),n)}),this.value&&n(e,this.value)}foreachChild(e){this.children.inorderTraversal((n,s)=>{s.value&&e(n,s.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ht{constructor(e){this.writeTree_=e}static empty(){return new Ht(new Ie(null))}}function as(i,e,n){if(ie(e))return new Ht(new Ie(n));{const s=i.writeTree_.findRootMostValueAndPath(e);if(s!=null){const l=s.path;let u=s.value;const d=at(l,e);return u=u.updateChild(d,n),new Ht(i.writeTree_.set(l,u))}else{const l=new Ie(n),u=i.writeTree_.setTree(e,l);return new Ht(u)}}}function Bp(i,e,n){let s=i;return wt(n,(l,u)=>{s=as(s,Ve(e,l),u)}),s}function Gp(i,e){if(ie(e))return Ht.empty();{const n=i.writeTree_.setTree(e,new Ie(null));return new Ht(n)}}function ac(i,e){return Cr(i,e)!=null}function Cr(i,e){const n=i.writeTree_.findRootMostValueAndPath(e);return n!=null?i.writeTree_.get(n.path).getChild(at(n.path,e)):null}function Kp(i){const e=[],n=i.writeTree_.value;return n!=null?n.isLeafNode()||n.forEachChild(Ae,(s,l)=>{e.push(new ne(s,l))}):i.writeTree_.children.inorderTraversal((s,l)=>{l.value!=null&&e.push(new ne(s,l.value))}),e}function Kn(i,e){if(ie(e))return i;{const n=Cr(i,e);return n!=null?new Ht(new Ie(n)):new Ht(i.writeTree_.subtree(e))}}function uc(i){return i.writeTree_.isEmpty()}function li(i,e){return Ig(ce(),i.writeTree_,e)}function Ig(i,e,n){if(e.value!=null)return n.updateChild(i,e.value);{let s=null;return e.children.inorderTraversal((l,u)=>{l===".priority"?(D(u.value!==null,"Priority writes must always be leaf nodes"),s=u.value):n=Ig(Ve(i,l),u,n)}),!n.getChild(i).isEmpty()&&s!==null&&(n=n.updateChild(Ve(i,".priority"),s)),n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kl(i,e){return Ng(e,i)}function YE(i,e,n,s,l){D(s>i.lastWriteId,"Stacking an older write on top of newer ones"),l===void 0&&(l=!0),i.allWrites.push({path:e,snap:n,writeId:s,visible:l}),l&&(i.visibleWrites=as(i.visibleWrites,e,n)),i.lastWriteId=s}function XE(i,e){for(let n=0;n<i.allWrites.length;n++){const s=i.allWrites[n];if(s.writeId===e)return s}return null}function JE(i,e){const n=i.allWrites.findIndex(f=>f.writeId===e);D(n>=0,"removeWrite called with nonexistent writeId.");const s=i.allWrites[n];i.allWrites.splice(n,1);let l=s.visible,u=!1,d=i.allWrites.length-1;for(;l&&d>=0;){const f=i.allWrites[d];f.visible&&(d>=n&&ZE(f,s.path)?l=!1:Wt(s.path,f.path)&&(u=!0)),d--}if(l){if(u)return eS(i),!0;if(s.snap)i.visibleWrites=Gp(i.visibleWrites,s.path);else{const f=s.children;wt(f,m=>{i.visibleWrites=Gp(i.visibleWrites,Ve(s.path,m))})}return!0}else return!1}function ZE(i,e){if(i.snap)return Wt(i.path,e);for(const n in i.children)if(i.children.hasOwnProperty(n)&&Wt(Ve(i.path,n),e))return!0;return!1}function eS(i){i.visibleWrites=Tg(i.allWrites,tS,ce()),i.allWrites.length>0?i.lastWriteId=i.allWrites[i.allWrites.length-1].writeId:i.lastWriteId=-1}function tS(i){return i.visible}function Tg(i,e,n){let s=Ht.empty();for(let l=0;l<i.length;++l){const u=i[l];if(e(u)){const d=u.path;let f;if(u.snap)Wt(n,d)?(f=at(n,d),s=as(s,f,u.snap)):Wt(d,n)&&(f=at(d,n),s=as(s,ce(),u.snap.getChild(f)));else if(u.children){if(Wt(n,d))f=at(n,d),s=Bp(s,f,u.children);else if(Wt(d,n))if(f=at(d,n),ie(f))s=Bp(s,ce(),u.children);else{const m=ri(u.children,te(f));if(m){const g=m.getChild(Ee(f));s=as(s,ce(),g)}}}else throw ai("WriteRecord should have .snap or .children")}}return s}function kg(i,e,n,s,l){if(!s&&!l){const u=Cr(i.visibleWrites,e);if(u!=null)return u;{const d=Kn(i.visibleWrites,e);if(uc(d))return n;if(n==null&&!ac(d,ce()))return null;{const f=n||K.EMPTY_NODE;return li(d,f)}}}else{const u=Kn(i.visibleWrites,e);if(!l&&uc(u))return n;if(!l&&n==null&&!ac(u,ce()))return null;{const d=function(g){return(g.visible||l)&&(!s||!~s.indexOf(g.writeId))&&(Wt(g.path,e)||Wt(e,g.path))},f=Tg(i.allWrites,d,e),m=n||K.EMPTY_NODE;return li(f,m)}}}function nS(i,e,n){let s=K.EMPTY_NODE;const l=Cr(i.visibleWrites,e);if(l)return l.isLeafNode()||l.forEachChild(Ae,(u,d)=>{s=s.updateImmediateChild(u,d)}),s;if(n){const u=Kn(i.visibleWrites,e);return n.forEachChild(Ae,(d,f)=>{const m=li(Kn(u,new ve(d)),f);s=s.updateImmediateChild(d,m)}),Kp(u).forEach(d=>{s=s.updateImmediateChild(d.name,d.node)}),s}else{const u=Kn(i.visibleWrites,e);return Kp(u).forEach(d=>{s=s.updateImmediateChild(d.name,d.node)}),s}}function rS(i,e,n,s,l){D(s||l,"Either existingEventSnap or existingServerSnap must exist");const u=Ve(e,n);if(ac(i.visibleWrites,u))return null;{const d=Kn(i.visibleWrites,u);return uc(d)?l.getChild(n):li(d,l.getChild(n))}}function iS(i,e,n,s){const l=Ve(e,n),u=Cr(i.visibleWrites,l);if(u!=null)return u;if(s.isCompleteForChild(n)){const d=Kn(i.visibleWrites,l);return li(d,s.getNode().getImmediateChild(n))}else return null}function sS(i,e){return Cr(i.visibleWrites,e)}function oS(i,e,n,s,l,u,d){let f;const m=Kn(i.visibleWrites,e),g=Cr(m,ce());if(g!=null)f=g;else if(n!=null)f=li(m,n);else return[];if(f=f.withIndex(d),!f.isEmpty()&&!f.isLeafNode()){const w=[],y=d.getCompare(),E=u?f.getReverseIteratorFrom(s,d):f.getIteratorFrom(s,d);let R=E.getNext();for(;R&&w.length<l;)y(R,s)!==0&&w.push(R),R=E.getNext();return w}else return[]}function lS(){return{visibleWrites:Ht.empty(),allWrites:[],lastWriteId:-1}}function dl(i,e,n,s){return kg(i.writeTree,i.treePath,e,n,s)}function Uc(i,e){return nS(i.writeTree,i.treePath,e)}function qp(i,e,n,s){return rS(i.writeTree,i.treePath,e,n,s)}function hl(i,e){return sS(i.writeTree,Ve(i.treePath,e))}function aS(i,e,n,s,l,u){return oS(i.writeTree,i.treePath,e,n,s,l,u)}function zc(i,e,n){return iS(i.writeTree,i.treePath,e,n)}function Rg(i,e){return Ng(Ve(i.treePath,e),i.writeTree)}function Ng(i,e){return{treePath:i,writeTree:e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uS{constructor(){this.changeMap=new Map}trackChildChange(e){const n=e.type,s=e.childName;D(n==="child_added"||n==="child_changed"||n==="child_removed","Only child changes supported for tracking"),D(s!==".priority","Only non-priority child changes can be tracked.");const l=this.changeMap.get(s);if(l){const u=l.type;if(n==="child_added"&&u==="child_removed")this.changeMap.set(s,ms(s,e.snapshotNode,l.snapshotNode));else if(n==="child_removed"&&u==="child_added")this.changeMap.delete(s);else if(n==="child_removed"&&u==="child_changed")this.changeMap.set(s,ps(s,l.oldSnap));else if(n==="child_changed"&&u==="child_added")this.changeMap.set(s,oi(s,e.snapshotNode));else if(n==="child_changed"&&u==="child_changed")this.changeMap.set(s,ms(s,e.snapshotNode,l.oldSnap));else throw ai("Illegal combination of changes: "+e+" occurred after "+l)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cS{getCompleteChild(e){return null}getChildAfterChild(e,n,s){return null}}const Pg=new cS;class jc{constructor(e,n,s=null){this.writes_=e,this.viewCache_=n,this.optCompleteServerCache_=s}getCompleteChild(e){const n=this.viewCache_.eventCache;if(n.isCompleteForChild(e))return n.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new Xn(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return zc(this.writes_,e,s)}}getChildAfterChild(e,n,s){const l=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:Er(this.viewCache_),u=aS(this.writes_,l,n,1,s,e);return u.length===0?null:u[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dS(i){return{filter:i}}function hS(i,e){D(e.eventCache.getNode().isIndexed(i.filter.getIndex()),"Event snap not indexed"),D(e.serverCache.getNode().isIndexed(i.filter.getIndex()),"Server snap not indexed")}function fS(i,e,n,s,l){const u=new uS;let d,f;if(n.type===Vt.OVERWRITE){const g=n;g.source.fromUser?d=cc(i,e,g.path,g.snap,s,l,u):(D(g.source.fromServer,"Unknown source."),f=g.source.tagged||e.serverCache.isFiltered()&&!ie(g.path),d=fl(i,e,g.path,g.snap,s,l,f,u))}else if(n.type===Vt.MERGE){const g=n;g.source.fromUser?d=mS(i,e,g.path,g.children,s,l,u):(D(g.source.fromServer,"Unknown source."),f=g.source.tagged||e.serverCache.isFiltered(),d=dc(i,e,g.path,g.children,s,l,f,u))}else if(n.type===Vt.ACK_USER_WRITE){const g=n;g.revert?d=vS(i,e,g.path,s,l,u):d=gS(i,e,g.path,g.affectedTree,s,l,u)}else if(n.type===Vt.LISTEN_COMPLETE)d=_S(i,e,n.path,s,u);else throw ai("Unknown operation type: "+n.type);const m=u.getChanges();return pS(e,d,m),{viewCache:d,changes:m}}function pS(i,e,n){const s=e.eventCache;if(s.isFullyInitialized()){const l=s.getNode().isLeafNode()||s.getNode().isEmpty(),u=cl(i);(n.length>0||!i.eventCache.isFullyInitialized()||l&&!s.getNode().equals(u)||!s.getNode().getPriority().equals(u.getPriority()))&&n.push(wg(cl(e)))}}function xg(i,e,n,s,l,u){const d=e.eventCache;if(hl(s,n)!=null)return e;{let f,m;if(ie(n))if(D(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const g=Er(e),w=g instanceof K?g:K.EMPTY_NODE,y=Uc(s,w);f=i.filter.updateFullNode(e.eventCache.getNode(),y,u)}else{const g=dl(s,Er(e));f=i.filter.updateFullNode(e.eventCache.getNode(),g,u)}else{const g=te(n);if(g===".priority"){D(Yn(n)===1,"Can't have a priority with additional path components");const w=d.getNode();m=e.serverCache.getNode();const y=qp(s,n,w,m);y!=null?f=i.filter.updatePriority(w,y):f=d.getNode()}else{const w=Ee(n);let y;if(d.isCompleteForChild(g)){m=e.serverCache.getNode();const E=qp(s,n,d.getNode(),m);E!=null?y=d.getNode().getImmediateChild(g).updateChild(w,E):y=d.getNode().getImmediateChild(g)}else y=zc(s,g,e.serverCache);y!=null?f=i.filter.updateChild(d.getNode(),g,y,w,l,u):f=d.getNode()}}return ls(e,f,d.isFullyInitialized()||ie(n),i.filter.filtersNodes())}}function fl(i,e,n,s,l,u,d,f){const m=e.serverCache;let g;const w=d?i.filter:i.filter.getIndexedFilter();if(ie(n))g=w.updateFullNode(m.getNode(),s,null);else if(w.filtersNodes()&&!m.isFiltered()){const R=m.getNode().updateChild(n,s);g=w.updateFullNode(m.getNode(),R,null)}else{const R=te(n);if(!m.isCompleteForPath(n)&&Yn(n)>1)return e;const L=Ee(n),H=m.getNode().getImmediateChild(R).updateChild(L,s);R===".priority"?g=w.updatePriority(m.getNode(),H):g=w.updateChild(m.getNode(),R,H,L,Pg,null)}const y=Cg(e,g,m.isFullyInitialized()||ie(n),w.filtersNodes()),E=new jc(l,y,u);return xg(i,y,n,l,E,f)}function cc(i,e,n,s,l,u,d){const f=e.eventCache;let m,g;const w=new jc(l,e,u);if(ie(n))g=i.filter.updateFullNode(e.eventCache.getNode(),s,d),m=ls(e,g,!0,i.filter.filtersNodes());else{const y=te(n);if(y===".priority")g=i.filter.updatePriority(e.eventCache.getNode(),s),m=ls(e,g,f.isFullyInitialized(),f.isFiltered());else{const E=Ee(n),R=f.getNode().getImmediateChild(y);let L;if(ie(E))L=s;else{const z=w.getCompleteChild(y);z!=null?dg(E)===".priority"&&z.getChild(fg(E)).isEmpty()?L=z:L=z.updateChild(E,s):L=K.EMPTY_NODE}if(R.equals(L))m=e;else{const z=i.filter.updateChild(f.getNode(),y,L,E,w,d);m=ls(e,z,f.isFullyInitialized(),i.filter.filtersNodes())}}}return m}function Qp(i,e){return i.eventCache.isCompleteForChild(e)}function mS(i,e,n,s,l,u,d){let f=e;return s.foreach((m,g)=>{const w=Ve(n,m);Qp(e,te(w))&&(f=cc(i,f,w,g,l,u,d))}),s.foreach((m,g)=>{const w=Ve(n,m);Qp(e,te(w))||(f=cc(i,f,w,g,l,u,d))}),f}function Yp(i,e,n){return n.foreach((s,l)=>{e=e.updateChild(s,l)}),e}function dc(i,e,n,s,l,u,d,f){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let m=e,g;ie(n)?g=s:g=new Ie(null).setTree(n,s);const w=e.serverCache.getNode();return g.children.inorderTraversal((y,E)=>{if(w.hasChild(y)){const R=e.serverCache.getNode().getImmediateChild(y),L=Yp(i,R,E);m=fl(i,m,new ve(y),L,l,u,d,f)}}),g.children.inorderTraversal((y,E)=>{const R=!e.serverCache.isCompleteForChild(y)&&E.value===null;if(!w.hasChild(y)&&!R){const L=e.serverCache.getNode().getImmediateChild(y),z=Yp(i,L,E);m=fl(i,m,new ve(y),z,l,u,d,f)}}),m}function gS(i,e,n,s,l,u,d){if(hl(l,n)!=null)return e;const f=e.serverCache.isFiltered(),m=e.serverCache;if(s.value!=null){if(ie(n)&&m.isFullyInitialized()||m.isCompleteForPath(n))return fl(i,e,n,m.getNode().getChild(n),l,u,f,d);if(ie(n)){let g=new Ie(null);return m.getNode().forEachChild(Zr,(w,y)=>{g=g.set(new ve(w),y)}),dc(i,e,n,g,l,u,f,d)}else return e}else{let g=new Ie(null);return s.foreach((w,y)=>{const E=Ve(n,w);m.isCompleteForPath(E)&&(g=g.set(w,m.getNode().getChild(E)))}),dc(i,e,n,g,l,u,f,d)}}function _S(i,e,n,s,l){const u=e.serverCache,d=Cg(e,u.getNode(),u.isFullyInitialized()||ie(n),u.isFiltered());return xg(i,d,n,s,Pg,l)}function vS(i,e,n,s,l,u){let d;if(hl(s,n)!=null)return e;{const f=new jc(s,e,l),m=e.eventCache.getNode();let g;if(ie(n)||te(n)===".priority"){let w;if(e.serverCache.isFullyInitialized())w=dl(s,Er(e));else{const y=e.serverCache.getNode();D(y instanceof K,"serverChildren would be complete if leaf node"),w=Uc(s,y)}w=w,g=i.filter.updateFullNode(m,w,u)}else{const w=te(n);let y=zc(s,w,e.serverCache);y==null&&e.serverCache.isCompleteForChild(w)&&(y=m.getImmediateChild(w)),y!=null?g=i.filter.updateChild(m,w,y,Ee(n),f,u):e.eventCache.getNode().hasChild(w)?g=i.filter.updateChild(m,w,K.EMPTY_NODE,Ee(n),f,u):g=m,g.isEmpty()&&e.serverCache.isFullyInitialized()&&(d=dl(s,Er(e)),d.isLeafNode()&&(g=i.filter.updateFullNode(g,d,u)))}return d=e.serverCache.isFullyInitialized()||hl(s,ce())!=null,ls(e,g,d,i.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yS{constructor(e,n){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,l=new Lc(s.getIndex()),u=UE(s);this.processor_=dS(u);const d=n.serverCache,f=n.eventCache,m=l.updateFullNode(K.EMPTY_NODE,d.getNode(),null),g=u.updateFullNode(K.EMPTY_NODE,f.getNode(),null),w=new Xn(m,d.isFullyInitialized(),l.filtersNodes()),y=new Xn(g,f.isFullyInitialized(),u.filtersNodes());this.viewCache_=Tl(y,w),this.eventGenerator_=new BE(this.query_)}get query(){return this.query_}}function wS(i){return i.viewCache_.serverCache.getNode()}function ES(i){return cl(i.viewCache_)}function SS(i,e){const n=Er(i.viewCache_);return n&&(i.query._queryParams.loadsAllData()||!ie(e)&&!n.getImmediateChild(te(e)).isEmpty())?n.getChild(e):null}function Xp(i){return i.eventRegistrations_.length===0}function CS(i,e){i.eventRegistrations_.push(e)}function Jp(i,e,n){const s=[];if(n){D(e==null,"A cancel should cancel all event registrations.");const l=i.query._path;i.eventRegistrations_.forEach(u=>{const d=u.createCancelEvent(n,l);d&&s.push(d)})}if(e){let l=[];for(let u=0;u<i.eventRegistrations_.length;++u){const d=i.eventRegistrations_[u];if(!d.matches(e))l.push(d);else if(e.hasAnyCallback()){l=l.concat(i.eventRegistrations_.slice(u+1));break}}i.eventRegistrations_=l}else i.eventRegistrations_=[];return s}function Zp(i,e,n,s){e.type===Vt.MERGE&&e.source.queryId!==null&&(D(Er(i.viewCache_),"We should always have a full cache before handling merges"),D(cl(i.viewCache_),"Missing event cache, even though we have a server cache"));const l=i.viewCache_,u=fS(i.processor_,l,e,n,s);return hS(i.processor_,u.viewCache),D(u.viewCache.serverCache.isFullyInitialized()||!l.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),i.viewCache_=u.viewCache,Og(i,u.changes,u.viewCache.eventCache.getNode(),null)}function IS(i,e){const n=i.viewCache_.eventCache,s=[];return n.getNode().isLeafNode()||n.getNode().forEachChild(Ae,(u,d)=>{s.push(oi(u,d))}),n.isFullyInitialized()&&s.push(wg(n.getNode())),Og(i,s,n.getNode(),e)}function Og(i,e,n,s){const l=s?[s]:i.eventRegistrations_;return GE(i.eventGenerator_,e,n,l)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let pl;class Ag{constructor(){this.views=new Map}}function TS(i){D(!pl,"__referenceConstructor has already been defined"),pl=i}function kS(){return D(pl,"Reference.ts has not been loaded"),pl}function RS(i){return i.views.size===0}function Wc(i,e,n,s){const l=e.source.queryId;if(l!==null){const u=i.views.get(l);return D(u!=null,"SyncTree gave us an op for an invalid query."),Zp(u,e,n,s)}else{let u=[];for(const d of i.views.values())u=u.concat(Zp(d,e,n,s));return u}}function Dg(i,e,n,s,l){const u=e._queryIdentifier,d=i.views.get(u);if(!d){let f=dl(n,l?s:null),m=!1;f?m=!0:s instanceof K?(f=Uc(n,s),m=!1):(f=K.EMPTY_NODE,m=!1);const g=Tl(new Xn(f,m,!1),new Xn(s,l,!1));return new yS(e,g)}return d}function NS(i,e,n,s,l,u){const d=Dg(i,e,s,l,u);return i.views.has(e._queryIdentifier)||i.views.set(e._queryIdentifier,d),CS(d,n),IS(d,n)}function PS(i,e,n,s){const l=e._queryIdentifier,u=[];let d=[];const f=Jn(i);if(l==="default")for(const[m,g]of i.views.entries())d=d.concat(Jp(g,n,s)),Xp(g)&&(i.views.delete(m),g.query._queryParams.loadsAllData()||u.push(g.query));else{const m=i.views.get(l);m&&(d=d.concat(Jp(m,n,s)),Xp(m)&&(i.views.delete(l),m.query._queryParams.loadsAllData()||u.push(m.query)))}return f&&!Jn(i)&&u.push(new(kS())(e._repo,e._path)),{removed:u,events:d}}function Lg(i){const e=[];for(const n of i.views.values())n.query._queryParams.loadsAllData()||e.push(n);return e}function qn(i,e){let n=null;for(const s of i.views.values())n=n||SS(s,e);return n}function Mg(i,e){if(e._queryParams.loadsAllData())return Rl(i);{const s=e._queryIdentifier;return i.views.get(s)}}function bg(i,e){return Mg(i,e)!=null}function Jn(i){return Rl(i)!=null}function Rl(i){for(const e of i.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ml;function xS(i){D(!ml,"__referenceConstructor has already been defined"),ml=i}function OS(){return D(ml,"Reference.ts has not been loaded"),ml}let AS=1;class em{constructor(e){this.listenProvider_=e,this.syncPointTree_=new Ie(null),this.pendingWriteTree_=lS(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function Fg(i,e,n,s,l){return YE(i.pendingWriteTree_,e,n,s,l),l?Ns(i,new wr(Sg(),e,n)):[]}function _r(i,e,n=!1){const s=XE(i.pendingWriteTree_,e);if(JE(i.pendingWriteTree_,e)){let u=new Ie(null);return s.snap!=null?u=u.set(ce(),!0):wt(s.children,d=>{u=u.set(new ve(d),!0)}),Ns(i,new ul(s.path,u,n))}else return[]}function Rs(i,e,n){return Ns(i,new wr(bc(),e,n))}function DS(i,e,n){const s=Ie.fromObject(n);return Ns(i,new vs(bc(),e,s))}function LS(i,e){return Ns(i,new _s(bc(),e))}function MS(i,e,n){const s=Hc(i,n);if(s){const l=$c(s),u=l.path,d=l.queryId,f=at(u,e),m=new _s(Fc(d),f);return Bc(i,u,m)}else return[]}function gl(i,e,n,s,l=!1){const u=e._path,d=i.syncPointTree_.get(u);let f=[];if(d&&(e._queryIdentifier==="default"||bg(d,e))){const m=PS(d,e,n,s);RS(d)&&(i.syncPointTree_=i.syncPointTree_.remove(u));const g=m.removed;if(f=m.events,!l){const w=g.findIndex(E=>E._queryParams.loadsAllData())!==-1,y=i.syncPointTree_.findOnPath(u,(E,R)=>Jn(R));if(w&&!y){const E=i.syncPointTree_.subtree(u);if(!E.isEmpty()){const R=US(E);for(let L=0;L<R.length;++L){const z=R[L],H=z.query,de=Wg(i,z);i.listenProvider_.startListening(us(H),ys(i,H),de.hashFn,de.onComplete)}}}!y&&g.length>0&&!s&&(w?i.listenProvider_.stopListening(us(e),null):g.forEach(E=>{const R=i.queryToTagMap.get(Nl(E));i.listenProvider_.stopListening(us(E),R)}))}zS(i,g)}return f}function Ug(i,e,n,s){const l=Hc(i,s);if(l!=null){const u=$c(l),d=u.path,f=u.queryId,m=at(d,e),g=new wr(Fc(f),m,n);return Bc(i,d,g)}else return[]}function bS(i,e,n,s){const l=Hc(i,s);if(l){const u=$c(l),d=u.path,f=u.queryId,m=at(d,e),g=Ie.fromObject(n),w=new vs(Fc(f),m,g);return Bc(i,d,w)}else return[]}function hc(i,e,n,s=!1){const l=e._path;let u=null,d=!1;i.syncPointTree_.foreachOnPath(l,(E,R)=>{const L=at(E,l);u=u||qn(R,L),d=d||Jn(R)});let f=i.syncPointTree_.get(l);f?(d=d||Jn(f),u=u||qn(f,ce())):(f=new Ag,i.syncPointTree_=i.syncPointTree_.set(l,f));let m;u!=null?m=!0:(m=!1,u=K.EMPTY_NODE,i.syncPointTree_.subtree(l).foreachChild((R,L)=>{const z=qn(L,ce());z&&(u=u.updateImmediateChild(R,z))}));const g=bg(f,e);if(!g&&!e._queryParams.loadsAllData()){const E=Nl(e);D(!i.queryToTagMap.has(E),"View does not exist, but we have a tag");const R=jS();i.queryToTagMap.set(E,R),i.tagToQueryMap.set(R,E)}const w=kl(i.pendingWriteTree_,l);let y=NS(f,e,n,w,u,m);if(!g&&!d&&!s){const E=Mg(f,e);y=y.concat(WS(i,e,E))}return y}function Vc(i,e,n){const l=i.pendingWriteTree_,u=i.syncPointTree_.findOnPath(e,(d,f)=>{const m=at(d,e),g=qn(f,m);if(g)return g});return kg(l,e,u,n,!0)}function FS(i,e){const n=e._path;let s=null;i.syncPointTree_.foreachOnPath(n,(g,w)=>{const y=at(g,n);s=s||qn(w,y)});let l=i.syncPointTree_.get(n);l?s=s||qn(l,ce()):(l=new Ag,i.syncPointTree_=i.syncPointTree_.set(n,l));const u=s!=null,d=u?new Xn(s,!0,!1):null,f=kl(i.pendingWriteTree_,e._path),m=Dg(l,e,f,u?d.getNode():K.EMPTY_NODE,u);return ES(m)}function Ns(i,e){return zg(e,i.syncPointTree_,null,kl(i.pendingWriteTree_,ce()))}function zg(i,e,n,s){if(ie(i.path))return jg(i,e,n,s);{const l=e.get(ce());n==null&&l!=null&&(n=qn(l,ce()));let u=[];const d=te(i.path),f=i.operationForChild(d),m=e.children.get(d);if(m&&f){const g=n?n.getImmediateChild(d):null,w=Rg(s,d);u=u.concat(zg(f,m,g,w))}return l&&(u=u.concat(Wc(l,i,s,n))),u}}function jg(i,e,n,s){const l=e.get(ce());n==null&&l!=null&&(n=qn(l,ce()));let u=[];return e.children.inorderTraversal((d,f)=>{const m=n?n.getImmediateChild(d):null,g=Rg(s,d),w=i.operationForChild(d);w&&(u=u.concat(jg(w,f,m,g)))}),l&&(u=u.concat(Wc(l,i,s,n))),u}function Wg(i,e){const n=e.query,s=ys(i,n);return{hashFn:()=>(wS(e)||K.EMPTY_NODE).hash(),onComplete:l=>{if(l==="ok")return s?MS(i,n._path,s):LS(i,n._path);{const u=Fw(l,n);return gl(i,n,null,u)}}}}function ys(i,e){const n=Nl(e);return i.queryToTagMap.get(n)}function Nl(i){return i._path.toString()+"$"+i._queryIdentifier}function Hc(i,e){return i.tagToQueryMap.get(e)}function $c(i){const e=i.indexOf("$");return D(e!==-1&&e<i.length-1,"Bad queryKey."),{queryId:i.substr(e+1),path:new ve(i.substr(0,e))}}function Bc(i,e,n){const s=i.syncPointTree_.get(e);D(s,"Missing sync point for query tag that we're tracking");const l=kl(i.pendingWriteTree_,e);return Wc(s,n,l,null)}function US(i){return i.fold((e,n,s)=>{if(n&&Jn(n))return[Rl(n)];{let l=[];return n&&(l=Lg(n)),wt(s,(u,d)=>{l=l.concat(d)}),l}})}function us(i){return i._queryParams.loadsAllData()&&!i._queryParams.isDefault()?new(OS())(i._repo,i._path):i}function zS(i,e){for(let n=0;n<e.length;++n){const s=e[n];if(!s._queryParams.loadsAllData()){const l=Nl(s),u=i.queryToTagMap.get(l);i.queryToTagMap.delete(l),i.tagToQueryMap.delete(u)}}}function jS(){return AS++}function WS(i,e,n){const s=e._path,l=ys(i,e),u=Wg(i,n),d=i.listenProvider_.startListening(us(e),l,u.hashFn,u.onComplete),f=i.syncPointTree_.subtree(s);if(l)D(!Jn(f.value),"If we're adding a query, it shouldn't be shadowed");else{const m=f.fold((g,w,y)=>{if(!ie(g)&&w&&Jn(w))return[Rl(w).query];{let E=[];return w&&(E=E.concat(Lg(w).map(R=>R.query))),wt(y,(R,L)=>{E=E.concat(L)}),E}});for(let g=0;g<m.length;++g){const w=m[g];i.listenProvider_.stopListening(us(w),ys(i,w))}}return d}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gc{constructor(e){this.node_=e}getImmediateChild(e){const n=this.node_.getImmediateChild(e);return new Gc(n)}node(){return this.node_}}class Kc{constructor(e,n){this.syncTree_=e,this.path_=n}getImmediateChild(e){const n=Ve(this.path_,e);return new Kc(this.syncTree_,n)}node(){return Vc(this.syncTree_,this.path_)}}const VS=function(i){return i=i||{},i.timestamp=i.timestamp||new Date().getTime(),i},tm=function(i,e,n){if(!i||typeof i!="object")return i;if(D(".sv"in i,"Unexpected leaf node or priority contents"),typeof i[".sv"]=="string")return HS(i[".sv"],e,n);if(typeof i[".sv"]=="object")return $S(i[".sv"],e);D(!1,"Unexpected server value: "+JSON.stringify(i,null,2))},HS=function(i,e,n){switch(i){case"timestamp":return n.timestamp;default:D(!1,"Unexpected server value: "+i)}},$S=function(i,e,n){i.hasOwnProperty("increment")||D(!1,"Unexpected server value: "+JSON.stringify(i,null,2));const s=i.increment;typeof s!="number"&&D(!1,"Unexpected increment value: "+s);const l=e.node();if(D(l!==null&&typeof l<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!l.isLeafNode())return s;const d=l.getValue();return typeof d!="number"?s:d+s},BS=function(i,e,n,s){return qc(e,new Kc(n,i),s)},Vg=function(i,e,n){return qc(i,new Gc(e),n)};function qc(i,e,n){const s=i.getPriority().val(),l=tm(s,e.getImmediateChild(".priority"),n);let u;if(i.isLeafNode()){const d=i,f=tm(d.getValue(),e,n);return f!==d.getValue()||l!==d.getPriority().val()?new Ge(f,qe(l)):i}else{const d=i;return u=d,l!==d.getPriority().val()&&(u=u.updatePriority(new Ge(l))),d.forEachChild(Ae,(f,m)=>{const g=qc(m,e.getImmediateChild(f),n);g!==m&&(u=u.updateImmediateChild(f,g))}),u}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qc{constructor(e="",n=null,s={children:{},childCount:0}){this.name=e,this.parent=n,this.node=s}}function Yc(i,e){let n=e instanceof ve?e:new ve(e),s=i,l=te(n);for(;l!==null;){const u=ri(s.node.children,l)||{children:{},childCount:0};s=new Qc(l,s,u),n=Ee(n),l=te(n)}return s}function fi(i){return i.node.value}function Hg(i,e){i.node.value=e,fc(i)}function $g(i){return i.node.childCount>0}function GS(i){return fi(i)===void 0&&!$g(i)}function Pl(i,e){wt(i.node.children,(n,s)=>{e(new Qc(n,i,s))})}function Bg(i,e,n,s){n&&e(i),Pl(i,l=>{Bg(l,e,!0)})}function KS(i,e,n){let s=i.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function Ps(i){return new ve(i.parent===null?i.name:Ps(i.parent)+"/"+i.name)}function fc(i){i.parent!==null&&qS(i.parent,i.name,i)}function qS(i,e,n){const s=GS(n),l=vn(i.node.children,e);s&&l?(delete i.node.children[e],i.node.childCount--,fc(i)):!s&&!l&&(i.node.children[e]=n.node,i.node.childCount++,fc(i))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const QS=/[\[\].#$\/\u0000-\u001F\u007F]/,YS=/[\[\].#$\u0000-\u001F\u007F]/,Gu=10*1024*1024,Gg=function(i){return typeof i=="string"&&i.length!==0&&!QS.test(i)},Kg=function(i){return typeof i=="string"&&i.length!==0&&!YS.test(i)},XS=function(i){return i&&(i=i.replace(/^\/*\.info(\/|$)/,"/")),Kg(i)},JS=function(i,e,n,s){Xc(Cc(i,"value"),e,n)},Xc=function(i,e,n){const s=n instanceof ve?new gE(n,i):n;if(e===void 0)throw new Error(i+"contains undefined "+mr(s));if(typeof e=="function")throw new Error(i+"contains a function "+mr(s)+" with contents = "+e.toString());if($m(e))throw new Error(i+"contains "+e.toString()+" "+mr(s));if(typeof e=="string"&&e.length>Gu/3&&Cl(e)>Gu)throw new Error(i+"contains a string greater than "+Gu+" utf8 bytes "+mr(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let l=!1,u=!1;if(wt(e,(d,f)=>{if(d===".value")l=!0;else if(d!==".priority"&&d!==".sv"&&(u=!0,!Gg(d)))throw new Error(i+" contains an invalid key ("+d+") "+mr(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);_E(s,d),Xc(i,f,s),vE(s)}),l&&u)throw new Error(i+' contains ".value" child '+mr(s)+" in addition to actual children.")}},qg=function(i,e,n,s){if(!Kg(n))throw new Error(Cc(i,e)+'was an invalid path = "'+n+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},ZS=function(i,e,n,s){n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),qg(i,e,n)},eC=function(i,e){if(te(e)===".info")throw new Error(i+" failed = Can't modify data under /.info/")},tC=function(i,e){const n=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!Gg(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||n.length!==0&&!XS(n))throw new Error(Cc(i,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nC{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function Jc(i,e){let n=null;for(let s=0;s<e.length;s++){const l=e[s],u=l.getPath();n!==null&&!Oc(u,n.path)&&(i.eventLists_.push(n),n=null),n===null&&(n={events:[],path:u}),n.events.push(l)}n&&i.eventLists_.push(n)}function Qg(i,e,n){Jc(i,n),Yg(i,s=>Oc(s,e))}function Jt(i,e,n){Jc(i,n),Yg(i,s=>Wt(s,e)||Wt(e,s))}function Yg(i,e){i.recursionDepth_++;let n=!0;for(let s=0;s<i.eventLists_.length;s++){const l=i.eventLists_[s];if(l){const u=l.path;e(u)?(rC(i.eventLists_[s]),i.eventLists_[s]=null):n=!1}}n&&(i.eventLists_=[]),i.recursionDepth_--}function rC(i){for(let e=0;e<i.events.length;e++){const n=i.events[e];if(n!==null){i.events[e]=null;const s=n.getEventRunner();ss&&it("event: "+n.toString()),hi(s)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iC="repo_interrupt",sC=25;class oC{constructor(e,n,s,l){this.repoInfo_=e,this.forceRestClient_=n,this.authTokenProvider_=s,this.appCheckProvider_=l,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new nC,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=al(),this.transactionQueueTree_=new Qc,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function lC(i,e,n){if(i.stats_=Pc(i.repoInfo_),i.forceRestClient_||Ww())i.server_=new ll(i.repoInfo_,(s,l,u,d)=>{nm(i,s,l,u,d)},i.authTokenProvider_,i.appCheckProvider_),setTimeout(()=>rm(i,!0),0);else{if(typeof n<"u"&&n!==null){if(typeof n!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{We(n)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}i.persistentConnection_=new fn(i.repoInfo_,e,(s,l,u,d)=>{nm(i,s,l,u,d)},s=>{rm(i,s)},s=>{uC(i,s)},i.authTokenProvider_,i.appCheckProvider_,n),i.server_=i.persistentConnection_}i.authTokenProvider_.addTokenChangeListener(s=>{i.server_.refreshAuthToken(s)}),i.appCheckProvider_.addTokenChangeListener(s=>{i.server_.refreshAppCheckToken(s.token)}),i.statsReporter_=Gw(i.repoInfo_,()=>new $E(i.stats_,i.server_)),i.infoData_=new zE,i.infoSyncTree_=new em({startListening:(s,l,u,d)=>{let f=[];const m=i.infoData_.getNode(s._path);return m.isEmpty()||(f=Rs(i.infoSyncTree_,s._path,m),setTimeout(()=>{d("ok")},0)),f},stopListening:()=>{}}),ed(i,"connected",!1),i.serverSyncTree_=new em({startListening:(s,l,u,d)=>(i.server_.listen(s,u,l,(f,m)=>{const g=d(f,m);Jt(i.eventQueue_,s._path,g)}),[]),stopListening:(s,l)=>{i.server_.unlisten(s,l)}})}function aC(i){const n=i.infoData_.getNode(new ve(".info/serverTimeOffset")).val()||0;return new Date().getTime()+n}function Zc(i){return VS({timestamp:aC(i)})}function nm(i,e,n,s,l){i.dataUpdateCount++;const u=new ve(e);n=i.interceptServerDataCallback_?i.interceptServerDataCallback_(e,n):n;let d=[];if(l)if(s){const m=tl(n,g=>qe(g));d=bS(i.serverSyncTree_,u,m,l)}else{const m=qe(n);d=Ug(i.serverSyncTree_,u,m,l)}else if(s){const m=tl(n,g=>qe(g));d=DS(i.serverSyncTree_,u,m)}else{const m=qe(n);d=Rs(i.serverSyncTree_,u,m)}let f=u;d.length>0&&(f=Ol(i,u)),Jt(i.eventQueue_,f,d)}function rm(i,e){ed(i,"connected",e),e===!1&&hC(i)}function uC(i,e){wt(e,(n,s)=>{ed(i,n,s)})}function ed(i,e,n){const s=new ve("/.info/"+e),l=qe(n);i.infoData_.updateSnapshot(s,l);const u=Rs(i.infoSyncTree_,s,l);Jt(i.eventQueue_,s,u)}function Xg(i){return i.nextWriteId_++}function cC(i,e,n){const s=FS(i.serverSyncTree_,e);return s!=null?Promise.resolve(s):i.server_.get(e).then(l=>{const u=qe(l).withIndex(e._queryParams.getIndex());hc(i.serverSyncTree_,e,n,!0);let d;if(e._queryParams.loadsAllData())d=Rs(i.serverSyncTree_,e._path,u);else{const f=ys(i.serverSyncTree_,e);d=Ug(i.serverSyncTree_,e._path,u,f)}return Jt(i.eventQueue_,e._path,d),gl(i.serverSyncTree_,e,n,null,!0),u},l=>(xl(i,"get for query "+We(e)+" failed: "+l),Promise.reject(new Error(l))))}function dC(i,e,n,s,l){xl(i,"set",{path:e.toString(),value:n,priority:s});const u=Zc(i),d=qe(n,s),f=Vc(i.serverSyncTree_,e),m=Vg(d,f,u),g=Xg(i),w=Fg(i.serverSyncTree_,e,m,g,!0);Jc(i.eventQueue_,w),i.server_.put(e.toString(),d.val(!0),(E,R)=>{const L=E==="ok";L||yt("set at "+e+" failed: "+E);const z=_r(i.serverSyncTree_,g,!L);Jt(i.eventQueue_,e,z),gC(i,l,E,R)});const y=n_(i,e);Ol(i,y),Jt(i.eventQueue_,y,[])}function hC(i){xl(i,"onDisconnectEvents");const e=Zc(i),n=al();lc(i.onDisconnect_,ce(),(l,u)=>{const d=BS(l,u,i.serverSyncTree_,e);Eg(n,l,d)});let s=[];lc(n,ce(),(l,u)=>{s=s.concat(Rs(i.serverSyncTree_,l,u));const d=n_(i,l);Ol(i,d)}),i.onDisconnect_=al(),Jt(i.eventQueue_,ce(),s)}function fC(i,e,n){let s;te(e._path)===".info"?s=hc(i.infoSyncTree_,e,n):s=hc(i.serverSyncTree_,e,n),Qg(i.eventQueue_,e._path,s)}function pC(i,e,n){let s;te(e._path)===".info"?s=gl(i.infoSyncTree_,e,n):s=gl(i.serverSyncTree_,e,n),Qg(i.eventQueue_,e._path,s)}function mC(i){i.persistentConnection_&&i.persistentConnection_.interrupt(iC)}function xl(i,...e){let n="";i.persistentConnection_&&(n=i.persistentConnection_.id+":"),it(n,...e)}function gC(i,e,n,s){e&&hi(()=>{if(n==="ok")e(null);else{const l=(n||"error").toUpperCase();let u=l;s&&(u+=": "+s);const d=new Error(u);d.code=l,e(d)}})}function Jg(i,e,n){return Vc(i.serverSyncTree_,e,n)||K.EMPTY_NODE}function td(i,e=i.transactionQueueTree_){if(e||Al(i,e),fi(e)){const n=e_(i,e);D(n.length>0,"Sending zero length transaction queue"),n.every(l=>l.status===0)&&_C(i,Ps(e),n)}else $g(e)&&Pl(e,n=>{td(i,n)})}function _C(i,e,n){const s=n.map(g=>g.currentWriteId),l=Jg(i,e,s);let u=l;const d=l.hash();for(let g=0;g<n.length;g++){const w=n[g];D(w.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),w.status=1,w.retryCount++;const y=at(e,w.path);u=u.updateChild(y,w.currentOutputSnapshotRaw)}const f=u.val(!0),m=e;i.server_.put(m.toString(),f,g=>{xl(i,"transaction put response",{path:m.toString(),status:g});let w=[];if(g==="ok"){const y=[];for(let E=0;E<n.length;E++)n[E].status=2,w=w.concat(_r(i.serverSyncTree_,n[E].currentWriteId)),n[E].onComplete&&y.push(()=>n[E].onComplete(null,!0,n[E].currentOutputSnapshotResolved)),n[E].unwatcher();Al(i,Yc(i.transactionQueueTree_,e)),td(i,i.transactionQueueTree_),Jt(i.eventQueue_,e,w);for(let E=0;E<y.length;E++)hi(y[E])}else{if(g==="datastale")for(let y=0;y<n.length;y++)n[y].status===3?n[y].status=4:n[y].status=0;else{yt("transaction at "+m.toString()+" failed: "+g);for(let y=0;y<n.length;y++)n[y].status=4,n[y].abortReason=g}Ol(i,e)}},d)}function Ol(i,e){const n=Zg(i,e),s=Ps(n),l=e_(i,n);return vC(i,l,s),s}function vC(i,e,n){if(e.length===0)return;const s=[];let l=[];const d=e.filter(f=>f.status===0).map(f=>f.currentWriteId);for(let f=0;f<e.length;f++){const m=e[f],g=at(n,m.path);let w=!1,y;if(D(g!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),m.status===4)w=!0,y=m.abortReason,l=l.concat(_r(i.serverSyncTree_,m.currentWriteId,!0));else if(m.status===0)if(m.retryCount>=sC)w=!0,y="maxretry",l=l.concat(_r(i.serverSyncTree_,m.currentWriteId,!0));else{const E=Jg(i,m.path,d);m.currentInputSnapshot=E;const R=e[f].update(E.val());if(R!==void 0){Xc("transaction failed: Data returned ",R,m.path);let L=qe(R);typeof R=="object"&&R!=null&&vn(R,".priority")||(L=L.updatePriority(E.getPriority()));const H=m.currentWriteId,de=Zc(i),_e=Vg(L,E,de);m.currentOutputSnapshotRaw=L,m.currentOutputSnapshotResolved=_e,m.currentWriteId=Xg(i),d.splice(d.indexOf(H),1),l=l.concat(Fg(i.serverSyncTree_,m.path,_e,m.currentWriteId,m.applyLocally)),l=l.concat(_r(i.serverSyncTree_,H,!0))}else w=!0,y="nodata",l=l.concat(_r(i.serverSyncTree_,m.currentWriteId,!0))}Jt(i.eventQueue_,n,l),l=[],w&&(e[f].status=2,(function(E){setTimeout(E,Math.floor(0))})(e[f].unwatcher),e[f].onComplete&&(y==="nodata"?s.push(()=>e[f].onComplete(null,!1,e[f].currentInputSnapshot)):s.push(()=>e[f].onComplete(new Error(y),!1,null))))}Al(i,i.transactionQueueTree_);for(let f=0;f<s.length;f++)hi(s[f]);td(i,i.transactionQueueTree_)}function Zg(i,e){let n,s=i.transactionQueueTree_;for(n=te(e);n!==null&&fi(s)===void 0;)s=Yc(s,n),e=Ee(e),n=te(e);return s}function e_(i,e){const n=[];return t_(i,e,n),n.sort((s,l)=>s.order-l.order),n}function t_(i,e,n){const s=fi(e);if(s)for(let l=0;l<s.length;l++)n.push(s[l]);Pl(e,l=>{t_(i,l,n)})}function Al(i,e){const n=fi(e);if(n){let s=0;for(let l=0;l<n.length;l++)n[l].status!==2&&(n[s]=n[l],s++);n.length=s,Hg(e,n.length>0?n:void 0)}Pl(e,s=>{Al(i,s)})}function n_(i,e){const n=Ps(Zg(i,e)),s=Yc(i.transactionQueueTree_,e);return KS(s,l=>{Ku(i,l)}),Ku(i,s),Bg(s,l=>{Ku(i,l)}),n}function Ku(i,e){const n=fi(e);if(n){const s=[];let l=[],u=-1;for(let d=0;d<n.length;d++)n[d].status===3||(n[d].status===1?(D(u===d-1,"All SENT items should be at beginning of queue."),u=d,n[d].status=3,n[d].abortReason="set"):(D(n[d].status===0,"Unexpected transaction status in abort"),n[d].unwatcher(),l=l.concat(_r(i.serverSyncTree_,n[d].currentWriteId,!0)),n[d].onComplete&&s.push(n[d].onComplete.bind(null,new Error("set"),!1,null))));u===-1?Hg(e,void 0):n.length=u+1,Jt(i.eventQueue_,Ps(e),l);for(let d=0;d<s.length;d++)hi(s[d])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yC(i){let e="";const n=i.split("/");for(let s=0;s<n.length;s++)if(n[s].length>0){let l=n[s];try{l=decodeURIComponent(l.replace(/\+/g," "))}catch{}e+="/"+l}return e}function wC(i){const e={};i.charAt(0)==="?"&&(i=i.substring(1));for(const n of i.split("&")){if(n.length===0)continue;const s=n.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):yt(`Invalid query segment '${n}' in query '${i}'`)}return e}const im=function(i,e){const n=EC(i),s=n.namespace;n.domain==="firebase.com"&&mn(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&n.domain!=="localhost"&&mn("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||Aw();const l=n.scheme==="ws"||n.scheme==="wss";return{repoInfo:new ng(n.host,n.secure,s,l,e,"",s!==n.subdomain),path:new ve(n.pathString)}},EC=function(i){let e="",n="",s="",l="",u="",d=!0,f="https",m=443;if(typeof i=="string"){let g=i.indexOf("//");g>=0&&(f=i.substring(0,g-1),i=i.substring(g+2));let w=i.indexOf("/");w===-1&&(w=i.length);let y=i.indexOf("?");y===-1&&(y=i.length),e=i.substring(0,Math.min(w,y)),w<y&&(l=yC(i.substring(w,y)));const E=wC(i.substring(Math.min(i.length,y)));g=e.indexOf(":"),g>=0?(d=f==="https"||f==="wss",m=parseInt(e.substring(g+1),10)):g=e.length;const R=e.slice(0,g);if(R.toLowerCase()==="localhost")n="localhost";else if(R.split(".").length<=2)n=R;else{const L=e.indexOf(".");s=e.substring(0,L).toLowerCase(),n=e.substring(L+1),u=s}"ns"in E&&(u=E.ns)}return{host:e,port:m,domain:n,subdomain:s,secure:d,scheme:f,pathString:l,namespace:u}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class SC{constructor(e,n,s,l){this.eventType=e,this.eventRegistration=n,this.snapshot=s,this.prevName=l}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+We(this.snapshot.exportVal())}}class CC{constructor(e,n,s){this.eventRegistration=e,this.error=n,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class r_{constructor(e,n){this.snapshotCallback=e,this.cancelCallback=n}onValue(e,n){this.snapshotCallback.call(null,e,n)}onCancel(e){return D(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nd{constructor(e,n,s,l){this._repo=e,this._path=n,this._queryParams=s,this._orderByCalled=l}get key(){return ie(this._path)?null:dg(this._path)}get ref(){return new yn(this._repo,this._path)}get _queryIdentifier(){const e=Hp(this._queryParams),n=Rc(e);return n==="{}"?"default":n}get _queryObject(){return Hp(this._queryParams)}isEqual(e){if(e=kt(e),!(e instanceof nd))return!1;const n=this._repo===e._repo,s=Oc(this._path,e._path),l=this._queryIdentifier===e._queryIdentifier;return n&&s&&l}toJSON(){return this.toString()}toString(){return this._repo.toString()+mE(this._path)}}class yn extends nd{constructor(e,n){super(e,n,new Mc,!1)}get parent(){const e=fg(this._path);return e===null?null:new yn(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class ws{constructor(e,n,s){this._node=e,this.ref=n,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const n=new ve(e),s=pc(this.ref,e);return new ws(this._node.getChild(n),s,Ae)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,l)=>e(new ws(l,pc(this.ref,s),Ae)))}hasChild(e){const n=new ve(e);return!this._node.getChild(n).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function qu(i,e){return i=kt(i),i._checkNotDeleted("ref"),e!==void 0?pc(i._root,e):i._root}function pc(i,e){return i=kt(i),te(i._path)===null?ZS("child","path",e):qg("child","path",e),new yn(i._repo,Ve(i._path,e))}function sm(i,e){i=kt(i),eC("set",i._path),JS("set",e,i._path);const n=new Sl;return dC(i._repo,i._path,e,null,n.wrapCallback(()=>{})),n.promise}function IC(i){i=kt(i);const e=new r_(()=>{}),n=new Dl(e);return cC(i._repo,i,n).then(s=>new ws(s,new yn(i._repo,i._path),i._queryParams.getIndex()))}class Dl{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,n){const s=n._queryParams.getIndex();return new SC("value",this,new ws(e.snapshotNode,new yn(n._repo,n._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,n){return this.callbackContext.hasCancelCallback?new CC(this,e,n):null}matches(e){return e instanceof Dl?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function TC(i,e,n,s,l){const u=new r_(n,void 0),d=new Dl(u);return fC(i._repo,i,d),()=>pC(i._repo,i,d)}function kC(i,e,n,s){return TC(i,"value",e)}TS(yn);xS(yn);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const RC="FIREBASE_DATABASE_EMULATOR_HOST",mc={};let NC=!1;function PC(i,e,n,s){i.repoInfo_=new ng(`${e}:${n}`,!1,i.repoInfo_.namespace,i.repoInfo_.webSocketOnly,i.repoInfo_.nodeAdmin,i.repoInfo_.persistenceKey,i.repoInfo_.includeNamespaceInQueryParams,!0),s&&(i.authTokenProvider_=s)}function xC(i,e,n,s,l){let u=s||i.options.databaseURL;u===void 0&&(i.options.projectId||mn("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),it("Using default host for project ",i.options.projectId),u=`${i.options.projectId}-default-rtdb.firebaseio.com`);let d=im(u,l),f=d.repoInfo,m;typeof process<"u"&&Tp&&(m=Tp[RC]),m?(u=`http://${m}?ns=${f.namespace}`,d=im(u,l),f=d.repoInfo):d.repoInfo.secure;const g=new Hw(i.name,i.options,e);tC("Invalid Firebase Database URL",d),ie(d.path)||mn("Database URL must point to the root of a Firebase Database (not including a child path).");const w=AC(f,i,g,new Vw(i.name,n));return new DC(w,i)}function OC(i,e){const n=mc[e];(!n||n[i.key]!==i)&&mn(`Database ${e}(${i.repoInfo_}) has already been deleted.`),mC(i),delete n[i.key]}function AC(i,e,n,s){let l=mc[e.name];l||(l={},mc[e.name]=l);let u=l[i.toURLString()];return u&&mn("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),u=new oC(i,NC,n,s),l[i.toURLString()]=u,u}class DC{constructor(e,n){this._repoInternal=e,this.app=n,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(lC(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new yn(this._repo,ce())),this._rootInternal}_delete(){return this._rootInternal!==null&&(OC(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&mn("Cannot call "+e+" on a deleted database.")}}function LC(i=Um(),e){const n=kc(i,"database").getImmediate({identifier:e});if(!n._instanceStarted){const s=Zy("database");s&&MC(n,...s)}return n}function MC(i,e,n,s={}){i=kt(i),i._checkNotDeleted("useEmulator"),i._instanceStarted&&mn("Cannot call useEmulator() after instance has already been initialized.");const l=i._repoInternal;let u;if(l.repoInfo_.nodeAdmin)s.mockUserToken&&mn('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),u=new qo(qo.OWNER);else if(s.mockUserToken){const d=typeof s.mockUserToken=="string"?s.mockUserToken:e0(s.mockUserToken,i.app.options.projectId);u=new qo(d)}PC(l,e,n,u)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bC(i){kw(ci),ii(new vr("database",(e,{instanceIdentifier:n})=>{const s=e.getProvider("app").getImmediate(),l=e.getProvider("auth-internal"),u=e.getProvider("app-check-internal");return xC(s,l,u,n)},"PUBLIC").setMultipleInstances(!0)),Gn(kp,Rp,i),Gn(kp,Rp,"esm2017")}fn.prototype.simpleListen=function(i,e){this.sendRequest("q",{p:i},e)};fn.prototype.echo=function(i,e){this.sendRequest("echo",{d:i},e)};bC();function rd(i,e){var n={};for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&e.indexOf(s)<0&&(n[s]=i[s]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var l=0,s=Object.getOwnPropertySymbols(i);l<s.length;l++)e.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(i,s[l])&&(n[s[l]]=i[s[l]]);return n}function i_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const FC=i_,s_=new Cs("auth","Firebase",i_());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _l=new Ic("@firebase/auth");function UC(i,...e){_l.logLevel<=ge.WARN&&_l.warn(`Auth (${ci}): ${i}`,...e)}function Qo(i,...e){_l.logLevel<=ge.ERROR&&_l.error(`Auth (${ci}): ${i}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gn(i,...e){throw id(i,...e)}function Yt(i,...e){return id(i,...e)}function o_(i,e,n){const s=Object.assign(Object.assign({},FC()),{[e]:n});return new Cs("auth","Firebase",s).create(e,{appName:i.name})}function Qn(i){return o_(i,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function id(i,...e){if(typeof i!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=i.name),i._errorFactory.create(n,...s)}return s_.create(i,...e)}function Y(i,e,...n){if(!i)throw id(e,...n)}function cn(i){const e="INTERNAL ASSERTION FAILED: "+i;throw Qo(e),new Error(e)}function _n(i,e){i||cn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gc(){var i;return typeof self<"u"&&((i=self.location)===null||i===void 0?void 0:i.href)||""}function zC(){return om()==="http:"||om()==="https:"}function om(){var i;return typeof self<"u"&&((i=self.location)===null||i===void 0?void 0:i.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jC(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(zC()||n0()||"connection"in navigator)?navigator.onLine:!0}function WC(){if(typeof navigator>"u")return null;const i=navigator;return i.languages&&i.languages[0]||i.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xs{constructor(e,n){this.shortDelay=e,this.longDelay=n,_n(n>e,"Short delay should be less than long delay!"),this.isMobile=Sc()||Dm()}get(){return jC()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sd(i,e){_n(i.emulator,"Emulator should always be set here");const{url:n}=i.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class l_{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;cn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;cn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;cn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const VC={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const HC=new xs(3e4,6e4);function Ll(i,e){return i.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:i.tenantId}):e}async function pi(i,e,n,s,l={}){return a_(i,l,async()=>{let u={},d={};s&&(e==="GET"?d=s:u={body:JSON.stringify(s)});const f=ui(Object.assign({key:i.config.apiKey},d)).slice(1),m=await i._getAdditionalHeaders();m["Content-Type"]="application/json",i.languageCode&&(m["X-Firebase-Locale"]=i.languageCode);const g=Object.assign({method:e,headers:m},u);return t0()||(g.referrerPolicy="no-referrer"),l_.fetch()(c_(i,i.config.apiHost,n,f),g)})}async function a_(i,e,n){i._canInitEmulator=!1;const s=Object.assign(Object.assign({},VC),e);try{const l=new $C(i),u=await Promise.race([n(),l.promise]);l.clearNetworkTimeout();const d=await u.json();if("needConfirmation"in d)throw Ko(i,"account-exists-with-different-credential",d);if(u.ok&&!("errorMessage"in d))return d;{const f=u.ok?d.errorMessage:d.error.message,[m,g]=f.split(" : ");if(m==="FEDERATED_USER_ID_ALREADY_LINKED")throw Ko(i,"credential-already-in-use",d);if(m==="EMAIL_EXISTS")throw Ko(i,"email-already-in-use",d);if(m==="USER_DISABLED")throw Ko(i,"user-disabled",d);const w=s[m]||m.toLowerCase().replace(/[_\s]+/g,"-");if(g)throw o_(i,w,g);gn(i,w)}}catch(l){if(l instanceof er)throw l;gn(i,"network-request-failed",{message:String(l)})}}async function u_(i,e,n,s,l={}){const u=await pi(i,e,n,s,l);return"mfaPendingCredential"in u&&gn(i,"multi-factor-auth-required",{_serverResponse:u}),u}function c_(i,e,n,s){const l=`${e}${n}?${s}`;return i.config.emulator?sd(i.config,l):`${i.config.apiScheme}://${l}`}class $C{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(Yt(this.auth,"network-request-failed")),HC.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function Ko(i,e,n){const s={appName:i.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const l=Yt(i,e,s);return l.customData._tokenResponse=n,l}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function BC(i,e){return pi(i,"POST","/v1/accounts:delete",e)}async function d_(i,e){return pi(i,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cs(i){if(i)try{const e=new Date(Number(i));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function GC(i,e=!1){const n=kt(i),s=await n.getIdToken(e),l=od(s);Y(l&&l.exp&&l.auth_time&&l.iat,n.auth,"internal-error");const u=typeof l.firebase=="object"?l.firebase:void 0,d=u==null?void 0:u.sign_in_provider;return{claims:l,token:s,authTime:cs(Qu(l.auth_time)),issuedAtTime:cs(Qu(l.iat)),expirationTime:cs(Qu(l.exp)),signInProvider:d||null,signInSecondFactor:(u==null?void 0:u.sign_in_second_factor)||null}}function Qu(i){return Number(i)*1e3}function od(i){const[e,n,s]=i.split(".");if(e===void 0||n===void 0||s===void 0)return Qo("JWT malformed, contained fewer than 3 sections"),null;try{const l=el(n);return l?JSON.parse(l):(Qo("Failed to decode base64 JWT payload"),null)}catch(l){return Qo("Caught error parsing JWT payload as JSON",l==null?void 0:l.toString()),null}}function lm(i){const e=od(i);return Y(e,"internal-error"),Y(typeof e.exp<"u","internal-error"),Y(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Es(i,e,n=!1){if(n)return e;try{return await e}catch(s){throw s instanceof er&&KC(s)&&i.auth.currentUser===i&&await i.auth.signOut(),s}}function KC({code:i}){return i==="auth/user-disabled"||i==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qC{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const l=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,l)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _c{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=cs(this.lastLoginAt),this.creationTime=cs(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vl(i){var e;const n=i.auth,s=await i.getIdToken(),l=await Es(i,d_(n,{idToken:s}));Y(l==null?void 0:l.users.length,n,"internal-error");const u=l.users[0];i._notifyReloadListener(u);const d=!((e=u.providerUserInfo)===null||e===void 0)&&e.length?h_(u.providerUserInfo):[],f=YC(i.providerData,d),m=i.isAnonymous,g=!(i.email&&u.passwordHash)&&!(f!=null&&f.length),w=m?g:!1,y={uid:u.localId,displayName:u.displayName||null,photoURL:u.photoUrl||null,email:u.email||null,emailVerified:u.emailVerified||!1,phoneNumber:u.phoneNumber||null,tenantId:u.tenantId||null,providerData:f,metadata:new _c(u.createdAt,u.lastLoginAt),isAnonymous:w};Object.assign(i,y)}async function QC(i){const e=kt(i);await vl(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function YC(i,e){return[...i.filter(s=>!e.some(l=>l.providerId===s.providerId)),...e]}function h_(i){return i.map(e=>{var{providerId:n}=e,s=rd(e,["providerId"]);return{providerId:n,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function XC(i,e){const n=await a_(i,{},async()=>{const s=ui({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:l,apiKey:u}=i.config,d=c_(i,l,"/v1/token",`key=${u}`),f=await i._getAdditionalHeaders();return f["Content-Type"]="application/x-www-form-urlencoded",l_.fetch()(d,{method:"POST",headers:f,body:s})});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function JC(i,e){return pi(i,"POST","/v2/accounts:revokeToken",Ll(i,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ei{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){Y(e.idToken,"internal-error"),Y(typeof e.idToken<"u","internal-error"),Y(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):lm(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){Y(e.length!==0,"internal-error");const n=lm(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(Y(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:l,expiresIn:u}=await XC(e,n);this.updateTokensAndExpiration(s,l,Number(u))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:l,expirationTime:u}=n,d=new ei;return s&&(Y(typeof s=="string","internal-error",{appName:e}),d.refreshToken=s),l&&(Y(typeof l=="string","internal-error",{appName:e}),d.accessToken=l),u&&(Y(typeof u=="number","internal-error",{appName:e}),d.expirationTime=u),d}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new ei,this.toJSON())}_performRefresh(){return cn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zn(i,e){Y(typeof i=="string"||typeof i>"u","internal-error",{appName:e})}class dn{constructor(e){var{uid:n,auth:s,stsTokenManager:l}=e,u=rd(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new qC(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=s,this.stsTokenManager=l,this.accessToken=l.accessToken,this.displayName=u.displayName||null,this.email=u.email||null,this.emailVerified=u.emailVerified||!1,this.phoneNumber=u.phoneNumber||null,this.photoURL=u.photoURL||null,this.isAnonymous=u.isAnonymous||!1,this.tenantId=u.tenantId||null,this.providerData=u.providerData?[...u.providerData]:[],this.metadata=new _c(u.createdAt||void 0,u.lastLoginAt||void 0)}async getIdToken(e){const n=await Es(this,this.stsTokenManager.getToken(this.auth,e));return Y(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return GC(this,e)}reload(){return QC(this)}_assign(e){this!==e&&(Y(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new dn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){Y(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await vl(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(an(this.auth.app))return Promise.reject(Qn(this.auth));const e=await this.getIdToken();return await Es(this,BC(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var s,l,u,d,f,m,g,w;const y=(s=n.displayName)!==null&&s!==void 0?s:void 0,E=(l=n.email)!==null&&l!==void 0?l:void 0,R=(u=n.phoneNumber)!==null&&u!==void 0?u:void 0,L=(d=n.photoURL)!==null&&d!==void 0?d:void 0,z=(f=n.tenantId)!==null&&f!==void 0?f:void 0,H=(m=n._redirectEventId)!==null&&m!==void 0?m:void 0,de=(g=n.createdAt)!==null&&g!==void 0?g:void 0,_e=(w=n.lastLoginAt)!==null&&w!==void 0?w:void 0,{uid:pe,emailVerified:se,isAnonymous:Fe,providerData:De,stsTokenManager:Le}=n;Y(pe&&Le,e,"internal-error");const Je=ei.fromJSON(this.name,Le);Y(typeof pe=="string",e,"internal-error"),zn(y,e.name),zn(E,e.name),Y(typeof se=="boolean",e,"internal-error"),Y(typeof Fe=="boolean",e,"internal-error"),zn(R,e.name),zn(L,e.name),zn(z,e.name),zn(H,e.name),zn(de,e.name),zn(_e,e.name);const ct=new dn({uid:pe,auth:e,email:E,emailVerified:se,displayName:y,isAnonymous:Fe,photoURL:L,phoneNumber:R,tenantId:z,stsTokenManager:Je,createdAt:de,lastLoginAt:_e});return De&&Array.isArray(De)&&(ct.providerData=De.map(st=>Object.assign({},st))),H&&(ct._redirectEventId=H),ct}static async _fromIdTokenResponse(e,n,s=!1){const l=new ei;l.updateFromServerResponse(n);const u=new dn({uid:n.localId,auth:e,stsTokenManager:l,isAnonymous:s});return await vl(u),u}static async _fromGetAccountInfoResponse(e,n,s){const l=n.users[0];Y(l.localId!==void 0,"internal-error");const u=l.providerUserInfo!==void 0?h_(l.providerUserInfo):[],d=!(l.email&&l.passwordHash)&&!(u!=null&&u.length),f=new ei;f.updateFromIdToken(s);const m=new dn({uid:l.localId,auth:e,stsTokenManager:f,isAnonymous:d}),g={uid:l.localId,displayName:l.displayName||null,photoURL:l.photoUrl||null,email:l.email||null,emailVerified:l.emailVerified||!1,phoneNumber:l.phoneNumber||null,tenantId:l.tenantId||null,providerData:u,metadata:new _c(l.createdAt,l.lastLoginAt),isAnonymous:!(l.email&&l.passwordHash)&&!(u!=null&&u.length)};return Object.assign(m,g),m}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const am=new Map;function hn(i){_n(i instanceof Function,"Expected a class definition");let e=am.get(i);return e?(_n(e instanceof i,"Instance stored in cache mismatched with class"),e):(e=new i,am.set(i,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class f_{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}f_.type="NONE";const um=f_;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yo(i,e,n){return`firebase:${i}:${e}:${n}`}class ti{constructor(e,n,s){this.persistence=e,this.auth=n,this.userKey=s;const{config:l,name:u}=this.auth;this.fullUserKey=Yo(this.userKey,l.apiKey,u),this.fullPersistenceKey=Yo("persistence",l.apiKey,u),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?dn._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,s="authUser"){if(!n.length)return new ti(hn(um),e,s);const l=(await Promise.all(n.map(async g=>{if(await g._isAvailable())return g}))).filter(g=>g);let u=l[0]||hn(um);const d=Yo(s,e.config.apiKey,e.name);let f=null;for(const g of n)try{const w=await g._get(d);if(w){const y=dn._fromJSON(e,w);g!==u&&(f=y),u=g;break}}catch{}const m=l.filter(g=>g._shouldAllowMigration);return!u._shouldAllowMigration||!m.length?new ti(u,e,s):(u=m[0],f&&await u._set(d,f.toJSON()),await Promise.all(n.map(async g=>{if(g!==u)try{await g._remove(d)}catch{}})),new ti(u,e,s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cm(i){const e=i.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(__(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(p_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(y_(e))return"Blackberry";if(w_(e))return"Webos";if(m_(e))return"Safari";if((e.includes("chrome/")||g_(e))&&!e.includes("edge/"))return"Chrome";if(v_(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=i.match(n);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function p_(i=ut()){return/firefox\//i.test(i)}function m_(i=ut()){const e=i.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function g_(i=ut()){return/crios\//i.test(i)}function __(i=ut()){return/iemobile/i.test(i)}function v_(i=ut()){return/android/i.test(i)}function y_(i=ut()){return/blackberry/i.test(i)}function w_(i=ut()){return/webos/i.test(i)}function ld(i=ut()){return/iphone|ipad|ipod/i.test(i)||/macintosh/i.test(i)&&/mobile/i.test(i)}function ZC(i=ut()){var e;return ld(i)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function eI(){return r0()&&document.documentMode===10}function E_(i=ut()){return ld(i)||v_(i)||w_(i)||y_(i)||/windows phone/i.test(i)||__(i)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function S_(i,e=[]){let n;switch(i){case"Browser":n=cm(ut());break;case"Worker":n=`${cm(ut())}-${i}`;break;default:n=i}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${ci}/${s}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tI{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=u=>new Promise((d,f)=>{try{const m=e(u);d(m)}catch(m){f(m)}});s.onAbort=n,this.queue.push(s);const l=this.queue.length-1;return()=>{this.queue[l]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const l of n)try{l()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function nI(i,e={}){return pi(i,"GET","/v2/passwordPolicy",Ll(i,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rI=6;class iI{constructor(e){var n,s,l,u;const d=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=d.minPasswordLength)!==null&&n!==void 0?n:rI,d.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=d.maxPasswordLength),d.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=d.containsLowercaseCharacter),d.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=d.containsUppercaseCharacter),d.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=d.containsNumericCharacter),d.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=d.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(l=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&l!==void 0?l:"",this.forceUpgradeOnSignin=(u=e.forceUpgradeOnSignin)!==null&&u!==void 0?u:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,s,l,u,d,f;const m={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,m),this.validatePasswordCharacterOptions(e,m),m.isValid&&(m.isValid=(n=m.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),m.isValid&&(m.isValid=(s=m.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),m.isValid&&(m.isValid=(l=m.containsLowercaseLetter)!==null&&l!==void 0?l:!0),m.isValid&&(m.isValid=(u=m.containsUppercaseLetter)!==null&&u!==void 0?u:!0),m.isValid&&(m.isValid=(d=m.containsNumericCharacter)!==null&&d!==void 0?d:!0),m.isValid&&(m.isValid=(f=m.containsNonAlphanumericCharacter)!==null&&f!==void 0?f:!0),m}validatePasswordLengthOptions(e,n){const s=this.customStrengthOptions.minPasswordLength,l=this.customStrengthOptions.maxPasswordLength;s&&(n.meetsMinPasswordLength=e.length>=s),l&&(n.meetsMaxPasswordLength=e.length<=l)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let s;for(let l=0;l<e.length;l++)s=e.charAt(l),this.updatePasswordCharacterOptionsStatuses(n,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,n,s,l,u){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=l)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=u))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sI{constructor(e,n,s,l){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=l,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new dm(this),this.idTokenSubscription=new dm(this),this.beforeStateQueue=new tI(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=s_,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=l.sdkClientVersion}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=hn(n)),this._initializationPromise=this.queue(async()=>{var s,l;if(!this._deleted&&(this.persistenceManager=await ti.create(this,e),!this._deleted)){if(!((s=this._popupRedirectResolver)===null||s===void 0)&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((l=this.currentUser)===null||l===void 0?void 0:l.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await d_(this,{idToken:e}),s=await dn._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(s)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(an(this.app)){const d=this.app.settings.authIdToken;return d?new Promise(f=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(d).then(f,f))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let l=s,u=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const d=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,f=l==null?void 0:l._redirectEventId,m=await this.tryRedirectSignIn(e);(!d||d===f)&&(m!=null&&m.user)&&(l=m.user,u=!0)}if(!l)return this.directlySetCurrentUser(null);if(!l._redirectEventId){if(u)try{await this.beforeStateQueue.runMiddleware(l)}catch(d){l=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(d))}return l?this.reloadAndSetCurrentUserOrClear(l):this.directlySetCurrentUser(null)}return Y(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===l._redirectEventId?this.directlySetCurrentUser(l):this.reloadAndSetCurrentUserOrClear(l)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await vl(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=WC()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(an(this.app))return Promise.reject(Qn(this));const n=e?kt(e):null;return n&&Y(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&Y(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return an(this.app)?Promise.reject(Qn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return an(this.app)?Promise.reject(Qn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(hn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await nI(this),n=new iI(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new Cs("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(s.tenantId=this.tenantId),await JC(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&hn(e)||this._popupRedirectResolver;Y(n,this,"argument-error"),this.redirectPersistenceManager=await ti.create(this,[hn(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,l){if(this._deleted)return()=>{};const u=typeof n=="function"?n:n.next.bind(n);let d=!1;const f=this._isInitialized?Promise.resolve():this._initializationPromise;if(Y(f,this,"internal-error"),f.then(()=>{d||u(this.currentUser)}),typeof n=="function"){const m=e.addObserver(n,s,l);return()=>{d=!0,m()}}else{const m=e.addObserver(n);return()=>{d=!0,m()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return Y(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=S_(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(n["X-Firebase-Client"]=s);const l=await this._getAppCheckToken();return l&&(n["X-Firebase-AppCheck"]=l),n}async _getAppCheckToken(){var e;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n!=null&&n.error&&UC(`Error while retrieving App Check token: ${n.error}`),n==null?void 0:n.token}}function Ml(i){return kt(i)}class dm{constructor(e){this.auth=e,this.observer=null,this.addObserver=f0(n=>this.observer=n)}get next(){return Y(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ad={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function oI(i){ad=i}function lI(i){return ad.loadJS(i)}function aI(){return ad.gapiScript}function uI(i){return`__${i}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cI(i,e){const n=kc(i,"auth");if(n.isInitialized()){const l=n.getImmediate(),u=n.getOptions();if(nl(u,e??{}))return l;gn(l,"already-initialized")}return n.initialize({options:e})}function dI(i,e){const n=(e==null?void 0:e.persistence)||[],s=(Array.isArray(n)?n:[n]).map(hn);e!=null&&e.errorMap&&i._updateErrorMap(e.errorMap),i._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function hI(i,e,n){const s=Ml(i);Y(s._canInitEmulator,s,"emulator-config-failed"),Y(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const l=!1,u=C_(e),{host:d,port:f}=fI(e),m=f===null?"":`:${f}`;s.config.emulator={url:`${u}//${d}${m}/`},s.settings.appVerificationDisabledForTesting=!0,s.emulatorConfig=Object.freeze({host:d,port:f,protocol:u.replace(":",""),options:Object.freeze({disableWarnings:l})}),pI()}function C_(i){const e=i.indexOf(":");return e<0?"":i.substr(0,e+1)}function fI(i){const e=C_(i),n=/(\/\/)?([^?#/]+)/.exec(i.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",l=/^(\[[^\]]+\])(:|$)/.exec(s);if(l){const u=l[1];return{host:u,port:hm(s.substr(u.length+1))}}else{const[u,d]=s.split(":");return{host:u,port:hm(d)}}}function hm(i){if(!i)return null;const e=Number(i);return isNaN(e)?null:e}function pI(){function i(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",i):i())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class I_{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return cn("not implemented")}_getIdTokenResponse(e){return cn("not implemented")}_linkToIdToken(e,n){return cn("not implemented")}_getReauthenticationResolver(e){return cn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ni(i,e){return u_(i,"POST","/v1/accounts:signInWithIdp",Ll(i,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mI="http://localhost";class Sr extends I_{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Sr(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):gn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:l}=n,u=rd(n,["providerId","signInMethod"]);if(!s||!l)return null;const d=new Sr(s,l);return d.idToken=u.idToken||void 0,d.accessToken=u.accessToken||void 0,d.secret=u.secret,d.nonce=u.nonce,d.pendingToken=u.pendingToken||null,d}_getIdTokenResponse(e){const n=this.buildRequest();return ni(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,ni(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,ni(e,n)}buildRequest(){const e={requestUri:mI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=ui(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class T_{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Os extends T_{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jn extends Os{constructor(){super("facebook.com")}static credential(e){return Sr._fromParams({providerId:jn.PROVIDER_ID,signInMethod:jn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return jn.credentialFromTaggedObject(e)}static credentialFromError(e){return jn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return jn.credential(e.oauthAccessToken)}catch{return null}}}jn.FACEBOOK_SIGN_IN_METHOD="facebook.com";jn.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wn extends Os{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Sr._fromParams({providerId:Wn.PROVIDER_ID,signInMethod:Wn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Wn.credentialFromTaggedObject(e)}static credentialFromError(e){return Wn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return Wn.credential(n,s)}catch{return null}}}Wn.GOOGLE_SIGN_IN_METHOD="google.com";Wn.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vn extends Os{constructor(){super("github.com")}static credential(e){return Sr._fromParams({providerId:Vn.PROVIDER_ID,signInMethod:Vn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Vn.credentialFromTaggedObject(e)}static credentialFromError(e){return Vn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Vn.credential(e.oauthAccessToken)}catch{return null}}}Vn.GITHUB_SIGN_IN_METHOD="github.com";Vn.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hn extends Os{constructor(){super("twitter.com")}static credential(e,n){return Sr._fromParams({providerId:Hn.PROVIDER_ID,signInMethod:Hn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Hn.credentialFromTaggedObject(e)}static credentialFromError(e){return Hn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return Hn.credential(n,s)}catch{return null}}}Hn.TWITTER_SIGN_IN_METHOD="twitter.com";Hn.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gI(i,e){return u_(i,"POST","/v1/accounts:signUp",Ll(i,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,l=!1){const u=await dn._fromIdTokenResponse(e,s,l),d=fm(s);return new Zn({user:u,providerId:d,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const l=fm(s);return new Zn({user:e,providerId:l,_tokenResponse:s,operationType:n})}}function fm(i){return i.providerId?i.providerId:"phoneNumber"in i?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _I(i){var e;if(an(i.app))return Promise.reject(Qn(i));const n=Ml(i);if(await n._initializationPromise,!((e=n.currentUser)===null||e===void 0)&&e.isAnonymous)return new Zn({user:n.currentUser,providerId:null,operationType:"signIn"});const s=await gI(n,{returnSecureToken:!0}),l=await Zn._fromIdTokenResponse(n,"signIn",s,!0);return await n._updateCurrentUser(l.user),l}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yl extends er{constructor(e,n,s,l){var u;super(n.code,n.message),this.operationType=s,this.user=l,Object.setPrototypeOf(this,yl.prototype),this.customData={appName:e.name,tenantId:(u=e.tenantId)!==null&&u!==void 0?u:void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,l){return new yl(e,n,s,l)}}function k_(i,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(i):n._getIdTokenResponse(i)).catch(u=>{throw u.code==="auth/multi-factor-auth-required"?yl._fromErrorAndOperation(i,u,e,s):u})}async function vI(i,e,n=!1){const s=await Es(i,e._linkToIdToken(i.auth,await i.getIdToken()),n);return Zn._forOperation(i,"link",s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yI(i,e,n=!1){const{auth:s}=i;if(an(s.app))return Promise.reject(Qn(s));const l="reauthenticate";try{const u=await Es(i,k_(s,l,e,i),n);Y(u.idToken,s,"internal-error");const d=od(u.idToken);Y(d,s,"internal-error");const{sub:f}=d;return Y(i.uid===f,s,"user-mismatch"),Zn._forOperation(i,l,u)}catch(u){throw(u==null?void 0:u.code)==="auth/user-not-found"&&gn(s,"user-mismatch"),u}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function wI(i,e,n=!1){if(an(i.app))return Promise.reject(Qn(i));const s="signIn",l=await k_(i,s,e),u=await Zn._fromIdTokenResponse(i,s,l);return n||await i._updateCurrentUser(u.user),u}function EI(i,e,n,s){return kt(i).onIdTokenChanged(e,n,s)}function SI(i,e,n){return kt(i).beforeAuthStateChanged(e,n)}function CI(i,e,n,s){return kt(i).onAuthStateChanged(e,n,s)}const wl="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class R_{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(wl,"1"),this.storage.removeItem(wl),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const II=1e3,TI=10;class N_ extends R_{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=E_(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),l=this.localCache[n];s!==l&&e(n,l,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((d,f,m)=>{this.notifyListeners(d,m)});return}const s=e.key;n?this.detachListener():this.stopPolling();const l=()=>{const d=this.storage.getItem(s);!n&&this.localCache[s]===d||this.notifyListeners(s,d)},u=this.storage.getItem(s);eI()&&u!==e.newValue&&e.newValue!==e.oldValue?setTimeout(l,TI):l()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const l of Array.from(s))l(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},II)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}N_.type="LOCAL";const kI=N_;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P_ extends R_{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}P_.type="SESSION";const x_=P_;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function RI(i){return Promise.all(i.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bl{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(l=>l.isListeningto(e));if(n)return n;const s=new bl(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:l,data:u}=n.data,d=this.handlersMap[l];if(!(d!=null&&d.size))return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:l});const f=Array.from(d).map(async g=>g(n.origin,u)),m=await RI(f);n.ports[0].postMessage({status:"done",eventId:s,eventType:l,response:m})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}bl.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ud(i="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return i+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class NI{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const l=typeof MessageChannel<"u"?new MessageChannel:null;if(!l)throw new Error("connection_unavailable");let u,d;return new Promise((f,m)=>{const g=ud("",20);l.port1.start();const w=setTimeout(()=>{m(new Error("unsupported_event"))},s);d={messageChannel:l,onMessage(y){const E=y;if(E.data.eventId===g)switch(E.data.status){case"ack":clearTimeout(w),u=setTimeout(()=>{m(new Error("timeout"))},3e3);break;case"done":clearTimeout(u),f(E.data.response);break;default:clearTimeout(w),clearTimeout(u),m(new Error("invalid_response"));break}}},this.handlers.add(d),l.port1.addEventListener("message",d.onMessage),this.target.postMessage({eventType:e,eventId:g,data:n},[l.port2])}).finally(()=>{d&&this.removeMessageHandler(d)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xt(){return window}function PI(i){Xt().location.href=i}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function O_(){return typeof Xt().WorkerGlobalScope<"u"&&typeof Xt().importScripts=="function"}async function xI(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function OI(){var i;return((i=navigator==null?void 0:navigator.serviceWorker)===null||i===void 0?void 0:i.controller)||null}function AI(){return O_()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const A_="firebaseLocalStorageDb",DI=1,El="firebaseLocalStorage",D_="fbase_key";class As{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Fl(i,e){return i.transaction([El],e?"readwrite":"readonly").objectStore(El)}function LI(){const i=indexedDB.deleteDatabase(A_);return new As(i).toPromise()}function vc(){const i=indexedDB.open(A_,DI);return new Promise((e,n)=>{i.addEventListener("error",()=>{n(i.error)}),i.addEventListener("upgradeneeded",()=>{const s=i.result;try{s.createObjectStore(El,{keyPath:D_})}catch(l){n(l)}}),i.addEventListener("success",async()=>{const s=i.result;s.objectStoreNames.contains(El)?e(s):(s.close(),await LI(),e(await vc()))})})}async function pm(i,e,n){const s=Fl(i,!0).put({[D_]:e,value:n});return new As(s).toPromise()}async function MI(i,e){const n=Fl(i,!1).get(e),s=await new As(n).toPromise();return s===void 0?null:s.value}function mm(i,e){const n=Fl(i,!0).delete(e);return new As(n).toPromise()}const bI=800,FI=3;class L_{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await vc(),this.db)}async _withRetries(e){let n=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(n++>FI)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return O_()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=bl._getInstance(AI()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await xI(),!this.activeServiceWorker)return;this.sender=new NI(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((n=s[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||OI()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await vc();return await pm(e,wl,"1"),await mm(e,wl),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(s=>pm(s,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(s=>MI(s,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>mm(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(l=>{const u=Fl(l,!1).getAll();return new As(u).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],s=new Set;if(e.length!==0)for(const{fbase_key:l,value:u}of e)s.add(l),JSON.stringify(this.localCache[l])!==JSON.stringify(u)&&(this.notifyListeners(l,u),n.push(l));for(const l of Object.keys(this.localCache))this.localCache[l]&&!s.has(l)&&(this.notifyListeners(l,null),n.push(l));return n}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const l of Array.from(s))l(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),bI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}L_.type="LOCAL";const UI=L_;new xs(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zI(i,e){return e?hn(e):(Y(i._popupRedirectResolver,i,"argument-error"),i._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cd extends I_{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ni(e,this._buildIdpRequest())}_linkToIdToken(e,n){return ni(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return ni(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function jI(i){return wI(i.auth,new cd(i),i.bypassAuthState)}function WI(i){const{auth:e,user:n}=i;return Y(n,e,"internal-error"),yI(n,new cd(i),i.bypassAuthState)}async function VI(i){const{auth:e,user:n}=i;return Y(n,e,"internal-error"),vI(n,new cd(i),i.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M_{constructor(e,n,s,l,u=!1){this.auth=e,this.resolver=s,this.user=l,this.bypassAuthState=u,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:s,postBody:l,tenantId:u,error:d,type:f}=e;if(d){this.reject(d);return}const m={auth:this.auth,requestUri:n,sessionId:s,tenantId:u||void 0,postBody:l||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(f)(m))}catch(g){this.reject(g)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return jI;case"linkViaPopup":case"linkViaRedirect":return VI;case"reauthViaPopup":case"reauthViaRedirect":return WI;default:gn(this.auth,"internal-error")}}resolve(e){_n(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){_n(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const HI=new xs(2e3,1e4);class Xr extends M_{constructor(e,n,s,l,u){super(e,n,l,u),this.provider=s,this.authWindow=null,this.pollId=null,Xr.currentPopupAction&&Xr.currentPopupAction.cancel(),Xr.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return Y(e,this.auth,"internal-error"),e}async onExecution(){_n(this.filter.length===1,"Popup operations only handle one event");const e=ud();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Yt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Yt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Xr.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,s;if(!((s=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Yt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,HI.get())};e()}}Xr.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $I="pendingRedirect",Xo=new Map;class BI extends M_{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=Xo.get(this.auth._key());if(!e){try{const s=await GI(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}Xo.set(this.auth._key(),e)}return this.bypassAuthState||Xo.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function GI(i,e){const n=QI(e),s=qI(i);if(!await s._isAvailable())return!1;const l=await s._get(n)==="true";return await s._remove(n),l}function KI(i,e){Xo.set(i._key(),e)}function qI(i){return hn(i._redirectPersistence)}function QI(i){return Yo($I,i.config.apiKey,i.name)}async function YI(i,e,n=!1){if(an(i.app))return Promise.reject(Qn(i));const s=Ml(i),l=zI(s,e),d=await new BI(s,l,n).execute();return d&&!n&&(delete d.user._redirectEventId,await s._persistUserIfCurrent(d.user),await s._setRedirectUser(null,e)),d}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const XI=600*1e3;class JI{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!ZI(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!b_(e)){const l=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";n.onError(Yt(this.auth,l))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=XI&&this.cachedEventUids.clear(),this.cachedEventUids.has(gm(e))}saveEventToCache(e){this.cachedEventUids.add(gm(e)),this.lastProcessedEventTime=Date.now()}}function gm(i){return[i.type,i.eventId,i.sessionId,i.tenantId].filter(e=>e).join("-")}function b_({type:i,error:e}){return i==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function ZI(i){switch(i.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return b_(i);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function eT(i,e={}){return pi(i,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tT=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,nT=/^https?/;async function rT(i){if(i.config.emulator)return;const{authorizedDomains:e}=await eT(i);for(const n of e)try{if(iT(n))return}catch{}gn(i,"unauthorized-domain")}function iT(i){const e=gc(),{protocol:n,hostname:s}=new URL(e);if(i.startsWith("chrome-extension://")){const d=new URL(i);return d.hostname===""&&s===""?n==="chrome-extension:"&&i.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&d.hostname===s}if(!nT.test(n))return!1;if(tT.test(i))return s===i;const l=i.replace(/\./g,"\\.");return new RegExp("^(.+\\."+l+"|"+l+")$","i").test(s)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sT=new xs(3e4,6e4);function _m(){const i=Xt().___jsl;if(i!=null&&i.H){for(const e of Object.keys(i.H))if(i.H[e].r=i.H[e].r||[],i.H[e].L=i.H[e].L||[],i.H[e].r=[...i.H[e].L],i.CP)for(let n=0;n<i.CP.length;n++)i.CP[n]=null}}function oT(i){return new Promise((e,n)=>{var s,l,u;function d(){_m(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{_m(),n(Yt(i,"network-request-failed"))},timeout:sT.get()})}if(!((l=(s=Xt().gapi)===null||s===void 0?void 0:s.iframes)===null||l===void 0)&&l.Iframe)e(gapi.iframes.getContext());else if(!((u=Xt().gapi)===null||u===void 0)&&u.load)d();else{const f=uI("iframefcb");return Xt()[f]=()=>{gapi.load?d():n(Yt(i,"network-request-failed"))},lI(`${aI()}?onload=${f}`).catch(m=>n(m))}}).catch(e=>{throw Jo=null,e})}let Jo=null;function lT(i){return Jo=Jo||oT(i),Jo}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aT=new xs(5e3,15e3),uT="__/auth/iframe",cT="emulator/auth/iframe",dT={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},hT=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function fT(i){const e=i.config;Y(e.authDomain,i,"auth-domain-config-required");const n=e.emulator?sd(e,cT):`https://${i.config.authDomain}/${uT}`,s={apiKey:e.apiKey,appName:i.name,v:ci},l=hT.get(i.config.apiHost);l&&(s.eid=l);const u=i._getFrameworks();return u.length&&(s.fw=u.join(",")),`${n}?${ui(s).slice(1)}`}async function pT(i){const e=await lT(i),n=Xt().gapi;return Y(n,i,"internal-error"),e.open({where:document.body,url:fT(i),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:dT,dontclear:!0},s=>new Promise(async(l,u)=>{await s.restyle({setHideOnLeave:!1});const d=Yt(i,"network-request-failed"),f=Xt().setTimeout(()=>{u(d)},aT.get());function m(){Xt().clearTimeout(f),l(s)}s.ping(m).then(m,()=>{u(d)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mT={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},gT=500,_T=600,vT="_blank",yT="http://localhost";class vm{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function wT(i,e,n,s=gT,l=_T){const u=Math.max((window.screen.availHeight-l)/2,0).toString(),d=Math.max((window.screen.availWidth-s)/2,0).toString();let f="";const m=Object.assign(Object.assign({},mT),{width:s.toString(),height:l.toString(),top:u,left:d}),g=ut().toLowerCase();n&&(f=g_(g)?vT:n),p_(g)&&(e=e||yT,m.scrollbars="yes");const w=Object.entries(m).reduce((E,[R,L])=>`${E}${R}=${L},`,"");if(ZC(g)&&f!=="_self")return ET(e||"",f),new vm(null);const y=window.open(e||"",f,w);Y(y,i,"popup-blocked");try{y.focus()}catch{}return new vm(y)}function ET(i,e){const n=document.createElement("a");n.href=i,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ST="__/auth/handler",CT="emulator/auth/handler",IT=encodeURIComponent("fac");async function ym(i,e,n,s,l,u){Y(i.config.authDomain,i,"auth-domain-config-required"),Y(i.config.apiKey,i,"invalid-api-key");const d={apiKey:i.config.apiKey,appName:i.name,authType:n,redirectUrl:s,v:ci,eventId:l};if(e instanceof T_){e.setDefaultLanguage(i.languageCode),d.providerId=e.providerId||"",Ju(e.getCustomParameters())||(d.customParameters=JSON.stringify(e.getCustomParameters()));for(const[w,y]of Object.entries({}))d[w]=y}if(e instanceof Os){const w=e.getScopes().filter(y=>y!=="");w.length>0&&(d.scopes=w.join(","))}i.tenantId&&(d.tid=i.tenantId);const f=d;for(const w of Object.keys(f))f[w]===void 0&&delete f[w];const m=await i._getAppCheckToken(),g=m?`#${IT}=${encodeURIComponent(m)}`:"";return`${TT(i)}?${ui(f).slice(1)}${g}`}function TT({config:i}){return i.emulator?sd(i,CT):`https://${i.authDomain}/${ST}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yu="webStorageSupport";class kT{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=x_,this._completeRedirectFn=YI,this._overrideRedirectResult=KI}async _openPopup(e,n,s,l){var u;_n((u=this.eventManagers[e._key()])===null||u===void 0?void 0:u.manager,"_initialize() not called before _openPopup()");const d=await ym(e,n,s,gc(),l);return wT(e,d,ud())}async _openRedirect(e,n,s,l){await this._originValidation(e);const u=await ym(e,n,s,gc(),l);return PI(u),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:l,promise:u}=this.eventManagers[n];return l?Promise.resolve(l):(_n(u,"If manager is not set, promise should be"),u)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await pT(e),s=new JI(e);return n.register("authEvent",l=>(Y(l==null?void 0:l.authEvent,e,"invalid-auth-event"),{status:s.onEvent(l.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Yu,{type:Yu},l=>{var u;const d=(u=l==null?void 0:l[0])===null||u===void 0?void 0:u[Yu];d!==void 0&&n(!!d),gn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=rT(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return E_()||m_()||ld()}}const RT=kT;var wm="@firebase/auth",Em="1.7.9";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class NT{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){Y(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function PT(i){switch(i){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function xT(i){ii(new vr("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),l=e.getProvider("heartbeat"),u=e.getProvider("app-check-internal"),{apiKey:d,authDomain:f}=s.options;Y(d&&!d.includes(":"),"invalid-api-key",{appName:s.name});const m={apiKey:d,authDomain:f,clientPlatform:i,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:S_(i)},g=new sI(s,l,u,m);return dI(g,n),g},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),ii(new vr("auth-internal",e=>{const n=Ml(e.getProvider("auth").getImmediate());return(s=>new NT(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Gn(wm,Em,PT(i)),Gn(wm,Em,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const OT=300,AT=Am("authIdTokenMaxAge")||OT;let Sm=null;const DT=i=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>AT)return;const l=n==null?void 0:n.token;Sm!==l&&(Sm=l,await fetch(i,{method:l?"POST":"DELETE",headers:l?{Authorization:`Bearer ${l}`}:{}}))};function LT(i=Um()){const e=kc(i,"auth");if(e.isInitialized())return e.getImmediate();const n=cI(i,{popupRedirectResolver:RT,persistence:[UI,kI,x_]}),s=Am("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const u=new URL(s,location.origin);if(location.origin===u.origin){const d=DT(u.toString());SI(n,d,()=>d(n.currentUser)),EI(n,f=>d(f))}}const l=xm("auth");return l&&hI(n,`http://${l}`),n}function MT(){var i,e;return(e=(i=document.getElementsByTagName("head"))===null||i===void 0?void 0:i[0])!==null&&e!==void 0?e:document}oI({loadJS(i){return new Promise((e,n)=>{const s=document.createElement("script");s.setAttribute("src",i),s.onload=e,s.onerror=l=>{const u=Yt("internal-error");u.customData=l,n(u)},s.type="text/javascript",s.charset="UTF-8",MT().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});xT("Browser");const bT="modulepreload",FT=function(i){return"/TicketVarifierTicketEvolution/"+i},Cm={},UT=function(e,n,s){let l=Promise.resolve();if(n&&n.length>0){let d=function(g){return Promise.all(g.map(w=>Promise.resolve(w).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};document.getElementsByTagName("link");const f=document.querySelector("meta[property=csp-nonce]"),m=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));l=d(n.map(g=>{if(g=FT(g),g in Cm)return;Cm[g]=!0;const w=g.endsWith(".css"),y=w?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${g}"]${y}`))return;const E=document.createElement("link");if(E.rel=w?"stylesheet":bT,w||(E.as="script"),E.crossOrigin="",E.href=g,m&&E.setAttribute("nonce",m),document.head.appendChild(E),w)return new Promise((R,L)=>{E.addEventListener("load",R),E.addEventListener("error",()=>L(new Error(`Unable to preload CSS for ${g}`)))})}))}function u(d){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=d,window.dispatchEvent(f),!f.defaultPrevented)throw d}return l.then(d=>{for(const f of d||[])f.status==="rejected"&&u(f.reason);return e().catch(u)})};class ee{constructor(e,n,s,l,u){this._legacyCanvasSize=ee.DEFAULT_CANVAS_SIZE,this._preferredCamera="environment",this._maxScansPerSecond=25,this._lastScanTimestamp=-1,this._destroyed=this._flashOn=this._paused=this._active=!1,this.$video=e,this.$canvas=document.createElement("canvas"),s&&typeof s=="object"?this._onDecode=n:(console.warn(s||l||u?"You're using a deprecated version of the QrScanner constructor which will be removed in the future":"Note that the type of the scan result passed to onDecode will change in the future. To already switch to the new api today, you can pass returnDetailedScanResult: true."),this._legacyOnDecode=n),n=typeof s=="object"?s:{},this._onDecodeError=n.onDecodeError||(typeof s=="function"?s:this._onDecodeError),this._calculateScanRegion=n.calculateScanRegion||(typeof l=="function"?l:this._calculateScanRegion),this._preferredCamera=n.preferredCamera||u||this._preferredCamera,this._legacyCanvasSize=typeof s=="number"?s:typeof l=="number"?l:this._legacyCanvasSize,this._maxScansPerSecond=n.maxScansPerSecond||this._maxScansPerSecond,this._onPlay=this._onPlay.bind(this),this._onLoadedMetaData=this._onLoadedMetaData.bind(this),this._onVisibilityChange=this._onVisibilityChange.bind(this),this._updateOverlay=this._updateOverlay.bind(this),e.disablePictureInPicture=!0,e.playsInline=!0,e.muted=!0;let d=!1;if(e.hidden&&(e.hidden=!1,d=!0),document.body.contains(e)||(document.body.appendChild(e),d=!0),s=e.parentElement,n.highlightScanRegion||n.highlightCodeOutline){if(l=!!n.overlay,this.$overlay=n.overlay||document.createElement("div"),u=this.$overlay.style,u.position="absolute",u.display="none",u.pointerEvents="none",this.$overlay.classList.add("scan-region-highlight"),!l&&n.highlightScanRegion){this.$overlay.innerHTML='<svg class="scan-region-highlight-svg" viewBox="0 0 238 238" preserveAspectRatio="none" style="position:absolute;width:100%;height:100%;left:0;top:0;fill:none;stroke:#e9b213;stroke-width:4;stroke-linecap:round;stroke-linejoin:round"><path d="M31 2H10a8 8 0 0 0-8 8v21M207 2h21a8 8 0 0 1 8 8v21m0 176v21a8 8 0 0 1-8 8h-21m-176 0H10a8 8 0 0 1-8-8v-21"/></svg>';try{this.$overlay.firstElementChild.animate({transform:["scale(.98)","scale(1.01)"]},{duration:400,iterations:1/0,direction:"alternate",easing:"ease-in-out"})}catch{}s.insertBefore(this.$overlay,this.$video.nextSibling)}n.highlightCodeOutline&&(this.$overlay.insertAdjacentHTML("beforeend",'<svg class="code-outline-highlight" preserveAspectRatio="none" style="display:none;width:100%;height:100%;fill:none;stroke:#e9b213;stroke-width:5;stroke-dasharray:25;stroke-linecap:round;stroke-linejoin:round"><polygon/></svg>'),this.$codeOutlineHighlight=this.$overlay.lastElementChild)}this._scanRegion=this._calculateScanRegion(e),requestAnimationFrame(()=>{let f=window.getComputedStyle(e);f.display==="none"&&(e.style.setProperty("display","block","important"),d=!0),f.visibility!=="visible"&&(e.style.setProperty("visibility","visible","important"),d=!0),d&&(console.warn("QrScanner has overwritten the video hiding style to avoid Safari stopping the playback."),e.style.opacity="0",e.style.width="0",e.style.height="0",this.$overlay&&this.$overlay.parentElement&&this.$overlay.parentElement.removeChild(this.$overlay),delete this.$overlay,delete this.$codeOutlineHighlight),this.$overlay&&this._updateOverlay()}),e.addEventListener("play",this._onPlay),e.addEventListener("loadedmetadata",this._onLoadedMetaData),document.addEventListener("visibilitychange",this._onVisibilityChange),window.addEventListener("resize",this._updateOverlay),this._qrEnginePromise=ee.createQrEngine()}static set WORKER_PATH(e){console.warn("Setting QrScanner.WORKER_PATH is not required and not supported anymore. Have a look at the README for new setup instructions.")}static async hasCamera(){try{return!!(await ee.listCameras(!1)).length}catch{return!1}}static async listCameras(e=!1){if(!navigator.mediaDevices)return[];let n=async()=>(await navigator.mediaDevices.enumerateDevices()).filter(l=>l.kind==="videoinput"),s;try{e&&(await n()).every(l=>!l.label)&&(s=await navigator.mediaDevices.getUserMedia({audio:!1,video:!0}))}catch{}try{return(await n()).map((l,u)=>({id:l.deviceId,label:l.label||(u===0?"Default Camera":`Camera ${u+1}`)}))}finally{s&&(console.warn("Call listCameras after successfully starting a QR scanner to avoid creating a temporary video stream"),ee._stopVideoStream(s))}}async hasFlash(){let e;try{if(this.$video.srcObject){if(!(this.$video.srcObject instanceof MediaStream))return!1;e=this.$video.srcObject}else e=(await this._getCameraStream()).stream;return"torch"in e.getVideoTracks()[0].getSettings()}catch{return!1}finally{e&&e!==this.$video.srcObject&&(console.warn("Call hasFlash after successfully starting the scanner to avoid creating a temporary video stream"),ee._stopVideoStream(e))}}isFlashOn(){return this._flashOn}async toggleFlash(){this._flashOn?await this.turnFlashOff():await this.turnFlashOn()}async turnFlashOn(){if(!this._flashOn&&!this._destroyed&&(this._flashOn=!0,this._active&&!this._paused))try{if(!await this.hasFlash())throw"No flash available";await this.$video.srcObject.getVideoTracks()[0].applyConstraints({advanced:[{torch:!0}]})}catch(e){throw this._flashOn=!1,e}}async turnFlashOff(){this._flashOn&&(this._flashOn=!1,await this._restartVideoStream())}destroy(){this.$video.removeEventListener("loadedmetadata",this._onLoadedMetaData),this.$video.removeEventListener("play",this._onPlay),document.removeEventListener("visibilitychange",this._onVisibilityChange),window.removeEventListener("resize",this._updateOverlay),this._destroyed=!0,this._flashOn=!1,this.stop(),ee._postWorkerMessage(this._qrEnginePromise,"close")}async start(){if(this._destroyed)throw Error("The QR scanner can not be started as it had been destroyed.");if((!this._active||this._paused)&&(window.location.protocol!=="https:"&&console.warn("The camera stream is only accessible if the page is transferred via https."),this._active=!0,!document.hidden))if(this._paused=!1,this.$video.srcObject)await this.$video.play();else try{let{stream:e,facingMode:n}=await this._getCameraStream();!this._active||this._paused?ee._stopVideoStream(e):(this._setVideoMirror(n),this.$video.srcObject=e,await this.$video.play(),this._flashOn&&(this._flashOn=!1,this.turnFlashOn().catch(()=>{})))}catch(e){if(!this._paused)throw this._active=!1,e}}stop(){this.pause(),this._active=!1}async pause(e=!1){if(this._paused=!0,!this._active)return!0;this.$video.pause(),this.$overlay&&(this.$overlay.style.display="none");let n=()=>{this.$video.srcObject instanceof MediaStream&&(ee._stopVideoStream(this.$video.srcObject),this.$video.srcObject=null)};return e?(n(),!0):(await new Promise(s=>setTimeout(s,300)),this._paused?(n(),!0):!1)}async setCamera(e){e!==this._preferredCamera&&(this._preferredCamera=e,await this._restartVideoStream())}static async scanImage(e,n,s,l,u=!1,d=!1){let f,m=!1;n&&("scanRegion"in n||"qrEngine"in n||"canvas"in n||"disallowCanvasResizing"in n||"alsoTryWithoutScanRegion"in n||"returnDetailedScanResult"in n)?(f=n.scanRegion,s=n.qrEngine,l=n.canvas,u=n.disallowCanvasResizing||!1,d=n.alsoTryWithoutScanRegion||!1,m=!0):console.warn(n||s||l||u||d?"You're using a deprecated api for scanImage which will be removed in the future.":"Note that the return type of scanImage will change in the future. To already switch to the new api today, you can pass returnDetailedScanResult: true."),n=!!s;try{let g,w;[s,g]=await Promise.all([s||ee.createQrEngine(),ee._loadImage(e)]),[l,w]=ee._drawToCanvas(g,f,l,u);let y;if(s instanceof Worker){let E=s;n||ee._postWorkerMessageSync(E,"inversionMode","both"),y=await new Promise((R,L)=>{let z,H,de,_e=-1;H=se=>{se.data.id===_e&&(E.removeEventListener("message",H),E.removeEventListener("error",de),clearTimeout(z),se.data.data!==null?R({data:se.data.data,cornerPoints:ee._convertPoints(se.data.cornerPoints,f)}):L(ee.NO_QR_CODE_FOUND))},de=se=>{E.removeEventListener("message",H),E.removeEventListener("error",de),clearTimeout(z),L("Scanner error: "+(se?se.message||se:"Unknown Error"))},E.addEventListener("message",H),E.addEventListener("error",de),z=setTimeout(()=>de("timeout"),1e4);let pe=w.getImageData(0,0,l.width,l.height);_e=ee._postWorkerMessageSync(E,"decode",pe,[pe.data.buffer])})}else y=await Promise.race([new Promise((E,R)=>window.setTimeout(()=>R("Scanner error: timeout"),1e4)),(async()=>{try{var[E]=await s.detect(l);if(!E)throw ee.NO_QR_CODE_FOUND;return{data:E.rawValue,cornerPoints:ee._convertPoints(E.cornerPoints,f)}}catch(R){if(E=R.message||R,/not implemented|service unavailable/.test(E))return ee._disableBarcodeDetector=!0,ee.scanImage(e,{scanRegion:f,canvas:l,disallowCanvasResizing:u,alsoTryWithoutScanRegion:d});throw`Scanner error: ${E}`}})()]);return m?y:y.data}catch(g){if(!f||!d)throw g;let w=await ee.scanImage(e,{qrEngine:s,canvas:l,disallowCanvasResizing:u});return m?w:w.data}finally{n||ee._postWorkerMessage(s,"close")}}setGrayscaleWeights(e,n,s,l=!0){ee._postWorkerMessage(this._qrEnginePromise,"grayscaleWeights",{red:e,green:n,blue:s,useIntegerApproximation:l})}setInversionMode(e){ee._postWorkerMessage(this._qrEnginePromise,"inversionMode",e)}static async createQrEngine(e){if(e&&console.warn("Specifying a worker path is not required and not supported anymore."),e=()=>UT(()=>import("./qr-scanner-worker.min-D85Z9gVD.js"),[]).then(s=>s.createWorker()),!(!ee._disableBarcodeDetector&&"BarcodeDetector"in window&&BarcodeDetector.getSupportedFormats&&(await BarcodeDetector.getSupportedFormats()).includes("qr_code")))return e();let n=navigator.userAgentData;return n&&n.brands.some(({brand:s})=>/Chromium/i.test(s))&&/mac ?OS/i.test(n.platform)&&await n.getHighEntropyValues(["architecture","platformVersion"]).then(({architecture:s,platformVersion:l})=>/arm/i.test(s||"arm")&&13<=parseInt(l||"13")).catch(()=>!0)?e():new BarcodeDetector({formats:["qr_code"]})}_onPlay(){this._scanRegion=this._calculateScanRegion(this.$video),this._updateOverlay(),this.$overlay&&(this.$overlay.style.display=""),this._scanFrame()}_onLoadedMetaData(){this._scanRegion=this._calculateScanRegion(this.$video),this._updateOverlay()}_onVisibilityChange(){document.hidden?this.pause():this._active&&this.start()}_calculateScanRegion(e){let n=Math.round(.6666666666666666*Math.min(e.videoWidth,e.videoHeight));return{x:Math.round((e.videoWidth-n)/2),y:Math.round((e.videoHeight-n)/2),width:n,height:n,downScaledWidth:this._legacyCanvasSize,downScaledHeight:this._legacyCanvasSize}}_updateOverlay(){requestAnimationFrame(()=>{if(this.$overlay){var e=this.$video,n=e.videoWidth,s=e.videoHeight,l=e.offsetWidth,u=e.offsetHeight,d=e.offsetLeft,f=e.offsetTop,m=window.getComputedStyle(e),g=m.objectFit,w=n/s,y=l/u;switch(g){case"none":var E=n,R=s;break;case"fill":E=l,R=u;break;default:(g==="cover"?w>y:w<y)?(R=u,E=R*w):(E=l,R=E/w),g==="scale-down"&&(E=Math.min(E,n),R=Math.min(R,s))}var[L,z]=m.objectPosition.split(" ").map((de,_e)=>{const pe=parseFloat(de);return de.endsWith("%")?(_e?u-R:l-E)*pe/100:pe});m=this._scanRegion.width||n,y=this._scanRegion.height||s,g=this._scanRegion.x||0;var H=this._scanRegion.y||0;w=this.$overlay.style,w.width=`${m/n*E}px`,w.height=`${y/s*R}px`,w.top=`${f+z+H/s*R}px`,s=/scaleX\(-1\)/.test(e.style.transform),w.left=`${d+(s?l-L-E:L)+(s?n-g-m:g)/n*E}px`,w.transform=e.style.transform}})}static _convertPoints(e,n){if(!n)return e;let s=n.x||0,l=n.y||0,u=n.width&&n.downScaledWidth?n.width/n.downScaledWidth:1;n=n.height&&n.downScaledHeight?n.height/n.downScaledHeight:1;for(let d of e)d.x=d.x*u+s,d.y=d.y*n+l;return e}_scanFrame(){!this._active||this.$video.paused||this.$video.ended||("requestVideoFrameCallback"in this.$video?this.$video.requestVideoFrameCallback.bind(this.$video):requestAnimationFrame)(async()=>{if(!(1>=this.$video.readyState)){var e=Date.now()-this._lastScanTimestamp,n=1e3/this._maxScansPerSecond;e<n&&await new Promise(l=>setTimeout(l,n-e)),this._lastScanTimestamp=Date.now();try{var s=await ee.scanImage(this.$video,{scanRegion:this._scanRegion,qrEngine:this._qrEnginePromise,canvas:this.$canvas})}catch(l){if(!this._active)return;this._onDecodeError(l)}!ee._disableBarcodeDetector||await this._qrEnginePromise instanceof Worker||(this._qrEnginePromise=ee.createQrEngine()),s?(this._onDecode?this._onDecode(s):this._legacyOnDecode&&this._legacyOnDecode(s.data),this.$codeOutlineHighlight&&(clearTimeout(this._codeOutlineHighlightRemovalTimeout),this._codeOutlineHighlightRemovalTimeout=void 0,this.$codeOutlineHighlight.setAttribute("viewBox",`${this._scanRegion.x||0} ${this._scanRegion.y||0} ${this._scanRegion.width||this.$video.videoWidth} ${this._scanRegion.height||this.$video.videoHeight}`),this.$codeOutlineHighlight.firstElementChild.setAttribute("points",s.cornerPoints.map(({x:l,y:u})=>`${l},${u}`).join(" ")),this.$codeOutlineHighlight.style.display="")):this.$codeOutlineHighlight&&!this._codeOutlineHighlightRemovalTimeout&&(this._codeOutlineHighlightRemovalTimeout=setTimeout(()=>this.$codeOutlineHighlight.style.display="none",100))}this._scanFrame()})}_onDecodeError(e){e!==ee.NO_QR_CODE_FOUND&&console.log(e)}async _getCameraStream(){if(!navigator.mediaDevices)throw"Camera not found.";let e=/^(environment|user)$/.test(this._preferredCamera)?"facingMode":"deviceId",n=[{width:{min:1024}},{width:{min:768}},{}],s=n.map(l=>Object.assign({},l,{[e]:{exact:this._preferredCamera}}));for(let l of[...s,...n])try{let u=await navigator.mediaDevices.getUserMedia({video:l,audio:!1}),d=this._getFacingMode(u)||(l.facingMode?this._preferredCamera:this._preferredCamera==="environment"?"user":"environment");return{stream:u,facingMode:d}}catch{}throw"Camera not found."}async _restartVideoStream(){let e=this._paused;await this.pause(!0)&&!e&&this._active&&await this.start()}static _stopVideoStream(e){for(let n of e.getTracks())n.stop(),e.removeTrack(n)}_setVideoMirror(e){this.$video.style.transform="scaleX("+(e==="user"?-1:1)+")"}_getFacingMode(e){return(e=e.getVideoTracks()[0])?/rear|back|environment/i.test(e.label)?"environment":/front|user|face/i.test(e.label)?"user":null:null}static _drawToCanvas(e,n,s,l=!1){s=s||document.createElement("canvas");let u=n&&n.x?n.x:0,d=n&&n.y?n.y:0,f=n&&n.width?n.width:e.videoWidth||e.width,m=n&&n.height?n.height:e.videoHeight||e.height;return l||(l=n&&n.downScaledWidth?n.downScaledWidth:f,n=n&&n.downScaledHeight?n.downScaledHeight:m,s.width!==l&&(s.width=l),s.height!==n&&(s.height=n)),n=s.getContext("2d",{alpha:!1}),n.imageSmoothingEnabled=!1,n.drawImage(e,u,d,f,m,0,0,s.width,s.height),[s,n]}static async _loadImage(e){if(e instanceof Image)return await ee._awaitImageLoad(e),e;if(e instanceof HTMLVideoElement||e instanceof HTMLCanvasElement||e instanceof SVGImageElement||"OffscreenCanvas"in window&&e instanceof OffscreenCanvas||"ImageBitmap"in window&&e instanceof ImageBitmap)return e;if(e instanceof File||e instanceof Blob||e instanceof URL||typeof e=="string"){let n=new Image;n.src=e instanceof File||e instanceof Blob?URL.createObjectURL(e):e.toString();try{return await ee._awaitImageLoad(n),n}finally{(e instanceof File||e instanceof Blob)&&URL.revokeObjectURL(n.src)}}else throw"Unsupported image type."}static async _awaitImageLoad(e){e.complete&&e.naturalWidth!==0||await new Promise((n,s)=>{let l=u=>{e.removeEventListener("load",l),e.removeEventListener("error",l),u instanceof ErrorEvent?s("Image load error"):n()};e.addEventListener("load",l),e.addEventListener("error",l)})}static async _postWorkerMessage(e,n,s,l){return ee._postWorkerMessageSync(await e,n,s,l)}static _postWorkerMessageSync(e,n,s,l){if(!(e instanceof Worker))return-1;let u=ee._workerMessageId++;return e.postMessage({id:u,type:n,data:s},l),u}}ee.DEFAULT_CANVAS_SIZE=400;ee.NO_QR_CODE_FOUND="No QR code found";ee._disableBarcodeDetector=!1;ee._workerMessageId=0;const zT={apiKey:"AIzaSyCtyPyawhTIFy2lQK4nuhuPdFACnsamgeY",authDomain:"battle-of-the-bands-ticket.firebaseapp.com",databaseURL:"https://battle-of-the-bands-ticket-default-rtdb.firebaseio.com",projectId:"battle-of-the-bands-ticket",storageBucket:"battle-of-the-bands-ticket.firebasestorage.app",messagingSenderId:"328118368890",appId:"1:328118368890:web:6c801a11e3221ecd1b59c3",measurementId:"G-H8QP6641VY"},F_=Fm(zT),Xu=LC(F_),Im=LT(F_),Ss=({path:i,className:e="w-6 h-6"})=>q.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",className:e,children:q.jsx("path",{fillRule:"evenodd",d:i,clipRule:"evenodd"})}),jT=()=>q.jsx(Ss,{path:"M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z",className:"h-24 w-24 text-green-400"}),WT=()=>q.jsx(Ss,{path:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-1.72 6.97a.75.75 0 011.06 0l.97.97a.75.75 0 010 1.06l-.97.97a.75.75 0 11-1.06-1.06l.97-.97-.97-.97a.75.75 0 010-1.06zm1.06 4.28a.75.75 0 100 1.5.75.75 0 000-1.5z",className:"h-24 w-24 text-red-400"}),VT=()=>q.jsx(Ss,{path:"M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z",className:"h-24 w-24 text-yellow-400"});function HT(){const[i,e]=rt.useState("scanner"),[n,s]=rt.useState("Awaiting Scan..."),[l,u]=rt.useState("idle"),[d,f]=rt.useState(!0),m=rt.useRef(null),g=rt.useRef(null),[w,y]=rt.useState(null),[E,R]=rt.useState(""),[L,z]=rt.useState(""),[H,de]=rt.useState({}),[_e,pe]=rt.useState(!1),[se,Fe]=rt.useState({text:"",type:""});rt.useEffect(()=>{const J=CI(Im,me=>{me?y(me.uid):_I(Im).catch(Re=>console.error("Anonymous sign-in failed:",Re))});return()=>J()},[]),rt.useEffect(()=>{if(!w)return;const J=qu(Xu,"tickets/"),me=kC(J,Re=>{const Qe=Re.val();de(Qe||{})});return()=>me()},[w]),rt.useEffect(()=>{if(!(i!=="scanner"||!m.current||!d))return g.current=new ee(m.current,J=>{J.data&&(g.current.stop(),f(!1),R(J.data),De(J.data))},{highlightScanRegion:!0,highlightCodeOutline:!0}),g.current.start().catch(J=>{console.error("QR Scanner start failed:",J),s("Could not start camera. Please grant permission."),u("error")}),()=>{var J;return(J=g.current)==null?void 0:J.destroy()}},[d,i]);const De=async J=>{if(!w){s("Authenticating..."),u("warning"),Le();return}if(!J||typeof J!="string"||/[.#$[\]]/.test(J)){s("Invalid QR Code Format"),u("error"),Le();return}const me=qu(Xu,`tickets/${J}`);try{const Re=await IC(me);if(Re.exists()){const Qe=Re.val();Qe.verified?(s(`Ticket already used at ${new Date(Qe.verifiedAt).toLocaleTimeString()}`),u("warning")):(await sm(me,{verified:!0,verifiedAt:new Date().toISOString(),verifiedBy:w}),s("Access Granted"),u("success"))}else s("Access Denied: Ticket Invalid"),u("error")}catch{s("Database Error"),u("error")}finally{Le(4e3)}},Le=(J=3e3)=>{setTimeout(()=>{u("idle"),s("Awaiting Scan..."),R(""),f(!0)},J)},Je=async J=>{J.preventDefault();const me=L.trim();if(!me){Fe({text:"Ticket ID cannot be empty.",type:"error"});return}if(H[me]){Fe({text:"This Ticket ID already exists.",type:"error"});return}pe(!0);const Re=qu(Xu,`tickets/${me}`);try{await sm(Re,{verified:!1,createdAt:new Date().toISOString()}),Fe({text:`Ticket "${me}" created successfully.`,type:"success"}),z("")}catch{Fe({text:"Failed to create ticket.",type:"error"})}finally{pe(!1),setTimeout(()=>Fe({text:"",type:""}),4e3)}},ct=()=>{switch(l){case"success":return q.jsx(jT,{});case"error":return q.jsx(WT,{});case"warning":return q.jsx(VT,{});default:return null}},st=Object.entries(H).sort(([,J],[,me])=>new Date(me.createdAt)-new Date(J.createdAt));return q.jsxs("div",{className:"bg-gray-900 min-h-screen flex flex-col items-center justify-center text-gray-200 font-mono p-4 relative futuristic-bg",children:[q.jsx("div",{className:"w-full max-w-md mx-auto bg-black/50 backdrop-blur-xl rounded-2xl shadow-2xl shadow-fuchsia-500/20 border border-fuchsia-500/30 z-10",children:i==="scanner"?q.jsxs("div",{children:[q.jsx("div",{className:"relative h-80",children:d?q.jsx("video",{ref:m,className:"w-full h-full object-cover"}):q.jsx("div",{className:"w-full h-full bg-black flex items-center justify-center",children:q.jsx("div",{className:"p-4 bg-gray-900 bg-opacity-80 rounded-full animate-pulse",children:ct()})})}),q.jsxs("div",{className:"p-6 text-center border-t border-fuchsia-500/20",children:[q.jsx("h1",{className:"text-3xl font-bold mb-2 text-fuchsia-400 tracking-wider title-glow",children:"ACCESS CONTROL"}),q.jsx("p",{className:`text-xl transition-colors duration-300 h-8 font-light ${l==="success"?"text-green-400 text-glow-green":l==="error"?"text-red-400 text-glow-red":l==="warning"?"text-yellow-400 text-glow-yellow":"text-gray-400"}`,children:n}),E&&q.jsxs("p",{className:"text-sm text-gray-500 mt-2",children:["ID: ",E]})]})]}):q.jsxs("div",{className:"p-6",children:[q.jsx("h1",{className:"text-3xl font-bold mb-4 text-center text-fuchsia-400 tracking-wider title-glow",children:"SYSTEM ADMIN"}),q.jsxs("form",{onSubmit:Je,className:"mb-6",children:[q.jsx("label",{htmlFor:"ticketId",className:"block text-sm font-medium text-gray-400 mb-2",children:"New Access Key"}),q.jsxs("div",{className:"flex gap-2",children:[q.jsx("input",{id:"ticketId",type:"text",value:L,onChange:J=>z(J.target.value),placeholder:"e.g., VIP-ALPHA-7",className:"flex-grow bg-gray-900/50 border border-fuchsia-500/30 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition",disabled:_e}),q.jsx("button",{type:"submit",disabled:_e,className:"px-4 py-2 bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white font-semibold rounded-md shadow-lg hover:scale-105 hover:shadow-fuchsia-500/50 transition duration-300 disabled:opacity-50 disabled:scale-100",children:_e?"Registering...":"Register"})]}),se.text&&q.jsx("p",{className:`mt-2 text-sm ${se.type==="success"?"text-green-400":"text-red-400"}`,children:se.text})]}),q.jsxs("div",{className:"border-t border-fuchsia-500/20 pt-4",children:[q.jsxs("h2",{className:"text-lg font-semibold text-gray-300 mb-2",children:["Access Key Registry (",st.length,")"]}),q.jsx("div",{className:"max-h-60 overflow-y-auto pr-2 custom-scrollbar",children:st.length>0?q.jsx("ul",{className:"divide-y divide-gray-700/50",children:st.map(([J,me])=>q.jsxs("li",{className:"py-2 flex justify-between items-center text-sm",children:[q.jsx("span",{className:me.verified?"text-gray-500 line-through":"text-gray-200",children:J}),me.verified?q.jsx("span",{className:"text-xs px-2 py-1 bg-green-900/50 text-green-400 border border-green-400/30 rounded-full",children:"USED"}):q.jsx("span",{className:"text-xs px-2 py-1 bg-purple-900/50 text-purple-400 border border-purple-400/30 rounded-full",children:"ACTIVE"})]},J))}):q.jsx("p",{className:"text-center text-gray-500 py-4",children:"SYSTEM EMPTY. REGISTER A KEY."})})]})]})}),q.jsx("button",{onClick:()=>e(J=>J==="scanner"?"admin":"scanner"),className:"fixed bottom-6 right-6 bg-black/50 backdrop-blur-lg border border-fuchsia-500/30 text-fuchsia-400 rounded-full shadow-lg hover:bg-fuchsia-900/50 hover:text-white hover:border-fuchsia-400 transition-all duration-300 z-20 flex items-center gap-3 px-5 py-3","aria-label":"Toggle Admin View",children:i==="scanner"?q.jsxs(q.Fragment,{children:[q.jsx(Ss,{path:"M10.343 3.94c.09-.542.56-1.007 1.11-1.227l.554-.221c.553-.22 1.158-.22 1.71 0l.554.221c.55.22 1.02.685 1.11 1.227l.09.542c.033.19.102.37.197.54l.098.174c.217.386.583.693 1.02.86l.542.209c.59.228 1.043.793 1.043 1.413v.554c0 .62-.453 1.185-1.043 1.413l-.542.209c-.437.167-.803.474-1.02.86l-.098.174c-.095.17-.164.35-.197.54l-.09.542c-.09.542-.56 1.007-1.11 1.227l-.554.221c-.553-.22-1.158-.22-1.71 0l-.554-.221c-.55-.22-1.02-.685-1.11-1.227l-.09-.542c-.033-.19-.102-.37-.197-.54l-.098-.174c-.217-.386-.583-.693-1.02-.86l-.542-.209c-.59-.228-1.043-.793-1.043-1.413v-.554c0-.62.453-1.185-1.043-1.413l-.542-.209c-.437-.167-.803.474-1.02.86l-.098-.174c-.095-.17-.164.35-.197.54l-.09-.542zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z"}),q.jsx("span",{className:"text-sm font-semibold",children:"Admin"})]}):q.jsxs(q.Fragment,{children:[q.jsx(Ss,{path:"M3.12 3.12a.75.75 0 011.06 0L8.25 7.19l3.07-3.07a.75.75 0 011.06 0l4.5 4.5a.75.75 0 010 1.06l-3.07 3.07 4.07 4.07a.75.75 0 01-1.06 1.06L12 13.06l-4.07 4.07a.75.75 0 01-1.06-1.06l4.07-4.07L3.12 8.25a.75.75 0 010-1.06l-.07-.07.07.07z",className:"w-5 h-5"}),q.jsx("span",{className:"text-sm font-semibold",children:"Scanner"})]})}),q.jsx("style",{children:`
                @keyframes move-bg { 100% { background-position: 4rem 0, 4rem 4rem, 0 4rem; } }
                .futuristic-bg::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background-image:
                        linear-gradient(90deg, #1f005c 1px, transparent 1px),
                        linear-gradient(180deg, #1f005c 1px, transparent 1px),
                        linear-gradient(45deg, #4d008c 1px, transparent 1px),
                        linear-gradient(135deg, #4d008c 1px, transparent 1px);
                    background-size: 4rem 4rem;
                    background-position: 0 0, 0 2rem, 0 0, 2rem 2rem;
                    animation: move-bg 8s linear infinite;
                    opacity: 0.2;
                    z-index: -1;
                }
                .title-glow { text-shadow: 0 0 8px rgba(217, 70, 239, 0.8), 0 0 20px rgba(168, 85, 247, 0.5); }
                .text-glow-green { text-shadow: 0 0 8px rgba(74, 222, 128, 0.8); }
                .text-glow-red { text-shadow: 0 0 8px rgba(248, 113, 113, 0.8); }
                .text-glow-yellow { text-shadow: 0 0 8px rgba(250, 204, 21, 0.8); }
                .custom-scrollbar::-webkit-scrollbar { width: 5px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background-color: rgba(217, 70, 239, 0.3); border-radius: 20px; }
            `})]})}$y.createRoot(document.getElementById("root")).render(q.jsx(Fy.StrictMode,{children:q.jsx(HT,{})}));

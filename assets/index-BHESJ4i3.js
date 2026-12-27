(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&r(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var cd={exports:{}},Oo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var H0;function sy(){if(H0)return Oo;H0=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var p in l)p!=="key"&&(c[p]=l[p])}else c=l;return l=c.ref,{$$typeof:s,type:r,key:f,ref:l!==void 0?l:null,props:c}}return Oo.Fragment=e,Oo.jsx=i,Oo.jsxs=i,Oo}var G0;function oy(){return G0||(G0=1,cd.exports=sy()),cd.exports}var U=oy(),ud={exports:{}},ct={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var V0;function ly(){if(V0)return ct;V0=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.iterator;function g(N){return N===null||typeof N!="object"?null:(N=_&&N[_]||N["@@iterator"],typeof N=="function"?N:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,w={};function S(N,J,he){this.props=N,this.context=J,this.refs=w,this.updater=he||y}S.prototype.isReactComponent={},S.prototype.setState=function(N,J){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,J,"setState")},S.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function x(){}x.prototype=S.prototype;function F(N,J,he){this.props=N,this.context=J,this.refs=w,this.updater=he||y}var D=F.prototype=new x;D.constructor=F,b(D,S.prototype),D.isPureReactComponent=!0;var C=Array.isArray,L={H:null,A:null,T:null,S:null,V:null},O=Object.prototype.hasOwnProperty;function I(N,J,he,Te,Ee,Be){return he=Be.ref,{$$typeof:s,type:N,key:J,ref:he!==void 0?he:null,props:Be}}function T(N,J){return I(N.type,J,void 0,void 0,void 0,N.props)}function B(N){return typeof N=="object"&&N!==null&&N.$$typeof===s}function j(N){var J={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(he){return J[he]})}var V=/\/+/g;function Y(N,J){return typeof N=="object"&&N!==null&&N.key!=null?j(""+N.key):J.toString(36)}function ue(){}function ge(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(ue,ue):(N.status="pending",N.then(function(J){N.status==="pending"&&(N.status="fulfilled",N.value=J)},function(J){N.status==="pending"&&(N.status="rejected",N.reason=J)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function Z(N,J,he,Te,Ee){var Be=typeof N;(Be==="undefined"||Be==="boolean")&&(N=null);var te=!1;if(N===null)te=!0;else switch(Be){case"bigint":case"string":case"number":te=!0;break;case"object":switch(N.$$typeof){case s:case e:te=!0;break;case v:return te=N._init,Z(te(N._payload),J,he,Te,Ee)}}if(te)return Ee=Ee(N),te=Te===""?"."+Y(N,0):Te,C(Ee)?(he="",te!=null&&(he=te.replace(V,"$&/")+"/"),Z(Ee,J,he,"",function(Ke){return Ke})):Ee!=null&&(B(Ee)&&(Ee=T(Ee,he+(Ee.key==null||N&&N.key===Ee.key?"":(""+Ee.key).replace(V,"$&/")+"/")+te)),J.push(Ee)),1;te=0;var Ae=Te===""?".":Te+":";if(C(N))for(var Se=0;Se<N.length;Se++)Te=N[Se],Be=Ae+Y(Te,Se),te+=Z(Te,J,he,Be,Ee);else if(Se=g(N),typeof Se=="function")for(N=Se.call(N),Se=0;!(Te=N.next()).done;)Te=Te.value,Be=Ae+Y(Te,Se++),te+=Z(Te,J,he,Be,Ee);else if(Be==="object"){if(typeof N.then=="function")return Z(ge(N),J,he,Te,Ee);throw J=String(N),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return te}function z(N,J,he){if(N==null)return N;var Te=[],Ee=0;return Z(N,Te,"","",function(Be){return J.call(he,Be,Ee++)}),Te}function G(N){if(N._status===-1){var J=N._result;J=J(),J.then(function(he){(N._status===0||N._status===-1)&&(N._status=1,N._result=he)},function(he){(N._status===0||N._status===-1)&&(N._status=2,N._result=he)}),N._status===-1&&(N._status=0,N._result=J)}if(N._status===1)return N._result.default;throw N._result}var ne=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)};function fe(){}return ct.Children={map:z,forEach:function(N,J,he){z(N,function(){J.apply(this,arguments)},he)},count:function(N){var J=0;return z(N,function(){J++}),J},toArray:function(N){return z(N,function(J){return J})||[]},only:function(N){if(!B(N))throw Error("React.Children.only expected to receive a single React element child.");return N}},ct.Component=S,ct.Fragment=i,ct.Profiler=l,ct.PureComponent=F,ct.StrictMode=r,ct.Suspense=m,ct.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=L,ct.__COMPILER_RUNTIME={__proto__:null,c:function(N){return L.H.useMemoCache(N)}},ct.cache=function(N){return function(){return N.apply(null,arguments)}},ct.cloneElement=function(N,J,he){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var Te=b({},N.props),Ee=N.key,Be=void 0;if(J!=null)for(te in J.ref!==void 0&&(Be=void 0),J.key!==void 0&&(Ee=""+J.key),J)!O.call(J,te)||te==="key"||te==="__self"||te==="__source"||te==="ref"&&J.ref===void 0||(Te[te]=J[te]);var te=arguments.length-2;if(te===1)Te.children=he;else if(1<te){for(var Ae=Array(te),Se=0;Se<te;Se++)Ae[Se]=arguments[Se+2];Te.children=Ae}return I(N.type,Ee,void 0,void 0,Be,Te)},ct.createContext=function(N){return N={$$typeof:f,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:c,_context:N},N},ct.createElement=function(N,J,he){var Te,Ee={},Be=null;if(J!=null)for(Te in J.key!==void 0&&(Be=""+J.key),J)O.call(J,Te)&&Te!=="key"&&Te!=="__self"&&Te!=="__source"&&(Ee[Te]=J[Te]);var te=arguments.length-2;if(te===1)Ee.children=he;else if(1<te){for(var Ae=Array(te),Se=0;Se<te;Se++)Ae[Se]=arguments[Se+2];Ee.children=Ae}if(N&&N.defaultProps)for(Te in te=N.defaultProps,te)Ee[Te]===void 0&&(Ee[Te]=te[Te]);return I(N,Be,void 0,void 0,null,Ee)},ct.createRef=function(){return{current:null}},ct.forwardRef=function(N){return{$$typeof:p,render:N}},ct.isValidElement=B,ct.lazy=function(N){return{$$typeof:v,_payload:{_status:-1,_result:N},_init:G}},ct.memo=function(N,J){return{$$typeof:h,type:N,compare:J===void 0?null:J}},ct.startTransition=function(N){var J=L.T,he={};L.T=he;try{var Te=N(),Ee=L.S;Ee!==null&&Ee(he,Te),typeof Te=="object"&&Te!==null&&typeof Te.then=="function"&&Te.then(fe,ne)}catch(Be){ne(Be)}finally{L.T=J}},ct.unstable_useCacheRefresh=function(){return L.H.useCacheRefresh()},ct.use=function(N){return L.H.use(N)},ct.useActionState=function(N,J,he){return L.H.useActionState(N,J,he)},ct.useCallback=function(N,J){return L.H.useCallback(N,J)},ct.useContext=function(N){return L.H.useContext(N)},ct.useDebugValue=function(){},ct.useDeferredValue=function(N,J){return L.H.useDeferredValue(N,J)},ct.useEffect=function(N,J,he){var Te=L.H;if(typeof he=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return Te.useEffect(N,J)},ct.useId=function(){return L.H.useId()},ct.useImperativeHandle=function(N,J,he){return L.H.useImperativeHandle(N,J,he)},ct.useInsertionEffect=function(N,J){return L.H.useInsertionEffect(N,J)},ct.useLayoutEffect=function(N,J){return L.H.useLayoutEffect(N,J)},ct.useMemo=function(N,J){return L.H.useMemo(N,J)},ct.useOptimistic=function(N,J){return L.H.useOptimistic(N,J)},ct.useReducer=function(N,J,he){return L.H.useReducer(N,J,he)},ct.useRef=function(N){return L.H.useRef(N)},ct.useState=function(N){return L.H.useState(N)},ct.useSyncExternalStore=function(N,J,he){return L.H.useSyncExternalStore(N,J,he)},ct.useTransition=function(){return L.H.useTransition()},ct.version="19.1.0",ct}var k0;function kh(){return k0||(k0=1,ud.exports=ly()),ud.exports}var de=kh(),fd={exports:{}},Io={},dd={exports:{}},hd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var W0;function cy(){return W0||(W0=1,function(s){function e(z,G){var ne=z.length;z.push(G);e:for(;0<ne;){var fe=ne-1>>>1,N=z[fe];if(0<l(N,G))z[fe]=G,z[ne]=N,ne=fe;else break e}}function i(z){return z.length===0?null:z[0]}function r(z){if(z.length===0)return null;var G=z[0],ne=z.pop();if(ne!==G){z[0]=ne;e:for(var fe=0,N=z.length,J=N>>>1;fe<J;){var he=2*(fe+1)-1,Te=z[he],Ee=he+1,Be=z[Ee];if(0>l(Te,ne))Ee<N&&0>l(Be,Te)?(z[fe]=Be,z[Ee]=ne,fe=Ee):(z[fe]=Te,z[he]=ne,fe=he);else if(Ee<N&&0>l(Be,ne))z[fe]=Be,z[Ee]=ne,fe=Ee;else break e}}return G}function l(z,G){var ne=z.sortIndex-G.sortIndex;return ne!==0?ne:z.id-G.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var f=Date,p=f.now();s.unstable_now=function(){return f.now()-p}}var m=[],h=[],v=1,_=null,g=3,y=!1,b=!1,w=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,F=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function C(z){for(var G=i(h);G!==null;){if(G.callback===null)r(h);else if(G.startTime<=z)r(h),G.sortIndex=G.expirationTime,e(m,G);else break;G=i(h)}}function L(z){if(w=!1,C(z),!b)if(i(m)!==null)b=!0,O||(O=!0,Y());else{var G=i(h);G!==null&&Z(L,G.startTime-z)}}var O=!1,I=-1,T=5,B=-1;function j(){return S?!0:!(s.unstable_now()-B<T)}function V(){if(S=!1,O){var z=s.unstable_now();B=z;var G=!0;try{e:{b=!1,w&&(w=!1,F(I),I=-1),y=!0;var ne=g;try{t:{for(C(z),_=i(m);_!==null&&!(_.expirationTime>z&&j());){var fe=_.callback;if(typeof fe=="function"){_.callback=null,g=_.priorityLevel;var N=fe(_.expirationTime<=z);if(z=s.unstable_now(),typeof N=="function"){_.callback=N,C(z),G=!0;break t}_===i(m)&&r(m),C(z)}else r(m);_=i(m)}if(_!==null)G=!0;else{var J=i(h);J!==null&&Z(L,J.startTime-z),G=!1}}break e}finally{_=null,g=ne,y=!1}G=void 0}}finally{G?Y():O=!1}}}var Y;if(typeof D=="function")Y=function(){D(V)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,ge=ue.port2;ue.port1.onmessage=V,Y=function(){ge.postMessage(null)}}else Y=function(){x(V,0)};function Z(z,G){I=x(function(){z(s.unstable_now())},G)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(z){z.callback=null},s.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<z?Math.floor(1e3/z):5},s.unstable_getCurrentPriorityLevel=function(){return g},s.unstable_next=function(z){switch(g){case 1:case 2:case 3:var G=3;break;default:G=g}var ne=g;g=G;try{return z()}finally{g=ne}},s.unstable_requestPaint=function(){S=!0},s.unstable_runWithPriority=function(z,G){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var ne=g;g=z;try{return G()}finally{g=ne}},s.unstable_scheduleCallback=function(z,G,ne){var fe=s.unstable_now();switch(typeof ne=="object"&&ne!==null?(ne=ne.delay,ne=typeof ne=="number"&&0<ne?fe+ne:fe):ne=fe,z){case 1:var N=-1;break;case 2:N=250;break;case 5:N=1073741823;break;case 4:N=1e4;break;default:N=5e3}return N=ne+N,z={id:v++,callback:G,priorityLevel:z,startTime:ne,expirationTime:N,sortIndex:-1},ne>fe?(z.sortIndex=ne,e(h,z),i(m)===null&&z===i(h)&&(w?(F(I),I=-1):w=!0,Z(L,ne-fe))):(z.sortIndex=N,e(m,z),b||y||(b=!0,O||(O=!0,Y()))),z},s.unstable_shouldYield=j,s.unstable_wrapCallback=function(z){var G=g;return function(){var ne=g;g=G;try{return z.apply(this,arguments)}finally{g=ne}}}}(hd)),hd}var X0;function uy(){return X0||(X0=1,dd.exports=cy()),dd.exports}var pd={exports:{}},Dn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var q0;function fy(){if(q0)return Dn;q0=1;var s=kh();function e(m){var h="https://react.dev/errors/"+m;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)h+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,h,v){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:m,containerInfo:h,implementation:v}}var f=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(m,h){if(m==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Dn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Dn.createPortal=function(m,h){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(e(299));return c(m,h,null,v)},Dn.flushSync=function(m){var h=f.T,v=r.p;try{if(f.T=null,r.p=2,m)return m()}finally{f.T=h,r.p=v,r.d.f()}},Dn.preconnect=function(m,h){typeof m=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,r.d.C(m,h))},Dn.prefetchDNS=function(m){typeof m=="string"&&r.d.D(m)},Dn.preinit=function(m,h){if(typeof m=="string"&&h&&typeof h.as=="string"){var v=h.as,_=p(v,h.crossOrigin),g=typeof h.integrity=="string"?h.integrity:void 0,y=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;v==="style"?r.d.S(m,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:_,integrity:g,fetchPriority:y}):v==="script"&&r.d.X(m,{crossOrigin:_,integrity:g,fetchPriority:y,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Dn.preinitModule=function(m,h){if(typeof m=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var v=p(h.as,h.crossOrigin);r.d.M(m,{crossOrigin:v,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&r.d.M(m)},Dn.preload=function(m,h){if(typeof m=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var v=h.as,_=p(v,h.crossOrigin);r.d.L(m,v,{crossOrigin:_,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Dn.preloadModule=function(m,h){if(typeof m=="string")if(h){var v=p(h.as,h.crossOrigin);r.d.m(m,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:v,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else r.d.m(m)},Dn.requestFormReset=function(m){r.d.r(m)},Dn.unstable_batchedUpdates=function(m,h){return m(h)},Dn.useFormState=function(m,h,v){return f.H.useFormState(m,h,v)},Dn.useFormStatus=function(){return f.H.useHostTransitionStatus()},Dn.version="19.1.0",Dn}var Y0;function dy(){if(Y0)return pd.exports;Y0=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),pd.exports=fy(),pd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var j0;function hy(){if(j0)return Io;j0=1;var s=uy(),e=kh(),i=dy();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function f(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,o=n;;){var u=a.return;if(u===null)break;var d=u.alternate;if(d===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===a)return p(u),t;if(d===o)return p(u),n;d=d.sibling}throw Error(r(188))}if(a.return!==o.return)a=u,o=d;else{for(var M=!1,R=u.child;R;){if(R===a){M=!0,a=u,o=d;break}if(R===o){M=!0,o=u,a=d;break}R=R.sibling}if(!M){for(R=d.child;R;){if(R===a){M=!0,a=d,o=u;break}if(R===o){M=!0,o=d,a=u;break}R=R.sibling}if(!M)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function h(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=h(t),n!==null)return n;t=t.sibling}return null}var v=Object.assign,_=Symbol.for("react.element"),g=Symbol.for("react.transitional.element"),y=Symbol.for("react.portal"),b=Symbol.for("react.fragment"),w=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),x=Symbol.for("react.provider"),F=Symbol.for("react.consumer"),D=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),L=Symbol.for("react.suspense"),O=Symbol.for("react.suspense_list"),I=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),B=Symbol.for("react.activity"),j=Symbol.for("react.memo_cache_sentinel"),V=Symbol.iterator;function Y(t){return t===null||typeof t!="object"?null:(t=V&&t[V]||t["@@iterator"],typeof t=="function"?t:null)}var ue=Symbol.for("react.client.reference");function ge(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ue?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case b:return"Fragment";case S:return"Profiler";case w:return"StrictMode";case L:return"Suspense";case O:return"SuspenseList";case B:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case y:return"Portal";case D:return(t.displayName||"Context")+".Provider";case F:return(t._context.displayName||"Context")+".Consumer";case C:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case I:return n=t.displayName||null,n!==null?n:ge(t.type)||"Memo";case T:n=t._payload,t=t._init;try{return ge(t(n))}catch{}}return null}var Z=Array.isArray,z=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ne={pending:!1,data:null,method:null,action:null},fe=[],N=-1;function J(t){return{current:t}}function he(t){0>N||(t.current=fe[N],fe[N]=null,N--)}function Te(t,n){N++,fe[N]=t.current,t.current=n}var Ee=J(null),Be=J(null),te=J(null),Ae=J(null);function Se(t,n){switch(Te(te,n),Te(Be,t),Te(Ee,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?p0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=p0(n),t=m0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}he(Ee),Te(Ee,t)}function Ke(){he(Ee),he(Be),he(te)}function it(t){t.memoizedState!==null&&Te(Ae,t);var n=Ee.current,a=m0(n,t.type);n!==a&&(Te(Be,t),Te(Ee,a))}function Qe(t){Be.current===t&&(he(Ee),he(Be)),Ae.current===t&&(he(Ae),Do._currentValue=ne)}var Xt=Object.prototype.hasOwnProperty,ut=s.unstable_scheduleCallback,At=s.unstable_cancelCallback,Mt=s.unstable_shouldYield,_t=s.unstable_requestPaint,Rt=s.unstable_now,nn=s.unstable_getCurrentPriorityLevel,an=s.unstable_ImmediatePriority,ln=s.unstable_UserBlockingPriority,Gt=s.unstable_NormalPriority,Jt=s.unstable_LowPriority,q=s.unstable_IdlePriority,Cn=s.log,Ct=s.unstable_setDisableYieldValue,P=null,E=null;function K(t){if(typeof Cn=="function"&&Ct(t),E&&typeof E.setStrictMode=="function")try{E.setStrictMode(P,t)}catch{}}var $=Math.clz32?Math.clz32:Ue,me=Math.log,Re=Math.LN2;function Ue(t){return t>>>=0,t===0?32:31-(me(t)/Re|0)|0}var pe=256,ve=4194304;function Ce(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Xe(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var u=0,d=t.suspendedLanes,M=t.pingedLanes;t=t.warmLanes;var R=o&134217727;return R!==0?(o=R&~d,o!==0?u=Ce(o):(M&=R,M!==0?u=Ce(M):a||(a=R&~t,a!==0&&(u=Ce(a))))):(R=o&~d,R!==0?u=Ce(R):M!==0?u=Ce(M):a||(a=o&~t,a!==0&&(u=Ce(a)))),u===0?0:n!==0&&n!==u&&(n&d)===0&&(d=u&-u,a=n&-n,d>=a||d===32&&(a&4194048)!==0)?n:u}function we(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ne(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function je(){var t=pe;return pe<<=1,(pe&4194048)===0&&(pe=256),t}function Je(){var t=ve;return ve<<=1,(ve&62914560)===0&&(ve=4194304),t}function at(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function W(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function De(t,n,a,o,u,d){var M=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var R=t.entanglements,H=t.expirationTimes,ae=t.hiddenUpdates;for(a=M&~a;0<a;){var _e=31-$(a),Me=1<<_e;R[_e]=0,H[_e]=-1;var se=ae[_e];if(se!==null)for(ae[_e]=null,_e=0;_e<se.length;_e++){var ce=se[_e];ce!==null&&(ce.lane&=-536870913)}a&=~Me}o!==0&&xe(t,o,0),d!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=d&~(M&~n))}function xe(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-$(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&4194090}function Le(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-$(a),u=1<<o;u&n|t[o]&n&&(t[o]|=n),a&=~u}}function Oe(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function be(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function qe(){var t=G.p;return t!==0?t:(t=window.event,t===void 0?32:P0(t.type))}function ke(t,n){var a=G.p;try{return G.p=t,n()}finally{G.p=a}}var wt=Math.random().toString(36).slice(2),ot="__reactFiber$"+wt,qt="__reactProps$"+wt,Mn="__reactContainer$"+wt,Hs="__reactEvents$"+wt,ou="__reactListeners$"+wt,il="__reactHandles$"+wt,Pr="__reactResources$"+wt,ir="__reactMarker$"+wt;function Or(t){delete t[ot],delete t[qt],delete t[Hs],delete t[ou],delete t[il]}function Xi(t){var n=t[ot];if(n)return n;for(var a=t.parentNode;a;){if(n=a[Mn]||a[ot]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=x0(t);t!==null;){if(a=t[ot])return a;t=x0(t)}return n}t=a,a=t.parentNode}return null}function zn(t){if(t=t[ot]||t[Mn]){var n=t.tag;if(n===5||n===6||n===13||n===26||n===27||n===3)return t}return null}function qi(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Yi(t){var n=t[Pr];return n||(n=t[Pr]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function rn(t){t[ir]=!0}var ar=new Set,Gs={};function ii(t,n){ji(t,n),ji(t+"Capture",n)}function ji(t,n){for(Gs[t]=n,t=0;t<n.length;t++)ar.add(n[t])}var al=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),rl={},sl={};function lu(t){return Xt.call(sl,t)?!0:Xt.call(rl,t)?!1:al.test(t)?sl[t]=!0:(rl[t]=!0,!1)}function Ir(t,n,a){if(lu(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function A(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function X(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+o)}}var le,re;function ie(t){if(le===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);le=n&&n[1]||"",re=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+le+t+re}var Pe=!1;function ze(t,n){if(!t||Pe)return"";Pe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var Me=function(){throw Error()};if(Object.defineProperty(Me.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Me,[])}catch(ce){var se=ce}Reflect.construct(t,[],Me)}else{try{Me.call()}catch(ce){se=ce}t.call(Me.prototype)}}else{try{throw Error()}catch(ce){se=ce}(Me=t())&&typeof Me.catch=="function"&&Me.catch(function(){})}}catch(ce){if(ce&&se&&typeof ce.stack=="string")return[ce.stack,se.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),M=d[0],R=d[1];if(M&&R){var H=M.split(`
`),ae=R.split(`
`);for(u=o=0;o<H.length&&!H[o].includes("DetermineComponentFrameRoot");)o++;for(;u<ae.length&&!ae[u].includes("DetermineComponentFrameRoot");)u++;if(o===H.length||u===ae.length)for(o=H.length-1,u=ae.length-1;1<=o&&0<=u&&H[o]!==ae[u];)u--;for(;1<=o&&0<=u;o--,u--)if(H[o]!==ae[u]){if(o!==1||u!==1)do if(o--,u--,0>u||H[o]!==ae[u]){var _e=`
`+H[o].replace(" at new "," at ");return t.displayName&&_e.includes("<anonymous>")&&(_e=_e.replace("<anonymous>",t.displayName)),_e}while(1<=o&&0<=u);break}}}finally{Pe=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?ie(a):""}function Ie(t){switch(t.tag){case 26:case 27:case 5:return ie(t.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 15:return ze(t.type,!1);case 11:return ze(t.type.render,!1);case 1:return ze(t.type,!0);case 31:return ie("Activity");default:return""}}function We(t){try{var n="";do n+=Ie(t),t=t.return;while(t);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}function He(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function rt(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function lt(t){var n=rt(t)?"checked":"value",a=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),o=""+t[n];if(!t.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var u=a.get,d=a.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(M){o=""+M,d.call(this,M)}}),Object.defineProperty(t,n,{enumerable:a.enumerable}),{getValue:function(){return o},setValue:function(M){o=""+M},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ye(t){t._valueTracker||(t._valueTracker=lt(t))}function Dt(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=rt(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}function kt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Yt=/[\n"\\]/g;function ft(t){return t.replace(Yt,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function cn(t,n,a,o,u,d,M,R){t.name="",M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?t.type=M:t.removeAttribute("type"),n!=null?M==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+He(n)):t.value!==""+He(n)&&(t.value=""+He(n)):M!=="submit"&&M!=="reset"||t.removeAttribute("value"),n!=null?En(t,M,He(n)):a!=null?En(t,M,He(a)):o!=null&&t.removeAttribute("value"),u==null&&d!=null&&(t.defaultChecked=!!d),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?t.name=""+He(R):t.removeAttribute("name")}function Ge(t,n,a,o,u,d,M,R){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(t.type=d),n!=null||a!=null){if(!(d!=="submit"&&d!=="reset"||n!=null))return;a=a!=null?""+He(a):"",n=n!=null?""+He(n):a,R||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=R?t.checked:!!o,t.defaultChecked=!!o,M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"&&(t.name=M)}function En(t,n,a){n==="number"&&kt(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function dt(t,n,a,o){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&o&&(t[a].defaultSelected=!0)}else{for(a=""+He(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Pn(t,n,a){if(n!=null&&(n=""+He(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+He(a):""}function qn(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(Z(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=He(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o)}function On(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Ta=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Lt(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||Ta.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function jt(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&Lt(t,u,o)}else for(var d in n)n.hasOwnProperty(d)&&Lt(t,d,n[d])}function ai(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ft=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ci=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function gi(t){return Ci.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}var Fr=null;function cu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Br=null,zr=null;function gp(t){var n=zn(t);if(n&&(t=n.stateNode)){var a=t[qt]||null;e:switch(t=n.stateNode,n.type){case"input":if(cn(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ft(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var u=o[qt]||null;if(!u)throw Error(r(90));cn(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&Dt(o)}break e;case"textarea":Pn(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&dt(t,!!a.multiple,n,!1)}}}var uu=!1;function vp(t,n,a){if(uu)return t(n,a);uu=!0;try{var o=t(n);return o}finally{if(uu=!1,(Br!==null||zr!==null)&&(Xl(),Br&&(n=Br,t=zr,zr=Br=null,gp(n),t)))for(n=0;n<t.length;n++)gp(t[n])}}function Vs(t,n){var a=t.stateNode;if(a===null)return null;var o=a[qt]||null;if(o===null)return null;a=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var Zi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),fu=!1;if(Zi)try{var ks={};Object.defineProperty(ks,"passive",{get:function(){fu=!0}}),window.addEventListener("test",ks,ks),window.removeEventListener("test",ks,ks)}catch{fu=!1}var Aa=null,du=null,ol=null;function _p(){if(ol)return ol;var t,n=du,a=n.length,o,u="value"in Aa?Aa.value:Aa.textContent,d=u.length;for(t=0;t<a&&n[t]===u[t];t++);var M=a-t;for(o=1;o<=M&&n[a-o]===u[d-o];o++);return ol=u.slice(t,1<o?1-o:void 0)}function ll(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function cl(){return!0}function xp(){return!1}function Hn(t){function n(a,o,u,d,M){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=d,this.target=M,this.currentTarget=null;for(var R in t)t.hasOwnProperty(R)&&(a=t[R],this[R]=a?a(d):d[R]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?cl:xp,this.isPropagationStopped=xp,this}return v(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=cl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=cl)},persist:function(){},isPersistent:cl}),n}var rr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ul=Hn(rr),Ws=v({},rr,{view:0,detail:0}),sx=Hn(Ws),hu,pu,Xs,fl=v({},Ws,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Xs&&(Xs&&t.type==="mousemove"?(hu=t.screenX-Xs.screenX,pu=t.screenY-Xs.screenY):pu=hu=0,Xs=t),hu)},movementY:function(t){return"movementY"in t?t.movementY:pu}}),Sp=Hn(fl),ox=v({},fl,{dataTransfer:0}),lx=Hn(ox),cx=v({},Ws,{relatedTarget:0}),mu=Hn(cx),ux=v({},rr,{animationName:0,elapsedTime:0,pseudoElement:0}),fx=Hn(ux),dx=v({},rr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),hx=Hn(dx),px=v({},rr,{data:0}),yp=Hn(px),mx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _x(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=vx[t])?!!n[t]:!1}function gu(){return _x}var xx=v({},Ws,{key:function(t){if(t.key){var n=mx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=ll(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?gx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gu,charCode:function(t){return t.type==="keypress"?ll(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ll(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Sx=Hn(xx),yx=v({},fl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Mp=Hn(yx),Mx=v({},Ws,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gu}),Ex=Hn(Mx),bx=v({},rr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Tx=Hn(bx),Ax=v({},fl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Rx=Hn(Ax),Cx=v({},rr,{newState:0,oldState:0}),wx=Hn(Cx),Dx=[9,13,27,32],vu=Zi&&"CompositionEvent"in window,qs=null;Zi&&"documentMode"in document&&(qs=document.documentMode);var Ux=Zi&&"TextEvent"in window&&!qs,Ep=Zi&&(!vu||qs&&8<qs&&11>=qs),bp=" ",Tp=!1;function Ap(t,n){switch(t){case"keyup":return Dx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Rp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Hr=!1;function Lx(t,n){switch(t){case"compositionend":return Rp(n);case"keypress":return n.which!==32?null:(Tp=!0,bp);case"textInput":return t=n.data,t===bp&&Tp?null:t;default:return null}}function Nx(t,n){if(Hr)return t==="compositionend"||!vu&&Ap(t,n)?(t=_p(),ol=du=Aa=null,Hr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Ep&&n.locale!=="ko"?null:n.data;default:return null}}var Px={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Px[t.type]:n==="textarea"}function wp(t,n,a,o){Br?zr?zr.push(o):zr=[o]:Br=o,n=Ql(n,"onChange"),0<n.length&&(a=new ul("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var Ys=null,js=null;function Ox(t){c0(t,0)}function dl(t){var n=qi(t);if(Dt(n))return t}function Dp(t,n){if(t==="change")return n}var Up=!1;if(Zi){var _u;if(Zi){var xu="oninput"in document;if(!xu){var Lp=document.createElement("div");Lp.setAttribute("oninput","return;"),xu=typeof Lp.oninput=="function"}_u=xu}else _u=!1;Up=_u&&(!document.documentMode||9<document.documentMode)}function Np(){Ys&&(Ys.detachEvent("onpropertychange",Pp),js=Ys=null)}function Pp(t){if(t.propertyName==="value"&&dl(js)){var n=[];wp(n,js,t,cu(t)),vp(Ox,n)}}function Ix(t,n,a){t==="focusin"?(Np(),Ys=n,js=a,Ys.attachEvent("onpropertychange",Pp)):t==="focusout"&&Np()}function Fx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return dl(js)}function Bx(t,n){if(t==="click")return dl(n)}function zx(t,n){if(t==="input"||t==="change")return dl(n)}function Hx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Yn=typeof Object.is=="function"?Object.is:Hx;function Zs(t,n){if(Yn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!Xt.call(n,u)||!Yn(t[u],n[u]))return!1}return!0}function Op(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ip(t,n){var a=Op(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Op(a)}}function Fp(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Fp(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Bp(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=kt(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=kt(t.document)}return n}function Su(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Gx=Zi&&"documentMode"in document&&11>=document.documentMode,Gr=null,yu=null,Ks=null,Mu=!1;function zp(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Mu||Gr==null||Gr!==kt(o)||(o=Gr,"selectionStart"in o&&Su(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Ks&&Zs(Ks,o)||(Ks=o,o=Ql(yu,"onSelect"),0<o.length&&(n=new ul("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=Gr)))}function sr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Vr={animationend:sr("Animation","AnimationEnd"),animationiteration:sr("Animation","AnimationIteration"),animationstart:sr("Animation","AnimationStart"),transitionrun:sr("Transition","TransitionRun"),transitionstart:sr("Transition","TransitionStart"),transitioncancel:sr("Transition","TransitionCancel"),transitionend:sr("Transition","TransitionEnd")},Eu={},Hp={};Zi&&(Hp=document.createElement("div").style,"AnimationEvent"in window||(delete Vr.animationend.animation,delete Vr.animationiteration.animation,delete Vr.animationstart.animation),"TransitionEvent"in window||delete Vr.transitionend.transition);function or(t){if(Eu[t])return Eu[t];if(!Vr[t])return t;var n=Vr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Hp)return Eu[t]=n[a];return t}var Gp=or("animationend"),Vp=or("animationiteration"),kp=or("animationstart"),Vx=or("transitionrun"),kx=or("transitionstart"),Wx=or("transitioncancel"),Wp=or("transitionend"),Xp=new Map,bu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");bu.push("scrollEnd");function vi(t,n){Xp.set(t,n),ii(n,[t])}var qp=new WeakMap;function ri(t,n){if(typeof t=="object"&&t!==null){var a=qp.get(t);return a!==void 0?a:(n={value:t,source:n,stack:We(n)},qp.set(t,n),n)}return{value:t,source:n,stack:We(n)}}var si=[],kr=0,Tu=0;function hl(){for(var t=kr,n=Tu=kr=0;n<t;){var a=si[n];si[n++]=null;var o=si[n];si[n++]=null;var u=si[n];si[n++]=null;var d=si[n];if(si[n++]=null,o!==null&&u!==null){var M=o.pending;M===null?u.next=u:(u.next=M.next,M.next=u),o.pending=u}d!==0&&Yp(a,u,d)}}function pl(t,n,a,o){si[kr++]=t,si[kr++]=n,si[kr++]=a,si[kr++]=o,Tu|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Au(t,n,a,o){return pl(t,n,a,o),ml(t)}function Wr(t,n){return pl(t,null,null,n),ml(t)}function Yp(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var u=!1,d=t.return;d!==null;)d.childLanes|=a,o=d.alternate,o!==null&&(o.childLanes|=a),d.tag===22&&(t=d.stateNode,t===null||t._visibility&1||(u=!0)),t=d,d=d.return;return t.tag===3?(d=t.stateNode,u&&n!==null&&(u=31-$(a),t=d.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=a|536870912),d):null}function ml(t){if(50<Mo)throw Mo=0,Nf=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Xr={};function Xx(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(t,n,a,o){return new Xx(t,n,a,o)}function Ru(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ki(t,n){var a=t.alternate;return a===null?(a=jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function jp(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function gl(t,n,a,o,u,d){var M=0;if(o=t,typeof t=="function")Ru(t)&&(M=1);else if(typeof t=="string")M=YS(t,a,Ee.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case B:return t=jn(31,a,n,u),t.elementType=B,t.lanes=d,t;case b:return lr(a.children,u,d,n);case w:M=8,u|=24;break;case S:return t=jn(12,a,n,u|2),t.elementType=S,t.lanes=d,t;case L:return t=jn(13,a,n,u),t.elementType=L,t.lanes=d,t;case O:return t=jn(19,a,n,u),t.elementType=O,t.lanes=d,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case x:case D:M=10;break e;case F:M=9;break e;case C:M=11;break e;case I:M=14;break e;case T:M=16,o=null;break e}M=29,a=Error(r(130,t===null?"null":typeof t,"")),o=null}return n=jn(M,a,n,u),n.elementType=t,n.type=o,n.lanes=d,n}function lr(t,n,a,o){return t=jn(7,t,o,n),t.lanes=a,t}function Cu(t,n,a){return t=jn(6,t,null,n),t.lanes=a,t}function wu(t,n,a){return n=jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var qr=[],Yr=0,vl=null,_l=0,oi=[],li=0,cr=null,Qi=1,Ji="";function ur(t,n){qr[Yr++]=_l,qr[Yr++]=vl,vl=t,_l=n}function Zp(t,n,a){oi[li++]=Qi,oi[li++]=Ji,oi[li++]=cr,cr=t;var o=Qi;t=Ji;var u=32-$(o)-1;o&=~(1<<u),a+=1;var d=32-$(n)+u;if(30<d){var M=u-u%5;d=(o&(1<<M)-1).toString(32),o>>=M,u-=M,Qi=1<<32-$(n)+u|a<<u|o,Ji=d+t}else Qi=1<<d|a<<u|o,Ji=t}function Du(t){t.return!==null&&(ur(t,1),Zp(t,1,0))}function Uu(t){for(;t===vl;)vl=qr[--Yr],qr[Yr]=null,_l=qr[--Yr],qr[Yr]=null;for(;t===cr;)cr=oi[--li],oi[li]=null,Ji=oi[--li],oi[li]=null,Qi=oi[--li],oi[li]=null}var In=null,$t=null,Ut=!1,fr=null,wi=!1,Lu=Error(r(519));function dr(t){var n=Error(r(418,""));throw $s(ri(n,t)),Lu}function Kp(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[ot]=t,n[qt]=o,a){case"dialog":vt("cancel",n),vt("close",n);break;case"iframe":case"object":case"embed":vt("load",n);break;case"video":case"audio":for(a=0;a<bo.length;a++)vt(bo[a],n);break;case"source":vt("error",n);break;case"img":case"image":case"link":vt("error",n),vt("load",n);break;case"details":vt("toggle",n);break;case"input":vt("invalid",n),Ge(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0),Ye(n);break;case"select":vt("invalid",n);break;case"textarea":vt("invalid",n),qn(n,o.value,o.defaultValue,o.children),Ye(n)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||h0(n.textContent,a)?(o.popover!=null&&(vt("beforetoggle",n),vt("toggle",n)),o.onScroll!=null&&vt("scroll",n),o.onScrollEnd!=null&&vt("scrollend",n),o.onClick!=null&&(n.onclick=Jl),n=!0):n=!1,n||dr(t)}function Qp(t){for(In=t.return;In;)switch(In.tag){case 5:case 13:wi=!1;return;case 27:case 3:wi=!0;return;default:In=In.return}}function Qs(t){if(t!==In)return!1;if(!Ut)return Qp(t),Ut=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Zf(t.type,t.memoizedProps)),a=!a),a&&$t&&dr(t),Qp(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8)if(a=t.data,a==="/$"){if(n===0){$t=xi(t.nextSibling);break e}n--}else a!=="$"&&a!=="$!"&&a!=="$?"||n++;t=t.nextSibling}$t=null}}else n===27?(n=$t,Va(t.type)?(t=$f,$f=null,$t=t):$t=n):$t=In?xi(t.stateNode.nextSibling):null;return!0}function Js(){$t=In=null,Ut=!1}function Jp(){var t=fr;return t!==null&&(kn===null?kn=t:kn.push.apply(kn,t),fr=null),t}function $s(t){fr===null?fr=[t]:fr.push(t)}var Nu=J(null),hr=null,$i=null;function Ra(t,n,a){Te(Nu,n._currentValue),n._currentValue=a}function ea(t){t._currentValue=Nu.current,he(Nu)}function Pu(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function Ou(t,n,a,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var d=u.dependencies;if(d!==null){var M=u.child;d=d.firstContext;e:for(;d!==null;){var R=d;d=u;for(var H=0;H<n.length;H++)if(R.context===n[H]){d.lanes|=a,R=d.alternate,R!==null&&(R.lanes|=a),Pu(d.return,a,t),o||(M=null);break e}d=R.next}}else if(u.tag===18){if(M=u.return,M===null)throw Error(r(341));M.lanes|=a,d=M.alternate,d!==null&&(d.lanes|=a),Pu(M,a,t),M=null}else M=u.child;if(M!==null)M.return=u;else for(M=u;M!==null;){if(M===t){M=null;break}if(u=M.sibling,u!==null){u.return=M.return,M=u;break}M=M.return}u=M}}function eo(t,n,a,o){t=null;for(var u=n,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var M=u.alternate;if(M===null)throw Error(r(387));if(M=M.memoizedProps,M!==null){var R=u.type;Yn(u.pendingProps.value,M.value)||(t!==null?t.push(R):t=[R])}}else if(u===Ae.current){if(M=u.alternate,M===null)throw Error(r(387));M.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Do):t=[Do])}u=u.return}t!==null&&Ou(n,t,a,o),n.flags|=262144}function xl(t){for(t=t.firstContext;t!==null;){if(!Yn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function pr(t){hr=t,$i=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return $p(hr,t)}function Sl(t,n){return hr===null&&pr(t),$p(t,n)}function $p(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},$i===null){if(t===null)throw Error(r(308));$i=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else $i=$i.next=n;return a}var qx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Yx=s.unstable_scheduleCallback,jx=s.unstable_NormalPriority,pn={$$typeof:D,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Iu(){return{controller:new qx,data:new Map,refCount:0}}function to(t){t.refCount--,t.refCount===0&&Yx(jx,function(){t.controller.abort()})}var no=null,Fu=0,jr=0,Zr=null;function Zx(t,n){if(no===null){var a=no=[];Fu=0,jr=Hf(),Zr={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Fu++,n.then(em,em),n}function em(){if(--Fu===0&&no!==null){Zr!==null&&(Zr.status="fulfilled");var t=no;no=null,jr=0,Zr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Kx(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var tm=z.S;z.S=function(t,n){typeof n=="object"&&n!==null&&typeof n.then=="function"&&Zx(t,n),tm!==null&&tm(t,n)};var mr=J(null);function Bu(){var t=mr.current;return t!==null?t:Wt.pooledCache}function yl(t,n){n===null?Te(mr,mr.current):Te(mr,n.pool)}function nm(){var t=Bu();return t===null?null:{parent:pn._currentValue,pool:t}}var io=Error(r(460)),im=Error(r(474)),Ml=Error(r(542)),zu={then:function(){}};function am(t){return t=t.status,t==="fulfilled"||t==="rejected"}function El(){}function rm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(El,El),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,om(t),t;default:if(typeof n.status=="string")n.then(El,El);else{if(t=Wt,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,om(t),t}throw ao=n,io}}var ao=null;function sm(){if(ao===null)throw Error(r(459));var t=ao;return ao=null,t}function om(t){if(t===io||t===Ml)throw Error(r(483))}var Ca=!1;function Hu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Gu(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function wa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Da(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Pt&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=ml(t),Yp(t,null,a),n}return pl(t,o,n,a),ml(t)}function ro(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Le(t,a)}}function Vu(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,d=null;if(a=a.firstBaseUpdate,a!==null){do{var M={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};d===null?u=d=M:d=d.next=M,a=a.next}while(a!==null);d===null?u=d=n:d=d.next=n}else u=d=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var ku=!1;function so(){if(ku){var t=Zr;if(t!==null)throw t}}function oo(t,n,a,o){ku=!1;var u=t.updateQueue;Ca=!1;var d=u.firstBaseUpdate,M=u.lastBaseUpdate,R=u.shared.pending;if(R!==null){u.shared.pending=null;var H=R,ae=H.next;H.next=null,M===null?d=ae:M.next=ae,M=H;var _e=t.alternate;_e!==null&&(_e=_e.updateQueue,R=_e.lastBaseUpdate,R!==M&&(R===null?_e.firstBaseUpdate=ae:R.next=ae,_e.lastBaseUpdate=H))}if(d!==null){var Me=u.baseState;M=0,_e=ae=H=null,R=d;do{var se=R.lane&-536870913,ce=se!==R.lane;if(ce?(yt&se)===se:(o&se)===se){se!==0&&se===jr&&(ku=!0),_e!==null&&(_e=_e.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});e:{var tt=t,$e=R;se=n;var Ht=a;switch($e.tag){case 1:if(tt=$e.payload,typeof tt=="function"){Me=tt.call(Ht,Me,se);break e}Me=tt;break e;case 3:tt.flags=tt.flags&-65537|128;case 0:if(tt=$e.payload,se=typeof tt=="function"?tt.call(Ht,Me,se):tt,se==null)break e;Me=v({},Me,se);break e;case 2:Ca=!0}}se=R.callback,se!==null&&(t.flags|=64,ce&&(t.flags|=8192),ce=u.callbacks,ce===null?u.callbacks=[se]:ce.push(se))}else ce={lane:se,tag:R.tag,payload:R.payload,callback:R.callback,next:null},_e===null?(ae=_e=ce,H=Me):_e=_e.next=ce,M|=se;if(R=R.next,R===null){if(R=u.shared.pending,R===null)break;ce=R,R=ce.next,ce.next=null,u.lastBaseUpdate=ce,u.shared.pending=null}}while(!0);_e===null&&(H=Me),u.baseState=H,u.firstBaseUpdate=ae,u.lastBaseUpdate=_e,d===null&&(u.shared.lanes=0),Ba|=M,t.lanes=M,t.memoizedState=Me}}function lm(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function cm(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)lm(a[t],n)}var Kr=J(null),bl=J(0);function um(t,n){t=oa,Te(bl,t),Te(Kr,n),oa=t|n.baseLanes}function Wu(){Te(bl,oa),Te(Kr,Kr.current)}function Xu(){oa=bl.current,he(Kr),he(bl)}var Ua=0,pt=null,Bt=null,un=null,Tl=!1,Qr=!1,gr=!1,Al=0,lo=0,Jr=null,Qx=0;function sn(){throw Error(r(321))}function qu(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Yn(t[a],n[a]))return!1;return!0}function Yu(t,n,a,o,u,d){return Ua=d,pt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,z.H=t===null||t.memoizedState===null?Ym:jm,gr=!1,d=a(o,u),gr=!1,Qr&&(d=dm(n,a,o,u)),fm(t),d}function fm(t){z.H=Ll;var n=Bt!==null&&Bt.next!==null;if(Ua=0,un=Bt=pt=null,Tl=!1,lo=0,Jr=null,n)throw Error(r(300));t===null||_n||(t=t.dependencies,t!==null&&xl(t)&&(_n=!0))}function dm(t,n,a,o){pt=t;var u=0;do{if(Qr&&(Jr=null),lo=0,Qr=!1,25<=u)throw Error(r(301));if(u+=1,un=Bt=null,t.updateQueue!=null){var d=t.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}z.H=aS,d=n(a,o)}while(Qr);return d}function Jx(){var t=z.H,n=t.useState()[0];return n=typeof n.then=="function"?co(n):n,t=t.useState()[0],(Bt!==null?Bt.memoizedState:null)!==t&&(pt.flags|=1024),n}function ju(){var t=Al!==0;return Al=0,t}function Zu(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Ku(t){if(Tl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Tl=!1}Ua=0,un=Bt=pt=null,Qr=!1,lo=Al=0,Jr=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?pt.memoizedState=un=t:un=un.next=t,un}function fn(){if(Bt===null){var t=pt.alternate;t=t!==null?t.memoizedState:null}else t=Bt.next;var n=un===null?pt.memoizedState:un.next;if(n!==null)un=n,Bt=t;else{if(t===null)throw pt.alternate===null?Error(r(467)):Error(r(310));Bt=t,t={memoizedState:Bt.memoizedState,baseState:Bt.baseState,baseQueue:Bt.baseQueue,queue:Bt.queue,next:null},un===null?pt.memoizedState=un=t:un=un.next=t}return un}function Qu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function co(t){var n=lo;return lo+=1,Jr===null&&(Jr=[]),t=rm(Jr,t,n),n=pt,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,z.H=n===null||n.memoizedState===null?Ym:jm),t}function Rl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return co(t);if(t.$$typeof===D)return wn(t)}throw Error(r(438,String(t)))}function Ju(t){var n=null,a=pt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=pt.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Qu(),pt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=j;return n.index++,a}function ta(t,n){return typeof n=="function"?n(t):n}function Cl(t){var n=fn();return $u(n,Bt,t)}function $u(t,n,a){var o=t.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var u=t.baseQueue,d=o.pending;if(d!==null){if(u!==null){var M=u.next;u.next=d.next,d.next=M}n.baseQueue=u=d,o.pending=null}if(d=t.baseState,u===null)t.memoizedState=d;else{n=u.next;var R=M=null,H=null,ae=n,_e=!1;do{var Me=ae.lane&-536870913;if(Me!==ae.lane?(yt&Me)===Me:(Ua&Me)===Me){var se=ae.revertLane;if(se===0)H!==null&&(H=H.next={lane:0,revertLane:0,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null}),Me===jr&&(_e=!0);else if((Ua&se)===se){ae=ae.next,se===jr&&(_e=!0);continue}else Me={lane:0,revertLane:ae.revertLane,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null},H===null?(R=H=Me,M=d):H=H.next=Me,pt.lanes|=se,Ba|=se;Me=ae.action,gr&&a(d,Me),d=ae.hasEagerState?ae.eagerState:a(d,Me)}else se={lane:Me,revertLane:ae.revertLane,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null},H===null?(R=H=se,M=d):H=H.next=se,pt.lanes|=Me,Ba|=Me;ae=ae.next}while(ae!==null&&ae!==n);if(H===null?M=d:H.next=R,!Yn(d,t.memoizedState)&&(_n=!0,_e&&(a=Zr,a!==null)))throw a;t.memoizedState=d,t.baseState=M,t.baseQueue=H,o.lastRenderedState=d}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function ef(t){var n=fn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var o=a.dispatch,u=a.pending,d=n.memoizedState;if(u!==null){a.pending=null;var M=u=u.next;do d=t(d,M.action),M=M.next;while(M!==u);Yn(d,n.memoizedState)||(_n=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),a.lastRenderedState=d}return[d,o]}function hm(t,n,a){var o=pt,u=fn(),d=Ut;if(d){if(a===void 0)throw Error(r(407));a=a()}else a=n();var M=!Yn((Bt||u).memoizedState,a);M&&(u.memoizedState=a,_n=!0),u=u.queue;var R=gm.bind(null,o,u,t);if(uo(2048,8,R,[t]),u.getSnapshot!==n||M||un!==null&&un.memoizedState.tag&1){if(o.flags|=2048,$r(9,wl(),mm.bind(null,o,u,a,n),null),Wt===null)throw Error(r(349));d||(Ua&124)!==0||pm(o,n,a)}return a}function pm(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pt.updateQueue,n===null?(n=Qu(),pt.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function mm(t,n,a,o){n.value=a,n.getSnapshot=o,vm(n)&&_m(t)}function gm(t,n,a){return a(function(){vm(n)&&_m(t)})}function vm(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Yn(t,a)}catch{return!0}}function _m(t){var n=Wr(t,2);n!==null&&$n(n,t,2)}function tf(t){var n=Gn();if(typeof t=="function"){var a=t;if(t=a(),gr){K(!0);try{a()}finally{K(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ta,lastRenderedState:t},n}function xm(t,n,a,o){return t.baseState=a,$u(t,Bt,typeof o=="function"?o:ta)}function $x(t,n,a,o,u){if(Ul(t))throw Error(r(485));if(t=n.action,t!==null){var d={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(M){d.listeners.push(M)}};z.T!==null?a(!0):d.isTransition=!1,o(d),a=n.pending,a===null?(d.next=n.pending=d,Sm(n,d)):(d.next=a.next,n.pending=a.next=d)}}function Sm(t,n){var a=n.action,o=n.payload,u=t.state;if(n.isTransition){var d=z.T,M={};z.T=M;try{var R=a(u,o),H=z.S;H!==null&&H(M,R),ym(t,n,R)}catch(ae){nf(t,n,ae)}finally{z.T=d}}else try{d=a(u,o),ym(t,n,d)}catch(ae){nf(t,n,ae)}}function ym(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Mm(t,n,o)},function(o){return nf(t,n,o)}):Mm(t,n,a)}function Mm(t,n,a){n.status="fulfilled",n.value=a,Em(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Sm(t,a)))}function nf(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Em(n),n=n.next;while(n!==o)}t.action=null}function Em(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function bm(t,n){return n}function Tm(t,n){if(Ut){var a=Wt.formState;if(a!==null){e:{var o=pt;if(Ut){if($t){t:{for(var u=$t,d=wi;u.nodeType!==8;){if(!d){u=null;break t}if(u=xi(u.nextSibling),u===null){u=null;break t}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){$t=xi(u.nextSibling),o=u.data==="F!";break e}}dr(o)}o=!1}o&&(n=a[0])}}return a=Gn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bm,lastRenderedState:n},a.queue=o,a=Wm.bind(null,pt,o),o.dispatch=a,o=tf(!1),d=lf.bind(null,pt,!1,o.queue),o=Gn(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,a=$x.bind(null,pt,u,d,a),u.dispatch=a,o.memoizedState=t,[n,a,!1]}function Am(t){var n=fn();return Rm(n,Bt,t)}function Rm(t,n,a){if(n=$u(t,n,bm)[0],t=Cl(ta)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=co(n)}catch(M){throw M===io?Ml:M}else o=n;n=fn();var u=n.queue,d=u.dispatch;return a!==n.memoizedState&&(pt.flags|=2048,$r(9,wl(),eS.bind(null,u,a),null)),[o,d,t]}function eS(t,n){t.action=n}function Cm(t){var n=fn(),a=Bt;if(a!==null)return Rm(n,a,t);fn(),n=n.memoizedState,a=fn();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function $r(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=pt.updateQueue,n===null&&(n=Qu(),pt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function wl(){return{destroy:void 0,resource:void 0}}function wm(){return fn().memoizedState}function Dl(t,n,a,o){var u=Gn();o=o===void 0?null:o,pt.flags|=t,u.memoizedState=$r(1|n,wl(),a,o)}function uo(t,n,a,o){var u=fn();o=o===void 0?null:o;var d=u.memoizedState.inst;Bt!==null&&o!==null&&qu(o,Bt.memoizedState.deps)?u.memoizedState=$r(n,d,a,o):(pt.flags|=t,u.memoizedState=$r(1|n,d,a,o))}function Dm(t,n){Dl(8390656,8,t,n)}function Um(t,n){uo(2048,8,t,n)}function Lm(t,n){return uo(4,2,t,n)}function Nm(t,n){return uo(4,4,t,n)}function Pm(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Om(t,n,a){a=a!=null?a.concat([t]):null,uo(4,4,Pm.bind(null,n,t),a)}function af(){}function Im(t,n){var a=fn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&qu(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function Fm(t,n){var a=fn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&qu(n,o[1]))return o[0];if(o=t(),gr){K(!0);try{t()}finally{K(!1)}}return a.memoizedState=[o,n],o}function rf(t,n,a){return a===void 0||(Ua&1073741824)!==0?t.memoizedState=n:(t.memoizedState=a,t=Hg(),pt.lanes|=t,Ba|=t,a)}function Bm(t,n,a,o){return Yn(a,n)?a:Kr.current!==null?(t=rf(t,a,o),Yn(t,n)||(_n=!0),t):(Ua&42)===0?(_n=!0,t.memoizedState=a):(t=Hg(),pt.lanes|=t,Ba|=t,n)}function zm(t,n,a,o,u){var d=G.p;G.p=d!==0&&8>d?d:8;var M=z.T,R={};z.T=R,lf(t,!1,n,a);try{var H=u(),ae=z.S;if(ae!==null&&ae(R,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var _e=Kx(H,o);fo(t,n,_e,Jn(t))}else fo(t,n,o,Jn(t))}catch(Me){fo(t,n,{then:function(){},status:"rejected",reason:Me},Jn())}finally{G.p=d,z.T=M}}function tS(){}function sf(t,n,a,o){if(t.tag!==5)throw Error(r(476));var u=Hm(t).queue;zm(t,u,n,ne,a===null?tS:function(){return Gm(t),a(o)})}function Hm(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ne,baseState:ne,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ta,lastRenderedState:ne},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ta,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Gm(t){var n=Hm(t).next.queue;fo(t,n,{},Jn())}function of(){return wn(Do)}function Vm(){return fn().memoizedState}function km(){return fn().memoizedState}function nS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Jn();t=wa(a);var o=Da(n,t,a);o!==null&&($n(o,n,a),ro(o,n,a)),n={cache:Iu()},t.payload=n;return}n=n.return}}function iS(t,n,a){var o=Jn();a={lane:o,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null},Ul(t)?Xm(n,a):(a=Au(t,n,a,o),a!==null&&($n(a,t,o),qm(a,n,o)))}function Wm(t,n,a){var o=Jn();fo(t,n,a,o)}function fo(t,n,a,o){var u={lane:o,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ul(t))Xm(n,u);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var M=n.lastRenderedState,R=d(M,a);if(u.hasEagerState=!0,u.eagerState=R,Yn(R,M))return pl(t,n,u,0),Wt===null&&hl(),!1}catch{}finally{}if(a=Au(t,n,u,o),a!==null)return $n(a,t,o),qm(a,n,o),!0}return!1}function lf(t,n,a,o){if(o={lane:2,revertLane:Hf(),action:o,hasEagerState:!1,eagerState:null,next:null},Ul(t)){if(n)throw Error(r(479))}else n=Au(t,a,o,2),n!==null&&$n(n,t,2)}function Ul(t){var n=t.alternate;return t===pt||n!==null&&n===pt}function Xm(t,n){Qr=Tl=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function qm(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Le(t,a)}}var Ll={readContext:wn,use:Rl,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn},Ym={readContext:wn,use:Rl,useCallback:function(t,n){return Gn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:Dm,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Dl(4194308,4,Pm.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Dl(4194308,4,t,n)},useInsertionEffect:function(t,n){Dl(4,2,t,n)},useMemo:function(t,n){var a=Gn();n=n===void 0?null:n;var o=t();if(gr){K(!0);try{t()}finally{K(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=Gn();if(a!==void 0){var u=a(n);if(gr){K(!0);try{a(n)}finally{K(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=iS.bind(null,pt,t),[o.memoizedState,t]},useRef:function(t){var n=Gn();return t={current:t},n.memoizedState=t},useState:function(t){t=tf(t);var n=t.queue,a=Wm.bind(null,pt,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:af,useDeferredValue:function(t,n){var a=Gn();return rf(a,t,n)},useTransition:function(){var t=tf(!1);return t=zm.bind(null,pt,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=pt,u=Gn();if(Ut){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Wt===null)throw Error(r(349));(yt&124)!==0||pm(o,n,a)}u.memoizedState=a;var d={value:a,getSnapshot:n};return u.queue=d,Dm(gm.bind(null,o,d,t),[t]),o.flags|=2048,$r(9,wl(),mm.bind(null,o,d,a,n),null),a},useId:function(){var t=Gn(),n=Wt.identifierPrefix;if(Ut){var a=Ji,o=Qi;a=(o&~(1<<32-$(o)-1)).toString(32)+a,n="«"+n+"R"+a,a=Al++,0<a&&(n+="H"+a.toString(32)),n+="»"}else a=Qx++,n="«"+n+"r"+a.toString(32)+"»";return t.memoizedState=n},useHostTransitionStatus:of,useFormState:Tm,useActionState:Tm,useOptimistic:function(t){var n=Gn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=lf.bind(null,pt,!0,a),a.dispatch=n,[t,n]},useMemoCache:Ju,useCacheRefresh:function(){return Gn().memoizedState=nS.bind(null,pt)}},jm={readContext:wn,use:Rl,useCallback:Im,useContext:wn,useEffect:Um,useImperativeHandle:Om,useInsertionEffect:Lm,useLayoutEffect:Nm,useMemo:Fm,useReducer:Cl,useRef:wm,useState:function(){return Cl(ta)},useDebugValue:af,useDeferredValue:function(t,n){var a=fn();return Bm(a,Bt.memoizedState,t,n)},useTransition:function(){var t=Cl(ta)[0],n=fn().memoizedState;return[typeof t=="boolean"?t:co(t),n]},useSyncExternalStore:hm,useId:Vm,useHostTransitionStatus:of,useFormState:Am,useActionState:Am,useOptimistic:function(t,n){var a=fn();return xm(a,Bt,t,n)},useMemoCache:Ju,useCacheRefresh:km},aS={readContext:wn,use:Rl,useCallback:Im,useContext:wn,useEffect:Um,useImperativeHandle:Om,useInsertionEffect:Lm,useLayoutEffect:Nm,useMemo:Fm,useReducer:ef,useRef:wm,useState:function(){return ef(ta)},useDebugValue:af,useDeferredValue:function(t,n){var a=fn();return Bt===null?rf(a,t,n):Bm(a,Bt.memoizedState,t,n)},useTransition:function(){var t=ef(ta)[0],n=fn().memoizedState;return[typeof t=="boolean"?t:co(t),n]},useSyncExternalStore:hm,useId:Vm,useHostTransitionStatus:of,useFormState:Cm,useActionState:Cm,useOptimistic:function(t,n){var a=fn();return Bt!==null?xm(a,Bt,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Ju,useCacheRefresh:km},es=null,ho=0;function Nl(t){var n=ho;return ho+=1,es===null&&(es=[]),rm(es,t,n)}function po(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Pl(t,n){throw n.$$typeof===_?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Zm(t){var n=t._init;return n(t._payload)}function Km(t){function n(Q,k){if(t){var ee=Q.deletions;ee===null?(Q.deletions=[k],Q.flags|=16):ee.push(k)}}function a(Q,k){if(!t)return null;for(;k!==null;)n(Q,k),k=k.sibling;return null}function o(Q){for(var k=new Map;Q!==null;)Q.key!==null?k.set(Q.key,Q):k.set(Q.index,Q),Q=Q.sibling;return k}function u(Q,k){return Q=Ki(Q,k),Q.index=0,Q.sibling=null,Q}function d(Q,k,ee){return Q.index=ee,t?(ee=Q.alternate,ee!==null?(ee=ee.index,ee<k?(Q.flags|=67108866,k):ee):(Q.flags|=67108866,k)):(Q.flags|=1048576,k)}function M(Q){return t&&Q.alternate===null&&(Q.flags|=67108866),Q}function R(Q,k,ee,ye){return k===null||k.tag!==6?(k=Cu(ee,Q.mode,ye),k.return=Q,k):(k=u(k,ee),k.return=Q,k)}function H(Q,k,ee,ye){var Ve=ee.type;return Ve===b?_e(Q,k,ee.props.children,ye,ee.key):k!==null&&(k.elementType===Ve||typeof Ve=="object"&&Ve!==null&&Ve.$$typeof===T&&Zm(Ve)===k.type)?(k=u(k,ee.props),po(k,ee),k.return=Q,k):(k=gl(ee.type,ee.key,ee.props,null,Q.mode,ye),po(k,ee),k.return=Q,k)}function ae(Q,k,ee,ye){return k===null||k.tag!==4||k.stateNode.containerInfo!==ee.containerInfo||k.stateNode.implementation!==ee.implementation?(k=wu(ee,Q.mode,ye),k.return=Q,k):(k=u(k,ee.children||[]),k.return=Q,k)}function _e(Q,k,ee,ye,Ve){return k===null||k.tag!==7?(k=lr(ee,Q.mode,ye,Ve),k.return=Q,k):(k=u(k,ee),k.return=Q,k)}function Me(Q,k,ee){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=Cu(""+k,Q.mode,ee),k.return=Q,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case g:return ee=gl(k.type,k.key,k.props,null,Q.mode,ee),po(ee,k),ee.return=Q,ee;case y:return k=wu(k,Q.mode,ee),k.return=Q,k;case T:var ye=k._init;return k=ye(k._payload),Me(Q,k,ee)}if(Z(k)||Y(k))return k=lr(k,Q.mode,ee,null),k.return=Q,k;if(typeof k.then=="function")return Me(Q,Nl(k),ee);if(k.$$typeof===D)return Me(Q,Sl(Q,k),ee);Pl(Q,k)}return null}function se(Q,k,ee,ye){var Ve=k!==null?k.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint")return Ve!==null?null:R(Q,k,""+ee,ye);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case g:return ee.key===Ve?H(Q,k,ee,ye):null;case y:return ee.key===Ve?ae(Q,k,ee,ye):null;case T:return Ve=ee._init,ee=Ve(ee._payload),se(Q,k,ee,ye)}if(Z(ee)||Y(ee))return Ve!==null?null:_e(Q,k,ee,ye,null);if(typeof ee.then=="function")return se(Q,k,Nl(ee),ye);if(ee.$$typeof===D)return se(Q,k,Sl(Q,ee),ye);Pl(Q,ee)}return null}function ce(Q,k,ee,ye,Ve){if(typeof ye=="string"&&ye!==""||typeof ye=="number"||typeof ye=="bigint")return Q=Q.get(ee)||null,R(k,Q,""+ye,Ve);if(typeof ye=="object"&&ye!==null){switch(ye.$$typeof){case g:return Q=Q.get(ye.key===null?ee:ye.key)||null,H(k,Q,ye,Ve);case y:return Q=Q.get(ye.key===null?ee:ye.key)||null,ae(k,Q,ye,Ve);case T:var mt=ye._init;return ye=mt(ye._payload),ce(Q,k,ee,ye,Ve)}if(Z(ye)||Y(ye))return Q=Q.get(ee)||null,_e(k,Q,ye,Ve,null);if(typeof ye.then=="function")return ce(Q,k,ee,Nl(ye),Ve);if(ye.$$typeof===D)return ce(Q,k,ee,Sl(k,ye),Ve);Pl(k,ye)}return null}function tt(Q,k,ee,ye){for(var Ve=null,mt=null,Ze=k,et=k=0,Sn=null;Ze!==null&&et<ee.length;et++){Ze.index>et?(Sn=Ze,Ze=null):Sn=Ze.sibling;var bt=se(Q,Ze,ee[et],ye);if(bt===null){Ze===null&&(Ze=Sn);break}t&&Ze&&bt.alternate===null&&n(Q,Ze),k=d(bt,k,et),mt===null?Ve=bt:mt.sibling=bt,mt=bt,Ze=Sn}if(et===ee.length)return a(Q,Ze),Ut&&ur(Q,et),Ve;if(Ze===null){for(;et<ee.length;et++)Ze=Me(Q,ee[et],ye),Ze!==null&&(k=d(Ze,k,et),mt===null?Ve=Ze:mt.sibling=Ze,mt=Ze);return Ut&&ur(Q,et),Ve}for(Ze=o(Ze);et<ee.length;et++)Sn=ce(Ze,Q,et,ee[et],ye),Sn!==null&&(t&&Sn.alternate!==null&&Ze.delete(Sn.key===null?et:Sn.key),k=d(Sn,k,et),mt===null?Ve=Sn:mt.sibling=Sn,mt=Sn);return t&&Ze.forEach(function(Ya){return n(Q,Ya)}),Ut&&ur(Q,et),Ve}function $e(Q,k,ee,ye){if(ee==null)throw Error(r(151));for(var Ve=null,mt=null,Ze=k,et=k=0,Sn=null,bt=ee.next();Ze!==null&&!bt.done;et++,bt=ee.next()){Ze.index>et?(Sn=Ze,Ze=null):Sn=Ze.sibling;var Ya=se(Q,Ze,bt.value,ye);if(Ya===null){Ze===null&&(Ze=Sn);break}t&&Ze&&Ya.alternate===null&&n(Q,Ze),k=d(Ya,k,et),mt===null?Ve=Ya:mt.sibling=Ya,mt=Ya,Ze=Sn}if(bt.done)return a(Q,Ze),Ut&&ur(Q,et),Ve;if(Ze===null){for(;!bt.done;et++,bt=ee.next())bt=Me(Q,bt.value,ye),bt!==null&&(k=d(bt,k,et),mt===null?Ve=bt:mt.sibling=bt,mt=bt);return Ut&&ur(Q,et),Ve}for(Ze=o(Ze);!bt.done;et++,bt=ee.next())bt=ce(Ze,Q,et,bt.value,ye),bt!==null&&(t&&bt.alternate!==null&&Ze.delete(bt.key===null?et:bt.key),k=d(bt,k,et),mt===null?Ve=bt:mt.sibling=bt,mt=bt);return t&&Ze.forEach(function(ry){return n(Q,ry)}),Ut&&ur(Q,et),Ve}function Ht(Q,k,ee,ye){if(typeof ee=="object"&&ee!==null&&ee.type===b&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case g:e:{for(var Ve=ee.key;k!==null;){if(k.key===Ve){if(Ve=ee.type,Ve===b){if(k.tag===7){a(Q,k.sibling),ye=u(k,ee.props.children),ye.return=Q,Q=ye;break e}}else if(k.elementType===Ve||typeof Ve=="object"&&Ve!==null&&Ve.$$typeof===T&&Zm(Ve)===k.type){a(Q,k.sibling),ye=u(k,ee.props),po(ye,ee),ye.return=Q,Q=ye;break e}a(Q,k);break}else n(Q,k);k=k.sibling}ee.type===b?(ye=lr(ee.props.children,Q.mode,ye,ee.key),ye.return=Q,Q=ye):(ye=gl(ee.type,ee.key,ee.props,null,Q.mode,ye),po(ye,ee),ye.return=Q,Q=ye)}return M(Q);case y:e:{for(Ve=ee.key;k!==null;){if(k.key===Ve)if(k.tag===4&&k.stateNode.containerInfo===ee.containerInfo&&k.stateNode.implementation===ee.implementation){a(Q,k.sibling),ye=u(k,ee.children||[]),ye.return=Q,Q=ye;break e}else{a(Q,k);break}else n(Q,k);k=k.sibling}ye=wu(ee,Q.mode,ye),ye.return=Q,Q=ye}return M(Q);case T:return Ve=ee._init,ee=Ve(ee._payload),Ht(Q,k,ee,ye)}if(Z(ee))return tt(Q,k,ee,ye);if(Y(ee)){if(Ve=Y(ee),typeof Ve!="function")throw Error(r(150));return ee=Ve.call(ee),$e(Q,k,ee,ye)}if(typeof ee.then=="function")return Ht(Q,k,Nl(ee),ye);if(ee.$$typeof===D)return Ht(Q,k,Sl(Q,ee),ye);Pl(Q,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint"?(ee=""+ee,k!==null&&k.tag===6?(a(Q,k.sibling),ye=u(k,ee),ye.return=Q,Q=ye):(a(Q,k),ye=Cu(ee,Q.mode,ye),ye.return=Q,Q=ye),M(Q)):a(Q,k)}return function(Q,k,ee,ye){try{ho=0;var Ve=Ht(Q,k,ee,ye);return es=null,Ve}catch(Ze){if(Ze===io||Ze===Ml)throw Ze;var mt=jn(29,Ze,null,Q.mode);return mt.lanes=ye,mt.return=Q,mt}finally{}}}var ts=Km(!0),Qm=Km(!1),ci=J(null),Di=null;function La(t){var n=t.alternate;Te(mn,mn.current&1),Te(ci,t),Di===null&&(n===null||Kr.current!==null||n.memoizedState!==null)&&(Di=t)}function Jm(t){if(t.tag===22){if(Te(mn,mn.current),Te(ci,t),Di===null){var n=t.alternate;n!==null&&n.memoizedState!==null&&(Di=t)}}else Na()}function Na(){Te(mn,mn.current),Te(ci,ci.current)}function na(t){he(ci),Di===t&&(Di=null),he(mn)}var mn=J(0);function Ol(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||Jf(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}function cf(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:v({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var uf={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=Jn(),u=wa(o);u.payload=n,a!=null&&(u.callback=a),n=Da(t,u,o),n!==null&&($n(n,t,o),ro(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=Jn(),u=wa(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Da(t,u,o),n!==null&&($n(n,t,o),ro(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Jn(),o=wa(a);o.tag=2,n!=null&&(o.callback=n),n=Da(t,o,a),n!==null&&($n(n,t,a),ro(n,t,a))}};function $m(t,n,a,o,u,d,M){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,d,M):n.prototype&&n.prototype.isPureReactComponent?!Zs(a,o)||!Zs(u,d):!0}function eg(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&uf.enqueueReplaceState(n,n.state,null)}function vr(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=v({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}var Il=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function tg(t){Il(t)}function ng(t){console.error(t)}function ig(t){Il(t)}function Fl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function ag(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function ff(t,n,a){return a=wa(a),a.tag=3,a.payload={element:null},a.callback=function(){Fl(t,n)},a}function rg(t){return t=wa(t),t.tag=3,t}function sg(t,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var d=o.value;t.payload=function(){return u(d)},t.callback=function(){ag(n,a,o)}}var M=a.stateNode;M!==null&&typeof M.componentDidCatch=="function"&&(t.callback=function(){ag(n,a,o),typeof u!="function"&&(za===null?za=new Set([this]):za.add(this));var R=o.stack;this.componentDidCatch(o.value,{componentStack:R!==null?R:""})})}function rS(t,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&eo(n,a,u,!0),a=ci.current,a!==null){switch(a.tag){case 13:return Di===null?Of():a.alternate===null&&en===0&&(en=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===zu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Ff(t,o,u)),!1;case 22:return a.flags|=65536,o===zu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Ff(t,o,u)),!1}throw Error(r(435,a.tag))}return Ff(t,o,u),Of(),!1}if(Ut)return n=ci.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Lu&&(t=Error(r(422),{cause:o}),$s(ri(t,a)))):(o!==Lu&&(n=Error(r(423),{cause:o}),$s(ri(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=ri(o,a),u=ff(t.stateNode,o,u),Vu(t,u),en!==4&&(en=2)),!1;var d=Error(r(520),{cause:o});if(d=ri(d,a),yo===null?yo=[d]:yo.push(d),en!==4&&(en=2),n===null)return!0;o=ri(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=ff(a.stateNode,o,t),Vu(a,t),!1;case 1:if(n=a.type,d=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(za===null||!za.has(d))))return a.flags|=65536,u&=-u,a.lanes|=u,u=rg(u),sg(u,t,a,o),Vu(a,u),!1}a=a.return}while(a!==null);return!1}var og=Error(r(461)),_n=!1;function bn(t,n,a,o){n.child=t===null?Qm(n,null,a,o):ts(n,t.child,a,o)}function lg(t,n,a,o,u){a=a.render;var d=n.ref;if("ref"in o){var M={};for(var R in o)R!=="ref"&&(M[R]=o[R])}else M=o;return pr(n),o=Yu(t,n,a,M,d,u),R=ju(),t!==null&&!_n?(Zu(t,n,u),ia(t,n,u)):(Ut&&R&&Du(n),n.flags|=1,bn(t,n,o,u),n.child)}function cg(t,n,a,o,u){if(t===null){var d=a.type;return typeof d=="function"&&!Ru(d)&&d.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=d,ug(t,n,d,o,u)):(t=gl(a.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,!xf(t,u)){var M=d.memoizedProps;if(a=a.compare,a=a!==null?a:Zs,a(M,o)&&t.ref===n.ref)return ia(t,n,u)}return n.flags|=1,t=Ki(d,o),t.ref=n.ref,t.return=n,n.child=t}function ug(t,n,a,o,u){if(t!==null){var d=t.memoizedProps;if(Zs(d,o)&&t.ref===n.ref)if(_n=!1,n.pendingProps=o=d,xf(t,u))(t.flags&131072)!==0&&(_n=!0);else return n.lanes=t.lanes,ia(t,n,u)}return df(t,n,a,o,u)}function fg(t,n,a){var o=n.pendingProps,u=o.children,d=t!==null?t.memoizedState:null;if(o.mode==="hidden"){if((n.flags&128)!==0){if(o=d!==null?d.baseLanes|a:a,t!==null){for(u=n.child=t.child,d=0;u!==null;)d=d|u.lanes|u.childLanes,u=u.sibling;n.childLanes=d&~o}else n.childLanes=0,n.child=null;return dg(t,n,o,a)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&yl(n,d!==null?d.cachePool:null),d!==null?um(n,d):Wu(),Jm(n);else return n.lanes=n.childLanes=536870912,dg(t,n,d!==null?d.baseLanes|a:a,a)}else d!==null?(yl(n,d.cachePool),um(n,d),Na(),n.memoizedState=null):(t!==null&&yl(n,null),Wu(),Na());return bn(t,n,u,a),n.child}function dg(t,n,a,o){var u=Bu();return u=u===null?null:{parent:pn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&yl(n,null),Wu(),Jm(n),t!==null&&eo(t,n,o,!0),null}function Bl(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function df(t,n,a,o,u){return pr(n),a=Yu(t,n,a,o,void 0,u),o=ju(),t!==null&&!_n?(Zu(t,n,u),ia(t,n,u)):(Ut&&o&&Du(n),n.flags|=1,bn(t,n,a,u),n.child)}function hg(t,n,a,o,u,d){return pr(n),n.updateQueue=null,a=dm(n,o,a,u),fm(t),o=ju(),t!==null&&!_n?(Zu(t,n,d),ia(t,n,d)):(Ut&&o&&Du(n),n.flags|=1,bn(t,n,a,d),n.child)}function pg(t,n,a,o,u){if(pr(n),n.stateNode===null){var d=Xr,M=a.contextType;typeof M=="object"&&M!==null&&(d=wn(M)),d=new a(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=uf,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},Hu(n),M=a.contextType,d.context=typeof M=="object"&&M!==null?wn(M):Xr,d.state=n.memoizedState,M=a.getDerivedStateFromProps,typeof M=="function"&&(cf(n,a,M,o),d.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(M=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),M!==d.state&&uf.enqueueReplaceState(d,d.state,null),oo(n,o,d,u),so(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){d=n.stateNode;var R=n.memoizedProps,H=vr(a,R);d.props=H;var ae=d.context,_e=a.contextType;M=Xr,typeof _e=="object"&&_e!==null&&(M=wn(_e));var Me=a.getDerivedStateFromProps;_e=typeof Me=="function"||typeof d.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,_e||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(R||ae!==M)&&eg(n,d,o,M),Ca=!1;var se=n.memoizedState;d.state=se,oo(n,o,d,u),so(),ae=n.memoizedState,R||se!==ae||Ca?(typeof Me=="function"&&(cf(n,a,Me,o),ae=n.memoizedState),(H=Ca||$m(n,a,H,o,se,ae,M))?(_e||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=ae),d.props=o,d.state=ae,d.context=M,o=H):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,Gu(t,n),M=n.memoizedProps,_e=vr(a,M),d.props=_e,Me=n.pendingProps,se=d.context,ae=a.contextType,H=Xr,typeof ae=="object"&&ae!==null&&(H=wn(ae)),R=a.getDerivedStateFromProps,(ae=typeof R=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(M!==Me||se!==H)&&eg(n,d,o,H),Ca=!1,se=n.memoizedState,d.state=se,oo(n,o,d,u),so();var ce=n.memoizedState;M!==Me||se!==ce||Ca||t!==null&&t.dependencies!==null&&xl(t.dependencies)?(typeof R=="function"&&(cf(n,a,R,o),ce=n.memoizedState),(_e=Ca||$m(n,a,_e,o,se,ce,H)||t!==null&&t.dependencies!==null&&xl(t.dependencies))?(ae||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,ce,H),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,ce,H)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||M===t.memoizedProps&&se===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||M===t.memoizedProps&&se===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ce),d.props=o,d.state=ce,d.context=H,o=_e):(typeof d.componentDidUpdate!="function"||M===t.memoizedProps&&se===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||M===t.memoizedProps&&se===t.memoizedState||(n.flags|=1024),o=!1)}return d=o,Bl(t,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,t!==null&&o?(n.child=ts(n,t.child,null,u),n.child=ts(n,null,a,u)):bn(t,n,a,u),n.memoizedState=d.state,t=n.child):t=ia(t,n,u),t}function mg(t,n,a,o){return Js(),n.flags|=256,bn(t,n,a,o),n.child}var hf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function pf(t){return{baseLanes:t,cachePool:nm()}}function mf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ui),t}function gg(t,n,a){var o=n.pendingProps,u=!1,d=(n.flags&128)!==0,M;if((M=d)||(M=t!==null&&t.memoizedState===null?!1:(mn.current&2)!==0),M&&(u=!0,n.flags&=-129),M=(n.flags&32)!==0,n.flags&=-33,t===null){if(Ut){if(u?La(n):Na(),Ut){var R=$t,H;if(H=R){e:{for(H=R,R=wi;H.nodeType!==8;){if(!R){R=null;break e}if(H=xi(H.nextSibling),H===null){R=null;break e}}R=H}R!==null?(n.memoizedState={dehydrated:R,treeContext:cr!==null?{id:Qi,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},H=jn(18,null,null,0),H.stateNode=R,H.return=n,n.child=H,In=n,$t=null,H=!0):H=!1}H||dr(n)}if(R=n.memoizedState,R!==null&&(R=R.dehydrated,R!==null))return Jf(R)?n.lanes=32:n.lanes=536870912,null;na(n)}return R=o.children,o=o.fallback,u?(Na(),u=n.mode,R=zl({mode:"hidden",children:R},u),o=lr(o,u,a,null),R.return=n,o.return=n,R.sibling=o,n.child=R,u=n.child,u.memoizedState=pf(a),u.childLanes=mf(t,M,a),n.memoizedState=hf,o):(La(n),gf(n,R))}if(H=t.memoizedState,H!==null&&(R=H.dehydrated,R!==null)){if(d)n.flags&256?(La(n),n.flags&=-257,n=vf(t,n,a)):n.memoizedState!==null?(Na(),n.child=t.child,n.flags|=128,n=null):(Na(),u=o.fallback,R=n.mode,o=zl({mode:"visible",children:o.children},R),u=lr(u,R,a,null),u.flags|=2,o.return=n,u.return=n,o.sibling=u,n.child=o,ts(n,t.child,null,a),o=n.child,o.memoizedState=pf(a),o.childLanes=mf(t,M,a),n.memoizedState=hf,n=u);else if(La(n),Jf(R)){if(M=R.nextSibling&&R.nextSibling.dataset,M)var ae=M.dgst;M=ae,o=Error(r(419)),o.stack="",o.digest=M,$s({value:o,source:null,stack:null}),n=vf(t,n,a)}else if(_n||eo(t,n,a,!1),M=(a&t.childLanes)!==0,_n||M){if(M=Wt,M!==null&&(o=a&-a,o=(o&42)!==0?1:Oe(o),o=(o&(M.suspendedLanes|a))!==0?0:o,o!==0&&o!==H.retryLane))throw H.retryLane=o,Wr(t,o),$n(M,t,o),og;R.data==="$?"||Of(),n=vf(t,n,a)}else R.data==="$?"?(n.flags|=192,n.child=t.child,n=null):(t=H.treeContext,$t=xi(R.nextSibling),In=n,Ut=!0,fr=null,wi=!1,t!==null&&(oi[li++]=Qi,oi[li++]=Ji,oi[li++]=cr,Qi=t.id,Ji=t.overflow,cr=n),n=gf(n,o.children),n.flags|=4096);return n}return u?(Na(),u=o.fallback,R=n.mode,H=t.child,ae=H.sibling,o=Ki(H,{mode:"hidden",children:o.children}),o.subtreeFlags=H.subtreeFlags&65011712,ae!==null?u=Ki(ae,u):(u=lr(u,R,a,null),u.flags|=2),u.return=n,o.return=n,o.sibling=u,n.child=o,o=u,u=n.child,R=t.child.memoizedState,R===null?R=pf(a):(H=R.cachePool,H!==null?(ae=pn._currentValue,H=H.parent!==ae?{parent:ae,pool:ae}:H):H=nm(),R={baseLanes:R.baseLanes|a,cachePool:H}),u.memoizedState=R,u.childLanes=mf(t,M,a),n.memoizedState=hf,o):(La(n),a=t.child,t=a.sibling,a=Ki(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(M=n.deletions,M===null?(n.deletions=[t],n.flags|=16):M.push(t)),n.child=a,n.memoizedState=null,a)}function gf(t,n){return n=zl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function zl(t,n){return t=jn(22,t,null,n),t.lanes=0,t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},t}function vf(t,n,a){return ts(n,t.child,null,a),t=gf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function vg(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Pu(t.return,n,a)}function _f(t,n,a,o,u){var d=t.memoizedState;d===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u}:(d.isBackwards=n,d.rendering=null,d.renderingStartTime=0,d.last=o,d.tail=a,d.tailMode=u)}function _g(t,n,a){var o=n.pendingProps,u=o.revealOrder,d=o.tail;if(bn(t,n,o.children,a),o=mn.current,(o&2)!==0)o=o&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&vg(t,a,n);else if(t.tag===19)vg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}o&=1}switch(Te(mn,o),u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&Ol(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),_f(n,!1,u,a,d);break;case"backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&Ol(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}_f(n,!0,a,null,d);break;case"together":_f(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function ia(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ba|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(eo(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=Ki(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Ki(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function xf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&xl(t)))}function sS(t,n,a){switch(n.tag){case 3:Se(n,n.stateNode.containerInfo),Ra(n,pn,t.memoizedState.cache),Js();break;case 27:case 5:it(n);break;case 4:Se(n,n.stateNode.containerInfo);break;case 10:Ra(n,n.type,n.memoizedProps.value);break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(La(n),n.flags|=128,null):(a&n.child.childLanes)!==0?gg(t,n,a):(La(n),t=ia(t,n,a),t!==null?t.sibling:null);La(n);break;case 19:var u=(t.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(eo(t,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return _g(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Te(mn,mn.current),o)break;return null;case 22:case 23:return n.lanes=0,fg(t,n,a);case 24:Ra(n,pn,t.memoizedState.cache)}return ia(t,n,a)}function xg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)_n=!0;else{if(!xf(t,a)&&(n.flags&128)===0)return _n=!1,sS(t,n,a);_n=(t.flags&131072)!==0}else _n=!1,Ut&&(n.flags&1048576)!==0&&Zp(n,_l,n.index);switch(n.lanes=0,n.tag){case 16:e:{t=n.pendingProps;var o=n.elementType,u=o._init;if(o=u(o._payload),n.type=o,typeof o=="function")Ru(o)?(t=vr(o,t),n.tag=1,n=pg(null,n,o,t,a)):(n.tag=0,n=df(null,n,o,t,a));else{if(o!=null){if(u=o.$$typeof,u===C){n.tag=11,n=lg(null,n,o,t,a);break e}else if(u===I){n.tag=14,n=cg(null,n,o,t,a);break e}}throw n=ge(o)||o,Error(r(306,n,""))}}return n;case 0:return df(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=vr(o,n.pendingProps),pg(t,n,o,u,a);case 3:e:{if(Se(n,n.stateNode.containerInfo),t===null)throw Error(r(387));o=n.pendingProps;var d=n.memoizedState;u=d.element,Gu(t,n),oo(n,o,null,a);var M=n.memoizedState;if(o=M.cache,Ra(n,pn,o),o!==d.cache&&Ou(n,[pn],a,!0),so(),o=M.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:M.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=mg(t,n,o,a);break e}else if(o!==u){u=ri(Error(r(424)),n),$s(u),n=mg(t,n,o,a);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for($t=xi(t.firstChild),In=n,Ut=!0,fr=null,wi=!0,a=Qm(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Js(),o===u){n=ia(t,n,a);break e}bn(t,n,o,a)}n=n.child}return n;case 26:return Bl(t,n),t===null?(a=E0(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ut||(a=n.type,t=n.pendingProps,o=$l(te.current).createElement(a),o[ot]=n,o[qt]=t,An(o,a,t),rn(o),n.stateNode=o):n.memoizedState=E0(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return it(n),t===null&&Ut&&(o=n.stateNode=S0(n.type,n.pendingProps,te.current),In=n,wi=!0,u=$t,Va(n.type)?($f=u,$t=xi(o.firstChild)):$t=u),bn(t,n,n.pendingProps.children,a),Bl(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Ut&&((u=o=$t)&&(o=PS(o,n.type,n.pendingProps,wi),o!==null?(n.stateNode=o,In=n,$t=xi(o.firstChild),wi=!1,u=!0):u=!1),u||dr(n)),it(n),u=n.type,d=n.pendingProps,M=t!==null?t.memoizedProps:null,o=d.children,Zf(u,d)?o=null:M!==null&&Zf(u,M)&&(n.flags|=32),n.memoizedState!==null&&(u=Yu(t,n,Jx,null,null,a),Do._currentValue=u),Bl(t,n),bn(t,n,o,a),n.child;case 6:return t===null&&Ut&&((t=a=$t)&&(a=OS(a,n.pendingProps,wi),a!==null?(n.stateNode=a,In=n,$t=null,t=!0):t=!1),t||dr(n)),null;case 13:return gg(t,n,a);case 4:return Se(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=ts(n,null,o,a):bn(t,n,o,a),n.child;case 11:return lg(t,n,n.type,n.pendingProps,a);case 7:return bn(t,n,n.pendingProps,a),n.child;case 8:return bn(t,n,n.pendingProps.children,a),n.child;case 12:return bn(t,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,Ra(n,n.type,o.value),bn(t,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,pr(n),u=wn(u),o=o(u),n.flags|=1,bn(t,n,o,a),n.child;case 14:return cg(t,n,n.type,n.pendingProps,a);case 15:return ug(t,n,n.type,n.pendingProps,a);case 19:return _g(t,n,a);case 31:return o=n.pendingProps,a=n.mode,o={mode:o.mode,children:o.children},t===null?(a=zl(o,a),a.ref=n.ref,n.child=a,a.return=n,n=a):(a=Ki(t.child,o),a.ref=n.ref,n.child=a,a.return=n,n=a),n;case 22:return fg(t,n,a);case 24:return pr(n),o=wn(pn),t===null?(u=Bu(),u===null&&(u=Wt,d=Iu(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=a),u=d),n.memoizedState={parent:o,cache:u},Hu(n),Ra(n,pn,u)):((t.lanes&a)!==0&&(Gu(t,n),oo(n,null,null,a),so()),u=t.memoizedState,d=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ra(n,pn,o)):(o=d.cache,Ra(n,pn,o),o!==u.cache&&Ou(n,[pn],a,!0))),bn(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function aa(t){t.flags|=4}function Sg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!C0(n)){if(n=ci.current,n!==null&&((yt&4194048)===yt?Di!==null:(yt&62914560)!==yt&&(yt&536870912)===0||n!==Di))throw ao=zu,im;t.flags|=8192}}function Hl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Je():536870912,t.lanes|=n,rs|=n)}function mo(t,n){if(!Ut)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function Kt(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function oS(t,n,a){var o=n.pendingProps;switch(Uu(n),n.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Kt(n),null;case 1:return Kt(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),ea(pn),Ke(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Qs(n)?aa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Jp())),Kt(n),null;case 26:return a=n.memoizedState,t===null?(aa(n),a!==null?(Kt(n),Sg(n,a)):(Kt(n),n.flags&=-16777217)):a?a!==t.memoizedState?(aa(n),Kt(n),Sg(n,a)):(Kt(n),n.flags&=-16777217):(t.memoizedProps!==o&&aa(n),Kt(n),n.flags&=-16777217),null;case 27:Qe(n),a=te.current;var u=n.type;if(t!==null&&n.stateNode!=null)t.memoizedProps!==o&&aa(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Kt(n),null}t=Ee.current,Qs(n)?Kp(n):(t=S0(u,o,a),n.stateNode=t,aa(n))}return Kt(n),null;case 5:if(Qe(n),a=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&aa(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Kt(n),null}if(t=Ee.current,Qs(n))Kp(n);else{switch(u=$l(te.current),t){case 1:t=u.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:t=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":t=u.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":t=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":t=u.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild);break;case"select":t=typeof o.is=="string"?u.createElement("select",{is:o.is}):u.createElement("select"),o.multiple?t.multiple=!0:o.size&&(t.size=o.size);break;default:t=typeof o.is=="string"?u.createElement(a,{is:o.is}):u.createElement(a)}}t[ot]=n,t[qt]=o;e:for(u=n.child;u!==null;){if(u.tag===5||u.tag===6)t.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===n)break e;for(;u.sibling===null;){if(u.return===null||u.return===n)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}n.stateNode=t;e:switch(An(t,a,o),a){case"button":case"input":case"select":case"textarea":t=!!o.autoFocus;break e;case"img":t=!0;break e;default:t=!1}t&&aa(n)}}return Kt(n),n.flags&=-16777217,null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&aa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(t=te.current,Qs(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,u=In,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[ot]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||h0(t.nodeValue,a)),t||dr(n)}else t=$l(t).createTextNode(o),t[ot]=n,n.stateNode=t}return Kt(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Qs(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[ot]=n}else Js(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Kt(n),u=!1}else u=Jp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(na(n),n):(na(n),null)}if(na(n),(n.flags&128)!==0)return n.lanes=a,n;if(a=o!==null,t=t!==null&&t.memoizedState!==null,a){o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool);var d=null;o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==u&&(o.flags|=2048)}return a!==t&&a&&(n.child.flags|=8192),Hl(n,n.updateQueue),Kt(n),null;case 4:return Ke(),t===null&&Wf(n.stateNode.containerInfo),Kt(n),null;case 10:return ea(n.type),Kt(n),null;case 19:if(he(mn),u=n.memoizedState,u===null)return Kt(n),null;if(o=(n.flags&128)!==0,d=u.rendering,d===null)if(o)mo(u,!1);else{if(en!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(d=Ol(t),d!==null){for(n.flags|=128,mo(u,!1),t=d.updateQueue,n.updateQueue=t,Hl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)jp(a,t),a=a.sibling;return Te(mn,mn.current&1|2),n.child}t=t.sibling}u.tail!==null&&Rt()>kl&&(n.flags|=128,o=!0,mo(u,!1),n.lanes=4194304)}else{if(!o)if(t=Ol(d),t!==null){if(n.flags|=128,o=!0,t=t.updateQueue,n.updateQueue=t,Hl(n,t),mo(u,!0),u.tail===null&&u.tailMode==="hidden"&&!d.alternate&&!Ut)return Kt(n),null}else 2*Rt()-u.renderingStartTime>kl&&a!==536870912&&(n.flags|=128,o=!0,mo(u,!1),n.lanes=4194304);u.isBackwards?(d.sibling=n.child,n.child=d):(t=u.last,t!==null?t.sibling=d:n.child=d,u.last=d)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=Rt(),n.sibling=null,t=mn.current,Te(mn,o?t&1|2:t&1),n):(Kt(n),null);case 22:case 23:return na(n),Xu(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Kt(n),n.subtreeFlags&6&&(n.flags|=8192)):Kt(n),a=n.updateQueue,a!==null&&Hl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&he(mr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ea(pn),Kt(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function lS(t,n){switch(Uu(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ea(pn),Ke(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Qe(n),null;case 13:if(na(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Js()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return he(mn),null;case 4:return Ke(),null;case 10:return ea(n.type),null;case 22:case 23:return na(n),Xu(),t!==null&&he(mr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ea(pn),null;case 25:return null;default:return null}}function yg(t,n){switch(Uu(n),n.tag){case 3:ea(pn),Ke();break;case 26:case 27:case 5:Qe(n);break;case 4:Ke();break;case 13:na(n);break;case 19:he(mn);break;case 10:ea(n.type);break;case 22:case 23:na(n),Xu(),t!==null&&he(mr);break;case 24:ea(pn)}}function go(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&t)===t){o=void 0;var d=a.create,M=a.inst;o=d(),M.destroy=o}a=a.next}while(a!==u)}}catch(R){Vt(n,n.return,R)}}function Pa(t,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var d=u.next;o=d;do{if((o.tag&t)===t){var M=o.inst,R=M.destroy;if(R!==void 0){M.destroy=void 0,u=n;var H=a,ae=R;try{ae()}catch(_e){Vt(u,H,_e)}}}o=o.next}while(o!==d)}}catch(_e){Vt(n,n.return,_e)}}function Mg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{cm(n,a)}catch(o){Vt(t,t.return,o)}}}function Eg(t,n,a){a.props=vr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){Vt(t,n,o)}}function vo(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(u){Vt(t,n,u)}}function Ui(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Vt(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Vt(t,n,u)}else a.current=null}function bg(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Vt(t,t.return,u)}}function Sf(t,n,a){try{var o=t.stateNode;wS(o,t.type,a,n),o[qt]=n}catch(u){Vt(t,t.return,u)}}function Tg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Va(t.type)||t.tag===4}function yf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Tg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Va(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Mf(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Jl));else if(o!==4&&(o===27&&Va(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(Mf(t,n,a),t=t.sibling;t!==null;)Mf(t,n,a),t=t.sibling}function Gl(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(o!==4&&(o===27&&Va(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Gl(t,n,a),t=t.sibling;t!==null;)Gl(t,n,a),t=t.sibling}function Ag(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);An(n,o,a),n[ot]=t,n[qt]=a}catch(d){Vt(t,t.return,d)}}var ra=!1,on=!1,Ef=!1,Rg=typeof WeakSet=="function"?WeakSet:Set,xn=null;function cS(t,n){if(t=t.containerInfo,Yf=rc,t=Bp(t),Su(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,d=o.focusNode;o=o.focusOffset;try{a.nodeType,d.nodeType}catch{a=null;break e}var M=0,R=-1,H=-1,ae=0,_e=0,Me=t,se=null;t:for(;;){for(var ce;Me!==a||u!==0&&Me.nodeType!==3||(R=M+u),Me!==d||o!==0&&Me.nodeType!==3||(H=M+o),Me.nodeType===3&&(M+=Me.nodeValue.length),(ce=Me.firstChild)!==null;)se=Me,Me=ce;for(;;){if(Me===t)break t;if(se===a&&++ae===u&&(R=M),se===d&&++_e===o&&(H=M),(ce=Me.nextSibling)!==null)break;Me=se,se=Me.parentNode}Me=ce}a=R===-1||H===-1?null:{start:R,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(jf={focusedElem:t,selectionRange:a},rc=!1,xn=n;xn!==null;)if(n=xn,t=n.child,(n.subtreeFlags&1024)!==0&&t!==null)t.return=n,xn=t;else for(;xn!==null;){switch(n=xn,d=n.alternate,t=n.flags,n.tag){case 0:break;case 11:case 15:break;case 1:if((t&1024)!==0&&d!==null){t=void 0,a=n,u=d.memoizedProps,d=d.memoizedState,o=a.stateNode;try{var tt=vr(a.type,u,a.elementType===a.type);t=o.getSnapshotBeforeUpdate(tt,d),o.__reactInternalSnapshotBeforeUpdate=t}catch($e){Vt(a,a.return,$e)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)Qf(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Qf(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(r(163))}if(t=n.sibling,t!==null){t.return=n.return,xn=t;break}xn=n.return}}function Cg(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:Oa(t,a),o&4&&go(5,a);break;case 1:if(Oa(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(M){Vt(a,a.return,M)}else{var u=vr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(M){Vt(a,a.return,M)}}o&64&&Mg(a),o&512&&vo(a,a.return);break;case 3:if(Oa(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{cm(t,n)}catch(M){Vt(a,a.return,M)}}break;case 27:n===null&&o&4&&Ag(a);case 26:case 5:Oa(t,a),n===null&&o&4&&bg(a),o&512&&vo(a,a.return);break;case 12:Oa(t,a);break;case 13:Oa(t,a),o&4&&Ug(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=_S.bind(null,a),IS(t,a))));break;case 22:if(o=a.memoizedState!==null||ra,!o){n=n!==null&&n.memoizedState!==null||on,u=ra;var d=on;ra=o,(on=n)&&!d?Ia(t,a,(a.subtreeFlags&8772)!==0):Oa(t,a),ra=u,on=d}break;case 30:break;default:Oa(t,a)}}function wg(t){var n=t.alternate;n!==null&&(t.alternate=null,wg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Or(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Zt=null,Vn=!1;function sa(t,n,a){for(a=a.child;a!==null;)Dg(t,n,a),a=a.sibling}function Dg(t,n,a){if(E&&typeof E.onCommitFiberUnmount=="function")try{E.onCommitFiberUnmount(P,a)}catch{}switch(a.tag){case 26:on||Ui(a,n),sa(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:on||Ui(a,n);var o=Zt,u=Vn;Va(a.type)&&(Zt=a.stateNode,Vn=!1),sa(t,n,a),Ao(a.stateNode),Zt=o,Vn=u;break;case 5:on||Ui(a,n);case 6:if(o=Zt,u=Vn,Zt=null,sa(t,n,a),Zt=o,Vn=u,Zt!==null)if(Vn)try{(Zt.nodeType===9?Zt.body:Zt.nodeName==="HTML"?Zt.ownerDocument.body:Zt).removeChild(a.stateNode)}catch(d){Vt(a,n,d)}else try{Zt.removeChild(a.stateNode)}catch(d){Vt(a,n,d)}break;case 18:Zt!==null&&(Vn?(t=Zt,_0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Po(t)):_0(Zt,a.stateNode));break;case 4:o=Zt,u=Vn,Zt=a.stateNode.containerInfo,Vn=!0,sa(t,n,a),Zt=o,Vn=u;break;case 0:case 11:case 14:case 15:on||Pa(2,a,n),on||Pa(4,a,n),sa(t,n,a);break;case 1:on||(Ui(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Eg(a,n,o)),sa(t,n,a);break;case 21:sa(t,n,a);break;case 22:on=(o=on)||a.memoizedState!==null,sa(t,n,a),on=o;break;default:sa(t,n,a)}}function Ug(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Po(t)}catch(a){Vt(n,n.return,a)}}function uS(t){switch(t.tag){case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Rg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Rg),n;default:throw Error(r(435,t.tag))}}function bf(t,n){var a=uS(t);n.forEach(function(o){var u=xS.bind(null,t,o);a.has(o)||(a.add(o),o.then(u,u))})}function Zn(t,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],d=t,M=n,R=M;e:for(;R!==null;){switch(R.tag){case 27:if(Va(R.type)){Zt=R.stateNode,Vn=!1;break e}break;case 5:Zt=R.stateNode,Vn=!1;break e;case 3:case 4:Zt=R.stateNode.containerInfo,Vn=!0;break e}R=R.return}if(Zt===null)throw Error(r(160));Dg(d,M,u),Zt=null,Vn=!1,d=u.alternate,d!==null&&(d.return=null),u.return=null}if(n.subtreeFlags&13878)for(n=n.child;n!==null;)Lg(n,t),n=n.sibling}var _i=null;function Lg(t,n){var a=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Zn(n,t),Kn(t),o&4&&(Pa(3,t,t.return),go(3,t),Pa(5,t,t.return));break;case 1:Zn(n,t),Kn(t),o&512&&(on||a===null||Ui(a,a.return)),o&64&&ra&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=_i;if(Zn(n,t),Kn(t),o&512&&(on||a===null||Ui(a,a.return)),o&4){var d=a!==null?a.memoizedState:null;if(o=t.memoizedState,a===null)if(o===null)if(t.stateNode===null){e:{o=t.type,a=t.memoizedProps,u=u.ownerDocument||u;t:switch(o){case"title":d=u.getElementsByTagName("title")[0],(!d||d[ir]||d[ot]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=u.createElement(o),u.head.insertBefore(d,u.querySelector("head > title"))),An(d,o,a),d[ot]=t,rn(d),o=d;break e;case"link":var M=A0("link","href",u).get(o+(a.href||""));if(M){for(var R=0;R<M.length;R++)if(d=M[R],d.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&d.getAttribute("rel")===(a.rel==null?null:a.rel)&&d.getAttribute("title")===(a.title==null?null:a.title)&&d.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){M.splice(R,1);break t}}d=u.createElement(o),An(d,o,a),u.head.appendChild(d);break;case"meta":if(M=A0("meta","content",u).get(o+(a.content||""))){for(R=0;R<M.length;R++)if(d=M[R],d.getAttribute("content")===(a.content==null?null:""+a.content)&&d.getAttribute("name")===(a.name==null?null:a.name)&&d.getAttribute("property")===(a.property==null?null:a.property)&&d.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&d.getAttribute("charset")===(a.charSet==null?null:a.charSet)){M.splice(R,1);break t}}d=u.createElement(o),An(d,o,a),u.head.appendChild(d);break;default:throw Error(r(468,o))}d[ot]=t,rn(d),o=d}t.stateNode=o}else R0(u,t.type,t.stateNode);else t.stateNode=T0(u,o,t.memoizedProps);else d!==o?(d===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):d.count--,o===null?R0(u,t.type,t.stateNode):T0(u,o,t.memoizedProps)):o===null&&t.stateNode!==null&&Sf(t,t.memoizedProps,a.memoizedProps)}break;case 27:Zn(n,t),Kn(t),o&512&&(on||a===null||Ui(a,a.return)),a!==null&&o&4&&Sf(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Zn(n,t),Kn(t),o&512&&(on||a===null||Ui(a,a.return)),t.flags&32){u=t.stateNode;try{On(u,"")}catch(ce){Vt(t,t.return,ce)}}o&4&&t.stateNode!=null&&(u=t.memoizedProps,Sf(t,u,a!==null?a.memoizedProps:u)),o&1024&&(Ef=!0);break;case 6:if(Zn(n,t),Kn(t),o&4){if(t.stateNode===null)throw Error(r(162));o=t.memoizedProps,a=t.stateNode;try{a.nodeValue=o}catch(ce){Vt(t,t.return,ce)}}break;case 3:if(nc=null,u=_i,_i=ec(n.containerInfo),Zn(n,t),_i=u,Kn(t),o&4&&a!==null&&a.memoizedState.isDehydrated)try{Po(n.containerInfo)}catch(ce){Vt(t,t.return,ce)}Ef&&(Ef=!1,Ng(t));break;case 4:o=_i,_i=ec(t.stateNode.containerInfo),Zn(n,t),Kn(t),_i=o;break;case 12:Zn(n,t),Kn(t);break;case 13:Zn(n,t),Kn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Df=Rt()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,bf(t,o)));break;case 22:u=t.memoizedState!==null;var H=a!==null&&a.memoizedState!==null,ae=ra,_e=on;if(ra=ae||u,on=_e||H,Zn(n,t),on=_e,ra=ae,Kn(t),o&8192)e:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||H||ra||on||_r(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){H=a=n;try{if(d=H.stateNode,u)M=d.style,typeof M.setProperty=="function"?M.setProperty("display","none","important"):M.display="none";else{R=H.stateNode;var Me=H.memoizedProps.style,se=Me!=null&&Me.hasOwnProperty("display")?Me.display:null;R.style.display=se==null||typeof se=="boolean"?"":(""+se).trim()}}catch(ce){Vt(H,H.return,ce)}}}else if(n.tag===6){if(a===null){H=n;try{H.stateNode.nodeValue=u?"":H.memoizedProps}catch(ce){Vt(H,H.return,ce)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,bf(t,a))));break;case 19:Zn(n,t),Kn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,bf(t,o)));break;case 30:break;case 21:break;default:Zn(n,t),Kn(t)}}function Kn(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(Tg(o)){a=o;break}o=o.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,d=yf(t);Gl(t,d,u);break;case 5:var M=a.stateNode;a.flags&32&&(On(M,""),a.flags&=-33);var R=yf(t);Gl(t,R,M);break;case 3:case 4:var H=a.stateNode.containerInfo,ae=yf(t);Mf(t,ae,H);break;default:throw Error(r(161))}}catch(_e){Vt(t,t.return,_e)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Ng(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Ng(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function Oa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Cg(t,n.alternate,n),n=n.sibling}function _r(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Pa(4,n,n.return),_r(n);break;case 1:Ui(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Eg(n,n.return,a),_r(n);break;case 27:Ao(n.stateNode);case 26:case 5:Ui(n,n.return),_r(n);break;case 22:n.memoizedState===null&&_r(n);break;case 30:_r(n);break;default:_r(n)}t=t.sibling}}function Ia(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=t,d=n,M=d.flags;switch(d.tag){case 0:case 11:case 15:Ia(u,d,a),go(4,d);break;case 1:if(Ia(u,d,a),o=d,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ae){Vt(o,o.return,ae)}if(o=d,u=o.updateQueue,u!==null){var R=o.stateNode;try{var H=u.shared.hiddenCallbacks;if(H!==null)for(u.shared.hiddenCallbacks=null,u=0;u<H.length;u++)lm(H[u],R)}catch(ae){Vt(o,o.return,ae)}}a&&M&64&&Mg(d),vo(d,d.return);break;case 27:Ag(d);case 26:case 5:Ia(u,d,a),a&&o===null&&M&4&&bg(d),vo(d,d.return);break;case 12:Ia(u,d,a);break;case 13:Ia(u,d,a),a&&M&4&&Ug(u,d);break;case 22:d.memoizedState===null&&Ia(u,d,a),vo(d,d.return);break;case 30:break;default:Ia(u,d,a)}n=n.sibling}}function Tf(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&to(a))}function Af(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&to(t))}function Li(t,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Pg(t,n,a,o),n=n.sibling}function Pg(t,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Li(t,n,a,o),u&2048&&go(9,n);break;case 1:Li(t,n,a,o);break;case 3:Li(t,n,a,o),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&to(t)));break;case 12:if(u&2048){Li(t,n,a,o),t=n.stateNode;try{var d=n.memoizedProps,M=d.id,R=d.onPostCommit;typeof R=="function"&&R(M,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(H){Vt(n,n.return,H)}}else Li(t,n,a,o);break;case 13:Li(t,n,a,o);break;case 23:break;case 22:d=n.stateNode,M=n.alternate,n.memoizedState!==null?d._visibility&2?Li(t,n,a,o):_o(t,n):d._visibility&2?Li(t,n,a,o):(d._visibility|=2,ns(t,n,a,o,(n.subtreeFlags&10256)!==0)),u&2048&&Tf(M,n);break;case 24:Li(t,n,a,o),u&2048&&Af(n.alternate,n);break;default:Li(t,n,a,o)}}function ns(t,n,a,o,u){for(u=u&&(n.subtreeFlags&10256)!==0,n=n.child;n!==null;){var d=t,M=n,R=a,H=o,ae=M.flags;switch(M.tag){case 0:case 11:case 15:ns(d,M,R,H,u),go(8,M);break;case 23:break;case 22:var _e=M.stateNode;M.memoizedState!==null?_e._visibility&2?ns(d,M,R,H,u):_o(d,M):(_e._visibility|=2,ns(d,M,R,H,u)),u&&ae&2048&&Tf(M.alternate,M);break;case 24:ns(d,M,R,H,u),u&&ae&2048&&Af(M.alternate,M);break;default:ns(d,M,R,H,u)}n=n.sibling}}function _o(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,u=o.flags;switch(o.tag){case 22:_o(a,o),u&2048&&Tf(o.alternate,o);break;case 24:_o(a,o),u&2048&&Af(o.alternate,o);break;default:_o(a,o)}n=n.sibling}}var xo=8192;function is(t){if(t.subtreeFlags&xo)for(t=t.child;t!==null;)Og(t),t=t.sibling}function Og(t){switch(t.tag){case 26:is(t),t.flags&xo&&t.memoizedState!==null&&ZS(_i,t.memoizedState,t.memoizedProps);break;case 5:is(t);break;case 3:case 4:var n=_i;_i=ec(t.stateNode.containerInfo),is(t),_i=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=xo,xo=16777216,is(t),xo=n):is(t));break;default:is(t)}}function Ig(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function So(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];xn=o,Bg(o,t)}Ig(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Fg(t),t=t.sibling}function Fg(t){switch(t.tag){case 0:case 11:case 15:So(t),t.flags&2048&&Pa(9,t,t.return);break;case 3:So(t);break;case 12:So(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Vl(t)):So(t);break;default:So(t)}}function Vl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];xn=o,Bg(o,t)}Ig(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Pa(8,n,n.return),Vl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Vl(n));break;default:Vl(n)}t=t.sibling}}function Bg(t,n){for(;xn!==null;){var a=xn;switch(a.tag){case 0:case 11:case 15:Pa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:to(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,xn=o;else e:for(a=t;xn!==null;){o=xn;var u=o.sibling,d=o.return;if(wg(o),o===a){xn=null;break e}if(u!==null){u.return=d,xn=u;break e}xn=d}}}var fS={getCacheForType:function(t){var n=wn(pn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a}},dS=typeof WeakMap=="function"?WeakMap:Map,Pt=0,Wt=null,gt=null,yt=0,Ot=0,Qn=null,Fa=!1,as=!1,Rf=!1,oa=0,en=0,Ba=0,xr=0,Cf=0,ui=0,rs=0,yo=null,kn=null,wf=!1,Df=0,kl=1/0,Wl=null,za=null,Tn=0,Ha=null,ss=null,os=0,Uf=0,Lf=null,zg=null,Mo=0,Nf=null;function Jn(){if((Pt&2)!==0&&yt!==0)return yt&-yt;if(z.T!==null){var t=jr;return t!==0?t:Hf()}return qe()}function Hg(){ui===0&&(ui=(yt&536870912)===0||Ut?je():536870912);var t=ci.current;return t!==null&&(t.flags|=32),ui}function $n(t,n,a){(t===Wt&&(Ot===2||Ot===9)||t.cancelPendingCommit!==null)&&(ls(t,0),Ga(t,yt,ui,!1)),W(t,a),((Pt&2)===0||t!==Wt)&&(t===Wt&&((Pt&2)===0&&(xr|=a),en===4&&Ga(t,yt,ui,!1)),Ni(t))}function Gg(t,n,a){if((Pt&6)!==0)throw Error(r(327));var o=!a&&(n&124)===0&&(n&t.expiredLanes)===0||we(t,n),u=o?mS(t,n):If(t,n,!0),d=o;do{if(u===0){as&&!o&&Ga(t,n,0,!1);break}else{if(a=t.current.alternate,d&&!hS(a)){u=If(t,n,!1),d=!1;continue}if(u===2){if(d=n,t.errorRecoveryDisabledLanes&d)var M=0;else M=t.pendingLanes&-536870913,M=M!==0?M:M&536870912?536870912:0;if(M!==0){n=M;e:{var R=t;u=yo;var H=R.current.memoizedState.isDehydrated;if(H&&(ls(R,M).flags|=256),M=If(R,M,!1),M!==2){if(Rf&&!H){R.errorRecoveryDisabledLanes|=d,xr|=d,u=4;break e}d=kn,kn=u,d!==null&&(kn===null?kn=d:kn.push.apply(kn,d))}u=M}if(d=!1,u!==2)continue}}if(u===1){ls(t,0),Ga(t,n,0,!0);break}e:{switch(o=t,d=u,d){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:Ga(o,n,ui,!Fa);break e;case 2:kn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Df+300-Rt(),10<u)){if(Ga(o,n,ui,!Fa),Xe(o,0,!0)!==0)break e;o.timeoutHandle=g0(Vg.bind(null,o,a,kn,Wl,wf,n,ui,xr,rs,Fa,d,2,-0,0),u);break e}Vg(o,a,kn,Wl,wf,n,ui,xr,rs,Fa,d,0,-0,0)}}break}while(!0);Ni(t)}function Vg(t,n,a,o,u,d,M,R,H,ae,_e,Me,se,ce){if(t.timeoutHandle=-1,Me=n.subtreeFlags,(Me&8192||(Me&16785408)===16785408)&&(wo={stylesheets:null,count:0,unsuspend:jS},Og(n),Me=KS(),Me!==null)){t.cancelPendingCommit=Me(Zg.bind(null,t,n,d,a,o,u,M,R,H,_e,1,se,ce)),Ga(t,d,M,!ae);return}Zg(t,n,d,a,o,u,M,R,H)}function hS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],d=u.getSnapshot;u=u.value;try{if(!Yn(d(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ga(t,n,a,o){n&=~Cf,n&=~xr,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var d=31-$(u),M=1<<d;o[d]=-1,u&=~M}a!==0&&xe(t,a,n)}function Xl(){return(Pt&6)===0?(Eo(0),!1):!0}function Pf(){if(gt!==null){if(Ot===0)var t=gt.return;else t=gt,$i=hr=null,Ku(t),es=null,ho=0,t=gt;for(;t!==null;)yg(t.alternate,t),t=t.return;gt=null}}function ls(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,US(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Pf(),Wt=t,gt=a=Ki(t.current,null),yt=n,Ot=0,Qn=null,Fa=!1,as=we(t,n),Rf=!1,rs=ui=Cf=xr=Ba=en=0,kn=yo=null,wf=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var u=31-$(o),d=1<<u;n|=t[u],o&=~d}return oa=n,hl(),a}function kg(t,n){pt=null,z.H=Ll,n===io||n===Ml?(n=sm(),Ot=3):n===im?(n=sm(),Ot=4):Ot=n===og?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Qn=n,gt===null&&(en=1,Fl(t,ri(n,t.current)))}function Wg(){var t=z.H;return z.H=Ll,t===null?Ll:t}function Xg(){var t=z.A;return z.A=fS,t}function Of(){en=4,Fa||(yt&4194048)!==yt&&ci.current!==null||(as=!0),(Ba&134217727)===0&&(xr&134217727)===0||Wt===null||Ga(Wt,yt,ui,!1)}function If(t,n,a){var o=Pt;Pt|=2;var u=Wg(),d=Xg();(Wt!==t||yt!==n)&&(Wl=null,ls(t,n)),n=!1;var M=en;e:do try{if(Ot!==0&&gt!==null){var R=gt,H=Qn;switch(Ot){case 8:Pf(),M=6;break e;case 3:case 2:case 9:case 6:ci.current===null&&(n=!0);var ae=Ot;if(Ot=0,Qn=null,cs(t,R,H,ae),a&&as){M=0;break e}break;default:ae=Ot,Ot=0,Qn=null,cs(t,R,H,ae)}}pS(),M=en;break}catch(_e){kg(t,_e)}while(!0);return n&&t.shellSuspendCounter++,$i=hr=null,Pt=o,z.H=u,z.A=d,gt===null&&(Wt=null,yt=0,hl()),M}function pS(){for(;gt!==null;)qg(gt)}function mS(t,n){var a=Pt;Pt|=2;var o=Wg(),u=Xg();Wt!==t||yt!==n?(Wl=null,kl=Rt()+500,ls(t,n)):as=we(t,n);e:do try{if(Ot!==0&&gt!==null){n=gt;var d=Qn;t:switch(Ot){case 1:Ot=0,Qn=null,cs(t,n,d,1);break;case 2:case 9:if(am(d)){Ot=0,Qn=null,Yg(n);break}n=function(){Ot!==2&&Ot!==9||Wt!==t||(Ot=7),Ni(t)},d.then(n,n);break e;case 3:Ot=7;break e;case 4:Ot=5;break e;case 7:am(d)?(Ot=0,Qn=null,Yg(n)):(Ot=0,Qn=null,cs(t,n,d,7));break;case 5:var M=null;switch(gt.tag){case 26:M=gt.memoizedState;case 5:case 27:var R=gt;if(!M||C0(M)){Ot=0,Qn=null;var H=R.sibling;if(H!==null)gt=H;else{var ae=R.return;ae!==null?(gt=ae,ql(ae)):gt=null}break t}}Ot=0,Qn=null,cs(t,n,d,5);break;case 6:Ot=0,Qn=null,cs(t,n,d,6);break;case 8:Pf(),en=6;break e;default:throw Error(r(462))}}gS();break}catch(_e){kg(t,_e)}while(!0);return $i=hr=null,z.H=o,z.A=u,Pt=a,gt!==null?0:(Wt=null,yt=0,hl(),en)}function gS(){for(;gt!==null&&!Mt();)qg(gt)}function qg(t){var n=xg(t.alternate,t,oa);t.memoizedProps=t.pendingProps,n===null?ql(t):gt=n}function Yg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=hg(a,n,n.pendingProps,n.type,void 0,yt);break;case 11:n=hg(a,n,n.pendingProps,n.type.render,n.ref,yt);break;case 5:Ku(n);default:yg(a,n),n=gt=jp(n,oa),n=xg(a,n,oa)}t.memoizedProps=t.pendingProps,n===null?ql(t):gt=n}function cs(t,n,a,o){$i=hr=null,Ku(n),es=null,ho=0;var u=n.return;try{if(rS(t,u,n,a,yt)){en=1,Fl(t,ri(a,t.current)),gt=null;return}}catch(d){if(u!==null)throw gt=u,d;en=1,Fl(t,ri(a,t.current)),gt=null;return}n.flags&32768?(Ut||o===1?t=!0:as||(yt&536870912)!==0?t=!1:(Fa=t=!0,(o===2||o===9||o===3||o===6)&&(o=ci.current,o!==null&&o.tag===13&&(o.flags|=16384))),jg(n,t)):ql(n)}function ql(t){var n=t;do{if((n.flags&32768)!==0){jg(n,Fa);return}t=n.return;var a=oS(n.alternate,n,oa);if(a!==null){gt=a;return}if(n=n.sibling,n!==null){gt=n;return}gt=n=t}while(n!==null);en===0&&(en=5)}function jg(t,n){do{var a=lS(t.alternate,t);if(a!==null){a.flags&=32767,gt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){gt=t;return}gt=t=a}while(t!==null);en=6,gt=null}function Zg(t,n,a,o,u,d,M,R,H){t.cancelPendingCommit=null;do Yl();while(Tn!==0);if((Pt&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));if(d=n.lanes|n.childLanes,d|=Tu,De(t,a,d,M,R,H),t===Wt&&(gt=Wt=null,yt=0),ss=n,Ha=t,os=a,Uf=d,Lf=u,zg=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,SS(Gt,function(){return e0(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=z.T,z.T=null,u=G.p,G.p=2,M=Pt,Pt|=4;try{cS(t,n,a)}finally{Pt=M,G.p=u,z.T=o}}Tn=1,Kg(),Qg(),Jg()}}function Kg(){if(Tn===1){Tn=0;var t=Ha,n=ss,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=z.T,z.T=null;var o=G.p;G.p=2;var u=Pt;Pt|=4;try{Lg(n,t);var d=jf,M=Bp(t.containerInfo),R=d.focusedElem,H=d.selectionRange;if(M!==R&&R&&R.ownerDocument&&Fp(R.ownerDocument.documentElement,R)){if(H!==null&&Su(R)){var ae=H.start,_e=H.end;if(_e===void 0&&(_e=ae),"selectionStart"in R)R.selectionStart=ae,R.selectionEnd=Math.min(_e,R.value.length);else{var Me=R.ownerDocument||document,se=Me&&Me.defaultView||window;if(se.getSelection){var ce=se.getSelection(),tt=R.textContent.length,$e=Math.min(H.start,tt),Ht=H.end===void 0?$e:Math.min(H.end,tt);!ce.extend&&$e>Ht&&(M=Ht,Ht=$e,$e=M);var Q=Ip(R,$e),k=Ip(R,Ht);if(Q&&k&&(ce.rangeCount!==1||ce.anchorNode!==Q.node||ce.anchorOffset!==Q.offset||ce.focusNode!==k.node||ce.focusOffset!==k.offset)){var ee=Me.createRange();ee.setStart(Q.node,Q.offset),ce.removeAllRanges(),$e>Ht?(ce.addRange(ee),ce.extend(k.node,k.offset)):(ee.setEnd(k.node,k.offset),ce.addRange(ee))}}}}for(Me=[],ce=R;ce=ce.parentNode;)ce.nodeType===1&&Me.push({element:ce,left:ce.scrollLeft,top:ce.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<Me.length;R++){var ye=Me[R];ye.element.scrollLeft=ye.left,ye.element.scrollTop=ye.top}}rc=!!Yf,jf=Yf=null}finally{Pt=u,G.p=o,z.T=a}}t.current=n,Tn=2}}function Qg(){if(Tn===2){Tn=0;var t=Ha,n=ss,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=z.T,z.T=null;var o=G.p;G.p=2;var u=Pt;Pt|=4;try{Cg(t,n.alternate,n)}finally{Pt=u,G.p=o,z.T=a}}Tn=3}}function Jg(){if(Tn===4||Tn===3){Tn=0,_t();var t=Ha,n=ss,a=os,o=zg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?Tn=5:(Tn=0,ss=Ha=null,$g(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(za=null),be(a),n=n.stateNode,E&&typeof E.onCommitFiberRoot=="function")try{E.onCommitFiberRoot(P,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=z.T,u=G.p,G.p=2,z.T=null;try{for(var d=t.onRecoverableError,M=0;M<o.length;M++){var R=o[M];d(R.value,{componentStack:R.stack})}}finally{z.T=n,G.p=u}}(os&3)!==0&&Yl(),Ni(t),u=t.pendingLanes,(a&4194090)!==0&&(u&42)!==0?t===Nf?Mo++:(Mo=0,Nf=t):Mo=0,Eo(0)}}function $g(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,to(n)))}function Yl(t){return Kg(),Qg(),Jg(),e0()}function e0(){if(Tn!==5)return!1;var t=Ha,n=Uf;Uf=0;var a=be(os),o=z.T,u=G.p;try{G.p=32>a?32:a,z.T=null,a=Lf,Lf=null;var d=Ha,M=os;if(Tn=0,ss=Ha=null,os=0,(Pt&6)!==0)throw Error(r(331));var R=Pt;if(Pt|=4,Fg(d.current),Pg(d,d.current,M,a),Pt=R,Eo(0,!1),E&&typeof E.onPostCommitFiberRoot=="function")try{E.onPostCommitFiberRoot(P,d)}catch{}return!0}finally{G.p=u,z.T=o,$g(t,n)}}function t0(t,n,a){n=ri(a,n),n=ff(t.stateNode,n,2),t=Da(t,n,2),t!==null&&(W(t,2),Ni(t))}function Vt(t,n,a){if(t.tag===3)t0(t,t,a);else for(;n!==null;){if(n.tag===3){t0(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(za===null||!za.has(o))){t=ri(a,t),a=rg(2),o=Da(n,a,2),o!==null&&(sg(a,o,n,t),W(o,2),Ni(o));break}}n=n.return}}function Ff(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new dS;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(Rf=!0,u.add(a),t=vS.bind(null,t,n,a),n.then(t,t))}function vS(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Wt===t&&(yt&a)===a&&(en===4||en===3&&(yt&62914560)===yt&&300>Rt()-Df?(Pt&2)===0&&ls(t,0):Cf|=a,rs===yt&&(rs=0)),Ni(t)}function n0(t,n){n===0&&(n=Je()),t=Wr(t,n),t!==null&&(W(t,n),Ni(t))}function _S(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),n0(t,a)}function xS(t,n){var a=0;switch(t.tag){case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),n0(t,a)}function SS(t,n){return ut(t,n)}var jl=null,us=null,Bf=!1,Zl=!1,zf=!1,Sr=0;function Ni(t){t!==us&&t.next===null&&(us===null?jl=us=t:us=us.next=t),Zl=!0,Bf||(Bf=!0,MS())}function Eo(t,n){if(!zf&&Zl){zf=!0;do for(var a=!1,o=jl;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var d=0;else{var M=o.suspendedLanes,R=o.pingedLanes;d=(1<<31-$(42|t)+1)-1,d&=u&~(M&~R),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(a=!0,s0(o,d))}else d=yt,d=Xe(o,o===Wt?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||we(o,d)||(a=!0,s0(o,d));o=o.next}while(a);zf=!1}}function yS(){i0()}function i0(){Zl=Bf=!1;var t=0;Sr!==0&&(DS()&&(t=Sr),Sr=0);for(var n=Rt(),a=null,o=jl;o!==null;){var u=o.next,d=a0(o,n);d===0?(o.next=null,a===null?jl=u:a.next=u,u===null&&(us=a)):(a=o,(t!==0||(d&3)!==0)&&(Zl=!0)),o=u}Eo(t)}function a0(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,d=t.pendingLanes&-62914561;0<d;){var M=31-$(d),R=1<<M,H=u[M];H===-1?((R&a)===0||(R&o)!==0)&&(u[M]=Ne(R,n)):H<=n&&(t.expiredLanes|=R),d&=~R}if(n=Wt,a=yt,a=Xe(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(Ot===2||Ot===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&At(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||we(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&At(o),be(a)){case 2:case 8:a=ln;break;case 32:a=Gt;break;case 268435456:a=q;break;default:a=Gt}return o=r0.bind(null,t),a=ut(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&At(o),t.callbackPriority=2,t.callbackNode=null,2}function r0(t,n){if(Tn!==0&&Tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Yl()&&t.callbackNode!==a)return null;var o=yt;return o=Xe(t,t===Wt?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(Gg(t,o,n),a0(t,Rt()),t.callbackNode!=null&&t.callbackNode===a?r0.bind(null,t):null)}function s0(t,n){if(Yl())return null;Gg(t,n,!0)}function MS(){LS(function(){(Pt&6)!==0?ut(an,yS):i0()})}function Hf(){return Sr===0&&(Sr=je()),Sr}function o0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:gi(""+t)}function l0(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function ES(t,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var d=o0((u[qt]||null).action),M=o.submitter;M&&(n=(n=M[qt]||null)?o0(n.formAction):M.getAttribute("formAction"),n!==null&&(d=n,M=null));var R=new ul("action","action",null,o,u);t.push({event:R,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Sr!==0){var H=M?l0(u,M):new FormData(u);sf(a,{pending:!0,data:H,method:u.method,action:d},null,H)}}else typeof d=="function"&&(R.preventDefault(),H=M?l0(u,M):new FormData(u),sf(a,{pending:!0,data:H,method:u.method,action:d},d,H))},currentTarget:u}]})}}for(var Gf=0;Gf<bu.length;Gf++){var Vf=bu[Gf],bS=Vf.toLowerCase(),TS=Vf[0].toUpperCase()+Vf.slice(1);vi(bS,"on"+TS)}vi(Gp,"onAnimationEnd"),vi(Vp,"onAnimationIteration"),vi(kp,"onAnimationStart"),vi("dblclick","onDoubleClick"),vi("focusin","onFocus"),vi("focusout","onBlur"),vi(Vx,"onTransitionRun"),vi(kx,"onTransitionStart"),vi(Wx,"onTransitionCancel"),vi(Wp,"onTransitionEnd"),ji("onMouseEnter",["mouseout","mouseover"]),ji("onMouseLeave",["mouseout","mouseover"]),ji("onPointerEnter",["pointerout","pointerover"]),ji("onPointerLeave",["pointerout","pointerover"]),ii("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ii("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ii("onBeforeInput",["compositionend","keypress","textInput","paste"]),ii("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ii("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ii("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),AS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bo));function c0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],u=o.event;o=o.listeners;e:{var d=void 0;if(n)for(var M=o.length-1;0<=M;M--){var R=o[M],H=R.instance,ae=R.currentTarget;if(R=R.listener,H!==d&&u.isPropagationStopped())break e;d=R,u.currentTarget=ae;try{d(u)}catch(_e){Il(_e)}u.currentTarget=null,d=H}else for(M=0;M<o.length;M++){if(R=o[M],H=R.instance,ae=R.currentTarget,R=R.listener,H!==d&&u.isPropagationStopped())break e;d=R,u.currentTarget=ae;try{d(u)}catch(_e){Il(_e)}u.currentTarget=null,d=H}}}}function vt(t,n){var a=n[Hs];a===void 0&&(a=n[Hs]=new Set);var o=t+"__bubble";a.has(o)||(u0(n,t,2,!1),a.add(o))}function kf(t,n,a){var o=0;n&&(o|=4),u0(a,t,o,n)}var Kl="_reactListening"+Math.random().toString(36).slice(2);function Wf(t){if(!t[Kl]){t[Kl]=!0,ar.forEach(function(a){a!=="selectionchange"&&(AS.has(a)||kf(a,!1,t),kf(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Kl]||(n[Kl]=!0,kf("selectionchange",!1,n))}}function u0(t,n,a,o){switch(P0(n)){case 2:var u=$S;break;case 8:u=ey;break;default:u=ad}a=u.bind(null,n,a,t),u=void 0,!fu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Xf(t,n,a,o,u){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var M=o.tag;if(M===3||M===4){var R=o.stateNode.containerInfo;if(R===u)break;if(M===4)for(M=o.return;M!==null;){var H=M.tag;if((H===3||H===4)&&M.stateNode.containerInfo===u)return;M=M.return}for(;R!==null;){if(M=Xi(R),M===null)return;if(H=M.tag,H===5||H===6||H===26||H===27){o=d=M;continue e}R=R.parentNode}}o=o.return}vp(function(){var ae=d,_e=cu(a),Me=[];e:{var se=Xp.get(t);if(se!==void 0){var ce=ul,tt=t;switch(t){case"keypress":if(ll(a)===0)break e;case"keydown":case"keyup":ce=Sx;break;case"focusin":tt="focus",ce=mu;break;case"focusout":tt="blur",ce=mu;break;case"beforeblur":case"afterblur":ce=mu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ce=Sp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ce=lx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ce=Ex;break;case Gp:case Vp:case kp:ce=fx;break;case Wp:ce=Tx;break;case"scroll":case"scrollend":ce=sx;break;case"wheel":ce=Rx;break;case"copy":case"cut":case"paste":ce=hx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ce=Mp;break;case"toggle":case"beforetoggle":ce=wx}var $e=(n&4)!==0,Ht=!$e&&(t==="scroll"||t==="scrollend"),Q=$e?se!==null?se+"Capture":null:se;$e=[];for(var k=ae,ee;k!==null;){var ye=k;if(ee=ye.stateNode,ye=ye.tag,ye!==5&&ye!==26&&ye!==27||ee===null||Q===null||(ye=Vs(k,Q),ye!=null&&$e.push(To(k,ye,ee))),Ht)break;k=k.return}0<$e.length&&(se=new ce(se,tt,null,a,_e),Me.push({event:se,listeners:$e}))}}if((n&7)===0){e:{if(se=t==="mouseover"||t==="pointerover",ce=t==="mouseout"||t==="pointerout",se&&a!==Fr&&(tt=a.relatedTarget||a.fromElement)&&(Xi(tt)||tt[Mn]))break e;if((ce||se)&&(se=_e.window===_e?_e:(se=_e.ownerDocument)?se.defaultView||se.parentWindow:window,ce?(tt=a.relatedTarget||a.toElement,ce=ae,tt=tt?Xi(tt):null,tt!==null&&(Ht=c(tt),$e=tt.tag,tt!==Ht||$e!==5&&$e!==27&&$e!==6)&&(tt=null)):(ce=null,tt=ae),ce!==tt)){if($e=Sp,ye="onMouseLeave",Q="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&($e=Mp,ye="onPointerLeave",Q="onPointerEnter",k="pointer"),Ht=ce==null?se:qi(ce),ee=tt==null?se:qi(tt),se=new $e(ye,k+"leave",ce,a,_e),se.target=Ht,se.relatedTarget=ee,ye=null,Xi(_e)===ae&&($e=new $e(Q,k+"enter",tt,a,_e),$e.target=ee,$e.relatedTarget=Ht,ye=$e),Ht=ye,ce&&tt)t:{for($e=ce,Q=tt,k=0,ee=$e;ee;ee=fs(ee))k++;for(ee=0,ye=Q;ye;ye=fs(ye))ee++;for(;0<k-ee;)$e=fs($e),k--;for(;0<ee-k;)Q=fs(Q),ee--;for(;k--;){if($e===Q||Q!==null&&$e===Q.alternate)break t;$e=fs($e),Q=fs(Q)}$e=null}else $e=null;ce!==null&&f0(Me,se,ce,$e,!1),tt!==null&&Ht!==null&&f0(Me,Ht,tt,$e,!0)}}e:{if(se=ae?qi(ae):window,ce=se.nodeName&&se.nodeName.toLowerCase(),ce==="select"||ce==="input"&&se.type==="file")var Ve=Dp;else if(Cp(se))if(Up)Ve=zx;else{Ve=Fx;var mt=Ix}else ce=se.nodeName,!ce||ce.toLowerCase()!=="input"||se.type!=="checkbox"&&se.type!=="radio"?ae&&ai(ae.elementType)&&(Ve=Dp):Ve=Bx;if(Ve&&(Ve=Ve(t,ae))){wp(Me,Ve,a,_e);break e}mt&&mt(t,se,ae),t==="focusout"&&ae&&se.type==="number"&&ae.memoizedProps.value!=null&&En(se,"number",se.value)}switch(mt=ae?qi(ae):window,t){case"focusin":(Cp(mt)||mt.contentEditable==="true")&&(Gr=mt,yu=ae,Ks=null);break;case"focusout":Ks=yu=Gr=null;break;case"mousedown":Mu=!0;break;case"contextmenu":case"mouseup":case"dragend":Mu=!1,zp(Me,a,_e);break;case"selectionchange":if(Gx)break;case"keydown":case"keyup":zp(Me,a,_e)}var Ze;if(vu)e:{switch(t){case"compositionstart":var et="onCompositionStart";break e;case"compositionend":et="onCompositionEnd";break e;case"compositionupdate":et="onCompositionUpdate";break e}et=void 0}else Hr?Ap(t,a)&&(et="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(et="onCompositionStart");et&&(Ep&&a.locale!=="ko"&&(Hr||et!=="onCompositionStart"?et==="onCompositionEnd"&&Hr&&(Ze=_p()):(Aa=_e,du="value"in Aa?Aa.value:Aa.textContent,Hr=!0)),mt=Ql(ae,et),0<mt.length&&(et=new yp(et,t,null,a,_e),Me.push({event:et,listeners:mt}),Ze?et.data=Ze:(Ze=Rp(a),Ze!==null&&(et.data=Ze)))),(Ze=Ux?Lx(t,a):Nx(t,a))&&(et=Ql(ae,"onBeforeInput"),0<et.length&&(mt=new yp("onBeforeInput","beforeinput",null,a,_e),Me.push({event:mt,listeners:et}),mt.data=Ze)),ES(Me,t,ae,a,_e)}c0(Me,n)})}function To(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Ql(t,n){for(var a=n+"Capture",o=[];t!==null;){var u=t,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=Vs(t,a),u!=null&&o.unshift(To(t,u,d)),u=Vs(t,n),u!=null&&o.push(To(t,u,d))),t.tag===3)return o;t=t.return}return[]}function fs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function f0(t,n,a,o,u){for(var d=n._reactName,M=[];a!==null&&a!==o;){var R=a,H=R.alternate,ae=R.stateNode;if(R=R.tag,H!==null&&H===o)break;R!==5&&R!==26&&R!==27||ae===null||(H=ae,u?(ae=Vs(a,d),ae!=null&&M.unshift(To(a,ae,H))):u||(ae=Vs(a,d),ae!=null&&M.push(To(a,ae,H)))),a=a.return}M.length!==0&&t.push({event:n,listeners:M})}var RS=/\r\n?/g,CS=/\u0000|\uFFFD/g;function d0(t){return(typeof t=="string"?t:""+t).replace(RS,`
`).replace(CS,"")}function h0(t,n){return n=d0(n),d0(t)===n}function Jl(){}function zt(t,n,a,o,u,d){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||On(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&On(t,""+o);break;case"className":A(t,"class",o);break;case"tabIndex":A(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":A(t,a,o);break;case"style":jt(t,o,d);break;case"data":if(n!=="object"){A(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=gi(""+o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(a==="formAction"?(n!=="input"&&zt(t,n,"name",u.name,u,null),zt(t,n,"formEncType",u.formEncType,u,null),zt(t,n,"formMethod",u.formMethod,u,null),zt(t,n,"formTarget",u.formTarget,u,null)):(zt(t,n,"encType",u.encType,u,null),zt(t,n,"method",u.method,u,null),zt(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=gi(""+o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=Jl);break;case"onScroll":o!=null&&vt("scroll",t);break;case"onScrollEnd":o!=null&&vt("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=gi(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""+o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":vt("beforetoggle",t),vt("toggle",t),Ir(t,"popover",o);break;case"xlinkActuate":X(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":X(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":X(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":X(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":X(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":X(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":X(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":X(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":X(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Ir(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Ft.get(a)||a,Ir(t,a,o))}}function qf(t,n,a,o,u,d){switch(a){case"style":jt(t,o,d);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"children":typeof o=="string"?On(t,o):(typeof o=="number"||typeof o=="bigint")&&On(t,""+o);break;case"onScroll":o!=null&&vt("scroll",t);break;case"onScrollEnd":o!=null&&vt("scrollend",t);break;case"onClick":o!=null&&(t.onclick=Jl);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Gs.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),d=t[qt]||null,d=d!=null?d[a]:null,typeof d=="function"&&t.removeEventListener(n,d,u),typeof o=="function")){typeof d!="function"&&d!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,o,u);break e}a in t?t[a]=o:o===!0?t.setAttribute(a,""):Ir(t,a,o)}}}function An(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":vt("error",t),vt("load",t);var o=!1,u=!1,d;for(d in a)if(a.hasOwnProperty(d)){var M=a[d];if(M!=null)switch(d){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:zt(t,n,d,M,a,null)}}u&&zt(t,n,"srcSet",a.srcSet,a,null),o&&zt(t,n,"src",a.src,a,null);return;case"input":vt("invalid",t);var R=d=M=u=null,H=null,ae=null;for(o in a)if(a.hasOwnProperty(o)){var _e=a[o];if(_e!=null)switch(o){case"name":u=_e;break;case"type":M=_e;break;case"checked":H=_e;break;case"defaultChecked":ae=_e;break;case"value":d=_e;break;case"defaultValue":R=_e;break;case"children":case"dangerouslySetInnerHTML":if(_e!=null)throw Error(r(137,n));break;default:zt(t,n,o,_e,a,null)}}Ge(t,d,R,H,ae,M,u,!1),Ye(t);return;case"select":vt("invalid",t),o=M=d=null;for(u in a)if(a.hasOwnProperty(u)&&(R=a[u],R!=null))switch(u){case"value":d=R;break;case"defaultValue":M=R;break;case"multiple":o=R;default:zt(t,n,u,R,a,null)}n=d,a=M,t.multiple=!!o,n!=null?dt(t,!!o,n,!1):a!=null&&dt(t,!!o,a,!0);return;case"textarea":vt("invalid",t),d=u=o=null;for(M in a)if(a.hasOwnProperty(M)&&(R=a[M],R!=null))switch(M){case"value":o=R;break;case"defaultValue":u=R;break;case"children":d=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(r(91));break;default:zt(t,n,M,R,a,null)}qn(t,o,u,d),Ye(t);return;case"option":for(H in a)if(a.hasOwnProperty(H)&&(o=a[H],o!=null))switch(H){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:zt(t,n,H,o,a,null)}return;case"dialog":vt("beforetoggle",t),vt("toggle",t),vt("cancel",t),vt("close",t);break;case"iframe":case"object":vt("load",t);break;case"video":case"audio":for(o=0;o<bo.length;o++)vt(bo[o],t);break;case"image":vt("error",t),vt("load",t);break;case"details":vt("toggle",t);break;case"embed":case"source":case"link":vt("error",t),vt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ae in a)if(a.hasOwnProperty(ae)&&(o=a[ae],o!=null))switch(ae){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:zt(t,n,ae,o,a,null)}return;default:if(ai(n)){for(_e in a)a.hasOwnProperty(_e)&&(o=a[_e],o!==void 0&&qf(t,n,_e,o,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(o=a[R],o!=null&&zt(t,n,R,o,a,null))}function wS(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,M=null,R=null,H=null,ae=null,_e=null;for(ce in a){var Me=a[ce];if(a.hasOwnProperty(ce)&&Me!=null)switch(ce){case"checked":break;case"value":break;case"defaultValue":H=Me;default:o.hasOwnProperty(ce)||zt(t,n,ce,null,o,Me)}}for(var se in o){var ce=o[se];if(Me=a[se],o.hasOwnProperty(se)&&(ce!=null||Me!=null))switch(se){case"type":d=ce;break;case"name":u=ce;break;case"checked":ae=ce;break;case"defaultChecked":_e=ce;break;case"value":M=ce;break;case"defaultValue":R=ce;break;case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(r(137,n));break;default:ce!==Me&&zt(t,n,se,ce,o,Me)}}cn(t,M,R,H,ae,_e,d,u);return;case"select":ce=M=R=se=null;for(d in a)if(H=a[d],a.hasOwnProperty(d)&&H!=null)switch(d){case"value":break;case"multiple":ce=H;default:o.hasOwnProperty(d)||zt(t,n,d,null,o,H)}for(u in o)if(d=o[u],H=a[u],o.hasOwnProperty(u)&&(d!=null||H!=null))switch(u){case"value":se=d;break;case"defaultValue":R=d;break;case"multiple":M=d;default:d!==H&&zt(t,n,u,d,o,H)}n=R,a=M,o=ce,se!=null?dt(t,!!a,se,!1):!!o!=!!a&&(n!=null?dt(t,!!a,n,!0):dt(t,!!a,a?[]:"",!1));return;case"textarea":ce=se=null;for(R in a)if(u=a[R],a.hasOwnProperty(R)&&u!=null&&!o.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:zt(t,n,R,null,o,u)}for(M in o)if(u=o[M],d=a[M],o.hasOwnProperty(M)&&(u!=null||d!=null))switch(M){case"value":se=u;break;case"defaultValue":ce=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==d&&zt(t,n,M,u,o,d)}Pn(t,se,ce);return;case"option":for(var tt in a)if(se=a[tt],a.hasOwnProperty(tt)&&se!=null&&!o.hasOwnProperty(tt))switch(tt){case"selected":t.selected=!1;break;default:zt(t,n,tt,null,o,se)}for(H in o)if(se=o[H],ce=a[H],o.hasOwnProperty(H)&&se!==ce&&(se!=null||ce!=null))switch(H){case"selected":t.selected=se&&typeof se!="function"&&typeof se!="symbol";break;default:zt(t,n,H,se,o,ce)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var $e in a)se=a[$e],a.hasOwnProperty($e)&&se!=null&&!o.hasOwnProperty($e)&&zt(t,n,$e,null,o,se);for(ae in o)if(se=o[ae],ce=a[ae],o.hasOwnProperty(ae)&&se!==ce&&(se!=null||ce!=null))switch(ae){case"children":case"dangerouslySetInnerHTML":if(se!=null)throw Error(r(137,n));break;default:zt(t,n,ae,se,o,ce)}return;default:if(ai(n)){for(var Ht in a)se=a[Ht],a.hasOwnProperty(Ht)&&se!==void 0&&!o.hasOwnProperty(Ht)&&qf(t,n,Ht,void 0,o,se);for(_e in o)se=o[_e],ce=a[_e],!o.hasOwnProperty(_e)||se===ce||se===void 0&&ce===void 0||qf(t,n,_e,se,o,ce);return}}for(var Q in a)se=a[Q],a.hasOwnProperty(Q)&&se!=null&&!o.hasOwnProperty(Q)&&zt(t,n,Q,null,o,se);for(Me in o)se=o[Me],ce=a[Me],!o.hasOwnProperty(Me)||se===ce||se==null&&ce==null||zt(t,n,Me,se,o,ce)}var Yf=null,jf=null;function $l(t){return t.nodeType===9?t:t.ownerDocument}function p0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function m0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Zf(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Kf=null;function DS(){var t=window.event;return t&&t.type==="popstate"?t===Kf?!1:(Kf=t,!0):(Kf=null,!1)}var g0=typeof setTimeout=="function"?setTimeout:void 0,US=typeof clearTimeout=="function"?clearTimeout:void 0,v0=typeof Promise=="function"?Promise:void 0,LS=typeof queueMicrotask=="function"?queueMicrotask:typeof v0<"u"?function(t){return v0.resolve(null).then(t).catch(NS)}:g0;function NS(t){setTimeout(function(){throw t})}function Va(t){return t==="head"}function _0(t,n){var a=n,o=0,u=0;do{var d=a.nextSibling;if(t.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(0<o&&8>o){a=o;var M=t.ownerDocument;if(a&1&&Ao(M.documentElement),a&2&&Ao(M.body),a&4)for(a=M.head,Ao(a),M=a.firstChild;M;){var R=M.nextSibling,H=M.nodeName;M[ir]||H==="SCRIPT"||H==="STYLE"||H==="LINK"&&M.rel.toLowerCase()==="stylesheet"||a.removeChild(M),M=R}}if(u===0){t.removeChild(d),Po(n);return}u--}else a==="$"||a==="$?"||a==="$!"?u++:o=a.charCodeAt(0)-48;else o=0;a=d}while(a);Po(n)}function Qf(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Qf(a),Or(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function PS(t,n,a,o){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[ir])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(d=t.getAttribute("rel"),d==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(d!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(d=t.getAttribute("src"),(d!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===d)return t}else return t;if(t=xi(t.nextSibling),t===null)break}return null}function OS(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=xi(t.nextSibling),t===null))return null;return t}function Jf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState==="complete"}function IS(t,n){var a=t.ownerDocument;if(t.data!=="$?"||a.readyState==="complete")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function xi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="F!"||n==="F")break;if(n==="/$")return null}}return t}var $f=null;function x0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"){if(n===0)return t;n--}else a==="/$"&&n++}t=t.previousSibling}return null}function S0(t,n,a){switch(n=$l(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Ao(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Or(t)}var fi=new Map,y0=new Set;function ec(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var la=G.d;G.d={f:FS,r:BS,D:zS,C:HS,L:GS,m:VS,X:WS,S:kS,M:XS};function FS(){var t=la.f(),n=Xl();return t||n}function BS(t){var n=zn(t);n!==null&&n.tag===5&&n.type==="form"?Gm(n):la.r(t)}var ds=typeof document>"u"?null:document;function M0(t,n,a){var o=ds;if(o&&typeof n=="string"&&n){var u=ft(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),y0.has(u)||(y0.add(u),t={rel:t,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),An(n,"link",t),rn(n),o.head.appendChild(n)))}}function zS(t){la.D(t),M0("dns-prefetch",t,null)}function HS(t,n){la.C(t,n),M0("preconnect",t,n)}function GS(t,n,a){la.L(t,n,a);var o=ds;if(o&&t&&n){var u='link[rel="preload"][as="'+ft(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+ft(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+ft(a.imageSizes)+'"]')):u+='[href="'+ft(t)+'"]';var d=u;switch(n){case"style":d=hs(t);break;case"script":d=ps(t)}fi.has(d)||(t=v({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),fi.set(d,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(Ro(d))||n==="script"&&o.querySelector(Co(d))||(n=o.createElement("link"),An(n,"link",t),rn(n),o.head.appendChild(n)))}}function VS(t,n){la.m(t,n);var a=ds;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+ft(o)+'"][href="'+ft(t)+'"]',d=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=ps(t)}if(!fi.has(d)&&(t=v({rel:"modulepreload",href:t},n),fi.set(d,t),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Co(d)))return}o=a.createElement("link"),An(o,"link",t),rn(o),a.head.appendChild(o)}}}function kS(t,n,a){la.S(t,n,a);var o=ds;if(o&&t){var u=Yi(o).hoistableStyles,d=hs(t);n=n||"default";var M=u.get(d);if(!M){var R={loading:0,preload:null};if(M=o.querySelector(Ro(d)))R.loading=5;else{t=v({rel:"stylesheet",href:t,"data-precedence":n},a),(a=fi.get(d))&&ed(t,a);var H=M=o.createElement("link");rn(H),An(H,"link",t),H._p=new Promise(function(ae,_e){H.onload=ae,H.onerror=_e}),H.addEventListener("load",function(){R.loading|=1}),H.addEventListener("error",function(){R.loading|=2}),R.loading|=4,tc(M,n,o)}M={type:"stylesheet",instance:M,count:1,state:R},u.set(d,M)}}}function WS(t,n){la.X(t,n);var a=ds;if(a&&t){var o=Yi(a).hoistableScripts,u=ps(t),d=o.get(u);d||(d=a.querySelector(Co(u)),d||(t=v({src:t,async:!0},n),(n=fi.get(u))&&td(t,n),d=a.createElement("script"),rn(d),An(d,"link",t),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function XS(t,n){la.M(t,n);var a=ds;if(a&&t){var o=Yi(a).hoistableScripts,u=ps(t),d=o.get(u);d||(d=a.querySelector(Co(u)),d||(t=v({src:t,async:!0,type:"module"},n),(n=fi.get(u))&&td(t,n),d=a.createElement("script"),rn(d),An(d,"link",t),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function E0(t,n,a,o){var u=(u=te.current)?ec(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=hs(a.href),a=Yi(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=hs(a.href);var d=Yi(u).hoistableStyles,M=d.get(t);if(M||(u=u.ownerDocument||u,M={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(t,M),(d=u.querySelector(Ro(t)))&&!d._p&&(M.instance=d,M.state.loading=5),fi.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},fi.set(t,a),d||qS(u,t,a,M.state))),n&&o===null)throw Error(r(528,""));return M}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=ps(a),a=Yi(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function hs(t){return'href="'+ft(t)+'"'}function Ro(t){return'link[rel="stylesheet"]['+t+"]"}function b0(t){return v({},t,{"data-precedence":t.precedence,precedence:null})}function qS(t,n,a,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),An(n,"link",a),rn(n),t.head.appendChild(n))}function ps(t){return'[src="'+ft(t)+'"]'}function Co(t){return"script[async]"+t}function T0(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+ft(a.href)+'"]');if(o)return n.instance=o,rn(o),o;var u=v({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),rn(o),An(o,"style",u),tc(o,a.precedence,t),n.instance=o;case"stylesheet":u=hs(a.href);var d=t.querySelector(Ro(u));if(d)return n.state.loading|=4,n.instance=d,rn(d),d;o=b0(a),(u=fi.get(u))&&ed(o,u),d=(t.ownerDocument||t).createElement("link"),rn(d);var M=d;return M._p=new Promise(function(R,H){M.onload=R,M.onerror=H}),An(d,"link",o),n.state.loading|=4,tc(d,a.precedence,t),n.instance=d;case"script":return d=ps(a.src),(u=t.querySelector(Co(d)))?(n.instance=u,rn(u),u):(o=a,(u=fi.get(d))&&(o=v({},a),td(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),rn(u),An(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,tc(o,a.precedence,t));return n.instance}function tc(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,d=u,M=0;M<o.length;M++){var R=o[M];if(R.dataset.precedence===n)d=R;else if(d!==u)break}d?d.parentNode.insertBefore(t,d.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ed(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function td(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var nc=null;function A0(t,n,a){if(nc===null){var o=new Map,u=nc=new Map;u.set(a,o)}else u=nc,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var d=a[u];if(!(d[ir]||d[ot]||t==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var M=d.getAttribute(n)||"";M=t+M;var R=o.get(M);R?R.push(d):o.set(M,[d])}}return o}function R0(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function YS(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function C0(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}var wo=null;function jS(){}function ZS(t,n,a){if(wo===null)throw Error(r(475));var o=wo;if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var u=hs(a.href),d=t.querySelector(Ro(u));if(d){t=d._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(o.count++,o=ic.bind(o),t.then(o,o)),n.state.loading|=4,n.instance=d,rn(d);return}d=t.ownerDocument||t,a=b0(a),(u=fi.get(u))&&ed(a,u),d=d.createElement("link"),rn(d);var M=d;M._p=new Promise(function(R,H){M.onload=R,M.onerror=H}),An(d,"link",a),n.instance=d}o.stylesheets===null&&(o.stylesheets=new Map),o.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(o.count++,n=ic.bind(o),t.addEventListener("load",n),t.addEventListener("error",n))}}function KS(){if(wo===null)throw Error(r(475));var t=wo;return t.stylesheets&&t.count===0&&nd(t,t.stylesheets),0<t.count?function(n){var a=setTimeout(function(){if(t.stylesheets&&nd(t,t.stylesheets),t.unsuspend){var o=t.unsuspend;t.unsuspend=null,o()}},6e4);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(a)}}:null}function ic(){if(this.count--,this.count===0){if(this.stylesheets)nd(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var ac=null;function nd(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ac=new Map,n.forEach(QS,t),ac=null,ic.call(t))}function QS(t,n){if(!(n.state.loading&4)){var a=ac.get(t);if(a)var o=a.get(null);else{a=new Map,ac.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var M=u[d];(M.nodeName==="LINK"||M.getAttribute("media")!=="not all")&&(a.set(M.dataset.precedence,M),o=M)}o&&a.set(null,o)}u=n.instance,M=u.getAttribute("data-precedence"),d=a.get(M)||o,d===o&&a.set(null,u),a.set(M,u),this.count++,o=ic.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),d?d.parentNode.insertBefore(u,d.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Do={$$typeof:D,Provider:null,Consumer:null,_currentValue:ne,_currentValue2:ne,_threadCount:0};function JS(t,n,a,o,u,d,M,R){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=at(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=at(0),this.hiddenUpdates=at(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=M,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=R,this.incompleteTransitions=new Map}function w0(t,n,a,o,u,d,M,R,H,ae,_e,Me){return t=new JS(t,n,a,M,R,H,ae,Me),n=1,d===!0&&(n|=24),d=jn(3,null,null,n),t.current=d,d.stateNode=t,n=Iu(),n.refCount++,t.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:a,cache:n},Hu(d),t}function D0(t){return t?(t=Xr,t):Xr}function U0(t,n,a,o,u,d){u=D0(u),o.context===null?o.context=u:o.pendingContext=u,o=wa(n),o.payload={element:a},d=d===void 0?null:d,d!==null&&(o.callback=d),a=Da(t,o,n),a!==null&&($n(a,t,n),ro(a,t,n))}function L0(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function id(t,n){L0(t,n),(t=t.alternate)&&L0(t,n)}function N0(t){if(t.tag===13){var n=Wr(t,67108864);n!==null&&$n(n,t,67108864),id(t,67108864)}}var rc=!0;function $S(t,n,a,o){var u=z.T;z.T=null;var d=G.p;try{G.p=2,ad(t,n,a,o)}finally{G.p=d,z.T=u}}function ey(t,n,a,o){var u=z.T;z.T=null;var d=G.p;try{G.p=8,ad(t,n,a,o)}finally{G.p=d,z.T=u}}function ad(t,n,a,o){if(rc){var u=rd(o);if(u===null)Xf(t,n,o,sc,a),O0(t,o);else if(ny(u,t,n,a,o))o.stopPropagation();else if(O0(t,o),n&4&&-1<ty.indexOf(t)){for(;u!==null;){var d=zn(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var M=Ce(d.pendingLanes);if(M!==0){var R=d;for(R.pendingLanes|=2,R.entangledLanes|=2;M;){var H=1<<31-$(M);R.entanglements[1]|=H,M&=~H}Ni(d),(Pt&6)===0&&(kl=Rt()+500,Eo(0))}}break;case 13:R=Wr(d,2),R!==null&&$n(R,d,2),Xl(),id(d,2)}if(d=rd(o),d===null&&Xf(t,n,o,sc,a),d===u)break;u=d}u!==null&&o.stopPropagation()}else Xf(t,n,o,null,a)}}function rd(t){return t=cu(t),sd(t)}var sc=null;function sd(t){if(sc=null,t=Xi(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=f(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return sc=t,null}function P0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(nn()){case an:return 2;case ln:return 8;case Gt:case Jt:return 32;case q:return 268435456;default:return 32}default:return 32}}var od=!1,ka=null,Wa=null,Xa=null,Uo=new Map,Lo=new Map,qa=[],ty="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function O0(t,n){switch(t){case"focusin":case"focusout":ka=null;break;case"dragenter":case"dragleave":Wa=null;break;case"mouseover":case"mouseout":Xa=null;break;case"pointerover":case"pointerout":Uo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Lo.delete(n.pointerId)}}function No(t,n,a,o,u,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:d,targetContainers:[u]},n!==null&&(n=zn(n),n!==null&&N0(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function ny(t,n,a,o,u){switch(n){case"focusin":return ka=No(ka,t,n,a,o,u),!0;case"dragenter":return Wa=No(Wa,t,n,a,o,u),!0;case"mouseover":return Xa=No(Xa,t,n,a,o,u),!0;case"pointerover":var d=u.pointerId;return Uo.set(d,No(Uo.get(d)||null,t,n,a,o,u)),!0;case"gotpointercapture":return d=u.pointerId,Lo.set(d,No(Lo.get(d)||null,t,n,a,o,u)),!0}return!1}function I0(t){var n=Xi(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){t.blockedOn=n,ke(t.priority,function(){if(a.tag===13){var o=Jn();o=Oe(o);var u=Wr(a,o);u!==null&&$n(u,a,o),id(a,o)}});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function oc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=rd(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);Fr=o,a.target.dispatchEvent(o),Fr=null}else return n=zn(a),n!==null&&N0(n),t.blockedOn=a,!1;n.shift()}return!0}function F0(t,n,a){oc(t)&&a.delete(n)}function iy(){od=!1,ka!==null&&oc(ka)&&(ka=null),Wa!==null&&oc(Wa)&&(Wa=null),Xa!==null&&oc(Xa)&&(Xa=null),Uo.forEach(F0),Lo.forEach(F0)}function lc(t,n){t.blockedOn===n&&(t.blockedOn=null,od||(od=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,iy)))}var cc=null;function B0(t){cc!==t&&(cc=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){cc===t&&(cc=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(sd(o||a)===null)continue;break}var d=zn(a);d!==null&&(t.splice(n,3),n-=3,sf(d,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function Po(t){function n(H){return lc(H,t)}ka!==null&&lc(ka,t),Wa!==null&&lc(Wa,t),Xa!==null&&lc(Xa,t),Uo.forEach(n),Lo.forEach(n);for(var a=0;a<qa.length;a++){var o=qa[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<qa.length&&(a=qa[0],a.blockedOn===null);)I0(a),a.blockedOn===null&&qa.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],d=a[o+1],M=u[qt]||null;if(typeof d=="function")M||B0(a);else if(M){var R=null;if(d&&d.hasAttribute("formAction")){if(u=d,M=d[qt]||null)R=M.formAction;else if(sd(u)!==null)continue}else R=M.action;typeof R=="function"?a[o+1]=R:(a.splice(o,3),o-=3),B0(a)}}}function ld(t){this._internalRoot=t}uc.prototype.render=ld.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=Jn();U0(a,o,t,n,null,null)},uc.prototype.unmount=ld.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;U0(t.current,2,null,t,null,null),Xl(),n[Mn]=null}};function uc(t){this._internalRoot=t}uc.prototype.unstable_scheduleHydration=function(t){if(t){var n=qe();t={blockedOn:null,target:t,priority:n};for(var a=0;a<qa.length&&n!==0&&n<qa[a].priority;a++);qa.splice(a,0,t),a===0&&I0(t)}};var z0=e.version;if(z0!=="19.1.0")throw Error(r(527,z0,"19.1.0"));G.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?h(t):null,t=t===null?null:t.stateNode,t};var ay={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:z,reconcilerVersion:"19.1.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fc.isDisabled&&fc.supportsFiber)try{P=fc.inject(ay),E=fc}catch{}}return Io.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,o="",u=tg,d=ng,M=ig,R=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(M=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(R=n.unstable_transitionCallbacks)),n=w0(t,1,!1,null,null,a,o,u,d,M,R,null),t[Mn]=n.current,Wf(t),new ld(n)},Io.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var o=!1,u="",d=tg,M=ng,R=ig,H=null,ae=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(d=a.onUncaughtError),a.onCaughtError!==void 0&&(M=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(H=a.unstable_transitionCallbacks),a.formState!==void 0&&(ae=a.formState)),n=w0(t,1,!0,n,a??null,o,u,d,M,R,H,ae),n.context=D0(null),a=n.current,o=Jn(),o=Oe(o),u=wa(o),u.callback=null,Da(a,u,o),a=o,n.current.lanes=a,W(n,a),Ni(n),t[Mn]=n.current,Wf(t),new uc(n)},Io.version="19.1.0",Io}var Z0;function py(){if(Z0)return fd.exports;Z0=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),fd.exports=hy(),fd.exports}var my=py();/**
 * react-router v7.18.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Wh=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,n_=/^[\\/]{2}/;function gy(s,e){return e+s.replace(/\\/g,"/")}var K0="popstate";function Q0(s){return typeof s=="object"&&s!=null&&"pathname"in s&&"search"in s&&"hash"in s&&"state"in s&&"key"in s}function vy(s={}){function e(r,l){var h;let c=(h=l.state)==null?void 0:h.masked,{pathname:f,search:p,hash:m}=c||r.location;return Qd("",{pathname:f,search:p,hash:m},l.state&&l.state.usr||null,l.state&&l.state.key||"default",c?{pathname:r.location.pathname,search:r.location.search,hash:r.location.hash}:void 0)}function i(r,l){return typeof l=="string"?l:Yo(l)}return xy(e,i,null,s)}function Qt(s,e){if(s===!1||s===null||typeof s>"u")throw new Error(e)}function Vi(s,e){if(!s){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function _y(){return Math.random().toString(36).substring(2,10)}function J0(s,e){return{usr:s.state,key:s.key,idx:e,masked:s.mask?{pathname:s.pathname,search:s.search,hash:s.hash}:void 0}}function Qd(s,e,i=null,r,l){return{pathname:typeof s=="string"?s:s.pathname,search:"",hash:"",...typeof e=="string"?Is(e):e,state:i,key:e&&e.key||r||_y(),mask:l}}function Yo({pathname:s="/",search:e="",hash:i=""}){return e&&e!=="?"&&(s+=e.charAt(0)==="?"?e:"?"+e),i&&i!=="#"&&(s+=i.charAt(0)==="#"?i:"#"+i),s}function Is(s){let e={};if(s){let i=s.indexOf("#");i>=0&&(e.hash=s.substring(i),s=s.substring(0,i));let r=s.indexOf("?");r>=0&&(e.search=s.substring(r),s=s.substring(0,r)),s&&(e.pathname=s)}return e}function xy(s,e,i,r={}){let{window:l=document.defaultView,v5Compat:c=!1}=r,f=l.history,p="POP",m=null,h=v();h==null&&(h=0,f.replaceState({...f.state,idx:h},""));function v(){return(f.state||{idx:null}).idx}function _(){p="POP";let S=v(),x=S==null?null:S-h;h=S,m&&m({action:p,location:w.location,delta:x})}function g(S,x){p="PUSH";let F=Q0(S)?S:Qd(w.location,S,x);h=v()+1;let D=J0(F,h),C=w.createHref(F.mask||F);try{f.pushState(D,"",C)}catch(L){if(L instanceof DOMException&&L.name==="DataCloneError")throw L;l.location.assign(C)}c&&m&&m({action:p,location:w.location,delta:1})}function y(S,x){p="REPLACE";let F=Q0(S)?S:Qd(w.location,S,x);h=v();let D=J0(F,h),C=w.createHref(F.mask||F);f.replaceState(D,"",C),c&&m&&m({action:p,location:w.location,delta:0})}function b(S){return Sy(l,S)}let w={get action(){return p},get location(){return s(l,f)},listen(S){if(m)throw new Error("A history only accepts one active listener");return l.addEventListener(K0,_),m=S,()=>{l.removeEventListener(K0,_),m=null}},createHref(S){return e(l,S)},createURL:b,encodeLocation(S){let x=b(S);return{pathname:x.pathname,search:x.search,hash:x.hash}},push:g,replace:y,go(S){return f.go(S)}};return w}function Sy(s,e,i=!1){let r="http://localhost";s&&(r=s.location.origin!=="null"?s.location.origin:s.location.href),Qt(r,"No window.location.(origin|href) available to create URL");let l=typeof e=="string"?e:Yo(e);return l=l.replace(/ $/,"%20"),!i&&n_.test(l)&&(l=r+l),new URL(l,r)}function i_(s,e,i="/"){return yy(s,e,i,!1)}function yy(s,e,i,r,l){let c=typeof e=="string"?Is(e):e,f=xa(c.pathname||"/",i);if(f==null)return null;let p=My(s),m=null,h=Ny(f);for(let v=0;m==null&&v<p.length;++v)m=Ly(p[v],h,r);return m}function My(s){let e=a_(s);return Ey(e),e}function a_(s,e=[],i=[],r="",l=!1){let c=(f,p,m=l,h)=>{let v={relativePath:h===void 0?f.path||"":h,caseSensitive:f.caseSensitive===!0,childrenIndex:p,route:f};if(v.relativePath.startsWith("/")){if(!v.relativePath.startsWith(r)&&m)return;Qt(v.relativePath.startsWith(r),`Absolute route path "${v.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),v.relativePath=v.relativePath.slice(r.length)}let _=Ai([r,v.relativePath]),g=i.concat(v);f.children&&f.children.length>0&&(Qt(f.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${_}".`),a_(f.children,e,g,_,m)),!(f.path==null&&!f.index)&&e.push({path:_,score:Dy(_,f.index),routesMeta:g.map((y,b)=>{let[w,S]=o_(y.relativePath,y.caseSensitive,b===g.length-1);return{...y,matcher:w,compiledParams:S}})})};return s.forEach((f,p)=>{var m;if(f.path===""||!((m=f.path)!=null&&m.includes("?")))c(f,p);else for(let h of r_(f.path))c(f,p,!0,h)}),e}function r_(s){let e=s.split("/");if(e.length===0)return[];let[i,...r]=e,l=i.endsWith("?"),c=i.replace(/\?$/,"");if(r.length===0)return l?[c,""]:[c];let f=r_(r.join("/")),p=[];return p.push(...f.map(m=>m===""?c:[c,m].join("/"))),l&&p.push(...f),p.map(m=>s.startsWith("/")&&m===""?"/":m)}function Ey(s){s.sort((e,i)=>e.score!==i.score?i.score-e.score:Uy(e.routesMeta.map(r=>r.childrenIndex),i.routesMeta.map(r=>r.childrenIndex)))}var by=/^:[\w-]+$/,Ty=3,Ay=2,Ry=1,Cy=10,wy=-2,$0=s=>s==="*";function Dy(s,e){let i=s.split("/"),r=i.length;return i.some($0)&&(r+=wy),e&&(r+=Ay),i.filter(l=>!$0(l)).reduce((l,c)=>l+(by.test(c)?Ty:c===""?Ry:Cy),r)}function Uy(s,e){return s.length===e.length&&s.slice(0,-1).every((r,l)=>r===e[l])?s[s.length-1]-e[e.length-1]:0}function Ly(s,e,i=!1){let{routesMeta:r}=s,l={},c="/",f=[];for(let p=0;p<r.length;++p){let m=r[p],h=p===r.length-1,v=c==="/"?e:e.slice(c.length)||"/",_={path:m.relativePath,caseSensitive:m.caseSensitive,end:h},g=m.matcher&&m.compiledParams?s_(_,v,m.matcher,m.compiledParams):Xc(_,v),y=m.route;if(!g&&h&&i&&!r[r.length-1].route.index&&(g=Xc({path:m.relativePath,caseSensitive:m.caseSensitive,end:!1},v)),!g)return null;Object.assign(l,g.params),f.push({params:l,pathname:Ai([c,g.pathname]),pathnameBase:Iy(Ai([c,g.pathnameBase])),route:y}),g.pathnameBase!=="/"&&(c=Ai([c,g.pathnameBase]))}return f}function Xc(s,e){typeof s=="string"&&(s={path:s,caseSensitive:!1,end:!0});let[i,r]=o_(s.path,s.caseSensitive,s.end);return s_(s,e,i,r)}function s_(s,e,i,r){let l=e.match(i);if(!l)return null;let c=l[0],f=c.replace(/(.)\/+$/,"$1"),p=l.slice(1);return{params:r.reduce((h,{paramName:v,isOptional:_},g)=>{if(v==="*"){let b=p[g]||"";f=c.slice(0,c.length-b.length).replace(/(.)\/+$/,"$1")}const y=p[g];return _&&!y?h[v]=void 0:h[v]=(y||"").replace(/%2F/g,"/"),h},{}),pathname:c,pathnameBase:f,pattern:s}}function o_(s,e=!1,i=!0){Vi(s==="*"||!s.endsWith("*")||s.endsWith("/*"),`Route path "${s}" will be treated as if it were "${s.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${s.replace(/\*$/,"/*")}".`);let r=[],l="^"+s.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(f,p,m,h,v)=>{if(r.push({paramName:p,isOptional:m!=null}),m){let _=v.charAt(h+f.length);return _&&_!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return s.endsWith("*")?(r.push({paramName:"*"}),l+=s==="*"||s==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):i?l+="\\/*$":s!==""&&s!=="/"&&(l+="(?:(?=\\/|$))"),[new RegExp(l,e?void 0:"i"),r]}function Ny(s){try{return s.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Vi(!1,`The URL path "${s}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${e}).`),s}}function xa(s,e){if(e==="/")return s;if(!s.toLowerCase().startsWith(e.toLowerCase()))return null;let i=e.endsWith("/")?e.length-1:e.length,r=s.charAt(i);return r&&r!=="/"?null:s.slice(i)||"/"}function Py(s,e="/"){let{pathname:i,search:r="",hash:l=""}=typeof s=="string"?Is(s):s,c;return i?(i=c_(i),i.startsWith("/")?c=ev(i.substring(1),"/"):c=ev(i,e)):c=e,{pathname:c,search:Fy(r),hash:By(l)}}function ev(s,e){let i=qc(e).split("/");return s.split("/").forEach(l=>{l===".."?i.length>1&&i.pop():l!=="."&&i.push(l)}),i.length>1?i.join("/"):"/"}function md(s,e,i,r){return`Cannot include a '${s}' character in a manually specified \`to.${e}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${i}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Oy(s){return s.filter((e,i)=>i===0||e.route.path&&e.route.path.length>0)}function l_(s){let e=Oy(s);return e.map((i,r)=>r===e.length-1?i.pathname:i.pathnameBase)}function Xh(s,e,i,r=!1){let l;typeof s=="string"?l=Is(s):(l={...s},Qt(!l.pathname||!l.pathname.includes("?"),md("?","pathname","search",l)),Qt(!l.pathname||!l.pathname.includes("#"),md("#","pathname","hash",l)),Qt(!l.search||!l.search.includes("#"),md("#","search","hash",l)));let c=s===""||l.pathname==="",f=c?"/":l.pathname,p;if(f==null)p=i;else{let _=e.length-1;if(!r&&f.startsWith("..")){let g=f.split("/");for(;g[0]==="..";)g.shift(),_-=1;l.pathname=g.join("/")}p=_>=0?e[_]:"/"}let m=Py(l,p),h=f&&f!=="/"&&f.endsWith("/"),v=(c||f===".")&&i.endsWith("/");return!m.pathname.endsWith("/")&&(h||v)&&(m.pathname+="/"),m}var c_=s=>s.replace(/[\\/]{2,}/g,"/"),Ai=s=>c_(s.join("/")),qc=s=>s.replace(/\/+$/,""),Iy=s=>qc(s).replace(/^\/*/,"/"),Fy=s=>!s||s==="?"?"":s.startsWith("?")?s:"?"+s,By=s=>!s||s==="#"?"":s.startsWith("#")?s:"#"+s,zy=class{constructor(s,e,i,r=!1){this.status=s,this.statusText=e||"",this.internal=r,i instanceof Error?(this.data=i.toString(),this.error=i):this.data=i}};function Hy(s){return s!=null&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.internal=="boolean"&&"data"in s}function Gy(s){let e=s.map(i=>i.route.path).filter(Boolean);return Ai(e)||"/"}var u_=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function f_(s,e){let i=s;if(typeof i!="string"||!Wh.test(i))return{absoluteURL:void 0,isExternal:!1,to:i};let r=i,l=!1;if(u_)try{let c=new URL(window.location.href),f=n_.test(i)?new URL(gy(i,c.protocol)):new URL(i),p=xa(f.pathname,e);f.origin===c.origin&&p!=null?i=p+f.search+f.hash:l=!0}catch{Vi(!1,`<Link to="${i}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:l,to:i}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var d_=["POST","PUT","PATCH","DELETE"];new Set(d_);var Vy=["GET",...d_];new Set(Vy);var ky=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function Wy(s){try{return ky.includes(new URL(s).protocol)}catch{return!1}}var Fs=de.createContext(null);Fs.displayName="DataRouter";var eu=de.createContext(null);eu.displayName="DataRouterState";var h_=de.createContext(!1);function Xy(){return de.useContext(h_)}var p_=de.createContext({isTransitioning:!1});p_.displayName="ViewTransition";var qy=de.createContext(new Map);qy.displayName="Fetchers";var Yy=de.createContext(null);Yy.displayName="Await";var mi=de.createContext(null);mi.displayName="Navigation";var Ko=de.createContext(null);Ko.displayName="Location";var Ma=de.createContext({outlet:null,matches:[],isDataRoute:!1});Ma.displayName="Route";var qh=de.createContext(null);qh.displayName="RouteError";var m_="REACT_ROUTER_ERROR",jy="REDIRECT",Zy="ROUTE_ERROR_RESPONSE";function Ky(s){if(s.startsWith(`${m_}:${jy}:{`))try{let e=JSON.parse(s.slice(28));if(typeof e=="object"&&e&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.location=="string"&&typeof e.reloadDocument=="boolean"&&typeof e.replace=="boolean")return e}catch{}}function Qy(s){if(s.startsWith(`${m_}:${Zy}:{`))try{let e=JSON.parse(s.slice(40));if(typeof e=="object"&&e&&typeof e.status=="number"&&typeof e.statusText=="string")return new zy(e.status,e.statusText,e.data)}catch{}}function Jy(s,{relative:e}={}){Qt(Qo(),"useHref() may be used only in the context of a <Router> component.");let{basename:i,navigator:r}=de.useContext(mi),{hash:l,pathname:c,search:f}=Jo(s,{relative:e}),p=c;return i!=="/"&&(p=c==="/"?i:Ai([i,c])),r.createHref({pathname:p,search:f,hash:l})}function Qo(){return de.useContext(Ko)!=null}function Ea(){return Qt(Qo(),"useLocation() may be used only in the context of a <Router> component."),de.useContext(Ko).location}var g_="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function v_(s){de.useContext(mi).static||de.useLayoutEffect(s)}function Yh(){let{isDataRoute:s}=de.useContext(Ma);return s?fM():$y()}function $y(){Qt(Qo(),"useNavigate() may be used only in the context of a <Router> component.");let s=de.useContext(Fs),{basename:e,navigator:i}=de.useContext(mi),{matches:r}=de.useContext(Ma),{pathname:l}=Ea(),c=JSON.stringify(l_(r)),f=de.useRef(!1);return v_(()=>{f.current=!0}),de.useCallback((m,h={})=>{if(Vi(f.current,g_),!f.current)return;if(typeof m=="number"){i.go(m);return}let v=Xh(m,JSON.parse(c),l,h.relative==="path");s==null&&e!=="/"&&(v.pathname=v.pathname==="/"?e:Ai([e,v.pathname])),(h.replace?i.replace:i.push)(v,h.state,h)},[e,i,c,l,s])}de.createContext(null);function Jo(s,{relative:e}={}){let{matches:i}=de.useContext(Ma),{pathname:r}=Ea(),l=JSON.stringify(l_(i));return de.useMemo(()=>Xh(s,JSON.parse(l),r,e==="path"),[s,l,r,e])}function eM(s,e){return __(s,e)}function __(s,e,i){var S;Qt(Qo(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:r}=de.useContext(mi),{matches:l}=de.useContext(Ma),c=l[l.length-1],f=c?c.params:{},p=c?c.pathname:"/",m=c?c.pathnameBase:"/",h=c&&c.route;{let x=h&&h.path||"";S_(p,!h||x.endsWith("*")||x.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${x}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${x}"> to <Route path="${x==="/"?"*":`${x}/*`}">.`)}let v=Ea(),_;if(e){let x=typeof e=="string"?Is(e):e;Qt(m==="/"||((S=x.pathname)==null?void 0:S.startsWith(m)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${m}" but pathname "${x.pathname}" was given in the \`location\` prop.`),_=x}else _=v;let g=_.pathname||"/",y=g;if(m!=="/"){let x=m.replace(/^\//,"").split("/");y="/"+g.replace(/^\//,"").split("/").slice(x.length).join("/")}let b=i&&i.state.matches.length?i.state.matches.map(x=>Object.assign(x,{route:i.manifest[x.route.id]||x.route})):i_(s,{pathname:y});Vi(h||b!=null,`No routes matched location "${_.pathname}${_.search}${_.hash}" `),Vi(b==null||b[b.length-1].route.element!==void 0||b[b.length-1].route.Component!==void 0||b[b.length-1].route.lazy!==void 0,`Matched leaf route at location "${_.pathname}${_.search}${_.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let w=rM(b&&b.map(x=>Object.assign({},x,{params:Object.assign({},f,x.params),pathname:Ai([m,r.encodeLocation?r.encodeLocation(x.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:x.pathname]),pathnameBase:x.pathnameBase==="/"?m:Ai([m,r.encodeLocation?r.encodeLocation(x.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:x.pathnameBase])})),l,i);return e&&w?de.createElement(Ko.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,..._},navigationType:"POP"}},w):w}function tM(){let s=uM(),e=Hy(s)?`${s.status} ${s.statusText}`:s instanceof Error?s.message:JSON.stringify(s),i=s instanceof Error?s.stack:null,r="rgba(200,200,200, 0.5)",l={padding:"0.5rem",backgroundColor:r},c={padding:"2px 4px",backgroundColor:r},f=null;return console.error("Error handled by React Router default ErrorBoundary:",s),f=de.createElement(de.Fragment,null,de.createElement("p",null,"💿 Hey developer 👋"),de.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",de.createElement("code",{style:c},"ErrorBoundary")," or"," ",de.createElement("code",{style:c},"errorElement")," prop on your route.")),de.createElement(de.Fragment,null,de.createElement("h2",null,"Unexpected Application Error!"),de.createElement("h3",{style:{fontStyle:"italic"}},e),i?de.createElement("pre",{style:l},i):null,f)}var nM=de.createElement(tM,null),x_=class extends de.Component{constructor(s){super(s),this.state={location:s.location,revalidation:s.revalidation,error:s.error}}static getDerivedStateFromError(s){return{error:s}}static getDerivedStateFromProps(s,e){return e.location!==s.location||e.revalidation!=="idle"&&s.revalidation==="idle"?{error:s.error,location:s.location,revalidation:s.revalidation}:{error:s.error!==void 0?s.error:e.error,location:e.location,revalidation:s.revalidation||e.revalidation}}componentDidCatch(s,e){this.props.onError?this.props.onError(s,e):console.error("React Router caught the following error during render",s)}render(){let s=this.state.error;if(this.context&&typeof s=="object"&&s&&"digest"in s&&typeof s.digest=="string"){const i=Qy(s.digest);i&&(s=i)}let e=s!==void 0?de.createElement(Ma.Provider,{value:this.props.routeContext},de.createElement(qh.Provider,{value:s,children:this.props.component})):this.props.children;return this.context?de.createElement(iM,{error:s},e):e}};x_.contextType=h_;var gd=new WeakMap;function iM({children:s,error:e}){let{basename:i}=de.useContext(mi);if(typeof e=="object"&&e&&"digest"in e&&typeof e.digest=="string"){let r=Ky(e.digest);if(r){let l=gd.get(e);if(l)throw l;let c=f_(r.location,i),f=c.absoluteURL||c.to;if(Wy(f))throw new Error("Invalid redirect location");if(u_&&!gd.get(e))if(c.isExternal||r.reloadDocument)window.location.href=f;else{const p=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(c.to,{replace:r.replace}));throw gd.set(e,p),p}return de.createElement("meta",{httpEquiv:"refresh",content:`0;url=${f}`})}}return s}function aM({routeContext:s,match:e,children:i}){let r=de.useContext(Fs);return r&&r.static&&r.staticContext&&(e.route.errorElement||e.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=e.route.id),de.createElement(Ma.Provider,{value:s},i)}function rM(s,e=[],i){let r=i==null?void 0:i.state;if(s==null){if(!r)return null;if(r.errors)s=r.matches;else if(e.length===0&&!r.initialized&&r.matches.length>0)s=r.matches;else return null}let l=s,c=r==null?void 0:r.errors;if(c!=null){let v=l.findIndex(_=>_.route.id&&(c==null?void 0:c[_.route.id])!==void 0);Qt(v>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(c).join(",")}`),l=l.slice(0,Math.min(l.length,v+1))}let f=!1,p=-1;if(i&&r){f=r.renderFallback;for(let v=0;v<l.length;v++){let _=l[v];if((_.route.HydrateFallback||_.route.hydrateFallbackElement)&&(p=v),_.route.id){let{loaderData:g,errors:y}=r,b=_.route.loader&&!g.hasOwnProperty(_.route.id)&&(!y||y[_.route.id]===void 0);if(_.route.lazy||b){i.isStatic&&(f=!0),p>=0?l=l.slice(0,p+1):l=[l[0]];break}}}}let m=i==null?void 0:i.onError,h=r&&m?(v,_)=>{var g,y;m(v,{location:r.location,params:((y=(g=r.matches)==null?void 0:g[0])==null?void 0:y.params)??{},pattern:Gy(r.matches),errorInfo:_})}:void 0;return l.reduceRight((v,_,g)=>{let y,b=!1,w=null,S=null;r&&(y=c&&_.route.id?c[_.route.id]:void 0,w=_.route.errorElement||nM,f&&(p<0&&g===0?(S_("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),b=!0,S=null):p===g&&(b=!0,S=_.route.hydrateFallbackElement||null)));let x=e.concat(l.slice(0,g+1)),F=()=>{let D;return y?D=w:b?D=S:_.route.Component?D=de.createElement(_.route.Component,null):_.route.element?D=_.route.element:D=v,de.createElement(aM,{match:_,routeContext:{outlet:v,matches:x,isDataRoute:r!=null},children:D})};return r&&(_.route.ErrorBoundary||_.route.errorElement||g===0)?de.createElement(x_,{location:r.location,revalidation:r.revalidation,component:w,error:y,children:F(),routeContext:{outlet:null,matches:x,isDataRoute:!0},onError:h}):F()},null)}function jh(s){return`${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function sM(s){let e=de.useContext(Fs);return Qt(e,jh(s)),e}function oM(s){let e=de.useContext(eu);return Qt(e,jh(s)),e}function lM(s){let e=de.useContext(Ma);return Qt(e,jh(s)),e}function Zh(s){let e=lM(s),i=e.matches[e.matches.length-1];return Qt(i.route.id,`${s} can only be used on routes that contain a unique "id"`),i.route.id}function cM(){return Zh("useRouteId")}function uM(){var r;let s=de.useContext(qh),e=oM("useRouteError"),i=Zh("useRouteError");return s!==void 0?s:(r=e.errors)==null?void 0:r[i]}function fM(){let{router:s}=sM("useNavigate"),e=Zh("useNavigate"),i=de.useRef(!1);return v_(()=>{i.current=!0}),de.useCallback(async(l,c={})=>{Vi(i.current,g_),i.current&&(typeof l=="number"?await s.navigate(l):await s.navigate(l,{fromRouteId:e,...c}))},[s,e])}var tv={};function S_(s,e,i){!e&&!tv[s]&&(tv[s]=!0,Vi(!1,i))}de.memo(dM);function dM({routes:s,manifest:e,future:i,state:r,isStatic:l,onError:c}){return __(s,void 0,{manifest:e,state:r,isStatic:l,onError:c})}function Ic(s){Qt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function hM({basename:s="/",children:e=null,location:i,navigationType:r="POP",navigator:l,static:c=!1,useTransitions:f}){Qt(!Qo(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let p=s.replace(/^\/*/,"/"),m=de.useMemo(()=>({basename:p,navigator:l,static:c,useTransitions:f,future:{}}),[p,l,c,f]);typeof i=="string"&&(i=Is(i));let{pathname:h="/",search:v="",hash:_="",state:g=null,key:y="default",mask:b}=i,w=de.useMemo(()=>{let S=xa(h,p);return S==null?null:{location:{pathname:S,search:v,hash:_,state:g,key:y,mask:b},navigationType:r}},[p,h,v,_,g,y,r,b]);return Vi(w!=null,`<Router basename="${p}"> is not able to match the URL "${h}${v}${_}" because it does not start with the basename, so the <Router> won't render anything.`),w==null?null:de.createElement(mi.Provider,{value:m},de.createElement(Ko.Provider,{children:e,value:w}))}function pM({children:s,location:e}){return eM(Jd(s),e)}function Jd(s,e=[]){let i=[];return de.Children.forEach(s,(r,l)=>{if(!de.isValidElement(r))return;let c=[...e,l];if(r.type===de.Fragment){i.push.apply(i,Jd(r.props.children,c));return}Qt(r.type===Ic,`[${typeof r.type=="string"?r.type:r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Qt(!r.props.index||!r.props.children,"An index route cannot have child routes.");let f={id:r.props.id||c.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,middleware:r.props.middleware,loader:r.props.loader,action:r.props.action,hydrateFallbackElement:r.props.hydrateFallbackElement,HydrateFallback:r.props.HydrateFallback,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.hasErrorBoundary===!0||r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(f.children=Jd(r.props.children,c)),i.push(f)}),i}var Fc="get",Bc="application/x-www-form-urlencoded";function tu(s){return typeof HTMLElement<"u"&&s instanceof HTMLElement}function mM(s){return tu(s)&&s.tagName.toLowerCase()==="button"}function gM(s){return tu(s)&&s.tagName.toLowerCase()==="form"}function vM(s){return tu(s)&&s.tagName.toLowerCase()==="input"}function _M(s){return!!(s.metaKey||s.altKey||s.ctrlKey||s.shiftKey)}function xM(s,e){return s.button===0&&(!e||e==="_self")&&!_M(s)}var dc=null;function SM(){if(dc===null)try{new FormData(document.createElement("form"),0),dc=!1}catch{dc=!0}return dc}var yM=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function vd(s){return s!=null&&!yM.has(s)?(Vi(!1,`"${s}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Bc}"`),null):s}function MM(s,e){let i,r,l,c,f;if(gM(s)){let p=s.getAttribute("action");r=p?xa(p,e):null,i=s.getAttribute("method")||Fc,l=vd(s.getAttribute("enctype"))||Bc,c=new FormData(s)}else if(mM(s)||vM(s)&&(s.type==="submit"||s.type==="image")){let p=s.form;if(p==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let m=s.getAttribute("formaction")||p.getAttribute("action");if(r=m?xa(m,e):null,i=s.getAttribute("formmethod")||p.getAttribute("method")||Fc,l=vd(s.getAttribute("formenctype"))||vd(p.getAttribute("enctype"))||Bc,c=new FormData(p,s),!SM()){let{name:h,type:v,value:_}=s;if(v==="image"){let g=h?`${h}.`:"";c.append(`${g}x`,"0"),c.append(`${g}y`,"0")}else h&&c.append(h,_)}}else{if(tu(s))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');i=Fc,r=null,l=Bc,f=s}return c&&l==="text/plain"&&(f=c,c=void 0),{action:r,method:i.toLowerCase(),encType:l,formData:c,body:f}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Kh(s,e){if(s===!1||s===null||typeof s>"u")throw new Error(e)}function y_(s,e,i,r){let l=typeof s=="string"?new URL(s,typeof window>"u"?"server://singlefetch/":window.location.origin):s;return i?l.pathname.endsWith("/")?l.pathname=`${l.pathname}_.${r}`:l.pathname=`${l.pathname}.${r}`:l.pathname==="/"?l.pathname=`_root.${r}`:e&&xa(l.pathname,e)==="/"?l.pathname=`${qc(e)}/_root.${r}`:l.pathname=`${qc(l.pathname)}.${r}`,l}async function EM(s,e){if(s.id in e)return e[s.id];try{let i=await import(s.module);return e[s.id]=i,i}catch(i){return console.error(`Error loading route module \`${s.module}\`, reloading page...`),console.error(i),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function bM(s){return s==null?!1:s.href==null?s.rel==="preload"&&typeof s.imageSrcSet=="string"&&typeof s.imageSizes=="string":typeof s.rel=="string"&&typeof s.href=="string"}async function TM(s,e,i){let r=await Promise.all(s.map(async l=>{let c=e.routes[l.route.id];if(c){let f=await EM(c,i);return f.links?f.links():[]}return[]}));return wM(r.flat(1).filter(bM).filter(l=>l.rel==="stylesheet"||l.rel==="preload").map(l=>l.rel==="stylesheet"?{...l,rel:"prefetch",as:"style"}:{...l,rel:"prefetch"}))}function nv(s,e,i,r,l,c){let f=(m,h)=>i[h]?m.route.id!==i[h].route.id:!0,p=(m,h)=>{var v;return i[h].pathname!==m.pathname||((v=i[h].route.path)==null?void 0:v.endsWith("*"))&&i[h].params["*"]!==m.params["*"]};return c==="assets"?e.filter((m,h)=>f(m,h)||p(m,h)):c==="data"?e.filter((m,h)=>{var _;let v=r.routes[m.route.id];if(!v||!v.hasLoader)return!1;if(f(m,h)||p(m,h))return!0;if(m.route.shouldRevalidate){let g=m.route.shouldRevalidate({currentUrl:new URL(l.pathname+l.search+l.hash,window.origin),currentParams:((_=i[0])==null?void 0:_.params)||{},nextUrl:new URL(s,window.origin),nextParams:m.params,defaultShouldRevalidate:!0});if(typeof g=="boolean")return g}return!0}):[]}function AM(s,e,{includeHydrateFallback:i}={}){return RM(s.map(r=>{let l=e.routes[r.route.id];if(!l)return[];let c=[l.module];return l.clientActionModule&&(c=c.concat(l.clientActionModule)),l.clientLoaderModule&&(c=c.concat(l.clientLoaderModule)),i&&l.hydrateFallbackModule&&(c=c.concat(l.hydrateFallbackModule)),l.imports&&(c=c.concat(l.imports)),c}).flat(1))}function RM(s){return[...new Set(s)]}function CM(s){let e={},i=Object.keys(s).sort();for(let r of i)e[r]=s[r];return e}function wM(s,e){let i=new Set;return new Set(e),s.reduce((r,l)=>{let c=JSON.stringify(CM(l));return i.has(c)||(i.add(c),r.push({key:c,link:l})),r},[])}function Qh(){let s=de.useContext(Fs);return Kh(s,"You must render this element inside a <DataRouterContext.Provider> element"),s}function DM(){let s=de.useContext(eu);return Kh(s,"You must render this element inside a <DataRouterStateContext.Provider> element"),s}var Jh=de.createContext(void 0);Jh.displayName="FrameworkContext";function nu(){let s=de.useContext(Jh);return Kh(s,"You must render this element inside a <HydratedRouter> element"),s}function UM(s,e){let i=de.useContext(Jh),[r,l]=de.useState(!1),[c,f]=de.useState(!1),{onFocus:p,onBlur:m,onMouseEnter:h,onMouseLeave:v,onTouchStart:_}=e,g=de.useRef(null);de.useEffect(()=>{if(s==="render"&&f(!0),s==="viewport"){let w=x=>{x.forEach(F=>{f(F.isIntersecting)})},S=new IntersectionObserver(w,{threshold:.5});return g.current&&S.observe(g.current),()=>{S.disconnect()}}},[s]),de.useEffect(()=>{if(r){let w=setTimeout(()=>{f(!0)},100);return()=>{clearTimeout(w)}}},[r]);let y=()=>{l(!0)},b=()=>{l(!1),f(!1)};return i?s!=="intent"?[c,g,{}]:[c,g,{onFocus:Fo(p,y),onBlur:Fo(m,b),onMouseEnter:Fo(h,y),onMouseLeave:Fo(v,b),onTouchStart:Fo(_,y)}]:[!1,g,{}]}function Fo(s,e){return i=>{s&&s(i),i.defaultPrevented||e(i)}}function LM({page:s,...e}){let i=Xy(),{nonce:r}=nu(),{router:l}=Qh(),c=de.useMemo(()=>i_(l.routes,s,l.basename),[l.routes,s,l.basename]);return c?(e.nonce==null&&r&&(e={...e,nonce:r}),i?de.createElement(PM,{page:s,matches:c,...e}):de.createElement(OM,{page:s,matches:c,...e})):null}function NM(s){let{manifest:e,routeModules:i}=nu(),[r,l]=de.useState([]);return de.useEffect(()=>{let c=!1;return TM(s,e,i).then(f=>{c||l(f)}),()=>{c=!0}},[s,e,i]),r}function PM({page:s,matches:e,...i}){let r=Ea(),{future:l}=nu(),{basename:c}=Qh(),f=de.useMemo(()=>{if(s===r.pathname+r.search+r.hash)return[];let p=y_(s,c,l.v8_trailingSlashAwareDataRequests,"rsc"),m=!1,h=[];for(let v of e)typeof v.route.shouldRevalidate=="function"?m=!0:h.push(v.route.id);return m&&h.length>0&&p.searchParams.set("_routes",h.join(",")),[p.pathname+p.search]},[c,l.v8_trailingSlashAwareDataRequests,s,r,e]);return de.createElement(de.Fragment,null,f.map(p=>de.createElement("link",{key:p,rel:"prefetch",as:"fetch",href:p,...i})))}function OM({page:s,matches:e,...i}){let r=Ea(),{future:l,manifest:c,routeModules:f}=nu(),{basename:p}=Qh(),{loaderData:m,matches:h}=DM(),v=de.useMemo(()=>nv(s,e,h,c,r,"data"),[s,e,h,c,r]),_=de.useMemo(()=>nv(s,e,h,c,r,"assets"),[s,e,h,c,r]),g=de.useMemo(()=>{if(s===r.pathname+r.search+r.hash)return[];let w=new Set,S=!1;if(e.forEach(F=>{var C;let D=c.routes[F.route.id];!D||!D.hasLoader||(!v.some(L=>L.route.id===F.route.id)&&F.route.id in m&&((C=f[F.route.id])!=null&&C.shouldRevalidate)||D.hasClientLoader?S=!0:w.add(F.route.id))}),w.size===0)return[];let x=y_(s,p,l.v8_trailingSlashAwareDataRequests,"data");return S&&w.size>0&&x.searchParams.set("_routes",e.filter(F=>w.has(F.route.id)).map(F=>F.route.id).join(",")),[x.pathname+x.search]},[p,l.v8_trailingSlashAwareDataRequests,m,r,c,v,e,s,f]),y=de.useMemo(()=>AM(_,c),[_,c]),b=NM(_);return de.createElement(de.Fragment,null,g.map(w=>de.createElement("link",{key:w,rel:"prefetch",as:"fetch",href:w,...i})),y.map(w=>de.createElement("link",{key:w,rel:"modulepreload",href:w,...i})),b.map(({key:w,link:S})=>de.createElement("link",{key:w,nonce:i.nonce,...S,crossOrigin:S.crossOrigin??i.crossOrigin})))}function IM(...s){return e=>{s.forEach(i=>{typeof i=="function"?i(e):i!=null&&(i.current=e)})}}var FM=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{FM&&(window.__reactRouterVersion="7.18.2")}catch{}function BM({basename:s,children:e,useTransitions:i,window:r}){let l=de.useRef();l.current==null&&(l.current=vy({window:r,v5Compat:!0}));let c=l.current,[f,p]=de.useState({action:c.action,location:c.location}),m=de.useCallback(h=>{i===!1?p(h):de.startTransition(()=>p(h))},[i]);return de.useLayoutEffect(()=>c.listen(m),[c,m]),de.createElement(hM,{basename:s,children:e,location:f.location,navigationType:f.action,navigator:c,useTransitions:i})}var M_=de.forwardRef(function({onClick:e,discover:i="render",prefetch:r="none",relative:l,reloadDocument:c,replace:f,mask:p,state:m,target:h,to:v,preventScrollReset:_,viewTransition:g,defaultShouldRevalidate:y,...b},w){let{basename:S,navigator:x,useTransitions:F}=de.useContext(mi),D=typeof v=="string"&&Wh.test(v),C=f_(v,S);v=C.to;let L=Jy(v,{relative:l}),O=Ea(),I=null;if(p){let Z=Xh(p,[],O.mask?O.mask.pathname:"/",!0);S!=="/"&&(Z.pathname=Z.pathname==="/"?S:Ai([S,Z.pathname])),I=x.createHref(Z)}let[T,B,j]=UM(r,b),V=VM(v,{replace:f,mask:p,state:m,target:h,preventScrollReset:_,relative:l,viewTransition:g,defaultShouldRevalidate:y,useTransitions:F});function Y(Z){e&&e(Z),Z.defaultPrevented||V(Z)}let ue=!(C.isExternal||c),ge=de.createElement("a",{...b,...j,href:(ue?I:void 0)||C.absoluteURL||L,onClick:ue?Y:e,ref:IM(w,B),target:h,"data-discover":!D&&i==="render"?"true":void 0});return T&&!D?de.createElement(de.Fragment,null,ge,de.createElement(LM,{page:L})):ge});M_.displayName="Link";var zM=de.forwardRef(function({"aria-current":e="page",caseSensitive:i=!1,className:r="",end:l=!1,style:c,to:f,viewTransition:p,children:m,...h},v){let _=Jo(f,{relative:h.relative}),g=Ea(),y=de.useContext(eu),{navigator:b,basename:w}=de.useContext(mi),S=y!=null&&YM(_)&&p===!0,x=b.encodeLocation?b.encodeLocation(_).pathname:_.pathname,F=g.pathname,D=y&&y.navigation&&y.navigation.location?y.navigation.location.pathname:null;i||(F=F.toLowerCase(),D=D?D.toLowerCase():null,x=x.toLowerCase()),D&&w&&(D=xa(D,w)||D);const C=x!=="/"&&x.endsWith("/")?x.length-1:x.length;let L=F===x||!l&&F.startsWith(x)&&F.charAt(C)==="/",O=D!=null&&(D===x||!l&&D.startsWith(x)&&D.charAt(x.length)==="/"),I={isActive:L,isPending:O,isTransitioning:S},T=L?e:void 0,B;typeof r=="function"?B=r(I):B=[r,L?"active":null,O?"pending":null,S?"transitioning":null].filter(Boolean).join(" ");let j=typeof c=="function"?c(I):c;return de.createElement(M_,{...h,"aria-current":T,className:B,ref:v,style:j,to:f,viewTransition:p},typeof m=="function"?m(I):m)});zM.displayName="NavLink";var HM=de.forwardRef(({discover:s="render",fetcherKey:e,navigate:i,reloadDocument:r,replace:l,state:c,method:f=Fc,action:p,onSubmit:m,relative:h,preventScrollReset:v,viewTransition:_,defaultShouldRevalidate:g,...y},b)=>{let{useTransitions:w}=de.useContext(mi),S=XM(),x=qM(p,{relative:h}),F=f.toLowerCase()==="get"?"get":"post",D=typeof p=="string"&&Wh.test(p),C=L=>{if(m&&m(L),L.defaultPrevented)return;L.preventDefault();let O=L.nativeEvent.submitter,I=(O==null?void 0:O.getAttribute("formmethod"))||f,T=()=>S(O||L.currentTarget,{fetcherKey:e,method:I,navigate:i,replace:l,state:c,relative:h,preventScrollReset:v,viewTransition:_,defaultShouldRevalidate:g});w&&i!==!1?de.startTransition(()=>T()):T()};return de.createElement("form",{ref:b,method:F,action:x,onSubmit:r?m:C,...y,"data-discover":!D&&s==="render"?"true":void 0})});HM.displayName="Form";function GM(s){return`${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function E_(s){let e=de.useContext(Fs);return Qt(e,GM(s)),e}function VM(s,{target:e,replace:i,mask:r,state:l,preventScrollReset:c,relative:f,viewTransition:p,defaultShouldRevalidate:m,useTransitions:h}={}){let v=Yh(),_=Ea(),g=Jo(s,{relative:f});return de.useCallback(y=>{if(xM(y,e)){y.preventDefault();let b=i!==void 0?i:Yo(_)===Yo(g),w=()=>v(s,{replace:b,mask:r,state:l,preventScrollReset:c,relative:f,viewTransition:p,defaultShouldRevalidate:m});h?de.startTransition(()=>w()):w()}},[_,v,g,i,r,l,e,s,c,f,p,m,h])}var kM=0,WM=()=>`__${String(++kM)}__`;function XM(){let{router:s}=E_("useSubmit"),{basename:e}=de.useContext(mi),i=cM(),r=s.fetch,l=s.navigate;return de.useCallback(async(c,f={})=>{let{action:p,method:m,encType:h,formData:v,body:_}=MM(c,e);if(f.navigate===!1){let g=f.fetcherKey||WM();await r(g,i,f.action||p,{defaultShouldRevalidate:f.defaultShouldRevalidate,preventScrollReset:f.preventScrollReset,formData:v,body:_,formMethod:f.method||m,formEncType:f.encType||h,flushSync:f.flushSync})}else await l(f.action||p,{defaultShouldRevalidate:f.defaultShouldRevalidate,preventScrollReset:f.preventScrollReset,formData:v,body:_,formMethod:f.method||m,formEncType:f.encType||h,replace:f.replace,state:f.state,fromRouteId:i,flushSync:f.flushSync,viewTransition:f.viewTransition})},[r,l,e,i])}function qM(s,{relative:e}={}){let{basename:i}=de.useContext(mi),r=de.useContext(Ma);Qt(r,"useFormAction must be used inside a RouteContext");let[l]=r.matches.slice(-1),c={...Jo(s||".",{relative:e})},f=Ea();if(s==null){c.search=f.search;let p=new URLSearchParams(c.search),m=p.getAll("index");if(m.some(v=>v==="")){p.delete("index"),m.filter(_=>_).forEach(_=>p.append("index",_));let v=p.toString();c.search=v?`?${v}`:""}}return(!s||s===".")&&l.route.index&&(c.search=c.search?c.search.replace(/^\?/,"?index&"):"?index"),i!=="/"&&(c.pathname=c.pathname==="/"?i:Ai([i,c.pathname])),Yo(c)}function YM(s,{relative:e}={}){let i=de.useContext(p_);Qt(i!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=E_("useViewTransitionState"),l=Jo(s,{relative:e});if(!i.isTransitioning)return!1;let c=xa(i.currentLocation.pathname,r)||i.currentLocation.pathname,f=xa(i.nextLocation.pathname,r)||i.nextLocation.pathname;return Xc(l.pathname,f)!=null||Xc(l.pathname,c)!=null}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $h="185",jM=0,iv=1,ZM=2,zc=1,KM=2,Xo=3,nr=0,Xn=1,pa=2,ga=0,ws=1,av=2,rv=3,sv=4,QM=5,Ar=100,JM=101,$M=102,eE=103,tE=104,nE=200,iE=201,aE=202,rE=203,$d=204,eh=205,sE=206,oE=207,lE=208,cE=209,uE=210,fE=211,dE=212,hE=213,pE=214,th=0,nh=1,ih=2,Ls=3,ah=4,rh=5,sh=6,oh=7,b_=0,mE=1,gE=2,zi=0,T_=1,A_=2,R_=3,C_=4,w_=5,D_=6,U_=7,L_=300,Dr=301,Ns=302,_d=303,xd=304,iu=306,lh=1e3,ma=1001,ch=1002,Rn=1003,vE=1004,hc=1005,Nn=1006,Sd=1007,Cr=1008,pi=1009,N_=1010,P_=1011,jo=1012,ep=1013,ki=1014,Fi=1015,Sa=1016,tp=1017,np=1018,Zo=1020,O_=35902,I_=35899,F_=1021,B_=1022,Ti=1023,ya=1026,wr=1027,z_=1028,ip=1029,Ur=1030,ap=1031,rp=1033,Hc=33776,Gc=33777,Vc=33778,kc=33779,uh=35840,fh=35841,dh=35842,hh=35843,ph=36196,mh=37492,gh=37496,vh=37488,_h=37489,Yc=37490,xh=37491,Sh=37808,yh=37809,Mh=37810,Eh=37811,bh=37812,Th=37813,Ah=37814,Rh=37815,Ch=37816,wh=37817,Dh=37818,Uh=37819,Lh=37820,Nh=37821,Ph=36492,Oh=36494,Ih=36495,Fh=36283,Bh=36284,jc=36285,zh=36286,_E=3200,ov=0,xE=1,er="",hi="srgb",Zc="srgb-linear",Kc="linear",It="srgb",ms=7680,lv=519,SE=512,yE=513,ME=514,sp=515,EE=516,bE=517,op=518,TE=519,cv=35044,uv="300 es",Bi=2e3,Qc=2001;function AE(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Jc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function RE(){const s=Jc("canvas");return s.style.display="block",s}const fv={};function dv(...s){const e="THREE."+s.shift();console.log(e,...s)}function H_(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=s[1];i&&i.isStackTrace?s[0]+=" "+i.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function nt(...s){s=H_(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...s)}}function Et(...s){s=H_(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...s)}}function Ds(...s){const e=s.join(" ");e in fv||(fv[e]=!0,nt(...s))}function CE(s,e,i){return new Promise(function(r,l){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}const wE={[th]:nh,[ih]:sh,[ah]:oh,[Ls]:rh,[nh]:th,[sh]:ih,[oh]:ah,[rh]:Ls};class Nr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,e);e.target=null}}}const Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=Math.PI/180,Hh=180/Math.PI;function $o(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Un[s&255]+Un[s>>8&255]+Un[s>>16&255]+Un[s>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[i&63|128]+Un[i>>8&255]+"-"+Un[i>>16&255]+Un[i>>24&255]+Un[r&255]+Un[r>>8&255]+Un[r>>16&255]+Un[r>>24&255]).toLowerCase()}function St(s,e,i){return Math.max(e,Math.min(i,s))}function DE(s,e){return(s%e+e)%e}function Md(s,e,i){return(1-i)*s+i*e}function Bo(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Wn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const fp=class fp{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=St(this.x,e.x,i.x),this.y=St(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=St(this.x,e,i),this.y=St(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(St(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,f=this.y-e.y;return this.x=c*r-f*l+e.x,this.y=c*l+f*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fp.prototype.isVector2=!0;let Tt=fp;class Bs{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,f,p){let m=r[l+0],h=r[l+1],v=r[l+2],_=r[l+3],g=c[f+0],y=c[f+1],b=c[f+2],w=c[f+3];if(_!==w||m!==g||h!==y||v!==b){let S=m*g+h*y+v*b+_*w;S<0&&(g=-g,y=-y,b=-b,w=-w,S=-S);let x=1-p;if(S<.9995){const F=Math.acos(S),D=Math.sin(F);x=Math.sin(x*F)/D,p=Math.sin(p*F)/D,m=m*x+g*p,h=h*x+y*p,v=v*x+b*p,_=_*x+w*p}else{m=m*x+g*p,h=h*x+y*p,v=v*x+b*p,_=_*x+w*p;const F=1/Math.sqrt(m*m+h*h+v*v+_*_);m*=F,h*=F,v*=F,_*=F}}e[i]=m,e[i+1]=h,e[i+2]=v,e[i+3]=_}static multiplyQuaternionsFlat(e,i,r,l,c,f){const p=r[l],m=r[l+1],h=r[l+2],v=r[l+3],_=c[f],g=c[f+1],y=c[f+2],b=c[f+3];return e[i]=p*b+v*_+m*y-h*g,e[i+1]=m*b+v*g+h*_-p*y,e[i+2]=h*b+v*y+p*g-m*_,e[i+3]=v*b-p*_-m*g-h*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,f=e._order,p=Math.cos,m=Math.sin,h=p(r/2),v=p(l/2),_=p(c/2),g=m(r/2),y=m(l/2),b=m(c/2);switch(f){case"XYZ":this._x=g*v*_+h*y*b,this._y=h*y*_-g*v*b,this._z=h*v*b+g*y*_,this._w=h*v*_-g*y*b;break;case"YXZ":this._x=g*v*_+h*y*b,this._y=h*y*_-g*v*b,this._z=h*v*b-g*y*_,this._w=h*v*_+g*y*b;break;case"ZXY":this._x=g*v*_-h*y*b,this._y=h*y*_+g*v*b,this._z=h*v*b+g*y*_,this._w=h*v*_-g*y*b;break;case"ZYX":this._x=g*v*_-h*y*b,this._y=h*y*_+g*v*b,this._z=h*v*b-g*y*_,this._w=h*v*_+g*y*b;break;case"YZX":this._x=g*v*_+h*y*b,this._y=h*y*_+g*v*b,this._z=h*v*b-g*y*_,this._w=h*v*_-g*y*b;break;case"XZY":this._x=g*v*_-h*y*b,this._y=h*y*_-g*v*b,this._z=h*v*b+g*y*_,this._w=h*v*_+g*y*b;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],f=i[1],p=i[5],m=i[9],h=i[2],v=i[6],_=i[10],g=r+p+_;if(g>0){const y=.5/Math.sqrt(g+1);this._w=.25/y,this._x=(v-m)*y,this._y=(c-h)*y,this._z=(f-l)*y}else if(r>p&&r>_){const y=2*Math.sqrt(1+r-p-_);this._w=(v-m)/y,this._x=.25*y,this._y=(l+f)/y,this._z=(c+h)/y}else if(p>_){const y=2*Math.sqrt(1+p-r-_);this._w=(c-h)/y,this._x=(l+f)/y,this._y=.25*y,this._z=(m+v)/y}else{const y=2*Math.sqrt(1+_-r-p);this._w=(f-l)/y,this._x=(c+h)/y,this._y=(m+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,f=e._w,p=i._x,m=i._y,h=i._z,v=i._w;return this._x=r*v+f*p+l*h-c*m,this._y=l*v+f*m+c*p-r*h,this._z=c*v+f*h+r*m-l*p,this._w=f*v-r*p-l*m-c*h,this._onChangeCallback(),this}slerp(e,i){let r=e._x,l=e._y,c=e._z,f=e._w,p=this.dot(e);p<0&&(r=-r,l=-l,c=-c,f=-f,p=-p);let m=1-i;if(p<.9995){const h=Math.acos(p),v=Math.sin(h);m=Math.sin(m*h)/v,i=Math.sin(i*h)/v,this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+f*i,this._onChangeCallback()}else this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+f*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const dp=class dp{constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(hv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(hv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,f=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*f,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,f=e.y,p=e.z,m=e.w,h=2*(f*l-p*r),v=2*(p*i-c*l),_=2*(c*r-f*i);return this.x=i+m*h+f*_-p*v,this.y=r+m*v+p*h-c*_,this.z=l+m*_+c*v-f*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=St(this.x,e.x,i.x),this.y=St(this.y,e.y,i.y),this.z=St(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=St(this.x,e,i),this.y=St(this.y,e,i),this.z=St(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,f=i.x,p=i.y,m=i.z;return this.x=l*m-c*p,this.y=c*f-r*m,this.z=r*p-l*f,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ed.copy(this).projectOnVector(e),this.sub(Ed)}reflect(e){return this.sub(Ed.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(St(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dp.prototype.isVector3=!0;let oe=dp;const Ed=new oe,hv=new Bs,hp=class hp{constructor(e,i,r,l,c,f,p,m,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,f,p,m,h)}set(e,i,r,l,c,f,p,m,h){const v=this.elements;return v[0]=e,v[1]=l,v[2]=p,v[3]=i,v[4]=c,v[5]=m,v[6]=r,v[7]=f,v[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,f=r[0],p=r[3],m=r[6],h=r[1],v=r[4],_=r[7],g=r[2],y=r[5],b=r[8],w=l[0],S=l[3],x=l[6],F=l[1],D=l[4],C=l[7],L=l[2],O=l[5],I=l[8];return c[0]=f*w+p*F+m*L,c[3]=f*S+p*D+m*O,c[6]=f*x+p*C+m*I,c[1]=h*w+v*F+_*L,c[4]=h*S+v*D+_*O,c[7]=h*x+v*C+_*I,c[2]=g*w+y*F+b*L,c[5]=g*S+y*D+b*O,c[8]=g*x+y*C+b*I,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],f=e[4],p=e[5],m=e[6],h=e[7],v=e[8];return i*f*v-i*p*h-r*c*v+r*p*m+l*c*h-l*f*m}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],f=e[4],p=e[5],m=e[6],h=e[7],v=e[8],_=v*f-p*h,g=p*m-v*c,y=h*c-f*m,b=i*_+r*g+l*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=_*w,e[1]=(l*h-v*r)*w,e[2]=(p*r-l*f)*w,e[3]=g*w,e[4]=(v*i-l*m)*w,e[5]=(l*c-p*i)*w,e[6]=y*w,e[7]=(r*m-h*i)*w,e[8]=(f*i-r*c)*w,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,f,p){const m=Math.cos(c),h=Math.sin(c);return this.set(r*m,r*h,-r*(m*f+h*p)+f+e,-l*h,l*m,-l*(-h*f+m*p)+p+i,0,0,1),this}scale(e,i){return Ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bd.makeScale(e,i)),this}rotate(e){return Ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bd.makeRotation(-e)),this}translate(e,i){return Ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hp.prototype.isMatrix3=!0;let st=hp;const bd=new st,pv=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mv=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function UE(){const s={enabled:!0,workingColorSpace:Zc,spaces:{},convert:function(l,c,f){return this.enabled===!1||c===f||!c||!f||(this.spaces[c].transfer===It&&(l.r=va(l.r),l.g=va(l.g),l.b=va(l.b)),this.spaces[c].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===It&&(l.r=Us(l.r),l.g=Us(l.g),l.b=Us(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===er?Kc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,f){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return Ds("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return Ds("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Zc]:{primaries:e,whitePoint:r,transfer:Kc,toXYZ:pv,fromXYZ:mv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:e,whitePoint:r,transfer:It,toXYZ:pv,fromXYZ:mv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),s}const xt=UE();function va(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Us(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let gs;class LE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{gs===void 0&&(gs=Jc("canvas")),gs.width=e.width,gs.height=e.height;const l=gs.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=gs}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Jc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=va(c[f]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(va(i[r]/255)*255):i[r]=va(i[r]);return{data:i,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let NE=0;class lp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:NE++}),this.uuid=$o(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,p=l.length;f<p;f++)l[f].isDataTexture?c.push(Td(l[f].image)):c.push(Td(l[f]))}else c=Td(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function Td(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?LE.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}let PE=0;const Ad=new oe;class Bn extends Nr{constructor(e=Bn.DEFAULT_IMAGE,i=Bn.DEFAULT_MAPPING,r=ma,l=ma,c=Nn,f=Cr,p=Ti,m=pi,h=Bn.DEFAULT_ANISOTROPY,v=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:PE++}),this.uuid=$o(),this.name="",this.source=new lp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=h,this.format=p,this.internalFormat=null,this.type=m,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ad).x}get height(){return this.source.getSize(Ad).y}get depth(){return this.source.getSize(Ad).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){nt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){nt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==L_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lh:e.x=e.x-Math.floor(e.x);break;case ma:e.x=e.x<0?0:1;break;case ch:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lh:e.y=e.y-Math.floor(e.y);break;case ma:e.y=e.y<0?0:1;break;case ch:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=L_;Bn.DEFAULT_ANISOTROPY=1;const pp=class pp{constructor(e=0,i=0,r=0,l=1){this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*r+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*r+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*r+f[11]*l+f[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const m=e.elements,h=m[0],v=m[4],_=m[8],g=m[1],y=m[5],b=m[9],w=m[2],S=m[6],x=m[10];if(Math.abs(v-g)<.01&&Math.abs(_-w)<.01&&Math.abs(b-S)<.01){if(Math.abs(v+g)<.1&&Math.abs(_+w)<.1&&Math.abs(b+S)<.1&&Math.abs(h+y+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const D=(h+1)/2,C=(y+1)/2,L=(x+1)/2,O=(v+g)/4,I=(_+w)/4,T=(b+S)/4;return D>C&&D>L?D<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(D),l=O/r,c=I/r):C>L?C<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(C),r=O/l,c=T/l):L<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(L),r=I/c,l=T/c),this.set(r,l,c,i),this}let F=Math.sqrt((S-b)*(S-b)+(_-w)*(_-w)+(g-v)*(g-v));return Math.abs(F)<.001&&(F=1),this.x=(S-b)/F,this.y=(_-w)/F,this.z=(g-v)/F,this.w=Math.acos((h+y+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=St(this.x,e.x,i.x),this.y=St(this.y,e.y,i.y),this.z=St(this.z,e.z,i.z),this.w=St(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=St(this.x,e,i),this.y=St(this.y,e,i),this.z=St(this.z,e,i),this.w=St(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pp.prototype.isVector4=!0;let tn=pp;class OE extends Nr{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new tn(0,0,e,i),this.scissorTest=!1,this.viewport=new tn(0,0,e,i),this.textures=[];const l={width:e,height:i,depth:r.depth},c=new Bn(l),f=r.count;for(let p=0;p<f;p++)this.textures[p]=c.clone(),this.textures[p].isRenderTargetTexture=!0,this.textures[p].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new lp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends OE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class G_ extends Bn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=ma,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class IE extends Bn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=ma,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const $c=class $c{constructor(e,i,r,l,c,f,p,m,h,v,_,g,y,b,w,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,f,p,m,h,v,_,g,y,b,w,S)}set(e,i,r,l,c,f,p,m,h,v,_,g,y,b,w,S){const x=this.elements;return x[0]=e,x[4]=i,x[8]=r,x[12]=l,x[1]=c,x[5]=f,x[9]=p,x[13]=m,x[2]=h,x[6]=v,x[10]=_,x[14]=g,x[3]=y,x[7]=b,x[11]=w,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $c().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,r=e.elements,l=1/vs.setFromMatrixColumn(e,0).length(),c=1/vs.setFromMatrixColumn(e,1).length(),f=1/vs.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*f,i[9]=r[9]*f,i[10]=r[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,f=Math.cos(r),p=Math.sin(r),m=Math.cos(l),h=Math.sin(l),v=Math.cos(c),_=Math.sin(c);if(e.order==="XYZ"){const g=f*v,y=f*_,b=p*v,w=p*_;i[0]=m*v,i[4]=-m*_,i[8]=h,i[1]=y+b*h,i[5]=g-w*h,i[9]=-p*m,i[2]=w-g*h,i[6]=b+y*h,i[10]=f*m}else if(e.order==="YXZ"){const g=m*v,y=m*_,b=h*v,w=h*_;i[0]=g+w*p,i[4]=b*p-y,i[8]=f*h,i[1]=f*_,i[5]=f*v,i[9]=-p,i[2]=y*p-b,i[6]=w+g*p,i[10]=f*m}else if(e.order==="ZXY"){const g=m*v,y=m*_,b=h*v,w=h*_;i[0]=g-w*p,i[4]=-f*_,i[8]=b+y*p,i[1]=y+b*p,i[5]=f*v,i[9]=w-g*p,i[2]=-f*h,i[6]=p,i[10]=f*m}else if(e.order==="ZYX"){const g=f*v,y=f*_,b=p*v,w=p*_;i[0]=m*v,i[4]=b*h-y,i[8]=g*h+w,i[1]=m*_,i[5]=w*h+g,i[9]=y*h-b,i[2]=-h,i[6]=p*m,i[10]=f*m}else if(e.order==="YZX"){const g=f*m,y=f*h,b=p*m,w=p*h;i[0]=m*v,i[4]=w-g*_,i[8]=b*_+y,i[1]=_,i[5]=f*v,i[9]=-p*v,i[2]=-h*v,i[6]=y*_+b,i[10]=g-w*_}else if(e.order==="XZY"){const g=f*m,y=f*h,b=p*m,w=p*h;i[0]=m*v,i[4]=-_,i[8]=h*v,i[1]=g*_+w,i[5]=f*v,i[9]=y*_-b,i[2]=b*_-y,i[6]=p*v,i[10]=w*_+g}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(FE,e,BE)}lookAt(e,i,r){const l=this.elements;return ei.subVectors(e,i),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),ja.crossVectors(r,ei),ja.lengthSq()===0&&(Math.abs(r.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),ja.crossVectors(r,ei)),ja.normalize(),pc.crossVectors(ei,ja),l[0]=ja.x,l[4]=pc.x,l[8]=ei.x,l[1]=ja.y,l[5]=pc.y,l[9]=ei.y,l[2]=ja.z,l[6]=pc.z,l[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,f=r[0],p=r[4],m=r[8],h=r[12],v=r[1],_=r[5],g=r[9],y=r[13],b=r[2],w=r[6],S=r[10],x=r[14],F=r[3],D=r[7],C=r[11],L=r[15],O=l[0],I=l[4],T=l[8],B=l[12],j=l[1],V=l[5],Y=l[9],ue=l[13],ge=l[2],Z=l[6],z=l[10],G=l[14],ne=l[3],fe=l[7],N=l[11],J=l[15];return c[0]=f*O+p*j+m*ge+h*ne,c[4]=f*I+p*V+m*Z+h*fe,c[8]=f*T+p*Y+m*z+h*N,c[12]=f*B+p*ue+m*G+h*J,c[1]=v*O+_*j+g*ge+y*ne,c[5]=v*I+_*V+g*Z+y*fe,c[9]=v*T+_*Y+g*z+y*N,c[13]=v*B+_*ue+g*G+y*J,c[2]=b*O+w*j+S*ge+x*ne,c[6]=b*I+w*V+S*Z+x*fe,c[10]=b*T+w*Y+S*z+x*N,c[14]=b*B+w*ue+S*G+x*J,c[3]=F*O+D*j+C*ge+L*ne,c[7]=F*I+D*V+C*Z+L*fe,c[11]=F*T+D*Y+C*z+L*N,c[15]=F*B+D*ue+C*G+L*J,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],f=e[1],p=e[5],m=e[9],h=e[13],v=e[2],_=e[6],g=e[10],y=e[14],b=e[3],w=e[7],S=e[11],x=e[15],F=m*y-h*g,D=p*y-h*_,C=p*g-m*_,L=f*y-h*v,O=f*g-m*v,I=f*_-p*v;return i*(w*F-S*D+x*C)-r*(b*F-S*L+x*O)+l*(b*D-w*L+x*I)-c*(b*C-w*O+S*I)}determinantAffine(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[1],f=e[5],p=e[9],m=e[2],h=e[6],v=e[10];return i*(f*v-p*h)-r*(c*v-p*m)+l*(c*h-f*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],f=e[4],p=e[5],m=e[6],h=e[7],v=e[8],_=e[9],g=e[10],y=e[11],b=e[12],w=e[13],S=e[14],x=e[15],F=i*p-r*f,D=i*m-l*f,C=i*h-c*f,L=r*m-l*p,O=r*h-c*p,I=l*h-c*m,T=v*w-_*b,B=v*S-g*b,j=v*x-y*b,V=_*S-g*w,Y=_*x-y*w,ue=g*x-y*S,ge=F*ue-D*Y+C*V+L*j-O*B+I*T;if(ge===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Z=1/ge;return e[0]=(p*ue-m*Y+h*V)*Z,e[1]=(l*Y-r*ue-c*V)*Z,e[2]=(w*I-S*O+x*L)*Z,e[3]=(g*O-_*I-y*L)*Z,e[4]=(m*j-f*ue-h*B)*Z,e[5]=(i*ue-l*j+c*B)*Z,e[6]=(S*C-b*I-x*D)*Z,e[7]=(v*I-g*C+y*D)*Z,e[8]=(f*Y-p*j+h*T)*Z,e[9]=(r*j-i*Y-c*T)*Z,e[10]=(b*O-w*C+x*F)*Z,e[11]=(_*C-v*O-y*F)*Z,e[12]=(p*B-f*V-m*T)*Z,e[13]=(i*V-r*B+l*T)*Z,e[14]=(w*D-b*L-S*F)*Z,e[15]=(v*L-_*D+g*F)*Z,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,f=e.x,p=e.y,m=e.z,h=c*f,v=c*p;return this.set(h*f+r,h*p-l*m,h*m+l*p,0,h*p+l*m,v*p+r,v*m-l*f,0,h*m-l*p,v*m+l*f,c*m*m+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,f){return this.set(1,r,c,0,e,1,f,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,f=i._y,p=i._z,m=i._w,h=c+c,v=f+f,_=p+p,g=c*h,y=c*v,b=c*_,w=f*v,S=f*_,x=p*_,F=m*h,D=m*v,C=m*_,L=r.x,O=r.y,I=r.z;return l[0]=(1-(w+x))*L,l[1]=(y+C)*L,l[2]=(b-D)*L,l[3]=0,l[4]=(y-C)*O,l[5]=(1-(g+x))*O,l[6]=(S+F)*O,l[7]=0,l[8]=(b+D)*I,l[9]=(S-F)*I,l[10]=(1-(g+w))*I,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const c=this.determinantAffine();if(c===0)return r.set(1,1,1),i.identity(),this;let f=vs.set(l[0],l[1],l[2]).length();const p=vs.set(l[4],l[5],l[6]).length(),m=vs.set(l[8],l[9],l[10]).length();c<0&&(f=-f),Si.copy(this);const h=1/f,v=1/p,_=1/m;return Si.elements[0]*=h,Si.elements[1]*=h,Si.elements[2]*=h,Si.elements[4]*=v,Si.elements[5]*=v,Si.elements[6]*=v,Si.elements[8]*=_,Si.elements[9]*=_,Si.elements[10]*=_,i.setFromRotationMatrix(Si),r.x=f,r.y=p,r.z=m,this}makePerspective(e,i,r,l,c,f,p=Bi,m=!1){const h=this.elements,v=2*c/(i-e),_=2*c/(r-l),g=(i+e)/(i-e),y=(r+l)/(r-l);let b,w;if(m)b=c/(f-c),w=f*c/(f-c);else if(p===Bi)b=-(f+c)/(f-c),w=-2*f*c/(f-c);else if(p===Qc)b=-f/(f-c),w=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return h[0]=v,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=_,h[9]=y,h[13]=0,h[2]=0,h[6]=0,h[10]=b,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,i,r,l,c,f,p=Bi,m=!1){const h=this.elements,v=2/(i-e),_=2/(r-l),g=-(i+e)/(i-e),y=-(r+l)/(r-l);let b,w;if(m)b=1/(f-c),w=f/(f-c);else if(p===Bi)b=-2/(f-c),w=-(f+c)/(f-c);else if(p===Qc)b=-1/(f-c),w=-c/(f-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return h[0]=v,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=_,h[9]=0,h[13]=y,h[2]=0,h[6]=0,h[10]=b,h[14]=w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}};$c.prototype.isMatrix4=!0;let hn=$c;const vs=new oe,Si=new hn,FE=new oe(0,0,0),BE=new oe(1,1,1),ja=new oe,pc=new oe,ei=new oe,gv=new hn,vv=new Bs;class Lr{constructor(e=0,i=0,r=0,l=Lr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],f=l[4],p=l[8],m=l[1],h=l[5],v=l[9],_=l[2],g=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(St(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-St(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(p,y),this._z=Math.atan2(m,h)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(St(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,y),this._z=Math.atan2(-f,h)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-St(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,y),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-f,h));break;case"YZX":this._z=Math.asin(St(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,h),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(p,y));break;case"XZY":this._z=Math.asin(-St(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(p,c)):(this._x=Math.atan2(-v,y),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return gv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return vv.setFromEuler(this),this.setFromQuaternion(vv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Lr.DEFAULT_ORDER="XYZ";class V_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zE=0;const _v=new oe,_s=new Bs,ca=new hn,mc=new oe,zo=new oe,HE=new oe,GE=new Bs,xv=new oe(1,0,0),Sv=new oe(0,1,0),yv=new oe(0,0,1),Mv={type:"added"},VE={type:"removed"},xs={type:"childadded",child:null},Rd={type:"childremoved",child:null};class ni extends Nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zE++}),this.uuid=$o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ni.DEFAULT_UP.clone();const e=new oe,i=new Lr,r=new Bs,l=new oe(1,1,1);function c(){r.setFromEuler(i,!1)}function f(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new hn},normalMatrix:{value:new st}}),this.matrix=new hn,this.matrixWorld=new hn,this.matrixAutoUpdate=ni.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new V_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return _s.setFromAxisAngle(e,i),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,i){return _s.setFromAxisAngle(e,i),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(xv,e)}rotateY(e){return this.rotateOnAxis(Sv,e)}rotateZ(e){return this.rotateOnAxis(yv,e)}translateOnAxis(e,i){return _v.copy(e).applyQuaternion(this.quaternion),this.position.add(_v.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(xv,e)}translateY(e){return this.translateOnAxis(Sv,e)}translateZ(e){return this.translateOnAxis(yv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ca.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?mc.copy(e):mc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ca.lookAt(zo,mc,this.up):ca.lookAt(mc,zo,this.up),this.quaternion.setFromRotationMatrix(ca),l&&(ca.extractRotation(l.matrixWorld),_s.setFromRotationMatrix(ca),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mv),xs.child=e,this.dispatchEvent(xs),xs.child=null):Et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(VE),Rd.child=e,this.dispatchEvent(Rd),Rd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ca.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ca.multiply(e.parent.matrixWorld)),e.applyMatrix4(ca),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mv),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const f=this.children[r].getObjectByProperty(e,i);if(f!==void 0)return f}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,e,HE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,GE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,r=e.y,l=e.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*r-c[8]*l,c[13]+=r-c[1]*i-c[5]*r-c[9]*l,c[14]+=l-c[2]*i-c[6]*r-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i,r=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const c=this.children;for(let f=0,p=c.length;f<p;f++)c[f].updateWorldMatrix(!1,!0,r)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),this.static!==!1&&(l.static=this.static),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(p=>({...p})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(p,m){return p[m.uuid]===void 0&&(p[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const m=p.shapes;if(Array.isArray(m))for(let h=0,v=m.length;h<v;h++){const _=m[h];c(e.shapes,_)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let m=0,h=this.material.length;m<h;m++)p.push(c(e.materials,this.material[m]));l.material=p}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let p=0;p<this.children.length;p++)l.children.push(this.children[p].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let p=0;p<this.animations.length;p++){const m=this.animations[p];l.animations.push(c(e.animations,m))}}if(i){const p=f(e.geometries),m=f(e.materials),h=f(e.textures),v=f(e.images),_=f(e.shapes),g=f(e.skeletons),y=f(e.animations),b=f(e.nodes);p.length>0&&(r.geometries=p),m.length>0&&(r.materials=m),h.length>0&&(r.textures=h),v.length>0&&(r.images=v),_.length>0&&(r.shapes=_),g.length>0&&(r.skeletons=g),y.length>0&&(r.animations=y),b.length>0&&(r.nodes=b)}return r.object=l,r;function f(p){const m=[];for(const h in p){const v=p[h];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}ni.DEFAULT_UP=new oe(0,1,0);ni.DEFAULT_MATRIX_AUTO_UPDATE=!0;ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class gc extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kE={type:"move"};class Cd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,f=null;const p=this._targetRay,m=this._grip,h=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(h&&e.hand){f=!0;for(const w of e.hand.values()){const S=i.getJointPose(w,r),x=this._getHandJoint(h,w);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const v=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],g=v.position.distanceTo(_.position),y=.02,b=.005;h.inputState.pinching&&g>y+b?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=y-b&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));p!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(kE)))}return p!==null&&(p.visible=l!==null),m!==null&&(m.visible=c!==null),h!==null&&(h.visible=f!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new gc;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const k_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Za={h:0,s:0,l:0},vc={h:0,s:0,l:0};function wd(s,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(e-s)*6*i:i<1/2?e:i<2/3?s+(e-s)*6*(2/3-i):s}class Nt{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=xt.workingColorSpace){return this.r=e,this.g=i,this.b=r,xt.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=xt.workingColorSpace){if(e=DE(e,1),i=St(i,0,1),r=St(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,f=2*r-c;this.r=wd(f,c,e+1/3),this.g=wd(f,c,e),this.b=wd(f,c,e-1/3)}return xt.colorSpaceToWorking(this,l),this}setStyle(e,i=hi){function r(c){c!==void 0&&parseFloat(c)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const f=l[1],p=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:nt("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=hi){const r=k_[e.toLowerCase()];return r!==void 0?this.setHex(r,i):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return xt.workingToColorSpace(Ln.copy(this),e),Math.round(St(Ln.r*255,0,255))*65536+Math.round(St(Ln.g*255,0,255))*256+Math.round(St(Ln.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=xt.workingColorSpace){xt.workingToColorSpace(Ln.copy(this),i);const r=Ln.r,l=Ln.g,c=Ln.b,f=Math.max(r,l,c),p=Math.min(r,l,c);let m,h;const v=(p+f)/2;if(p===f)m=0,h=0;else{const _=f-p;switch(h=v<=.5?_/(f+p):_/(2-f-p),f){case r:m=(l-c)/_+(l<c?6:0);break;case l:m=(c-r)/_+2;break;case c:m=(r-l)/_+4;break}m/=6}return e.h=m,e.s=h,e.l=v,e}getRGB(e,i=xt.workingColorSpace){return xt.workingToColorSpace(Ln.copy(this),i),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=hi){xt.workingToColorSpace(Ln.copy(this),e);const i=Ln.r,r=Ln.g,l=Ln.b;return e!==hi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(Za),this.setHSL(Za.h+e,Za.s+i,Za.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(Za),e.getHSL(vc);const r=Md(Za.h,vc.h,i),l=Md(Za.s,vc.s,i),c=Md(Za.l,vc.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new Nt;Nt.NAMES=k_;class WE extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Lr,this.environmentIntensity=1,this.environmentRotation=new Lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const yi=new oe,ua=new oe,Dd=new oe,fa=new oe,Ss=new oe,ys=new oe,Ev=new oe,Ud=new oe,Ld=new oe,Nd=new oe,Pd=new tn,Od=new tn,Id=new tn;class bi{constructor(e=new oe,i=new oe,r=new oe){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),yi.subVectors(e,i),l.cross(yi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){yi.subVectors(l,i),ua.subVectors(r,i),Dd.subVectors(e,i);const f=yi.dot(yi),p=yi.dot(ua),m=yi.dot(Dd),h=ua.dot(ua),v=ua.dot(Dd),_=f*h-p*p;if(_===0)return c.set(0,0,0),null;const g=1/_,y=(h*m-p*v)*g,b=(f*v-p*m)*g;return c.set(1-y-b,b,y)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,fa)===null?!1:fa.x>=0&&fa.y>=0&&fa.x+fa.y<=1}static getInterpolation(e,i,r,l,c,f,p,m){return this.getBarycoord(e,i,r,l,fa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,fa.x),m.addScaledVector(f,fa.y),m.addScaledVector(p,fa.z),m)}static getInterpolatedAttribute(e,i,r,l,c,f){return Pd.setScalar(0),Od.setScalar(0),Id.setScalar(0),Pd.fromBufferAttribute(e,i),Od.fromBufferAttribute(e,r),Id.fromBufferAttribute(e,l),f.setScalar(0),f.addScaledVector(Pd,c.x),f.addScaledVector(Od,c.y),f.addScaledVector(Id,c.z),f}static isFrontFacing(e,i,r,l){return yi.subVectors(r,i),ua.subVectors(e,i),yi.cross(ua).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),ua.subVectors(this.a,this.b),yi.cross(ua).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return bi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return bi.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let f,p;Ss.subVectors(l,r),ys.subVectors(c,r),Ud.subVectors(e,r);const m=Ss.dot(Ud),h=ys.dot(Ud);if(m<=0&&h<=0)return i.copy(r);Ld.subVectors(e,l);const v=Ss.dot(Ld),_=ys.dot(Ld);if(v>=0&&_<=v)return i.copy(l);const g=m*_-v*h;if(g<=0&&m>=0&&v<=0)return f=m/(m-v),i.copy(r).addScaledVector(Ss,f);Nd.subVectors(e,c);const y=Ss.dot(Nd),b=ys.dot(Nd);if(b>=0&&y<=b)return i.copy(c);const w=y*h-m*b;if(w<=0&&h>=0&&b<=0)return p=h/(h-b),i.copy(r).addScaledVector(ys,p);const S=v*b-y*_;if(S<=0&&_-v>=0&&y-b>=0)return Ev.subVectors(c,l),p=(_-v)/(_-v+(y-b)),i.copy(l).addScaledVector(Ev,p);const x=1/(S+w+g);return f=w*x,p=g*x,i.copy(r).addScaledVector(Ss,f).addScaledVector(ys,p)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class el{constructor(e=new oe(1/0,1/0,1/0),i=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Mi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Mi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Mi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let f=0,p=c.count;f<p;f++)e.isMesh===!0?e.getVertexPosition(f,Mi):Mi.fromBufferAttribute(c,f),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_c.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),_c.copy(r.boundingBox)),_c.applyMatrix4(e.matrixWorld),this.union(_c)}const l=e.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ho),xc.subVectors(this.max,Ho),Ms.subVectors(e.a,Ho),Es.subVectors(e.b,Ho),bs.subVectors(e.c,Ho),Ka.subVectors(Es,Ms),Qa.subVectors(bs,Es),yr.subVectors(Ms,bs);let i=[0,-Ka.z,Ka.y,0,-Qa.z,Qa.y,0,-yr.z,yr.y,Ka.z,0,-Ka.x,Qa.z,0,-Qa.x,yr.z,0,-yr.x,-Ka.y,Ka.x,0,-Qa.y,Qa.x,0,-yr.y,yr.x,0];return!Fd(i,Ms,Es,bs,xc)||(i=[1,0,0,0,1,0,0,0,1],!Fd(i,Ms,Es,bs,xc))?!1:(Sc.crossVectors(Ka,Qa),i=[Sc.x,Sc.y,Sc.z],Fd(i,Ms,Es,bs,xc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const da=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Mi=new oe,_c=new el,Ms=new oe,Es=new oe,bs=new oe,Ka=new oe,Qa=new oe,yr=new oe,Ho=new oe,xc=new oe,Sc=new oe,Mr=new oe;function Fd(s,e,i,r,l){for(let c=0,f=s.length-3;c<=f;c+=3){Mr.fromArray(s,c);const p=l.x*Math.abs(Mr.x)+l.y*Math.abs(Mr.y)+l.z*Math.abs(Mr.z),m=e.dot(Mr),h=i.dot(Mr),v=r.dot(Mr);if(Math.max(-Math.max(m,h,v),Math.min(m,h,v))>p)return!1}return!0}const dn=new oe,yc=new Tt;let XE=0;class Gi extends Nr{constructor(e,i,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:XE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=cv,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)yc.fromBufferAttribute(this,i),yc.applyMatrix3(e),this.setXY(i,yc.x,yc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix3(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix4(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.applyNormalMatrix(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.transformDirection(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=Bo(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Wn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Bo(i,this.array)),i}setX(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Bo(i,this.array)),i}setY(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Bo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Bo(i,this.array)),i}setW(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Wn(i,this.array),r=Wn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Wn(i,this.array),r=Wn(r,this.array),l=Wn(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=Wn(i,this.array),r=Wn(r,this.array),l=Wn(l,this.array),c=Wn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cv&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class W_ extends Gi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class X_ extends Gi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class _a extends Gi{constructor(e,i,r){super(new Float32Array(e),i,r)}}const qE=new el,Go=new oe,Bd=new oe;class cp{constructor(e=new oe,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):qE.setFromPoints(e).getCenter(r);let l=0;for(let c=0,f=e.length;c<f;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);const i=Go.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Go,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(Bd)),this.expandByPoint(Go.copy(e.center).sub(Bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let YE=0;const di=new hn,zd=new ni,Ts=new oe,ti=new el,Vo=new el,yn=new oe;class ba extends Nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YE++}),this.uuid=$o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(AE(e)?X_:W_)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new st().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,i,r){return di.makeTranslation(e,i,r),this.applyMatrix4(di),this}scale(e,i,r){return di.makeScale(e,i,r),this.applyMatrix4(di),this}lookAt(e){return zd.lookAt(e),zd.updateMatrix(),this.applyMatrix4(zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const f=e[l];r.push(f.x,f.y,f.z||0)}this.setAttribute("position",new _a(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new el);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];ti.setFromBufferAttribute(c),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cp);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){const r=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),i)for(let c=0,f=i.length;c<f;c++){const p=i[c];Vo.setFromBufferAttribute(p),this.morphTargetsRelative?(yn.addVectors(ti.min,Vo.min),ti.expandByPoint(yn),yn.addVectors(ti.max,Vo.max),ti.expandByPoint(yn)):(ti.expandByPoint(Vo.min),ti.expandByPoint(Vo.max))}ti.getCenter(r);let l=0;for(let c=0,f=e.count;c<f;c++)yn.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(yn));if(i)for(let c=0,f=i.length;c<f;c++){const p=i[c],m=this.morphTargetsRelative;for(let h=0,v=p.count;h<v;h++)yn.fromBufferAttribute(p,h),m&&(Ts.fromBufferAttribute(e,h),yn.add(Ts)),l=Math.max(l,r.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;let f=this.getAttribute("tangent");(f===void 0||f.count!==r.count)&&(f=new Gi(new Float32Array(4*r.count),4),this.setAttribute("tangent",f));const p=[],m=[];for(let T=0;T<r.count;T++)p[T]=new oe,m[T]=new oe;const h=new oe,v=new oe,_=new oe,g=new Tt,y=new Tt,b=new Tt,w=new oe,S=new oe;function x(T,B,j){h.fromBufferAttribute(r,T),v.fromBufferAttribute(r,B),_.fromBufferAttribute(r,j),g.fromBufferAttribute(c,T),y.fromBufferAttribute(c,B),b.fromBufferAttribute(c,j),v.sub(h),_.sub(h),y.sub(g),b.sub(g);const V=1/(y.x*b.y-b.x*y.y);isFinite(V)&&(w.copy(v).multiplyScalar(b.y).addScaledVector(_,-y.y).multiplyScalar(V),S.copy(_).multiplyScalar(y.x).addScaledVector(v,-b.x).multiplyScalar(V),p[T].add(w),p[B].add(w),p[j].add(w),m[T].add(S),m[B].add(S),m[j].add(S))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let T=0,B=F.length;T<B;++T){const j=F[T],V=j.start,Y=j.count;for(let ue=V,ge=V+Y;ue<ge;ue+=3)x(e.getX(ue+0),e.getX(ue+1),e.getX(ue+2))}const D=new oe,C=new oe,L=new oe,O=new oe;function I(T){L.fromBufferAttribute(l,T),O.copy(L);const B=p[T];D.copy(B),D.sub(L.multiplyScalar(L.dot(B))).normalize(),C.crossVectors(O,B);const V=C.dot(m[T])<0?-1:1;f.setXYZW(T,D.x,D.y,D.z,V)}for(let T=0,B=F.length;T<B;++T){const j=F[T],V=j.start,Y=j.count;for(let ue=V,ge=V+Y;ue<ge;ue+=3)I(e.getX(ue+0)),I(e.getX(ue+1)),I(e.getX(ue+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Gi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let g=0,y=r.count;g<y;g++)r.setXYZ(g,0,0,0);const l=new oe,c=new oe,f=new oe,p=new oe,m=new oe,h=new oe,v=new oe,_=new oe;if(e)for(let g=0,y=e.count;g<y;g+=3){const b=e.getX(g+0),w=e.getX(g+1),S=e.getX(g+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,w),f.fromBufferAttribute(i,S),v.subVectors(f,c),_.subVectors(l,c),v.cross(_),p.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),h.fromBufferAttribute(r,S),p.add(v),m.add(v),h.add(v),r.setXYZ(b,p.x,p.y,p.z),r.setXYZ(w,m.x,m.y,m.z),r.setXYZ(S,h.x,h.y,h.z)}else for(let g=0,y=i.count;g<y;g+=3)l.fromBufferAttribute(i,g+0),c.fromBufferAttribute(i,g+1),f.fromBufferAttribute(i,g+2),v.subVectors(f,c),_.subVectors(l,c),v.cross(_),r.setXYZ(g+0,v.x,v.y,v.z),r.setXYZ(g+1,v.x,v.y,v.z),r.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)yn.fromBufferAttribute(e,i),yn.normalize(),e.setXYZ(i,yn.x,yn.y,yn.z)}toNonIndexed(){function e(p,m){const h=p.array,v=p.itemSize,_=p.normalized,g=new h.constructor(m.length*v);let y=0,b=0;for(let w=0,S=m.length;w<S;w++){p.isInterleavedBufferAttribute?y=m[w]*p.data.stride+p.offset:y=m[w]*v;for(let x=0;x<v;x++)g[b++]=h[y++]}return new Gi(g,v,_)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ba,r=this.index.array,l=this.attributes;for(const p in l){const m=l[p],h=e(m,r);i.setAttribute(p,h)}const c=this.morphAttributes;for(const p in c){const m=[],h=c[p];for(let v=0,_=h.length;v<_;v++){const g=h[v],y=e(g,r);m.push(y)}i.morphAttributes[p]=m}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let p=0,m=f.length;p<m;p++){const h=f[p];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const h in m)m[h]!==void 0&&(e[h]=m[h]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const h=r[m];e.data.attributes[m]=h.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const h=this.morphAttributes[m],v=[];for(let _=0,g=h.length;_<g;_++){const y=h[_];v.push(y.toJSON(e.data))}v.length>0&&(l[m]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const p=this.boundingSphere;return p!==null&&(e.data.boundingSphere=p.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const h in l){const v=l[h];this.setAttribute(h,v.clone(i))}const c=e.morphAttributes;for(const h in c){const v=[],_=c[h];for(let g=0,y=_.length;g<y;g++)v.push(_[g].clone(i));this.morphAttributes[h]=v}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let h=0,v=f.length;h<v;h++){const _=f[h];this.addGroup(_.start,_.count,_.materialIndex)}const p=e.boundingBox;p!==null&&(this.boundingBox=p.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let jE=0;class au extends Nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jE++}),this.uuid=$o(),this.name="",this.type="Material",this.blending=ws,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$d,this.blendDst=eh,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){nt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){nt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector2&&r&&r.isVector2||l&&l.isEuler&&r&&r.isEuler||l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(r.blending=this.blending),this.side!==nr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==$d&&(r.blendSrc=this.blendSrc),this.blendDst!==eh&&(r.blendDst=this.blendDst),this.blendEquation!==Ar&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lv&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.allowOverride===!1&&(r.allowOverride=!1),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const f=[];for(const p in c){const m=c[p];delete m.metadata,f.push(m)}return f}if(i){const c=l(e.textures),f=l(e.images);c.length>0&&(r.textures=c),f.length>0&&(r.images=f)}return r}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Tt().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ha=new oe,Hd=new oe,Mc=new oe,Ja=new oe,Gd=new oe,Ec=new oe,Vd=new oe;class ZE{constructor(e=new oe,i=new oe(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ha)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ha.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ha.copy(this.origin).addScaledVector(this.direction,i),ha.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Hd.copy(e).add(i).multiplyScalar(.5),Mc.copy(i).sub(e).normalize(),Ja.copy(this.origin).sub(Hd);const c=e.distanceTo(i)*.5,f=-this.direction.dot(Mc),p=Ja.dot(this.direction),m=-Ja.dot(Mc),h=Ja.lengthSq(),v=Math.abs(1-f*f);let _,g,y,b;if(v>0)if(_=f*m-p,g=f*p-m,b=c*v,_>=0)if(g>=-b)if(g<=b){const w=1/v;_*=w,g*=w,y=_*(_+f*g+2*p)+g*(f*_+g+2*m)+h}else g=c,_=Math.max(0,-(f*g+p)),y=-_*_+g*(g+2*m)+h;else g=-c,_=Math.max(0,-(f*g+p)),y=-_*_+g*(g+2*m)+h;else g<=-b?(_=Math.max(0,-(-f*c+p)),g=_>0?-c:Math.min(Math.max(-c,-m),c),y=-_*_+g*(g+2*m)+h):g<=b?(_=0,g=Math.min(Math.max(-c,-m),c),y=g*(g+2*m)+h):(_=Math.max(0,-(f*c+p)),g=_>0?c:Math.min(Math.max(-c,-m),c),y=-_*_+g*(g+2*m)+h);else g=f>0?-c:c,_=Math.max(0,-(f*g+p)),y=-_*_+g*(g+2*m)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Hd).addScaledVector(Mc,g),y}intersectSphere(e,i){ha.subVectors(e.center,this.origin);const r=ha.dot(this.direction),l=ha.dot(ha)-r*r,c=e.radius*e.radius;if(l>c)return null;const f=Math.sqrt(c-l),p=r-f,m=r+f;return m<0?null:p<0?this.at(m,i):this.at(p,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,f,p,m;const h=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,g=this.origin;return h>=0?(r=(e.min.x-g.x)*h,l=(e.max.x-g.x)*h):(r=(e.max.x-g.x)*h,l=(e.min.x-g.x)*h),v>=0?(c=(e.min.y-g.y)*v,f=(e.max.y-g.y)*v):(c=(e.max.y-g.y)*v,f=(e.min.y-g.y)*v),r>f||c>l||((c>r||isNaN(r))&&(r=c),(f<l||isNaN(l))&&(l=f),_>=0?(p=(e.min.z-g.z)*_,m=(e.max.z-g.z)*_):(p=(e.max.z-g.z)*_,m=(e.min.z-g.z)*_),r>m||p>l)||((p>r||r!==r)&&(r=p),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,ha)!==null}intersectTriangle(e,i,r,l,c){Gd.subVectors(i,e),Ec.subVectors(r,e),Vd.crossVectors(Gd,Ec);let f=this.direction.dot(Vd),p;if(f>0){if(l)return null;p=1}else if(f<0)p=-1,f=-f;else return null;Ja.subVectors(this.origin,e);const m=p*this.direction.dot(Ec.crossVectors(Ja,Ec));if(m<0)return null;const h=p*this.direction.dot(Gd.cross(Ja));if(h<0||m+h>f)return null;const v=-p*Ja.dot(Vd);return v<0?null:this.at(v/f,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class q_ extends au{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lr,this.combine=b_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bv=new hn,Er=new ZE,bc=new cp,Tv=new oe,Tc=new oe,Ac=new oe,Rc=new oe,kd=new oe,Cc=new oe,Av=new oe,wc=new oe;class Wi extends ni{constructor(e=new ba,i=new q_){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const p=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,f=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const p=this.morphTargetInfluences;if(c&&p){Cc.set(0,0,0);for(let m=0,h=c.length;m<h;m++){const v=p[m],_=c[m];v!==0&&(kd.fromBufferAttribute(_,e),f?Cc.addScaledVector(kd,v):Cc.addScaledVector(kd.sub(i),v))}i.add(Cc)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),bc.copy(r.boundingSphere),bc.applyMatrix4(c),Er.copy(e.ray).recast(e.near),!(bc.containsPoint(Er.origin)===!1&&(Er.intersectSphere(bc,Tv)===null||Er.origin.distanceToSquared(Tv)>(e.far-e.near)**2))&&(bv.copy(c).invert(),Er.copy(e.ray).applyMatrix4(bv),!(r.boundingBox!==null&&Er.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Er)))}_computeIntersections(e,i,r){let l;const c=this.geometry,f=this.material,p=c.index,m=c.attributes.position,h=c.attributes.uv,v=c.attributes.uv1,_=c.attributes.normal,g=c.groups,y=c.drawRange;if(p!==null)if(Array.isArray(f))for(let b=0,w=g.length;b<w;b++){const S=g[b],x=f[S.materialIndex],F=Math.max(S.start,y.start),D=Math.min(p.count,Math.min(S.start+S.count,y.start+y.count));for(let C=F,L=D;C<L;C+=3){const O=p.getX(C),I=p.getX(C+1),T=p.getX(C+2);l=Dc(this,x,e,r,h,v,_,O,I,T),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,y.start),w=Math.min(p.count,y.start+y.count);for(let S=b,x=w;S<x;S+=3){const F=p.getX(S),D=p.getX(S+1),C=p.getX(S+2);l=Dc(this,f,e,r,h,v,_,F,D,C),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(f))for(let b=0,w=g.length;b<w;b++){const S=g[b],x=f[S.materialIndex],F=Math.max(S.start,y.start),D=Math.min(m.count,Math.min(S.start+S.count,y.start+y.count));for(let C=F,L=D;C<L;C+=3){const O=C,I=C+1,T=C+2;l=Dc(this,x,e,r,h,v,_,O,I,T),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,y.start),w=Math.min(m.count,y.start+y.count);for(let S=b,x=w;S<x;S+=3){const F=S,D=S+1,C=S+2;l=Dc(this,f,e,r,h,v,_,F,D,C),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function KE(s,e,i,r,l,c,f,p){let m;if(e.side===Xn?m=r.intersectTriangle(f,c,l,!0,p):m=r.intersectTriangle(l,c,f,e.side===nr,p),m===null)return null;wc.copy(p),wc.applyMatrix4(s.matrixWorld);const h=i.ray.origin.distanceTo(wc);return h<i.near||h>i.far?null:{distance:h,point:wc.clone(),object:s}}function Dc(s,e,i,r,l,c,f,p,m,h){s.getVertexPosition(p,Tc),s.getVertexPosition(m,Ac),s.getVertexPosition(h,Rc);const v=KE(s,e,i,r,Tc,Ac,Rc,Av);if(v){const _=new oe;bi.getBarycoord(Av,Tc,Ac,Rc,_),l&&(v.uv=bi.getInterpolatedAttribute(l,p,m,h,_,new Tt)),c&&(v.uv1=bi.getInterpolatedAttribute(c,p,m,h,_,new Tt)),f&&(v.normal=bi.getInterpolatedAttribute(f,p,m,h,_,new oe),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const g={a:p,b:m,c:h,normal:new oe,materialIndex:0};bi.getNormal(Tc,Ac,Rc,g.normal),v.face=g,v.barycoord=_}return v}class QE extends Bn{constructor(e=null,i=1,r=1,l,c,f,p,m,h=Rn,v=Rn,_,g){super(null,f,p,m,h,v,l,c,_,g),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wd=new oe,JE=new oe,$E=new st;class Tr{constructor(e=new oe(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Wd.subVectors(r,i).cross(JE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,r=!0){const l=e.delta(Wd),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return r===!0&&(f<0||f>1)?null:i.copy(e.start).addScaledVector(l,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||$E.getNormalMatrix(e),l=this.coplanarPoint(Wd).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const br=new cp,eb=new Tt(.5,.5),Uc=new oe;class Y_{constructor(e=new Tr,i=new Tr,r=new Tr,l=new Tr,c=new Tr,f=new Tr){this.planes=[e,i,r,l,c,f]}set(e,i,r,l,c,f){const p=this.planes;return p[0].copy(e),p[1].copy(i),p[2].copy(r),p[3].copy(l),p[4].copy(c),p[5].copy(f),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Bi,r=!1){const l=this.planes,c=e.elements,f=c[0],p=c[1],m=c[2],h=c[3],v=c[4],_=c[5],g=c[6],y=c[7],b=c[8],w=c[9],S=c[10],x=c[11],F=c[12],D=c[13],C=c[14],L=c[15];if(l[0].setComponents(h-f,y-v,x-b,L-F).normalize(),l[1].setComponents(h+f,y+v,x+b,L+F).normalize(),l[2].setComponents(h+p,y+_,x+w,L+D).normalize(),l[3].setComponents(h-p,y-_,x-w,L-D).normalize(),r)l[4].setComponents(m,g,S,C).normalize(),l[5].setComponents(h-m,y-g,x-S,L-C).normalize();else if(l[4].setComponents(h-m,y-g,x-S,L-C).normalize(),i===Bi)l[5].setComponents(h+m,y+g,x+S,L+C).normalize();else if(i===Qc)l[5].setComponents(m,g,S,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);const i=eb.distanceTo(e.center);return br.radius=.7071067811865476+i,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Uc.x=l.normal.x>0?e.max.x:e.min.x,Uc.y=l.normal.y>0?e.max.y:e.min.y,Uc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class j_ extends Bn{constructor(e=[],i=Dr,r,l,c,f,p,m,h,v){super(e,i,r,l,c,f,p,m,h,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ps extends Bn{constructor(e,i,r=ki,l,c,f,p=Rn,m=Rn,h,v=ya,_=1){if(v!==ya&&v!==wr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:i,depth:_};super(g,l,c,f,p,m,v,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class tb extends Ps{constructor(e,i=ki,r=Dr,l,c,f=Rn,p=Rn,m,h=ya){const v={width:e,height:e,depth:1},_=[v,v,v,v,v,v];super(e,e,i,r,l,c,f,p,m,h),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Z_ extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class tl extends ba{constructor(e=1,i=1,r=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:f};const p=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const m=[],h=[],v=[],_=[];let g=0,y=0;b("z","y","x",-1,-1,r,i,e,f,c,0),b("z","y","x",1,-1,r,i,-e,f,c,1),b("x","z","y",1,1,e,r,i,l,f,2),b("x","z","y",1,-1,e,r,-i,l,f,3),b("x","y","z",1,-1,e,i,r,l,c,4),b("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(m),this.setAttribute("position",new _a(h,3)),this.setAttribute("normal",new _a(v,3)),this.setAttribute("uv",new _a(_,2));function b(w,S,x,F,D,C,L,O,I,T,B){const j=C/I,V=L/T,Y=C/2,ue=L/2,ge=O/2,Z=I+1,z=T+1;let G=0,ne=0;const fe=new oe;for(let N=0;N<z;N++){const J=N*V-ue;for(let he=0;he<Z;he++){const Te=he*j-Y;fe[w]=Te*F,fe[S]=J*D,fe[x]=ge,h.push(fe.x,fe.y,fe.z),fe[w]=0,fe[S]=0,fe[x]=O>0?1:-1,v.push(fe.x,fe.y,fe.z),_.push(he/I),_.push(1-N/T),G+=1}}for(let N=0;N<T;N++)for(let J=0;J<I;J++){const he=g+J+Z*N,Te=g+J+Z*(N+1),Ee=g+(J+1)+Z*(N+1),Be=g+(J+1)+Z*N;m.push(he,Te,Be),m.push(Te,Ee,Be),ne+=6}p.addGroup(y,ne,B),y+=ne,g+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class nl extends ba{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,f=i/2,p=Math.floor(r),m=Math.floor(l),h=p+1,v=m+1,_=e/p,g=i/m,y=[],b=[],w=[],S=[];for(let x=0;x<v;x++){const F=x*g-f;for(let D=0;D<h;D++){const C=D*_-c;b.push(C,-F,0),w.push(0,0,1),S.push(D/p),S.push(1-x/m)}}for(let x=0;x<m;x++)for(let F=0;F<p;F++){const D=F+h*x,C=F+h*(x+1),L=F+1+h*(x+1),O=F+1+h*x;y.push(D,C,O),y.push(C,L,O)}this.setIndex(y),this.setAttribute("position",new _a(b,3)),this.setAttribute("normal",new _a(w,3)),this.setAttribute("uv",new _a(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nl(e.width,e.height,e.widthSegments,e.heightSegments)}}function Os(s){const e={};for(const i in s){e[i]={};for(const r in s[i]){const l=s[i][r];if(Rv(l))l.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone();else if(Array.isArray(l))if(Rv(l[0])){const c=[];for(let f=0,p=l.length;f<p;f++)c[f]=l[f].clone();e[i][r]=c}else e[i][r]=l.slice();else e[i][r]=l}}return e}function Fn(s){const e={};for(let i=0;i<s.length;i++){const r=Os(s[i]);for(const l in r)e[l]=r[l]}return e}function Rv(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function nb(s){const e=[];for(let i=0;i<s.length;i++)e.push(s[i].clone());return e}function K_(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const ib={clone:Os,merge:Fn};var ab=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ri extends au{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ab,this.fragmentShader=rb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=nb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const r in e.uniforms){const l=e.uniforms[r];switch(this.uniforms[r]={},l.type){case"t":this.uniforms[r].value=i[l.value]||null;break;case"c":this.uniforms[r].value=new Nt().setHex(l.value);break;case"v2":this.uniforms[r].value=new Tt().fromArray(l.value);break;case"v3":this.uniforms[r].value=new oe().fromArray(l.value);break;case"v4":this.uniforms[r].value=new tn().fromArray(l.value);break;case"m3":this.uniforms[r].value=new st().fromArray(l.value);break;case"m4":this.uniforms[r].value=new hn().fromArray(l.value);break;default:this.uniforms[r].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class sb extends Ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ob extends au{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_E,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lb extends au{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Lc=new oe,Nc=new Bs,Pi=new oe;class Q_ extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new hn,this.projectionMatrix=new hn,this.projectionMatrixInverse=new hn,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lc,Nc,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Nc,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,i,r=!1){super.updateWorldMatrix(e,i,r),this.matrixWorld.decompose(Lc,Nc,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Nc,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const $a=new oe,Cv=new Tt,wv=new Tt;class Ei extends Q_{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Hh*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hh*2*Math.atan(Math.tan(yd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){$a.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($a.x,$a.y).multiplyScalar(-e/$a.z),$a.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set($a.x,$a.y).multiplyScalar(-e/$a.z)}getViewSize(e,i){return this.getViewBounds(e,Cv,wv),i.subVectors(wv,Cv)}setViewOffset(e,i,r,l,c,f){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(yd*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const m=f.fullWidth,h=f.fullHeight;c+=f.offsetX*l/m,i-=f.offsetY*r/h,l*=f.width/m,r*=f.height/h}const p=this.filmOffset;p!==0&&(c+=e*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class up extends Q_{constructor(e=-1,i=1,r=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,f=r+e,p=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=h*this.view.offsetX,f=c+h*this.view.width,p-=v*this.view.offsetY,m=p-v*this.view.height}this.projectionMatrix.makeOrthographic(c,f,p,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const As=-90,Rs=1;class cb extends ni{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ei(As,Rs,e,i);l.layers=this.layers,this.add(l);const c=new Ei(As,Rs,e,i);c.layers=this.layers,this.add(c);const f=new Ei(As,Rs,e,i);f.layers=this.layers,this.add(f);const p=new Ei(As,Rs,e,i);p.layers=this.layers,this.add(p);const m=new Ei(As,Rs,e,i);m.layers=this.layers,this.add(m);const h=new Ei(As,Rs,e,i);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,f,p,m]=i;for(const h of i)this.remove(h);if(e===Bi)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Qc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of i)this.add(h),h.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,f,p,m,h,v]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(r,0,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,c),e.setRenderTarget(r,1,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(r,2,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(r,3,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(r,4,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,v),e.setRenderTarget(_,g,y),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class ub extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const mp=class mp{constructor(e,i,r,l){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,r,l)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let r=0;r<4;r++)this.elements[r]=e[r+i];return this}set(e,i,r,l){const c=this.elements;return c[0]=e,c[2]=i,c[1]=r,c[3]=l,this}};mp.prototype.isMatrix2=!0;let Dv=mp;function Uv(s,e,i,r){const l=fb(r);switch(i){case F_:return s*e;case z_:return s*e/l.components*l.byteLength;case ip:return s*e/l.components*l.byteLength;case Ur:return s*e*2/l.components*l.byteLength;case ap:return s*e*2/l.components*l.byteLength;case B_:return s*e*3/l.components*l.byteLength;case Ti:return s*e*4/l.components*l.byteLength;case rp:return s*e*4/l.components*l.byteLength;case Hc:case Gc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Vc:case kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fh:case hh:return Math.max(s,16)*Math.max(e,8)/4;case uh:case dh:return Math.max(s,8)*Math.max(e,8)/2;case ph:case mh:case vh:case _h:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case gh:case Yc:case xh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case bh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Th:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ch:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case wh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Lh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ph:case Oh:case Ih:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Fh:case Bh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case jc:case zh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function fb(s){switch(s){case pi:case N_:return{byteLength:1,components:1};case jo:case P_:case Sa:return{byteLength:2,components:1};case tp:case np:return{byteLength:2,components:4};case ki:case ep:case Fi:return{byteLength:4,components:1};case O_:case I_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$h}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$h);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function J_(){let s=null,e=!1,i=null,r=null;function l(c,f){i(c,f),r=s.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&s!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){s=c}}}function db(s){const e=new WeakMap;function i(p,m){const h=p.array,v=p.usage,_=h.byteLength,g=s.createBuffer();s.bindBuffer(m,g),s.bufferData(m,h,v),p.onUploadCallback();let y;if(h instanceof Float32Array)y=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)y=s.HALF_FLOAT;else if(h instanceof Uint16Array)p.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=s.SHORT;else if(h instanceof Uint32Array)y=s.UNSIGNED_INT;else if(h instanceof Int32Array)y=s.INT;else if(h instanceof Int8Array)y=s.BYTE;else if(h instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:p.version,size:_}}function r(p,m,h){const v=m.array,_=m.updateRanges;if(s.bindBuffer(h,p),_.length===0)s.bufferSubData(h,0,v);else{_.sort((y,b)=>y.start-b.start);let g=0;for(let y=1;y<_.length;y++){const b=_[g],w=_[y];w.start<=b.start+b.count+1?b.count=Math.max(b.count,w.start+w.count-b.start):(++g,_[g]=w)}_.length=g+1;for(let y=0,b=_.length;y<b;y++){const w=_[y];s.bufferSubData(h,w.start*v.BYTES_PER_ELEMENT,v,w.start,w.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function c(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=e.get(p);m&&(s.deleteBuffer(m.buffer),e.delete(p))}function f(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const v=e.get(p);(!v||v.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const h=e.get(p);if(h===void 0)e.set(p,i(p,m));else if(h.version<p.version){if(h.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,p,m),h.version=p.version}}return{get:l,remove:c,update:f}}var hb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_b=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Sb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Mb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ab=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Rb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ub=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ib=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Fb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Bb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,zb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,qb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Yb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,jb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$b=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,t1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,r1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,s1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,f1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,d1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m1=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,E1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,D1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,F1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,k1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,J1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,iT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,oT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,dT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_T=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ST=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,MT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ET=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,AT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,RT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,CT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,DT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,LT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,PT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,OT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,IT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,BT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,HT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,GT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,VT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,WT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,XT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ht={alphahash_fragment:hb,alphahash_pars_fragment:pb,alphamap_fragment:mb,alphamap_pars_fragment:gb,alphatest_fragment:vb,alphatest_pars_fragment:_b,aomap_fragment:xb,aomap_pars_fragment:Sb,batching_pars_vertex:yb,batching_vertex:Mb,begin_vertex:Eb,beginnormal_vertex:bb,bsdfs:Tb,iridescence_fragment:Ab,bumpmap_pars_fragment:Rb,clipping_planes_fragment:Cb,clipping_planes_pars_fragment:wb,clipping_planes_pars_vertex:Db,clipping_planes_vertex:Ub,color_fragment:Lb,color_pars_fragment:Nb,color_pars_vertex:Pb,color_vertex:Ob,common:Ib,cube_uv_reflection_fragment:Fb,defaultnormal_vertex:Bb,displacementmap_pars_vertex:zb,displacementmap_vertex:Hb,emissivemap_fragment:Gb,emissivemap_pars_fragment:Vb,colorspace_fragment:kb,colorspace_pars_fragment:Wb,envmap_fragment:Xb,envmap_common_pars_fragment:qb,envmap_pars_fragment:Yb,envmap_pars_vertex:jb,envmap_physical_pars_fragment:r1,envmap_vertex:Zb,fog_vertex:Kb,fog_pars_vertex:Qb,fog_fragment:Jb,fog_pars_fragment:$b,gradientmap_pars_fragment:e1,lightmap_pars_fragment:t1,lights_lambert_fragment:n1,lights_lambert_pars_fragment:i1,lights_pars_begin:a1,lights_toon_fragment:s1,lights_toon_pars_fragment:o1,lights_phong_fragment:l1,lights_phong_pars_fragment:c1,lights_physical_fragment:u1,lights_physical_pars_fragment:f1,lights_fragment_begin:d1,lights_fragment_maps:h1,lights_fragment_end:p1,lightprobes_pars_fragment:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:v1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:x1,map_fragment:S1,map_pars_fragment:y1,map_particle_fragment:M1,map_particle_pars_fragment:E1,metalnessmap_fragment:b1,metalnessmap_pars_fragment:T1,morphinstance_vertex:A1,morphcolor_vertex:R1,morphnormal_vertex:C1,morphtarget_pars_vertex:w1,morphtarget_vertex:D1,normal_fragment_begin:U1,normal_fragment_maps:L1,normal_pars_fragment:N1,normal_pars_vertex:P1,normal_vertex:O1,normalmap_pars_fragment:I1,clearcoat_normal_fragment_begin:F1,clearcoat_normal_fragment_maps:B1,clearcoat_pars_fragment:z1,iridescence_pars_fragment:H1,opaque_fragment:G1,packing:V1,premultiplied_alpha_fragment:k1,project_vertex:W1,dithering_fragment:X1,dithering_pars_fragment:q1,roughnessmap_fragment:Y1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:K1,shadowmap_vertex:Q1,shadowmask_pars_fragment:J1,skinbase_vertex:$1,skinning_pars_vertex:eT,skinning_vertex:tT,skinnormal_vertex:nT,specularmap_fragment:iT,specularmap_pars_fragment:aT,tonemapping_fragment:rT,tonemapping_pars_fragment:sT,transmission_fragment:oT,transmission_pars_fragment:lT,uv_pars_fragment:cT,uv_pars_vertex:uT,uv_vertex:fT,worldpos_vertex:dT,background_vert:hT,background_frag:pT,backgroundCube_vert:mT,backgroundCube_frag:gT,cube_vert:vT,cube_frag:_T,depth_vert:xT,depth_frag:ST,distance_vert:yT,distance_frag:MT,equirect_vert:ET,equirect_frag:bT,linedashed_vert:TT,linedashed_frag:AT,meshbasic_vert:RT,meshbasic_frag:CT,meshlambert_vert:wT,meshlambert_frag:DT,meshmatcap_vert:UT,meshmatcap_frag:LT,meshnormal_vert:NT,meshnormal_frag:PT,meshphong_vert:OT,meshphong_frag:IT,meshphysical_vert:FT,meshphysical_frag:BT,meshtoon_vert:zT,meshtoon_frag:HT,points_vert:GT,points_frag:VT,shadow_vert:kT,shadow_frag:WT,sprite_vert:XT,sprite_frag:qT},Fe={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new oe},probesMax:{value:new oe},probesResolution:{value:new oe}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ii={basic:{uniforms:Fn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Fn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Fn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Fn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Fn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Fn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Fn([Fe.points,Fe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Fn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Fn([Fe.common,Fe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Fn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Fn([Fe.sprite,Fe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Fn([Fe.common,Fe.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Fn([Fe.lights,Fe.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Ii.physical={uniforms:Fn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const Pc={r:0,b:0,g:0},YT=new hn,$_=new st;$_.set(-1,0,0,0,1,0,0,0,1);function jT(s,e,i,r,l,c){const f=new Nt(0);let p=l===!0?0:1,m,h,v=null,_=0,g=null;function y(F){let D=F.isScene===!0?F.background:null;if(D&&D.isTexture){const C=F.backgroundBlurriness>0;D=e.get(D,C)}return D}function b(F){let D=!1;const C=y(F);C===null?S(f,p):C&&C.isColor&&(S(C,1),D=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,c):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(s.autoClear||D)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function w(F,D){const C=y(D);C&&(C.isCubeTexture||C.mapping===iu)?(h===void 0&&(h=new Wi(new tl(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:Os(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,O,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=C,h.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(YT.makeRotationFromEuler(D.backgroundRotation)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply($_),h.material.toneMapped=xt.getTransfer(C.colorSpace)!==It,(v!==C||_!==C.version||g!==s.toneMapping)&&(h.material.needsUpdate=!0,v=C,_=C.version,g=s.toneMapping),h.layers.enableAll(),F.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(m===void 0&&(m=new Wi(new nl(2,2),new Ri({name:"BackgroundMaterial",uniforms:Os(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=C,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=xt.getTransfer(C.colorSpace)!==It,C.matrixAutoUpdate===!0&&C.updateMatrix(),m.material.uniforms.uvTransform.value.copy(C.matrix),(v!==C||_!==C.version||g!==s.toneMapping)&&(m.material.needsUpdate=!0,v=C,_=C.version,g=s.toneMapping),m.layers.enableAll(),F.unshift(m,m.geometry,m.material,0,0,null))}function S(F,D){F.getRGB(Pc,K_(s)),i.buffers.color.setClear(Pc.r,Pc.g,Pc.b,D,c)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return f},setClearColor:function(F,D=1){f.set(F),p=D,S(f,p)},getClearAlpha:function(){return p},setClearAlpha:function(F){p=F,S(f,p)},render:b,addToRenderList:w,dispose:x}}function ZT(s,e){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=g(null);let c=l,f=!1;function p(V,Y,ue,ge,Z){let z=!1;const G=_(V,ge,ue,Y);c!==G&&(c=G,h(c.object)),z=y(V,ge,ue,Z),z&&b(V,ge,ue,Z),Z!==null&&e.update(Z,s.ELEMENT_ARRAY_BUFFER),(z||f)&&(f=!1,C(V,Y,ue,ge),Z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function m(){return s.createVertexArray()}function h(V){return s.bindVertexArray(V)}function v(V){return s.deleteVertexArray(V)}function _(V,Y,ue,ge){const Z=ge.wireframe===!0;let z=r[Y.id];z===void 0&&(z={},r[Y.id]=z);const G=V.isInstancedMesh===!0?V.id:0;let ne=z[G];ne===void 0&&(ne={},z[G]=ne);let fe=ne[ue.id];fe===void 0&&(fe={},ne[ue.id]=fe);let N=fe[Z];return N===void 0&&(N=g(m()),fe[Z]=N),N}function g(V){const Y=[],ue=[],ge=[];for(let Z=0;Z<i;Z++)Y[Z]=0,ue[Z]=0,ge[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:ue,attributeDivisors:ge,object:V,attributes:{},index:null}}function y(V,Y,ue,ge){const Z=c.attributes,z=Y.attributes;let G=0;const ne=ue.getAttributes();for(const fe in ne)if(ne[fe].location>=0){const J=Z[fe];let he=z[fe];if(he===void 0&&(fe==="instanceMatrix"&&V.instanceMatrix&&(he=V.instanceMatrix),fe==="instanceColor"&&V.instanceColor&&(he=V.instanceColor)),J===void 0||J.attribute!==he||he&&J.data!==he.data)return!0;G++}return c.attributesNum!==G||c.index!==ge}function b(V,Y,ue,ge){const Z={},z=Y.attributes;let G=0;const ne=ue.getAttributes();for(const fe in ne)if(ne[fe].location>=0){let J=z[fe];J===void 0&&(fe==="instanceMatrix"&&V.instanceMatrix&&(J=V.instanceMatrix),fe==="instanceColor"&&V.instanceColor&&(J=V.instanceColor));const he={};he.attribute=J,J&&J.data&&(he.data=J.data),Z[fe]=he,G++}c.attributes=Z,c.attributesNum=G,c.index=ge}function w(){const V=c.newAttributes;for(let Y=0,ue=V.length;Y<ue;Y++)V[Y]=0}function S(V){x(V,0)}function x(V,Y){const ue=c.newAttributes,ge=c.enabledAttributes,Z=c.attributeDivisors;ue[V]=1,ge[V]===0&&(s.enableVertexAttribArray(V),ge[V]=1),Z[V]!==Y&&(s.vertexAttribDivisor(V,Y),Z[V]=Y)}function F(){const V=c.newAttributes,Y=c.enabledAttributes;for(let ue=0,ge=Y.length;ue<ge;ue++)Y[ue]!==V[ue]&&(s.disableVertexAttribArray(ue),Y[ue]=0)}function D(V,Y,ue,ge,Z,z,G){G===!0?s.vertexAttribIPointer(V,Y,ue,Z,z):s.vertexAttribPointer(V,Y,ue,ge,Z,z)}function C(V,Y,ue,ge){w();const Z=ge.attributes,z=ue.getAttributes(),G=Y.defaultAttributeValues;for(const ne in z){const fe=z[ne];if(fe.location>=0){let N=Z[ne];if(N===void 0&&(ne==="instanceMatrix"&&V.instanceMatrix&&(N=V.instanceMatrix),ne==="instanceColor"&&V.instanceColor&&(N=V.instanceColor)),N!==void 0){const J=N.normalized,he=N.itemSize,Te=e.get(N);if(Te===void 0)continue;const Ee=Te.buffer,Be=Te.type,te=Te.bytesPerElement,Ae=Be===s.INT||Be===s.UNSIGNED_INT||N.gpuType===ep;if(N.isInterleavedBufferAttribute){const Se=N.data,Ke=Se.stride,it=N.offset;if(Se.isInstancedInterleavedBuffer){for(let Qe=0;Qe<fe.locationSize;Qe++)x(fe.location+Qe,Se.meshPerAttribute);V.isInstancedMesh!==!0&&ge._maxInstanceCount===void 0&&(ge._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Qe=0;Qe<fe.locationSize;Qe++)S(fe.location+Qe);s.bindBuffer(s.ARRAY_BUFFER,Ee);for(let Qe=0;Qe<fe.locationSize;Qe++)D(fe.location+Qe,he/fe.locationSize,Be,J,Ke*te,(it+he/fe.locationSize*Qe)*te,Ae)}else{if(N.isInstancedBufferAttribute){for(let Se=0;Se<fe.locationSize;Se++)x(fe.location+Se,N.meshPerAttribute);V.isInstancedMesh!==!0&&ge._maxInstanceCount===void 0&&(ge._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let Se=0;Se<fe.locationSize;Se++)S(fe.location+Se);s.bindBuffer(s.ARRAY_BUFFER,Ee);for(let Se=0;Se<fe.locationSize;Se++)D(fe.location+Se,he/fe.locationSize,Be,J,he*te,he/fe.locationSize*Se*te,Ae)}}else if(G!==void 0){const J=G[ne];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(fe.location,J);break;case 3:s.vertexAttrib3fv(fe.location,J);break;case 4:s.vertexAttrib4fv(fe.location,J);break;default:s.vertexAttrib1fv(fe.location,J)}}}}F()}function L(){B();for(const V in r){const Y=r[V];for(const ue in Y){const ge=Y[ue];for(const Z in ge){const z=ge[Z];for(const G in z)v(z[G].object),delete z[G];delete ge[Z]}}delete r[V]}}function O(V){if(r[V.id]===void 0)return;const Y=r[V.id];for(const ue in Y){const ge=Y[ue];for(const Z in ge){const z=ge[Z];for(const G in z)v(z[G].object),delete z[G];delete ge[Z]}}delete r[V.id]}function I(V){for(const Y in r){const ue=r[Y];for(const ge in ue){const Z=ue[ge];if(Z[V.id]===void 0)continue;const z=Z[V.id];for(const G in z)v(z[G].object),delete z[G];delete Z[V.id]}}}function T(V){for(const Y in r){const ue=r[Y],ge=V.isInstancedMesh===!0?V.id:0,Z=ue[ge];if(Z!==void 0){for(const z in Z){const G=Z[z];for(const ne in G)v(G[ne].object),delete G[ne];delete Z[z]}delete ue[ge],Object.keys(ue).length===0&&delete r[Y]}}}function B(){j(),f=!0,c!==l&&(c=l,h(c.object))}function j(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:B,resetDefaultState:j,dispose:L,releaseStatesOfGeometry:O,releaseStatesOfObject:T,releaseStatesOfProgram:I,initAttributes:w,enableAttribute:S,disableUnusedAttributes:F}}function KT(s,e,i){let r;function l(m){r=m}function c(m,h){s.drawArrays(r,m,h),i.update(h,r,1)}function f(m,h,v){v!==0&&(s.drawArraysInstanced(r,m,h,v),i.update(h,r,v))}function p(m,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,h,0,v);let g=0;for(let y=0;y<v;y++)g+=h[y];i.update(g,r,1)}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=p}function QT(s,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(I){return!(I!==Ti&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(I){const T=I===Sa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==pi&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Fi&&!T)}function m(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp";const v=m(h);v!==h&&(nt("WebGLRenderer:",h,"not supported, using",v,"instead."),h=v);const _=i.logarithmicDepthBuffer===!0,g=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&g===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),F=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=s.getParameter(s.MAX_SAMPLES),O=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:f,textureTypeReadable:p,precision:h,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:b,maxTextureSize:w,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:F,maxVaryings:D,maxFragmentUniforms:C,maxSamples:L,samples:O}}function JT(s){const e=this;let i=null,r=0,l=!1,c=!1;const f=new Tr,p=new st,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){const y=_.length!==0||g||r!==0||l;return l=g,r=_.length,y},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,g){i=v(_,g,0)},this.setState=function(_,g,y){const b=_.clippingPlanes,w=_.clipIntersection,S=_.clipShadows,x=s.get(_);if(!l||b===null||b.length===0||c&&!S)c?v(null):h();else{const F=c?0:r,D=F*4;let C=x.clippingState||null;m.value=C,C=v(b,g,D,y);for(let L=0;L!==D;++L)C[L]=i[L];x.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=F}};function h(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(_,g,y,b){const w=_!==null?_.length:0;let S=null;if(w!==0){if(S=m.value,b!==!0||S===null){const x=y+w*4,F=g.matrixWorldInverse;p.getNormalMatrix(F),(S===null||S.length<x)&&(S=new Float32Array(x));for(let D=0,C=y;D!==w;++D,C+=4)f.copy(_[D]).applyMatrix4(F,p),f.normal.toArray(S,C),S[C+3]=f.constant}m.value=S,m.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,S}}const tr=4,Lv=[.125,.215,.35,.446,.526,.582],Rr=20,$T=256,ko=new up,Nv=new Nt;let Xd=null,qd=0,Yd=0,jd=!1;const eA=new oe;class Pv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,l=100,c={}){const{size:f=256,position:p=eA}=c;Xd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,r,l,m,p),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Xd,qd,Yd),this._renderer.xr.enabled=jd,e.scissorTest=!1,Cs(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Dr||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Sa,format:Ti,colorSpace:Zc,depthBuffer:!1},l=Ov(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ov(e,i,r);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=tA(c)),this._blurMaterial=iA(c,e,i),this._ggxMaterial=nA(c,e,i)}return l}_compileMaterial(e){const i=new Wi(new ba,e);this._renderer.compile(i,ko)}_sceneToCubeUV(e,i,r,l,c){const m=new Ei(90,1,i,r),h=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,y=_.toneMapping;_.getClearColor(Nv),_.toneMapping=zi,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(l),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Wi(new tl,new q_({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1})));const w=this._backgroundBox,S=w.material;let x=!1;const F=e.background;F?F.isColor&&(S.color.copy(F),e.background=null,x=!0):(S.color.copy(Nv),x=!0);for(let D=0;D<6;D++){const C=D%3;C===0?(m.up.set(0,h[D],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+v[D],c.y,c.z)):C===1?(m.up.set(0,0,h[D]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+v[D],c.z)):(m.up.set(0,h[D],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+v[D]));const L=this._cubeSize;Cs(l,C*L,D>2?L:0,L,L),_.setRenderTarget(l),x&&_.render(w,m),_.render(e,m)}_.toneMapping=y,_.autoClear=g,e.background=F}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===Dr||e.mapping===Ns;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iv());const c=l?this._cubemapMaterial:this._equirectMaterial,f=this._lodMeshes[0];f.material=c;const p=c.uniforms;p.envMap.value=e;const m=this._cubeSize;Cs(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(f,ko)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(e,c-1,c);i.autoClear=r}_applyGGXFilter(e,i,r){const l=this._renderer,c=this._pingPongRenderTarget,f=this._ggxMaterial,p=this._lodMeshes[r];p.material=f;const m=f.uniforms,h=r/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),_=Math.sqrt(h*h-v*v),g=0+h*1.25,y=_*g,{_lodMax:b}=this,w=this._sizeLods[r],S=3*w*(r>b-tr?r-b+tr:0),x=4*(this._cubeSize-w);m.envMap.value=e.texture,m.roughness.value=y,m.mipInt.value=b-i,Cs(c,S,x,3*w,2*w),l.setRenderTarget(c),l.render(p,ko),m.envMap.value=c.texture,m.roughness.value=0,m.mipInt.value=b-r,Cs(e,S,x,3*w,2*w),l.setRenderTarget(e),l.render(p,ko)}_blur(e,i,r,l,c){const f=this._pingPongRenderTarget;this._halfBlur(e,f,i,r,l,"latitudinal",c),this._halfBlur(f,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,f,p){const m=this._renderer,h=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&Et("blur direction must be either latitudinal or longitudinal!");const v=3,_=this._lodMeshes[l];_.material=h;const g=h.uniforms,y=this._sizeLods[r]-1,b=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*Rr-1),w=c/b,S=isFinite(c)?1+Math.floor(v*w):Rr;S>Rr&&nt(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Rr}`);const x=[];let F=0;for(let I=0;I<Rr;++I){const T=I/w,B=Math.exp(-T*T/2);x.push(B),I===0?F+=B:I<S&&(F+=2*B)}for(let I=0;I<x.length;I++)x[I]=x[I]/F;g.envMap.value=e.texture,g.samples.value=S,g.weights.value=x,g.latitudinal.value=f==="latitudinal",p&&(g.poleAxis.value=p);const{_lodMax:D}=this;g.dTheta.value=b,g.mipInt.value=D-r;const C=this._sizeLods[l],L=3*C*(l>D-tr?l-D+tr:0),O=4*(this._cubeSize-C);Cs(i,L,O,3*C,2*C),m.setRenderTarget(i),m.render(_,ko)}}function tA(s){const e=[],i=[],r=[];let l=s;const c=s-tr+1+Lv.length;for(let f=0;f<c;f++){const p=Math.pow(2,l);e.push(p);let m=1/p;f>s-tr?m=Lv[f-s+tr-1]:f===0&&(m=0),i.push(m);const h=1/(p-2),v=-h,_=1+h,g=[v,v,_,v,_,_,v,v,_,_,v,_],y=6,b=6,w=3,S=2,x=1,F=new Float32Array(w*b*y),D=new Float32Array(S*b*y),C=new Float32Array(x*b*y);for(let O=0;O<y;O++){const I=O%3*2/3-1,T=O>2?0:-1,B=[I,T,0,I+2/3,T,0,I+2/3,T+1,0,I,T,0,I+2/3,T+1,0,I,T+1,0];F.set(B,w*b*O),D.set(g,S*b*O);const j=[O,O,O,O,O,O];C.set(j,x*b*O)}const L=new ba;L.setAttribute("position",new Gi(F,w)),L.setAttribute("uv",new Gi(D,S)),L.setAttribute("faceIndex",new Gi(C,x)),r.push(new Wi(L,null)),l>tr&&l--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function Ov(s,e,i){const r=new Hi(s,e,i);return r.texture.mapping=iu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Cs(s,e,i,r,l){s.viewport.set(e,i,r,l),s.scissor.set(e,i,r,l)}function nA(s,e,i){return new Ri({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:$T,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ru(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ga,depthTest:!1,depthWrite:!1})}function iA(s,e,i){const r=new Float32Array(Rr),l=new oe(0,1,0);return new Ri({name:"SphericalGaussianBlur",defines:{n:Rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ga,depthTest:!1,depthWrite:!1})}function Iv(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ga,depthTest:!1,depthWrite:!1})}function Fv(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ga,depthTest:!1,depthWrite:!1})}function ru(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class ex extends Hi{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new j_(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new tl(5,5,5),c=new Ri({name:"CubemapFromEquirect",uniforms:Os(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Xn,blending:ga});c.uniforms.tEquirect.value=i;const f=new Wi(l,c),p=i.minFilter;return i.minFilter===Cr&&(i.minFilter=Nn),new cb(1,10,this).update(e,f),i.minFilter=p,f.geometry.dispose(),f.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const c=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(i,r,l);e.setRenderTarget(c)}}function aA(s){let e=new WeakMap,i=new WeakMap,r=null;function l(g,y=!1){return g==null?null:y?f(g):c(g)}function c(g){if(g&&g.isTexture){const y=g.mapping;if(y===_d||y===xd)if(e.has(g)){const b=e.get(g).texture;return p(b,g.mapping)}else{const b=g.image;if(b&&b.height>0){const w=new ex(b.height);return w.fromEquirectangularTexture(s,g),e.set(g,w),g.addEventListener("dispose",h),p(w.texture,g.mapping)}else return null}}return g}function f(g){if(g&&g.isTexture){const y=g.mapping,b=y===_d||y===xd,w=y===Dr||y===Ns;if(b||w){let S=i.get(g);const x=S!==void 0?S.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==x)return r===null&&(r=new Pv(s)),S=b?r.fromEquirectangular(g,S):r.fromCubemap(g,S),S.texture.pmremVersion=g.pmremVersion,i.set(g,S),S.texture;if(S!==void 0)return S.texture;{const F=g.image;return b&&F&&F.height>0||w&&F&&m(F)?(r===null&&(r=new Pv(s)),S=b?r.fromEquirectangular(g):r.fromCubemap(g),S.texture.pmremVersion=g.pmremVersion,i.set(g,S),g.addEventListener("dispose",v),S.texture):null}}}return g}function p(g,y){return y===_d?g.mapping=Dr:y===xd&&(g.mapping=Ns),g}function m(g){let y=0;const b=6;for(let w=0;w<b;w++)g[w]!==void 0&&y++;return y===b}function h(g){const y=g.target;y.removeEventListener("dispose",h);const b=e.get(y);b!==void 0&&(e.delete(y),b.dispose())}function v(g){const y=g.target;y.removeEventListener("dispose",v);const b=i.get(y);b!==void 0&&(i.delete(y),b.dispose())}function _(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:l,dispose:_}}function rA(s){const e={};function i(r){if(e[r]!==void 0)return e[r];const l=s.getExtension(r);return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Ds("WebGLRenderer: "+r+" extension not supported."),l}}}function sA(s,e,i,r){const l={},c=new WeakMap;function f(_){const g=_.target;g.index!==null&&e.remove(g.index);for(const b in g.attributes)e.remove(g.attributes[b]);g.removeEventListener("dispose",f),delete l[g.id];const y=c.get(g);y&&(e.remove(y),c.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function p(_,g){return l[g.id]===!0||(g.addEventListener("dispose",f),l[g.id]=!0,i.memory.geometries++),g}function m(_){const g=_.attributes;for(const y in g)e.update(g[y],s.ARRAY_BUFFER)}function h(_){const g=[],y=_.index,b=_.attributes.position;let w=0;if(b===void 0)return;if(y!==null){const F=y.array;w=y.version;for(let D=0,C=F.length;D<C;D+=3){const L=F[D+0],O=F[D+1],I=F[D+2];g.push(L,O,O,I,I,L)}}else{const F=b.array;w=b.version;for(let D=0,C=F.length/3-1;D<C;D+=3){const L=D+0,O=D+1,I=D+2;g.push(L,O,O,I,I,L)}}const S=new(b.count>=65535?X_:W_)(g,1);S.version=w;const x=c.get(_);x&&e.remove(x),c.set(_,S)}function v(_){const g=c.get(_);if(g){const y=_.index;y!==null&&g.version<y.version&&h(_)}else h(_);return c.get(_)}return{get:p,update:m,getWireframeAttribute:v}}function oA(s,e,i){let r;function l(_){r=_}let c,f;function p(_){c=_.type,f=_.bytesPerElement}function m(_,g){s.drawElements(r,g,c,_*f),i.update(g,r,1)}function h(_,g,y){y!==0&&(s.drawElementsInstanced(r,g,c,_*f,y),i.update(g,r,y))}function v(_,g,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,c,_,0,y);let w=0;for(let S=0;S<y;S++)w+=g[S];i.update(w,r,1)}this.setMode=l,this.setIndex=p,this.render=m,this.renderInstances=h,this.renderMultiDraw=v}function lA(s){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,f,p){switch(i.calls++,f){case s.TRIANGLES:i.triangles+=p*(c/3);break;case s.LINES:i.lines+=p*(c/2);break;case s.LINE_STRIP:i.lines+=p*(c-1);break;case s.LINE_LOOP:i.lines+=p*c;break;case s.POINTS:i.points+=p*c;break;default:Et("WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function cA(s,e,i){const r=new WeakMap,l=new tn;function c(f,p,m){const h=f.morphTargetInfluences,v=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,_=v!==void 0?v.length:0;let g=r.get(p);if(g===void 0||g.count!==_){let j=function(){T.dispose(),r.delete(p),p.removeEventListener("dispose",j)};var y=j;g!==void 0&&g.texture.dispose();const b=p.morphAttributes.position!==void 0,w=p.morphAttributes.normal!==void 0,S=p.morphAttributes.color!==void 0,x=p.morphAttributes.position||[],F=p.morphAttributes.normal||[],D=p.morphAttributes.color||[];let C=0;b===!0&&(C=1),w===!0&&(C=2),S===!0&&(C=3);let L=p.attributes.position.count*C,O=1;L>e.maxTextureSize&&(O=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const I=new Float32Array(L*O*4*_),T=new G_(I,L,O,_);T.type=Fi,T.needsUpdate=!0;const B=C*4;for(let V=0;V<_;V++){const Y=x[V],ue=F[V],ge=D[V],Z=L*O*4*V;for(let z=0;z<Y.count;z++){const G=z*B;b===!0&&(l.fromBufferAttribute(Y,z),I[Z+G+0]=l.x,I[Z+G+1]=l.y,I[Z+G+2]=l.z,I[Z+G+3]=0),w===!0&&(l.fromBufferAttribute(ue,z),I[Z+G+4]=l.x,I[Z+G+5]=l.y,I[Z+G+6]=l.z,I[Z+G+7]=0),S===!0&&(l.fromBufferAttribute(ge,z),I[Z+G+8]=l.x,I[Z+G+9]=l.y,I[Z+G+10]=l.z,I[Z+G+11]=ge.itemSize===4?l.w:1)}}g={count:_,texture:T,size:new Tt(L,O)},r.set(p,g),p.addEventListener("dispose",j)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",f.morphTexture,i);else{let b=0;for(let S=0;S<h.length;S++)b+=h[S];const w=p.morphTargetsRelative?1:1-b;m.getUniforms().setValue(s,"morphTargetBaseInfluence",w),m.getUniforms().setValue(s,"morphTargetInfluences",h)}m.getUniforms().setValue(s,"morphTargetsTexture",g.texture,i),m.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:c}}function uA(s,e,i,r,l){let c=new WeakMap;function f(h){const v=l.render.frame,_=h.geometry,g=e.get(h,_);if(c.get(g)!==v&&(e.update(g),c.set(g,v)),h.isInstancedMesh&&(h.hasEventListener("dispose",m)===!1&&h.addEventListener("dispose",m),c.get(h)!==v&&(i.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,s.ARRAY_BUFFER),c.set(h,v))),h.isSkinnedMesh){const y=h.skeleton;c.get(y)!==v&&(y.update(),c.set(y,v))}return g}function p(){c=new WeakMap}function m(h){const v=h.target;v.removeEventListener("dispose",m),r.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:f,dispose:p}}const fA={[T_]:"LINEAR_TONE_MAPPING",[A_]:"REINHARD_TONE_MAPPING",[R_]:"CINEON_TONE_MAPPING",[C_]:"ACES_FILMIC_TONE_MAPPING",[D_]:"AGX_TONE_MAPPING",[U_]:"NEUTRAL_TONE_MAPPING",[w_]:"CUSTOM_TONE_MAPPING"};function dA(s,e,i,r,l,c){const f=new Hi(e,i,{type:s,depthBuffer:l,stencilBuffer:c,samples:r?4:0,depthTexture:l?new Ps(e,i):void 0}),p=new Hi(e,i,{type:Sa,depthBuffer:!1,stencilBuffer:!1}),m=new ba;m.setAttribute("position",new _a([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new _a([0,2,0,0,2,0],2));const h=new sb({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),v=new Wi(m,h),_=new up(-1,1,1,-1,0,1);let g=null,y=null,b=!1,w,S=null,x=[],F=!1;this.setSize=function(D,C){f.setSize(D,C),p.setSize(D,C);for(let L=0;L<x.length;L++){const O=x[L];O.setSize&&O.setSize(D,C)}},this.setEffects=function(D){x=D,F=x.length>0&&x[0].isRenderPass===!0;const C=f.width,L=f.height;for(let O=0;O<x.length;O++){const I=x[O];I.setSize&&I.setSize(C,L)}},this.begin=function(D,C){if(b||D.toneMapping===zi&&x.length===0)return!1;if(S=C,C!==null){const L=C.width,O=C.height;(f.width!==L||f.height!==O)&&this.setSize(L,O)}return F===!1&&D.setRenderTarget(f),w=D.toneMapping,D.toneMapping=zi,!0},this.hasRenderPass=function(){return F},this.end=function(D,C){D.toneMapping=w,b=!0;let L=f,O=p;for(let I=0;I<x.length;I++){const T=x[I];if(T.enabled!==!1&&(T.render(D,O,L,C),T.needsSwap!==!1)){const B=L;L=O,O=B}}if(g!==D.outputColorSpace||y!==D.toneMapping){g=D.outputColorSpace,y=D.toneMapping,h.defines={},xt.getTransfer(g)===It&&(h.defines.SRGB_TRANSFER="");const I=fA[y];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=L.texture,D.setRenderTarget(S),D.render(v,_),S=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){f.depthTexture&&f.depthTexture.dispose(),f.dispose(),p.dispose(),m.dispose(),h.dispose()}}const tx=new Bn,Gh=new Ps(1,1),nx=new G_,ix=new IE,ax=new j_,Bv=[],zv=[],Hv=new Float32Array(16),Gv=new Float32Array(9),Vv=new Float32Array(4);function zs(s,e,i){const r=s[0];if(r<=0||r>0)return s;const l=e*i;let c=Bv[l];if(c===void 0&&(c=new Float32Array(l),Bv[l]=c),e!==0){r.toArray(c,0);for(let f=1,p=0;f!==e;++f)p+=i,s[f].toArray(c,p)}return c}function gn(s,e){if(s.length!==e.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==e[i])return!1;return!0}function vn(s,e){for(let i=0,r=e.length;i<r;i++)s[i]=e[i]}function su(s,e){let i=zv[e];i===void 0&&(i=new Int32Array(e),zv[e]=i);for(let r=0;r!==e;++r)i[r]=s.allocateTextureUnit();return i}function hA(s,e){const i=this.cache;i[0]!==e&&(s.uniform1f(this.addr,e),i[0]=e)}function pA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;s.uniform2fv(this.addr,e),vn(i,e)}}function mA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(gn(i,e))return;s.uniform3fv(this.addr,e),vn(i,e)}}function gA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;s.uniform4fv(this.addr,e),vn(i,e)}}function vA(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(gn(i,e))return;s.uniformMatrix2fv(this.addr,!1,e),vn(i,e)}else{if(gn(i,r))return;Vv.set(r),s.uniformMatrix2fv(this.addr,!1,Vv),vn(i,r)}}function _A(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(gn(i,e))return;s.uniformMatrix3fv(this.addr,!1,e),vn(i,e)}else{if(gn(i,r))return;Gv.set(r),s.uniformMatrix3fv(this.addr,!1,Gv),vn(i,r)}}function xA(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(gn(i,e))return;s.uniformMatrix4fv(this.addr,!1,e),vn(i,e)}else{if(gn(i,r))return;Hv.set(r),s.uniformMatrix4fv(this.addr,!1,Hv),vn(i,r)}}function SA(s,e){const i=this.cache;i[0]!==e&&(s.uniform1i(this.addr,e),i[0]=e)}function yA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;s.uniform2iv(this.addr,e),vn(i,e)}}function MA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;s.uniform3iv(this.addr,e),vn(i,e)}}function EA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;s.uniform4iv(this.addr,e),vn(i,e)}}function bA(s,e){const i=this.cache;i[0]!==e&&(s.uniform1ui(this.addr,e),i[0]=e)}function TA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;s.uniform2uiv(this.addr,e),vn(i,e)}}function AA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;s.uniform3uiv(this.addr,e),vn(i,e)}}function RA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;s.uniform4uiv(this.addr,e),vn(i,e)}}function CA(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let c;this.type===s.SAMPLER_2D_SHADOW?(Gh.compareFunction=i.isReversedDepthBuffer()?op:sp,c=Gh):c=tx,i.setTexture2D(e||c,l)}function wA(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||ix,l)}function DA(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||ax,l)}function UA(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||nx,l)}function LA(s){switch(s){case 5126:return hA;case 35664:return pA;case 35665:return mA;case 35666:return gA;case 35674:return vA;case 35675:return _A;case 35676:return xA;case 5124:case 35670:return SA;case 35667:case 35671:return yA;case 35668:case 35672:return MA;case 35669:case 35673:return EA;case 5125:return bA;case 36294:return TA;case 36295:return AA;case 36296:return RA;case 35678:case 36198:case 36298:case 36306:case 35682:return CA;case 35679:case 36299:case 36307:return wA;case 35680:case 36300:case 36308:case 36293:return DA;case 36289:case 36303:case 36311:case 36292:return UA}}function NA(s,e){s.uniform1fv(this.addr,e)}function PA(s,e){const i=zs(e,this.size,2);s.uniform2fv(this.addr,i)}function OA(s,e){const i=zs(e,this.size,3);s.uniform3fv(this.addr,i)}function IA(s,e){const i=zs(e,this.size,4);s.uniform4fv(this.addr,i)}function FA(s,e){const i=zs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function BA(s,e){const i=zs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function zA(s,e){const i=zs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function HA(s,e){s.uniform1iv(this.addr,e)}function GA(s,e){s.uniform2iv(this.addr,e)}function VA(s,e){s.uniform3iv(this.addr,e)}function kA(s,e){s.uniform4iv(this.addr,e)}function WA(s,e){s.uniform1uiv(this.addr,e)}function XA(s,e){s.uniform2uiv(this.addr,e)}function qA(s,e){s.uniform3uiv(this.addr,e)}function YA(s,e){s.uniform4uiv(this.addr,e)}function jA(s,e,i){const r=this.cache,l=e.length,c=su(i,l);gn(r,c)||(s.uniform1iv(this.addr,c),vn(r,c));let f;this.type===s.SAMPLER_2D_SHADOW?f=Gh:f=tx;for(let p=0;p!==l;++p)i.setTexture2D(e[p]||f,c[p])}function ZA(s,e,i){const r=this.cache,l=e.length,c=su(i,l);gn(r,c)||(s.uniform1iv(this.addr,c),vn(r,c));for(let f=0;f!==l;++f)i.setTexture3D(e[f]||ix,c[f])}function KA(s,e,i){const r=this.cache,l=e.length,c=su(i,l);gn(r,c)||(s.uniform1iv(this.addr,c),vn(r,c));for(let f=0;f!==l;++f)i.setTextureCube(e[f]||ax,c[f])}function QA(s,e,i){const r=this.cache,l=e.length,c=su(i,l);gn(r,c)||(s.uniform1iv(this.addr,c),vn(r,c));for(let f=0;f!==l;++f)i.setTexture2DArray(e[f]||nx,c[f])}function JA(s){switch(s){case 5126:return NA;case 35664:return PA;case 35665:return OA;case 35666:return IA;case 35674:return FA;case 35675:return BA;case 35676:return zA;case 5124:case 35670:return HA;case 35667:case 35671:return GA;case 35668:case 35672:return VA;case 35669:case 35673:return kA;case 5125:return WA;case 36294:return XA;case 36295:return qA;case 36296:return YA;case 35678:case 36198:case 36298:case 36306:case 35682:return jA;case 35679:case 36299:case 36307:return ZA;case 35680:case 36300:case 36308:case 36293:return KA;case 36289:case 36303:case 36311:case 36292:return QA}}class $A{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=LA(i.type)}}class eR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=JA(i.type)}}class tR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const p=l[c];p.setValue(e,i[p.id],r)}}}const Zd=/(\w+)(\])?(\[|\.)?/g;function kv(s,e){s.seq.push(e),s.map[e.id]=e}function nR(s,e,i){const r=s.name,l=r.length;for(Zd.lastIndex=0;;){const c=Zd.exec(r),f=Zd.lastIndex;let p=c[1];const m=c[2]==="]",h=c[3];if(m&&(p=p|0),h===void 0||h==="["&&f+2===l){kv(i,h===void 0?new $A(p,s,e):new eR(p,s,e));break}else{let _=i.map[p];_===void 0&&(_=new tR(p),kv(i,_)),i=_}}}class Wc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let f=0;f<r;++f){const p=e.getActiveUniform(i,f),m=e.getUniformLocation(i,p.name);nR(p,m,this)}const l=[],c=[];for(const f of this.seq)f.type===e.SAMPLER_2D_SHADOW||f.type===e.SAMPLER_CUBE_SHADOW||f.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(f):c.push(f);l.length>0&&(this.seq=l.concat(c))}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,f=i.length;c!==f;++c){const p=i[c],m=r[p.id];m.needsUpdate!==!1&&p.setValue(e,m.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const f=e[l];f.id in i&&r.push(f)}return r}}function Wv(s,e,i){const r=s.createShader(e);return s.shaderSource(r,i),s.compileShader(r),r}const iR=37297;let aR=0;function rR(s,e){const i=s.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let f=l;f<c;f++){const p=f+1;r.push(`${p===e?">":" "} ${p}: ${i[f]}`)}return r.join(`
`)}const Xv=new st;function sR(s){xt._getMatrix(Xv,xt.workingColorSpace,s);const e=`mat3( ${Xv.elements.map(i=>i.toFixed(4))} )`;switch(xt.getTransfer(s)){case Kc:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function qv(s,e,i){const r=s.getShaderParameter(e,s.COMPILE_STATUS),c=(s.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const p=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+rR(s.getShaderSource(e),p)}else return c}function oR(s,e){const i=sR(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const lR={[T_]:"Linear",[A_]:"Reinhard",[R_]:"Cineon",[C_]:"ACESFilmic",[D_]:"AgX",[U_]:"Neutral",[w_]:"Custom"};function cR(s,e){const i=lR[e];return i===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Oc=new oe;function uR(){xt.getLuminanceCoefficients(Oc);const s=Oc.x.toFixed(4),e=Oc.y.toFixed(4),i=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fR(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function dR(s){const e=[];for(const i in s){const r=s[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function hR(s,e){const i={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=s.getActiveAttrib(e,l),f=c.name;let p=1;c.type===s.FLOAT_MAT2&&(p=2),c.type===s.FLOAT_MAT3&&(p=3),c.type===s.FLOAT_MAT4&&(p=4),i[f]={type:c.type,location:s.getAttribLocation(e,f),locationSize:p}}return i}function qo(s){return s!==""}function Yv(s,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jv(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(s){return s.replace(pR,gR)}const mR=new Map;function gR(s,e){let i=ht[e];if(i===void 0){const r=mR.get(e);if(r!==void 0)i=ht[r],nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Vh(i)}const vR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zv(s){return s.replace(vR,_R)}function _R(s,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Kv(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const xR={[zc]:"SHADOWMAP_TYPE_PCF",[Xo]:"SHADOWMAP_TYPE_VSM"};function SR(s){return xR[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const yR={[Dr]:"ENVMAP_TYPE_CUBE",[Ns]:"ENVMAP_TYPE_CUBE",[iu]:"ENVMAP_TYPE_CUBE_UV"};function MR(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":yR[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const ER={[Ns]:"ENVMAP_MODE_REFRACTION"};function bR(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ER[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const TR={[b_]:"ENVMAP_BLENDING_MULTIPLY",[mE]:"ENVMAP_BLENDING_MIX",[gE]:"ENVMAP_BLENDING_ADD"};function AR(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":TR[s.combine]||"ENVMAP_BLENDING_NONE"}function RR(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),7*16)),texelHeight:r,maxMip:i}}function CR(s,e,i,r){const l=s.getContext(),c=i.defines;let f=i.vertexShader,p=i.fragmentShader;const m=SR(i),h=MR(i),v=bR(i),_=AR(i),g=RR(i),y=fR(i),b=dR(c),w=l.createProgram();let S,x,F=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(qo).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(qo).join(`
`),x.length>0&&(x+=`
`)):(S=[Kv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),x=[Kv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==zi?"#define TONE_MAPPING":"",i.toneMapping!==zi?ht.tonemapping_pars_fragment:"",i.toneMapping!==zi?cR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,oR("linearToOutputTexel",i.outputColorSpace),uR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(qo).join(`
`)),f=Vh(f),f=Yv(f,i),f=jv(f,i),p=Vh(p),p=Yv(p,i),p=jv(p,i),f=Zv(f),p=Zv(p),i.isRawShaderMaterial!==!0&&(F=`#version 300 es
`,S=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",i.glslVersion===uv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===uv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const D=F+S+f,C=F+x+p,L=Wv(l,l.VERTEX_SHADER,D),O=Wv(l,l.FRAGMENT_SHADER,C);l.attachShader(w,L),l.attachShader(w,O),i.index0AttributeName!==void 0?l.bindAttribLocation(w,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function I(V){if(s.debug.checkShaderErrors){const Y=l.getProgramInfoLog(w)||"",ue=l.getShaderInfoLog(L)||"",ge=l.getShaderInfoLog(O)||"",Z=Y.trim(),z=ue.trim(),G=ge.trim();let ne=!0,fe=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(ne=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,w,L,O);else{const N=qv(l,L,"vertex"),J=qv(l,O,"fragment");Et("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+Z+`
`+N+`
`+J)}else Z!==""?nt("WebGLProgram: Program Info Log:",Z):(z===""||G==="")&&(fe=!1);fe&&(V.diagnostics={runnable:ne,programLog:Z,vertexShader:{log:z,prefix:S},fragmentShader:{log:G,prefix:x}})}l.deleteShader(L),l.deleteShader(O),T=new Wc(l,w),B=hR(l,w)}let T;this.getUniforms=function(){return T===void 0&&I(this),T};let B;this.getAttributes=function(){return B===void 0&&I(this),B};let j=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=l.getProgramParameter(w,iR)),j},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=aR++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=L,this.fragmentShader=O,this}let wR=0;class DR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,r){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(r)===!1&&(l.add(r),r.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new UR(e),i.set(e,r)),r}}class UR{constructor(e){this.id=wR++,this.code=e,this.usedTimes=0}}function LR(s){return s===Ur||s===Yc||s===jc}function NR(s,e,i,r,l,c){const f=new V_,p=new DR,m=new Set,h=[],v=new Map,_=r.logarithmicDepthBuffer;let g=r.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return m.add(T),T===0?"uv":`uv${T}`}function w(T,B,j,V,Y,ue){const ge=V.fog,Z=Y.geometry,z=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,G=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,ne=e.get(T.envMap||z,G),fe=ne&&ne.mapping===iu?ne.image.height:null,N=y[T.type];T.precision!==null&&(g=r.getMaxPrecision(T.precision),g!==T.precision&&nt("WebGLProgram.getParameters:",T.precision,"not supported, using",g,"instead."));const J=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,he=J!==void 0?J.length:0;let Te=0;Z.morphAttributes.position!==void 0&&(Te=1),Z.morphAttributes.normal!==void 0&&(Te=2),Z.morphAttributes.color!==void 0&&(Te=3);let Ee,Be,te,Ae;if(N){const ke=Ii[N];Ee=ke.vertexShader,Be=ke.fragmentShader}else{Ee=T.vertexShader,Be=T.fragmentShader;const ke=p.getVertexShaderStage(T),wt=p.getFragmentShaderStage(T);p.update(T,ke,wt),te=ke.id,Ae=wt.id}const Se=s.getRenderTarget(),Ke=s.state.buffers.depth.getReversed(),it=Y.isInstancedMesh===!0,Qe=Y.isBatchedMesh===!0,Xt=!!T.map,ut=!!T.matcap,At=!!ne,Mt=!!T.aoMap,_t=!!T.lightMap,Rt=!!T.bumpMap&&T.wireframe===!1,nn=!!T.normalMap,an=!!T.displacementMap,ln=!!T.emissiveMap,Gt=!!T.metalnessMap,Jt=!!T.roughnessMap,q=T.anisotropy>0,Cn=T.clearcoat>0,Ct=T.dispersion>0,P=T.iridescence>0,E=T.sheen>0,K=T.transmission>0,$=q&&!!T.anisotropyMap,me=Cn&&!!T.clearcoatMap,Re=Cn&&!!T.clearcoatNormalMap,Ue=Cn&&!!T.clearcoatRoughnessMap,pe=P&&!!T.iridescenceMap,ve=P&&!!T.iridescenceThicknessMap,Ce=E&&!!T.sheenColorMap,Xe=E&&!!T.sheenRoughnessMap,we=!!T.specularMap,Ne=!!T.specularColorMap,je=!!T.specularIntensityMap,Je=K&&!!T.transmissionMap,at=K&&!!T.thicknessMap,W=!!T.gradientMap,De=!!T.alphaMap,xe=T.alphaTest>0,Le=!!T.alphaHash,Oe=!!T.extensions;let be=zi;T.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(be=s.toneMapping);const qe={shaderID:N,shaderType:T.type,shaderName:T.name,vertexShader:Ee,fragmentShader:Be,defines:T.defines,customVertexShaderID:te,customFragmentShaderID:Ae,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:g,batching:Qe,batchingColor:Qe&&Y._colorsTexture!==null,instancing:it,instancingColor:it&&Y.instanceColor!==null,instancingMorph:it&&Y.morphTexture!==null,outputColorSpace:Se===null?s.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:Xt,matcap:ut,envMap:At,envMapMode:At&&ne.mapping,envMapCubeUVHeight:fe,aoMap:Mt,lightMap:_t,bumpMap:Rt,normalMap:nn,displacementMap:an,emissiveMap:ln,normalMapObjectSpace:nn&&T.normalMapType===xE,normalMapTangentSpace:nn&&T.normalMapType===ov,packedNormalMap:nn&&T.normalMapType===ov&&LR(T.normalMap.format),metalnessMap:Gt,roughnessMap:Jt,anisotropy:q,anisotropyMap:$,clearcoat:Cn,clearcoatMap:me,clearcoatNormalMap:Re,clearcoatRoughnessMap:Ue,dispersion:Ct,iridescence:P,iridescenceMap:pe,iridescenceThicknessMap:ve,sheen:E,sheenColorMap:Ce,sheenRoughnessMap:Xe,specularMap:we,specularColorMap:Ne,specularIntensityMap:je,transmission:K,transmissionMap:Je,thicknessMap:at,gradientMap:W,opaque:T.transparent===!1&&T.blending===ws&&T.alphaToCoverage===!1,alphaMap:De,alphaTest:xe,alphaHash:Le,combine:T.combine,mapUv:Xt&&b(T.map.channel),aoMapUv:Mt&&b(T.aoMap.channel),lightMapUv:_t&&b(T.lightMap.channel),bumpMapUv:Rt&&b(T.bumpMap.channel),normalMapUv:nn&&b(T.normalMap.channel),displacementMapUv:an&&b(T.displacementMap.channel),emissiveMapUv:ln&&b(T.emissiveMap.channel),metalnessMapUv:Gt&&b(T.metalnessMap.channel),roughnessMapUv:Jt&&b(T.roughnessMap.channel),anisotropyMapUv:$&&b(T.anisotropyMap.channel),clearcoatMapUv:me&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:Re&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&b(T.sheenRoughnessMap.channel),specularMapUv:we&&b(T.specularMap.channel),specularColorMapUv:Ne&&b(T.specularColorMap.channel),specularIntensityMapUv:je&&b(T.specularIntensityMap.channel),transmissionMapUv:Je&&b(T.transmissionMap.channel),thicknessMapUv:at&&b(T.thicknessMap.channel),alphaMapUv:De&&b(T.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(nn||q),vertexNormals:!!Z.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!Z.attributes.uv&&(Xt||De),fog:!!ge,useFog:T.fog===!0,fogExp2:!!ge&&ge.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||Z.attributes.normal===void 0&&nn===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Ke,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Te,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbes:B.numLightProbes,numLightProbeGrids:ue.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&j.length>0,shadowMapType:s.shadowMap.type,toneMapping:be,decodeVideoTexture:Xt&&T.map.isVideoTexture===!0&&xt.getTransfer(T.map.colorSpace)===It,decodeVideoTextureEmissive:ln&&T.emissiveMap.isVideoTexture===!0&&xt.getTransfer(T.emissiveMap.colorSpace)===It,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===pa,flipSided:T.side===Xn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Oe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&T.extensions.multiDraw===!0||Qe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return qe.vertexUv1s=m.has(1),qe.vertexUv2s=m.has(2),qe.vertexUv3s=m.has(3),m.clear(),qe}function S(T){const B=[];if(T.shaderID?B.push(T.shaderID):(B.push(T.customVertexShaderID),B.push(T.customFragmentShaderID)),T.defines!==void 0)for(const j in T.defines)B.push(j),B.push(T.defines[j]);return T.isRawShaderMaterial===!1&&(x(B,T),F(B,T),B.push(s.outputColorSpace)),B.push(T.customProgramCacheKey),B.join()}function x(T,B){T.push(B.precision),T.push(B.outputColorSpace),T.push(B.envMapMode),T.push(B.envMapCubeUVHeight),T.push(B.mapUv),T.push(B.alphaMapUv),T.push(B.lightMapUv),T.push(B.aoMapUv),T.push(B.bumpMapUv),T.push(B.normalMapUv),T.push(B.displacementMapUv),T.push(B.emissiveMapUv),T.push(B.metalnessMapUv),T.push(B.roughnessMapUv),T.push(B.anisotropyMapUv),T.push(B.clearcoatMapUv),T.push(B.clearcoatNormalMapUv),T.push(B.clearcoatRoughnessMapUv),T.push(B.iridescenceMapUv),T.push(B.iridescenceThicknessMapUv),T.push(B.sheenColorMapUv),T.push(B.sheenRoughnessMapUv),T.push(B.specularMapUv),T.push(B.specularColorMapUv),T.push(B.specularIntensityMapUv),T.push(B.transmissionMapUv),T.push(B.thicknessMapUv),T.push(B.combine),T.push(B.fogExp2),T.push(B.sizeAttenuation),T.push(B.morphTargetsCount),T.push(B.morphAttributeCount),T.push(B.numDirLights),T.push(B.numPointLights),T.push(B.numSpotLights),T.push(B.numSpotLightMaps),T.push(B.numHemiLights),T.push(B.numRectAreaLights),T.push(B.numDirLightShadows),T.push(B.numPointLightShadows),T.push(B.numSpotLightShadows),T.push(B.numSpotLightShadowsWithMaps),T.push(B.numLightProbes),T.push(B.shadowMapType),T.push(B.toneMapping),T.push(B.numClippingPlanes),T.push(B.numClipIntersection),T.push(B.depthPacking)}function F(T,B){f.disableAll(),B.instancing&&f.enable(0),B.instancingColor&&f.enable(1),B.instancingMorph&&f.enable(2),B.matcap&&f.enable(3),B.envMap&&f.enable(4),B.normalMapObjectSpace&&f.enable(5),B.normalMapTangentSpace&&f.enable(6),B.clearcoat&&f.enable(7),B.iridescence&&f.enable(8),B.alphaTest&&f.enable(9),B.vertexColors&&f.enable(10),B.vertexAlphas&&f.enable(11),B.vertexUv1s&&f.enable(12),B.vertexUv2s&&f.enable(13),B.vertexUv3s&&f.enable(14),B.vertexTangents&&f.enable(15),B.anisotropy&&f.enable(16),B.alphaHash&&f.enable(17),B.batching&&f.enable(18),B.dispersion&&f.enable(19),B.batchingColor&&f.enable(20),B.gradientMap&&f.enable(21),B.packedNormalMap&&f.enable(22),B.vertexNormals&&f.enable(23),T.push(f.mask),f.disableAll(),B.fog&&f.enable(0),B.useFog&&f.enable(1),B.flatShading&&f.enable(2),B.logarithmicDepthBuffer&&f.enable(3),B.reversedDepthBuffer&&f.enable(4),B.skinning&&f.enable(5),B.morphTargets&&f.enable(6),B.morphNormals&&f.enable(7),B.morphColors&&f.enable(8),B.premultipliedAlpha&&f.enable(9),B.shadowMapEnabled&&f.enable(10),B.doubleSided&&f.enable(11),B.flipSided&&f.enable(12),B.useDepthPacking&&f.enable(13),B.dithering&&f.enable(14),B.transmission&&f.enable(15),B.sheen&&f.enable(16),B.opaque&&f.enable(17),B.pointsUvs&&f.enable(18),B.decodeVideoTexture&&f.enable(19),B.decodeVideoTextureEmissive&&f.enable(20),B.alphaToCoverage&&f.enable(21),B.numLightProbeGrids>0&&f.enable(22),B.hasPositionAttribute&&f.enable(23),T.push(f.mask)}function D(T){const B=y[T.type];let j;if(B){const V=Ii[B];j=ib.clone(V.uniforms)}else j=T.uniforms;return j}function C(T,B){let j=v.get(B);return j!==void 0?++j.usedTimes:(j=new CR(s,B,T,l),h.push(j),v.set(B,j)),j}function L(T){if(--T.usedTimes===0){const B=h.indexOf(T);h[B]=h[h.length-1],h.pop(),v.delete(T.cacheKey),T.destroy()}}function O(T){p.remove(T)}function I(){p.dispose()}return{getParameters:w,getProgramCacheKey:S,getUniforms:D,acquireProgram:C,releaseProgram:L,releaseShaderCache:O,programs:h,dispose:I}}function PR(){let s=new WeakMap;function e(f){return s.has(f)}function i(f){let p=s.get(f);return p===void 0&&(p={},s.set(f,p)),p}function r(f){s.delete(f)}function l(f,p,m){s.get(f)[p]=m}function c(){s=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function OR(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Qv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Jv(){const s=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function f(g){let y=0;return g.isInstancedMesh&&(y+=2),g.isSkinnedMesh&&(y+=1),y}function p(g,y,b,w,S,x){let F=s[e];return F===void 0?(F={id:g.id,object:g,geometry:y,material:b,materialVariant:f(g),groupOrder:w,renderOrder:g.renderOrder,z:S,group:x},s[e]=F):(F.id=g.id,F.object=g,F.geometry=y,F.material=b,F.materialVariant=f(g),F.groupOrder=w,F.renderOrder=g.renderOrder,F.z=S,F.group=x),e++,F}function m(g,y,b,w,S,x){const F=p(g,y,b,w,S,x);b.transmission>0?r.push(F):b.transparent===!0?l.push(F):i.push(F)}function h(g,y,b,w,S,x){const F=p(g,y,b,w,S,x);b.transmission>0?r.unshift(F):b.transparent===!0?l.unshift(F):i.unshift(F)}function v(g,y,b){i.length>1&&i.sort(g||OR),r.length>1&&r.sort(y||Qv),l.length>1&&l.sort(y||Qv),b&&(i.reverse(),r.reverse(),l.reverse())}function _(){for(let g=e,y=s.length;g<y;g++){const b=s[g];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:m,unshift:h,finish:_,sort:v}}function IR(){let s=new WeakMap;function e(r,l){const c=s.get(r);let f;return c===void 0?(f=new Jv,s.set(r,[f])):l>=c.length?(f=new Jv,c.push(f)):f=c[l],f}function i(){s=new WeakMap}return{get:e,dispose:i}}function FR(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new oe,color:new Nt};break;case"SpotLight":i={position:new oe,direction:new oe,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new oe,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new oe,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":i={color:new Nt,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return s[e.id]=i,i}}}function BR(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=i,i}}}let zR=0;function HR(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function GR(s){const e=new FR,i=BR(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new oe);const l=new oe,c=new hn,f=new hn;function p(h){let v=0,_=0,g=0;for(let B=0;B<9;B++)r.probe[B].set(0,0,0);let y=0,b=0,w=0,S=0,x=0,F=0,D=0,C=0,L=0,O=0,I=0;h.sort(HR);for(let B=0,j=h.length;B<j;B++){const V=h[B],Y=V.color,ue=V.intensity,ge=V.distance;let Z=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===Ur?Z=V.shadow.map.texture:Z=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)v+=Y.r*ue,_+=Y.g*ue,g+=Y.b*ue;else if(V.isLightProbe){for(let z=0;z<9;z++)r.probe[z].addScaledVector(V.sh.coefficients[z],ue);I++}else if(V.isDirectionalLight){const z=e.get(V);if(z.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const G=V.shadow,ne=i.get(V);ne.shadowIntensity=G.intensity,ne.shadowBias=G.bias,ne.shadowNormalBias=G.normalBias,ne.shadowRadius=G.radius,ne.shadowMapSize=G.mapSize,r.directionalShadow[y]=ne,r.directionalShadowMap[y]=Z,r.directionalShadowMatrix[y]=V.shadow.matrix,F++}r.directional[y]=z,y++}else if(V.isSpotLight){const z=e.get(V);z.position.setFromMatrixPosition(V.matrixWorld),z.color.copy(Y).multiplyScalar(ue),z.distance=ge,z.coneCos=Math.cos(V.angle),z.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),z.decay=V.decay,r.spot[w]=z;const G=V.shadow;if(V.map&&(r.spotLightMap[L]=V.map,L++,G.updateMatrices(V),V.castShadow&&O++),r.spotLightMatrix[w]=G.matrix,V.castShadow){const ne=i.get(V);ne.shadowIntensity=G.intensity,ne.shadowBias=G.bias,ne.shadowNormalBias=G.normalBias,ne.shadowRadius=G.radius,ne.shadowMapSize=G.mapSize,r.spotShadow[w]=ne,r.spotShadowMap[w]=Z,C++}w++}else if(V.isRectAreaLight){const z=e.get(V);z.color.copy(Y).multiplyScalar(ue),z.halfWidth.set(V.width*.5,0,0),z.halfHeight.set(0,V.height*.5,0),r.rectArea[S]=z,S++}else if(V.isPointLight){const z=e.get(V);if(z.color.copy(V.color).multiplyScalar(V.intensity),z.distance=V.distance,z.decay=V.decay,V.castShadow){const G=V.shadow,ne=i.get(V);ne.shadowIntensity=G.intensity,ne.shadowBias=G.bias,ne.shadowNormalBias=G.normalBias,ne.shadowRadius=G.radius,ne.shadowMapSize=G.mapSize,ne.shadowCameraNear=G.camera.near,ne.shadowCameraFar=G.camera.far,r.pointShadow[b]=ne,r.pointShadowMap[b]=Z,r.pointShadowMatrix[b]=V.shadow.matrix,D++}r.point[b]=z,b++}else if(V.isHemisphereLight){const z=e.get(V);z.skyColor.copy(V.color).multiplyScalar(ue),z.groundColor.copy(V.groundColor).multiplyScalar(ue),r.hemi[x]=z,x++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Fe.LTC_FLOAT_1,r.rectAreaLTC2=Fe.LTC_FLOAT_2):(r.rectAreaLTC1=Fe.LTC_HALF_1,r.rectAreaLTC2=Fe.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=_,r.ambient[2]=g;const T=r.hash;(T.directionalLength!==y||T.pointLength!==b||T.spotLength!==w||T.rectAreaLength!==S||T.hemiLength!==x||T.numDirectionalShadows!==F||T.numPointShadows!==D||T.numSpotShadows!==C||T.numSpotMaps!==L||T.numLightProbes!==I)&&(r.directional.length=y,r.spot.length=w,r.rectArea.length=S,r.point.length=b,r.hemi.length=x,r.directionalShadow.length=F,r.directionalShadowMap.length=F,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=F,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=C+L-O,r.spotLightMap.length=L,r.numSpotLightShadowsWithMaps=O,r.numLightProbes=I,T.directionalLength=y,T.pointLength=b,T.spotLength=w,T.rectAreaLength=S,T.hemiLength=x,T.numDirectionalShadows=F,T.numPointShadows=D,T.numSpotShadows=C,T.numSpotMaps=L,T.numLightProbes=I,r.version=zR++)}function m(h,v){let _=0,g=0,y=0,b=0,w=0;const S=v.matrixWorldInverse;for(let x=0,F=h.length;x<F;x++){const D=h[x];if(D.isDirectionalLight){const C=r.directional[_];C.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(S),_++}else if(D.isSpotLight){const C=r.spot[y];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(S),C.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(S),y++}else if(D.isRectAreaLight){const C=r.rectArea[b];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(S),f.identity(),c.copy(D.matrixWorld),c.premultiply(S),f.extractRotation(c),C.halfWidth.set(D.width*.5,0,0),C.halfHeight.set(0,D.height*.5,0),C.halfWidth.applyMatrix4(f),C.halfHeight.applyMatrix4(f),b++}else if(D.isPointLight){const C=r.point[g];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(S),g++}else if(D.isHemisphereLight){const C=r.hemi[w];C.direction.setFromMatrixPosition(D.matrixWorld),C.direction.transformDirection(S),w++}}}return{setup:p,setupView:m,state:r}}function $v(s){const e=new GR(s),i=[],r=[],l=[];function c(g){_.camera=g,i.length=0,r.length=0,l.length=0}function f(g){i.push(g)}function p(g){r.push(g)}function m(g){l.push(g)}function h(){e.setup(i)}function v(g){e.setupView(i,g)}const _={lightsArray:i,shadowsArray:r,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:_,setupLights:h,setupLightsView:v,pushLight:f,pushShadow:p,pushLightProbeGrid:m}}function VR(s){let e=new WeakMap;function i(l,c=0){const f=e.get(l);let p;return f===void 0?(p=new $v(s),e.set(l,[p])):c>=f.length?(p=new $v(s),f.push(p)):p=f[c],p}function r(){e=new WeakMap}return{get:i,dispose:r}}const kR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,XR=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],qR=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],e_=new hn,Wo=new oe,Kd=new oe;function YR(s,e,i){let r=new Y_;const l=new Tt,c=new Tt,f=new tn,p=new ob,m=new lb,h={},v=i.maxTextureSize,_={[nr]:Xn,[Xn]:nr,[pa]:pa},g=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:kR,fragmentShader:WR}),y=g.clone();y.defines.HORIZONTAL_PASS=1;const b=new ba;b.setAttribute("position",new Gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Wi(b,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zc;let x=this.type;this.render=function(O,I,T){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||O.length===0)return;this.type===KM&&(nt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=zc);const B=s.getRenderTarget(),j=s.getActiveCubeFace(),V=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending(ga),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const ue=x!==this.type;ue&&I.traverse(function(ge){ge.material&&(Array.isArray(ge.material)?ge.material.forEach(Z=>Z.needsUpdate=!0):ge.material.needsUpdate=!0)});for(let ge=0,Z=O.length;ge<Z;ge++){const z=O[ge],G=z.shadow;if(G===void 0){nt("WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;l.copy(G.mapSize);const ne=G.getFrameExtents();l.multiply(ne),c.copy(G.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/ne.x),l.x=c.x*ne.x,G.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/ne.y),l.y=c.y*ne.y,G.mapSize.y=c.y));const fe=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=fe,G.map===null||ue===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Xo){if(z.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Hi(l.x,l.y,{format:Ur,type:Sa,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),G.map.texture.name=z.name+".shadowMap",G.map.depthTexture=new Ps(l.x,l.y,Fi),G.map.depthTexture.name=z.name+".shadowMapDepth",G.map.depthTexture.format=ya,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Rn,G.map.depthTexture.magFilter=Rn}else z.isPointLight?(G.map=new ex(l.x),G.map.depthTexture=new tb(l.x,ki)):(G.map=new Hi(l.x,l.y),G.map.depthTexture=new Ps(l.x,l.y,ki)),G.map.depthTexture.name=z.name+".shadowMap",G.map.depthTexture.format=ya,this.type===zc?(G.map.depthTexture.compareFunction=fe?op:sp,G.map.depthTexture.minFilter=Nn,G.map.depthTexture.magFilter=Nn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Rn,G.map.depthTexture.magFilter=Rn);G.camera.updateProjectionMatrix()}const N=G.map.isWebGLCubeRenderTarget?6:1;for(let J=0;J<N;J++){if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,J),s.clear();else{J===0&&(s.setRenderTarget(G.map),s.clear());const he=G.getViewport(J);f.set(c.x*he.x,c.y*he.y,c.x*he.z,c.y*he.w),Y.viewport(f)}if(z.isPointLight){const he=G.camera,Te=G.matrix,Ee=z.distance||he.far;Ee!==he.far&&(he.far=Ee,he.updateProjectionMatrix()),Wo.setFromMatrixPosition(z.matrixWorld),he.position.copy(Wo),Kd.copy(he.position),Kd.add(XR[J]),he.up.copy(qR[J]),he.lookAt(Kd),he.updateMatrixWorld(),Te.makeTranslation(-Wo.x,-Wo.y,-Wo.z),e_.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),G._frustum.setFromProjectionMatrix(e_,he.coordinateSystem,he.reversedDepth)}else G.updateMatrices(z);r=G.getFrustum(),C(I,T,G.camera,z,this.type)}G.isPointLightShadow!==!0&&this.type===Xo&&F(G,T),G.needsUpdate=!1}x=this.type,S.needsUpdate=!1,s.setRenderTarget(B,j,V)};function F(O,I){const T=e.update(w);g.defines.VSM_SAMPLES!==O.blurSamples&&(g.defines.VSM_SAMPLES=O.blurSamples,y.defines.VSM_SAMPLES=O.blurSamples,g.needsUpdate=!0,y.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new Hi(l.x,l.y,{format:Ur,type:Sa})),g.uniforms.shadow_pass.value=O.map.depthTexture,g.uniforms.resolution.value=O.mapSize,g.uniforms.radius.value=O.radius,s.setRenderTarget(O.mapPass),s.clear(),s.renderBufferDirect(I,null,T,g,w,null),y.uniforms.shadow_pass.value=O.mapPass.texture,y.uniforms.resolution.value=O.mapSize,y.uniforms.radius.value=O.radius,s.setRenderTarget(O.map),s.clear(),s.renderBufferDirect(I,null,T,y,w,null)}function D(O,I,T,B){let j=null;const V=T.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(V!==void 0)j=V;else if(j=T.isPointLight===!0?m:p,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const Y=j.uuid,ue=I.uuid;let ge=h[Y];ge===void 0&&(ge={},h[Y]=ge);let Z=ge[ue];Z===void 0&&(Z=j.clone(),ge[ue]=Z,I.addEventListener("dispose",L)),j=Z}if(j.visible=I.visible,j.wireframe=I.wireframe,B===Xo?j.side=I.shadowSide!==null?I.shadowSide:I.side:j.side=I.shadowSide!==null?I.shadowSide:_[I.side],j.alphaMap=I.alphaMap,j.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,j.map=I.map,j.clipShadows=I.clipShadows,j.clippingPlanes=I.clippingPlanes,j.clipIntersection=I.clipIntersection,j.displacementMap=I.displacementMap,j.displacementScale=I.displacementScale,j.displacementBias=I.displacementBias,j.wireframeLinewidth=I.wireframeLinewidth,j.linewidth=I.linewidth,T.isPointLight===!0&&j.isMeshDistanceMaterial===!0){const Y=s.properties.get(j);Y.light=T}return j}function C(O,I,T,B,j){if(O.visible===!1)return;if(O.layers.test(I.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&j===Xo)&&(!O.frustumCulled||r.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,O.matrixWorld);const ue=e.update(O),ge=O.material;if(Array.isArray(ge)){const Z=ue.groups;for(let z=0,G=Z.length;z<G;z++){const ne=Z[z],fe=ge[ne.materialIndex];if(fe&&fe.visible){const N=D(O,fe,B,j);O.onBeforeShadow(s,O,I,T,ue,N,ne),s.renderBufferDirect(T,null,ue,N,O,ne),O.onAfterShadow(s,O,I,T,ue,N,ne)}}}else if(ge.visible){const Z=D(O,ge,B,j);O.onBeforeShadow(s,O,I,T,ue,Z,null),s.renderBufferDirect(T,null,ue,Z,O,null),O.onAfterShadow(s,O,I,T,ue,Z,null)}}const Y=O.children;for(let ue=0,ge=Y.length;ue<ge;ue++)C(Y[ue],I,T,B,j)}function L(O){O.target.removeEventListener("dispose",L);for(const T in h){const B=h[T],j=O.target.uuid;j in B&&(B[j].dispose(),delete B[j])}}}function jR(s,e){function i(){let W=!1;const De=new tn;let xe=null;const Le=new tn(0,0,0,0);return{setMask:function(Oe){xe!==Oe&&!W&&(s.colorMask(Oe,Oe,Oe,Oe),xe=Oe)},setLocked:function(Oe){W=Oe},setClear:function(Oe,be,qe,ke,wt){wt===!0&&(Oe*=ke,be*=ke,qe*=ke),De.set(Oe,be,qe,ke),Le.equals(De)===!1&&(s.clearColor(Oe,be,qe,ke),Le.copy(De))},reset:function(){W=!1,xe=null,Le.set(-1,0,0,0)}}}function r(){let W=!1,De=!1,xe=null,Le=null,Oe=null;return{setReversed:function(be){if(De!==be){const qe=e.get("EXT_clip_control");be?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),De=be;const ke=Oe;Oe=null,this.setClear(ke)}},getReversed:function(){return De},setTest:function(be){be?Se(s.DEPTH_TEST):Ke(s.DEPTH_TEST)},setMask:function(be){xe!==be&&!W&&(s.depthMask(be),xe=be)},setFunc:function(be){if(De&&(be=wE[be]),Le!==be){switch(be){case th:s.depthFunc(s.NEVER);break;case nh:s.depthFunc(s.ALWAYS);break;case ih:s.depthFunc(s.LESS);break;case Ls:s.depthFunc(s.LEQUAL);break;case ah:s.depthFunc(s.EQUAL);break;case rh:s.depthFunc(s.GEQUAL);break;case sh:s.depthFunc(s.GREATER);break;case oh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Le=be}},setLocked:function(be){W=be},setClear:function(be){Oe!==be&&(Oe=be,De&&(be=1-be),s.clearDepth(be))},reset:function(){W=!1,xe=null,Le=null,Oe=null,De=!1}}}function l(){let W=!1,De=null,xe=null,Le=null,Oe=null,be=null,qe=null,ke=null,wt=null;return{setTest:function(ot){W||(ot?Se(s.STENCIL_TEST):Ke(s.STENCIL_TEST))},setMask:function(ot){De!==ot&&!W&&(s.stencilMask(ot),De=ot)},setFunc:function(ot,qt,Mn){(xe!==ot||Le!==qt||Oe!==Mn)&&(s.stencilFunc(ot,qt,Mn),xe=ot,Le=qt,Oe=Mn)},setOp:function(ot,qt,Mn){(be!==ot||qe!==qt||ke!==Mn)&&(s.stencilOp(ot,qt,Mn),be=ot,qe=qt,ke=Mn)},setLocked:function(ot){W=ot},setClear:function(ot){wt!==ot&&(s.clearStencil(ot),wt=ot)},reset:function(){W=!1,De=null,xe=null,Le=null,Oe=null,be=null,qe=null,ke=null,wt=null}}}const c=new i,f=new r,p=new l,m=new WeakMap,h=new WeakMap;let v={},_={},g={},y=new WeakMap,b=[],w=null,S=!1,x=null,F=null,D=null,C=null,L=null,O=null,I=null,T=new Nt(0,0,0),B=0,j=!1,V=null,Y=null,ue=null,ge=null,Z=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ne=0;const fe=s.getParameter(s.VERSION);fe.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(fe)[1]),G=ne>=1):fe.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(fe)[1]),G=ne>=2);let N=null,J={};const he=s.getParameter(s.SCISSOR_BOX),Te=s.getParameter(s.VIEWPORT),Ee=new tn().fromArray(he),Be=new tn().fromArray(Te);function te(W,De,xe,Le){const Oe=new Uint8Array(4),be=s.createTexture();s.bindTexture(W,be),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qe=0;qe<xe;qe++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(De,0,s.RGBA,1,1,Le,0,s.RGBA,s.UNSIGNED_BYTE,Oe):s.texImage2D(De+qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Oe);return be}const Ae={};Ae[s.TEXTURE_2D]=te(s.TEXTURE_2D,s.TEXTURE_2D,1),Ae[s.TEXTURE_CUBE_MAP]=te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[s.TEXTURE_2D_ARRAY]=te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ae[s.TEXTURE_3D]=te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),p.setClear(0),Se(s.DEPTH_TEST),f.setFunc(Ls),Rt(!1),nn(iv),Se(s.CULL_FACE),Mt(ga);function Se(W){v[W]!==!0&&(s.enable(W),v[W]=!0)}function Ke(W){v[W]!==!1&&(s.disable(W),v[W]=!1)}function it(W,De){return g[W]!==De?(s.bindFramebuffer(W,De),g[W]=De,W===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=De),W===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=De),!0):!1}function Qe(W,De){let xe=b,Le=!1;if(W){xe=y.get(De),xe===void 0&&(xe=[],y.set(De,xe));const Oe=W.textures;if(xe.length!==Oe.length||xe[0]!==s.COLOR_ATTACHMENT0){for(let be=0,qe=Oe.length;be<qe;be++)xe[be]=s.COLOR_ATTACHMENT0+be;xe.length=Oe.length,Le=!0}}else xe[0]!==s.BACK&&(xe[0]=s.BACK,Le=!0);Le&&s.drawBuffers(xe)}function Xt(W){return w!==W?(s.useProgram(W),w=W,!0):!1}const ut={[Ar]:s.FUNC_ADD,[JM]:s.FUNC_SUBTRACT,[$M]:s.FUNC_REVERSE_SUBTRACT};ut[eE]=s.MIN,ut[tE]=s.MAX;const At={[nE]:s.ZERO,[iE]:s.ONE,[aE]:s.SRC_COLOR,[$d]:s.SRC_ALPHA,[uE]:s.SRC_ALPHA_SATURATE,[lE]:s.DST_COLOR,[sE]:s.DST_ALPHA,[rE]:s.ONE_MINUS_SRC_COLOR,[eh]:s.ONE_MINUS_SRC_ALPHA,[cE]:s.ONE_MINUS_DST_COLOR,[oE]:s.ONE_MINUS_DST_ALPHA,[fE]:s.CONSTANT_COLOR,[dE]:s.ONE_MINUS_CONSTANT_COLOR,[hE]:s.CONSTANT_ALPHA,[pE]:s.ONE_MINUS_CONSTANT_ALPHA};function Mt(W,De,xe,Le,Oe,be,qe,ke,wt,ot){if(W===ga){S===!0&&(Ke(s.BLEND),S=!1);return}if(S===!1&&(Se(s.BLEND),S=!0),W!==QM){if(W!==x||ot!==j){if((F!==Ar||L!==Ar)&&(s.blendEquation(s.FUNC_ADD),F=Ar,L=Ar),ot)switch(W){case ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case av:s.blendFunc(s.ONE,s.ONE);break;case rv:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sv:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Et("WebGLState: Invalid blending: ",W);break}else switch(W){case ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case av:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case rv:Et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sv:Et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Et("WebGLState: Invalid blending: ",W);break}D=null,C=null,O=null,I=null,T.set(0,0,0),B=0,x=W,j=ot}return}Oe=Oe||De,be=be||xe,qe=qe||Le,(De!==F||Oe!==L)&&(s.blendEquationSeparate(ut[De],ut[Oe]),F=De,L=Oe),(xe!==D||Le!==C||be!==O||qe!==I)&&(s.blendFuncSeparate(At[xe],At[Le],At[be],At[qe]),D=xe,C=Le,O=be,I=qe),(ke.equals(T)===!1||wt!==B)&&(s.blendColor(ke.r,ke.g,ke.b,wt),T.copy(ke),B=wt),x=W,j=!1}function _t(W,De){W.side===pa?Ke(s.CULL_FACE):Se(s.CULL_FACE);let xe=W.side===Xn;De&&(xe=!xe),Rt(xe),W.blending===ws&&W.transparent===!1?Mt(ga):Mt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),f.setFunc(W.depthFunc),f.setTest(W.depthTest),f.setMask(W.depthWrite),c.setMask(W.colorWrite);const Le=W.stencilWrite;p.setTest(Le),Le&&(p.setMask(W.stencilWriteMask),p.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),p.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ln(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Se(s.SAMPLE_ALPHA_TO_COVERAGE):Ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(W){V!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),V=W)}function nn(W){W!==jM?(Se(s.CULL_FACE),W!==Y&&(W===iv?s.cullFace(s.BACK):W===ZM?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ke(s.CULL_FACE),Y=W}function an(W){W!==ue&&(G&&s.lineWidth(W),ue=W)}function ln(W,De,xe){W?(Se(s.POLYGON_OFFSET_FILL),(ge!==De||Z!==xe)&&(ge=De,Z=xe,f.getReversed()&&(De=-De),s.polygonOffset(De,xe))):Ke(s.POLYGON_OFFSET_FILL)}function Gt(W){W?Se(s.SCISSOR_TEST):Ke(s.SCISSOR_TEST)}function Jt(W){W===void 0&&(W=s.TEXTURE0+z-1),N!==W&&(s.activeTexture(W),N=W)}function q(W,De,xe){xe===void 0&&(N===null?xe=s.TEXTURE0+z-1:xe=N);let Le=J[xe];Le===void 0&&(Le={type:void 0,texture:void 0},J[xe]=Le),(Le.type!==W||Le.texture!==De)&&(N!==xe&&(s.activeTexture(xe),N=xe),s.bindTexture(W,De||Ae[W]),Le.type=W,Le.texture=De)}function Cn(){const W=J[N];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Ct(){try{s.compressedTexImage2D(...arguments)}catch(W){Et("WebGLState:",W)}}function P(){try{s.compressedTexImage3D(...arguments)}catch(W){Et("WebGLState:",W)}}function E(){try{s.texSubImage2D(...arguments)}catch(W){Et("WebGLState:",W)}}function K(){try{s.texSubImage3D(...arguments)}catch(W){Et("WebGLState:",W)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(W){Et("WebGLState:",W)}}function me(){try{s.compressedTexSubImage3D(...arguments)}catch(W){Et("WebGLState:",W)}}function Re(){try{s.texStorage2D(...arguments)}catch(W){Et("WebGLState:",W)}}function Ue(){try{s.texStorage3D(...arguments)}catch(W){Et("WebGLState:",W)}}function pe(){try{s.texImage2D(...arguments)}catch(W){Et("WebGLState:",W)}}function ve(){try{s.texImage3D(...arguments)}catch(W){Et("WebGLState:",W)}}function Ce(W){return _[W]!==void 0?_[W]:s.getParameter(W)}function Xe(W,De){_[W]!==De&&(s.pixelStorei(W,De),_[W]=De)}function we(W){Ee.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),Ee.copy(W))}function Ne(W){Be.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),Be.copy(W))}function je(W,De){let xe=h.get(De);xe===void 0&&(xe=new WeakMap,h.set(De,xe));let Le=xe.get(W);Le===void 0&&(Le=s.getUniformBlockIndex(De,W.name),xe.set(W,Le))}function Je(W,De){const Le=h.get(De).get(W);m.get(De)!==Le&&(s.uniformBlockBinding(De,Le,W.__bindingPointIndex),m.set(De,Le))}function at(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),f.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),v={},_={},N=null,J={},g={},y=new WeakMap,b=[],w=null,S=!1,x=null,F=null,D=null,C=null,L=null,O=null,I=null,T=new Nt(0,0,0),B=0,j=!1,V=null,Y=null,ue=null,ge=null,Z=null,Ee.set(0,0,s.canvas.width,s.canvas.height),Be.set(0,0,s.canvas.width,s.canvas.height),c.reset(),f.reset(),p.reset()}return{buffers:{color:c,depth:f,stencil:p},enable:Se,disable:Ke,bindFramebuffer:it,drawBuffers:Qe,useProgram:Xt,setBlending:Mt,setMaterial:_t,setFlipSided:Rt,setCullFace:nn,setLineWidth:an,setPolygonOffset:ln,setScissorTest:Gt,activeTexture:Jt,bindTexture:q,unbindTexture:Cn,compressedTexImage2D:Ct,compressedTexImage3D:P,texImage2D:pe,texImage3D:ve,pixelStorei:Xe,getParameter:Ce,updateUBOMapping:je,uniformBlockBinding:Je,texStorage2D:Re,texStorage3D:Ue,texSubImage2D:E,texSubImage3D:K,compressedTexSubImage2D:$,compressedTexSubImage3D:me,scissor:we,viewport:Ne,reset:at}}function ZR(s,e,i,r,l,c,f){const p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Tt,v=new WeakMap,_=new Set;let g;const y=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(P,E){return b?new OffscreenCanvas(P,E):Jc("canvas")}function S(P,E,K){let $=1;const me=Ct(P);if((me.width>K||me.height>K)&&($=K/Math.max(me.width,me.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Re=Math.floor($*me.width),Ue=Math.floor($*me.height);g===void 0&&(g=w(Re,Ue));const pe=E?w(Re,Ue):g;return pe.width=Re,pe.height=Ue,pe.getContext("2d").drawImage(P,0,0,Re,Ue),nt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Re+"x"+Ue+")."),pe}else return"data"in P&&nt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),P;return P}function x(P){return P.generateMipmaps}function F(P){s.generateMipmap(P)}function D(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(P,E,K,$,me,Re=!1){if(P!==null){if(s[P]!==void 0)return s[P];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ue;$&&(Ue=e.get("EXT_texture_norm16"),Ue||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=E;if(E===s.RED&&(K===s.FLOAT&&(pe=s.R32F),K===s.HALF_FLOAT&&(pe=s.R16F),K===s.UNSIGNED_BYTE&&(pe=s.R8),K===s.UNSIGNED_SHORT&&Ue&&(pe=Ue.R16_EXT),K===s.SHORT&&Ue&&(pe=Ue.R16_SNORM_EXT)),E===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(pe=s.R8UI),K===s.UNSIGNED_SHORT&&(pe=s.R16UI),K===s.UNSIGNED_INT&&(pe=s.R32UI),K===s.BYTE&&(pe=s.R8I),K===s.SHORT&&(pe=s.R16I),K===s.INT&&(pe=s.R32I)),E===s.RG&&(K===s.FLOAT&&(pe=s.RG32F),K===s.HALF_FLOAT&&(pe=s.RG16F),K===s.UNSIGNED_BYTE&&(pe=s.RG8),K===s.UNSIGNED_SHORT&&Ue&&(pe=Ue.RG16_EXT),K===s.SHORT&&Ue&&(pe=Ue.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(pe=s.RG8UI),K===s.UNSIGNED_SHORT&&(pe=s.RG16UI),K===s.UNSIGNED_INT&&(pe=s.RG32UI),K===s.BYTE&&(pe=s.RG8I),K===s.SHORT&&(pe=s.RG16I),K===s.INT&&(pe=s.RG32I)),E===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),K===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),K===s.UNSIGNED_INT&&(pe=s.RGB32UI),K===s.BYTE&&(pe=s.RGB8I),K===s.SHORT&&(pe=s.RGB16I),K===s.INT&&(pe=s.RGB32I)),E===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),K===s.UNSIGNED_INT&&(pe=s.RGBA32UI),K===s.BYTE&&(pe=s.RGBA8I),K===s.SHORT&&(pe=s.RGBA16I),K===s.INT&&(pe=s.RGBA32I)),E===s.RGB&&(K===s.UNSIGNED_SHORT&&Ue&&(pe=Ue.RGB16_EXT),K===s.SHORT&&Ue&&(pe=Ue.RGB16_SNORM_EXT),K===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(pe=s.R11F_G11F_B10F)),E===s.RGBA){const ve=Re?Kc:xt.getTransfer(me);K===s.FLOAT&&(pe=s.RGBA32F),K===s.HALF_FLOAT&&(pe=s.RGBA16F),K===s.UNSIGNED_BYTE&&(pe=ve===It?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT&&Ue&&(pe=Ue.RGBA16_EXT),K===s.SHORT&&Ue&&(pe=Ue.RGBA16_SNORM_EXT),K===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function L(P,E){let K;return P?E===null||E===ki||E===Zo?K=s.DEPTH24_STENCIL8:E===Fi?K=s.DEPTH32F_STENCIL8:E===jo&&(K=s.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ki||E===Zo?K=s.DEPTH_COMPONENT24:E===Fi?K=s.DEPTH_COMPONENT32F:E===jo&&(K=s.DEPTH_COMPONENT16),K}function O(P,E){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Rn&&P.minFilter!==Nn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function I(P){const E=P.target;E.removeEventListener("dispose",I),B(E),E.isVideoTexture&&v.delete(E),E.isHTMLTexture&&_.delete(E)}function T(P){const E=P.target;E.removeEventListener("dispose",T),V(E)}function B(P){const E=r.get(P);if(E.__webglInit===void 0)return;const K=P.source,$=y.get(K);if($){const me=$[E.__cacheKey];me.usedTimes--,me.usedTimes===0&&j(P),Object.keys($).length===0&&y.delete(K)}r.remove(P)}function j(P){const E=r.get(P);s.deleteTexture(E.__webglTexture);const K=P.source,$=y.get(K);delete $[E.__cacheKey],f.memory.textures--}function V(P){const E=r.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),r.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(E.__webglFramebuffer[$]))for(let me=0;me<E.__webglFramebuffer[$].length;me++)s.deleteFramebuffer(E.__webglFramebuffer[$][me]);else s.deleteFramebuffer(E.__webglFramebuffer[$]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[$])}else{if(Array.isArray(E.__webglFramebuffer))for(let $=0;$<E.__webglFramebuffer.length;$++)s.deleteFramebuffer(E.__webglFramebuffer[$]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let $=0;$<E.__webglColorRenderbuffer.length;$++)E.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[$]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const K=P.textures;for(let $=0,me=K.length;$<me;$++){const Re=r.get(K[$]);Re.__webglTexture&&(s.deleteTexture(Re.__webglTexture),f.memory.textures--),r.remove(K[$])}r.remove(P)}let Y=0;function ue(){Y=0}function ge(){return Y}function Z(P){Y=P}function z(){const P=Y;return P>=l.maxTextures&&nt("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),Y+=1,P}function G(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ne(P,E){const K=r.get(P);if(P.isVideoTexture&&q(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){const $=P.image;if($===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ke(K,P,E);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+E)}function fe(P,E){const K=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){Ke(K,P,E);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+E)}function N(P,E){const K=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){Ke(K,P,E);return}i.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+E)}function J(P,E){const K=r.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&K.__version!==P.version){it(K,P,E);return}i.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+E)}const he={[lh]:s.REPEAT,[ma]:s.CLAMP_TO_EDGE,[ch]:s.MIRRORED_REPEAT},Te={[Rn]:s.NEAREST,[vE]:s.NEAREST_MIPMAP_NEAREST,[hc]:s.NEAREST_MIPMAP_LINEAR,[Nn]:s.LINEAR,[Sd]:s.LINEAR_MIPMAP_NEAREST,[Cr]:s.LINEAR_MIPMAP_LINEAR},Ee={[SE]:s.NEVER,[TE]:s.ALWAYS,[yE]:s.LESS,[sp]:s.LEQUAL,[ME]:s.EQUAL,[op]:s.GEQUAL,[EE]:s.GREATER,[bE]:s.NOTEQUAL};function Be(P,E){if(E.type===Fi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Nn||E.magFilter===Sd||E.magFilter===hc||E.magFilter===Cr||E.minFilter===Nn||E.minFilter===Sd||E.minFilter===hc||E.minFilter===Cr)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,he[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,he[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,he[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Te[E.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Te[E.minFilter]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Ee[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Rn||E.minFilter!==hc&&E.minFilter!==Cr||E.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,l.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function te(P,E){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",I));const $=E.source;let me=y.get($);me===void 0&&(me={},y.set($,me));const Re=G(E);if(Re!==P.__cacheKey){me[Re]===void 0&&(me[Re]={texture:s.createTexture(),usedTimes:0},f.memory.textures++,K=!0),me[Re].usedTimes++;const Ue=me[P.__cacheKey];Ue!==void 0&&(me[P.__cacheKey].usedTimes--,Ue.usedTimes===0&&j(E)),P.__cacheKey=Re,P.__webglTexture=me[Re].texture}return K}function Ae(P,E,K){return Math.floor(Math.floor(P/K)/E)}function Se(P,E,K,$){const Re=P.updateRanges;if(Re.length===0)i.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,K,$,E.data);else{Re.sort((Xe,we)=>Xe.start-we.start);let Ue=0;for(let Xe=1;Xe<Re.length;Xe++){const we=Re[Ue],Ne=Re[Xe],je=we.start+we.count,Je=Ae(Ne.start,E.width,4),at=Ae(we.start,E.width,4);Ne.start<=je+1&&Je===at&&Ae(Ne.start+Ne.count-1,E.width,4)===Je?we.count=Math.max(we.count,Ne.start+Ne.count-we.start):(++Ue,Re[Ue]=Ne)}Re.length=Ue+1;const pe=i.getParameter(s.UNPACK_ROW_LENGTH),ve=i.getParameter(s.UNPACK_SKIP_PIXELS),Ce=i.getParameter(s.UNPACK_SKIP_ROWS);i.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Xe=0,we=Re.length;Xe<we;Xe++){const Ne=Re[Xe],je=Math.floor(Ne.start/4),Je=Math.ceil(Ne.count/4),at=je%E.width,W=Math.floor(je/E.width),De=Je,xe=1;i.pixelStorei(s.UNPACK_SKIP_PIXELS,at),i.pixelStorei(s.UNPACK_SKIP_ROWS,W),i.texSubImage2D(s.TEXTURE_2D,0,at,W,De,xe,K,$,E.data)}P.clearUpdateRanges(),i.pixelStorei(s.UNPACK_ROW_LENGTH,pe),i.pixelStorei(s.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(s.UNPACK_SKIP_ROWS,Ce)}}function Ke(P,E,K){let $=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&($=s.TEXTURE_3D);const me=te(P,E),Re=E.source;i.bindTexture($,P.__webglTexture,s.TEXTURE0+K);const Ue=r.get(Re);if(Re.version!==Ue.__version||me===!0){if(i.activeTexture(s.TEXTURE0+K),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const xe=xt.getPrimaries(xt.workingColorSpace),Le=E.colorSpace===er?null:xt.getPrimaries(E.colorSpace),Oe=E.colorSpace===er||xe===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}i.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let ve=S(E.image,!1,l.maxTextureSize);ve=Cn(E,ve);const Ce=c.convert(E.format,E.colorSpace),Xe=c.convert(E.type);let we=C(E.internalFormat,Ce,Xe,E.normalized,E.colorSpace,E.isVideoTexture);Be($,E);let Ne;const je=E.mipmaps,Je=E.isVideoTexture!==!0,at=Ue.__version===void 0||me===!0,W=Re.dataReady,De=O(E,ve);if(E.isDepthTexture)we=L(E.format===wr,E.type),at&&(Je?i.texStorage2D(s.TEXTURE_2D,1,we,ve.width,ve.height):i.texImage2D(s.TEXTURE_2D,0,we,ve.width,ve.height,0,Ce,Xe,null));else if(E.isDataTexture)if(je.length>0){Je&&at&&i.texStorage2D(s.TEXTURE_2D,De,we,je[0].width,je[0].height);for(let xe=0,Le=je.length;xe<Le;xe++)Ne=je[xe],Je?W&&i.texSubImage2D(s.TEXTURE_2D,xe,0,0,Ne.width,Ne.height,Ce,Xe,Ne.data):i.texImage2D(s.TEXTURE_2D,xe,we,Ne.width,Ne.height,0,Ce,Xe,Ne.data);E.generateMipmaps=!1}else Je?(at&&i.texStorage2D(s.TEXTURE_2D,De,we,ve.width,ve.height),W&&Se(E,ve,Ce,Xe)):i.texImage2D(s.TEXTURE_2D,0,we,ve.width,ve.height,0,Ce,Xe,ve.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Je&&at&&i.texStorage3D(s.TEXTURE_2D_ARRAY,De,we,je[0].width,je[0].height,ve.depth);for(let xe=0,Le=je.length;xe<Le;xe++)if(Ne=je[xe],E.format!==Ti)if(Ce!==null)if(Je){if(W)if(E.layerUpdates.size>0){const Oe=Uv(Ne.width,Ne.height,E.format,E.type);for(const be of E.layerUpdates){const qe=Ne.data.subarray(be*Oe/Ne.data.BYTES_PER_ELEMENT,(be+1)*Oe/Ne.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,be,Ne.width,Ne.height,1,Ce,qe)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,Ne.width,Ne.height,ve.depth,Ce,Ne.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,xe,we,Ne.width,Ne.height,ve.depth,0,Ne.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?W&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,Ne.width,Ne.height,ve.depth,Ce,Xe,Ne.data):i.texImage3D(s.TEXTURE_2D_ARRAY,xe,we,Ne.width,Ne.height,ve.depth,0,Ce,Xe,Ne.data)}else{Je&&at&&i.texStorage2D(s.TEXTURE_2D,De,we,je[0].width,je[0].height);for(let xe=0,Le=je.length;xe<Le;xe++)Ne=je[xe],E.format!==Ti?Ce!==null?Je?W&&i.compressedTexSubImage2D(s.TEXTURE_2D,xe,0,0,Ne.width,Ne.height,Ce,Ne.data):i.compressedTexImage2D(s.TEXTURE_2D,xe,we,Ne.width,Ne.height,0,Ne.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?W&&i.texSubImage2D(s.TEXTURE_2D,xe,0,0,Ne.width,Ne.height,Ce,Xe,Ne.data):i.texImage2D(s.TEXTURE_2D,xe,we,Ne.width,Ne.height,0,Ce,Xe,Ne.data)}else if(E.isDataArrayTexture)if(Je){if(at&&i.texStorage3D(s.TEXTURE_2D_ARRAY,De,we,ve.width,ve.height,ve.depth),W)if(E.layerUpdates.size>0){const xe=Uv(ve.width,ve.height,E.format,E.type);for(const Le of E.layerUpdates){const Oe=ve.data.subarray(Le*xe/ve.data.BYTES_PER_ELEMENT,(Le+1)*xe/ve.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Le,ve.width,ve.height,1,Ce,Xe,Oe)}E.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ce,Xe,ve.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,we,ve.width,ve.height,ve.depth,0,Ce,Xe,ve.data);else if(E.isData3DTexture)Je?(at&&i.texStorage3D(s.TEXTURE_3D,De,we,ve.width,ve.height,ve.depth),W&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ce,Xe,ve.data)):i.texImage3D(s.TEXTURE_3D,0,we,ve.width,ve.height,ve.depth,0,Ce,Xe,ve.data);else if(E.isFramebufferTexture){if(at)if(Je)i.texStorage2D(s.TEXTURE_2D,De,we,ve.width,ve.height);else{let xe=ve.width,Le=ve.height;for(let Oe=0;Oe<De;Oe++)i.texImage2D(s.TEXTURE_2D,Oe,we,xe,Le,0,Ce,Xe,null),xe>>=1,Le>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){const xe=s.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),ve.parentNode!==xe){xe.appendChild(ve),_.add(E),xe.onpaint=Le=>{const Oe=Le.changedElements;for(const be of _)Oe.includes(be.image)&&(be.needsUpdate=!0)},xe.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ve);else{const Oe=s.RGBA,be=s.RGBA,qe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Oe,be,qe,ve)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(je.length>0){if(Je&&at){const xe=Ct(je[0]);i.texStorage2D(s.TEXTURE_2D,De,we,xe.width,xe.height)}for(let xe=0,Le=je.length;xe<Le;xe++)Ne=je[xe],Je?W&&i.texSubImage2D(s.TEXTURE_2D,xe,0,0,Ce,Xe,Ne):i.texImage2D(s.TEXTURE_2D,xe,we,Ce,Xe,Ne);E.generateMipmaps=!1}else if(Je){if(at){const xe=Ct(ve);i.texStorage2D(s.TEXTURE_2D,De,we,xe.width,xe.height)}W&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce,Xe,ve)}else i.texImage2D(s.TEXTURE_2D,0,we,Ce,Xe,ve);x(E)&&F($),Ue.__version=Re.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function it(P,E,K){if(E.image.length!==6)return;const $=te(P,E),me=E.source;i.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+K);const Re=r.get(me);if(me.version!==Re.__version||$===!0){i.activeTexture(s.TEXTURE0+K);const Ue=xt.getPrimaries(xt.workingColorSpace),pe=E.colorSpace===er?null:xt.getPrimaries(E.colorSpace),ve=E.colorSpace===er||Ue===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Ce=E.isCompressedTexture||E.image[0].isCompressedTexture,Xe=E.image[0]&&E.image[0].isDataTexture,we=[];for(let be=0;be<6;be++)!Ce&&!Xe?we[be]=S(E.image[be],!0,l.maxCubemapSize):we[be]=Xe?E.image[be].image:E.image[be],we[be]=Cn(E,we[be]);const Ne=we[0],je=c.convert(E.format,E.colorSpace),Je=c.convert(E.type),at=C(E.internalFormat,je,Je,E.normalized,E.colorSpace),W=E.isVideoTexture!==!0,De=Re.__version===void 0||$===!0,xe=me.dataReady;let Le=O(E,Ne);Be(s.TEXTURE_CUBE_MAP,E);let Oe;if(Ce){W&&De&&i.texStorage2D(s.TEXTURE_CUBE_MAP,Le,at,Ne.width,Ne.height);for(let be=0;be<6;be++){Oe=we[be].mipmaps;for(let qe=0;qe<Oe.length;qe++){const ke=Oe[qe];E.format!==Ti?je!==null?W?xe&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,0,0,ke.width,ke.height,je,ke.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,at,ke.width,ke.height,0,ke.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?xe&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,0,0,ke.width,ke.height,je,Je,ke.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,at,ke.width,ke.height,0,je,Je,ke.data)}}}else{if(Oe=E.mipmaps,W&&De){Oe.length>0&&Le++;const be=Ct(we[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,Le,at,be.width,be.height)}for(let be=0;be<6;be++)if(Xe){W?xe&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,we[be].width,we[be].height,je,Je,we[be].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,at,we[be].width,we[be].height,0,je,Je,we[be].data);for(let qe=0;qe<Oe.length;qe++){const wt=Oe[qe].image[be].image;W?xe&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,0,0,wt.width,wt.height,je,Je,wt.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,at,wt.width,wt.height,0,je,Je,wt.data)}}else{W?xe&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,je,Je,we[be]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,at,je,Je,we[be]);for(let qe=0;qe<Oe.length;qe++){const ke=Oe[qe];W?xe&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,0,0,je,Je,ke.image[be]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,at,je,Je,ke.image[be])}}}x(E)&&F(s.TEXTURE_CUBE_MAP),Re.__version=me.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Qe(P,E,K,$,me,Re){const Ue=c.convert(K.format,K.colorSpace),pe=c.convert(K.type),ve=C(K.internalFormat,Ue,pe,K.normalized,K.colorSpace),Ce=r.get(E),Xe=r.get(K);if(Xe.__renderTarget=E,!Ce.__hasExternalTextures){const we=Math.max(1,E.width>>Re),Ne=Math.max(1,E.height>>Re);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?i.texImage3D(me,Re,ve,we,Ne,E.depth,0,Ue,pe,null):i.texImage2D(me,Re,ve,we,Ne,0,Ue,pe,null)}i.bindFramebuffer(s.FRAMEBUFFER,P),Jt(E)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,me,Xe.__webglTexture,0,Gt(E)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,me,Xe.__webglTexture,Re),i.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(P,E,K){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){const $=E.depthTexture,me=$&&$.isDepthTexture?$.type:null,Re=L(E.stencilBuffer,me),Ue=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Jt(E)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Gt(E),Re,E.width,E.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt(E),Re,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Re,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ue,s.RENDERBUFFER,P)}else{const $=E.textures;for(let me=0;me<$.length;me++){const Re=$[me],Ue=c.convert(Re.format,Re.colorSpace),pe=c.convert(Re.type),ve=C(Re.internalFormat,Ue,pe,Re.normalized,Re.colorSpace);Jt(E)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Gt(E),ve,E.width,E.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt(E),ve,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ve,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ut(P,E,K){const $=E.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=r.get(E.depthTexture);if(me.__renderTarget=E,(!me.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),$){if(me.__webglInit===void 0&&(me.__webglInit=!0,E.depthTexture.addEventListener("dispose",I)),me.__webglTexture===void 0){me.__webglTexture=s.createTexture(),i.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),Be(s.TEXTURE_CUBE_MAP,E.depthTexture);const Ce=c.convert(E.depthTexture.format),Xe=c.convert(E.depthTexture.type);let we;E.depthTexture.format===ya?we=s.DEPTH_COMPONENT24:E.depthTexture.format===wr&&(we=s.DEPTH24_STENCIL8);for(let Ne=0;Ne<6;Ne++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,E.width,E.height,0,Ce,Xe,null)}}else ne(E.depthTexture,0);const Re=me.__webglTexture,Ue=Gt(E),pe=$?s.TEXTURE_CUBE_MAP_POSITIVE_X+K:s.TEXTURE_2D,ve=E.depthTexture.format===wr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===ya)Jt(E)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,pe,Re,0,Ue):s.framebufferTexture2D(s.FRAMEBUFFER,ve,pe,Re,0);else if(E.depthTexture.format===wr)Jt(E)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,pe,Re,0,Ue):s.framebufferTexture2D(s.FRAMEBUFFER,ve,pe,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(P){const E=r.get(P),K=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),$){const me=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,$.removeEventListener("dispose",me)};$.addEventListener("dispose",me),E.__depthDisposeCallback=me}E.__boundDepthTexture=$}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(K)for(let $=0;$<6;$++)ut(E.__webglFramebuffer[$],P,$);else{const $=P.texture.mipmaps;$&&$.length>0?ut(E.__webglFramebuffer[0],P,0):ut(E.__webglFramebuffer,P,0)}else if(K){E.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(i.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[$]),E.__webglDepthbuffer[$]===void 0)E.__webglDepthbuffer[$]=s.createRenderbuffer(),Xt(E.__webglDepthbuffer[$],P,!1);else{const me=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=E.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Re)}}else{const $=P.texture.mipmaps;if($&&$.length>0?i.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Xt(E.__webglDepthbuffer,P,!1);else{const me=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Re)}}i.bindFramebuffer(s.FRAMEBUFFER,null)}function Mt(P,E,K){const $=r.get(P);E!==void 0&&Qe($.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&At(P)}function _t(P){const E=P.texture,K=r.get(P),$=r.get(E);P.addEventListener("dispose",T);const me=P.textures,Re=P.isWebGLCubeRenderTarget===!0,Ue=me.length>1;if(Ue||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=E.version,f.memory.textures++),Re){K.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer[pe]=[];for(let ve=0;ve<E.mipmaps.length;ve++)K.__webglFramebuffer[pe][ve]=s.createFramebuffer()}else K.__webglFramebuffer[pe]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer=[];for(let pe=0;pe<E.mipmaps.length;pe++)K.__webglFramebuffer[pe]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Ue)for(let pe=0,ve=me.length;pe<ve;pe++){const Ce=r.get(me[pe]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=s.createTexture(),f.memory.textures++)}if(P.samples>0&&Jt(P)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let pe=0;pe<me.length;pe++){const ve=me[pe];K.__webglColorRenderbuffer[pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[pe]);const Ce=c.convert(ve.format,ve.colorSpace),Xe=c.convert(ve.type),we=C(ve.internalFormat,Ce,Xe,ve.normalized,ve.colorSpace,P.isXRRenderTarget===!0),Ne=Gt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,we,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,K.__webglColorRenderbuffer[pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),Xt(K.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Re){i.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Be(s.TEXTURE_CUBE_MAP,E);for(let pe=0;pe<6;pe++)if(E.mipmaps&&E.mipmaps.length>0)for(let ve=0;ve<E.mipmaps.length;ve++)Qe(K.__webglFramebuffer[pe][ve],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ve);else Qe(K.__webglFramebuffer[pe],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);x(E)&&F(s.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ue){for(let pe=0,ve=me.length;pe<ve;pe++){const Ce=me[pe],Xe=r.get(Ce);let we=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(we=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(we,Xe.__webglTexture),Be(we,Ce),Qe(K.__webglFramebuffer,P,Ce,s.COLOR_ATTACHMENT0+pe,we,0),x(Ce)&&F(we)}i.unbindTexture()}else{let pe=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(pe,$.__webglTexture),Be(pe,E),E.mipmaps&&E.mipmaps.length>0)for(let ve=0;ve<E.mipmaps.length;ve++)Qe(K.__webglFramebuffer[ve],P,E,s.COLOR_ATTACHMENT0,pe,ve);else Qe(K.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,pe,0);x(E)&&F(pe),i.unbindTexture()}P.depthBuffer&&At(P)}function Rt(P){const E=P.textures;for(let K=0,$=E.length;K<$;K++){const me=E[K];if(x(me)){const Re=D(P),Ue=r.get(me).__webglTexture;i.bindTexture(Re,Ue),F(Re),i.unbindTexture()}}}const nn=[],an=[];function ln(P){if(P.samples>0){if(Jt(P)===!1){const E=P.textures,K=P.width,$=P.height;let me=s.COLOR_BUFFER_BIT;const Re=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=r.get(P),pe=E.length>1;if(pe)for(let Ce=0;Ce<E.length;Ce++)i.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const ve=P.texture.mipmaps;ve&&ve.length>0?i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ce=0;Ce<E.length;Ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);const Xe=r.get(E[Ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xe,0)}s.blitFramebuffer(0,0,K,$,0,0,K,$,me,s.NEAREST),m===!0&&(nn.length=0,an.length=0,nn.push(s.COLOR_ATTACHMENT0+Ce),P.depthBuffer&&P.resolveDepthBuffer===!1&&(nn.push(Re),an.push(Re),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,an)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,nn))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pe)for(let Ce=0;Ce<E.length;Ce++){i.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);const Xe=r.get(E[Ce]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,Xe,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&m){const E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Gt(P){return Math.min(l.maxSamples,P.samples)}function Jt(P){const E=r.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function q(P){const E=f.render.frame;v.get(P)!==E&&(v.set(P,E),P.update())}function Cn(P,E){const K=P.colorSpace,$=P.format,me=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Zc&&K!==er&&(xt.getTransfer(K)===It?($!==Ti||me!==pi)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Et("WebGLTextures: Unsupported texture color space:",K)),E}function Ct(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=ue,this.getTextureUnits=ge,this.setTextureUnits=Z,this.setTexture2D=ne,this.setTexture2DArray=fe,this.setTexture3D=N,this.setTextureCube=J,this.rebindTextures=Mt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=Qe,this.useMultisampledRTT=Jt,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function KR(s,e){function i(r,l=er){let c;const f=xt.getTransfer(l);if(r===pi)return s.UNSIGNED_BYTE;if(r===tp)return s.UNSIGNED_SHORT_4_4_4_4;if(r===np)return s.UNSIGNED_SHORT_5_5_5_1;if(r===O_)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===I_)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===N_)return s.BYTE;if(r===P_)return s.SHORT;if(r===jo)return s.UNSIGNED_SHORT;if(r===ep)return s.INT;if(r===ki)return s.UNSIGNED_INT;if(r===Fi)return s.FLOAT;if(r===Sa)return s.HALF_FLOAT;if(r===F_)return s.ALPHA;if(r===B_)return s.RGB;if(r===Ti)return s.RGBA;if(r===ya)return s.DEPTH_COMPONENT;if(r===wr)return s.DEPTH_STENCIL;if(r===z_)return s.RED;if(r===ip)return s.RED_INTEGER;if(r===Ur)return s.RG;if(r===ap)return s.RG_INTEGER;if(r===rp)return s.RGBA_INTEGER;if(r===Hc||r===Gc||r===Vc||r===kc)if(f===It)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Hc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Gc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Vc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===kc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Hc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Gc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Vc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===kc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===uh||r===fh||r===dh||r===hh)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===uh)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===dh)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ph||r===mh||r===gh||r===vh||r===_h||r===Yc||r===xh)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===ph||r===mh)return f===It?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===gh)return f===It?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(r===vh)return c.COMPRESSED_R11_EAC;if(r===_h)return c.COMPRESSED_SIGNED_R11_EAC;if(r===Yc)return c.COMPRESSED_RG11_EAC;if(r===xh)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Sh||r===yh||r===Mh||r===Eh||r===bh||r===Th||r===Ah||r===Rh||r===Ch||r===wh||r===Dh||r===Uh||r===Lh||r===Nh)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Sh)return f===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===yh)return f===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Mh)return f===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Eh)return f===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===bh)return f===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Th)return f===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ah)return f===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Rh)return f===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ch)return f===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===wh)return f===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Dh)return f===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Uh)return f===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Lh)return f===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Nh)return f===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ph||r===Oh||r===Ih)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Ph)return f===It?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Oh)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ih)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Fh||r===Bh||r===jc||r===zh)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Fh)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Bh)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===jc)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===zh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Zo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}const QR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class $R{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new Z_(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Ri({vertexShader:QR,fragmentShader:JR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Wi(new nl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e2 extends Nr{constructor(e,i){super();const r=this;let l=null,c=1,f=null,p="local-floor",m=1,h=null,v=null,_=null,g=null,y=null,b=null;const w=typeof XRWebGLBinding<"u",S=new $R,x={},F=i.getContextAttributes();let D=null,C=null;const L=[],O=[],I=new Tt;let T=null;const B=new Ei;B.viewport=new tn;const j=new Ei;j.viewport=new tn;const V=[B,j],Y=new ub;let ue=null,ge=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let Ae=L[te];return Ae===void 0&&(Ae=new Cd,L[te]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(te){let Ae=L[te];return Ae===void 0&&(Ae=new Cd,L[te]=Ae),Ae.getGripSpace()},this.getHand=function(te){let Ae=L[te];return Ae===void 0&&(Ae=new Cd,L[te]=Ae),Ae.getHandSpace()};function Z(te){const Ae=O.indexOf(te.inputSource);if(Ae===-1)return;const Se=L[Ae];Se!==void 0&&(Se.update(te.inputSource,te.frame,h||f),Se.dispatchEvent({type:te.type,data:te.inputSource}))}function z(){l.removeEventListener("select",Z),l.removeEventListener("selectstart",Z),l.removeEventListener("selectend",Z),l.removeEventListener("squeeze",Z),l.removeEventListener("squeezestart",Z),l.removeEventListener("squeezeend",Z),l.removeEventListener("end",z),l.removeEventListener("inputsourceschange",G);for(let te=0;te<L.length;te++){const Ae=O[te];Ae!==null&&(O[te]=null,L[te].disconnect(Ae))}ue=null,ge=null,S.reset();for(const te in x)delete x[te];e.setRenderTarget(D),y=null,g=null,_=null,l=null,C=null,Be.stop(),r.isPresenting=!1,e.setPixelRatio(T),e.setSize(I.width,I.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){c=te,r.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){p=te,r.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||f},this.setReferenceSpace=function(te){h=te},this.getBaseLayer=function(){return g!==null?g:y},this.getBinding=function(){return _===null&&w&&(_=new XRWebGLBinding(l,i)),_},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(te){if(l=te,l!==null){if(D=e.getRenderTarget(),l.addEventListener("select",Z),l.addEventListener("selectstart",Z),l.addEventListener("selectend",Z),l.addEventListener("squeeze",Z),l.addEventListener("squeezestart",Z),l.addEventListener("squeezeend",Z),l.addEventListener("end",z),l.addEventListener("inputsourceschange",G),F.xrCompatible!==!0&&await i.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(I),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ke=null,it=null;F.depth&&(it=F.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Se=F.stencil?wr:ya,Ke=F.stencil?Zo:ki);const Qe={colorFormat:i.RGBA8,depthFormat:it,scaleFactor:c};_=this.getBinding(),g=_.createProjectionLayer(Qe),l.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),C=new Hi(g.textureWidth,g.textureHeight,{format:Ti,type:pi,depthTexture:new Ps(g.textureWidth,g.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:F.stencil,colorSpace:e.outputColorSpace,samples:F.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const Se={antialias:F.antialias,alpha:!0,depth:F.depth,stencil:F.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,Se),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),C=new Hi(y.framebufferWidth,y.framebufferHeight,{format:Ti,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:F.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(m),h=null,f=await l.requestReferenceSpace(p),Be.setContext(l),Be.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function G(te){for(let Ae=0;Ae<te.removed.length;Ae++){const Se=te.removed[Ae],Ke=O.indexOf(Se);Ke>=0&&(O[Ke]=null,L[Ke].disconnect(Se))}for(let Ae=0;Ae<te.added.length;Ae++){const Se=te.added[Ae];let Ke=O.indexOf(Se);if(Ke===-1){for(let Qe=0;Qe<L.length;Qe++)if(Qe>=O.length){O.push(Se),Ke=Qe;break}else if(O[Qe]===null){O[Qe]=Se,Ke=Qe;break}if(Ke===-1)break}const it=L[Ke];it&&it.connect(Se)}}const ne=new oe,fe=new oe;function N(te,Ae,Se){ne.setFromMatrixPosition(Ae.matrixWorld),fe.setFromMatrixPosition(Se.matrixWorld);const Ke=ne.distanceTo(fe),it=Ae.projectionMatrix.elements,Qe=Se.projectionMatrix.elements,Xt=it[14]/(it[10]-1),ut=it[14]/(it[10]+1),At=(it[9]+1)/it[5],Mt=(it[9]-1)/it[5],_t=(it[8]-1)/it[0],Rt=(Qe[8]+1)/Qe[0],nn=Xt*_t,an=Xt*Rt,ln=Ke/(-_t+Rt),Gt=ln*-_t;if(Ae.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Gt),te.translateZ(ln),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),it[10]===-1)te.projectionMatrix.copy(Ae.projectionMatrix),te.projectionMatrixInverse.copy(Ae.projectionMatrixInverse);else{const Jt=Xt+ln,q=ut+ln,Cn=nn-Gt,Ct=an+(Ke-Gt),P=At*ut/q*Jt,E=Mt*ut/q*Jt;te.projectionMatrix.makePerspective(Cn,Ct,P,E,Jt,q),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function J(te,Ae){Ae===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(Ae.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(l===null)return;let Ae=te.near,Se=te.far;S.texture!==null&&(S.depthNear>0&&(Ae=S.depthNear),S.depthFar>0&&(Se=S.depthFar)),Y.near=j.near=B.near=Ae,Y.far=j.far=B.far=Se,(ue!==Y.near||ge!==Y.far)&&(l.updateRenderState({depthNear:Y.near,depthFar:Y.far}),ue=Y.near,ge=Y.far),Y.layers.mask=te.layers.mask|6,B.layers.mask=Y.layers.mask&-5,j.layers.mask=Y.layers.mask&-3;const Ke=te.parent,it=Y.cameras;J(Y,Ke);for(let Qe=0;Qe<it.length;Qe++)J(it[Qe],Ke);it.length===2?N(Y,B,j):Y.projectionMatrix.copy(B.projectionMatrix),he(te,Y,Ke)};function he(te,Ae,Se){Se===null?te.matrix.copy(Ae.matrixWorld):(te.matrix.copy(Se.matrixWorld),te.matrix.invert(),te.matrix.multiply(Ae.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(Ae.projectionMatrix),te.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Hh*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(g===null&&y===null))return m},this.setFoveation=function(te){m=te,g!==null&&(g.fixedFoveation=te),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=te)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(Y)},this.getCameraTexture=function(te){return x[te]};let Te=null;function Ee(te,Ae){if(v=Ae.getViewerPose(h||f),b=Ae,v!==null){const Se=v.views;y!==null&&(e.setRenderTargetFramebuffer(C,y.framebuffer),e.setRenderTarget(C));let Ke=!1;Se.length!==Y.cameras.length&&(Y.cameras.length=0,Ke=!0);for(let ut=0;ut<Se.length;ut++){const At=Se[ut];let Mt=null;if(y!==null)Mt=y.getViewport(At);else{const Rt=_.getViewSubImage(g,At);Mt=Rt.viewport,ut===0&&(e.setRenderTargetTextures(C,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(C))}let _t=V[ut];_t===void 0&&(_t=new Ei,_t.layers.enable(ut),_t.viewport=new tn,V[ut]=_t),_t.matrix.fromArray(At.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(At.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),ut===0&&(Y.matrix.copy(_t.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Ke===!0&&Y.cameras.push(_t)}const it=l.enabledFeatures;if(it&&it.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&w){_=r.getBinding();const ut=_.getDepthInformation(Se[0]);ut&&ut.isValid&&ut.texture&&S.init(ut,l.renderState)}if(it&&it.includes("camera-access")&&w){e.state.unbindTexture(),_=r.getBinding();for(let ut=0;ut<Se.length;ut++){const At=Se[ut].camera;if(At){let Mt=x[At];Mt||(Mt=new Z_,x[At]=Mt);const _t=_.getCameraImage(At);Mt.sourceTexture=_t}}}}for(let Se=0;Se<L.length;Se++){const Ke=O[Se],it=L[Se];Ke!==null&&it!==void 0&&it.update(Ke,Ae,h||f)}Te&&Te(te,Ae),Ae.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Ae}),b=null}const Be=new J_;Be.setAnimationLoop(Ee),this.setAnimationLoop=function(te){Te=te},this.dispose=function(){}}}const t2=new hn,rx=new st;rx.set(-1,0,0,0,1,0,0,0,1);function n2(s,e){function i(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function r(S,x){x.color.getRGB(S.fogColor.value,K_(s)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function l(S,x,F,D,C){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?c(S,x):x.isMeshLambertMaterial?(c(S,x),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(c(S,x),_(S,x)):x.isMeshPhongMaterial?(c(S,x),v(S,x),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(c(S,x),g(S,x),x.isMeshPhysicalMaterial&&y(S,x,C)):x.isMeshMatcapMaterial?(c(S,x),b(S,x)):x.isMeshDepthMaterial?c(S,x):x.isMeshDistanceMaterial?(c(S,x),w(S,x)):x.isMeshNormalMaterial?c(S,x):x.isLineBasicMaterial?(f(S,x),x.isLineDashedMaterial&&p(S,x)):x.isPointsMaterial?m(S,x,F,D):x.isSpriteMaterial?h(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,i(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===Xn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,i(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===Xn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,i(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,i(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const F=e.get(x),D=F.envMap,C=F.envMapRotation;D&&(S.envMap.value=D,S.envMapRotation.value.setFromMatrix4(t2.makeRotationFromEuler(C)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(rx),S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,S.aoMapTransform))}function f(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform))}function p(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function m(S,x,F,D){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*F,S.scale.value=D*.5,x.map&&(S.map.value=x.map,i(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function h(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function v(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function _(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function g(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function y(S,x,F){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Xn&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=F.texture,S.transmissionSamplerSize.value.set(F.width,F.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,x){x.matcap&&(S.matcap.value=x.matcap)}function w(S,x){const F=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(F.matrixWorld),S.nearDistance.value=F.shadow.camera.near,S.farDistance.value=F.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function i2(s,e,i,r){let l={},c={},f=[];const p=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function m(C,L){const O=L.program;r.uniformBlockBinding(C,O)}function h(C,L){let O=l[C.id];O===void 0&&(S(C),O=v(C),l[C.id]=O,C.addEventListener("dispose",F));const I=L.program;r.updateUBOMapping(C,I);const T=e.render.frame;c[C.id]!==T&&(g(C),c[C.id]=T)}function v(C){const L=_();C.__bindingPointIndex=L;const O=s.createBuffer(),I=C.__size,T=C.usage;return s.bindBuffer(s.UNIFORM_BUFFER,O),s.bufferData(s.UNIFORM_BUFFER,I,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,L,O),O}function _(){for(let C=0;C<p;C++)if(f.indexOf(C)===-1)return f.push(C),C;return Et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(C){const L=l[C.id],O=C.uniforms,I=C.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let T=0,B=O.length;T<B;T++){const j=O[T];if(Array.isArray(j))for(let V=0,Y=j.length;V<Y;V++)y(j[V],T,V,I);else y(j,T,0,I)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(C,L,O,I){if(w(C,L,O,I)===!0){const T=C.__offset,B=C.value;if(Array.isArray(B)){let j=0;for(let V=0;V<B.length;V++){const Y=B[V],ue=x(Y);b(Y,C.__data,j),typeof Y!="number"&&typeof Y!="boolean"&&!Y.isMatrix3&&!ArrayBuffer.isView(Y)&&(j+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}}else b(B,C.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,C.__data)}}function b(C,L,O){typeof C=="number"||typeof C=="boolean"?L[0]=C:C.isMatrix3?(L[0]=C.elements[0],L[1]=C.elements[1],L[2]=C.elements[2],L[3]=0,L[4]=C.elements[3],L[5]=C.elements[4],L[6]=C.elements[5],L[7]=0,L[8]=C.elements[6],L[9]=C.elements[7],L[10]=C.elements[8],L[11]=0):ArrayBuffer.isView(C)?L.set(new C.constructor(C.buffer,C.byteOffset,L.length)):C.toArray(L,O)}function w(C,L,O,I){const T=C.value,B=L+"_"+O;if(I[B]===void 0)return typeof T=="number"||typeof T=="boolean"?I[B]=T:ArrayBuffer.isView(T)?I[B]=T.slice():I[B]=T.clone(),!0;{const j=I[B];if(typeof T=="number"||typeof T=="boolean"){if(j!==T)return I[B]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(j.equals(T)===!1)return j.copy(T),!0}}return!1}function S(C){const L=C.uniforms;let O=0;const I=16;for(let B=0,j=L.length;B<j;B++){const V=Array.isArray(L[B])?L[B]:[L[B]];for(let Y=0,ue=V.length;Y<ue;Y++){const ge=V[Y],Z=Array.isArray(ge.value)?ge.value:[ge.value];for(let z=0,G=Z.length;z<G;z++){const ne=Z[z],fe=x(ne),N=O%I,J=N%fe.boundary,he=N+J;O+=J,he!==0&&I-he<fe.storage&&(O+=I-he),ge.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),ge.__offset=O,O+=fe.storage}}}const T=O%I;return T>0&&(O+=I-T),C.__size=O,C.__cache={},this}function x(C){const L={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(L.boundary=4,L.storage=4):C.isVector2?(L.boundary=8,L.storage=8):C.isVector3||C.isColor?(L.boundary=16,L.storage=12):C.isVector4?(L.boundary=16,L.storage=16):C.isMatrix3?(L.boundary=48,L.storage=48):C.isMatrix4?(L.boundary=64,L.storage=64):C.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(L.boundary=16,L.storage=C.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",C),L}function F(C){const L=C.target;L.removeEventListener("dispose",F);const O=f.indexOf(L.__bindingPointIndex);f.splice(O,1),s.deleteBuffer(l[L.id]),delete l[L.id],delete c[L.id]}function D(){for(const C in l)s.deleteBuffer(l[C]);f=[],l={},c={}}return{bind:m,update:h,dispose:D}}const a2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Oi=null;function r2(){return Oi===null&&(Oi=new QE(a2,16,16,Ur,Sa),Oi.name="DFG_LUT",Oi.minFilter=Nn,Oi.magFilter=Nn,Oi.wrapS=ma,Oi.wrapT=ma,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}class s2{constructor(e={}){const{canvas:i=RE(),context:r=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:p=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:h=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:y=pi}=e;this.isWebGLRenderer=!0;let b;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=r.getContextAttributes().alpha}else b=f;const w=y,S=new Set([rp,ap,ip]),x=new Set([pi,ki,jo,Zo,tp,np]),F=new Uint32Array(4),D=new Int32Array(4),C=new oe;let L=null,O=null;const I=[],T=[];let B=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const j=this;let V=!1,Y=null,ue=null,ge=null,Z=null;this._outputColorSpace=hi;let z=0,G=0,ne=null,fe=-1,N=null;const J=new tn,he=new tn;let Te=null;const Ee=new Nt(0);let Be=0,te=i.width,Ae=i.height,Se=1,Ke=null,it=null;const Qe=new tn(0,0,te,Ae),Xt=new tn(0,0,te,Ae);let ut=!1;const At=new Y_;let Mt=!1,_t=!1;const Rt=new hn,nn=new oe,an=new tn,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function Jt(){return ne===null?Se:1}let q=r;function Cn(A,X){return i.getContext(A,X)}try{const A={alpha:!0,depth:l,stencil:c,antialias:p,premultipliedAlpha:m,preserveDrawingBuffer:h,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${$h}`),i.addEventListener("webglcontextlost",wt,!1),i.addEventListener("webglcontextrestored",ot,!1),i.addEventListener("webglcontextcreationerror",qt,!1),q===null){const X="webgl2";if(q=Cn(X,A),q===null)throw Cn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(A){throw Et("WebGLRenderer: "+A.message),A}let Ct,P,E,K,$,me,Re,Ue,pe,ve,Ce,Xe,we,Ne,je,Je,at,W,De,xe,Le,Oe,be;function qe(){Ct=new rA(q),Ct.init(),Le=new KR(q,Ct),P=new QT(q,Ct,e,Le),E=new jR(q,Ct),P.reversedDepthBuffer&&g&&E.buffers.depth.setReversed(!0),ue=q.createFramebuffer(),ge=q.createFramebuffer(),Z=q.createFramebuffer(),K=new lA(q),$=new PR,me=new ZR(q,Ct,E,$,P,Le,K),Re=new aA(j),Ue=new db(q),Oe=new ZT(q,Ue),pe=new sA(q,Ue,K,Oe),ve=new uA(q,pe,Ue,Oe,K),W=new cA(q,P,me),je=new JT($),Ce=new NR(j,Re,Ct,P,Oe,je),Xe=new n2(j,$),we=new IR,Ne=new VR(Ct),at=new jT(j,Re,E,ve,b,m),Je=new YR(j,ve,P),be=new i2(q,K,P,E),De=new KT(q,Ct,K),xe=new oA(q,Ct,K),K.programs=Ce.programs,j.capabilities=P,j.extensions=Ct,j.properties=$,j.renderLists=we,j.shadowMap=Je,j.state=E,j.info=K}qe(),w!==pi&&(B=new dA(w,i.width,i.height,p,l,c));const ke=new e2(j,q);this.xr=ke,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const A=Ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(A){A!==void 0&&(Se=A,this.setSize(te,Ae,!1))},this.getSize=function(A){return A.set(te,Ae)},this.setSize=function(A,X,le=!0){if(ke.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}te=A,Ae=X,i.width=Math.floor(A*Se),i.height=Math.floor(X*Se),le===!0&&(i.style.width=A+"px",i.style.height=X+"px"),B!==null&&B.setSize(i.width,i.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(te*Se,Ae*Se).floor()},this.setDrawingBufferSize=function(A,X,le){te=A,Ae=X,Se=le,i.width=Math.floor(A*le),i.height=Math.floor(X*le),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(w===pi){Et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(Qe)},this.setViewport=function(A,X,le,re){A.isVector4?Qe.set(A.x,A.y,A.z,A.w):Qe.set(A,X,le,re),E.viewport(J.copy(Qe).multiplyScalar(Se).round())},this.getScissor=function(A){return A.copy(Xt)},this.setScissor=function(A,X,le,re){A.isVector4?Xt.set(A.x,A.y,A.z,A.w):Xt.set(A,X,le,re),E.scissor(he.copy(Xt).multiplyScalar(Se).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(A){E.setScissorTest(ut=A)},this.setOpaqueSort=function(A){Ke=A},this.setTransparentSort=function(A){it=A},this.getClearColor=function(A){return A.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,le=!0){let re=0;if(A){let ie=!1;if(ne!==null){const Pe=ne.texture.format;ie=S.has(Pe)}if(ie){const Pe=ne.texture.type,ze=x.has(Pe),Ie=at.getClearColor(),We=at.getClearAlpha(),He=Ie.r,rt=Ie.g,lt=Ie.b;ze?(F[0]=He,F[1]=rt,F[2]=lt,F[3]=We,q.clearBufferuiv(q.COLOR,0,F)):(D[0]=He,D[1]=rt,D[2]=lt,D[3]=We,q.clearBufferiv(q.COLOR,0,D))}else re|=q.COLOR_BUFFER_BIT}X&&(re|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(re|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&q.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),Y=A},this.dispose=function(){i.removeEventListener("webglcontextlost",wt,!1),i.removeEventListener("webglcontextrestored",ot,!1),i.removeEventListener("webglcontextcreationerror",qt,!1),at.dispose(),we.dispose(),Ne.dispose(),$.dispose(),Re.dispose(),ve.dispose(),Oe.dispose(),be.dispose(),Ce.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",Or),ke.removeEventListener("sessionend",Xi),zn.stop()};function wt(A){A.preventDefault(),dv("WebGLRenderer: Context Lost."),V=!0}function ot(){dv("WebGLRenderer: Context Restored."),V=!1;const A=K.autoReset,X=Je.enabled,le=Je.autoUpdate,re=Je.needsUpdate,ie=Je.type;qe(),K.autoReset=A,Je.enabled=X,Je.autoUpdate=le,Je.needsUpdate=re,Je.type=ie}function qt(A){Et("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Mn(A){const X=A.target;X.removeEventListener("dispose",Mn),Hs(X)}function Hs(A){ou(A),$.remove(A)}function ou(A){const X=$.get(A).programs;X!==void 0&&(X.forEach(function(le){Ce.releaseProgram(le)}),A.isShaderMaterial&&Ce.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,le,re,ie,Pe){X===null&&(X=ln);const ze=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ie=sl(A,X,le,re,ie);E.setMaterial(re,ze);let We=le.index,He=1;if(re.wireframe===!0){if(We=pe.getWireframeAttribute(le),We===void 0)return;He=2}const rt=le.drawRange,lt=le.attributes.position;let Ye=rt.start*He,Dt=(rt.start+rt.count)*He;Pe!==null&&(Ye=Math.max(Ye,Pe.start*He),Dt=Math.min(Dt,(Pe.start+Pe.count)*He)),We!==null?(Ye=Math.max(Ye,0),Dt=Math.min(Dt,We.count)):lt!=null&&(Ye=Math.max(Ye,0),Dt=Math.min(Dt,lt.count));const kt=Dt-Ye;if(kt<0||kt===1/0)return;Oe.setup(ie,re,Ie,le,We);let Yt,ft=De;if(We!==null&&(Yt=Ue.get(We),ft=xe,ft.setIndex(Yt)),ie.isMesh)re.wireframe===!0?(E.setLineWidth(re.wireframeLinewidth*Jt()),ft.setMode(q.LINES)):ft.setMode(q.TRIANGLES);else if(ie.isLine){let cn=re.linewidth;cn===void 0&&(cn=1),E.setLineWidth(cn*Jt()),ie.isLineSegments?ft.setMode(q.LINES):ie.isLineLoop?ft.setMode(q.LINE_LOOP):ft.setMode(q.LINE_STRIP)}else ie.isPoints?ft.setMode(q.POINTS):ie.isSprite&&ft.setMode(q.TRIANGLES);if(ie.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))ft.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const cn=ie._multiDrawStarts,Ge=ie._multiDrawCounts,En=ie._multiDrawCount,dt=We?Ue.get(We).bytesPerElement:1,Pn=$.get(re).currentProgram.getUniforms();for(let qn=0;qn<En;qn++)Pn.setValue(q,"_gl_DrawID",qn),ft.render(cn[qn]/dt,Ge[qn])}else if(ie.isInstancedMesh)ft.renderInstances(Ye,kt,ie.count);else if(le.isInstancedBufferGeometry){const cn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Ge=Math.min(le.instanceCount,cn);ft.renderInstances(Ye,kt,Ge)}else ft.render(Ye,kt)};function il(A,X,le){A.transparent===!0&&A.side===pa&&A.forceSinglePass===!1?(A.side=Xn,A.needsUpdate=!0,ii(A,X,le),A.side=nr,A.needsUpdate=!0,ii(A,X,le),A.side=pa):ii(A,X,le)}this.compile=function(A,X,le=null){le===null&&(le=A),O=Ne.get(le),O.init(X),T.push(O),le.traverseVisible(function(ie){ie.isLight&&ie.layers.test(X.layers)&&(O.pushLight(ie),ie.castShadow&&O.pushShadow(ie))}),A!==le&&A.traverseVisible(function(ie){ie.isLight&&ie.layers.test(X.layers)&&(O.pushLight(ie),ie.castShadow&&O.pushShadow(ie))}),O.setupLights();const re=new Set;return A.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const Pe=ie.material;if(Pe)if(Array.isArray(Pe))for(let ze=0;ze<Pe.length;ze++){const Ie=Pe[ze];il(Ie,le,ie),re.add(Ie)}else il(Pe,le,ie),re.add(Pe)}),O=T.pop(),re},this.compileAsync=function(A,X,le=null){const re=this.compile(A,X,le);return new Promise(ie=>{function Pe(){if(re.forEach(function(ze){$.get(ze).currentProgram.isReady()&&re.delete(ze)}),re.size===0){ie(A);return}setTimeout(Pe,10)}Ct.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Pr=null;function ir(A){Pr&&Pr(A)}function Or(){zn.stop()}function Xi(){zn.start()}const zn=new J_;zn.setAnimationLoop(ir),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(A){Pr=A,ke.setAnimationLoop(A),A===null?zn.stop():zn.start()},ke.addEventListener("sessionstart",Or),ke.addEventListener("sessionend",Xi),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){Et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;Y!==null&&Y.renderStart(A,X);const le=ke.enabled===!0&&ke.isPresenting===!0,re=B!==null&&(ne===null||le)&&B.begin(j,ne);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ke.cameraAutoUpdate===!0&&ke.updateCamera(X),X=ke.getCamera()),A.isScene===!0&&A.onBeforeRender(j,A,X,ne),O=Ne.get(A,T.length),O.init(X),O.state.textureUnits=me.getTextureUnits(),T.push(O),Rt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),At.setFromProjectionMatrix(Rt,Bi,X.reversedDepth),_t=this.localClippingEnabled,Mt=je.init(this.clippingPlanes,_t),L=we.get(A,I.length),L.init(),I.push(L),ke.enabled===!0&&ke.isPresenting===!0){const ze=j.xr.getDepthSensingMesh();ze!==null&&qi(ze,X,-1/0,j.sortObjects)}qi(A,X,0,j.sortObjects),L.finish(),j.sortObjects===!0&&L.sort(Ke,it,X.reversedDepth),Gt=ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1,Gt&&at.addToRenderList(L,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Mt===!0&&je.beginShadows();const ie=O.state.shadowsArray;if(Je.render(ie,A,X),Mt===!0&&je.endShadows(),(re&&B.hasRenderPass())===!1){const ze=L.opaque,Ie=L.transmissive;if(O.setupLights(),X.isArrayCamera){const We=X.cameras;if(Ie.length>0)for(let He=0,rt=We.length;He<rt;He++){const lt=We[He];rn(ze,Ie,A,lt)}Gt&&at.render(A);for(let He=0,rt=We.length;He<rt;He++){const lt=We[He];Yi(L,A,lt,lt.viewport)}}else Ie.length>0&&rn(ze,Ie,A,X),Gt&&at.render(A),Yi(L,A,X)}ne!==null&&G===0&&(me.updateMultisampleRenderTarget(ne),me.updateRenderTargetMipmap(ne)),re&&B.end(j),A.isScene===!0&&A.onAfterRender(j,A,X),Oe.resetDefaultState(),fe=-1,N=null,T.pop(),T.length>0?(O=T[T.length-1],me.setTextureUnits(O.state.textureUnits),Mt===!0&&je.setGlobalState(j.clippingPlanes,O.state.camera)):O=null,I.pop(),I.length>0?L=I[I.length-1]:L=null,Y!==null&&Y.renderEnd()};function qi(A,X,le,re){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)le=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLightProbeGrid)O.pushLightProbeGrid(A);else if(A.isLight)O.pushLight(A),A.castShadow&&O.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||At.intersectsSprite(A)){re&&an.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Rt);const ze=ve.update(A),Ie=A.material;Ie.visible&&L.push(A,ze,Ie,le,an.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||At.intersectsObject(A))){const ze=ve.update(A),Ie=A.material;if(re&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),an.copy(A.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),an.copy(ze.boundingSphere.center)),an.applyMatrix4(A.matrixWorld).applyMatrix4(Rt)),Array.isArray(Ie)){const We=ze.groups;for(let He=0,rt=We.length;He<rt;He++){const lt=We[He],Ye=Ie[lt.materialIndex];Ye&&Ye.visible&&L.push(A,ze,Ye,le,an.z,lt)}}else Ie.visible&&L.push(A,ze,Ie,le,an.z,null)}}const Pe=A.children;for(let ze=0,Ie=Pe.length;ze<Ie;ze++)qi(Pe[ze],X,le,re)}function Yi(A,X,le,re){const{opaque:ie,transmissive:Pe,transparent:ze}=A;O.setupLightsView(le),Mt===!0&&je.setGlobalState(j.clippingPlanes,le),re&&E.viewport(J.copy(re)),ie.length>0&&ar(ie,X,le),Pe.length>0&&ar(Pe,X,le),ze.length>0&&ar(ze,X,le),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function rn(A,X,le,re){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[re.id]===void 0){const Ye=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[re.id]=new Hi(1,1,{generateMipmaps:!0,type:Ye?Sa:pi,minFilter:Cr,samples:Math.max(4,P.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace})}const Pe=O.state.transmissionRenderTarget[re.id],ze=re.viewport||J;Pe.setSize(ze.z*j.transmissionResolutionScale,ze.w*j.transmissionResolutionScale);const Ie=j.getRenderTarget(),We=j.getActiveCubeFace(),He=j.getActiveMipmapLevel();j.setRenderTarget(Pe),j.getClearColor(Ee),Be=j.getClearAlpha(),Be<1&&j.setClearColor(16777215,.5),j.clear(),Gt&&at.render(le);const rt=j.toneMapping;j.toneMapping=zi;const lt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),O.setupLightsView(re),Mt===!0&&je.setGlobalState(j.clippingPlanes,re),ar(A,le,re),me.updateMultisampleRenderTarget(Pe),me.updateRenderTargetMipmap(Pe),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Dt=0,kt=X.length;Dt<kt;Dt++){const Yt=X[Dt],{object:ft,geometry:cn,material:Ge,group:En}=Yt;if(Ge.side===pa&&ft.layers.test(re.layers)){const dt=Ge.side;Ge.side=Xn,Ge.needsUpdate=!0,Gs(ft,le,re,cn,Ge,En),Ge.side=dt,Ge.needsUpdate=!0,Ye=!0}}Ye===!0&&(me.updateMultisampleRenderTarget(Pe),me.updateRenderTargetMipmap(Pe))}j.setRenderTarget(Ie,We,He),j.setClearColor(Ee,Be),lt!==void 0&&(re.viewport=lt),j.toneMapping=rt}function ar(A,X,le){const re=X.isScene===!0?X.overrideMaterial:null;for(let ie=0,Pe=A.length;ie<Pe;ie++){const ze=A[ie],{object:Ie,geometry:We,group:He}=ze;let rt=ze.material;rt.allowOverride===!0&&re!==null&&(rt=re),Ie.layers.test(le.layers)&&Gs(Ie,X,le,We,rt,He)}}function Gs(A,X,le,re,ie,Pe){A.onBeforeRender(j,X,le,re,ie,Pe),A.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ie.onBeforeRender(j,X,le,re,A,Pe),ie.transparent===!0&&ie.side===pa&&ie.forceSinglePass===!1?(ie.side=Xn,ie.needsUpdate=!0,j.renderBufferDirect(le,X,re,ie,A,Pe),ie.side=nr,ie.needsUpdate=!0,j.renderBufferDirect(le,X,re,ie,A,Pe),ie.side=pa):j.renderBufferDirect(le,X,re,ie,A,Pe),A.onAfterRender(j,X,le,re,ie,Pe)}function ii(A,X,le){X.isScene!==!0&&(X=ln);const re=$.get(A),ie=O.state.lights,Pe=O.state.shadowsArray,ze=ie.state.version,Ie=Ce.getParameters(A,ie.state,Pe,X,le,O.state.lightProbeGridArray),We=Ce.getProgramCacheKey(Ie);let He=re.programs;re.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,re.fog=X.fog;const rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;re.envMap=Re.get(A.envMap||re.environment,rt),re.envMapRotation=re.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",Mn),He=new Map,re.programs=He);let lt=He.get(We);if(lt!==void 0){if(re.currentProgram===lt&&re.lightsStateVersion===ze)return al(A,Ie),lt}else Ie.uniforms=Ce.getUniforms(A),Y!==null&&A.isNodeMaterial&&Y.build(A,le,Ie),A.onBeforeCompile(Ie,j),lt=Ce.acquireProgram(Ie,We),He.set(We,lt),re.uniforms=Ie.uniforms;const Ye=re.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ye.clippingPlanes=je.uniform),al(A,Ie),re.needsLights=Ir(A),re.lightsStateVersion=ze,re.needsLights&&(Ye.ambientLightColor.value=ie.state.ambient,Ye.lightProbe.value=ie.state.probe,Ye.directionalLights.value=ie.state.directional,Ye.directionalLightShadows.value=ie.state.directionalShadow,Ye.spotLights.value=ie.state.spot,Ye.spotLightShadows.value=ie.state.spotShadow,Ye.rectAreaLights.value=ie.state.rectArea,Ye.ltc_1.value=ie.state.rectAreaLTC1,Ye.ltc_2.value=ie.state.rectAreaLTC2,Ye.pointLights.value=ie.state.point,Ye.pointLightShadows.value=ie.state.pointShadow,Ye.hemisphereLights.value=ie.state.hemi,Ye.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ie.state.spotLightMatrix,Ye.spotLightMap.value=ie.state.spotLightMap,Ye.pointShadowMatrix.value=ie.state.pointShadowMatrix),re.lightProbeGrid=O.state.lightProbeGridArray.length>0,re.currentProgram=lt,re.uniformsList=null,lt}function ji(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=Wc.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function al(A,X){const le=$.get(A);le.outputColorSpace=X.outputColorSpace,le.batching=X.batching,le.batchingColor=X.batchingColor,le.instancing=X.instancing,le.instancingColor=X.instancingColor,le.instancingMorph=X.instancingMorph,le.skinning=X.skinning,le.morphTargets=X.morphTargets,le.morphNormals=X.morphNormals,le.morphColors=X.morphColors,le.morphTargetsCount=X.morphTargetsCount,le.numClippingPlanes=X.numClippingPlanes,le.numIntersection=X.numClipIntersection,le.vertexAlphas=X.vertexAlphas,le.vertexTangents=X.vertexTangents,le.toneMapping=X.toneMapping}function rl(A,X){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;C.setFromMatrixPosition(X.matrixWorld);for(let le=0,re=A.length;le<re;le++){const ie=A[le];if(ie.texture!==null&&ie.boundingBox.containsPoint(C))return ie}return null}function sl(A,X,le,re,ie){X.isScene!==!0&&(X=ln),me.resetTextureUnits();const Pe=X.fog,ze=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?X.environment:null,Ie=ne===null?j.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:xt.workingColorSpace,We=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,He=Re.get(re.envMap||ze,We),rt=re.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,lt=!!le.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ye=!!le.morphAttributes.position,Dt=!!le.morphAttributes.normal,kt=!!le.morphAttributes.color;let Yt=zi;re.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Yt=j.toneMapping);const ft=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,cn=ft!==void 0?ft.length:0,Ge=$.get(re),En=O.state.lights;if(Mt===!0&&(_t===!0||A!==N)){const Ft=A===N&&re.id===fe;je.setState(re,A,Ft)}let dt=!1;re.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==En.state.version||Ge.outputColorSpace!==Ie||ie.isBatchedMesh&&Ge.batching===!1||!ie.isBatchedMesh&&Ge.batching===!0||ie.isBatchedMesh&&Ge.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&Ge.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&Ge.instancing===!1||!ie.isInstancedMesh&&Ge.instancing===!0||ie.isSkinnedMesh&&Ge.skinning===!1||!ie.isSkinnedMesh&&Ge.skinning===!0||ie.isInstancedMesh&&Ge.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ge.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ge.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ge.instancingMorph===!1&&ie.morphTexture!==null||Ge.envMap!==He||re.fog===!0&&Ge.fog!==Pe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==je.numPlanes||Ge.numIntersection!==je.numIntersection)||Ge.vertexAlphas!==rt||Ge.vertexTangents!==lt||Ge.morphTargets!==Ye||Ge.morphNormals!==Dt||Ge.morphColors!==kt||Ge.toneMapping!==Yt||Ge.morphTargetsCount!==cn||!!Ge.lightProbeGrid!=O.state.lightProbeGridArray.length>0)&&(dt=!0):(dt=!0,Ge.__version=re.version);let Pn=Ge.currentProgram;dt===!0&&(Pn=ii(re,X,ie),Y&&re.isNodeMaterial&&Y.onUpdateProgram(re,Pn,Ge));let qn=!1,On=!1,Ta=!1;const Lt=Pn.getUniforms(),jt=Ge.uniforms;if(E.useProgram(Pn.program)&&(qn=!0,On=!0,Ta=!0),re.id!==fe&&(fe=re.id,On=!0),Ge.needsLights){const Ft=rl(O.state.lightProbeGridArray,ie);Ge.lightProbeGrid!==Ft&&(Ge.lightProbeGrid=Ft,On=!0)}if(qn||N!==A){E.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Lt.setValue(q,"projectionMatrix",A.projectionMatrix),Lt.setValue(q,"viewMatrix",A.matrixWorldInverse);const Ci=Lt.map.cameraPosition;Ci!==void 0&&Ci.setValue(q,nn.setFromMatrixPosition(A.matrixWorld)),P.logarithmicDepthBuffer&&Lt.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Lt.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),N!==A&&(N=A,On=!0,Ta=!0)}if(Ge.needsLights&&(En.state.directionalShadowMap.length>0&&Lt.setValue(q,"directionalShadowMap",En.state.directionalShadowMap,me),En.state.spotShadowMap.length>0&&Lt.setValue(q,"spotShadowMap",En.state.spotShadowMap,me),En.state.pointShadowMap.length>0&&Lt.setValue(q,"pointShadowMap",En.state.pointShadowMap,me)),ie.isSkinnedMesh){Lt.setOptional(q,ie,"bindMatrix"),Lt.setOptional(q,ie,"bindMatrixInverse");const Ft=ie.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),Lt.setValue(q,"boneTexture",Ft.boneTexture,me))}ie.isBatchedMesh&&(Lt.setOptional(q,ie,"batchingTexture"),Lt.setValue(q,"batchingTexture",ie._matricesTexture,me),Lt.setOptional(q,ie,"batchingIdTexture"),Lt.setValue(q,"batchingIdTexture",ie._indirectTexture,me),Lt.setOptional(q,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Lt.setValue(q,"batchingColorTexture",ie._colorsTexture,me));const ai=le.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&W.update(ie,le,Pn),(On||Ge.receiveShadow!==ie.receiveShadow)&&(Ge.receiveShadow=ie.receiveShadow,Lt.setValue(q,"receiveShadow",ie.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&X.environment!==null&&(jt.envMapIntensity.value=X.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=r2()),On){if(Lt.setValue(q,"toneMappingExposure",j.toneMappingExposure),Ge.needsLights&&lu(jt,Ta),Pe&&re.fog===!0&&Xe.refreshFogUniforms(jt,Pe),Xe.refreshMaterialUniforms(jt,re,Se,Ae,O.state.transmissionRenderTarget[A.id]),Ge.needsLights&&Ge.lightProbeGrid){const Ft=Ge.lightProbeGrid;jt.probesSH.value=Ft.texture,jt.probesMin.value.copy(Ft.boundingBox.min),jt.probesMax.value.copy(Ft.boundingBox.max),jt.probesResolution.value.copy(Ft.resolution)}Wc.upload(q,ji(Ge),jt,me)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Wc.upload(q,ji(Ge),jt,me),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Lt.setValue(q,"center",ie.center),Lt.setValue(q,"modelViewMatrix",ie.modelViewMatrix),Lt.setValue(q,"normalMatrix",ie.normalMatrix),Lt.setValue(q,"modelMatrix",ie.matrixWorld),re.uniformsGroups!==void 0){const Ft=re.uniformsGroups;for(let Ci=0,gi=Ft.length;Ci<gi;Ci++){const Fr=Ft[Ci];be.update(Fr,Pn),be.bind(Fr,Pn)}}return Pn}function lu(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Ir(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(A,X,le){const re=$.get(A);re.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),$.get(A.texture).__webglTexture=X,$.get(A.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:le,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const le=$.get(A);le.__webglFramebuffer=X,le.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,le=0){ne=A,z=X,G=le;let re=null,ie=!1,Pe=!1;if(A){const Ie=$.get(A);if(Ie.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(q.FRAMEBUFFER,Ie.__webglFramebuffer),J.copy(A.viewport),he.copy(A.scissor),Te=A.scissorTest,E.viewport(J),E.scissor(he),E.setScissorTest(Te),fe=-1;return}else if(Ie.__webglFramebuffer===void 0)me.setupRenderTarget(A);else if(Ie.__hasExternalTextures)me.rebindTextures(A,$.get(A.texture).__webglTexture,$.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const rt=A.depthTexture;if(Ie.__boundDepthTexture!==rt){if(rt!==null&&$.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(A)}}const We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Pe=!0);const He=$.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[X])?re=He[X][le]:re=He[X],ie=!0):A.samples>0&&me.useMultisampledRTT(A)===!1?re=$.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?re=He[le]:re=He,J.copy(A.viewport),he.copy(A.scissor),Te=A.scissorTest}else J.copy(Qe).multiplyScalar(Se).floor(),he.copy(Xt).multiplyScalar(Se).floor(),Te=ut;if(le!==0&&(re=ue),E.bindFramebuffer(q.FRAMEBUFFER,re)&&E.drawBuffers(A,re),E.viewport(J),E.scissor(he),E.setScissorTest(Te),ie){const Ie=$.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ie.__webglTexture,le)}else if(Pe){const Ie=X;for(let We=0;We<A.textures.length;We++){const He=$.get(A.textures[We]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+We,He.__webglTexture,le,Ie)}}else if(A!==null&&le!==0){const Ie=$.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ie.__webglTexture,le)}fe=-1},this.readRenderTargetPixels=function(A,X,le,re,ie,Pe,ze,Ie=0){if(!(A&&A.isWebGLRenderTarget)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=$.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(We=We[ze]),We){E.bindFramebuffer(q.FRAMEBUFFER,We);try{const He=A.textures[Ie],rt=He.format,lt=He.type;if(A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ie),!P.textureFormatReadable(rt)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!P.textureTypeReadable(lt)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-re&&le>=0&&le<=A.height-ie&&q.readPixels(X,le,re,ie,Le.convert(rt),Le.convert(lt),Pe)}finally{const He=ne!==null?$.get(ne).__webglFramebuffer:null;E.bindFramebuffer(q.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,X,le,re,ie,Pe,ze,Ie=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=$.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(We=We[ze]),We)if(X>=0&&X<=A.width-re&&le>=0&&le<=A.height-ie){E.bindFramebuffer(q.FRAMEBUFFER,We);const He=A.textures[Ie],rt=He.format,lt=He.type;if(A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ie),!P.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ye=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ye),q.bufferData(q.PIXEL_PACK_BUFFER,Pe.byteLength,q.STREAM_READ),q.readPixels(X,le,re,ie,Le.convert(rt),Le.convert(lt),0);const Dt=ne!==null?$.get(ne).__webglFramebuffer:null;E.bindFramebuffer(q.FRAMEBUFFER,Dt);const kt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await CE(q,kt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ye),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Pe),q.deleteBuffer(Ye),q.deleteSync(kt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,le=0){const re=Math.pow(2,-le),ie=Math.floor(A.image.width*re),Pe=Math.floor(A.image.height*re),ze=X!==null?X.x:0,Ie=X!==null?X.y:0;me.setTexture2D(A,0),q.copyTexSubImage2D(q.TEXTURE_2D,le,0,0,ze,Ie,ie,Pe),E.unbindTexture()},this.copyTextureToTexture=function(A,X,le=null,re=null,ie=0,Pe=0){let ze,Ie,We,He,rt,lt,Ye,Dt,kt;const Yt=A.isCompressedTexture?A.mipmaps[Pe]:A.image;if(le!==null)ze=le.max.x-le.min.x,Ie=le.max.y-le.min.y,We=le.isBox3?le.max.z-le.min.z:1,He=le.min.x,rt=le.min.y,lt=le.isBox3?le.min.z:0;else{const jt=Math.pow(2,-ie);ze=Math.floor(Yt.width*jt),Ie=Math.floor(Yt.height*jt),A.isDataArrayTexture?We=Yt.depth:A.isData3DTexture?We=Math.floor(Yt.depth*jt):We=1,He=0,rt=0,lt=0}re!==null?(Ye=re.x,Dt=re.y,kt=re.z):(Ye=0,Dt=0,kt=0);const ft=Le.convert(X.format),cn=Le.convert(X.type);let Ge;X.isData3DTexture?(me.setTexture3D(X,0),Ge=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(me.setTexture2DArray(X,0),Ge=q.TEXTURE_2D_ARRAY):(me.setTexture2D(X,0),Ge=q.TEXTURE_2D),E.activeTexture(q.TEXTURE0),E.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),E.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),E.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);const En=E.getParameter(q.UNPACK_ROW_LENGTH),dt=E.getParameter(q.UNPACK_IMAGE_HEIGHT),Pn=E.getParameter(q.UNPACK_SKIP_PIXELS),qn=E.getParameter(q.UNPACK_SKIP_ROWS),On=E.getParameter(q.UNPACK_SKIP_IMAGES);E.pixelStorei(q.UNPACK_ROW_LENGTH,Yt.width),E.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Yt.height),E.pixelStorei(q.UNPACK_SKIP_PIXELS,He),E.pixelStorei(q.UNPACK_SKIP_ROWS,rt),E.pixelStorei(q.UNPACK_SKIP_IMAGES,lt);const Ta=A.isDataArrayTexture||A.isData3DTexture,Lt=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const jt=$.get(A),ai=$.get(X),Ft=$.get(jt.__renderTarget),Ci=$.get(ai.__renderTarget);E.bindFramebuffer(q.READ_FRAMEBUFFER,Ft.__webglFramebuffer),E.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let gi=0;gi<We;gi++)Ta&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,$.get(A).__webglTexture,ie,lt+gi),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,$.get(X).__webglTexture,Pe,kt+gi)),q.blitFramebuffer(He,rt,ze,Ie,Ye,Dt,ze,Ie,q.DEPTH_BUFFER_BIT,q.NEAREST);E.bindFramebuffer(q.READ_FRAMEBUFFER,null),E.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ie!==0||A.isRenderTargetTexture||$.has(A)){const jt=$.get(A),ai=$.get(X);E.bindFramebuffer(q.READ_FRAMEBUFFER,ge),E.bindFramebuffer(q.DRAW_FRAMEBUFFER,Z);for(let Ft=0;Ft<We;Ft++)Ta?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.__webglTexture,ie,lt+Ft):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,jt.__webglTexture,ie),Lt?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ai.__webglTexture,Pe,kt+Ft):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ai.__webglTexture,Pe),ie!==0?q.blitFramebuffer(He,rt,ze,Ie,Ye,Dt,ze,Ie,q.COLOR_BUFFER_BIT,q.NEAREST):Lt?q.copyTexSubImage3D(Ge,Pe,Ye,Dt,kt+Ft,He,rt,ze,Ie):q.copyTexSubImage2D(Ge,Pe,Ye,Dt,He,rt,ze,Ie);E.bindFramebuffer(q.READ_FRAMEBUFFER,null),E.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Lt?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(Ge,Pe,Ye,Dt,kt,ze,Ie,We,ft,cn,Yt.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(Ge,Pe,Ye,Dt,kt,ze,Ie,We,ft,Yt.data):q.texSubImage3D(Ge,Pe,Ye,Dt,kt,ze,Ie,We,ft,cn,Yt):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Pe,Ye,Dt,ze,Ie,ft,cn,Yt.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Pe,Ye,Dt,Yt.width,Yt.height,ft,Yt.data):q.texSubImage2D(q.TEXTURE_2D,Pe,Ye,Dt,ze,Ie,ft,cn,Yt);E.pixelStorei(q.UNPACK_ROW_LENGTH,En),E.pixelStorei(q.UNPACK_IMAGE_HEIGHT,dt),E.pixelStorei(q.UNPACK_SKIP_PIXELS,Pn),E.pixelStorei(q.UNPACK_SKIP_ROWS,qn),E.pixelStorei(q.UNPACK_SKIP_IMAGES,On),Pe===0&&X.generateMipmaps&&q.generateMipmap(Ge),E.unbindTexture()},this.initRenderTarget=function(A){$.get(A).__webglFramebuffer===void 0&&me.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?me.setTextureCube(A,0):A.isData3DTexture?me.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?me.setTexture2DArray(A,0):me.setTexture2D(A,0),E.unbindTexture()},this.resetState=function(){z=0,G=0,ne=null,E.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),i.unpackColorSpace=xt._getUnpackColorSpace()}}const o2=()=>{const s=de.useRef(null);return de.useEffect(()=>{const e=s.current;if(!e)return;const i=new WE,r=new up(-1,1,1,-1,0,1),l=new s2({antialias:!1,alpha:!0,powerPreference:"high-performance"});l.setPixelRatio(Math.min(window.devicePixelRatio,2)),l.setSize(e.clientWidth,e.clientHeight),e.appendChild(l.domElement);const c=`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `,f=`
      uniform float uTime;
      uniform vec2 uResolution;
      varying vec2 vUv;

      // Simple 2D Simplex Noise generator
      vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
      float snoise(vec2 v){
        const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                           -0.577350269189626, 0.024390243902439);
        vec2 i  = floor(v + dot(v, C.yy) );
        vec2 x0 = v -   i + dot(i, C.xx);
        vec2 i1;
        i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod(i, 289.0);
        vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
        + i.x + vec3(0.0, i1.x, 1.0 ));
        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
        m = m*m ;
        m = m*m ;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 ox = floor(x + 0.5);
        vec3 a0 = x - ox;
        m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
        vec3 g;
        g.x  = a0.x  * x0.x  + h.x  * x0.y;
        g.yz = a0.yz * x12.xz + h.yz * x12.yw;
        return 130.0 * dot(m, g);
      }

      void main() {
        vec2 st = gl_FragCoord.xy / uResolution.xy;
        st.x *= uResolution.x / uResolution.y;

        // Flowing noise domain warping
        vec2 q = vec2(0.0);
        q.x = snoise(st + 0.05 * uTime);
        q.y = snoise(st + vec2(1.0));

        vec2 r = vec2(0.0);
        r.x = snoise(st + 1.0 * q + vec2(1.7, 9.2) + 0.15 * uTime);
        r.y = snoise(st + 1.0 * q + vec2(8.3, 2.8) + 0.126 * uTime);

        float f = snoise(st + r);

        vec3 colBase = vec3(0.176, 0.447, 0.561); // #2d728f
        vec3 colDark = vec3(0.118, 0.302, 0.380); // #1e4d61
        vec3 colLight = vec3(0.231, 0.557, 0.647); // #3b8ea5

        vec3 color = mix(colBase, colDark, clamp(length(q), 0.0, 1.0));
        color = mix(color, colLight, clamp(abs(r.x), 0.0, 1.0));

        gl_FragColor = vec4(color, 0.95);
      }
    `,p={uTime:{value:0},uResolution:{value:new Tt(e.clientWidth,e.clientHeight)}},m=new nl(2,2),h=new Ri({vertexShader:c,fragmentShader:f,uniforms:p,transparent:!0}),v=new Wi(m,h);i.add(v);const _=window.matchMedia("(prefers-reduced-motion: reduce)");let g=_.matches,y=!0,b=document.hidden,w=null,S=0,x=performance.now();const F=()=>{p.uTime.value=S,l.render(i,r)},D=()=>{w!==null&&(cancelAnimationFrame(w),w=null)},C=V=>{if(g||!y||b){w=null;return}const Y=Math.min((V-x)/1e3,.1);x=V,S+=Y,F(),w=requestAnimationFrame(C)},L=()=>{if(g){D(),F();return}!y||b||w!==null||(x=performance.now(),w=requestAnimationFrame(C))};F(),L();const O=new IntersectionObserver(V=>{var Y;y=((Y=V[0])==null?void 0:Y.isIntersecting)??!0,y?L():D()},{threshold:0});O.observe(e);const I=()=>{b=document.hidden,b?D():L()};document.addEventListener("visibilitychange",I);const T=V=>{g=V.matches,L()};_.addEventListener("change",T);const B=()=>{if(!e)return;const V=e.clientWidth,Y=e.clientHeight;l.setSize(V,Y),p.uResolution.value.set(V,Y),(g||!y||b)&&F()},j=new ResizeObserver(()=>B());return j.observe(e),()=>{D(),O.disconnect(),document.removeEventListener("visibilitychange",I),_.removeEventListener("change",T),j.disconnect(),m.dispose(),h.dispose(),l.dispose(),e.contains(l.domElement)&&e.removeChild(l.domElement)}},[]),U.jsx("div",{ref:s,style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",overflow:"hidden",pointerEvents:"none",zIndex:0}})};function l2(){const s=de.useRef(null),[e,i]=de.useState(!1),[r,l]=de.useState(!1),c=Yh(),f=de.useRef({startX:0,scrollLeft:0,velocity:0,lastX:0,dragDistance:0,rafId:null}),p=Ee=>{Ee.target.closest("a, button")||(Ee.preventDefault(),i(!0),cancelAnimationFrame(f.current.rafId),f.current.startX=Ee.pageX-s.current.offsetLeft,f.current.scrollLeft=s.current.scrollLeft,f.current.lastX=Ee.pageX,f.current.velocity=0,f.current.dragDistance=0)},m=Ee=>{if(!e)return;Ee.preventDefault();const te=(Ee.pageX-s.current.offsetLeft-f.current.startX)*1.5,Ae=Math.abs(Ee.pageX-f.current.lastX);f.current.dragDistance+=Ae,f.current.velocity=Ee.pageX-f.current.lastX,f.current.lastX=Ee.pageX,s.current.scrollLeft=f.current.scrollLeft-te},h=Ee=>{f.current.dragDistance<5&&c(Ee)},v=Ee=>{if(!s.current)return;const Be=Math.min(380,s.current.clientWidth*.85);s.current.scrollBy({left:Ee*Be,behavior:"smooth"})},_=Ee=>{const Be=Ee.currentTarget.getBoundingClientRect();Ee.currentTarget.style.setProperty("--mx",`${Ee.clientX-Be.left}px`),Ee.currentTarget.style.setProperty("--my",`${Ee.clientY-Be.top}px`)},g=()=>{s.current&&Math.abs(f.current.velocity)>.01&&(s.current.scrollLeft-=f.current.velocity*15,f.current.velocity*=.95,f.current.rafId=requestAnimationFrame(g))},y=()=>{e&&(i(!1),g())},b=()=>{e&&(i(!1),g())},w=async()=>{try{await navigator.clipboard.writeText("caiaygelli@gmail.com"),l(!0),window.setTimeout(()=>l(!1),2e3)}catch{l(!1)}};de.useEffect(()=>{const Ee={threshold:.1,rootMargin:"0px 0px -50px 0px"},Be=new IntersectionObserver(Ae=>{Ae.forEach(Se=>{Se.isIntersecting&&Se.target.classList.add("reveal-visible")})},Ee);return document.querySelectorAll(".reveal").forEach(Ae=>Be.observe(Ae)),()=>Be.disconnect()},[]),de.useEffect(()=>()=>cancelAnimationFrame(f.current.rafId),[]);const S={maxWidth:"1100px",margin:"0 auto",padding:"0 1.5rem"},x={padding:"4rem 0 3.25rem 0",textAlign:"left",color:"#fdf9d2"},F={fontSize:"3.5rem",fontWeight:"800",margin:"0 0 0.85rem 0",lineHeight:"1.08",letterSpacing:"-0.02em"},D={fontSize:"1.25rem",fontWeight:"600",margin:"0.75rem 0 0.5rem 0",color:"#fdf9d2"},C={color:"#1e4d61",fontSize:"1.85rem",fontWeight:"700",margin:"2.5rem 0 1.25rem 0",textAlign:"left"},L={minWidth:"335px",maxWidth:"355px",flexShrink:0,padding:"1.25rem",borderRadius:"14px",display:"flex",flexDirection:"column",overflow:"hidden",textAlign:"left"},O={display:"flex",overflowX:"auto",gap:"1.5rem",padding:"1rem 0.5rem 1.5rem 0.5rem",cursor:e?"grabbing":"grab",WebkitOverflowScrolling:"touch",scrollbarWidth:"none",msOverflowStyle:"none"},I={backgroundColor:"#1e3158",color:"#fdf9d2",fontSize:"0.74rem",fontWeight:"700",padding:"0.24rem 0.58rem",borderRadius:"4px",letterSpacing:"0.04em",fontFamily:"monospace"},T={width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.75rem",fontWeight:"600",letterSpacing:"0.15em",textTransform:"uppercase",position:"relative",overflow:"hidden"},B={position:"absolute",inset:0,backgroundImage:"linear-gradient(#ffffff0a 1px, transparent 1px), linear-gradient(90deg, #ffffff0a 1px, transparent 1px)",backgroundSize:"20px 20px",pointerEvents:"none"},j={position:"absolute",inset:0,backgroundImage:"linear-gradient(#0000000a 1px, transparent 1px), linear-gradient(90deg, #0000000a 1px, transparent 1px)",backgroundSize:"20px 20px",pointerEvents:"none"},V={margin:"2.75rem 0",border:"none",height:"0",borderTop:"2px solid rgba(45, 114, 143, 0.22)"},Y={marginBottom:"2rem",paddingLeft:"1.25rem",borderLeft:"4px solid #2D728F",textAlign:"left"},ue={display:"flex",justifyContent:"space-between",alignItems:"baseline",flexWrap:"wrap",gap:"0.5rem"},ge={fontSize:"1.15rem",fontWeight:"700",margin:"0",color:"#0F172A"},Z={color:"#475569",fontSize:"0.85rem",fontWeight:"600",fontFamily:"monospace"},z={color:"#1e4d61",fontSize:"0.95rem",fontStyle:"italic",margin:"0.25rem 0 0.75rem 0"},G={listStyleType:"disc",marginLeft:"1.25rem",paddingLeft:"0",lineHeight:"1.55",fontSize:"0.95rem",color:"#1f2734"},ne={textAlign:"left",fontSize:"1.02rem",fontWeight:"700",color:"#1E4D61",margin:"1.25rem 0 0.55rem 0",fontFamily:"monospace",letterSpacing:"0.03em"},fe={color:"#1e3158",fontWeight:"700",textDecoration:"none"},J=`url("data:image/svg+xml;utf8,${`
    <svg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'>
    <rect fill='%23ffffff' width='24' height='24'/>
    <defs>
        <linearGradient id='a' x1='0' x2='0' y1='0' y2='1'>
        <stop offset='0' stop-color='%232d728f'/>
        <stop offset='1' stop-color='%23244F67'/>
        </linearGradient>
    </defs>
    <pattern id='b' width='18' height='15' patternUnits='userSpaceOnUse'>
        <circle fill='%23ffffff' cx='9' cy='9' r='9'/>
    </pattern>
    <rect width='100%' height='100%' fill='url(%23a)'/>
    <rect width='100%' height='100%' fill='url(%23b)' fill-opacity='0.04'/>
    </svg>
  `.replace(/\n/g,"").replace(/\s+/g," ")}")`,Te=`url("data:image/svg+xml;utf8,${`
    <svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>
      <filter id='n'>
        <feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/>
      </filter>
      <rect width='100%' height='100%' filter='url(%23n)' opacity='1'/>
    </svg>
  `.replace(/\n/g,"").replace(/\s+/g," ")}")`;return U.jsxs("div",{children:[U.jsx("style",{children:`
        body, html {
          margin: 0;
          background-image: ${J};
          background-attachment: fixed;
          background-size: cover;
          background-color: #2d728f;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }

        .no-scrollbar::-webkit-scrollbar { display: none; }

        .home-hero-banner {
          background:
            radial-gradient(circle at 88% 22%, rgba(125, 211, 252, 0.16), transparent 45%),
            #2d728f;
          border-bottom: 3px solid #1e3158;
          position: relative;
          overflow: hidden;
          isolation: isolate;
        }

        

        .home-hud-corner {
          position: absolute;
          width: 18px;
          height: 18px;
          border-color: rgba(253, 249, 210, 0.42);
          border-style: solid;
          pointer-events: none;
          z-index: 4;
        }
        .home-hud-tl { top: 14px; left: 14px; border-width: 2px 0 0 2px; }
        .home-hud-tr { top: 14px; right: 14px; border-width: 2px 2px 0 0; }
        .home-hud-bl { bottom: 14px; left: 14px; border-width: 0 0 2px 2px; }
        .home-hud-br { bottom: 14px; right: 14px; border-width: 0 2px 2px 0; }

        .home-content-shell {
          background-color: #fdf9d2ff;
          position: relative;
          min-height: 100vh;
          padding: 2rem 0 4rem 0;
        }

        .home-noise-overlay {
          position: absolute;
          inset: 0;
          background-image: ${Te};
          background-repeat: repeat;
          opacity: 0.03;
          pointer-events: none;
          z-index: 0;
        }

        .hero-link {
          color: #fdf9d2;
          font-weight: 700;
          text-decoration: none;
          padding: 0.25rem 0.65rem;
          border-radius: 6px;
          background: rgba(30, 49, 88, 0.42);
          border: 1px solid rgba(253, 249, 210, 0.28);
          transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }

        .hero-link:hover {
          background: #1e3158;
          border-color: #fdf9d2;
          color: #fdf9d2;
          transform: translateY(-1px);
        }

        .project-card {
          position: relative;
          background: linear-gradient(165deg, #4399b1 0%, #348197 100%) !important;
          border: 1px solid rgba(253, 249, 210, 0.22) !important;
          box-shadow:
            0 1px 0 rgba(255, 255, 255, 0.16) inset,
            0 12px 24px -10px rgba(15, 23, 42, 0.35) !important;
          border-radius: 14px;
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }

        .project-card::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.25s ease;
          background: radial-gradient(
            320px circle at var(--mx, 50%) var(--my, 50%),
            rgba(253, 249, 210, 0.18),
            transparent 65%
          );
          z-index: 1;
        }

        .project-card > * {
          position: relative;
          z-index: 2;
        }

        .project-card:hover {
          transform: translateY(-4px) !important;
          box-shadow:
            0 1px 0 rgba(255, 255, 255, 0.24) inset,
            0 18px 34px -10px rgba(15, 23, 42, 0.42) !important;
          border-color: rgba(253, 249, 210, 0.55) !important;
        }

        .project-card:hover::before {
          opacity: 1;
        }

        .home-media {
          width: 100%;
          aspect-ratio: 16 / 10;
          border-radius: 8px;
          overflow: hidden;
          margin-bottom: 1rem;
          background-color: #162442;
          border: 1px solid rgba(15, 23, 42, 0.28);
        }

        .home-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .project-card:hover .home-media img {
          transform: scale(1.03);
        }

        .archive-endcap {
          background: linear-gradient(165deg, #243b64 0%, #162442 100%) !important;
          border: 1.5px dashed rgba(253, 249, 210, 0.55) !important;
          color: #fdf9d2 !important;
          justify-content: center;
          align-items: flex-start;
          cursor: pointer;
        }

        .archive-endcap:hover {
          border-style: solid !important;
          border-color: #7dd3fc !important;
        }

        .carousel-nav-btn {
          background-color: #fdf9d2;
          color: #1e3158;
          border: 1.5px solid #1e3158;
          border-radius: 8px;
          padding: 0.42rem 0.72rem;
          font-size: 0.85rem;
          font-weight: 700;
          font-family: monospace;
          cursor: pointer;
          transition: background-color 0.16s ease, color 0.16s ease, transform 0.16s ease;
        }

        .carousel-nav-btn:hover {
          background-color: #1e3158;
          color: #fdf9d2;
          transform: translateY(-1px);
        }

        .cg-btn {
          transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
                      background-color 0.22s ease,
                      box-shadow 0.22s ease,
                      border-color 0.22s ease;
        }

        .cg-btn:hover {
          background-color: #2d728f !important;
          border-color: #51a4bb !important;
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 10px 22px rgba(45, 114, 143, 0.32) !important;
        }

        .skill-pill {
          background-color: #2d728f;
          color: #fdf9d2;
          padding: 0.36rem 0.78rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          border: 1px solid rgba(30, 49, 88, 0.35);
          transition: transform 0.16s ease, background-color 0.16s ease;
        }

        .skill-pill:hover {
          background-color: #1e3158;
          transform: translateY(-1px);
        }

        .card-link:hover {
          text-decoration: underline !important;
        }

        .reveal {
          opacity: 0;
          transform: translateY(24px);
          transition: all 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .reveal-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .project-card:focus-visible,
        .cg-btn:focus-visible,
        .carousel-nav-btn:focus-visible,
        .hero-link:focus-visible,
        a:focus-visible,
        button:focus-visible {
          outline: 2px solid #1e3158;
          outline-offset: 2px;
        }

        @media (prefers-reduced-motion: reduce) {
          .project-card,
          .project-card::before,
          .home-media img,
          .cg-btn,
          .carousel-nav-btn,
          .hero-link,
          .skill-pill,
          .reveal {
            transition: none !important;
          }
          .project-card:hover,
          .project-card:hover .home-media img {
            transform: none !important;
          }
          .reveal {
            opacity: 1;
            transform: none;
          }
        }
      `}),U.jsxs("div",{style:{maxWidth:"1100px",margin:"2rem auto",borderRadius:"10px",overflow:"clip",boxShadow:"0 25px 50px -12px rgba(0, 0, 0, 0.45), 0 10px 20px -5px rgba(0, 0, 0, 0.3)",position:"relative",isolation:"isolate"},children:[U.jsxs("div",{className:"home-hero-banner",children:[U.jsx("span",{className:"home-hud-corner home-hud-tl","aria-hidden":"true"}),U.jsx("span",{className:"home-hud-corner home-hud-tr","aria-hidden":"true"}),U.jsx("span",{className:"home-hud-corner home-hud-bl","aria-hidden":"true"}),U.jsx("span",{className:"home-hud-corner home-hud-br","aria-hidden":"true"}),U.jsx(o2,{}),U.jsx("div",{style:{...S,zIndex:10,position:"relative"},children:U.jsxs("div",{style:x,children:[U.jsx("h1",{style:F,children:"Caia Gelli"}),U.jsxs("div",{style:{fontSize:"0.95rem",marginBottom:"1.35rem",display:"flex",flexWrap:"wrap",gap:"0.6rem",alignItems:"center"},children:[U.jsx("a",{href:"https://www.linkedin.com/in/caia-gelli-14b6a3225/",target:"_blank",rel:"noopener noreferrer",className:"hero-link",children:"LinkedIn ↗"}),U.jsx("a",{href:"https://github.com/CaiaG",target:"_blank",rel:"noopener noreferrer",className:"hero-link",children:"GitHub ↗"}),U.jsx("a",{href:"https://www.artstation.com/caiagelli9",target:"_blank",rel:"noopener noreferrer",className:"hero-link",children:"ArtStation ↗"})]}),U.jsx("h2",{style:D,children:"Real-Time 3D Graphics Engineer & Technical Artist | C++, Unreal Engine | Prototyping & Pipeline"}),U.jsx("p",{style:{fontSize:"0.96rem",lineHeight:"1.6",maxWidth:"750px",margin:"0.5rem 0 0 0",color:"rgba(253, 249, 210, 0.94)"},children:"Real-time 3D graphics engineer & technical artist with a passion for games and animation. Interests include rendering, tool prototyping, environmental storytelling, and interactive mechanics. I enjoy building artist-facing toolsets, PBR material graphs, custom shaders and procedural terrain systems in Unreal Engine and Houdini. My experience includes writing procedural generation algorithms in C++, building automated asset pipelines, and developing low-level C++ and GLSL graphics systems."})]})})]}),U.jsxs("div",{className:"home-content-shell",children:[U.jsx("div",{className:"home-noise-overlay","aria-hidden":"true"}),U.jsxs("div",{style:{...S,position:"relative",zIndex:1},children:[U.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem",margin:"0.5rem 0 0.75rem 0"},children:[U.jsx("h2",{style:{...C,margin:0},children:"Featured Projects"}),U.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem",flexWrap:"wrap"},children:[U.jsx("button",{type:"button",className:"carousel-nav-btn","aria-label":"Scroll featured projects left",onClick:()=>v(-1),children:"←"}),U.jsx("button",{type:"button",className:"carousel-nav-btn","aria-label":"Scroll featured projects right",onClick:()=>v(1),children:"→"}),U.jsxs("button",{type:"button",className:"cg-btn",onClick:()=>c("/CGProjects"),style:{backgroundColor:"#1e3158",color:"#fdf9d2",border:"1px solid #3B8EA5",borderRadius:"10px",padding:"0.7rem 1.3rem",fontSize:"0.95rem",fontWeight:"700",letterSpacing:"0.02em",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:"0.5rem",boxShadow:"0 6px 16px rgba(30, 49, 88, 0.25)"},children:[U.jsx("span",{children:"Explore CG Projects"}),U.jsx("span",{"aria-hidden":"true",children:"→"})]})]})]}),U.jsxs("div",{style:O,className:"no-scrollbar",ref:s,onMouseDown:p,onMouseLeave:y,onMouseUp:b,onMouseMove:m,children:[U.jsxs("div",{className:"project-card",style:{...L,cursor:"pointer"},onMouseMove:_,onClick:()=>h("/CGProjects"),children:[U.jsx("div",{className:"home-media",children:U.jsx("img",{src:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/caia-gelli-sdfyoshi%20(1).jpg",alt:"Interactive Computer Graphics"})}),U.jsx("h3",{style:{fontSize:"1.15rem",fontWeight:"700",margin:"0 0 0.5rem 0",textAlign:"left",color:"#0F172A"},children:"Interactive Computer Graphics"}),U.jsx("p",{style:{fontSize:"0.94rem",color:"#111827",flexGrow:1,lineHeight:"1.45",textAlign:"left",margin:"0 0 1rem 0"},children:"Portfolio including: Mini Minecraft using C++ and OpenGL (procedural terrain, texturing and L-system implementations), Rasterizer in OpenGL & Ray/Path tracer using Monte Carlo approximation, 3D Modeling, etc."}),U.jsxs("div",{style:{display:"flex",gap:"0.4rem",flexWrap:"wrap",marginBottom:"0.9rem"},children:[U.jsx("span",{style:I,children:"C++"}),U.jsx("span",{style:I,children:"GLSL"})]}),U.jsx("div",{style:{display:"flex",gap:"0.75rem",fontSize:"0.85rem"},children:U.jsx("a",{href:"https://www.artstation.com/caiagelli9",target:"_blank",rel:"noopener noreferrer",className:"card-link",style:fe,children:"Portfolio ↗"})})]}),U.jsxs("div",{className:"project-card",style:L,onMouseMove:_,children:[U.jsx("div",{className:"home-media",children:U.jsx("img",{src:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/168e6f10184f02302ad51bb1399ba68bc9acca85/src/assets/redsequence.jpg",alt:"SPH Implementation"})}),U.jsx("h3",{style:{fontSize:"1.15rem",fontWeight:"700",margin:"0 0 0.5rem 0",textAlign:"left",color:"#0F172A"},children:"Smoothed Particle Hydrodynamics Implementation in Houdini"}),U.jsx("p",{style:{fontSize:"0.94rem",color:"#111827",flexGrow:1,lineHeight:"1.45",textAlign:"left",margin:"0 0 1rem 0"},children:"A custom SPH solver with pressure, viscosity, and surface tension. It applies XSPH smoothing, hybrid pressure solvers, and dynamic time stepping for stability. Supports 3K+ particles at 30 FPS."}),U.jsxs("div",{style:{display:"flex",gap:"0.4rem",flexWrap:"wrap",marginBottom:"0.9rem"},children:[U.jsx("span",{style:I,children:"HOUDINI"}),U.jsx("span",{style:I,children:"VEX"})]}),U.jsxs("div",{style:{display:"flex",gap:"0.6rem",fontSize:"0.85rem",flexWrap:"wrap"},children:[U.jsx("a",{href:"https://github.com/CaiaG/SPHFluidSimulation-in-Houdini",target:"_blank",rel:"noopener noreferrer",className:"card-link",style:fe,children:"Code"}),U.jsx("span",{style:{color:"#1e3158"},children:"|"}),U.jsx("a",{href:"https://docs.google.com/presentation/d/16x6bA4EYJor1JWqmlA5Iz0BD-3cVK-eLnIrsPnyrGdA/edit?usp=sharing",target:"_blank",rel:"noopener noreferrer",className:"card-link",style:fe,children:"Presentation"}),U.jsx("span",{style:{color:"#1e3158"},children:"|"}),U.jsx("a",{href:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/168e6f10184f02302ad51bb1399ba68bc9acca85/src/assets/ProjectSpecificationGuideFinalDraft.pdf",target:"_blank",rel:"noopener noreferrer",className:"card-link",style:fe,children:"Writeup"})]})]}),U.jsxs("div",{className:"project-card",style:L,onMouseMove:_,children:[U.jsx("div",{className:"home-media",children:U.jsx("img",{src:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/treerev1.png",alt:"Dragon's Blood Tree Kit",loading:"lazy",decoding:"async",sizes:"(max-width: 768px) 85vw, 355px"})}),U.jsx("h3",{style:{fontSize:"1.15rem",fontWeight:"700",margin:"0 0 0.5rem 0",textAlign:"left",color:"#0F172A"},children:"Dragon's Blood Tree Kit (In Progress)"}),U.jsx("p",{style:{fontSize:"0.94rem",color:"#111827",flexGrow:1,lineHeight:"1.45",textAlign:"left",margin:"0 0 1rem 0"},children:"Procedural modular foliage kit for a dragon's blood tree, synthesized in Unreal Engine and experimenting with different techniques to optimize performance. Uses an L-system branching algorithm to replicate the unique branching pattern and umbrella shape canopy."}),U.jsxs("div",{style:{display:"flex",gap:"0.4rem",flexWrap:"wrap",marginBottom:"0.9rem"},children:[U.jsx("span",{style:I,children:"Unreal Engine"}),U.jsx("span",{style:I,children:"Blender"}),U.jsx("span",{style:I,children:"L-Systems"})]}),U.jsx("div",{style:{display:"flex",gap:"0.75rem",fontSize:"0.85rem"},children:U.jsx("a",{href:"https://app.milanote.com/1W3ZZU1Qvua02H/dragon-tree?p=m441fkw92yV",target:"_blank",rel:"noopener noreferrer",className:"card-link",style:fe,children:"Progress Board ↗"})})]}),U.jsxs("div",{className:"project-card",style:L,onMouseMove:_,children:[U.jsx("div",{className:"home-media",children:U.jsx("img",{src:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/5b4e4f27a758f42e7e6a7e4be296d8ca987a6e70/src/assets/pig3.png",alt:"Procedural Erosion & Weathering System",loading:"lazy",decoding:"async",sizes:"(max-width: 768px) 85vw, 355px"})}),U.jsx("h3",{style:{fontSize:"1.15rem",fontWeight:"700",margin:"0 0 0.5rem 0",textAlign:"left",color:"#0F172A"},children:"Procedural Erosion & Weathering System (Houdini/VEX)"}),U.jsx("p",{style:{fontSize:"0.94rem",color:"#111827",flexGrow:1,lineHeight:"1.45",textAlign:"left",margin:"0 0 1rem 0"},children:"Procedural weathering system that uses curvature, occlusion, and surface orientation to drive erosion and dirt/dust accumulation directly on polygon geometry."}),U.jsxs("div",{style:{display:"flex",gap:"0.4rem",flexWrap:"wrap",marginBottom:"0.9rem"},children:[U.jsx("span",{style:I,children:"Houdini"}),U.jsx("span",{style:I,children:"VEX"})]}),U.jsx("div",{style:{display:"flex",gap:"0.75rem",fontSize:"0.85rem"},children:U.jsx("a",{href:"https://app.milanote.com/1X9rnD109ulCdD?p=qvqugbdR6DK",target:"_blank",rel:"noopener noreferrer",className:"card-link",style:fe,children:"Project Board ↗"})})]}),U.jsxs("div",{className:"project-card",style:L,onMouseMove:_,children:[U.jsx("div",{className:"home-media",children:U.jsx("img",{src:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/IMG_9258.JPEG",alt:"Virtual Assistant",loading:"lazy",decoding:"async",sizes:"(max-width: 768px) 85vw, 355px"})}),U.jsx("h3",{style:{fontSize:"1.15rem",fontWeight:"700",margin:"0 0 0.5rem 0",textAlign:"left",color:"#0F172A"},children:"Virtual Assistant for OR Planner"}),U.jsx("p",{style:{fontSize:"0.94rem",color:"#111827",flexGrow:1,lineHeight:"1.45",textAlign:"left",margin:"0 0 1rem 0"},children:"Prototype for the assistant of an Operation Room planning application made in Unreal Engine. Integrates Convai and Kokoro (via FastAPI) for real-time voice interaction and character animation. Demoed on virtual production stage."}),U.jsxs("div",{style:{display:"flex",gap:"0.4rem",flexWrap:"wrap",marginBottom:"0.9rem"},children:[U.jsx("span",{style:I,children:"Unreal Engine"}),U.jsx("span",{style:I,children:"FastAPI"}),U.jsx("span",{style:I,children:"Docker"}),U.jsx("span",{style:I,children:"Python"})]}),U.jsx("div",{style:{display:"flex",gap:"0.75rem",fontSize:"0.85rem"},children:U.jsx("a",{href:"https://github.com/CaiaG/TTSandASRforVirtualAssistantProject",target:"_blank",rel:"noopener noreferrer",className:"card-link",style:fe,children:"Code & Demo ↗"})})]}),U.jsxs("div",{className:"project-card",style:L,onMouseMove:_,children:[U.jsx("div",{className:"home-media",children:U.jsxs("div",{style:{...T,background:"radial-gradient(circle at 50% 35%, #32497a 0%, #1c2842 78%)",color:"#7dd3fc"},children:[U.jsx("div",{style:B}),U.jsxs("div",{style:{zIndex:1,display:"flex",flexDirection:"column",alignItems:"center"},children:[U.jsxs("svg",{width:"56",height:"56",viewBox:"0 0 512 512",fill:"currentColor",xmlns:"http://www.w3.org/2000/svg",style:{marginBottom:"8px"},children:[U.jsx("path",{opacity:"0.4",d:"M64 64h64v16H80v48H64V64zm320 0h64v64h-16V80h-48V64zM64 384h16v48h48v16H64v-64zm384 0v64h-64v-16h48v-48h16z"}),U.jsx("path",{opacity:"0.25",d:"M128 128h256v16H128zm0 240h256v16H128zm0-240v256h-16V128zm256 0v256h16V128z"}),U.jsx("circle",{cx:"128",cy:"128",r:"8"}),U.jsx("circle",{cx:"384",cy:"128",r:"8"}),U.jsx("circle",{cx:"128",cy:"384",r:"8"}),U.jsx("circle",{cx:"384",cy:"384",r:"8"}),U.jsx("circle",{cx:"256",cy:"176",r:"14"}),U.jsx("path",{d:"M248 188h16v24h-16z"}),U.jsx("path",{d:"M256 200c-66.3 0-120 53.7-120 120h240c0-66.3-53.7-120-120-120z"}),U.jsx("path",{d:"M112 332h288v16c0 8.8-7.2 16-16 16H128c-8.8 0-16-7.2-16-16v-16z"}),U.jsx("path",{d:"M360 190l6 18 18 6-18 6-6 18-6-18-18-6 18-6z"}),U.jsx("path",{opacity:"0.7",d:"M160 210l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"})]}),U.jsx("div",{style:{fontFamily:"monospace",opacity:.9},children:"OPTAIMEAL Prototype"})]})]})}),U.jsx("h3",{style:{fontSize:"1.15rem",fontWeight:"700",margin:"0 0 0.5rem 0",textAlign:"left",color:"#0F172A"},children:"OPTAIMEAL Prototype"}),U.jsx("p",{style:{fontSize:"0.94rem",color:"#111827",flexGrow:1,lineHeight:"1.45",textAlign:"left",margin:"0 0 1rem 0"},children:"OPTAIMEAL is a full-stack meal planning and logistics web application built with React, TypeScript, FastAPI, and SQLite that streamlines custom menu curation and scheduling."}),U.jsxs("div",{style:{display:"flex",gap:"0.4rem",flexWrap:"wrap",marginBottom:"0.9rem"},children:[U.jsx("span",{style:I,children:"SQL"}),U.jsx("span",{style:I,children:"Python"}),U.jsx("span",{style:I,children:"TypeScript"}),U.jsx("span",{style:I,children:"FastAPI"}),U.jsx("span",{style:I,children:"React"})]}),U.jsx("div",{style:{display:"flex",gap:"0.75rem",fontSize:"0.85rem"},children:U.jsx("a",{href:"https://github.com/CaiaG/Optaimeal-Prototype/tree/dev",target:"_blank",rel:"noopener noreferrer",className:"card-link",style:fe,children:"Code ↗"})})]}),U.jsxs("div",{className:"project-card",style:L,onMouseMove:_,children:[U.jsx("div",{className:"home-media",children:U.jsxs("div",{style:{...T,background:"radial-gradient(circle at 50% 35%, #1e2f54 0%, #0f172a 78%)",color:"#7dd3fc"},children:[U.jsx("div",{style:B}),U.jsxs("div",{style:{zIndex:1,display:"flex",flexDirection:"column",alignItems:"center"},children:[U.jsx("svg",{width:"48",height:"48",viewBox:"0 0 640 640",fill:"currentColor",xmlns:"http://www.w3.org/2000/svg",style:{marginBottom:"8px"},children:U.jsx("path",{d:"M310.6 194.3L243.4 222.5L243.4 107.2L188.7 297.5L243.4 273.3L243.4 403.6L310.6 194.3zM227.4 97.6L226.1 102.3L210.9 155.2C170.6 170.7 142 209.8 142 255.5C142 307.8 176.3 351.4 225.4 361L225.4 414.6C147.5 404.1 90 336.4 90 255.6C90 175.1 149.8 108.4 227.4 97.6zM538.8 544.8C527.6 556 515.7 557.1 510.2 555.3C504.8 553.5 483.1 535.4 449.8 510.9C416.5 486.3 416.2 475.2 406.8 454.2C397.4 433.3 376.4 411.6 349.3 401.8L339.6 387.1C314.9 404 286.6 414 258.3 415.8L260.4 409.2L276.3 359.7C322.8 347.8 357.2 305.7 357.2 255.5C357.2 201 318.8 153.4 261.2 148.4L261.2 96.3C344.4 101.4 410 170.8 410 255.6C410 289.2 398.8 320.3 381 346L395.6 355.6C405.4 382.7 427.1 403.6 448 413C468.9 422.4 480.2 422.7 504.8 456C529.4 489.2 547.5 510.9 549.3 516.3C551.1 521.7 550 533.6 538.8 544.8zM528.9 526.9C528.9 522.5 525.3 518.9 520.9 518.9C516.5 518.9 512.9 522.5 512.9 526.9C512.9 531.3 516.5 534.9 520.9 534.9C525.3 534.9 528.9 531.3 528.9 526.9z"})}),U.jsx("div",{style:{fontFamily:"monospace",opacity:.9},children:"DISTRIBUTED SEARCH"})]})]})}),U.jsx("h3",{style:{fontSize:"1.15rem",fontWeight:"700",margin:"0 0 0.5rem 0",textAlign:"left",color:"#0F172A"},children:"Distributed Search Engine"}),U.jsx("p",{style:{fontSize:"0.94rem",color:"#111827",flexGrow:1,lineHeight:"1.45",textAlign:"left",margin:"0 0 1rem 0"},children:"A full-stack search engine with distributed crawling, indexing, and ranking across 50k+ pages. Includes scalable inverted index with hash-based partitioning that ranks 5k+ terms with TF-IDF and PageRank."}),U.jsxs("div",{style:{display:"flex",gap:"0.4rem",flexWrap:"wrap",marginBottom:"0.9rem"},children:[U.jsx("span",{style:I,children:"Distributed Systems"}),U.jsx("span",{style:I,children:"Java"}),U.jsx("span",{style:I,children:"PageRank"}),U.jsx("span",{style:I,children:"Indexing"})]}),U.jsx("div",{style:{display:"flex",gap:"0.75rem",fontSize:"0.85rem"},children:U.jsx("a",{href:"https://github.com/CaiaG/DistributedSearchEngine",target:"_blank",rel:"noopener noreferrer",className:"card-link",style:fe,children:"Sample Code ↗"})})]}),U.jsxs("div",{className:"project-card",style:L,onMouseMove:_,children:[U.jsx("div",{className:"home-media",children:U.jsxs("div",{style:{...T,background:"radial-gradient(circle at 50% 35%, #d6fbf7 0%, #99e3db 78%)",color:"#1b4743"},children:[U.jsx("div",{style:j}),U.jsxs("div",{style:{zIndex:1,display:"flex",flexDirection:"column",alignItems:"center"},children:[U.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"48",height:"48",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{marginBottom:"8px"},children:[U.jsx("path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"}),U.jsx("path",{d:"M9 13a4.5 4.5 0 0 0 3-4"}),U.jsx("path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5"}),U.jsx("path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396"}),U.jsx("path",{d:"M6 18a4 4 0 0 1-1.967-.516"}),U.jsx("path",{d:"M12 13h4"}),U.jsx("path",{d:"M12 18h6a2 2 0 0 1 2 2v1"}),U.jsx("path",{d:"M12 8h8"}),U.jsx("path",{d:"M16 8V5a2 2 0 0 1 2-2"}),U.jsx("circle",{cx:"16",cy:"13",r:".5"}),U.jsx("circle",{cx:"18",cy:"3",r:".5"}),U.jsx("circle",{cx:"20",cy:"21",r:".5"}),U.jsx("circle",{cx:"20",cy:"8",r:".5"})]}),U.jsx("div",{style:{fontFamily:"monospace",opacity:.9,fontSize:"0.75rem"},children:"MRI FEATURE ANALYSIS"})]})]})}),U.jsx("h3",{style:{fontSize:"1.15rem",fontWeight:"700",margin:"0 0 0.5rem 0",textAlign:"left",color:"#0F172A"},children:"3D MRI Feature Analysis"}),U.jsx("p",{style:{fontSize:"0.94rem",color:"#111827",flexGrow:1,lineHeight:"1.45",textAlign:"left",margin:"0 0 1rem 0"},children:"Built a 3D MRI preprocessing and classification pipeline using SimpleITK and MONAI. Trained the MRI data on a DenseNet3D and evaluated with accuracy & confusion matrix for features such as age and gender."}),U.jsxs("div",{style:{display:"flex",gap:"0.4rem",flexWrap:"wrap",marginBottom:"0.9rem"},children:[U.jsx("span",{style:I,children:"Python"}),U.jsx("span",{style:I,children:"DenseNet3D"}),U.jsx("span",{style:I,children:"Monai"})]}),U.jsx("div",{style:{display:"flex",gap:"0.75rem",fontSize:"0.85rem"},children:U.jsx("a",{href:"https://github.com/CaiaG/MRIclassificationpipeline",target:"_blank",rel:"noopener noreferrer",className:"card-link",style:fe,children:"Sample Code ↗"})})]}),U.jsxs("div",{role:"button",tabIndex:0,className:"project-card archive-endcap",style:L,onMouseMove:_,onClick:()=>h("/CGProjects"),onKeyDown:Ee=>{(Ee.key==="Enter"||Ee.key===" ")&&(Ee.preventDefault(),c("/CGProjects"))},children:[U.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.78rem",letterSpacing:"0.14em",color:"#7dd3fc",marginBottom:"0.65rem"},children:"FULL COLLECTION"}),U.jsx("h3",{style:{fontSize:"1.35rem",fontWeight:"800",margin:"0 0 0.65rem 0",color:"#fdf9d2"},children:"Explore More CG Projects"}),U.jsx("p",{style:{fontSize:"0.94rem",color:"rgba(253, 249, 210, 0.88)",lineHeight:"1.5",margin:"0 0 1.25rem 0",flexGrow:1},children:"Browse work with shaders UE5, environments, procedural systems, etc."}),U.jsx("span",{style:{fontFamily:"monospace",fontWeight:"700",color:"#fdf9d2",fontSize:"0.95rem"},children:"Open CG Projects"})]})]}),U.jsx("div",{style:V}),U.jsx("h2",{style:C,className:"reveal",children:"Experience"}),U.jsxs("div",{className:"reveal",children:[U.jsxs("div",{style:Y,children:[U.jsxs("div",{style:ue,children:[U.jsx("h3",{style:ge,children:"Strategy and Operations Associate"}),U.jsx("span",{style:Z,children:"September 2026 – Present"})]}),U.jsx("p",{style:z,children:"The Kora Collective · Part-time | Remote"}),U.jsxs("ul",{style:G,children:[U.jsx("li",{children:"Manage pipeline operations, database logging, and founder tracking tools for the Spring application cohort cycle."}),U.jsx("li",{children:"Streamline tracking infrastructure and operational workflows to evaluate applicant progress and aggregate ecosystem feedback."})]})]}),U.jsxs("div",{style:Y,children:[U.jsxs("div",{style:ue,children:[U.jsx("h3",{style:ge,children:"Contract Software Developer"}),U.jsx("span",{style:Z,children:"March 2026 – September 2026"})]}),U.jsx("p",{style:z,children:"International Food Policy Research Institute (IFPRI) · Freelance | Remote"}),U.jsxs("ul",{style:G,children:[U.jsx("li",{children:"Architected and built the initial full-stack prototype for OPTAIMEAL, a dual-interface meal planning system designed to streamline personalized nutrition workflows."}),U.jsx("li",{children:"Engineered RESTful APIs using Python and FastAPI integrated with a relational database schema to manage user profiles, meal data, and scheduling."}),U.jsx("li",{children:"Developed a responsive, dual-interface frontend in React, optimizing component reusability across workflows."}),U.jsx("li",{children:"Formulated system architecture end to end, ensuring efficient data flow between client interfaces and backend services for real-time meal planning operations."})]})]}),U.jsxs("div",{style:Y,children:[U.jsxs("div",{style:ue,children:[U.jsx("h3",{style:ge,children:"Realtime Software Engineering Intern"}),U.jsx("span",{style:Z,children:"June 2025 – August 2025"})]}),U.jsx("p",{style:z,children:"Arthrex | Naples, FL"}),U.jsxs("ul",{style:G,children:[U.jsx("li",{children:"Prototyped a virtual assistant in Unreal Engine with custom C++ TTS/ASR pipelines containerized in Docker; demoed to AR/VR team lead on Arthrex's Holodeck virtual production stage using Pixera for 3D projection."}),U.jsx("li",{children:"Integrated and tested real-time AI speech tools: Convai, NVIDIA ACE, Kokoro (via FastAPI), and NVIDIA Parakeet."}),U.jsx("li",{children:"Prototyped 5 interactive AR ads for Arthrex Vet team using the ImagineWebAR plugin for Unity."})]})]}),U.jsxs("div",{style:Y,children:[U.jsxs("div",{style:ue,children:[U.jsx("h3",{style:ge,children:"Research Assistant for Department of Radiology"}),U.jsx("span",{style:Z,children:"June 2024 – September 2024"})]}),U.jsx("p",{style:z,children:"Penn Medicine | Remote"}),U.jsxs("ul",{style:G,children:[U.jsx("li",{children:"Used MONAI framework on ~500 MRI images to identify features that predict the development of Alzheimer's."}),U.jsx("li",{children:"Implemented models with DenseNet architecture to improve predictive accuracy from 50% to 85%."})]})]}),U.jsxs("div",{style:Y,children:[U.jsxs("div",{style:ue,children:[U.jsx("h3",{style:ge,children:"CS Intern"}),U.jsx("span",{style:Z,children:"June 2023 – July 2023"})]}),U.jsx("p",{style:z,children:"University of Ghana Noguchi Memorial Institute for Medical Research | Ghana, Accra"}),U.jsxs("ul",{style:G,children:[U.jsx("li",{children:"Optimized food recognition AI (FRANI) to support nutrition programs in Global South schools."}),U.jsx("li",{children:"Consolidated 100+ class labels and boosted model performance by using Fastai, WandB, and Optuna."})]})]})]}),U.jsx("div",{style:V}),U.jsx("h2",{style:C,className:"reveal",children:"Skills"}),U.jsxs("div",{className:"reveal",children:[U.jsx("p",{style:ne,children:"Programming Languages"}),U.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.5rem",marginBottom:"1.5rem"},children:["C/C++","Java","Python","Vite/React","SQL","R","GLSL"].map(Ee=>U.jsx("span",{className:"skill-pill",children:Ee},Ee))}),U.jsx("p",{style:ne,children:"3D Graphics & Tools"}),U.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.5rem",marginBottom:"1.5rem"},children:["Maya","Blender","ZBrush","Houdini","Unity","Unreal Engine"].map(Ee=>U.jsx("span",{className:"skill-pill",children:Ee},Ee))}),U.jsx("p",{style:ne,children:"Tools & Services"}),U.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.5rem",marginBottom:"1.5rem"},children:["Docker","FastAPI","Git","SQLite","VEX"].map(Ee=>U.jsx("span",{className:"skill-pill",children:Ee},Ee))})]}),U.jsx("div",{style:V}),U.jsx("h2",{style:C,className:"reveal",children:"Contact"}),U.jsxs("div",{className:"reveal",style:{textAlign:"left",display:"flex",flexDirection:"column",gap:"0.65rem",alignItems:"flex-start"},children:[U.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.65rem",flexWrap:"wrap"},children:[U.jsx("a",{href:"mailto:caiaygelli@gmail.com",style:{...fe,fontSize:"1rem"},children:"caiaygelli@gmail.com"}),U.jsx("button",{type:"button",className:"carousel-nav-btn",onClick:w,children:r?"Copied ✓":"Copy Email"})]}),U.jsxs("div",{style:{display:"flex",gap:"1rem",fontSize:"0.95rem"},children:[U.jsx("a",{href:"https://www.linkedin.com/in/caia-gelli-14b6a3225/",target:"_blank",rel:"noopener noreferrer",style:fe,children:"LinkedIn ↗"}),U.jsx("span",{style:{color:"#1e3158"},children:"|"}),U.jsx("a",{href:"https://github.com/CaiaG",target:"_blank",rel:"noopener noreferrer",style:fe,children:"GitHub ↗"})]})]}),U.jsx("div",{style:{marginTop:"4rem",textAlign:"left"},children:U.jsx("a",{href:"https://www.svgbackgrounds.com/set/free-svg-backgrounds-and-patterns/",target:"_blank",rel:"noopener noreferrer",style:{color:"#6B7280",fontWeight:"400",textDecoration:"none",fontSize:"0.75rem"},children:"Free SVG Backgrounds and Patterns by SVGBackgrounds.com"})})]})]})]})]})}function c2({videoId:s,title:e,start:i=0,aspectRatio:r="16 / 9"}){const[l,c]=de.useState(!1),f=`https://i.ytimg.com/vi/${s}/hqdefault.jpg`,p=`https://www.youtube-nocookie.com/embed/${s}?autoplay=1&rel=0&start=${i}`;return l?U.jsx("div",{style:{position:"relative",width:"100%",aspectRatio:r,borderRadius:"8px",overflow:"hidden",backgroundColor:"#0f172a"},children:U.jsx("iframe",{src:p,title:e,allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",allowFullScreen:!0,style:{width:"100%",height:"100%",border:0}})}):U.jsxs("button",{type:"button",onClick:()=>c(!0),"aria-label":`Play ${e}`,style:{position:"relative",width:"100%",aspectRatio:r,padding:0,border:0,borderRadius:"8px",overflow:"hidden",cursor:"pointer",backgroundColor:"#0f172a",display:"block"},children:[U.jsx("img",{src:f,alt:e,style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}}),U.jsx("span",{style:{position:"absolute",inset:0,display:"grid",placeItems:"center",background:"rgba(0, 0, 0, 0.28)",color:"#fdf9d2",fontSize:"2rem"},children:"▶"})]})}function u2(){const s=Yh(),[e,i]=de.useState("ALL");de.useEffect(()=>{window.scrollTo(0,0)},[]);const r=D=>D.img?D.img:D.demoUrl?`https://s0.wp.com/mshots/v1/${encodeURIComponent(D.demoUrl)}?w=800&h=500`:null,l=[{key:"ALL",label:"All"},{key:"SHADERS",label:"Shaders & Rendering"},{key:"SIMULATION",label:"Simulation & Procedural"},{key:"UE5",label:"Unreal Engine & Tech Art"},{key:"CPP",label:"C++ Graphics Systems"},{key:"ENVIRONMENTS",label:"3D Assets & Environments"},{key:"WIP",label:"WIP"}],c=(D,C)=>{if(C==="ALL")return!0;const L=(D.category||"").toUpperCase(),O=(D.tags||[]).map(I=>I.toUpperCase());switch(C){case"SHADERS":return L==="SHADERS"||O.some(I=>["GLSL","SHADERS","SHADERTOY","PBR","RAY MARCHING"].includes(I));case"SIMULATION":return L==="SIMULATION"||O.some(I=>["HOUDINI","VEX","SIMULATION","PROCEDURAL"].includes(I));case"UE5":return L==="UE5"||O.some(I=>["UE5","NIAGARA","HLSL","HISMS"].includes(I));case"CPP":return L==="CPP"||O.some(I=>["C++","OPENGL","RASTERIZATION","RAY TRACING"].includes(I));case"ENVIRONMENTS":return L==="ENVIRONMENTS"||O.some(I=>["3D MODELING","ENVIRONMENT","LIGHTING","TEXTURING"].includes(I));case"WIP":return O.includes("WIP");default:return!0}},f=D=>{const C=D.currentTarget.getBoundingClientRect();D.currentTarget.style.setProperty("--mx",`${D.clientX-C.left}px`),D.currentTarget.style.setProperty("--my",`${D.clientY-C.top}px`)},m=`url("data:image/svg+xml;utf8,${`
    <svg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'>
    <rect fill='%23ffffff' width='24' height='24'/>
    <defs>
        <linearGradient id='a' x1='0' x2='0' y1='0' y2='1'>
        <stop offset='0' stop-color='%232d728f'/>
        <stop offset='1' stop-color='%23244F67'/>
        </linearGradient>
    </defs>
    <pattern id='b' width='18' height='15' patternUnits='userSpaceOnUse'>
        <circle fill='%23ffffff' cx='9' cy='9' r='9'/>
    </pattern>
    <rect width='100%' height='100%' fill='url(%23a)'/>
    <rect width='100%' height='100%' fill='url(%23b)' fill-opacity='0.04'/>
    </svg>
  `.replace(/\n/g,"").replace(/\s+/g," ")}")`,v=`url("data:image/svg+xml;utf8,${`
    <svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>
      <filter id='n'>
        <feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/>
      </filter>
      <rect width='100%' height='100%' filter='url(%23n)' opacity='1'/>
    </svg>
  `.replace(/\n/g,"").replace(/\s+/g," ")}")`,_=[{id:3,title:"Monte Carlo Path Tracer",year:"'24",category:"CPP",description:"Physically-based Monte Carlo Path Tracer built from scratch in C++ and GLSL. Solves the rendering equation with global illumination, specular reflection/transmission, Cook-Torrance BSDFs, and Multiple Importance Sampling (MIS).",tags:["C++","GLSL","RAY TRACING","MIS","PBR"],label:"PATH TRACER",img:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/caia-gelli-full.jpg"},{id:1,title:"SPH Fluid Simulation in Houdini",year:"'25",category:"SIMULATION",description:"Custom Smoothed Particle Hydrodynamics liquid simulator in Houdini using VEX wrangles. Implements pressure, viscosity, and surface tension models supporting 3K+ particles at 30 FPS.",tags:["HOUDINI","VEX","SIMULATION","C++"],label:"SPH FLUID SIM",img:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/168e6f10184f02302ad51bb1399ba68bc9acca85/src/assets/redsequence.jpg",artstationUrl:"https://www.artstation.com/artwork/AZG8vq"},{id:17,title:"SPH Fluid Sim Port to UE5 (Niagara)",year:"'26",category:"UE5",description:"Porting my Houdini SPH fluid solver into Unreal Engine 5 using Niagara and Neighbor Grid3D, building on the earlier VEX solver.",tags:["UE5","NIAGARA","SIMULATION","WIP"],label:"UE5 SPH PORT",youtubeId:"E0-x42Q4xqc",artstationUrl:"https://www.artstation.com/artwork/Rqzlwy",img:null},{id:2,title:"Mini Minecraft Engine",year:"'24",category:"CPP",description:"Voxel game engine built in C++ and GLSL focusing on real-time rendering performance. Features procedural terrain generation across 4 biomes, multithreaded chunking, custom block texturing pipelines, and L-systems.",tags:["C++","GLSL","OPENGL","PROCEDURAL"],label:"MINI MINECRAFT",videoSrc:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/Mini%20Minecraft%20-%20Made%20with%20Clipchamp.mp4"},{id:5,title:"GLSL Raymarcher & SDF Scene",year:"'24",category:"SHADERS",description:"Signed Distance Field (SDF) ray-marching engine in GLSL and C++. Supports infinite domain repetition, dynamic CSG geometry, Cook-Torrance BSDF, and approximated subsurface scattering.",tags:["GLSL","C++","SDF","RAY MARCHING"],label:"GLSL RAYMARCHER",img:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/caia-gelli-sdfyoshi%20(1).jpg"},{id:7,title:"Procedural Water Shader",year:"'26",category:"SHADERS",description:"Water shader on Shadertoy using multi-layered wave equations with golden-ratio phase shifts, ray-marched heightfield intersection, Horizon AO, and multi-sample Subsurface Scattering.",tags:["GLSL","SHADERTOY","RAY MARCHING"],label:"WATER SHADER",videoSrc:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/wadasahder.mp4",artstationUrl:"https://www.artstation.com/artwork/wrDvwX"},{id:18,title:"Procedural Water Shader Port to UE5",year:"'26",category:"UE5",description:"Adapting my Shadertoy water shader into Unreal Engine 5, translating wave equations, heightfield ray-marching, and look-dev trade-offs for real-time scenes.",tags:["UE5","HLSL","SHADERS","WIP"],label:"UE5 WATER SHADER",youtubeId:"UkW_FIxyl1g",img:null},{id:6,title:"PBR Material Pipeline",year:"'24",category:"SHADERS",description:"Physically-based material shading engine integrated into a custom path tracer. Implements complete texture attribute pipelines (albedo, roughness, metallic, normal mapping, AO).",tags:["C++","PBR","SHADERS","RAY TRACING"],label:"PBR MATERIALS",videoSrc:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/pbrrec.mp4"},{id:16,title:"Procedural Erosion & Weathering System",year:"'26",category:"SIMULATION",description:"Houdini system prototyping noise-based weathering and surface erosion to simulate dust accumulation and natural weathering on 3D assets.",tags:["HOUDINI","VEX","PROCEDURAL"],label:"PROCEDURAL EROSION",img:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/5b4e4f27a758f42e7e6a7e4be296d8ca987a6e70/src/assets/pig3.png",artstationUrl:"https://app.milanote.com/1X9rnD109ulCdD?p=qvqugbdR6DK"},{id:14,title:"C++ Software Rasterizer",year:"'24",category:"CPP",description:"Built-from-scratch CPU software rasterization pipeline in C++. Implements core graphics stages including vertex processing, triangle clipping, attribute interpolation, and z-buffering.",tags:["C++","RASTERIZATION","PIPELINE"],label:"SOFTWARE RASTERIZER",img:null},{id:4,title:"CPU/GPU Ray Tracer",year:"'24",category:"CPP",description:"Custom ray tracing engine built from scratch in C++ and GLSL. Implements ray-object intersection mathematics, acceleration structures, and illumination models for image synthesis.",tags:["C++","GLSL","RAY TRACING"],label:"RAY TRACER",img:null},{id:11,title:"Dragon Blood Tree Kit & UE5 HISMs",year:"'26",category:"UE5",description:"Procedural fractal tree generator in Blender integrated into Unreal Engine 5 using Hierarchical Instanced Static Meshes (HISMs) and multi-level LOD systems optimized for real-time rendering.",tags:["UE5","BLENDER","PROCEDURAL","HISMs","WIP"],label:"DRAGON TREE KIT",img:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/treerev1.png",artstationUrl:"https://app.milanote.com/1X9rnD109ulCdD?p=qvqugbdR6DK"},{id:9,title:"Houdini Procedural Landscape",year:"'26",category:"SIMULATION",description:"Large-scale forested terrain generation pipeline in Houdini. Uses heightfield operators for land shaping, intelligent point scattering for vegetation, and custom ambient lighting pipelines.",tags:["HOUDINI","PROCEDURAL","ENVIRONMENT"],label:"PROCEDURAL TERRAIN",img:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/caia-gelli-hillytreespostprocessed-min.webp"},{id:13,title:"Mario Custom Shaders & Post-Processing",year:"'24",category:"SHADERS",description:"Shader suite featuring Blinn-Phong, procedural chrome, and MatCap materials, alongside full post-processing pipelines including Gaussian blur, bloom, and color filtering.",tags:["GLSL","SHADERS","POST-PROCESSING"],label:"MARIO SHADERS",videoSrc:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/MarioShaders.mp4"},{id:10,title:"Damascus Sword Asset",year:"'26",category:"ENVIRONMENTS",description:"Damascus steel 3D asset featuring interpolated noise texture maps for folded-steel patterns, paired with custom PBR material networks for leather, gold, and rope.",tags:["BLENDER","PBR","3D MODELING"],label:"DAMASCUS SWORD",img:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/caia-gelli-sword3.webp",artstationUrl:"https://www.artstation.com/artwork/RK1Lwe"},{id:8,title:"Residential Environment Study",year:"'26",category:"ENVIRONMENTS",description:"Architectural study of a multi-story residential building based on photographic reference. Built in Blender with parameterized material networks for texture definition.",tags:["BLENDER","3D MODELING","TEXTURING"],label:"RESIDENTIAL STUDY",img:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/caia-gelli-shackwip-1.webp",artstationUrl:"https://www.artstation.com/artwork/vbkZKx"},{id:12,title:"Pink Room Interior Environment",year:"'24",category:"ENVIRONMENTS",description:"Stylized architectural interior environment study. Focuses on color palette cohesion, dramatic lighting composition, and mood recreation based on photographic reference.",tags:["3D MODELING","LIGHTING","ENVIRONMENT"],label:"PINK ROOM STUDY",img:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/caia-gelli-caiagellienvfinal.jpg"},{id:15,title:"3D Subterranean Cave Scene",year:null,category:"ENVIRONMENTS",description:"Organic cave environment sculpted using noise-driven displacement maps and geometric deformation. Features material networks contrasting wet and dry stone surfaces.",tags:["3D MODELING","TEXTURING","ENVIRONMENT"],label:"3D CAVE SCENE",img:"https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/caia_gelli_EV_01.jpg"}],g=_.filter(D=>c(D,e)),y={maxWidth:"1200px",margin:"0 auto",padding:"0 1.5rem"},b={padding:"1.25rem",borderRadius:"14px",display:"flex",flexDirection:"column",overflow:"hidden",textAlign:"left"},w={backgroundColor:"#1e3158",color:"#fdf9d2",fontSize:"0.72rem",fontWeight:"700",padding:"0.2rem 0.55rem",borderRadius:"4px",letterSpacing:"0.04em",fontFamily:"monospace"},S={backgroundColor:"#8B263E",color:"#fdf9d2",fontSize:"0.72rem",fontWeight:"800",padding:"0.2rem 0.55rem",borderRadius:"4px",letterSpacing:"0.05em",fontFamily:"monospace"},x={width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.78rem",fontWeight:"700",letterSpacing:"0.16em",textTransform:"uppercase",position:"relative",overflow:"hidden",background:"radial-gradient(circle at 50% 35%, #264173 0%, #162442 75%)",color:"#7dd3fc"},F={position:"absolute",inset:0,backgroundImage:"linear-gradient(#ffffff0a 1px, transparent 1px), linear-gradient(90deg, #ffffff0a 1px, transparent 1px)",backgroundSize:"20px 20px",pointerEvents:"none"};return U.jsxs("div",{children:[U.jsx("style",{children:`
        body, html { 
          margin: 0; 
          background-image: ${m};
          background-attachment: fixed;
          background-size: cover;
          background-color: #2d728f; 
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }

        .cg-banner {
          background:
            radial-gradient(circle at 88% 20%, rgba(125, 211, 252, 0.16), transparent 45%),
            #2d728f;
          border-bottom: 3px solid #1e3158;
          position: relative;
          overflow: hidden;
        }

        

        .hud-corner {
          position: absolute;
          width: 18px;
          height: 18px;
          border-color: rgba(253, 249, 210, 0.45);
          border-style: solid;
          pointer-events: none;
          z-index: 2;
        }
        .hud-tl { top: 14px; left: 14px; border-width: 2px 0 0 2px; }
        .hud-tr { top: 14px; right: 14px; border-width: 2px 2px 0 0; }
        .hud-bl { bottom: 14px; left: 14px; border-width: 0 0 2px 2px; }
        .hud-br { bottom: 14px; right: 14px; border-width: 0 2px 2px 0; }

        .cg-content-shell {
          background-color: #fdf9d2ff;
          position: relative;
          min-height: 80vh;
          padding: 0 0 4rem 0;
        }

        .cg-noise-overlay {
          position: absolute;
          inset: 0;
          background-image: ${v};
          background-repeat: repeat;
          opacity: 0.03;
          pointer-events: none;
          z-index: 0;
        }

        .cg-sticky-filters {
          position: sticky;
          top: 0;
          z-index: 20;
          background: rgba(253, 249, 210, 0.9);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border-bottom: 1px solid rgba(30, 49, 88, 0.14);
          padding: 1rem 0;
          margin-bottom: 1.75rem;
        }

        .cg-card {
          position: relative;
          background: linear-gradient(165deg, #4399b1 0%, #348197 100%) !important;
          border: 1px solid rgba(253, 249, 210, 0.22) !important;
          box-shadow:
            0 1px 0 rgba(255, 255, 255, 0.16) inset,
            0 12px 24px -10px rgba(15, 23, 42, 0.35) !important;
          border-radius: 14px;
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }

        .cg-card::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.25s ease;
          background: radial-gradient(
            320px circle at var(--mx, 50%) var(--my, 50%),
            rgba(253, 249, 210, 0.18),
            transparent 65%
          );
          z-index: 1;
        }

        .cg-card > * {
          position: relative;
          z-index: 2;
        }

        .cg-card:hover {
          transform: translateY(-4px) !important;
          box-shadow:
            0 1px 0 rgba(255, 255, 255, 0.24) inset,
            0 18px 34px -10px rgba(15, 23, 42, 0.42) !important;
          border-color: rgba(253, 249, 210, 0.55) !important;
        }

        .cg-card:hover::before {
          opacity: 1;
        }

        .cg-media {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          border-radius: 8px;
          overflow: hidden;
          margin-bottom: 1rem;
          background-color: #162442;
          border: 1px solid rgba(15, 23, 42, 0.28);
        }

        .cg-media img,
        .cg-media video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .cg-card:hover .cg-media img,
        .cg-card:hover .cg-media video {
          transform: scale(1.03);
        }

        @keyframes gridIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .cg-grid-fade {
          animation: gridIn 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .filter-pill {
          transition: background-color 0.16s ease, color 0.16s ease, transform 0.16s ease;
        }

        .filter-pill:hover:not(.filter-pill--active) {
          background-color: #ebe3a8 !important;
        }

        .cg-card:focus-visible,
        .filter-pill:focus-visible,
        .back-btn:focus-visible {
          outline: 2px solid #1e3158;
          outline-offset: 2px;
        }

        .back-btn {
          background-color: #1e3158;
          color: #fdf9d2;
          border: 1px solid #3B8EA5;
          padding: 0.5rem 1.25rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .back-btn:hover {
          background-color: #2d728f;
          transform: translateX(-3px);
        }

        @media (prefers-reduced-motion: reduce) {
          .cg-card,
          .cg-card::before,
          .cg-media img,
          .cg-media video,
          .filter-pill,
          .back-btn,
          .cg-grid-fade {
            transition: none !important;
            animation: none !important;
          }
          .cg-card:hover,
          .cg-card:hover .cg-media img,
          .cg-card:hover .cg-media video {
            transform: none !important;
          }
        }
      `}),U.jsxs("div",{style:{maxWidth:"1200px",margin:"2rem auto",borderRadius:"10px",overflow:"clip",boxShadow:"0 25px 50px -12px rgba(0, 0, 0, 0.45), 0 10px 20px -5px rgba(0, 0, 0, 0.3)",position:"relative",isolation:"isolate"},children:[U.jsxs("div",{className:"cg-banner",style:{padding:"2.75rem 0 2.25rem 0"},children:[U.jsx("span",{className:"hud-corner hud-tl","aria-hidden":"true"}),U.jsx("span",{className:"hud-corner hud-tr","aria-hidden":"true"}),U.jsx("span",{className:"hud-corner hud-bl","aria-hidden":"true"}),U.jsx("span",{className:"hud-corner hud-br","aria-hidden":"true"}),U.jsxs("div",{style:{...y,position:"relative",zIndex:1,textAlign:"left"},children:[U.jsx("button",{className:"back-btn",onClick:()=>s("/"),children:"← Back to Main Portfolio"}),U.jsx("h1",{style:{fontSize:"2.75rem",fontWeight:"800",margin:"1.25rem 0 0.5rem 0",color:"#fdf9d2",lineHeight:"1.1"},children:"Computer Graphics Projects"}),U.jsx("p",{style:{color:"#fdf9d2",fontSize:"1.05rem",margin:"0.75rem 0 0 0",opacity:.92,maxWidth:"720px",lineHeight:"1.5"},children:"Real-time rendering engines, physically-based ray tracers, procedural environment systems, VEX fluid solvers, and custom GLSL shader pipelines."})]})]}),U.jsxs("div",{className:"cg-content-shell",children:[U.jsx("div",{className:"cg-noise-overlay","aria-hidden":"true"}),U.jsx("div",{className:"cg-sticky-filters",children:U.jsxs("div",{style:{...y,display:"flex",flexWrap:"wrap",gap:"0.5rem",alignItems:"center"},children:[l.map(D=>{const C=e===D.key;return U.jsx("button",{type:"button","aria-pressed":C,className:`filter-pill${C?" filter-pill--active":""}`,onClick:()=>i(D.key),style:{backgroundColor:C?"#1e3158":"#fdf9d2",color:C?"#fdf9d2":"#1e3158",border:"1.5px solid #1e3158",borderRadius:"999px",padding:"0.4rem 0.9rem",fontSize:"0.85rem",fontWeight:"700",fontFamily:"monospace",cursor:"pointer"},children:D.label},D.key)}),U.jsxs("span",{style:{marginLeft:"auto",fontSize:"0.85rem",fontWeight:"600",color:"#1e4d61",fontFamily:"monospace"},children:["Showing ",g.length," of ",_.length]})]})}),U.jsx("div",{style:{...y,position:"relative",zIndex:1},children:g.length===0?U.jsxs("div",{style:{textAlign:"center",padding:"3rem 1rem",color:"#1e4d61"},children:[U.jsx("p",{style:{marginBottom:"1rem",fontWeight:600},children:"No projects match this filter yet."}),U.jsx("button",{type:"button",className:"back-btn",onClick:()=>i("ALL"),children:"Show All Projects"})]}):U.jsx("div",{className:"cg-grid-fade",style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(320px, 1fr))",gap:"1.5rem"},children:g.map(D=>U.jsxs("div",{className:"cg-card",style:{...b,cursor:D.artstationUrl?"pointer":"default"},onMouseMove:f,onClick:D.artstationUrl?()=>window.open(D.artstationUrl,"_blank","noopener,noreferrer"):void 0,children:[U.jsx("div",{className:"cg-media",onClick:D.youtubeId?C=>C.stopPropagation():void 0,children:D.youtubeId?U.jsx(c2,{videoId:D.youtubeId,title:D.title,thumbnail:D.img,aspectRatio:"16 / 10"}):D.videoSrc?U.jsx("video",{src:D.videoSrc,autoPlay:!0,loop:!0,muted:!0,playsInline:!0,preload:"metadata"}):r(D)?U.jsx("img",{src:r(D),alt:D.title}):U.jsxs("div",{style:x,children:[U.jsx("div",{style:F}),U.jsx("div",{style:{zIndex:1,fontFamily:"monospace",opacity:.9},children:D.label})]})}),U.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:"0.5rem",marginBottom:"0.4rem"},children:[U.jsx("h3",{style:{fontSize:"1.1rem",fontWeight:"700",margin:0,color:"#0F172A",lineHeight:"1.25"},children:D.title}),D.year&&U.jsx("span",{style:{fontSize:"0.78rem",fontWeight:"700",color:"#1e3158",fontFamily:"monospace",background:"rgba(30, 49, 88, 0.14)",padding:"0.12rem 0.45rem",borderRadius:"4px",flexShrink:0},children:D.year})]}),U.jsx("p",{style:{fontSize:"0.92rem",color:"#111827",flexGrow:1,lineHeight:"1.45",textAlign:"left",margin:"0 0 1rem 0"},children:D.description}),U.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"0.5rem",flexWrap:"wrap"},children:[U.jsx("div",{style:{display:"flex",gap:"0.35rem",flexWrap:"wrap"},children:D.tags.map(C=>U.jsx("span",{style:C==="WIP"?S:w,children:C},C))}),D.artstationUrl&&U.jsx("a",{href:D.artstationUrl,target:"_blank",rel:"noopener noreferrer",onClick:C=>C.stopPropagation(),style:{fontSize:"0.78rem",fontWeight:700,color:"#1e3158",textDecoration:"none",fontFamily:"monospace"},children:D.artstationUrl.includes("milanote")?"Board ↗":"ArtStation ↗"})]})]},D.id))},e)})]})]})]})}function f2(){return U.jsx("div",{children:U.jsx("main",{children:U.jsxs(pM,{children:[U.jsx(Ic,{path:"/",element:U.jsx(l2,{})}),U.jsx(Ic,{path:"/CGProjects",element:U.jsx(u2,{})}),U.jsx(Ic,{path:"*",element:U.jsx("div",{children:"Custom 404 Page Content"})})]})})})}const t_=document.getElementById("root");t_?my.createRoot(t_).render(U.jsx(de.StrictMode,{children:U.jsx(BM,{children:U.jsx(f2,{})})})):console.error("Could not find root element to mount the application.");
